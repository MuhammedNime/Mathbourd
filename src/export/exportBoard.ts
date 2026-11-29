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

function getPageBgHex(page: BoardPage): string {
  if (page.customBgColor) return page.customBgColor;
  if (page.background === 'dark') return '#0f172a';
  return '#ffffff';
}

export function drawGridOnCanvas(
  ctx: CanvasRenderingContext2D,
  page: BoardPage,
  w: number,
  h: number
) {
  const isDark = page.background === 'dark';
  ctx.save();

  if (page.background === 'grid' || page.background === 'geometry') {
    ctx.strokeStyle = isDark ? 'rgba(148,163,184,0.16)' : 'rgba(15,23,42,0.08)';
    ctx.lineWidth = 1;
    for (let x = 0; x <= w; x += 40) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    for (let y = 0; y <= h; y += 40) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }
  }

  if (page.background === 'lined') {
    ctx.strokeStyle = isDark ? 'rgba(148,163,184,0.18)' : 'rgba(2,132,199,0.15)';
    ctx.lineWidth = 1;
    for (let y = 60; y <= h; y += 44) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }
  }

  if (page.background === 'dots') {
    ctx.fillStyle = isDark ? 'rgba(148,163,184,0.28)' : 'rgba(15,23,42,0.18)';
    for (let x = 20; x < w; x += 32) {
      for (let y = 20; y < h; y += 32) {
        ctx.beginPath();
        ctx.arc(x, y, 1.8, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  if (page.background === 'geometry') {
    ctx.strokeStyle = isDark ? 'rgba(56,189,248,0.65)' : 'rgba(2,132,199,0.55)';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(60, h / 2);
    ctx.lineTo(w - 60, h / 2);
    ctx.moveTo(w / 2, 60);
    ctx.lineTo(w / 2, h - 60);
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

  const plain = decodeHtmlEntities(el.html);
  const fontFamily =
    el.fontFamily === 'display'
      ? '"Cairo", "IBM Plex Sans Arabic", sans-serif'
      : el.fontFamily === 'mono'
      ? '"IBM Plex Mono", monospace'
      : '"IBM Plex Sans Arabic", sans-serif';
  ctx.fillStyle = el.color;
  ctx.font = `${el.bold ? 'bold ' : ''}${el.fontSize}px ${fontFamily}`;
  ctx.textAlign =
    el.align === 'center' ? 'center' : el.align === 'left' ? 'left' : 'right';
  ctx.direction = el.dir === 'ltr' ? 'ltr' : 'rtl';

  const maxW = Math.max(40, el.width - 28);
  const lineH = el.fontSize * 1.45;
  const paragraphs = plain.split('\n');
  const wrappedLines: string[] = [];

  for (const para of paragraphs) {
    const words = para.split(/\s+/).filter(Boolean);
    if (words.length === 0) {
      wrappedLines.push('');
      continue;
    }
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

  const tx =
    el.align === 'center'
      ? 0
      : el.align === 'left'
      ? ox + 14
      : ox + el.width - 14;
  let ty = oy + el.fontSize + 10;
  for (const line of wrappedLines) {
    if (ty > oy + el.height + el.fontSize) break;
    ctx.fillText(line, tx, ty, maxW);
    ty += lineH;
  }

  ctx.restore();
}

export function drawGeometryElementOnContext(
  ctx: CanvasRenderingContext2D,
  el: GeometryBoardElement
) {
  ctx.save();
  ctx.translate(el.x + el.width / 2, el.y + el.height / 2);
  ctx.rotate(((el.rotation || 0) * Math.PI) / 180);
  const ox = -el.width / 2;
  const oy = -el.height / 2;

  ctx.strokeStyle = el.strokeColor;
  ctx.lineWidth = el.strokeWidth;
  const hasFill = el.fillColor && el.fillColor !== 'transparent';
  ctx.fillStyle = hasFill ? el.fillColor : 'rgba(0,0,0,0)';

  const pad = 10;
  const w = Math.max(8, el.width - pad * 2);
  const h = Math.max(8, el.height - pad * 2);

  if (el.kind === 'rect' || el.kind === 'square') {
    if (hasFill) {
      ctx.save();
      ctx.globalAlpha = el.fillOpacity;
      ctx.fillRect(ox + pad, oy + pad, w, h);
      ctx.restore();
    }
    ctx.strokeRect(ox + pad, oy + pad, w, h);
  } else if (el.kind === 'circle' || el.kind === 'arc') {
    ctx.beginPath();
    ctx.ellipse(0, 0, w / 2, h / 2, 0, 0, el.kind === 'arc' ? Math.PI : Math.PI * 2);
    if (hasFill && el.kind === 'circle') {
      ctx.save();
      ctx.globalAlpha = el.fillOpacity;
      ctx.fill();
      ctx.restore();
    }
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
    ctx.beginPath();
    ctx.moveTo(ox + verts[0].x * el.width, oy + verts[0].y * el.height);
    ctx.lineTo(ox + verts[1].x * el.width, oy + verts[1].y * el.height);
    ctx.lineTo(ox + verts[2].x * el.width, oy + verts[2].y * el.height);
    ctx.closePath();
    if (hasFill) {
      ctx.save();
      ctx.globalAlpha = el.fillOpacity;
      ctx.fill();
      ctx.restore();
    }
    ctx.stroke();
  } else if (el.kind === 'parallelogram') {
    ctx.beginPath();
    ctx.moveTo(ox + el.width * 0.22, oy + pad);
    ctx.lineTo(ox + el.width - pad, oy + pad);
    ctx.lineTo(ox + el.width * 0.78, oy + el.height - pad);
    ctx.lineTo(ox + pad, oy + el.height - pad);
    ctx.closePath();
    if (hasFill) {
      ctx.save();
      ctx.globalAlpha = el.fillOpacity;
      ctx.fill();
      ctx.restore();
    }
    ctx.stroke();
  } else if (el.kind === 'rhombus') {
    ctx.beginPath();
    ctx.moveTo(0, oy + pad);
    ctx.lineTo(ox + el.width - pad, 0);
    ctx.lineTo(0, oy + el.height - pad);
    ctx.lineTo(ox + pad, 0);
    ctx.closePath();
    if (hasFill) {
      ctx.save();
      ctx.globalAlpha = el.fillOpacity;
      ctx.fill();
      ctx.restore();
    }
    ctx.stroke();
  } else {
    ctx.beginPath();
    ctx.moveTo(ox + 12, 0);
    ctx.lineTo(ox + el.width - 12, 0);
    ctx.stroke();
    if (el.kind === 'arrow' || el.kind === 'doubleArrow' || el.kind === 'ray') {
      ctx.beginPath();
      ctx.moveTo(ox + el.width - 24, -8);
      ctx.lineTo(ox + el.width - 10, 0);
      ctx.lineTo(ox + el.width - 24, 8);
      ctx.stroke();
    }
    if (el.kind === 'doubleArrow') {
      ctx.beginPath();
      ctx.moveTo(ox + 24, -8);
      ctx.lineTo(ox + 10, 0);
      ctx.lineTo(ox + 24, 8);
      ctx.stroke();
    }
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
  ctx.font = `bold ${el.fontSize}px "IBM Plex Mono", "Times New Roman", serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const readable = formatLatexForCanvas(el.latex);
  ctx.fillText(readable, 0, 0, el.width - 12);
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

export async function renderPageToDataUrl(
  page: BoardPage,
  width = 1600,
  height = 900,
  logicalHeight = 900
): Promise<string> {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';

  const baseW = 1600;
  const baseH = Math.max(900, logicalHeight);
  const scaleX = width / baseW;
  const scaleY = height / baseH;

  ctx.save();
  ctx.scale(scaleX, scaleY);

  ctx.fillStyle = getPageBgHex(page);
  ctx.fillRect(0, 0, baseW, baseH);
  drawGridOnCanvas(ctx, page, baseW, baseH);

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
  let maxY = 900;
  for (const el of page.elements) {
    if (!el.hidden) maxY = Math.max(maxY, el.y + el.height + 40);
  }
  for (const s of page.strokes) {
    if (!s.hidden) {
      for (const p of s.points) {
        maxY = Math.max(maxY, p.y + 40);
      }
    }
  }
  const logicalH = maxY > 920 ? Math.min(3600, Math.ceil(maxY)) : 900;
  const outW = 1920;
  const outH = Math.round((logicalH / 1600) * outW);
  const url = await renderPageToDataUrl(page, outW, outH, logicalH);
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
    const dataUrl = await renderPageToDataUrl(pg, 1600, 900);
    const ratio = Math.min(pageW / 1600, pageH / 900);
    const drawW = 1600 * ratio;
    const drawH = 900 * ratio;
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
