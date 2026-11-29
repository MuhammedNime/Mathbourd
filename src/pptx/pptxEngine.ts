import JSZip from 'jszip';
import PptxGenJS from 'pptxgenjs';
import {
  BoardElement,
  BoardPage,
  EquationBoardElement,
  GeometryBoardElement,
  GeometryKind,
  ImageBoardElement,
  LessonProject,
  TextBoardElement,
} from '../types/studio';
import { makeId } from '../data/templates';
import {
  computePageBounds,
  decodeHtmlEntities,
  drawEquationElementOnContext,
  drawGeometryElementOnContext,
  drawStrokeOnContext,
  PageContentBounds,
} from '../export/exportBoard';
import { saveBlobSmart, SaveBlobResult } from '../utils/nativeSave';

const BOARD_W = 1600;
const BOARD_H = 900;

export interface PptxImportOptions {
  autoStepReveal?: boolean;
  splitParagraphs?: boolean;
}

function escapeHtmlText(raw: string): string {
  return raw
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

export interface ParsedPptxResult {
  title: string;
  slides: BoardPage[];
  slideWidth: number;
  slideHeight: number;
}

function normalizeHexColor(raw?: string | null): string | null {
  if (!raw) return null;
  const cleaned = raw.replace('#', '').trim();
  if (/^[0-9a-fA-F]{6}$/.test(cleaned)) return `#${cleaned.toLowerCase()}`;
  return null;
}

function isDarkHex(hex: string): boolean {
  const clean = hex.replace('#', '');
  if (clean.length !== 6) return false;
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance < 0.45;
}

function containsArabic(text: string): boolean {
  return /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF]/.test(text);
}

function getElementsByLocalName(root: Element | Document, name: string): Element[] {
  const all = root.getElementsByTagName('*');
  const out: Element[] = [];
  for (let i = 0; i < all.length; i++) {
    const el = all[i];
    if (el.localName === name) out.push(el);
  }
  return out;
}

function getFirstByLocalName(root: Element | Document, name: string): Element | null {
  const all = root.getElementsByTagName('*');
  for (let i = 0; i < all.length; i++) {
    if (all[i].localName === name) return all[i];
  }
  return null;
}

function getDirectChildByLocalName(parent: Element, name: string): Element | null {
  for (let i = 0; i < parent.children.length; i++) {
    if (parent.children[i].localName === name) return parent.children[i];
  }
  return null;
}

function getDirectChildrenByLocalName(parent: Element, name: string): Element[] {
  const out: Element[] = [];
  for (let i = 0; i < parent.children.length; i++) {
    if (parent.children[i].localName === name) out.push(parent.children[i]);
  }
  return out;
}

function parseColorFromFill(
  fillEl: Element | null,
  themeColors: Record<string, string>
): string | null {
  if (!fillEl) return null;
  const srgb = getFirstByLocalName(fillEl, 'srgbClr');
  if (srgb) {
    return normalizeHexColor(srgb.getAttribute('val'));
  }
  const scheme = getFirstByLocalName(fillEl, 'schemeClr');
  if (scheme) {
    const key = scheme.getAttribute('val') || '';
    const mapped =
      key === 'tx1'
        ? themeColors.dk1 || '#0f172a'
        : key === 'bg1'
        ? themeColors.lt1 || '#ffffff'
        : key === 'tx2'
        ? themeColors.dk2 || '#334155'
        : key === 'bg2'
        ? themeColors.lt2 || '#f1f5f9'
        : themeColors[key];
    return mapped || null;
  }
  return null;
}

function uint8ToDataUrl(bytes: Uint8Array, mime: string): string {
  let binary = '';
  const chunkSize = 0x1000;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    const end = Math.min(bytes.length, i + chunkSize);
    let chunkStr = '';
    for (let j = i; j < end; j++) {
      chunkStr += String.fromCharCode(bytes[j]);
    }
    binary += chunkStr;
  }
  return `data:${mime};base64,${btoa(binary)}`;
}

function guessImageMime(path: string): string {
  const lower = path.toLowerCase();
  if (lower.endsWith('.png')) return 'image/png';
  if (lower.endsWith('.jpg') || lower.endsWith('.jpeg')) return 'image/jpeg';
  if (lower.endsWith('.gif')) return 'image/gif';
  if (lower.endsWith('.webp')) return 'image/webp';
  if (lower.endsWith('.svg')) return 'image/svg+xml';
  if (lower.endsWith('.bmp')) return 'image/bmp';
  return 'image/png';
}

