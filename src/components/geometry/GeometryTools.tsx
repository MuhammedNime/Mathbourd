import React from 'react';
import { GeometryBoardElement, MeasuringToolState } from '../../types/studio';

interface GeometryRendererProps {
  el: GeometryBoardElement;
  selected: boolean;
  onDragVertex?: (index: 0 | 1 | 2, e: React.PointerEvent) => void;
}

function dist(a: { x: number; y: number }, b: { x: number; y: number }) {
  return Math.hypot(b.x - a.x, b.y - a.y);
}

function angleDeg(
  prev: { x: number; y: number },
  vertex: { x: number; y: number },
  next: { x: number; y: number }
) {
  const v1 = { x: prev.x - vertex.x, y: prev.y - vertex.y };
  const v2 = { x: next.x - vertex.x, y: next.y - vertex.y };
  const dot = v1.x * v2.x + v1.y * v2.y;
  const mag = Math.hypot(v1.x, v1.y) * Math.hypot(v2.x, v2.y);
  if (!mag) return 0;
  const cos = Math.max(-1, Math.min(1, dot / mag));
  return Math.round((Math.acos(cos) * 180) / Math.PI);
}

export const GeometryRenderer: React.FC<GeometryRendererProps> = ({
  el,
  selected,
  onDragVertex,
}) => {
  const w = Math.max(40, el.width);
  const h = Math.max(40, el.height);
  const pad = Math.max(10, el.strokeWidth + 6);
  const fillRgba =
    el.fillColor === 'transparent' ? 'none' : el.fillColor;
  const arrowId = `geo_arr_${el.id}`;
  const arrowStartId = `geo_arr_st_${el.id}`;

  const renderTriangle = () => {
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
    const pts = verts.map((v) => ({ x: v.x * w, y: v.y * h }));
    const labels = el.vertexLabels ?? ['أ', 'ب', 'جـ'];

    const sides = [
      { a: pts[0], b: pts[1] },
      { a: pts[1], b: pts[2] },
      { a: pts[2], b: pts[0] },
    ];

    const angles = [
      angleDeg(pts[2], pts[0], pts[1]),
      angleDeg(pts[0], pts[1], pts[2]),
      angleDeg(pts[1], pts[2], pts[0]),
    ];

    return (
      <>
        <polygon
          points={pts.map((p) => `${p.x},${p.y}`).join(' ')}
          fill={fillRgba}
          fillOpacity={el.fillOpacity}
          stroke={el.strokeColor}
          strokeWidth={el.strokeWidth}
          strokeLinejoin="round"
        />
        {el.kind === 'rightTriangle' && !el.vertices && (
          <polyline
            points={`${pts[1].x},${pts[1].y - 22} ${pts[1].x + 22},${pts[1].y - 22} ${pts[1].x + 22},${pts[1].y}`}
            fill="none"
            stroke={el.strokeColor}
            strokeWidth={Math.max(2, el.strokeWidth - 1)}
          />
        )}

        {el.showSides &&
          sides.map((s, idx) => {
            const mx = (s.a.x + s.b.x) / 2;
            const my = (s.a.y + s.b.y) / 2;
            const cm = (dist(s.a, s.b) / 36).toFixed(1);
            return (
              <text
                key={idx}
                x={mx}
                y={my - 6}
                textAnchor="middle"
                fill={el.strokeColor}
                fontSize="13"
                fontWeight="700"
              >
                {cm}
              </text>
            );
          })}

        {pts.map((p, idx) => (
          <g key={idx}>
            <text
              x={p.x + (p.x < w / 2 ? -16 : 16)}
              y={p.y + (p.y < h / 2 ? -10 : 18)}
              textAnchor="middle"
              fill={el.strokeColor}
              fontSize="17"
              fontWeight="800"
            >
              {labels[idx]}
              {el.showAngles ? ` (${angles[idx]}°)` : ''}
            </text>
            {selected && onDragVertex && (
              <circle
                cx={p.x}
                cy={p.y}
                r={8}
                fill="#f59e0b"
                stroke="#ffffff"
                strokeWidth={2}
                className="pointer-events-auto cursor-grab"
                onPointerDown={(e) => onDragVertex(idx as 0 | 1 | 2, e)}
              />
            )}
          </g>
        ))}
      </>
    );
  };

  const renderCircle = () => {
    const cx = w / 2;
    const cy = h / 2;
    const rx = (w - pad * 2) / 2;
    const ry = (h - pad * 2) / 2;
    const cf = el.circleFeatures ?? { center: true, radius: false };

    return (
      <>
        <ellipse
          cx={cx}
          cy={cy}
          rx={rx}
          ry={ry}
          fill={fillRgba}
          fillOpacity={el.fillOpacity}
          stroke={el.strokeColor}
          strokeWidth={el.strokeWidth}
        />
        {cf.center && (
          <>
            <circle cx={cx} cy={cy} r={4.5} fill={el.strokeColor} />
            <text
              x={cx + 12}
              y={cy - 8}
              fill={el.strokeColor}
              fontSize="15"
              fontWeight="700"
            >
              م
            </text>
          </>
        )}
        {cf.radius && (
          <>
            <line
              x1={cx}
              y1={cy}
              x2={cx + rx}
              y2={cy}
              stroke={el.strokeColor}
              strokeWidth={2.5}
              strokeDasharray="6 4"
            />
            <text
              x={cx + rx / 2}
              y={cy - 8}
              textAnchor="middle"
              fill={el.strokeColor}
              fontSize="14"
              fontWeight="700"
            >
              نق
            </text>
          </>
        )}
        {cf.diameter && (
          <line
            x1={cx - rx}
            y1={cy}
            x2={cx + rx}
            y2={cy}
            stroke={el.strokeColor}
            strokeWidth={2.5}
          />
        )}
        {cf.chord && (
          <line
            x1={cx - rx * 0.7}
            y1={cy - ry * 0.65}
            x2={cx + rx * 0.7}
            y2={cy - ry * 0.65}
            stroke={el.strokeColor}
            strokeWidth={2.5}
          />
        )}
        {cf.tangent && (
          <line
            x1={pad}
            y1={cy + ry}
            x2={w - pad}
            y2={cy + ry}
            stroke="#f59e0b"
            strokeWidth={2.5}
          />
        )}
      </>
    );
  };

  const renderPolygon = (n = 5) => {
    const cx = w / 2;
    const cy = h / 2;
    const rx = (w - pad * 2) / 2;
    const ry = (h - pad * 2) / 2;
    const pts: string[] = [];
    for (let i = 0; i < n; i++) {
      const a = -Math.PI / 2 + (i * 2 * Math.PI) / n;
      pts.push(`${cx + rx * Math.cos(a)},${cy + ry * Math.sin(a)}`);
    }
    return (
      <polygon
        points={pts.join(' ')}
        fill={fillRgba}
        fillOpacity={el.fillOpacity}
        stroke={el.strokeColor}
        strokeWidth={el.strokeWidth}
        strokeLinejoin="round"
      />
    );
  };

  return (
    <svg
      width={w}
      height={h}
      viewBox={`0 0 ${w} ${h}`}
      className="w-full h-full overflow-visible select-none pointer-events-none"
    >
      <defs>
        <marker
          id={arrowId}
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill={el.strokeColor} />
        </marker>
        <marker
          id={arrowStartId}
          viewBox="0 0 10 10"
          refX="2"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto"
        >
          <path d="M 10 1.5 L 1 5 L 10 8.5 z" fill={el.strokeColor} />
        </marker>
      </defs>

      {el.kind === 'line' && (
        <line
          x1={pad}
          y1={h / 2}
          x2={w - pad}
          y2={h / 2}
          stroke={el.strokeColor}
          strokeWidth={el.strokeWidth}
          markerStart={`url(#${arrowStartId})`}
          markerEnd={`url(#${arrowId})`}
        />
      )}

      {el.kind === 'segment' && (
        <>
          <line
            x1={pad}
            y1={h / 2}
            x2={w - pad}
            y2={h / 2}
            stroke={el.strokeColor}
            strokeWidth={el.strokeWidth}
            strokeLinecap="round"
          />
          <circle cx={pad} cy={h / 2} r={5} fill={el.strokeColor} />
          <circle cx={w - pad} cy={h / 2} r={5} fill={el.strokeColor} />
        </>
      )}

      {(el.kind === 'ray' || el.kind === 'arrow') && (
        <line
          x1={pad}
          y1={h / 2}
          x2={w - pad}
          y2={h / 2}
          stroke={el.strokeColor}
          strokeWidth={el.strokeWidth}
          strokeLinecap="round"
          markerEnd={`url(#${arrowId})`}
        />
      )}

      {el.kind === 'doubleArrow' && (
        <line
          x1={pad}
          y1={h / 2}
          x2={w - pad}
          y2={h / 2}
          stroke={el.strokeColor}
          strokeWidth={el.strokeWidth}
          strokeLinecap="round"
          markerStart={`url(#${arrowStartId})`}
          markerEnd={`url(#${arrowId})`}
        />
      )}

      {el.kind === 'arc' && (
        <path
          d={`M ${pad} ${h - pad} Q ${w / 2} ${pad * 0.4} ${w - pad} ${h - pad}`}
          fill="none"
          stroke={el.strokeColor}
          strokeWidth={el.strokeWidth}
          strokeLinecap="round"
        />
      )}

      {(el.kind === 'triangle' || el.kind === 'rightTriangle') && renderTriangle()}
      {el.kind === 'circle' && renderCircle()}

      {(el.kind === 'square' || el.kind === 'rect') && (
        <rect
          x={pad}
          y={pad}
          width={w - pad * 2}
          height={h - pad * 2}
          rx={4}
          fill={fillRgba}
          fillOpacity={el.fillOpacity}
          stroke={el.strokeColor}
          strokeWidth={el.strokeWidth}
        />
      )}

      {el.kind === 'parallelogram' && (
        <polygon
          points={`${pad + (w - pad * 2) * 0.22},${pad} ${w - pad},${pad} ${w - pad - (w - pad * 2) * 0.22},${h - pad} ${pad},${h - pad}`}
          fill={fillRgba}
          fillOpacity={el.fillOpacity}
          stroke={el.strokeColor}
          strokeWidth={el.strokeWidth}
          strokeLinejoin="round"
        />
      )}

      {el.kind === 'rhombus' && (
        <polygon
          points={`${w / 2},${pad} ${w - pad},${h / 2} ${w / 2},${h - pad} ${pad},${h / 2}`}
          fill={fillRgba}
          fillOpacity={el.fillOpacity}
          stroke={el.strokeColor}
          strokeWidth={el.strokeWidth}
          strokeLinejoin="round"
        />
      )}

      {el.kind === 'trapezoid' && (
        <polygon
          points={`${pad + (w - pad * 2) * 0.2},${pad} ${w - pad - (w - pad * 2) * 0.2},${pad} ${w - pad},${h - pad} ${pad},${h - pad}`}
          fill={fillRgba}
          fillOpacity={el.fillOpacity}
          stroke={el.strokeColor}
          strokeWidth={el.strokeWidth}
          strokeLinejoin="round"
        />
      )}

      {el.kind === 'polygon' && renderPolygon(el.sidesCount || 5)}

      {el.label && (
        <text
          x={w / 2}
          y={h / 2 + 5}
          textAnchor="middle"
          fill={el.strokeColor}
          fontSize="16"
          fontWeight="700"
        >
          {el.label}
        </text>
      )}
    </svg>
  );
};

