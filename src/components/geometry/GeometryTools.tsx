import React, { useRef, useState } from 'react';
import {
  CompassToolState,
  GeometryBoardElement,
  InkPoint,
  MeasuringToolState,
  ViewportState,
} from '../../types/studio';
import { roundRectPath } from '../../export/exportBoard';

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

function normalizeDeg(deg: number): number {
  let d = deg % 360;
  if (d > 180) d -= 360;
  if (d <= -180) d += 360;
  return Math.round(d);
}

function applyAngleSnap(deg: number, snapEnabled: boolean, step = 15): number {
  const norm = normalizeDeg(deg);
  if (!snapEnabled) return norm;
  const snapped = Math.round(norm / step) * step;
  return Math.abs(norm - snapped) <= 4 ? normalizeDeg(snapped) : norm;
}

function shortestAngleDiffRad(fromRad: number, toRad: number): number {
  return Math.atan2(Math.sin(toRad - fromRad), Math.cos(toRad - fromRad));
}

function sampleLinePoints(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  viewport: ViewportState
): InkPoint[] {
  const length = Math.hypot(x2 - x1, y2 - y1);
  const steps = Math.max(4, Math.min(80, Math.ceil(length / 10)));
  const pts: InkPoint[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const vx = x1 + (x2 - x1) * t;
    const vy = y1 + (y2 - y1) * t;
    pts.push({
      x: (vx - viewport.x) / viewport.zoom,
      y: (vy - viewport.y) / viewport.zoom,
      p: 0.7,
    });
  }
  return pts;
}

function sampleArcPoints(
  cx: number,
  cy: number,
  radius: number,
  startRad: number,
  sweepRad: number,
  viewport: ViewportState
): InkPoint[] {
  const absDeg = (Math.abs(sweepRad) * 180) / Math.PI;
  const steps = Math.max(6, Math.min(140, Math.ceil(absDeg / 3)));
  const pts: InkPoint[] = [];
  for (let i = 0; i <= steps; i++) {
    const a = startRad + (sweepRad * i) / steps;
    const vx = cx + radius * Math.cos(a);
    const vy = cy + radius * Math.sin(a);
    pts.push({
      x: (vx - viewport.x) / viewport.zoom,
      y: (vy - viewport.y) / viewport.zoom,
      p: 0.7,
    });
  }
  return pts;
}

