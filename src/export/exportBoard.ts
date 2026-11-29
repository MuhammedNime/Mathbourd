import {
  BoardElement,
  BoardPage,
  GeometryBoardElement,
  InkStroke,
  LessonProject,
  TextBoardElement,
} from '../types/studio';
import { saveBlobSmart, SaveBlobResult } from '../utils/nativeSave';

export function roundRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  const rad = Math.max(0, Math.min(r, Math.min(w, h) / 2));
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.arcTo(x + w, y, x + w, y + h, rad);
  ctx.arcTo(x + w, y + h, x, y + h, rad);
  ctx.arcTo(x, y + h, x, y, rad);
  ctx.arcTo(x, y, x + w, y, rad);
  ctx.closePath();
}

export function getPageBgHex(page: BoardPage): string {
  if (page.customBgColor) return page.customBgColor;
  if (page.background === 'dark') return '#0f172a';
  return '#ffffff';
}

export function drawGridOnCanvas(
  ctx: CanvasRenderingContext2D,
  page: BoardPage,
  w: number,
  h: number,
  offsetX = 0,
  offsetY = 0
) {
  const isDark = page.background === 'dark';
  ctx.save();

  const startX = Math.floor(offsetX / 40) * 40;
  const startY = Math.floor(offsetY / 40) * 40;
  const endX = offsetX + w;
  const endY = offsetY + h;

  if (page.background === 'grid' || page.background === 'geometry') {
    ctx.strokeStyle = isDark ? 'rgba(148,163,184,0.16)' : 'rgba(15,23,42,0.08)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let x = startX; x <= endX; x += 40) {
      ctx.moveTo(x, offsetY);
      ctx.lineTo(x, endY);
    }
    for (let y = startY; y <= endY; y += 40) {
      ctx.moveTo(offsetX, y);
      ctx.lineTo(endX, y);
    }
    ctx.stroke();
  }

  if (page.background === 'lined') {
    ctx.strokeStyle = isDark ? 'rgba(148,163,184,0.18)' : 'rgba(2,132,199,0.16)';
    ctx.lineWidth = 1;
    const lineStartY = Math.floor((offsetY - 16) / 44) * 44 + 16;
    ctx.beginPath();
    for (let y = lineStartY; y <= endY; y += 44) {
      ctx.moveTo(offsetX, y);
      ctx.lineTo(endX, y);
    }
    ctx.stroke();
  }

  if (page.background === 'dots') {
    ctx.fillStyle = isDark ? 'rgba(148,163,184,0.28)' : 'rgba(15,23,42,0.2)';
    const dotStartX = Math.floor(offsetX / 32) * 32 + 16;
    const dotStartY = Math.floor(offsetY / 32) * 32 + 16;
    for (let x = dotStartX; x < endX; x += 32) {
      for (let y = dotStartY; y < endY; y += 32) {
        ctx.beginPath();
        ctx.arc(x, y, 1.8, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  if (page.background === 'geometry') {
    ctx.strokeStyle = isDark ? 'rgba(56,189,248,0.6)' : 'rgba(2,132,199,0.5)';
    ctx.lineWidth = 2.2;
    const cx = 640;
    const cy = 360;
    ctx.beginPath();
    ctx.moveTo(Math.min(offsetX, -4000), cy);
    ctx.lineTo(Math.max(endX, 4000), cy);
    ctx.moveTo(cx, Math.min(offsetY, -4000));
    ctx.lineTo(cx, Math.max(endY, 4000));
    ctx.stroke();
  }

  ctx.restore();
}

export function drawStrokeOnContext(
  ctx: CanvasRenderingContext2D,
  s: InkStroke
) {
  if (s.hidden || s.points.length === 0) return;
  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.globalAlpha = s.opacity;
  ctx.strokeStyle = s.color;
  ctx.fillStyle = s.color;

  if (s.points.length === 1) {
    const pt = s.points[0];
    ctx.beginPath();
    ctx.arc(pt.x, pt.y, (s.width * pt.p) / 2, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    return;
  }

  for (let i = 1; i < s.points.length; i++) {
    const prev = s.points[i - 1];
    const curr = s.points[i];
    const next = s.points[i + 1];
    const pressure = s.tool === 'highlighter' ? 1 : 0.45 + curr.p * 0.85;
    ctx.lineWidth = s.width * pressure;
    ctx.beginPath();
    if (i === 1) {
      ctx.moveTo(prev.x, prev.y);
      ctx.lineTo((prev.x + curr.x) / 2, (prev.y + curr.y) / 2);
    } else {
      const p0 = s.points[i - 2];
      const m1x = (p0.x + prev.x) / 2;
      const m1y = (p0.y + prev.y) / 2;
      const m2x = (prev.x + curr.x) / 2;
      const m2y = (prev.y + curr.y) / 2;
      ctx.moveTo(m1x, m1y);
      ctx.quadraticCurveTo(prev.x, prev.y, m2x, m2y);
    }
    if (!next && i === s.points.length - 1) {
      ctx.lineTo(curr.x, curr.y);
    }
    ctx.stroke();
  }
  ctx.restore();
}

export function decodeHtmlEntities(raw: string): string {
  return raw
    .replace(
      /<span[^>]*class=["']fr["'][^>]*>\s*<span[^>]*>(.*?)<\/span>\s*<span[^>]*>(.*?)<\/span>\s*<\/span>/gi,
      ' ($1/$2) '
    )
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/div>|<\/p>/gi, '\n')
    .replace(/<[^>]+>/g, '')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&')
    .replace(/&nbsp;/g, ' ')
    .trim();
}

interface ParsedTextBlock {
  kind: 'text' | 'flexRow';
  text?: string;
  flexItems?: string[];
  fontSize: number;
  color: string;
  bold: boolean;
  marginBottom: number;
}

const textParseCache = new Map<string, ParsedTextBlock[]>();

function parseRichTextBlocks(el: TextBoardElement): ParsedTextBlock[] {
  const cacheKey = `${el.html}|${el.fontSize}|${el.color}|${Boolean(el.bold)}`;
  const hit = textParseCache.get(cacheKey);
  if (hit) return hit;

  const fallback: ParsedTextBlock[] = decodeHtmlEntities(el.html)
    .split('\n')
    .map((line) => ({
      kind: 'text' as const,
      text: line,
      fontSize: el.fontSize,
      color: el.color,
      bold: Boolean(el.bold),
      marginBottom: 4,
    }));

  if (typeof document === 'undefined' || !/<[a-z][\s\S]*>/i.test(el.html)) {
    if (textParseCache.size > 400) textParseCache.clear();
    textParseCache.set(cacheKey, fallback);
    return fallback;
  }

  try {
    const root = document.createElement('div');
    root.innerHTML = el.html.replace(
      /<span[^>]*class=["']fr["'][^>]*>\s*<span[^>]*>(.*?)<\/span>\s*<span[^>]*>(.*?)<\/span>\s*<\/span>/gi,
      ' ($1 / $2) '
    );

    const blocks: ParsedTextBlock[] = [];
    const pushInlineText = (
      txt: string,
      fontSize: number,
      color: string,
      bold: boolean,
      marginBottom = 4
    ) => {
      const cleaned = txt.replace(/\u00a0/g, ' ').trim();
      if (!cleaned) return;
      for (const line of cleaned.split('\n')) {
        blocks.push({
          kind: 'text',
          text: line,
          fontSize,
          color,
          bold,
          marginBottom,
        });
      }
    };

    const walk = (
      node: Node,
      curFontSize: number,
      curColor: string,
      curBold: boolean
    ) => {
      if (node.nodeType === Node.TEXT_NODE) {
        const val = node.textContent || '';
        if (val.trim()) {
          pushInlineText(val, curFontSize, curColor, curBold, 4);
        }
        return;
      }
      if (node.nodeType !== Node.ELEMENT_NODE) return;
      const elem = node as HTMLElement;
      const tag = elem.tagName.toLowerCase();
      if (tag === 'br') {
        blocks.push({
          kind: 'text',
          text: '',
          fontSize: curFontSize,
          color: curColor,
          bold: curBold,
          marginBottom: 2,
        });
        return;
      }

      const styleFs = parseFloat(elem.style?.fontSize || '');
      const nextFs = Number.isFinite(styleFs) && styleFs > 0 ? styleFs : curFontSize;
      const nextColor = elem.style?.color || curColor;
      const fw = elem.style?.fontWeight || '';
      const nextBold =
        curBold ||
        tag === 'b' ||
        tag === 'strong' ||
        fw === 'bold' ||
        Number(fw) >= 600;
      const mb = parseFloat(elem.style?.marginBottom || '') || 4;

      if (
        elem.style?.display === 'flex' &&
        elem.children.length >= 2
      ) {
        const items = Array.from(elem.children)
          .map((c) => (c.textContent || '').trim())
          .filter(Boolean);
        if (items.length >= 2) {
          blocks.push({
            kind: 'flexRow',
            flexItems: items,
            fontSize: nextFs,
            color: nextColor,
            bold: nextBold,
            marginBottom: mb,
          });
          return;
        }
      }

      // Check if element only contains inline nodes/text
      const hasBlockChild = Array.from(elem.children).some((c) => {
        const ct = c.tagName.toLowerCase();
        return ct === 'div' || ct === 'p';
      });
      if (!hasBlockChild && (tag === 'div' || tag === 'p')) {
        const txt = (elem.innerText || elem.textContent || '').trim();
        pushInlineText(txt, nextFs, nextColor, nextBold, mb);
        return;
      }

      for (const child of Array.from(elem.childNodes)) {
        walk(child, nextFs, nextColor, nextBold);
      }
    };

    for (const child of Array.from(root.childNodes)) {
      walk(child, el.fontSize, el.color, Boolean(el.bold));
    }

    const result = blocks.length > 0 ? blocks : fallback;
    if (textParseCache.size > 400) textParseCache.clear();
    textParseCache.set(cacheKey, result);
    return result;
  } catch {
    return fallback;
  }
}

export function drawTextElementOnContext(
  ctx: CanvasRenderingContext2D,
  el: TextBoardElement
) {
  ctx.save();
  ctx.translate(el.x + el.width / 2, el.y + el.height / 2);
  ctx.rotate(((el.rotation || 0) * Math.PI) / 180);
  const ox = -el.width / 2;
  const oy = -el.height / 2;

  if (el.bgColor && el.bgColor !== 'transparent') {
    ctx.fillStyle = el.bgColor;
    roundRectPath(ctx, ox, oy, el.width, el.height, 12);
    ctx.fill();
  }
  if (el.borderColor && el.borderColor !== 'transparent') {
    ctx.strokeStyle = el.borderColor;
    ctx.lineWidth = 2;
    roundRectPath(ctx, ox, oy, el.width, el.height, 12);
    ctx.stroke();
  }

  // Clip inside element bounds so text never bleeds outside its card
  ctx.save();
  roundRectPath(ctx, ox, oy, el.width, el.height, 12);
  ctx.clip();

  const fontFamily =
    el.fontFamily === 'display'
      ? '"Cairo", "IBM Plex Sans Arabic", sans-serif'
      : el.fontFamily === 'mono'
      ? '"IBM Plex Mono", monospace'
      : '"IBM Plex Sans Arabic", sans-serif';
  ctx.direction = el.dir === 'ltr' ? 'ltr' : 'rtl';
  ctx.textBaseline = 'alphabetic';

  const padX = 14;
  const padY = 10;
  const maxW = Math.max(40, el.width - padX * 2);
  const blocks = parseRichTextBlocks(el);

  let curY = oy + padY;

  for (const blk of blocks) {
    ctx.fillStyle = blk.color || el.color;
    ctx.font = `${blk.bold ? 'bold ' : ''}${blk.fontSize}px ${fontFamily}`;
    const lineH = blk.fontSize * 1.48;

    if (blk.kind === 'flexRow' && blk.flexItems && blk.flexItems.length >= 2) {
      const baselineY = curY + blk.fontSize;
      if (baselineY > oy + el.height + blk.fontSize) break;
      const first = blk.flexItems[0];
      const second = blk.flexItems[blk.flexItems.length - 1];
      const isRtl = el.dir !== 'ltr';
      // First item on start side (right in RTL), last item on end side (left in RTL)
      ctx.textAlign = isRtl ? 'right' : 'left';
      ctx.fillText(
        first,
        isRtl ? ox + el.width - padX : ox + padX,
        baselineY,
        maxW * 0.62
      );
      ctx.textAlign = isRtl ? 'left' : 'right';
      ctx.fillText(
        second,
        isRtl ? ox + padX : ox + el.width - padX,
        baselineY,
        maxW * 0.36
      );
      curY += lineH + blk.marginBottom * 0.5;
      continue;
    }

    const lineText = blk.text ?? '';
    if (!lineText) {
      curY += lineH * 0.6;
      continue;
    }

    const words = lineText.split(/\s+/).filter(Boolean);
    const wrappedLines: string[] = [];
    if (words.length === 0) {
      wrappedLines.push('');
    } else {
      let current = words[0];
      for (let i = 1; i < words.length; i++) {
        const candidate = `${current} ${words[i]}`;
        if (ctx.measureText(candidate).width <= maxW) {
          current = candidate;
        } else {
          wrappedLines.push(current);
          current = words[i];
        }
      }
      wrappedLines.push(current);
    }

    ctx.textAlign =
      el.align === 'center' ? 'center' : el.align === 'left' ? 'left' : 'right';
    const tx =
      el.align === 'center'
        ? 0
        : el.align === 'left'
        ? ox + padX
        : ox + el.width - padX;

    for (const line of wrappedLines) {
      const baselineY = curY + blk.fontSize;
      if (baselineY > oy + el.height + 6) break;
      ctx.fillText(line, tx, baselineY, maxW);
      curY += lineH;
    }
    curY += blk.marginBottom * 0.35;
  }

  ctx.restore();
  ctx.restore();
}

export function drawGeometryElementOnContext(
  ctx: CanvasRenderingContext2D,
  el: GeometryBoardElement
) {
  ctx.save();
  ctx.translate(el.x + el.width / 2, el.y + el.height / 2);
  ctx.rotate(((el.rotation || 0) * Math.PI) / 180);
  const w = Math.max(40, el.width);
  const h = Math.max(40, el.height);
  const ox = -w / 2;
  const oy = -h / 2;

  ctx.strokeStyle = el.strokeColor;
  ctx.lineWidth = el.strokeWidth;
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';
  const hasFill = Boolean(el.fillColor && el.fillColor !== 'transparent');
  ctx.fillStyle = hasFill ? el.fillColor : 'rgba(0,0,0,0)';

  const pad = Math.max(10, el.strokeWidth + 6);
  const innerW = Math.max(8, w - pad * 2);
  const innerH = Math.max(8, h - pad * 2);

  const fillShapeIfNeeded = () => {
    if (!hasFill) return;
    ctx.save();
    ctx.globalAlpha = el.fillOpacity;
    ctx.fill();
    ctx.restore();
  };

  if (el.kind === 'rect' || el.kind === 'square') {
    roundRectPath(ctx, ox + pad, oy + pad, innerW, innerH, 4);
    fillShapeIfNeeded();
    ctx.stroke();
  } else if (el.kind === 'circle') {
    const cx = 0;
    const cy = 0;
    const rx = innerW / 2;
    const ry = innerH / 2;
    ctx.beginPath();
    ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
    fillShapeIfNeeded();
    ctx.stroke();

    const cf = el.circleFeatures ?? { center: true, radius: false };
    if (cf.center) {
      ctx.save();
      ctx.fillStyle = el.strokeColor;
      ctx.beginPath();
      ctx.arc(cx, cy, 4.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.font = 'bold 15px "IBM Plex Sans Arabic", "Cairo", sans-serif';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'alphabetic';
      ctx.fillText('م', cx + 12, cy - 8);
      ctx.restore();
    }
    if (cf.radius) {
      ctx.save();
      ctx.strokeStyle = el.strokeColor;
      ctx.lineWidth = 2.5;
      ctx.setLineDash([6, 4]);
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + rx, cy);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = el.strokeColor;
      ctx.font = 'bold 14px "IBM Plex Sans Arabic", "Cairo", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'alphabetic';
      ctx.fillText('نق', cx + rx / 2, cy - 8);
      ctx.restore();
    }
    if (cf.diameter) {
      ctx.save();
      ctx.strokeStyle = el.strokeColor;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(cx - rx, cy);
      ctx.lineTo(cx + rx, cy);
      ctx.stroke();
      ctx.restore();
    }
    if (cf.chord) {
      ctx.save();
      ctx.strokeStyle = el.strokeColor;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(cx - rx * 0.7, cy - ry * 0.65);
      ctx.lineTo(cx + rx * 0.7, cy - ry * 0.65);
      ctx.stroke();
      ctx.restore();
    }
    if (cf.tangent) {
      ctx.save();
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(ox + pad, cy + ry);
      ctx.lineTo(ox + w - pad, cy + ry);
      ctx.stroke();
      ctx.restore();
    }
  } else if (el.kind === 'arc') {
    ctx.beginPath();
    ctx.moveTo(ox + pad, oy + h - pad);
    ctx.quadraticCurveTo(0, oy + pad * 0.4, ox + w - pad, oy + h - pad);
    ctx.stroke();
  } else if (el.kind === 'triangle' || el.kind === 'rightTriangle') {
    const verts =
      el.vertices ??
      (el.kind === 'rightTriangle'
        ? [
            { x: 0.12, y: 0.12 },
            { x: 0.12, y: 0.88 },
            { x: 0.88, y: 0.88 },
          ]
        : [
            { x: 0.5, y: 0.1 },
            { x: 0.9, y: 0.88 },
            { x: 0.1, y: 0.88 },
          ]);
    const pts = verts.map((v) => ({ x: ox + v.x * w, y: oy + v.y * h }));
    ctx.beginPath();
    ctx.moveTo(pts[0].x, pts[0].y);
    ctx.lineTo(pts[1].x, pts[1].y);
    ctx.lineTo(pts[2].x, pts[2].y);
    ctx.closePath();
    fillShapeIfNeeded();
    ctx.stroke();

    if (el.kind === 'rightTriangle' && !el.vertices) {
      ctx.save();
      ctx.lineWidth = Math.max(2, el.strokeWidth - 1);
      ctx.beginPath();
      ctx.moveTo(pts[1].x, pts[1].y - 22);
      ctx.lineTo(pts[1].x + 22, pts[1].y - 22);
      ctx.lineTo(pts[1].x + 22, pts[1].y);
      ctx.stroke();
      ctx.restore();
    }

    if (el.showSides) {
      const sides = [
        { a: pts[0], b: pts[1] },
        { a: pts[1], b: pts[2] },
        { a: pts[2], b: pts[0] },
      ];
      ctx.save();
      ctx.fillStyle = el.strokeColor;
      ctx.font = 'bold 13px "IBM Plex Sans Arabic", "Cairo", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'alphabetic';
      for (const s of sides) {
        const mx = (s.a.x + s.b.x) / 2;
        const my = (s.a.y + s.b.y) / 2;
        const cm = (Math.hypot(s.b.x - s.a.x, s.b.y - s.a.y) / 36).toFixed(1);
        ctx.fillText(cm, mx, my - 6);
      }
      ctx.restore();
    }

    const triAngle = (
      prev: { x: number; y: number },
      vertex: { x: number; y: number },
      next: { x: number; y: number }
    ) => {
      const v1x = prev.x - vertex.x;
      const v1y = prev.y - vertex.y;
      const v2x = next.x - vertex.x;
      const v2y = next.y - vertex.y;
      const mag = Math.hypot(v1x, v1y) * Math.hypot(v2x, v2y);
      if (!mag) return 0;
      const cos = Math.max(-1, Math.min(1, (v1x * v2x + v1y * v2y) / mag));
      return Math.round((Math.acos(cos) * 180) / Math.PI);
    };

    const labels = el.vertexLabels ?? ['أ', 'ب', 'جـ'];
    const angles = [
      triAngle(pts[2], pts[0], pts[1]),
      triAngle(pts[0], pts[1], pts[2]),
      triAngle(pts[1], pts[2], pts[0]),
    ];

    if (el.vertexLabels || el.showAngles) {
      ctx.save();
      ctx.fillStyle = el.strokeColor;
      ctx.font = '800 17px "IBM Plex Sans Arabic", "Cairo", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'alphabetic';
      pts.forEach((p, idx) => {
        const lx = p.x + (p.x < 0 ? -16 : 16);
        const ly = p.y + (p.y < 0 ? -10 : 18);
        const txt = `${labels[idx] || ''}${el.showAngles ? ` (${angles[idx]}°)` : ''}`;
        if (txt.trim()) ctx.fillText(txt, lx, ly);
      });
      ctx.restore();
    }
  } else if (el.kind === 'parallelogram') {
    ctx.beginPath();
    ctx.moveTo(ox + pad + innerW * 0.22, oy + pad);
    ctx.lineTo(ox + w - pad, oy + pad);
    ctx.lineTo(ox + w - pad - innerW * 0.22, oy + h - pad);
    ctx.lineTo(ox + pad, oy + h - pad);
    ctx.closePath();
    fillShapeIfNeeded();
    ctx.stroke();
  } else if (el.kind === 'rhombus') {
    ctx.beginPath();
    ctx.moveTo(0, oy + pad);
    ctx.lineTo(ox + w - pad, 0);
    ctx.lineTo(0, oy + h - pad);
    ctx.lineTo(ox + pad, 0);
    ctx.closePath();
    fillShapeIfNeeded();
    ctx.stroke();
  } else if (el.kind === 'trapezoid') {
    ctx.beginPath();
    ctx.moveTo(ox + pad + innerW * 0.2, oy + pad);
    ctx.lineTo(ox + w - pad - innerW * 0.2, oy + pad);
    ctx.lineTo(ox + w - pad, oy + h - pad);
    ctx.lineTo(ox + pad, oy + h - pad);
    ctx.closePath();
    fillShapeIfNeeded();
    ctx.stroke();
  } else if (el.kind === 'polygon') {
    const n = Math.max(3, Math.min(16, el.sidesCount || 5));
    const rx = innerW / 2;
    const ry = innerH / 2;
    ctx.beginPath();
    for (let i = 0; i < n; i++) {
      const a = -Math.PI / 2 + (i * 2 * Math.PI) / n;
      const px = rx * Math.cos(a);
      const py = ry * Math.sin(a);
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    fillShapeIfNeeded();
    ctx.stroke();
  } else if (el.kind === 'segment') {
    ctx.beginPath();
    ctx.moveTo(ox + pad, 0);
    ctx.lineTo(ox + w - pad, 0);
    ctx.stroke();
    ctx.fillStyle = el.strokeColor;
    ctx.beginPath();
    ctx.arc(ox + pad, 0, 5, 0, Math.PI * 2);
    ctx.arc(ox + w - pad, 0, 5, 0, Math.PI * 2);
    ctx.fill();
  } else {
    // line, ray, arrow, doubleArrow
    const x1 = ox + pad;
    const x2 = ox + w - pad;
    ctx.beginPath();
    ctx.moveTo(x1, 0);
    ctx.lineTo(x2, 0);
    ctx.stroke();
    const head = Math.max(9, el.strokeWidth * 2.8);
    if (el.kind === 'arrow' || el.kind === 'doubleArrow' || el.kind === 'ray' || el.kind === 'line') {
      ctx.fillStyle = el.strokeColor;
      ctx.beginPath();
      ctx.moveTo(x2 + 2, 0);
      ctx.lineTo(x2 - head, -head * 0.55);
      ctx.lineTo(x2 - head, head * 0.55);
      ctx.closePath();
      ctx.fill();
    }
    if (el.kind === 'doubleArrow' || el.kind === 'line') {
      ctx.fillStyle = el.strokeColor;
      ctx.beginPath();
      ctx.moveTo(x1 - 2, 0);
      ctx.lineTo(x1 + head, -head * 0.55);
      ctx.lineTo(x1 + head, head * 0.55);
      ctx.closePath();
      ctx.fill();
    }
  }

  if (el.label) {
    ctx.save();
    ctx.fillStyle = el.strokeColor;
    ctx.font = 'bold 16px "IBM Plex Sans Arabic", "Cairo", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    ctx.fillText(el.label, 0, 5);
    ctx.restore();
  }

  ctx.restore();
}

export function formatLatexForCanvas(latex: string): string {
  return latex
    .replace(/\\dfrac\{([^}]*)\}\{([^}]*)\}/g, '($1)/($2)')
    .replace(/\\frac\{([^}]*)\}\{([^}]*)\}/g, '($1)/($2)')
    .replace(/\\binom\{([^}]*)\}\{([^}]*)\}/g, 'C($1,$2)')
    .replace(/\\sqrt\[([^\]]*)\]\{([^}]*)\}/g, '$1√($2)')
    .replace(/\\sqrt\{([^}]*)\}/g, '√($1)')
    .replace(/\\text\{([^}]*)\}/g, '$1')
    .replace(/\\color\{[^}]*\}\{([^}]*)\}/g, '$1')
    .replace(/\\(?:vec|overrightarrow|overline|widehat)\{([^}]*)\}/g, '$1')
    .replace(/\\left|\\right/g, '')
    .replace(/\^\{\\circ\}|\\circ/g, '°')
    .replace(/\\times/g, '×')
    .replace(/\\div/g, '÷')
    .replace(/\\cdot/g, '·')
    .replace(/\\pm/g, '±')
    .replace(/\\pi/g, 'π')
    .replace(/\\theta/g, 'θ')
    .replace(/\\alpha/g, 'α')
    .replace(/\\beta/g, 'β')
    .replace(/\\lambda/g, 'λ')
    .replace(/\\Delta/g, 'Δ')
    .replace(/\\infty/g, '∞')
    .replace(/\\sum/g, '∑')
    .replace(/\\prod/g, '∏')
    .replace(/\\int/g, '∫')
    .replace(/\\lim/g, 'lim')
    .replace(/\\leq|\\le/g, '≤')
    .replace(/\\geq|\\ge/g, '≥')
    .replace(/\\neq/g, '≠')
    .replace(/\\approx/g, '≈')
    .replace(/\\sim/g, '∼')
    .replace(/\\cong/g, '≅')
    .replace(/\\perp/g, '⊥')
    .replace(/\\parallel/g, '∥')
    .replace(/\\angle/g, '∠')
    .replace(/\\triangle/g, '△')
    .replace(/\\iff/g, '⇔')
    .replace(/\\Rightarrow/g, '⇒')
    .replace(/\\to|\\rightarrow/g, '→')
    .replace(/\\begin\{[^}]*\}|\\end\{[^}]*\}/g, ' ')
    .replace(/\\\\/g, '  ')
    .replace(/&/g, ' ')
    .replace(/[{}]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

// Structured Canvas 2D Math AST for crisp stacked fractions, radicals, and powers
type MathNode =
  | { type: 'seq'; items: MathNode[] }
  | { type: 'text'; value: string }
  | { type: 'frac'; num: MathNode; den: MathNode }
  | { type: 'sqrt'; body: MathNode; index?: MathNode }
  | { type: 'sup'; base: MathNode; exp: MathNode }
  | { type: 'sub'; base: MathNode; sub: MathNode };

const LATEX_SYMBOLS: Record<string, string> = {
  sin: 'sin',
  cos: 'cos',
  tan: 'tan',
  cot: 'cot',
  log: 'log',
  ln: 'ln',
  lim: 'lim',
  times: '×',
  div: '÷',
  cdot: '·',
  pm: '±',
  mp: '∓',
  pi: 'π',
  theta: 'θ',
  alpha: 'α',
  beta: 'β',
  gamma: 'γ',
  lambda: 'λ',
  Delta: 'Δ',
  delta: 'δ',
  infty: '∞',
  sum: '∑',
  prod: '∏',
  int: '∫',
  leq: '≤',
  le: '≤',
  geq: '≥',
  ge: '≥',
  neq: '≠',
  approx: '≈',
  sim: '∼',
  cong: '≅',
  perp: '⊥',
  parallel: '∥',
  angle: '∠',
  triangle: '△',
  iff: '⇔',
  Rightarrow: '⇒',
  Leftarrow: '⇐',
  to: '→',
  rightarrow: '→',
  leftarrow: '←',
  circ: '°',
  quad: '  ',
  qquad: '   ',
  square: '□',
  degree: '°',
};

function readBracedGroup(src: string, pos: number): { content: string; next: number } {
  while (pos < src.length && src[pos] === ' ') pos++;
  if (pos >= src.length) return { content: '', next: pos };
  if (src[pos] !== '{') {
    return { content: src[pos], next: pos + 1 };
  }
  let depth = 0;
  const start = pos + 1;
  for (let i = pos; i < src.length; i++) {
    if (src[i] === '{') depth++;
    else if (src[i] === '}') {
      depth--;
      if (depth === 0) {
        return { content: src.slice(start, i), next: i + 1 };
      }
    }
  }
  return { content: src.slice(start), next: src.length };
}

function readBracketGroup(src: string, pos: number): { content: string; next: number } | null {
  while (pos < src.length && src[pos] === ' ') pos++;
  if (src[pos] !== '[') return null;
  const end = src.indexOf(']', pos + 1);
  if (end === -1) return null;
  return { content: src.slice(pos + 1, end), next: end + 1 };
}

function parseLatexToAst(latex: string): MathNode {
  const cleaned = latex
    .replace(/\\left|\\right/g, '')
    .replace(/\\begin\{[^}]*\}|\\end\{[^}]*\}/g, ' ')
    .replace(/\\\\/g, '  ')
    .replace(/&/g, ' ');

  const items: MathNode[] = [];
  let i = 0;

  while (i < cleaned.length) {
    const ch = cleaned[i];
    if (ch === ' ' || ch === '\t' || ch === '\n') {
      if (items.length > 0) {
        const last = items[items.length - 1];
        if (!(last.type === 'text' && last.value.endsWith(' '))) {
          items.push({ type: 'text', value: ' ' });
        }
      }
      i++;
      continue;
    }

    if (ch === '\\') {
      let j = i + 1;
      while (j < cleaned.length && /[a-zA-Z]/.test(cleaned[j])) j++;
      const cmd = cleaned.slice(i + 1, j);
      if (!cmd) {
        items.push({ type: 'text', value: cleaned[j] || '' });
        i = j + 1;
        continue;
      }
      if (cmd === 'frac' || cmd === 'dfrac' || cmd === 'tfrac') {
        const g1 = readBracedGroup(cleaned, j);
        const g2 = readBracedGroup(cleaned, g1.next);
        items.push({
          type: 'frac',
          num: parseLatexToAst(g1.content),
          den: parseLatexToAst(g2.content),
        });
        i = g2.next;
        continue;
      }
      if (cmd === 'sqrt') {
        const opt = readBracketGroup(cleaned, j);
        const bodyStart = opt ? opt.next : j;
        const g = readBracedGroup(cleaned, bodyStart);
        items.push({
          type: 'sqrt',
          index: opt ? parseLatexToAst(opt.content) : undefined,
          body: parseLatexToAst(g.content),
        });
        i = g.next;
        continue;
      }
      if (cmd === 'text' || cmd === 'mathrm' || cmd === 'mathbf' || cmd === 'overline' || cmd === 'vec' || cmd === 'overrightarrow' || cmd === 'widehat') {
        const g = readBracedGroup(cleaned, j);
        items.push({ type: 'text', value: formatLatexForCanvas(g.content) });
        i = g.next;
        continue;
      }
      if (cmd === 'color') {
        const gCol = readBracedGroup(cleaned, j);
        const gVal = readBracedGroup(cleaned, gCol.next);
        items.push(parseLatexToAst(gVal.content));
        i = gVal.next;
        continue;
      }
      const mapped = LATEX_SYMBOLS[cmd];
      items.push({ type: 'text', value: mapped !== undefined ? mapped : cmd });
      i = j;
      continue;
    }

    if ((ch === '^' || ch === '_') && items.length > 0) {
      const base = items.pop()!;
      const g = readBracedGroup(cleaned, i + 1);
      const child = parseLatexToAst(g.content);
      items.push(
        ch === '^' ? { type: 'sup', base, exp: child } : { type: 'sub', base, sub: child }
      );
      i = g.next;
      continue;
    }

    if (ch === '{') {
      const g = readBracedGroup(cleaned, i);
      items.push(parseLatexToAst(g.content));
      i = g.next;
      continue;
    }

    // Consume plain text / digits / operators
    let j = i + 1;
    while (
      j < cleaned.length &&
      cleaned[j] !== '\\' &&
      cleaned[j] !== '^' &&
      cleaned[j] !== '_' &&
      cleaned[j] !== '{' &&
      cleaned[j] !== '}'
    ) {
      j++;
    }
    const rawSeg = cleaned.slice(i, j);
    if (rawSeg.trim()) {
      items.push({ type: 'text', value: rawSeg });
    }
    i = j;
  }

  return items.length === 1 ? items[0] : { type: 'seq', items };
}