/* Interactive Draggable & Rotatable Ruler Widget */
interface RulerWidgetProps {
  state: MeasuringToolState;
  onChange: (next: Partial<MeasuringToolState>) => void;
  onClose: () => void;
}

export const RulerWidget: React.FC<RulerWidgetProps> = ({
  state,
  onChange,
  onClose,
}) => {
  if (!state.visible) return null;
  const width = 520 * state.scale;
  const height = 74;

  const startDrag = (e: React.PointerEvent, mode: 'move' | 'rotate') => {
    e.stopPropagation();
    e.preventDefault();
    const sx = e.clientX;
    const sy = e.clientY;
    const origX = state.x;
    const origY = state.y;
    const origRot = state.rotation;
    const target = e.currentTarget as HTMLElement;
    target.setPointerCapture(e.pointerId);

    const onMove = (ev: PointerEvent) => {
      if (mode === 'move') {
        onChange({ x: origX + (ev.clientX - sx), y: origY + (ev.clientY - sy) });
      } else {
        const delta = (ev.clientX - sx + (ev.clientY - sy)) * 0.35;
        onChange({ rotation: Math.round(origRot + delta) });
      }
    };
    const onUp = () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
    };
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
  };

  return (
    <div
      style={{
        left: state.x,
        top: state.y,
        width,
        height,
        transform: `rotate(${state.rotation}deg)`,
        transformOrigin: 'center center',
      }}
      onPointerDown={(e) => startDrag(e, 'move')}
      className="fixed z-45 rounded-lg bg-amber-100/90 dark:bg-amber-200/85 border-2 border-amber-600 shadow-2xl select-none cursor-move text-slate-900 backdrop-blur-xs"
    >
      {/* Tick marks */}
      <svg width="100%" height="36" className="pointer-events-none">
        {Array.from({ length: Math.floor(width / 10) }).map((_, i) => {
          const isCm = i % 5 === 0;
          const x = i * 10 + 12;
          if (x > width - 12) return null;
          return (
            <g key={i}>
              <line
                x1={x}
                y1={0}
                x2={x}
                y2={isCm ? 20 : 10}
                stroke="#1e293b"
                strokeWidth={isCm ? 1.8 : 1}
              />
              {isCm && (
                <text
                  x={x}
                  y={32}
                  textAnchor="middle"
                  fontSize="10"
                  fontWeight="700"
                  fill="#0f172a"
                >
                  {i / 5}
                </text>
              )}
            </g>
          );
        })}
      </svg>

      {/* Controls */}
      <div className="flex items-center justify-between px-3 py-1 text-[11px] font-bold">
        <span className="font-mono tabular-nums">مسطرة ({state.rotation}°)</span>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onPointerDown={(e) => e.stopPropagation()}
            onClick={() => onChange({ scale: Math.max(0.7, state.scale - 0.15) })}
            className="px-1.5 py-0.5 rounded bg-amber-300/80 hover:bg-amber-400 cursor-pointer"
          >
            -
          </button>
          <button
            type="button"
            onPointerDown={(e) => e.stopPropagation()}
            onClick={() => onChange({ scale: Math.min(1.8, state.scale + 0.15) })}
            className="px-1.5 py-0.5 rounded bg-amber-300/80 hover:bg-amber-400 cursor-pointer"
          >
            +
          </button>
          <button
            type="button"
            onPointerDown={(e) => startDrag(e, 'rotate')}
            className="px-2 py-0.5 rounded bg-sky-600 text-white cursor-grab"
            title="اسحب لتدوير المسطرة"
          >
            تدوير ⟳
          </button>
          <button
            type="button"
            onPointerDown={(e) => e.stopPropagation()}
            onClick={onClose}
            className="px-1.5 py-0.5 rounded bg-red-600 text-white cursor-pointer"
          >
            ×
          </button>
        </div>
      </div>
    </div>
  );
};