function resolveZipPath(baseDir: string, target: string): string {
  const cleanTarget = target.replace(/^\/+/, '');
  if (cleanTarget.startsWith('ppt/')) return cleanTarget;
  const parts = (baseDir ? baseDir.split('/') : []).concat(cleanTarget.split('/'));
  const resolved: string[] = [];
  for (const part of parts) {
    if (!part || part === '.') continue;
    if (part === '..') resolved.pop();
    else resolved.push(part);
  }
  return resolved.join('/');
}

function mapPptxShapeToGeometry(prst: string): GeometryKind {
  switch (prst) {
    case 'ellipse':
      return 'circle';
    case 'triangle':
      return 'triangle';
    case 'rtTriangle':
      return 'rightTriangle';
    case 'line':
    case 'straightConnector1':
      return 'line';
    case 'rightArrow':
      return 'arrow';
    case 'leftRightArrow':
      return 'doubleArrow';
    case 'parallelogram':
      return 'parallelogram';
    case 'diamond':
      return 'rhombus';
    case 'trapezoid':
      return 'trapezoid';
    case 'hexagon':
    case 'pentagon':
    case 'octagon':
      return 'polygon';
    case 'roundRect':
    case 'rect':
    default:
      return 'rect';
  }
}

export async function parsePptxFile(
  file: File,
  options: PptxImportOptions = { autoStepReveal: true, splitParagraphs: true }
): Promise<ParsedPptxResult> {
  const autoStepReveal = options.autoStepReveal ?? true;
  const splitParagraphs = options.splitParagraphs ?? true;
  const buffer = await file.arrayBuffer();
  const zip = await JSZip.loadAsync(buffer);
  const parser = new DOMParser();

  const readXml = async (path: string): Promise<Document | null> => {
    const entry = zip.file(path);
    if (!entry) return null;
    const text = await entry.async('string');
    return parser.parseFromString(text, 'application/xml');
  };

  // 1. Parse theme colors if available
  const themeColors: Record<string, string> = {
    dk1: '#0f172a',
    lt1: '#ffffff',
    dk2: '#1e293b',
    lt2: '#f8fafc',
    accent1: '#0284c7',
    accent2: '#d97706',
    accent3: '#059669',
    accent4: '#7c3aed',
    accent5: '#dc2626',
    accent6: '#0891b2',
  };

  const themeDoc = await readXml('ppt/theme/theme1.xml');
  if (themeDoc) {
    const clrScheme = getFirstByLocalName(themeDoc, 'clrScheme');
    if (clrScheme) {
      for (let i = 0; i < clrScheme.children.length; i++) {
        const child = clrScheme.children[i];
        const srgb = getFirstByLocalName(child, 'srgbClr');
        const sys = getFirstByLocalName(child, 'sysClr');
        const hex =
          normalizeHexColor(srgb?.getAttribute('val')) ||
          normalizeHexColor(sys?.getAttribute('lastClr'));
        if (hex) themeColors[child.localName] = hex;
      }
    }
  }

  // 2. Read presentation.xml for slide size & ordered slide list
  let slideCx = 12192000; // 16:9 default EMU
  let slideCy = 6858000;
  let slidePaths: string[] = [];

  const presDoc = await readXml('ppt/presentation.xml');
  const presRelsDoc = await readXml('ppt/_rels/presentation.xml.rels');

  const presRelMap: Record<string, string> = {};
  if (presRelsDoc) {
    for (const rel of getElementsByLocalName(presRelsDoc, 'Relationship')) {
      const id = rel.getAttribute('Id');
      const target = rel.getAttribute('Target');
      if (id && target) {
        presRelMap[id] = resolveZipPath('ppt', target);
      }
    }
  }

  if (presDoc) {
    const sldSz = getFirstByLocalName(presDoc, 'sldSz');
    if (sldSz) {
      const cx = Number(sldSz.getAttribute('cx'));
      const cy = Number(sldSz.getAttribute('cy'));
      if (cx > 0 && cy > 0) {
        slideCx = cx;
        slideCy = cy;
      }
    }

    const sldIds = getElementsByLocalName(presDoc, 'sldId');
    for (const sldId of sldIds) {
      const rId =
        sldId.getAttribute('r:id') ||
        sldId.getAttributeNS(
          'http://schemas.openxmlformats.org/officeDocument/2006/relationships',
          'id'
        );
      if (rId && presRelMap[rId]) {
        slidePaths.push(presRelMap[rId]);
      }
    }
  }

  if (slidePaths.length === 0) {
    slidePaths = Object.keys(zip.files)
      .filter((p) => /^ppt\/slides\/slide\d+\.xml$/i.test(p))
      .sort((a, b) => {
        const na = parseInt(a.match(/slide(\d+)\.xml/i)?.[1] || '0', 10);
        const nb = parseInt(b.match(/slide(\d+)\.xml/i)?.[1] || '0', 10);
        return na - nb;
      });
  }

  // Fit slide dimensions into 1600x900 board
  const fitScale = Math.min(BOARD_W / slideCx, BOARD_H / slideCy);
  const renderedW = slideCx * fitScale;
  const renderedH = slideCy * fitScale;
  const offsetX = (BOARD_W - renderedW) / 2;
  const offsetY = (BOARD_H - renderedH) / 2;

  const emuX = (emu: number) => Math.round(offsetX + emu * fitScale);
  const emuY = (emu: number) => Math.round(offsetY + emu * fitScale);
  const emuSize = (emu: number) => Math.max(8, Math.round(emu * fitScale));

  const slides: BoardPage[] = [];

  for (let sIdx = 0; sIdx < slidePaths.length; sIdx++) {
    const slidePath = slidePaths[sIdx];
    const slideDoc = await readXml(slidePath);
    if (!slideDoc) continue;

    const slideFileName = slidePath.split('/').pop() || '';
    const slideDir = slidePath.slice(0, slidePath.lastIndexOf('/'));
    const relsPath = `${slideDir}/_rels/${slideFileName}.rels`;
    const slideRelsDoc = await readXml(relsPath);

    const relMap: Record<string, string> = {};
    if (slideRelsDoc) {
      for (const rel of getElementsByLocalName(slideRelsDoc, 'Relationship')) {
        const id = rel.getAttribute('Id');
        const target = rel.getAttribute('Target');
        if (id && target) {
          relMap[id] = resolveZipPath(slideDir, target);
        }
      }
    }

    const elements: BoardElement[] = [];
    let slideBgColor: string | undefined;
    let slideDark = false;
    let detectedTitle = '';

    // Parse slide background
    const bgPr = getFirstByLocalName(slideDoc, 'bgPr');
    if (bgPr) {
      const solidFill = getDirectChildByLocalName(bgPr, 'solidFill');
      const bgHex = parseColorFromFill(solidFill, themeColors);
      if (bgHex) {
        slideBgColor = bgHex;
        slideDark = isDarkHex(bgHex);
      }
      const blipFill = getDirectChildByLocalName(bgPr, 'blipFill');
      const blip = blipFill ? getFirstByLocalName(blipFill, 'blip') : null;
      const rEmbed =
        blip?.getAttribute('r:embed') ||
        blip?.getAttributeNS(
          'http://schemas.openxmlformats.org/officeDocument/2006/relationships',
          'embed'
        );
      if (rEmbed && relMap[rEmbed]) {
        const mediaEntry = zip.file(relMap[rEmbed]);
        if (mediaEntry) {
          const bytes = await mediaEntry.async('uint8array');
          const mime = guessImageMime(relMap[rEmbed]);
          elements.push({
            id: makeId('img'),
            type: 'image',
            x: Math.round(offsetX),
            y: Math.round(offsetY),
            width: Math.round(renderedW),
            height: Math.round(renderedH),
            rotation: 0,
            src: uint8ToDataUrl(bytes, mime),
            opacity: 1,
            borderRadius: 0,
            locked: true,
            sourceName: `${slideFileName}_bg`,
            step: 0,
          });
        }
      }
    }

    const extractXfrm = (
      container: Element,
      gx = 0,
      gy = 0
    ): { x: number; y: number; w: number; h: number; rot: number } | null => {
      const xfrm = getFirstByLocalName(container, 'xfrm');
      if (!xfrm) return null;
      const off = getDirectChildByLocalName(xfrm, 'off');
      const ext = getDirectChildByLocalName(xfrm, 'ext');
      if (!off || !ext) return null;
      const rawX = Number(off.getAttribute('x') || 0) + gx;
      const rawY = Number(off.getAttribute('y') || 0) + gy;
      const rawW = Number(ext.getAttribute('cx') || 0);
      const rawH = Number(ext.getAttribute('cy') || 0);
      const rot = Math.round(Number(xfrm.getAttribute('rot') || 0) / 60000);
      if (rawW <= 0 && rawH <= 0) return null;
      return {
        x: emuX(rawX),
        y: emuY(rawY),
        w: Math.max(24, emuSize(rawW)),
        h: Math.max(20, emuSize(rawH)),
        rot,
      };
    };

    const parseSpTreeChildren = async (tree: Element, gx = 0, gy = 0) => {
      for (let i = 0; i < tree.children.length; i++) {
        const node = tree.children[i];

        if (node.localName === 'grpSp') {
          const grpPr = getDirectChildByLocalName(node, 'grpSpPr');
          const xfrm = grpPr ? getDirectChildByLocalName(grpPr, 'xfrm') : null;
          const off = xfrm ? getDirectChildByLocalName(xfrm, 'off') : null;
          const chOff = xfrm ? getDirectChildByLocalName(xfrm, 'chOff') : null;
          const dx =
            Number(off?.getAttribute('x') || 0) - Number(chOff?.getAttribute('x') || 0);
          const dy =
            Number(off?.getAttribute('y') || 0) - Number(chOff?.getAttribute('y') || 0);
          await parseSpTreeChildren(node, gx + dx, gy + dy);
          continue;
        }

        if (node.localName === 'pic') {
          const spPr = getDirectChildByLocalName(node, 'spPr');
          const rect = spPr ? extractXfrm(spPr, gx, gy) : null;
          const blipFill = getDirectChildByLocalName(node, 'blipFill');
          const blip = blipFill ? getFirstByLocalName(blipFill, 'blip') : null;
          const rEmbed =
            blip?.getAttribute('r:embed') ||
            blip?.getAttributeNS(
              'http://schemas.openxmlformats.org/officeDocument/2006/relationships',
              'embed'
            );
          if (rect && rEmbed && relMap[rEmbed]) {
            const mediaEntry = zip.file(relMap[rEmbed]);
            if (mediaEntry) {
              const bytes = await mediaEntry.async('uint8array');
              const mime = guessImageMime(relMap[rEmbed]);
              const imgEl: ImageBoardElement = {
                id: makeId('img'),
                type: 'image',
                x: rect.x,
                y: rect.y,
                width: rect.w,
                height: rect.h,
                rotation: rect.rot,
                src: uint8ToDataUrl(bytes, mime),
                opacity: 1,
                borderRadius: 6,
                sourceName: relMap[rEmbed].split('/').pop(),
                step: 0,
              };
              elements.push(imgEl);
            }
          }
          continue;
        }

        if (node.localName === 'graphicFrame') {
          const xfrmContainer = getDirectChildByLocalName(node, 'xfrm') || node;
          const rect = extractXfrm(xfrmContainer, gx, gy);
          const tbl = getFirstByLocalName(node, 'tbl');
          if (rect && tbl) {
            const rows = getDirectChildrenByLocalName(tbl, 'tr');
            const rowTexts = rows
              .map((tr) => {
                const cells = getDirectChildrenByLocalName(tr, 'tc');
                return cells
                  .map((tc) =>
                    getElementsByLocalName(tc, 't')
                      .map((t) => t.textContent || '')
                      .join('')
                      .trim()
                  )
                  .join('  |  ');
              })
              .filter(Boolean);
            if (rowTexts.length > 0) {
              const joined = rowTexts.join('\n');
              const isRtl = containsArabic(joined);
              elements.push({
                id: makeId('txt'),
                type: 'text',
                x: rect.x,
                y: rect.y,
                width: rect.w,
                height: rect.h,
                rotation: rect.rot,
                html: escapeHtmlText(joined),
                fontSize: 20,
                fontFamily: 'sans',
                color: slideDark ? '#f8fafc' : '#0f172a',
                bgColor: slideDark ? 'rgba(30,41,59,0.7)' : 'rgba(248,250,252,0.9)',
                borderColor: slideDark ? '#475569' : '#cbd5e1',
                align: isRtl ? 'right' : 'left',
                dir: isRtl ? 'rtl' : 'ltr',
                step: 0,
              });
            }
          }
          continue;
        }

        if (node.localName === 'sp' || node.localName === 'cxnSp') {
          const spPr = getDirectChildByLocalName(node, 'spPr');
          const rect = spPr ? extractXfrm(spPr, gx, gy) : null;
          if (!rect) continue;

          const nvPr = getFirstByLocalName(node, 'nvPr');
          const ph = nvPr ? getFirstByLocalName(nvPr, 'ph') : null;
          const phType = ph?.getAttribute('type') || '';

          const prstGeom = spPr ? getFirstByLocalName(spPr, 'prstGeom') : null;
          const prst = prstGeom?.getAttribute('prst') || 'rect';
          const fillColor =
            parseColorFromFill(
              spPr ? getDirectChildByLocalName(spPr, 'solidFill') : null,
              themeColors
            ) || 'transparent';
          const ln = spPr ? getDirectChildByLocalName(spPr, 'ln') : null;
          const strokeColor =
            parseColorFromFill(
              ln ? getDirectChildByLocalName(ln, 'solidFill') : null,
              themeColors
            ) || (fillColor === 'transparent' ? 'transparent' : '#0284c7');

          const txBody = getDirectChildByLocalName(node, 'txBody');
          const paragraphs = txBody ? getDirectChildrenByLocalName(txBody, 'p') : [];

          let extractedLines: string[] = [];
          let firstFontPx = 0;
          let firstBold = false;
          let firstColor: string | null = null;
          let align: 'right' | 'center' | 'left' = 'right';
          let explicitRtl = false;

          for (const p of paragraphs) {
            const pPr = getDirectChildByLocalName(p, 'pPr');
            if (pPr) {
              const algn = pPr.getAttribute('algn');
              if (algn === 'ctr') align = 'center';
              else if (algn === 'l') align = 'left';
              else if (algn === 'r') align = 'right';
              if (pPr.getAttribute('rtl') === '1') explicitRtl = true;
            }
            let lineText = '';
            for (let c = 0; c < p.children.length; c++) {
              const child = p.children[c];
              if (child.localName === 'r' || child.localName === 'fld') {
                const rPr = getDirectChildByLocalName(child, 'rPr');
                if (rPr) {
                  if (!firstFontPx) {
                    const sz = Number(rPr.getAttribute('sz') || 0);
                    if (sz > 0) firstFontPx = Math.round((sz / 100) * 1.45);
                  }
                  if (!firstBold && rPr.getAttribute('b') === '1') firstBold = true;
                  if (!firstColor) {
                    const cFill = getDirectChildByLocalName(rPr, 'solidFill');
                    firstColor = parseColorFromFill(cFill, themeColors);
                  }
                }
                const tEl = getDirectChildByLocalName(child, 't');
                if (tEl && tEl.textContent) lineText += tEl.textContent;
              } else if (child.localName === 'br') {
                lineText += '\n';
              }
            }
            if (lineText.trim()) extractedLines.push(lineText);
          }

          const fullText = extractedLines.join('\n').trim();

          if (fullText) {
            const isTitlePlaceholder =
              phType === 'title' ||
              phType === 'ctrTitle' ||
              (!detectedTitle && fullText.length <= 70 && rect.y < BOARD_H * 0.25);

            if (!detectedTitle && (isTitlePlaceholder || fullText.length <= 70)) {
              detectedTitle = fullText.split('\n')[0].slice(0, 60);
            }
            const hasArabic = containsArabic(fullText);
            const isRtl = explicitRtl || hasArabic;
            if (!getFirstByLocalName(txBody!, 'pPr')?.getAttribute('algn')) {
              align = isRtl ? 'right' : 'left';
            }

            const defaultTxtColor = slideDark ? '#f8fafc' : '#0f172a';
            const computedFontSize = Math.max(
              16,
              Math.min(64, firstFontPx || (phType.includes('Title') ? 38 : 24))
            );
            const baseBorderColor =
              strokeColor === fillColor ? 'transparent' : strokeColor;

            // If splitParagraphs is enabled and this is a multi-paragraph body box, split line-by-line so teacher can reveal "شوي شوي"
            if (splitParagraphs && !isTitlePlaceholder && extractedLines.length > 1) {
              const count = extractedLines.length;
              const slotH = Math.max(44, Math.floor(rect.h / count));
              extractedLines.forEach((line, lIdx) => {
                const lineText = line.trim();
                if (!lineText) return;
                const lineHasArabic = containsArabic(lineText);
                const txtEl: TextBoardElement = {
                  id: makeId('txt'),
                  type: 'text',
                  x: rect.x,
                  y: rect.y + lIdx * slotH,
                  width: Math.max(80, rect.w),
                  height: Math.max(40, slotH - 4),
                  rotation: rect.rot,
                  html: escapeHtmlText(lineText),
                  fontSize: computedFontSize,
                  fontFamily: 'sans',
                  color: firstColor || defaultTxtColor,
                  bgColor: fillColor,
                  borderColor: baseBorderColor,
                  align,
                  dir: explicitRtl || lineHasArabic ? 'rtl' : 'ltr',
                  bold: firstBold,
                  step: 1, // temporary marker for body element ordering
                };
                elements.push(txtEl);
              });
            } else {
              const txtEl: TextBoardElement = {
                id: makeId('txt'),
                type: 'text',
                x: rect.x,
                y: rect.y,
                width: Math.max(80, rect.w),
                height: Math.max(40, rect.h),
                rotation: rect.rot,
                html: escapeHtmlText(fullText),
                fontSize: computedFontSize,
                fontFamily: 'sans',
                color: firstColor || defaultTxtColor,
                bgColor: fillColor,
                borderColor: baseBorderColor,
                align,
                dir: isRtl ? 'rtl' : 'ltr',
                bold: firstBold || phType.includes('Title'),
                step: isTitlePlaceholder ? 0 : 1,
              };
              elements.push(txtEl);
            }
          } else if (fillColor !== 'transparent' || strokeColor !== 'transparent') {
            const geoEl: GeometryBoardElement = {
              id: makeId('geo'),
              type: 'geometry',
              kind: mapPptxShapeToGeometry(prst),
              x: rect.x,
              y: rect.y,
              width: rect.w,
              height: rect.h,
              rotation: rect.rot,
              strokeColor: strokeColor === 'transparent' ? '#0284c7' : strokeColor,
              fillColor,
              fillOpacity: fillColor === 'transparent' ? 0 : 0.25,
              strokeWidth: 3,
              step: 0,
            };
            elements.push(geoEl);
          }
        }
      }
    };

    const spTree = getFirstByLocalName(slideDoc, 'spTree');
    if (spTree) {
      await parseSpTreeChildren(spTree);
    }

    // Assign sequential progressive reveal steps (top-to-bottom) to non-background, non-title items
    if (autoStepReveal) {
      const revealCandidates = elements
        .filter((el) => {
          if (el.locked) return false;
          if (el.type === 'text' && el.step === 0) return false; // slide title stays step 0
          return true;
        })
        .sort((a, b) => (Math.abs(a.y - b.y) > 28 ? a.y - b.y : b.x - a.x));

      revealCandidates.forEach((el, idx) => {
        el.step = idx + 1;
      });
    } else {
      elements.forEach((el) => {
        el.step = 0;
      });
    }

    slides.push({
      id: makeId('pg'),
      title: detectedTitle || `الشريحة ${sIdx + 1}`,
      background: slideDark ? 'dark' : 'white',
      customBgColor: slideBgColor,
      elements,
      strokes: [],
    });
  }

  const baseName = file.name.replace(/\.pptx$/i, '').trim() || 'عرض PowerPoint مستورد';
  return {
    title: baseName,
    slides,
    slideWidth: BOARD_W,
    slideHeight: BOARD_H,
  };
}