interface MathBox {
  w: number;
  h: number;
  midY: number; // distance from top of box to baseline/math axis
}

function measureMathNode(
  ctx: CanvasRenderingContext2D,
  node: MathNode,
  fs: number
): MathBox {
  if (node.type === 'text') {
    ctx.font = `bold ${fs}px "IBM Plex Sans Arabic", "Cairo", "Times New Roman", serif`;
    const w = Math.max(fs * 0.25, ctx.measureText(node.value).width);
    const h = fs * 1.25;
    return { w, h, midY: h * 0.56 };
  }
  if (node.type === 'seq') {
    if (node.items.length === 0) return { w: 0, h: fs, midY: fs * 0.5 };
    const boxes = node.items.map((it) => measureMathNode(ctx, it, fs));
    const totalW = boxes.reduce((s, b) => s + b.w, 0);
    const maxAbove = Math.max(...boxes.map((b) => b.midY));
    const maxBelow = Math.max(...boxes.map((b) => b.h - b.midY));
    return { w: totalW, h: maxAbove + maxBelow, midY: maxAbove };
  }
  if (node.type === 'frac') {
    const subFs = Math.max(12, fs * 0.78);
    const numB = measureMathNode(ctx, node.num, subFs);
    const denB = measureMathNode(ctx, node.den, subFs);
    const w = Math.max(numB.w, denB.w) + fs * 0.4;
    const gap = Math.max(4, fs * 0.18);
    const h = numB.h + gap + denB.h;
    return { w, h, midY: numB.h + gap / 2 };
  }
  if (node.type === 'sqrt') {
    const bodyB = measureMathNode(ctx, node.body, fs);
    const radW = fs * 0.55;
    const idxW = node.index ? measureMathNode(ctx, node.index, fs * 0.55).w * 0.7 : 0;
    const padTop = fs * 0.22;
    return {
      w: idxW + radW + bodyB.w + 8,
      h: bodyB.h + padTop,
      midY: padTop + bodyB.midY,
    };
  }
  if (node.type === 'sup') {
    const baseB = measureMathNode(ctx, node.base, fs);
    const expB = measureMathNode(ctx, node.exp, Math.max(11, fs * 0.62));
    const lift = fs * 0.35;
    const above = Math.max(baseB.midY, expB.h * 0.65 + lift);
    const below = baseB.h - baseB.midY;
    return { w: baseB.w + expB.w + 2, h: above + below, midY: above };
  }
  // sub
  const baseB = measureMathNode(ctx, node.base, fs);
  const subB = measureMathNode(ctx, node.sub, Math.max(11, fs * 0.62));
  const drop = fs * 0.28;
  const above = baseB.midY;
  const below = Math.max(baseB.h - baseB.midY, subB.h * 0.55 + drop);
  return { w: baseB.w + subB.w + 2, h: above + below, midY: above };
}