/* Interactive Draggable & Rotatable Protractor Widget */
export const ProtractorWidget: React.FC<RulerWidgetProps> = ({
  state,
  onChange,
  onClose,
}) => {
  if (!state.visible) return null;
  const r = 160 * state.scale;
  const w = r * 2 + 24;
  const h = r + 48;

  const startDrag = (e: React.PointerEvent, mode: 'move' | 'rotate') => {
    e.stopPropagation();
    e.preventDefault();
    const sx = e.clientX;
    const sy = e.clientY;
    const origX = state.x;
    const origY = state.y;
    const origRot = state.rotation;
    const target = e.currentTarget as HTMLElement;
    target.setPointerCapture(e.pointerId);

    const onMove = (ev: PointerEvent) => {
      if (mode === 'move') {
        onChange({ x: origX + (ev.clientX - sx), y: origY + (ev.clientY - sy) });
      } else {
        onChange({ rotation: Math.round(origRot + (ev.clientX - sx) * 0.4) });
      }
    };
    const onUp = () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
    };
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
  };

  const cx = w / 2;
  const cy = r + 14;

  return (
    <div
      style={{
        left: state.x,
        top: state.y,
        width: w,
        height: h,
        transform: `rotate(${state.rotation}deg)`,
        transformOrigin: `${cx}px ${cy}px`,
      }}
      onPointerDown={(e) => startDrag(e, 'move')}
      className="fixed z-45 select-none cursor-move"
    >
      <svg width={w} height={h} className="overflow-visible drop-shadow-xl">
        <path
          d={`M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy} Z`}
          fill="rgba(56, 189, 248, 0.2)"
          stroke="#0284c7"
          strokeWidth="2.5"
        />
        <circle cx={cx} cy={cy} r={5} fill="#f59e0b" stroke="#0f172a" strokeWidth={1.5} />
        {Array.from({ length: 19 }).map((_, idx) => {
          const deg = idx * 10;
          const rad = (deg * Math.PI) / 180;
          const x1 = cx + r * Math.cos(Math.PI - rad);
          const y1 = cy - r * Math.sin(Math.PI - rad);
          const x2 = cx + (r - (deg % 30 === 0 ? 18 : 10)) * Math.cos(Math.PI - rad);
          const y2 = cy - (r - (deg % 30 === 0 ? 18 : 10)) * Math.sin(Math.PI - rad);
          const tx = cx + (r - 28) * Math.cos(Math.PI - rad);
          const ty = cy - (r - 28) * Math.sin(Math.PI - rad);
          return (
            <g key={deg}>
              <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#0f172a" strokeWidth="1.5" />
              {deg % 30 === 0 && (
                <text
                  x={tx}
                  y={ty + 4}
                  textAnchor="middle"
                  fontSize="11"
                  fontWeight="700"
                  fill="#0f172a"
                >
                  {deg}°
                </text>
              )}
            </g>
          );
        })}
      </svg>
      <div className="flex items-center justify-center gap-1.5 -mt-6 text-[11px] font-bold">
        <button
          type="button"
          onPointerDown={(e) => startDrag(e, 'rotate')}
          className="px-2 py-0.5 rounded bg-sky-600 text-white cursor-grab"
        >
          تدوير ({state.rotation}°)
        </button>
        <button
          type="button"
          onPointerDown={(e) => e.stopPropagation()}
          onClick={() => onChange({ scale: Math.max(0.7, state.scale - 0.15) })}
          className="px-1.5 py-0.5 rounded bg-slate-800 text-white cursor-pointer"
        >
          -
        </button>
        <button
          type="button"
          onPointerDown={(e) => e.stopPropagation()}
          onClick={() => onChange({ scale: Math.min(1.6, state.scale + 0.15) })}
          className="px-1.5 py-0.5 rounded bg-slate-800 text-white cursor-pointer"
        >
          +
        </button>
        <button
          type="button"
          onPointerDown={(e) => e.stopPropagation()}
          onClick={onClose}
          className="px-1.5 py-0.5 rounded bg-red-600 text-white cursor-pointer"
        >
          ×
        </button>
      </div>
    </div>
  );
};