export const GeometryRenderer: React.FC<GeometryRendererProps> = ({
  el,
  selected,
  onDragVertex,
}) => {
  const w = Math.max(40, el.width);
  const h = Math.max(40, el.height);
  const pad = Math.max(10, el.strokeWidth + 6);
  const fillRgba = el.fillColor === 'transparent' ? 'none' : el.fillColor;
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

/* ============================================================================
   1. VIRTUAL RULER WIDGET (Move, 2-Finger Touch Rotate, Snap Edge Line Drawing)
   ============================================================================ */

interface InstrumentCommonProps {
  containerRef: React.RefObject<HTMLDivElement | null>;
  viewport: ViewportState;
  penColor: string;
  penWidth: number;
  snapAngles: boolean;
  onCommitStroke: (points: InkPoint[]) => void;
  onClose: () => void;
}

interface RulerWidgetProps extends InstrumentCommonProps {
  state: MeasuringToolState;
  onChange: (next: Partial<MeasuringToolState>) => void;
}

export const RulerWidget: React.FC<RulerWidgetProps> = ({
  state,
  containerRef,
  viewport,
  penColor,
  penWidth,
  snapAngles,
  onChange,
  onCommitStroke,
  onClose,
}) => {
  const pointersRef = useRef<Map<number, { x: number; y: number }>>(new Map());
  const stateRef = useRef(state);
  stateRef.current = state;

  const gestureRef = useRef<{
    type: 'none' | 'move' | 'rotate' | 'pinch' | 'draw';
    sx: number;
    sy: number;
    origX: number;
    origY: number;
    origRot: number;
    startPointerAngle: number;
    pinchMidX: number;
    pinchMidY: number;
    pinchAngle: number;
    drawStartU: number;
    drawEndU: number;
  }>({
    type: 'none',
    sx: 0,
    sy: 0,
    origX: 0,
    origY: 0,
    origRot: 0,
    startPointerAngle: 0,
    pinchMidX: 0,
    pinchMidY: 0,
    pinchAngle: 0,
    drawStartU: 0,
    drawEndU: 0,
  });

  const [drawPreview, setDrawPreview] = useState<{
    x1: number;
    y1: number;
    x2: number;
    y2: number;
    cm: string;
  } | null>(null);

  if (!state.visible) return null;

  const width = Math.round(520 * state.scale);
  const height = 90;
  const padEdge = 20;
  const cx = state.x + width / 2;
  const cy = state.y + height / 2;

  const getContainerPoint = (clientX: number, clientY: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    return {
      x: clientX - (rect?.left ?? 0),
      y: clientY - (rect?.top ?? 0),
    };
  };

  const localToViewport = (lx: number, ly: number, st = stateRef.current) => {
    const w = Math.round(520 * st.scale);
    const centerX = st.x + w / 2;
    const centerY = st.y + height / 2;
    const rad = (st.rotation * Math.PI) / 180;
    const dx = lx - w / 2;
    const dy = ly - height / 2;
    return {
      x: centerX + dx * Math.cos(rad) - dy * Math.sin(rad),
      y: centerY + dx * Math.sin(rad) + dy * Math.cos(rad),
    };
  };

  const projectToRulerU = (vx: number, vy: number, st = stateRef.current) => {
    const w = Math.round(520 * st.scale);
    const centerX = st.x + w / 2;
    const centerY = st.y + height / 2;
    const rad = (st.rotation * Math.PI) / 180;
    const dx = vx - centerX;
    const dy = vy - centerY;
    const u = dx * Math.cos(rad) + dy * Math.sin(rad) + w / 2;
    return Math.max(padEdge, Math.min(w - padEdge, u));
  };

  const handlePointerDown = (
    e: React.PointerEvent<HTMLElement>,
    mode: 'move' | 'rotate' | 'draw'
  ) => {
    e.stopPropagation();
    e.preventDefault();
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // ignore
    }
    const pt = getContainerPoint(e.clientX, e.clientY);
    pointersRef.current.set(e.pointerId, pt);

    if (pointersRef.current.size === 2) {
      const pts = Array.from(pointersRef.current.values());
      const midX = (pts[0].x + pts[1].x) / 2;
      const midY = (pts[0].y + pts[1].y) / 2;
      const ang = Math.atan2(pts[1].y - pts[0].y, pts[1].x - pts[0].x);
      setDrawPreview(null);
      gestureRef.current = {
        ...gestureRef.current,
        type: 'pinch',
        origX: stateRef.current.x,
        origY: stateRef.current.y,
        origRot: stateRef.current.rotation,
        pinchMidX: midX,
        pinchMidY: midY,
        pinchAngle: ang,
      };
      return;
    }

    if (mode === 'draw') {
      const u = projectToRulerU(pt.x, pt.y);
      const edgePt = localToViewport(u, -3);
      gestureRef.current = {
        ...gestureRef.current,
        type: 'draw',
        drawStartU: u,
        drawEndU: u,
      };
      setDrawPreview({
        x1: edgePt.x,
        y1: edgePt.y,
        x2: edgePt.x,
        y2: edgePt.y,
        cm: '0.0',
      });
      return;
    }

    if (mode === 'rotate') {
      const startAng = Math.atan2(pt.y - cy, pt.x - cx);
      gestureRef.current = {
        ...gestureRef.current,
        type: 'rotate',
        origRot: stateRef.current.rotation,
        startPointerAngle: startAng,
      };
      return;
    }

    gestureRef.current = {
      ...gestureRef.current,
      type: 'move',
      sx: pt.x,
      sy: pt.y,
      origX: stateRef.current.x,
      origY: stateRef.current.y,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (!pointersRef.current.has(e.pointerId)) return;
    e.stopPropagation();
    const pt = getContainerPoint(e.clientX, e.clientY);
    pointersRef.current.set(e.pointerId, pt);

    const g = gestureRef.current;
    if (g.type === 'pinch' && pointersRef.current.size >= 2) {
      const pts = Array.from(pointersRef.current.values());
      const midX = (pts[0].x + pts[1].x) / 2;
      const midY = (pts[0].y + pts[1].y) / 2;
      const ang = Math.atan2(pts[1].y - pts[0].y, pts[1].x - pts[0].x);
      const deltaDeg = (shortestAngleDiffRad(g.pinchAngle, ang) * 180) / Math.PI;
      onChange({
        x: Math.round(g.origX + (midX - g.pinchMidX)),
        y: Math.round(g.origY + (midY - g.pinchMidY)),
        rotation: applyAngleSnap(g.origRot + deltaDeg, snapAngles),
      });
      return;
    }

    if (g.type === 'move') {
      onChange({
        x: Math.round(g.origX + (pt.x - g.sx)),
        y: Math.round(g.origY + (pt.y - g.sy)),
      });
      return;
    }

    if (g.type === 'rotate') {
      const st = stateRef.current;
      const w = Math.round(520 * st.scale);
      const curCx = st.x + w / 2;
      const curCy = st.y + height / 2;
      const curAng = Math.atan2(pt.y - curCy, pt.x - curCx);
      const deltaDeg = (shortestAngleDiffRad(g.startPointerAngle, curAng) * 180) / Math.PI;
      onChange({
        rotation: applyAngleSnap(g.origRot + deltaDeg, snapAngles),
      });
      return;
    }

    if (g.type === 'draw') {
      const endU = projectToRulerU(pt.x, pt.y);
      g.drawEndU = endU;
      const p1 = localToViewport(g.drawStartU, -3);
      const p2 = localToViewport(endU, -3);
      const pxLen = Math.abs(endU - g.drawStartU);
      const cm = (pxLen / (40 * viewport.zoom)).toFixed(1);
      setDrawPreview({
        x1: p1.x,
        y1: p1.y,
        x2: p2.x,
        y2: p2.y,
        cm,
      });
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLElement>) => {
    pointersRef.current.delete(e.pointerId);
    try {
      if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
    } catch {
      // ignore
    }

    const g = gestureRef.current;
    if (g.type === 'draw') {
      const p1 = localToViewport(g.drawStartU, -3);
      const p2 = localToViewport(g.drawEndU, -3);
      if (Math.hypot(p2.x - p1.x, p2.y - p1.y) >= 8) {
        onCommitStroke(sampleLinePoints(p1.x, p1.y, p2.x, p2.y, viewport));
      }
      setDrawPreview(null);
    }

    if (pointersRef.current.size < 2 && g.type === 'pinch') {
      g.type = 'none';
    } else if (pointersRef.current.size === 0) {
      g.type = 'none';
    }
  };

  const tickCount = Math.floor((width - padEdge * 2) / 4);

  return (
    <>
      {/* Live straight line preview along ruler edge */}
      {drawPreview && (
        <svg className="absolute inset-0 w-full h-full pointer-events-none z-38 overflow-visible">
          <line
            x1={drawPreview.x1}
            y1={drawPreview.y1}
            x2={drawPreview.x2}
            y2={drawPreview.y2}
            stroke={penColor}
            strokeWidth={Math.max(2, penWidth * viewport.zoom)}
            strokeLinecap="round"
          />
          <g
            transform={`translate(${(drawPreview.x1 + drawPreview.x2) / 2}, ${
              (drawPreview.y1 + drawPreview.y2) / 2 - 24
            })`}
          >
            <rect
              x={-36}
              y={-14}
              width={72}
              height={24}
              rx={8}
              fill="#0f172a"
              stroke="#f59e0b"
              strokeWidth={1.5}
            />
            <text
              x={0}
              y={3}
              textAnchor="middle"
              fill="#fbbf24"
              fontSize="12"
              fontWeight="800"
              className="font-mono"
            >
              {drawPreview.cm} سم
            </text>
          </g>
        </svg>
      )}

      <div
        style={{
          left: state.x,
          top: state.y,
          width,
          height,
          transform: `rotate(${state.rotation}deg)`,
          transformOrigin: 'center center',
          touchAction: 'none',
        }}
        onPointerDown={(e) => handlePointerDown(e, 'move')}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className="absolute z-35 rounded-xl bg-amber-100/90 dark:bg-amber-200/88 border-2 border-amber-600 shadow-2xl select-none cursor-move text-slate-900 backdrop-blur-xs"
      >
        {/* Top Magnetic Edge Drawing Strip */}
        <div
          onPointerDown={(e) => handlePointerDown(e, 'draw')}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          style={{ touchAction: 'none' }}
          title="اسحب على الحافة لرسم خط مستقيم دقيق"
          className="absolute inset-x-0 top-0 h-7 rounded-t-[10px] cursor-crosshair hover:bg-sky-500/15 transition-colors flex items-center justify-center"
        >
          <span className="pointer-events-none text-[10px] font-bold text-amber-900/60 bg-amber-100/80 px-2 rounded">
            اسحب على الحافة لرسم مستقيم
          </span>
        </div>

        {/* Precision Graduated Ruler Marks (1cm = 40px, 1mm = 4px) */}
        <svg width="100%" height="44" className="pointer-events-none">
          {Array.from({ length: tickCount + 1 }).map((_, i) => {
            const x = padEdge + i * 4;
            const isCm = i % 10 === 0;
            const isHalf = i % 5 === 0 && !isCm;
            const tickH = isCm ? 22 : isHalf ? 14 : 8;
            return (
              <g key={i}>
                <line
                  x1={x}
                  y1={0}
                  x2={x}
                  y2={tickH}
                  stroke="#0f172a"
                  strokeWidth={isCm ? 1.8 : isHalf ? 1.2 : 0.8}
                  strokeOpacity={isCm ? 0.95 : 0.7}
                />
                {isCm && (
                  <text
                    x={x}
                    y={35}
                    textAnchor="middle"
                    fontSize="11"
                    fontWeight="800"
                    fill="#0f172a"
                    className="font-mono tabular-nums"
                  >
                    {i / 10}
                  </text>
                )}
              </g>
            );
          })}
        </svg>

        {/* Bottom Controls Bar */}
        <div className="flex items-center justify-between px-3 py-1 text-[11px] font-bold">
          <div className="flex items-center gap-2">
            <span className="font-mono tabular-nums text-slate-900">
              مسطرة · {state.rotation}°
            </span>
            <button
              type="button"
              onPointerDown={(e) => e.stopPropagation()}
              onClick={() => onChange({ rotation: 0 })}
              className="px-2 py-0.5 rounded bg-amber-300/80 hover:bg-amber-400 text-[10px] font-bold cursor-pointer whitespace-nowrap"
              title="تصفير الزاوية إلى 0°"
            >
              0°
            </button>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onPointerDown={(e) => e.stopPropagation()}
              onClick={() =>
                onChange({ scale: Math.max(0.65, Number((state.scale - 0.15).toFixed(2))) })
              }
              className="w-7 h-7 flex items-center justify-center rounded-lg bg-amber-300/90 hover:bg-amber-400 cursor-pointer font-extrabold"
              title="تقصير المسطرة"
            >
              -
            </button>
            <button
              type="button"
              onPointerDown={(e) => e.stopPropagation()}
              onClick={() =>
                onChange({ scale: Math.min(1.8, Number((state.scale + 0.15).toFixed(2))) })
              }
              className="w-7 h-7 flex items-center justify-center rounded-lg bg-amber-300/90 hover:bg-amber-400 cursor-pointer font-extrabold"
              title="إطالة المسطرة"
            >
              +
            </button>
            <button
              type="button"
              onPointerDown={(e) => handlePointerDown(e, 'rotate')}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              style={{ touchAction: 'none' }}
              className="px-2.5 h-7 flex items-center gap-1 rounded-lg bg-sky-600 hover:bg-sky-500 text-white cursor-grab whitespace-nowrap"
              title="اسحب لتدوير المسطرة"
            >
              تدوير ⟳
            </button>
            <button
              type="button"
              onPointerDown={(e) => e.stopPropagation()}
              onClick={onClose}
              className="w-7 h-7 flex items-center justify-center rounded-lg bg-red-600 hover:bg-red-500 text-white cursor-pointer"
              title="إغلاق المسطرة"
            >
              ×
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

/* ============================================================================
   2. VIRTUAL PROTRACTOR WIDGET (Move, 2-Finger Rotate, Angle Ray & Arc Draw)
   ============================================================================ */

interface ProtractorWidgetProps extends InstrumentCommonProps {
  state: MeasuringToolState;
  onChange: (next: Partial<MeasuringToolState>) => void;
}

export const ProtractorWidget: React.FC<ProtractorWidgetProps> = ({
  state,
  containerRef,
  viewport,
  snapAngles,
  onChange,
  onCommitStroke,
  onClose,
}) => {
  const pointersRef = useRef<Map<number, { x: number; y: number }>>(new Map());
  const stateRef = useRef(state);
  stateRef.current = state;

  const gestureRef = useRef<{
    type: 'none' | 'move' | 'rotate' | 'pinch' | 'arm';
    sx: number;
    sy: number;
    origX: number;
    origY: number;
    origRot: number;
    startPointerAngle: number;
    pinchMidX: number;
    pinchMidY: number;
    pinchAngle: number;
  }>({
    type: 'none',
    sx: 0,
    sy: 0,
    origX: 0,
    origY: 0,
    origRot: 0,
    startPointerAngle: 0,
    pinchMidX: 0,
    pinchMidY: 0,
    pinchAngle: 0,
  });

  if (!state.visible) return null;

  const r = Math.round(165 * state.scale);
  const w = r * 2 + 44;
  const h = r + 64;
  const cx = w / 2;
  const cy = r + 20;
  const measureAngle = state.measureAngle ?? 45;

  const getContainerPoint = (clientX: number, clientY: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    return {
      x: clientX - (rect?.left ?? 0),
      y: clientY - (rect?.top ?? 0),
    };
  };

  const localToViewport = (lx: number, ly: number, st = stateRef.current) => {
    const rad = (st.rotation * Math.PI) / 180;
    const radOriginX = st.x + cx;
    const radOriginY = st.y + cy;
    const dx = lx - cx;
    const dy = ly - cy;
    return {
      x: radOriginX + dx * Math.cos(rad) - dy * Math.sin(rad),
      y: radOriginY + dx * Math.sin(rad) + dy * Math.cos(rad),
    };
  };

  const handlePointerDown = (
    e: React.PointerEvent<HTMLElement | SVGElement>,
    mode: 'move' | 'rotate' | 'arm'
  ) => {
    e.stopPropagation();
    e.preventDefault();
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // ignore
    }
    const pt = getContainerPoint(e.clientX, e.clientY);
    pointersRef.current.set(e.pointerId, pt);

    if (pointersRef.current.size === 2) {
      const pts = Array.from(pointersRef.current.values());
      const midX = (pts[0].x + pts[1].x) / 2;
      const midY = (pts[0].y + pts[1].y) / 2;
      const ang = Math.atan2(pts[1].y - pts[0].y, pts[1].x - pts[0].x);
      gestureRef.current = {
        ...gestureRef.current,
        type: 'pinch',
        origX: stateRef.current.x,
        origY: stateRef.current.y,
        origRot: stateRef.current.rotation,
        pinchMidX: midX,
        pinchMidY: midY,
        pinchAngle: ang,
      };
      return;
    }

    if (mode === 'arm') {
      gestureRef.current.type = 'arm';
      return;
    }

    if (mode === 'rotate') {
      const originX = stateRef.current.x + cx;
      const originY = stateRef.current.y + cy;
      gestureRef.current = {
        ...gestureRef.current,
        type: 'rotate',
        origRot: stateRef.current.rotation,
        startPointerAngle: Math.atan2(pt.y - originY, pt.x - originX),
      };
      return;
    }

    gestureRef.current = {
      ...gestureRef.current,
      type: 'move',
      sx: pt.x,
      sy: pt.y,
      origX: stateRef.current.x,
      origY: stateRef.current.y,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLElement | SVGElement>) => {
    if (!pointersRef.current.has(e.pointerId)) return;
    e.stopPropagation();
    const pt = getContainerPoint(e.clientX, e.clientY);
    pointersRef.current.set(e.pointerId, pt);
    const g = gestureRef.current;

    if (g.type === 'pinch' && pointersRef.current.size >= 2) {
      const pts = Array.from(pointersRef.current.values());
      const midX = (pts[0].x + pts[1].x) / 2;
      const midY = (pts[0].y + pts[1].y) / 2;
      const ang = Math.atan2(pts[1].y - pts[0].y, pts[1].x - pts[0].x);
      const deltaDeg = (shortestAngleDiffRad(g.pinchAngle, ang) * 180) / Math.PI;
      onChange({
        x: Math.round(g.origX + (midX - g.pinchMidX)),
        y: Math.round(g.origY + (midY - g.pinchMidY)),
        rotation: applyAngleSnap(g.origRot + deltaDeg, snapAngles),
      });
      return;
    }

    if (g.type === 'move') {
      onChange({
        x: Math.round(g.origX + (pt.x - g.sx)),
        y: Math.round(g.origY + (pt.y - g.sy)),
      });
      return;
    }

    if (g.type === 'rotate') {
      const originX = stateRef.current.x + cx;
      const originY = stateRef.current.y + cy;
      const curAng = Math.atan2(pt.y - originY, pt.x - originX);
      const deltaDeg = (shortestAngleDiffRad(g.startPointerAngle, curAng) * 180) / Math.PI;
      onChange({
        rotation: applyAngleSnap(g.origRot + deltaDeg, snapAngles),
      });
      return;
    }

    if (g.type === 'arm') {
      const originX = stateRef.current.x + cx;
      const originY = stateRef.current.y + cy;
      const rotRad = (stateRef.current.rotation * Math.PI) / 180;
      const dx = pt.x - originX;
      const dy = pt.y - originY;
      // Rotate into protractor local space
      const lx = dx * Math.cos(-rotRad) - dy * Math.sin(-rotRad);
      const ly = dx * Math.sin(-rotRad) + dy * Math.cos(-rotRad);
      let deg = Math.round((Math.atan2(-ly, lx) * 180) / Math.PI);
      if (deg < -90) deg = 180;
      if (deg < 0) deg = 0;
      if (deg > 180) deg = 180;
      if (snapAngles) {
        const snapped = Math.round(deg / 5) * 5;
        if (Math.abs(deg - snapped) <= 2) deg = snapped;
      }
      onChange({ measureAngle: deg });
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLElement | SVGElement>) => {
    pointersRef.current.delete(e.pointerId);
    try {
      if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
    } catch {
      // ignore
    }
    if (pointersRef.current.size === 0 || (pointersRef.current.size < 2 && gestureRef.current.type === 'pinch')) {
      gestureRef.current.type = 'none';
    }
  };

  const armRad = (measureAngle * Math.PI) / 180;
  const armEndX = cx + r * Math.cos(armRad);
  const armEndY = cy - r * Math.sin(armRad);
  const arcPreviewR = Math.min(46, r * 0.34);
  const arcEndX = cx + arcPreviewR * Math.cos(armRad);
  const arcEndY = cy - arcPreviewR * Math.sin(armRad);

  const drawMarkDot = () => {
    const rim = localToViewport(armEndX, armEndY);
    onCommitStroke([
      {
        x: (rim.x - viewport.x) / viewport.zoom,
        y: (rim.y - viewport.y) / viewport.zoom,
        p: 0.9,
      },
    ]);
  };

  const drawAngleRay = () => {
    const centerVp = localToViewport(cx, cy);
    const tipVp = localToViewport(cx + (r + 24) * Math.cos(armRad), cy - (r + 24) * Math.sin(armRad));
    onCommitStroke(sampleLinePoints(centerVp.x, centerVp.y, tipVp.x, tipVp.y, viewport));
  };

  const drawFullAngle = () => {
    const centerVp = localToViewport(cx, cy);
    const baseVp = localToViewport(cx + r + 24, cy);
    const tipVp = localToViewport(cx + (r + 24) * Math.cos(armRad), cy - (r + 24) * Math.sin(armRad));
    onCommitStroke(sampleLinePoints(centerVp.x, centerVp.y, baseVp.x, baseVp.y, viewport));
    onCommitStroke(sampleLinePoints(centerVp.x, centerVp.y, tipVp.x, tipVp.y, viewport));
    if (measureAngle > 2) {
      const rotRad = (state.rotation * Math.PI) / 180;
      onCommitStroke(
        sampleArcPoints(
          centerVp.x,
          centerVp.y,
          arcPreviewR,
          rotRad,
          -armRad,
          viewport
        )
      );
    }
  };

  return (
    <div
      style={{
        left: state.x,
        top: state.y,
        width: w,
        height: h,
        transform: `rotate(${state.rotation}deg)`,
        transformOrigin: `${cx}px ${cy}px`,
        touchAction: 'none',
      }}
      onPointerDown={(e) => handlePointerDown(e, 'move')}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      className="absolute z-35 select-none cursor-move"
    >
      <svg width={w} height={h} className="overflow-visible drop-shadow-xl">
        {/* Semicircle Body */}
        <path
          d={`M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy} Z`}
          fill="rgba(56, 189, 248, 0.2)"
          stroke="#0284c7"
          strokeWidth="2.5"
        />

        {/* Highlighted angle sector */}
        {measureAngle > 0 && (
          <path
            d={`M ${cx} ${cy} L ${cx + arcPreviewR} ${cy} A ${arcPreviewR} ${arcPreviewR} 0 0 0 ${arcEndX} ${arcEndY} Z`}
            fill="rgba(245, 158, 11, 0.28)"
            stroke="#d97706"
            strokeWidth="1.5"
          />
        )}

        {/* Degree Ticks every 5° + Labels every 30° */}
        {Array.from({ length: 37 }).map((_, idx) => {
          const deg = idx * 5;
          const rad = (deg * Math.PI) / 180;
          const isMajor = deg % 30 === 0;
          const isTen = deg % 10 === 0;
          const x1 = cx + r * Math.cos(rad);
          const y1 = cy - r * Math.sin(rad);
          const tickLen = isMajor ? 18 : isTen ? 12 : 6;
          const x2 = cx + (r - tickLen) * Math.cos(rad);
          const y2 = cy - (r - tickLen) * Math.sin(rad);
          const tx = cx + (r - 28) * Math.cos(rad);
          const ty = cy - (r - 28) * Math.sin(rad);
          return (
            <g key={deg}>
              <line
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke="#0f172a"
                strokeWidth={isMajor ? 1.8 : 1}
              />
              {isMajor && (
                <text
                  x={tx}
                  y={ty + 4}
                  textAnchor="middle"
                  fontSize="11"
                  fontWeight="800"
                  fill="#0f172a"
                  className="font-mono tabular-nums"
                >
                  {deg}°
                </text>
              )}
            </g>
          );
        })}

        {/* Baseline & Crosshair Center Origin */}
        <line
          x1={cx - r}
          y1={cy}
          x2={cx + r}
          y2={cy}
          stroke="#0284c7"
          strokeWidth={1.5}
          strokeDasharray="4 4"
        />
        <line x1={cx - 10} y1={cy} x2={cx + 10} y2={cy} stroke="#0f172a" strokeWidth={1.5} />
        <line x1={cx} y1={cy - 10} x2={cx} y2={cy + 10} stroke="#0f172a" strokeWidth={1.5} />
        <circle cx={cx} cy={cy} r={5} fill="#f59e0b" stroke="#0f172a" strokeWidth={1.5} />

        {/* Interactive Measurement Ray & Draggable Rim Handle */}
        <line
          x1={cx}
          y1={cy}
          x2={armEndX}
          y2={armEndY}
          stroke="#ea580c"
          strokeWidth={2.5}
          strokeDasharray="6 3"
        />
        <g
          onPointerDown={(e) => handlePointerDown(e, 'arm')}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          style={{ touchAction: 'none' }}
          className="cursor-grab"
        >
          <circle
            cx={armEndX}
            cy={armEndY}
            r={16}
            fill="rgba(245, 158, 11, 0.25)"
            stroke="#d97706"
            strokeWidth={1.5}
          />
          <circle
            cx={armEndX}
            cy={armEndY}
            r={8}
            fill="#f59e0b"
            stroke="#ffffff"
            strokeWidth={2}
          />
        </g>

        {/* Live Angle Badge */}
        <g transform={`translate(${cx}, ${cy - r * 0.48})`}>
          <rect
            x={-28}
            y={-13}
            width={56}
            height={24}
            rx={8}
            fill="#0f172a"
            stroke="#38bdf8"
            strokeWidth={1.5}
          />
          <text
            x={0}
            y={3}
            textAnchor="middle"
            fill="#fbbf24"
            fontSize="12"
            fontWeight="800"
            className="font-mono tabular-nums"
          >
            {measureAngle}°
          </text>
        </g>
      </svg>

      {/* Protractor Touch Controls */}
      <div className="flex flex-wrap items-center justify-center gap-1 -mt-5 text-[11px] font-bold">
        <button
          type="button"
          onPointerDown={(e) => e.stopPropagation()}
          onClick={drawMarkDot}
          className="px-2 h-7 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 cursor-pointer whitespace-nowrap"
          title="تحديد نقطة عند هذه الدرجة على السبورة"
        >
          نقطة
        </button>
        <button
          type="button"
          onPointerDown={(e) => e.stopPropagation()}
          onClick={drawAngleRay}
          className="px-2 h-7 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white cursor-pointer whitespace-nowrap"
          title="رسم ضلع الزاوية من المركز"
        >
          ضلع
        </button>
        <button
          type="button"
          onPointerDown={(e) => e.stopPropagation()}
          onClick={drawFullAngle}
          className="px-2 h-7 rounded-lg bg-sky-600 hover:bg-sky-500 text-white cursor-pointer whitespace-nowrap"
          title="رسم الزاوية كاملة مع القوس"
        >
          زاوية
        </button>
        <button
          type="button"
          onPointerDown={(e) => handlePointerDown(e, 'rotate')}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          style={{ touchAction: 'none' }}
          className="px-2 h-7 rounded-lg bg-slate-800 hover:bg-slate-700 text-amber-400 cursor-grab font-mono tabular-nums whitespace-nowrap"
          title="اسحب لتدوير المنقلة"
        >
          تدوير ({state.rotation}°)
        </button>
        <button
          type="button"
          onPointerDown={(e) => e.stopPropagation()}
          onClick={() =>
            onChange({ scale: Math.max(0.7, Number((state.scale - 0.15).toFixed(2))) })
          }
          className="w-7 h-7 rounded-lg bg-slate-800 text-white cursor-pointer"
        >
          -
        </button>
        <button
          type="button"
          onPointerDown={(e) => e.stopPropagation()}
          onClick={() =>
            onChange({ scale: Math.min(1.6, Number((state.scale + 0.15).toFixed(2))) })
          }
          className="w-7 h-7 rounded-lg bg-slate-800 text-white cursor-pointer"
        >
          +
        </button>
        <button
          type="button"
          onPointerDown={(e) => e.stopPropagation()}
          onClick={onClose}
          className="w-7 h-7 rounded-lg bg-red-600 hover:bg-red-500 text-white cursor-pointer"
          title="إغلاق المنقلة"
        >
          ×
        </button>
      </div>
    </div>
  );
};

/* ============================================================================
   3. VIRTUAL COMPASS WIDGET (Move Pivot, Pinch/Drag Radius, Swing Arc/Circle)
   ============================================================================ */

interface CompassWidgetProps extends InstrumentCommonProps {
  state: CompassToolState;
  onChange: (next: Partial<CompassToolState>) => void;
}

export const CompassWidget: React.FC<CompassWidgetProps> = ({
  state,
  containerRef,
  viewport,
  penColor,
  penWidth,
  snapAngles,
  onChange,
  onCommitStroke,
  onClose,
}) => {
  const pointersRef = useRef<Map<number, { x: number; y: number }>>(new Map());
  const stateRef = useRef(state);
  stateRef.current = state;

  const gestureRef = useRef<{
    type: 'none' | 'move' | 'radius' | 'draw' | 'pinch';
    sx: number;
    sy: number;
    origX: number;
    origY: number;
    origRadius: number;
    origAngle: number;
    pinchDist: number;
    pinchAngle: number;
    pinchMidX: number;
    pinchMidY: number;
    drawStartRad: number;
    prevPointerRad: number;
    sweptRad: number;
  }>({
    type: 'none',
    sx: 0,
    sy: 0,
    origX: 0,
    origY: 0,
    origRadius: 120,
    origAngle: 0,
    pinchDist: 100,
    pinchAngle: 0,
    pinchMidX: 0,
    pinchMidY: 0,
    drawStartRad: 0,
    prevPointerRad: 0,
    sweptRad: 0,
  });

  const [arcPreview, setArcPreview] = useState<{
    startRad: number;
    sweptRad: number;
  } | null>(null);

  if (!state.visible) return null;

  const r = Math.max(40, Math.min(340, state.radius));
  const rad = (state.angle * Math.PI) / 180;
  const px = r * Math.cos(rad);
  const py = r * Math.sin(rad);

  // Realistic hinged compass kinematics
  const legLen = Math.max(r * 0.66 + 44, 155);
  const apexHeight = Math.sqrt(Math.max(400, legLen * legLen - (r / 2) * (r / 2)));
  const ux = Math.sin(rad);
  const uy = -Math.cos(rad);
  const hx = px / 2 + apexHeight * ux;
  const hy = py / 2 + apexHeight * uy;
  const knobX = hx + 24 * ux;
  const knobY = hy + 24 * uy;

  // Radius collar handle positioned 60% along the dashed radius line from needle to pencil
  const radHandleX = px * 0.56;
  const radHandleY = py * 0.56;

  const cmLabel = (r / (40 * viewport.zoom)).toFixed(1);

  const getContainerPoint = (clientX: number, clientY: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    return {
      x: clientX - (rect?.left ?? 0),
      y: clientY - (rect?.top ?? 0),
    };
  };

  const handlePointerDown = (
    e: React.PointerEvent<HTMLElement | SVGElement>,
    mode: 'move' | 'radius' | 'draw'
  ) => {
    e.stopPropagation();
    e.preventDefault();
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // ignore
    }
    const pt = getContainerPoint(e.clientX, e.clientY);
    pointersRef.current.set(e.pointerId, pt);

    if (pointersRef.current.size === 2) {
      const pts = Array.from(pointersRef.current.values());
      const dist2 = Math.max(20, Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y));
      const ang2 = Math.atan2(pts[1].y - pts[0].y, pts[1].x - pts[0].x);
      const midX = (pts[0].x + pts[1].x) / 2;
      const midY = (pts[0].y + pts[1].y) / 2;
      setArcPreview(null);
      gestureRef.current = {
        ...gestureRef.current,
        type: 'pinch',
        origX: stateRef.current.x,
        origY: stateRef.current.y,
        origRadius: stateRef.current.radius,
        origAngle: stateRef.current.angle,
        pinchDist: dist2,
        pinchAngle: ang2,
        pinchMidX: midX,
        pinchMidY: midY,
      };
      return;
    }

    if (mode === 'move') {
      gestureRef.current = {
        ...gestureRef.current,
        type: 'move',
        sx: pt.x,
        sy: pt.y,
        origX: stateRef.current.x,
        origY: stateRef.current.y,
      };
      return;
    }

    if (mode === 'radius') {
      gestureRef.current.type = 'radius';
      return;
    }

    if (mode === 'draw') {
      const startRad = (stateRef.current.angle * Math.PI) / 180;
      const ptrRad = Math.atan2(pt.y - stateRef.current.y, pt.x - stateRef.current.x);
      gestureRef.current = {
        ...gestureRef.current,
        type: 'draw',
        drawStartRad: startRad,
        prevPointerRad: ptrRad,
        sweptRad: 0,
      };
      setArcPreview({ startRad, sweptRad: 0 });
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLElement | SVGElement>) => {
    if (!pointersRef.current.has(e.pointerId)) return;
    e.stopPropagation();
    const pt = getContainerPoint(e.clientX, e.clientY);
    pointersRef.current.set(e.pointerId, pt);
    const g = gestureRef.current;

    if (g.type === 'pinch' && pointersRef.current.size >= 2) {
      const pts = Array.from(pointersRef.current.values());
      const dist2 = Math.max(20, Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y));
      const ang2 = Math.atan2(pts[1].y - pts[0].y, pts[1].x - pts[0].x);
      const midX = (pts[0].x + pts[1].x) / 2;
      const midY = (pts[0].y + pts[1].y) / 2;
      const deltaDeg = (shortestAngleDiffRad(g.pinchAngle, ang2) * 180) / Math.PI;
      const nextR = Math.max(40, Math.min(340, Math.round(g.origRadius * (dist2 / g.pinchDist))));
      onChange({
        x: Math.round(g.origX + (midX - g.pinchMidX)),
        y: Math.round(g.origY + (midY - g.pinchMidY)),
        radius: nextR,
        angle: applyAngleSnap(g.origAngle + deltaDeg, snapAngles),
      });
      return;
    }

    if (g.type === 'move') {
      onChange({
        x: Math.round(g.origX + (pt.x - g.sx)),
        y: Math.round(g.origY + (pt.y - g.sy)),
      });
      return;
    }

    if (g.type === 'radius') {
      const st = stateRef.current;
      const nextR = Math.max(40, Math.min(340, Math.round(Math.hypot(pt.x - st.x, pt.y - st.y) / 0.56)));
      const deg = (Math.atan2(pt.y - st.y, pt.x - st.x) * 180) / Math.PI;
      onChange({
        radius: nextR,
        angle: applyAngleSnap(deg, snapAngles),
      });
      return;
    }

    if (g.type === 'draw') {
      const st = stateRef.current;
      const curPtrRad = Math.atan2(pt.y - st.y, pt.x - st.x);
      const stepDelta = shortestAngleDiffRad(g.prevPointerRad, curPtrRad);
      g.prevPointerRad = curPtrRad;
      const maxSweep = Math.PI * 2;
      g.sweptRad = Math.max(-maxSweep, Math.min(maxSweep, g.sweptRad + stepDelta));
      const newDeg = normalizeDeg(((g.drawStartRad + g.sweptRad) * 180) / Math.PI);
      onChange({ angle: newDeg });
      setArcPreview({ startRad: g.drawStartRad, sweptRad: g.sweptRad });
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLElement | SVGElement>) => {
    pointersRef.current.delete(e.pointerId);
    try {
      if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
    } catch {
      // ignore
    }

    const g = gestureRef.current;
    if (g.type === 'draw') {
      if (Math.abs(g.sweptRad) >= 0.06) {
        onCommitStroke(
          sampleArcPoints(
            stateRef.current.x,
            stateRef.current.y,
            r,
            g.drawStartRad,
            g.sweptRad,
            viewport
          )
        );
      }
      setArcPreview(null);
    }

    if (pointersRef.current.size === 0 || (pointersRef.current.size < 2 && g.type === 'pinch')) {
      g.type = 'none';
    }
  };

  const drawFullCircle = () => {
    onCommitStroke(sampleArcPoints(state.x, state.y, r, 0, Math.PI * 2, viewport));
  };

  const drawCenterDot = () => {
    onCommitStroke([
      {
        x: (state.x - viewport.x) / viewport.zoom,
        y: (state.y - viewport.y) / viewport.zoom,
        p: 0.9,
      },
    ]);
  };

  // Build SVG preview arc path
  let arcPreviewPath = '';
  if (arcPreview && Math.abs(arcPreview.sweptRad) > 0.02) {
    const absS = Math.abs(arcPreview.sweptRad);
    if (absS >= Math.PI * 1.995) {
      arcPreviewPath = `M ${r} 0 A ${r} ${r} 0 1 1 ${-r} 0 A ${r} ${r} 0 1 1 ${r} 0`;
    } else {
      const a1 = arcPreview.startRad;
      const a2 = a1 + arcPreview.sweptRad;
      const sx = r * Math.cos(a1);
      const sy = r * Math.sin(a1);
      const ex = r * Math.cos(a2);
      const ey = r * Math.sin(a2);
      const largeArc = absS > Math.PI ? 1 : 0;
      const sweepFlag = arcPreview.sweptRad > 0 ? 1 : 0;
      arcPreviewPath = `M ${sx} ${sy} A ${r} ${r} 0 ${largeArc} ${sweepFlag} ${ex} ${ey}`;
    }
  }

  return (
    <div
      style={{
        left: state.x,
        top: state.y,
        width: 0,
        height: 0,
        touchAction: 'none',
      }}
      className="absolute z-36 select-none"
    >
      <svg
        width={1}
        height={1}
        viewBox="0 0 1 1"
        className="overflow-visible pointer-events-none"
      >
        {/* Faint preview circle guide */}
        <circle
          cx={0}
          cy={0}
          r={r}
          fill="none"
          stroke="#0284c7"
          strokeOpacity={0.22}
          strokeWidth={1.5}
          strokeDasharray="6 6"
        />

        {/* Active drawn arc preview */}
        {arcPreviewPath && (
          <path
            d={arcPreviewPath}
            fill="none"
            stroke={penColor}
            strokeWidth={Math.max(2, penWidth * viewport.zoom)}
            strokeLinecap="round"
          />
        )}

        {/* Dashed Radius Line + cm Readout */}
        <line
          x1={0}
          y1={0}
          x2={px}
          y2={py}
          stroke="#f59e0b"
          strokeWidth={1.6}
          strokeDasharray="4 4"
        />

        {/* Compass Legs (Metal Drafting Arms) */}
        <g
          onPointerDown={(e) => handlePointerDown(e, 'move')}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          style={{ touchAction: 'none' }}
          className="pointer-events-auto cursor-move"
        >
          {/* Needle Leg */}
          <line
            x1={hx}
            y1={hy}
            x2={0}
            y2={0}
            stroke="#334155"
            strokeWidth={8}
            strokeLinecap="round"
          />
          <line
            x1={hx}
            y1={hy}
            x2={0}
            y2={0}
            stroke="#cbd5e1"
            strokeWidth={3.5}
            strokeLinecap="round"
          />

          {/* Pencil Leg */}
          <line
            x1={hx}
            y1={hy}
            x2={px}
            y2={py}
            stroke="#334155"
            strokeWidth={8}
            strokeLinecap="round"
          />
          <line
            x1={hx}
            y1={hy}
            x2={px}
            y2={py}
            stroke="#cbd5e1"
            strokeWidth={3.5}
            strokeLinecap="round"
          />

          {/* Top Grip Knob & Hinge */}
          <line
            x1={hx}
            y1={hy}
            x2={knobX}
            y2={knobY}
            stroke="#1e293b"
            strokeWidth={10}
            strokeLinecap="round"
          />
          <circle cx={hx} cy={hy} r={12} fill="#0f172a" stroke="#f59e0b" strokeWidth={2.5} />
          <circle cx={hx} cy={hy} r={4} fill="#f59e0b" />

          {/* Needle Crosshair Pivot */}
          <circle cx={0} cy={0} r={18} fill="rgba(2, 132, 199, 0.14)" stroke="#0284c7" strokeWidth={1.5} />
          <circle cx={0} cy={0} r={5} fill="#0f172a" stroke="#ffffff" strokeWidth={2} />
        </g>

        {/* Radius Adjustment Collar Handle (Adjusts Radius & Angle without Drawing) */}
        <g
          onPointerDown={(e) => handlePointerDown(e, 'radius')}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          style={{ touchAction: 'none' }}
          className="pointer-events-auto cursor-ew-resize"
        >
          <circle
            cx={radHandleX}
            cy={radHandleY}
            r={16}
            fill="rgba(245, 158, 11, 0.25)"
            stroke="#d97706"
            strokeWidth={1.5}
          />
          <circle
            cx={radHandleX}
            cy={radHandleY}
            r={7}
            fill="#f59e0b"
            stroke="#0f172a"
            strokeWidth={2}
          />
          <rect
            x={radHandleX - 34}
            y={radHandleY - 36}
            width={68}
            height={20}
            rx={6}
            fill="#0f172a"
            stroke="#f59e0b"
            strokeWidth={1}
          />
          <text
            x={radHandleX}
            y={radHandleY - 22}
            textAnchor="middle"
            fill="#fbbf24"
            fontSize="11"
            fontWeight="800"
            className="font-mono tabular-nums"
          >
            {cmLabel} سم
          </text>
        </g>

        {/* Pencil Tip Swing-to-Draw Handle */}
        <g
          onPointerDown={(e) => handlePointerDown(e, 'draw')}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          style={{ touchAction: 'none' }}
          className="pointer-events-auto cursor-grab"
        >
          <circle
            cx={px}
            cy={py}
            r={20}
            fill="rgba(14, 165, 233, 0.22)"
            stroke={penColor}
            strokeWidth={2}
            strokeDasharray="3 3"
          />
          <circle
            cx={px}
            cy={py}
            r={8}
            fill={penColor}
            stroke="#ffffff"
            strokeWidth={2.5}
          />
          {arcPreview && (
            <g transform={`translate(${px}, ${py - 30})`}>
              <rect
                x={-28}
                y={-12}
                width={56}
                height={20}
                rx={6}
                fill="#0f172a"
                stroke="#38bdf8"
                strokeWidth={1}
              />
              <text
                x={0}
                y={2}
                textAnchor="middle"
                fill="#38bdf8"
                fontSize="11"
                fontWeight="800"
                className="font-mono tabular-nums"
              >
                {Math.round((Math.abs(arcPreview.sweptRad) * 180) / Math.PI)}°
              </text>
            </g>
          )}
        </g>
      </svg>

      {/* Compact Compass Action Bar below Needle */}
      <div
        style={{ transform: 'translate(-50%, 26px)' }}
        onPointerDown={(e) => e.stopPropagation()}
        className="flex items-center gap-1 px-2 py-1 rounded-xl bg-[#0f172a]/95 text-white border border-slate-700 shadow-2xl text-[11px] font-bold whitespace-nowrap w-max"
      >
        <span className="font-mono tabular-nums text-amber-400 px-1">
          نق {cmLabel} سم
        </span>
        <button
          type="button"
          onClick={() => onChange({ radius: Math.max(40, state.radius - 10) })}
          className="w-6 h-6 rounded bg-slate-800 hover:bg-slate-700 cursor-pointer"
          title="تضييق الفتحة"
        >
          -
        </button>
        <button
          type="button"
          onClick={() => onChange({ radius: Math.min(340, state.radius + 10) })}
          className="w-6 h-6 rounded bg-slate-800 hover:bg-slate-700 cursor-pointer"
          title="توسيع الفتحة"
        >
          +
        </button>
        <button
          type="button"
          onClick={drawCenterDot}
          className="px-2 h-6 rounded bg-slate-800 hover:bg-slate-700 text-sky-300 cursor-pointer"
          title="تثبيت نقطة المركز"
        >
          مركز
        </button>
        <button
          type="button"
          onClick={drawFullCircle}
          className="px-2 h-6 rounded bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold cursor-pointer"
          title="رسم دائرة كاملة 360°"
        >
          دائرة 360°
        </button>
        <button
          type="button"
          onClick={onClose}
          className="w-6 h-6 rounded bg-red-600 hover:bg-red-500 text-white cursor-pointer"
          title="إغلاق الفرجار"
        >
          ×
        </button>
      </div>
    </div>
  );
};

/* ============================================================================
   4. VIRTUAL SET-SQUARE WIDGET (مثلث قائم / كوس - Move, Rotate, 3-Edge Draw)
   ============================================================================ */

interface SetSquareWidgetProps extends InstrumentCommonProps {
  state: MeasuringToolState;
  onChange: (next: Partial<MeasuringToolState>) => void;
}

export const SetSquareWidget: React.FC<SetSquareWidgetProps> = ({
  state,
  containerRef,
  viewport,
  penColor,
  penWidth,
  snapAngles,
  onChange,
  onCommitStroke,
  onClose,
}) => {
  const pointersRef = useRef<Map<number, { x: number; y: number }>>(new Map());
  const stateRef = useRef(state);
  stateRef.current = state;

  const gestureRef = useRef<{
    type: 'none' | 'move' | 'rotate' | 'pinch' | 'draw';
    sx: number;
    sy: number;
    origX: number;
    origY: number;
    origRot: number;
    startPointerAngle: number;
    pinchMidX: number;
    pinchMidY: number;
    pinchAngle: number;
    drawEdge: 'base' | 'perp' | 'hyp';
    drawStartU: number;
    drawEndU: number;
  }>({
    type: 'none',
    sx: 0,
    sy: 0,
    origX: 0,
    origY: 0,
    origRot: 0,
    startPointerAngle: 0,
    pinchMidX: 0,
    pinchMidY: 0,
    pinchAngle: 0,
    drawEdge: 'base',
    drawStartU: 0,
    drawEndU: 0,
  });

  const [drawPreview, setDrawPreview] = useState<{
    x1: number;
    y1: number;
    x2: number;
    y2: number;
    cm: string;
  } | null>(null);

  if (!state.visible) return null;

  const leg = Math.round(280 * state.scale);
  const pad = 28;
  const w = leg + pad * 2;
  const h = leg + pad * 2;
  // Right-angle corner at bottom-left: (pad, pad + leg)
  // Top vertex: (pad, pad), Bottom-right vertex: (pad + leg, pad + leg)
  const cx = w / 2;
  const cy = h / 2;

  const getContainerPoint = (clientX: number, clientY: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    return {
      x: clientX - (rect?.left ?? 0),
      y: clientY - (rect?.top ?? 0),
    };
  };

  const localToViewport = (lx: number, ly: number, st = stateRef.current) => {
    const curLeg = Math.round(280 * st.scale);
    const curW = curLeg + pad * 2;
    const curH = curLeg + pad * 2;
    const centerX = st.x + curW / 2;
    const centerY = st.y + curH / 2;
    const rad = (st.rotation * Math.PI) / 180;
    const dx = lx - curW / 2;
    const dy = ly - curH / 2;
    return {
      x: centerX + dx * Math.cos(rad) - dy * Math.sin(rad),
      y: centerY + dx * Math.sin(rad) + dy * Math.cos(rad),
    };
  };

  const viewportToLocal = (vx: number, vy: number, st = stateRef.current) => {
    const curLeg = Math.round(280 * st.scale);
    const curW = curLeg + pad * 2;
    const curH = curLeg + pad * 2;
    const centerX = st.x + curW / 2;
    const centerY = st.y + curH / 2;
    const rad = (-st.rotation * Math.PI) / 180;
    const dx = vx - centerX;
    const dy = vy - centerY;
    return {
      x: dx * Math.cos(rad) - dy * Math.sin(rad) + curW / 2,
      y: dx * Math.sin(rad) + dy * Math.cos(rad) + curH / 2,
    };
  };

  const edgeLocalPoint = (
    edge: 'base' | 'perp' | 'hyp',
    t: number,
    curLeg = leg
  ): { x: number; y: number } => {
    const clamped = Math.max(0, Math.min(1, t));
    if (edge === 'base') {
      return { x: pad + clamped * curLeg, y: pad + curLeg + 3 };
    }
    if (edge === 'perp') {
      return { x: pad - 3, y: pad + curLeg - clamped * curLeg };
    }
    // hypotenuse from top (pad, pad) to bottom-right (pad + curLeg, pad + curLeg) offset outward (+2, -2)
    return {
      x: pad + clamped * curLeg + 2,
      y: pad + clamped * curLeg - 2,
    };
  };

  const projectToEdgeT = (
    edge: 'base' | 'perp' | 'hyp',
    vx: number,
    vy: number
  ): number => {
    const st = stateRef.current;
    const curLeg = Math.round(280 * st.scale);
    const lp = viewportToLocal(vx, vy, st);
    if (edge === 'base') {
      return Math.max(0, Math.min(1, (lp.x - pad) / curLeg));
    }
    if (edge === 'perp') {
      return Math.max(0, Math.min(1, (pad + curLeg - lp.y) / curLeg));
    }
    const diag = (lp.x - pad + (lp.y - pad)) / (2 * curLeg);
    return Math.max(0, Math.min(1, diag));
  };

  const handlePointerDown = (
    e: React.PointerEvent<HTMLElement | SVGElement>,
    mode: 'move' | 'rotate' | 'draw',
    edge: 'base' | 'perp' | 'hyp' = 'base'
  ) => {
    e.stopPropagation();
    e.preventDefault();
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // ignore
    }
    const pt = getContainerPoint(e.clientX, e.clientY);
    pointersRef.current.set(e.pointerId, pt);

    if (pointersRef.current.size === 2) {
      const pts = Array.from(pointersRef.current.values());
      const midX = (pts[0].x + pts[1].x) / 2;
      const midY = (pts[0].y + pts[1].y) / 2;
      const ang = Math.atan2(pts[1].y - pts[0].y, pts[1].x - pts[0].x);
      setDrawPreview(null);
      gestureRef.current = {
        ...gestureRef.current,
        type: 'pinch',
        origX: stateRef.current.x,
        origY: stateRef.current.y,
        origRot: stateRef.current.rotation,
        pinchMidX: midX,
        pinchMidY: midY,
        pinchAngle: ang,
      };
      return;
    }

    if (mode === 'draw') {
      const t = projectToEdgeT(edge, pt.x, pt.y);
      const lp = edgeLocalPoint(edge, t);
      const vp = localToViewport(lp.x, lp.y);
      gestureRef.current = {
        ...gestureRef.current,
        type: 'draw',
        drawEdge: edge,
        drawStartU: t,
        drawEndU: t,
      };
      setDrawPreview({ x1: vp.x, y1: vp.y, x2: vp.x, y2: vp.y, cm: '0.0' });
      return;
    }

    if (mode === 'rotate') {
      const originX = stateRef.current.x + cx;
      const originY = stateRef.current.y + cy;
      gestureRef.current = {
        ...gestureRef.current,
        type: 'rotate',
        origRot: stateRef.current.rotation,
        startPointerAngle: Math.atan2(pt.y - originY, pt.x - originX),
      };
      return;
    }

    gestureRef.current = {
      ...gestureRef.current,
      type: 'move',
      sx: pt.x,
      sy: pt.y,
      origX: stateRef.current.x,
      origY: stateRef.current.y,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLElement | SVGElement>) => {
    if (!pointersRef.current.has(e.pointerId)) return;
    e.stopPropagation();
    const pt = getContainerPoint(e.clientX, e.clientY);
    pointersRef.current.set(e.pointerId, pt);
    const g = gestureRef.current;

    if (g.type === 'pinch' && pointersRef.current.size >= 2) {
      const pts = Array.from(pointersRef.current.values());
      const midX = (pts[0].x + pts[1].x) / 2;
      const midY = (pts[0].y + pts[1].y) / 2;
      const ang = Math.atan2(pts[1].y - pts[0].y, pts[1].x - pts[0].x);
      const deltaDeg = (shortestAngleDiffRad(g.pinchAngle, ang) * 180) / Math.PI;
      onChange({
        x: Math.round(g.origX + (midX - g.pinchMidX)),
        y: Math.round(g.origY + (midY - g.pinchMidY)),
        rotation: applyAngleSnap(g.origRot + deltaDeg, snapAngles),
      });
      return;
    }

    if (g.type === 'move') {
      onChange({
        x: Math.round(g.origX + (pt.x - g.sx)),
        y: Math.round(g.origY + (pt.y - g.sy)),
      });
      return;
    }

    if (g.type === 'rotate') {
      const st = stateRef.current;
      const curLeg = Math.round(280 * st.scale);
      const originX = st.x + (curLeg + pad * 2) / 2;
      const originY = st.y + (curLeg + pad * 2) / 2;
      const curAng = Math.atan2(pt.y - originY, pt.x - originX);
      const deltaDeg = (shortestAngleDiffRad(g.startPointerAngle, curAng) * 180) / Math.PI;
      onChange({
        rotation: applyAngleSnap(g.origRot + deltaDeg, snapAngles),
      });
      return;
    }

    if (g.type === 'draw') {
      const endT = projectToEdgeT(g.drawEdge, pt.x, pt.y);
      g.drawEndU = endT;
      const curLeg = Math.round(280 * stateRef.current.scale);
      const lp1 = edgeLocalPoint(g.drawEdge, g.drawStartU, curLeg);
      const lp2 = edgeLocalPoint(g.drawEdge, endT, curLeg);
      const p1 = localToViewport(lp1.x, lp1.y);
      const p2 = localToViewport(lp2.x, lp2.y);
      const pxLen = Math.hypot(p2.x - p1.x, p2.y - p1.y);
      const cm = (pxLen / (40 * viewport.zoom)).toFixed(1);
      setDrawPreview({ x1: p1.x, y1: p1.y, x2: p2.x, y2: p2.y, cm });
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLElement | SVGElement>) => {
    pointersRef.current.delete(e.pointerId);
    try {
      if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
    } catch {
      // ignore
    }

    const g = gestureRef.current;
    if (g.type === 'draw') {
      const curLeg = Math.round(280 * stateRef.current.scale);
      const lp1 = edgeLocalPoint(g.drawEdge, g.drawStartU, curLeg);
      const lp2 = edgeLocalPoint(g.drawEdge, g.drawEndU, curLeg);
      const p1 = localToViewport(lp1.x, lp1.y);
      const p2 = localToViewport(lp2.x, lp2.y);
      if (Math.hypot(p2.x - p1.x, p2.y - p1.y) >= 8) {
        onCommitStroke(sampleLinePoints(p1.x, p1.y, p2.x, p2.y, viewport));
      }
      setDrawPreview(null);
    }

    if (pointersRef.current.size === 0 || (pointersRef.current.size < 2 && g.type === 'pinch')) {
      g.type = 'none';
    }
  };

  const cmTicks = Math.floor(leg / 40);
  const innerOffset = Math.round(leg * 0.24);
  const rightY = pad + leg;
  const rightX = pad + leg;

  return (
    <>
      {drawPreview && (
        <svg className="absolute inset-0 w-full h-full pointer-events-none z-38 overflow-visible">
          <line
            x1={drawPreview.x1}
            y1={drawPreview.y1}
            x2={drawPreview.x2}
            y2={drawPreview.y2}
            stroke={penColor}
            strokeWidth={Math.max(2, penWidth * viewport.zoom)}
            strokeLinecap="round"
          />
          <g
            transform={`translate(${(drawPreview.x1 + drawPreview.x2) / 2}, ${
              (drawPreview.y1 + drawPreview.y2) / 2 - 24
            })`}
          >
            <rect
              x={-36}
              y={-14}
              width={72}
              height={24}
              rx={8}
              fill="#0f172a"
              stroke="#10b981"
              strokeWidth={1.5}
            />
            <text
              x={0}
              y={3}
              textAnchor="middle"
              fill="#34d399"
              fontSize="12"
              fontWeight="800"
              className="font-mono"
            >
              {drawPreview.cm} سم
            </text>
          </g>
        </svg>
      )}

      <div
        style={{
          left: state.x,
          top: state.y,
          width: w,
          height: h,
          transform: `rotate(${state.rotation}deg)`,
          transformOrigin: 'center center',
          touchAction: 'none',
        }}
        className="absolute z-35 select-none pointer-events-none"
      >
        <svg width={w} height={h} className="overflow-visible drop-shadow-xl">
          {/* Outer Drafting Triangle with Inner Cutout (evenodd) */}
          <path
            d={`M ${pad} ${pad} L ${pad} ${rightY} L ${rightX} ${rightY} Z M ${pad + innerOffset} ${pad + innerOffset * 1.45} L ${pad + innerOffset} ${rightY - innerOffset * 0.65} L ${rightX - innerOffset * 1.45} ${rightY - innerOffset * 0.65} Z`}
            fill="rgba(16, 185, 129, 0.18)"
            fillRule="evenodd"
            stroke="#059669"
            strokeWidth={2.5}
            strokeLinejoin="round"
            style={{ touchAction: 'none' }}
            className="pointer-events-auto cursor-move"
            onPointerDown={(e) => handlePointerDown(e, 'move')}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
          />

          {/* 90° Right-angle corner square mark */}
          <polyline
            points={`${pad},${rightY - 18} ${pad + 18},${rightY - 18} ${pad + 18},${rightY}`}
            fill="none"
            stroke="#059669"
            strokeWidth={1.8}
          />

          {/* Bottom Edge Ruler Ticks (1cm = 40px) */}
          {Array.from({ length: cmTicks * 5 + 1 }).map((_, idx) => {
            const x = pad + idx * 8;
            const isCm = idx % 5 === 0;
            const tickH = isCm ? 14 : 8;
            return (
              <g key={`b_${idx}`} className="pointer-events-none">
                <line
                  x1={x}
                  y1={rightY}
                  x2={x}
                  y2={rightY - tickH}
                  stroke="#0f172a"
                  strokeWidth={isCm ? 1.5 : 0.9}
                />
                {isCm && idx > 0 && idx < cmTicks * 5 && (
                  <text
                    x={x}
                    y={rightY - 17}
                    textAnchor="middle"
                    fontSize="10"
                    fontWeight="800"
                    fill="#0f172a"
                    className="font-mono tabular-nums"
                  >
                    {idx / 5}
                  </text>
                )}
              </g>
            );
          })}

          {/* Vertical Left Edge Ruler Ticks */}
          {Array.from({ length: cmTicks * 5 + 1 }).map((_, idx) => {
            const y = rightY - idx * 8;
            const isCm = idx % 5 === 0;
            const tickW = isCm ? 14 : 8;
            return (
              <g key={`v_${idx}`} className="pointer-events-none">
                <line
                  x1={pad}
                  y1={y}
                  x2={pad + tickW}
                  y2={y}
                  stroke="#0f172a"
                  strokeWidth={isCm ? 1.5 : 0.9}
                />
                {isCm && idx > 0 && idx < cmTicks * 5 && (
                  <text
                    x={pad + 18}
                    y={y + 3}
                    textAnchor="start"
                    fontSize="10"
                    fontWeight="800"
                    fill="#0f172a"
                    className="font-mono tabular-nums"
                  >
                    {idx / 5}
                  </text>
                )}
              </g>
            );
          })}

          {/* Magnetic Edge Draw Strips (Bottom Leg, Left Leg, Hypotenuse) */}
          <line
            x1={pad}
            y1={rightY + 4}
            x2={rightX}
            y2={rightY + 4}
            stroke="rgba(14,165,233,0.01)"
            strokeWidth={18}
            style={{ touchAction: 'none' }}
            className="pointer-events-auto cursor-crosshair"
            onPointerDown={(e) => handlePointerDown(e, 'draw', 'base')}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
          />
          <line
            x1={pad - 4}
            y1={pad}
            x2={pad - 4}
            y2={rightY}
            stroke="rgba(14,165,233,0.01)"
            strokeWidth={18}
            style={{ touchAction: 'none' }}
            className="pointer-events-auto cursor-crosshair"
            onPointerDown={(e) => handlePointerDown(e, 'draw', 'perp')}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
          />
          <line
            x1={pad + 3}
            y1={pad - 3}
            x2={rightX + 3}
            y2={rightY - 3}
            stroke="rgba(14,165,233,0.01)"
            strokeWidth={18}
            style={{ touchAction: 'none' }}
            className="pointer-events-auto cursor-crosshair"
            onPointerDown={(e) => handlePointerDown(e, 'draw', 'hyp')}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
          />
        </svg>

        {/* Controls Bar Below Bottom Edge */}
        <div
          onPointerDown={(e) => e.stopPropagation()}
          style={{ top: rightY + 8, left: pad }}
          className="absolute pointer-events-auto flex items-center gap-1 px-2 py-1 rounded-xl bg-[#0f172a]/95 text-white border border-emerald-500/50 shadow-xl text-[11px] font-bold whitespace-nowrap"
        >
          <span className="font-mono tabular-nums text-emerald-400">
            مثلث قائم · {state.rotation}°
          </span>
          <button
            type="button"
            onClick={() => onChange({ rotation: 0 })}
            className="px-1.5 h-6 rounded bg-slate-800 hover:bg-slate-700 text-[10px] cursor-pointer"
            title="تصفير الزاوية"
          >
            0°
          </button>
          <button
            type="button"
            onClick={() =>
              onChange({ scale: Math.max(0.65, Number((state.scale - 0.15).toFixed(2))) })
            }
            className="w-6 h-6 rounded bg-slate-800 hover:bg-slate-700 cursor-pointer"
          >
            -
          </button>
          <button
            type="button"
            onClick={() =>
              onChange({ scale: Math.min(1.6, Number((state.scale + 0.15).toFixed(2))) })
            }
            className="w-6 h-6 rounded bg-slate-800 hover:bg-slate-700 cursor-pointer"
          >
            +
          </button>
          <button
            type="button"
            onPointerDown={(e) => handlePointerDown(e, 'rotate')}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            style={{ touchAction: 'none' }}
            className="px-2 h-6 rounded bg-sky-600 hover:bg-sky-500 text-white cursor-grab"
            title="اسحب للتدوير"
          >
            تدوير ⟳
          </button>
          <button
            type="button"
            onClick={onClose}
            className="w-6 h-6 rounded bg-red-600 hover:bg-red-500 text-white cursor-pointer"
            title="إغلاق المثلث"
          >
            ×
          </button>
        </div>
      </div>
    </>
  );
};

/* ============================================================================
   5. CANVAS OVERLAY RENDERER FOR RECORDED VIDEO PARITY (Android 7 Chrome 55 Safe)
   ============================================================================ */

export function drawGeometricToolsOnContext(
  ctx: CanvasRenderingContext2D,
  opts: {
    ruler: MeasuringToolState;
    protractor: MeasuringToolState;
    compass: CompassToolState;
    setSquare?: MeasuringToolState;
    penColor: string;
  }
) {
  const { ruler, protractor, compass, setSquare, penColor } = opts;

  // 1. Ruler
  if (ruler.visible) {
    const w = Math.round(520 * ruler.scale);
    const h = 90;
    const padEdge = 20;
    const cx = ruler.x + w / 2;
    const cy = ruler.y + h / 2;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate((ruler.rotation * Math.PI) / 180);
    ctx.translate(-w / 2, -h / 2);

    ctx.fillStyle = 'rgba(254, 243, 199, 0.9)';
    ctx.strokeStyle = '#d97706';
    ctx.lineWidth = 2;
    roundRectPath(ctx, 0, 0, w, h, 12);
    ctx.fill();
    ctx.stroke();

    const tickCount = Math.floor((w - padEdge * 2) / 4);
    ctx.strokeStyle = '#0f172a';
    ctx.fillStyle = '#0f172a';
    ctx.font = 'bold 11px sans-serif';
    ctx.textAlign = 'center';
    for (let i = 0; i <= tickCount; i++) {
      const x = padEdge + i * 4;
      const isCm = i % 10 === 0;
      const isHalf = i % 5 === 0 && !isCm;
      ctx.lineWidth = isCm ? 1.8 : 1;
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, isCm ? 22 : isHalf ? 14 : 8);
      ctx.stroke();
      if (isCm) {
        ctx.fillText(String(i / 10), x, 35);
      }
    }
    ctx.restore();
  }

  // 2. Protractor
  if (protractor.visible) {
    const r = Math.round(165 * protractor.scale);
    const w = r * 2 + 44;
    const cx = w / 2;
    const cy = r + 20;
    const measureAngle = protractor.measureAngle ?? 45;
    const armRad = (measureAngle * Math.PI) / 180;

    ctx.save();
    ctx.translate(protractor.x + cx, protractor.y + cy);
    ctx.rotate((protractor.rotation * Math.PI) / 180);

    ctx.beginPath();
    ctx.arc(0, 0, r, Math.PI, 0, false);
    ctx.closePath();
    ctx.fillStyle = 'rgba(56, 189, 248, 0.2)';
    ctx.fill();
    ctx.strokeStyle = '#0284c7';
    ctx.lineWidth = 2.5;
    ctx.stroke();

    ctx.strokeStyle = '#0f172a';
    ctx.fillStyle = '#0f172a';
    ctx.font = 'bold 11px sans-serif';
    ctx.textAlign = 'center';
    for (let deg = 0; deg <= 180; deg += 10) {
      const rad = (deg * Math.PI) / 180;
      const isMajor = deg % 30 === 0;
      ctx.lineWidth = isMajor ? 1.8 : 1;
      ctx.beginPath();
      ctx.moveTo(r * Math.cos(rad), -r * Math.sin(rad));
      ctx.lineTo((r - (isMajor ? 18 : 10)) * Math.cos(rad), -(r - (isMajor ? 18 : 10)) * Math.sin(rad));
      ctx.stroke();
      if (isMajor) {
        ctx.fillText(`${deg}°`, (r - 28) * Math.cos(rad), -(r - 28) * Math.sin(rad) + 4);
      }
    }

    // Measurement arm
    ctx.strokeStyle = '#ea580c';
    ctx.lineWidth = 2.5;
    ctx.setLineDash([6, 3]);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(r * Math.cos(armRad), -r * Math.sin(armRad));
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.fillStyle = '#f59e0b';
    ctx.beginPath();
    ctx.arc(0, 0, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // 3. Compass
  if (compass.visible) {
    const r = Math.max(40, Math.min(340, compass.radius));
    const rad = (compass.angle * Math.PI) / 180;
    const px = r * Math.cos(rad);
    const py = r * Math.sin(rad);
    const legLen = Math.max(r * 0.66 + 44, 155);
    const apexH = Math.sqrt(Math.max(400, legLen * legLen - (r / 2) * (r / 2)));
    const ux = Math.sin(rad);
    const uy = -Math.cos(rad);
    const hx = px / 2 + apexH * ux;
    const hy = py / 2 + apexH * uy;

    ctx.save();
    ctx.translate(compass.x, compass.y);

    // Guide circle
    ctx.strokeStyle = 'rgba(2, 132, 199, 0.25)';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([6, 6]);
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);

    // Legs
    ctx.lineCap = 'round';
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.moveTo(hx, hy);
    ctx.lineTo(0, 0);
    ctx.moveTo(hx, hy);
    ctx.lineTo(px, py);
    ctx.stroke();

    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(hx, hy);
    ctx.lineTo(0, 0);
    ctx.moveTo(hx, hy);
    ctx.lineTo(px, py);
    ctx.stroke();

    // Hinge & tips
    ctx.fillStyle = '#0f172a';
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(hx, hy, 11, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = penColor;
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(px, py, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#0f172a';
    ctx.beginPath();
    ctx.arc(0, 0, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.restore();
  }

  // 4. Set-Square (مثلث قائم)
  if (setSquare?.visible) {
    const leg = Math.round(280 * setSquare.scale);
    const pad = 28;
    const w = leg + pad * 2;
    const h = leg + pad * 2;
    ctx.save();
    ctx.translate(setSquare.x + w / 2, setSquare.y + h / 2);
    ctx.rotate((setSquare.rotation * Math.PI) / 180);
    ctx.translate(-w / 2, -h / 2);

    ctx.beginPath();
    ctx.moveTo(pad, pad);
    ctx.lineTo(pad, pad + leg);
    ctx.lineTo(pad + leg, pad + leg);
    ctx.closePath();
    ctx.fillStyle = 'rgba(16, 185, 129, 0.18)';
    ctx.fill();
    ctx.strokeStyle = '#059669';
    ctx.lineWidth = 2.5;
    ctx.stroke();

    const cmTicks = Math.floor(leg / 40);
    ctx.strokeStyle = '#0f172a';
    for (let i = 0; i <= cmTicks * 5; i++) {
      const isCm = i % 5 === 0;
      const len = isCm ? 14 : 8;
      ctx.lineWidth = isCm ? 1.5 : 0.9;
      ctx.beginPath();
      ctx.moveTo(pad + i * 8, pad + leg);
      ctx.lineTo(pad + i * 8, pad + leg - len);
      ctx.moveTo(pad, pad + leg - i * 8);
      ctx.lineTo(pad + len, pad + leg - i * 8);
      ctx.stroke();
    }
    ctx.restore();
  }
}