function drawMathNode(
  ctx: CanvasRenderingContext2D,
  node: MathNode,
  fs: number,
  leftX: number,
  axisY: number
): number {
  if (node.type === 'text') {
    ctx.font = `bold ${fs}px "IBM Plex Sans Arabic", "Cairo", "Times New Roman", serif`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.direction = 'ltr';
    ctx.fillText(node.value, leftX, axisY);
    return Math.max(fs * 0.25, ctx.measureText(node.value).width);
  }
  if (node.type === 'seq') {
    let curX = leftX;
    for (const item of node.items) {
      curX += drawMathNode(ctx, item, fs, curX, axisY);
    }
    return curX - leftX;
  }
  if (node.type === 'frac') {
    const subFs = Math.max(12, fs * 0.78);
    const numB = measureMathNode(ctx, node.num, subFs);
    const denB = measureMathNode(ctx, node.den, subFs);
    const w = Math.max(numB.w, denB.w) + fs * 0.4;
    const gap = Math.max(4, fs * 0.18);

    // Draw fraction bar at axisY
    ctx.save();
    ctx.lineWidth = Math.max(1.8, fs * 0.065);
    ctx.beginPath();
    ctx.moveTo(leftX + 3, axisY);
    ctx.lineTo(leftX + w - 3, axisY);
    ctx.stroke();
    ctx.restore();

    const numX = leftX + (w - numB.w) / 2;
    const numAxisY = axisY - gap / 2 - (numB.h - numB.midY);
    drawMathNode(ctx, node.num, subFs, numX, numAxisY);

    const denX = leftX + (w - denB.w) / 2;
    const denAxisY = axisY + gap / 2 + denB.midY;
    drawMathNode(ctx, node.den, subFs, denX, denAxisY);
    return w;
  }
  if (node.type === 'sqrt') {
    const bodyB = measureMathNode(ctx, node.body, fs);
    const radW = fs * 0.55;
    const idxFs = Math.max(10, fs * 0.55);
    const idxB = node.index ? measureMathNode(ctx, node.index, idxFs) : null;
    const idxW = idxB ? idxB.w * 0.7 : 0;
    const topY = axisY - bodyB.midY - fs * 0.14;
    const botY = axisY + (bodyB.h - bodyB.midY);
    const rx = leftX + idxW;

    if (node.index && idxB) {
      drawMathNode(ctx, node.index, idxFs, leftX, axisY - fs * 0.25);
    }

    ctx.save();
    ctx.lineWidth = Math.max(1.8, fs * 0.065);
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(rx + 2, axisY + fs * 0.05);
    ctx.lineTo(rx + radW * 0.42, botY - 2);
    ctx.lineTo(rx + radW * 0.9, topY);
    ctx.lineTo(rx + radW + bodyB.w + 6, topY);
    ctx.stroke();
    ctx.restore();

    drawMathNode(ctx, node.body, fs, rx + radW + 2, axisY);
    return idxW + radW + bodyB.w + 8;
  }
  if (node.type === 'sup') {
    const bw = drawMathNode(ctx, node.base, fs, leftX, axisY);
    const expFs = Math.max(11, fs * 0.62);
    const ew = drawMathNode(ctx, node.exp, expFs, leftX + bw + 2, axisY - fs * 0.36);
    return bw + ew + 2;
  }
  // sub
  const bw = drawMathNode(ctx, node.base, fs, leftX, axisY);
  const subFs = Math.max(11, fs * 0.62);
  const sw = drawMathNode(ctx, node.sub, subFs, leftX + bw + 2, axisY + fs * 0.28);
  return bw + sw + 2;
}