function stripHash(hex: string | undefined, fallback = '0f172a'): string {
  if (!hex || hex === 'transparent') return fallback;
  const clean = hex.replace('#', '').trim();
  if (/^[0-9a-fA-F]{6}$/.test(clean)) return clean.toUpperCase();
  return fallback;
}

function renderPatternOverlayDataUrl(page: BoardPage): string | null {
  if (page.background === 'white' || page.background === 'dark') return null;
  const isDark =
    Boolean(page.customBgColor && isDarkHex(page.customBgColor));
  const canvas = document.createElement('canvas');
  canvas.width = BOARD_W;
  canvas.height = BOARD_H;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  if (page.background === 'grid' || page.background === 'geometry') {
    ctx.strokeStyle = isDark ? 'rgba(148,163,184,0.16)' : 'rgba(15,23,42,0.08)';
    ctx.lineWidth = 1;
    for (let x = 0; x <= BOARD_W; x += 40) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, BOARD_H);
      ctx.stroke();
    }
    for (let y = 0; y <= BOARD_H; y += 40) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(BOARD_W, y);
      ctx.stroke();
    }
  }
  if (page.background === 'lined') {
    ctx.strokeStyle = isDark ? 'rgba(148,163,184,0.18)' : 'rgba(2,132,199,0.16)';
    ctx.lineWidth = 1;
    for (let y = 60; y <= BOARD_H; y += 44) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(BOARD_W, y);
      ctx.stroke();
    }
  }
  if (page.background === 'dots') {
    ctx.fillStyle = isDark ? 'rgba(148,163,184,0.28)' : 'rgba(15,23,42,0.18)';
    for (let x = 20; x < BOARD_W; x += 32) {
      for (let y = 20; y < BOARD_H; y += 32) {
        ctx.beginPath();
        ctx.arc(x, y, 1.8, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }
  if (page.background === 'geometry') {
    ctx.strokeStyle = 'rgba(2,132,199,0.55)';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(60, BOARD_H / 2);
    ctx.lineTo(BOARD_W - 60, BOARD_H / 2);
    ctx.moveTo(BOARD_W / 2, 60);
    ctx.lineTo(BOARD_W / 2, BOARD_H - 60);
    ctx.stroke();
  }
  return canvas.toDataURL('image/png');
}

function renderStrokesTransparentDataUrl(
  page: BoardPage,
  bounds: PageContentBounds
): string | null {
  const visible = page.strokes.filter((s) => !s.hidden && s.points.length > 0);
  if (visible.length === 0) return null;
  const scale = Math.min(1, 2400 / Math.max(bounds.width, bounds.height));
  const canvas = document.createElement('canvas');
  canvas.width = Math.max(1, Math.round(bounds.width * scale));
  canvas.height = Math.max(1, Math.round(bounds.height * scale));
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;
  ctx.scale(scale, scale);
  ctx.translate(-bounds.minX, -bounds.minY);
  for (const stroke of visible) {
    drawStrokeOnContext(ctx, stroke);
  }
  return canvas.toDataURL('image/png');
}

function renderEquationToPngDataUrl(el: EquationBoardElement): string | null {
  const w = Math.max(120, Math.round(el.width));
  const h = Math.max(48, Math.round(el.height));
  const canvas = document.createElement('canvas');
  canvas.width = w * 2;
  canvas.height = h * 2;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;
  ctx.scale(2, 2);
  drawEquationElementOnContext(ctx, {
    ...el,
    x: 0,
    y: 0,
    width: w,
    height: h,
    rotation: 0,
  });
  return canvas.toDataURL('image/png');
}

function renderGeometryToPngDataUrl(el: GeometryBoardElement): string | null {
  const w = Math.max(40, Math.round(el.width));
  const h = Math.max(40, Math.round(el.height));
  const margin = 36;
  const canvas = document.createElement('canvas');
  canvas.width = (w + margin * 2) * 2;
  canvas.height = (h + margin * 2) * 2;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;
  ctx.scale(2, 2);
  drawGeometryElementOnContext(ctx, {
    ...el,
    x: margin,
    y: margin,
    width: w,
    height: h,
    rotation: 0,
  });
  return canvas.toDataURL('image/png');
}

export async function exportProjectPptx(
  project: LessonProject,
  options: { scope: 'current' | 'all' }
): Promise<SaveBlobResult> {
  const pptx = new PptxGenJS();
  pptx.layout = 'LAYOUT_16x9'; // 10in x 5.625in
  pptx.rtlMode = true;
  pptx.title = project.title || 'Math Board Studio Lesson';
  pptx.author = project.teacher || 'Math Board Studio';
  pptx.subject = project.subject || 'الرياضيات';

  const pagesToExport =
    options.scope === 'current'
      ? [project.pages[project.activePageIndex] ?? project.pages[0]]
      : project.pages;

  for (const pg of pagesToExport) {
    const slide = pptx.addSlide();
    const bgColor = pg.customBgColor
      ? stripHash(pg.customBgColor, 'FFFFFF')
      : pg.background === 'dark'
      ? '0F172A'
      : 'FFFFFF';
    slide.background = { color: bgColor };

    const patternUrl = renderPatternOverlayDataUrl(pg);
    if (patternUrl) {
      slide.addImage({
        data: patternUrl,
        x: 0,
        y: 0,
        w: 10,
        h: 5.625,
      });
    }

    const bounds = computePageBounds(pg, BOARD_W, BOARD_H);
    const scaleIn = Math.min(10 / bounds.width, 5.625 / bounds.height);
    const offsetInX = (10 - bounds.width * scaleIn) / 2;
    const offsetInY = (5.625 - bounds.height * scaleIn) / 2;
    const toInX = (px: number) =>
      Number((offsetInX + (px - bounds.minX) * scaleIn).toFixed(3));
    const toInY = (px: number) =>
      Number((offsetInY + (px - bounds.minY) * scaleIn).toFixed(3));
    const toInSize = (px: number) => Number((px * scaleIn).toFixed(3));

    for (const el of pg.elements) {
      if (el.hidden) continue;
      const x = Math.max(0, toInX(el.x));
      const y = Math.max(0, toInY(el.y));
      const w = Math.max(0.25, Math.min(10 - x, toInSize(el.width)));
      const h = Math.max(0.2, Math.min(5.625 - y, toInSize(el.height)));

      if (el.type === 'image') {
        slide.addImage({
          data: el.src,
          x,
          y,
          w,
          h,
          rotate: el.rotation || 0,
        });
      } else if (el.type === 'text') {
        const plain = decodeHtmlEntities(el.html);
        const textColor = stripHash(
          el.color,
          pg.background === 'dark' ? 'F8FAFC' : '0F172A'
        );
        const fillHex =
          el.bgColor && el.bgColor !== 'transparent'
            ? stripHash(el.bgColor, 'FFFFFF')
            : undefined;
        const borderHex =
          el.borderColor && el.borderColor !== 'transparent'
            ? stripHash(el.borderColor, 'CBD5E1')
            : undefined;

        slide.addText(plain || ' ', {
          x,
          y,
          w,
          h,
          fontSize: Math.max(9, Math.round(el.fontSize * (bounds.width / BOARD_W > 1 ? 0.55 : 0.65))),
          bold: Boolean(el.bold),
          color: textColor,
          align: el.align,
          rtlMode: el.dir === 'rtl' || containsArabic(plain),
          valign: 'top',
          margin: 4,
          rotate: el.rotation || 0,
          fill: fillHex ? { color: fillHex } : undefined,
          line: borderHex ? { color: borderHex, width: 1 } : undefined,
        });
      } else if (el.type === 'equation') {
        const eqPng = renderEquationToPngDataUrl(el);
        if (eqPng) {
          slide.addImage({
            data: eqPng,
            x,
            y,
            w,
            h,
            rotate: el.rotation || 0,
          });
        }
      } else if (el.type === 'geometry') {
        const hasRichGeoOverlay =
          Boolean(el.label) ||
          el.kind === 'arc' ||
          el.kind === 'segment' ||
          el.kind === 'ray' ||
          (el.kind === 'circle' &&
            Boolean(
              el.circleFeatures &&
                (el.circleFeatures.center ||
                  el.circleFeatures.radius ||
                  el.circleFeatures.diameter ||
                  el.circleFeatures.chord ||
                  el.circleFeatures.tangent)
            )) ||
          ((el.kind === 'triangle' || el.kind === 'rightTriangle') &&
            Boolean(el.vertices || el.showAngles || el.showSides || el.vertexLabels)) ||
          (el.kind === 'polygon' && Boolean(el.sidesCount && el.sidesCount !== 6));

        if (hasRichGeoOverlay) {
          const geoPng = renderGeometryToPngDataUrl(el);
          if (geoPng) {
            const marginIn = toInSize(36);
            slide.addImage({
              data: geoPng,
              x: Math.max(0, x - marginIn),
              y: Math.max(0, y - marginIn),
              w: Math.min(10, w + marginIn * 2),
              h: Math.min(5.625, h + marginIn * 2),
              rotate: el.rotation || 0,
            });
            continue;
          }
        }

        const strokeHex = stripHash(el.strokeColor, '0284C7');
        const fillHex =
          el.fillColor && el.fillColor !== 'transparent'
            ? stripHash(el.fillColor, 'FFFFFF')
            : undefined;

        let shapeType = pptx.ShapeType.rect;
        if (el.kind === 'circle') shapeType = pptx.ShapeType.ellipse;
        else if (el.kind === 'triangle') shapeType = pptx.ShapeType.triangle;
        else if (el.kind === 'rightTriangle') shapeType = pptx.ShapeType.rtTriangle;
        else if (el.kind === 'parallelogram') shapeType = pptx.ShapeType.parallelogram;
        else if (el.kind === 'rhombus') shapeType = pptx.ShapeType.diamond;
        else if (el.kind === 'trapezoid') shapeType = pptx.ShapeType.trapezoid;
        else if (el.kind === 'arrow') shapeType = pptx.ShapeType.rightArrow;
        else if (el.kind === 'doubleArrow') shapeType = pptx.ShapeType.leftRightArrow;
        else if (el.kind === 'line') shapeType = pptx.ShapeType.line;
        else if (el.kind === 'polygon') shapeType = pptx.ShapeType.hexagon;

        slide.addShape(shapeType, {
          x,
          y,
          w,
          h,
          rotate: el.rotation || 0,
          fill: fillHex
            ? { color: fillHex, transparency: Math.round((1 - el.fillOpacity) * 100) }
            : undefined,
          line: { color: strokeHex, width: Math.max(1, el.strokeWidth) },
        });
      }
    }

    const inkOverlay = renderStrokesTransparentDataUrl(pg, bounds);
    if (inkOverlay) {
      slide.addImage({
        data: inkOverlay,
        x: offsetInX,
        y: offsetInY,
        w: Number((bounds.width * scaleIn).toFixed(3)),
        h: Number((bounds.height * scaleIn).toFixed(3)),
      });
    }
  }

  const safeTitle = (project.title || 'math_lesson').replace(
    /[^\u0600-\u06FFa-zA-Z0-9_-]/g,
    '_'
  );
  const outBlob = (await pptx.write({ outputType: 'blob' })) as Blob;
  return saveBlobSmart(
    outBlob,
    `${safeTitle}.pptx`,
    'application/vnd.openxmlformats-officedocument.presentationml.presentation'
  );
}