export function drawEquationElementOnContext(
  ctx: CanvasRenderingContext2D,
  el: Extract<BoardElement, { type: 'equation' }>
) {
  ctx.save();
  ctx.translate(el.x + el.width / 2, el.y + el.height / 2);
  ctx.rotate(((el.rotation || 0) * Math.PI) / 180);
  if (el.bgColor && el.bgColor !== 'transparent') {
    ctx.fillStyle = el.bgColor;
    roundRectPath(ctx, -el.width / 2, -el.height / 2, el.width, el.height, 10);
    ctx.fill();
  }

  ctx.fillStyle = el.color;
  ctx.strokeStyle = el.color;

  const ast = parseLatexToAst(el.latex || '\\square');
  const maxW = Math.max(40, el.width - 16);
  const maxH = Math.max(24, el.height - 12);
  let fs = el.fontSize;
  let box = measureMathNode(ctx, ast, fs);
  const scaleDown = Math.min(1, maxW / Math.max(1, box.w), maxH / Math.max(1, box.h));
  if (scaleDown < 1) {
    fs = Math.max(12, fs * scaleDown);
    box = measureMathNode(ctx, ast, fs);
  }

  const startX = -box.w / 2;
  const axisY = box.midY - box.h / 2;
  drawMathNode(ctx, ast, fs, startX, axisY);
  ctx.restore();
}

function loadImg(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

export interface PageContentBounds {
  minX: number;
  minY: number;
  width: number;
  height: number;
}

export function computePageBounds(
  page: BoardPage,
  minWidth = 1280,
  minHeight = 720
): PageContentBounds {
  let minX = 0;
  let minY = 0;
  let maxX = minWidth;
  let maxY = minHeight;

  for (const el of page.elements) {
    if (el.hidden) continue;
    minX = Math.min(minX, Math.floor(el.x - 24));
    minY = Math.min(minY, Math.floor(el.y - 24));
    maxX = Math.max(maxX, Math.ceil(el.x + el.width + 24));
    maxY = Math.max(maxY, Math.ceil(el.y + el.height + 24));
  }

  for (const s of page.strokes) {
    if (s.hidden || s.points.length === 0) continue;
    const pad = Math.ceil(s.width + 24);
    for (const p of s.points) {
      minX = Math.min(minX, Math.floor(p.x - pad));
      minY = Math.min(minY, Math.floor(p.y - pad));
      maxX = Math.max(maxX, Math.ceil(p.x + pad));
      maxY = Math.max(maxY, Math.ceil(p.y + pad));
    }
  }

  const width = Math.min(4800, Math.max(minWidth, maxX - minX));
  const height = Math.min(4800, Math.max(minHeight, maxY - minY));
  return { minX, minY, width, height };
}

export async function renderPageToDataUrl(
  page: BoardPage,
  width = 1280,
  height = 720,
  logicalHeight?: number
): Promise<string> {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';

  const bounds = computePageBounds(page, 1280, Math.max(720, logicalHeight || 720));
  const baseW = bounds.width;
  const baseH = logicalHeight ? Math.max(bounds.height, logicalHeight) : bounds.height;
  const fitScale = Math.min(width / baseW, height / baseH);
  const padX = (width - baseW * fitScale) / 2;
  const padY = (height - baseH * fitScale) / 2;

  ctx.fillStyle = getPageBgHex(page);
  ctx.fillRect(0, 0, width, height);

  ctx.save();
  ctx.translate(padX, padY);
  ctx.scale(fitScale, fitScale);
  ctx.translate(-bounds.minX, -bounds.minY);

  drawGridOnCanvas(ctx, page, baseW, baseH, bounds.minX, bounds.minY);

  for (const el of page.elements) {
    if (el.hidden) continue;
    if (el.type === 'image') {
      const img = await loadImg(el.src);
      if (img) {
        ctx.save();
        ctx.globalAlpha = el.opacity;
        ctx.translate(el.x + el.width / 2, el.y + el.height / 2);
        ctx.rotate((el.rotation * Math.PI) / 180);
        ctx.drawImage(img, -el.width / 2, -el.height / 2, el.width, el.height);
        ctx.restore();
      }
    } else if (el.type === 'text') {
      drawTextElementOnContext(ctx, el);
    } else if (el.type === 'equation') {
      drawEquationElementOnContext(ctx, el);
    } else if (el.type === 'geometry') {
      drawGeometryElementOnContext(ctx, el);
    }
  }

  for (const stroke of page.strokes) {
    drawStrokeOnContext(ctx, stroke);
  }

  ctx.restore();
  return canvas.toDataURL('image/png');
}

export async function downloadPagePng(
  page: BoardPage,
  fileName: string
): Promise<SaveBlobResult> {
  const bounds = computePageBounds(page);
  const outW = Math.min(2560, Math.max(1920, bounds.width));
  const outH = Math.max(720, Math.min(4096, Math.round((bounds.height / bounds.width) * outW)));
  const url = await renderPageToDataUrl(page, outW, outH, bounds.height);
  const res = await fetch(url);
  const blob = await res.blob();
  const safeName = (fileName || 'math_board').replace(
    /[^\u0600-\u06FFa-zA-Z0-9_-]/g,
    '_'
  );
  return saveBlobSmart(blob, `${safeName}.png`, 'image/png');
}

export async function exportProjectPdf(
  project: LessonProject,
  options: {
    scope: 'current' | 'all';
    orientation: 'landscape' | 'portrait';
    format: 'a4' | '16x9';
  }
): Promise<SaveBlobResult> {
  const pagesToExport =
    options.scope === 'current'
      ? [project.pages[project.activePageIndex] ?? project.pages[0]]
      : project.pages;

  const { jsPDF } = await import('jspdf');
  const is16x9 = options.format === '16x9';
  const pdf = new jsPDF({
    orientation: is16x9 ? 'landscape' : options.orientation,
    unit: 'px',
    format: is16x9 ? [1280, 720] : 'a4',
  });

  const pageW = pdf.internal.pageSize.getWidth();
  const pageH = pdf.internal.pageSize.getHeight();

  for (let i = 0; i < pagesToExport.length; i++) {
    if (i > 0) pdf.addPage();
    const pg = pagesToExport[i];
    const bounds = computePageBounds(pg);
    const renderW = Math.min(2200, Math.max(1280, bounds.width));
    const renderH = Math.max(720, Math.min(3600, Math.round((bounds.height / bounds.width) * renderW)));
    const dataUrl = await renderPageToDataUrl(pg, renderW, renderH, bounds.height);
    const ratio = Math.min(pageW / renderW, pageH / renderH);
    const drawW = renderW * ratio;
    const drawH = renderH * ratio;
    const dx = (pageW - drawW) / 2;
    const dy = (pageH - drawH) / 2;
    pdf.addImage(dataUrl, 'PNG', dx, dy, drawW, drawH);
  }

  const safeTitle = (project.title || 'math_lesson').replace(
    /[^\u0600-\u06FFa-zA-Z0-9_-]/g,
    '_'
  );
  const pdfBlob = pdf.output('blob');
  return saveBlobSmart(pdfBlob, `${safeTitle}.pdf`, 'application/pdf');
}
