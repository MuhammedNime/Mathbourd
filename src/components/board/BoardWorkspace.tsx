import React, {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import katex from 'katex';
import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  Calculator,
  Camera,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Clock,
  Compass,
  Copy,
  Download,
  Eraser,
  Eye,
  EyeOff,
  FilePlus2,
  FileText,
  Film,
  Grid,
  Hand,
  Highlighter,
  Image as ImageIcon,
  Layers,
  Lock,
  Maximize,
  MousePointer2,
  PanelLeft,
  Pencil,
  Pin,
  Plus,
  Presentation,
  Redo2,
  RotateCw,
  Ruler,
  Shapes,
  Sigma,
  Sparkles,
  Sun,
  Moon,
  Trash2,
  Type,
  Undo2,
  Unlock,
  Video,
  ZoomIn,
  ZoomOut,
  ClipboardPaste,
  Camera as ScreenshotIcon,
  X,
  ListOrdered,
  PanelTopClose,
  RotateCcw,
  Pause,
  Play,
  Square,
  Mic,
  MicOff,
  GripHorizontal,
} from 'lucide-react';
import {
  AppSettings,
  BoardBackground,
  BoardElement,
  BoardPage,
  CameraOverlayConfig,
  EquationBoardElement,
  GeometryBoardElement,
  GeometryKind,
  ImageBoardElement,
  InkPoint,
  InkStroke,
  LessonProject,
  MediaAsset,
  MeasuringToolState,
  RecordedVideo,
  StudioTool,
  TextBoardElement,
} from '../../types/studio';
import {
  createPageFromTemplate,
  createProportionCoverPage,
  makeId,
} from '../../data/templates';
import {
  GeometryRenderer,
  ProtractorWidget,
  RulerWidget,
} from '../geometry/GeometryTools';
import { EquationEditorModal } from '../math/EquationEditorModal';
import { MediaLibraryModal } from '../media/MediaLibraryModal';
import { RecordingStudioPanel } from '../recording/RecordingStudioPanel';
import { TeacherGadgets } from '../tools/TeacherGadgets';
import {
  downloadPagePng,
  drawEquationElementOnContext,
  drawGeometryElementOnContext,
  drawGridOnCanvas,
  drawStrokeOnContext,
  drawTextElementOnContext,
  exportProjectPdf,
  renderPageToDataUrl,
  roundRectPath,
} from '../../export/exportBoard';

const PdfImportModal = React.lazy(() =>
  import('../pdf/PdfImportModal').then((m) => ({ default: m.PdfImportModal }))
);
const PptxImportModal = React.lazy(() =>
  import('../pptx/PptxImportModal').then((m) => ({
    default: m.PptxImportModal,
  }))
);

interface BoardWorkspaceProps {
  project: LessonProject;
  settings: AppSettings;
  media: MediaAsset[];
  videosCount: number;
  initialPresentation?: boolean;
  onUpdateProject: (next: LessonProject) => void;
  onBackHome: () => void;
  onAddMedia: (asset: MediaAsset) => void;
  onDeleteMedia: (id: string) => void;
  onSaveVideo: (video: RecordedVideo) => void;
  onOpenVideosLibrary: () => void;
  onToggleTheme: () => void;
  onCreateProjectFromPptx: (title: string, slides: BoardPage[]) => void;
  onToast: (text: string, tone?: 'info' | 'success' | 'error') => void;
}

const SLIDE_W = 1600;
const SLIDE_H = 900;
const DEFAULT_EXTEND_H = 540;

interface HistorySnapshot {
  pages: BoardPage[];
  activePageIndex: number;
}

const PEN_COLORS = [
  '#0f172a',
  '#0284c7',
  '#dc2626',
  '#059669',
  '#d97706',
  '#7c3aed',
  '#ffffff',
];

const DOCK_COLORS = [
  '#dc2626',
  '#0284c7',
  '#d97706',
  '#059669',
  '#7c3aed',
  '#0f172a',
  '#ffffff',
];

const DOCK_WIDTHS = [2, 5, 9, 14];

const MATH_PALETTE_SYMBOLS = [
  '÷',
  '×',
  '=',
  '≠',
  '≈',
  '±',
  '²',
  '³',
  '√',
  'π',
  '°',
  '∠',
  '△',
  '⊥',
  '∥',
  '≅',
  '∼',
  '½',
  'sin',
  'cos',
  'tan',
  'α',
  'θ',
  '(',
  ')',
  ':',
  '→',
];

const GEOMETRY_CATALOG: { kind: GeometryKind; label: string }[] = [
  { kind: 'line', label: 'خط مستقيم' },
  { kind: 'segment', label: 'قطعة مستقيمة' },
  { kind: 'ray', label: 'نصف مستقيم (شعاع)' },
  { kind: 'arrow', label: 'سهم' },
  { kind: 'doubleArrow', label: 'سهمين' },
  { kind: 'triangle', label: 'مثلث حر الرؤوس' },
  { kind: 'rightTriangle', label: 'مثلث قائم' },
  { kind: 'square', label: 'مربع' },
  { kind: 'rect', label: 'مستطيل' },
  { kind: 'parallelogram', label: 'متوازي أضلاع' },
  { kind: 'rhombus', label: 'معين' },
  { kind: 'trapezoid', label: 'شبه منحرف' },
  { kind: 'circle', label: 'دائرة (مركز/قطر/مماس)' },
  { kind: 'arc', label: 'قوس' },
  { kind: 'polygon', label: 'مضلع منتظم' },
];

const BACKGROUNDS: { id: BoardBackground; label: string }[] = [
  { id: 'white', label: 'بيضاء' },
  { id: 'grid', label: 'مربعات' },
  { id: 'lined', label: 'خطوط' },
  { id: 'dots', label: 'نقاط' },
  { id: 'geometry', label: 'هندسية' },
  { id: 'dark', label: 'سبورة داكنة' },
];

export const BoardWorkspace: React.FC<BoardWorkspaceProps> = ({
  project,
  settings,
  media,
  videosCount,
  initialPresentation = false,
  onUpdateProject,
  onBackHome,
  onAddMedia,
  onDeleteMedia,
  onSaveVideo,
  onOpenVideosLibrary,
  onToggleTheme,
  onCreateProjectFromPptx,
  onToast,
}) => {
  const viewportRef = useRef<HTMLDivElement>(null);
  const inkCanvasRef = useRef<HTMLCanvasElement>(null);
  const laserCanvasRef = useRef<HTMLCanvasElement>(null);
  const imageUploadRef = useRef<HTMLInputElement>(null);
  const camVideoRef = useRef<HTMLVideoElement>(null);

  // Active tools & styling
  const [tool, setTool] = useState<StudioTool>('pen');
  const [color, setColor] = useState(settings.defaultPenColor);
  const [penWidth, setPenWidth] = useState(settings.defaultPenWidth);
  const [eraserSize, setEraserSize] = useState(22);
  const [highlighterOpacity, setHighlighterOpacity] = useState(
    settings.highlighterOpacity
  );

  // Selection & Clipboard
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [selectedStrokeId, setSelectedStrokeId] = useState<string | null>(null);
  const [clipboardElements, setClipboardElements] = useState<BoardElement[]>([]);
  const [editingTextId, setEditingTextId] = useState<string | null>(null);

  // Undo/Redo History stacks
  const [undoStack, setUndoStack] = useState<HistorySnapshot[]>([]);
  const [redoStack, setRedoStack] = useState<HistorySnapshot[]>([]);

  // Panels & Modals (PowerPoint Slide Sorter opens automatically on tablet/desktop)
  const [pagesPanelOpen, setPagesPanelOpen] = useState(
    () => typeof window !== 'undefined' && window.innerWidth >= 960
  );
  const [slideThumbs, setSlideThumbs] = useState<
    Record<string, { sig: string; url: string }>
  >({});
  const [shapesMenuOpen, setShapesMenuOpen] = useState(false);
  const [bgMenuOpen, setBgMenuOpen] = useState(false);
  const [exportMenuOpen, setExportMenuOpen] = useState(false);
  const [clearConfirmOpen, setClearConfirmOpen] = useState(false);
  const [equationModal, setEquationModal] = useState<{
    open: boolean;
    editId?: string;
    latex?: string;
    color?: string;
    size?: number;
    bgColor?: string;
  }>({ open: false });
  const [pdfModalOpen, setPdfModalOpen] = useState(false);
  const [pptxModalOpen, setPptxModalOpen] = useState(false);
  const [mediaModalOpen, setMediaModalOpen] = useState(false);
  const [slideStripOpen, setSlideStripOpen] = useState(true);
  const [mathPaletteOpen, setMathPaletteOpen] = useState(false);

  // Gradual Step-by-Step Reveal ("شوي شوي") & Screen Curtain ("ستارة الشرح")
  const [stepRevealActive, setStepRevealActive] = useState(true);
  const [revealStepByPage, setRevealStepByPage] = useState<Record<string, number>>({});
  const [curtainActive, setCurtainActive] = useState(false);
  const [curtainPercent, setCurtainPercent] = useState(25);
  const curtainDragRef = useRef(false);

  // Presentation Mode & Clean Recording
  const [presentationMode, setPresentationMode] = useState(
    () => Boolean(initialPresentation)
  );
  const [hideControlsInPresent, setHideControlsInPresent] = useState(false);
  const [cleanRecordMode, setCleanRecordMode] = useState(true);

  // Measuring Tools & Teacher Gadgets
  const [ruler, setRuler] = useState<MeasuringToolState>({
    visible: false,
    x: 240,
    y: 260,
    rotation: 0,
    scale: 1,
  });
  const [protractor, setProtractor] = useState<MeasuringToolState>({
    visible: false,
    x: 420,
    y: 220,
    rotation: 0,
    scale: 1,
  });
  const [showTimer, setShowTimer] = useState(false);
  const [showCalc, setShowCalc] = useState(false);

  // Camera & Recording Studio
  const [recPanelOpen, setRecPanelOpen] = useState(false);
  const [recordSource, setRecordSource] = useState<'board' | 'screen'>('board');
  const [recQuality, setRecQuality] = useState<'720p' | '1080p'>('720p');
  const [isRecording, setIsRecording] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [recSeconds, setRecSeconds] = useState(0);
  const [recCountdown, setRecCountdown] = useState<number | null>(null);
  const [recCountdownSec, setRecCountdownSec] = useState<0 | 3 | 5>(0);
  const [micMuted, setMicMuted] = useState(false);
  const [cameraStream, setCameraStream] = useState<MediaStream | null>(null);
  const [cameraConfig, setCameraConfig] = useState<CameraOverlayConfig>({
    active: false,
    facing: 'user',
    corner: 'bottom-left',
    shape: 'rect',
    size: 'md',
    mirrored: true,
  });
  const [dockPos, setDockPos] = useState<{ x: number; y: number } | null>(null);
  const dockRef = useRef<HTMLDivElement>(null);
  const camPipRef = useRef<HTMLDivElement>(null);

  // Live drawing/panning refs
  const activeStrokeRef = useRef<InkStroke | null>(null);
  const inkRafRef = useRef<number>(0);
  const inkDirtyRef = useRef<boolean>(true);
  const skipNextRedrawStrokeIdRef = useRef<string | null>(null);
  const lastInkViewportRef = useRef<string>('');
  const cachedDrawEnvRef = useRef<{
    ctx: CanvasRenderingContext2D;
    rect: DOMRect;
    dpr: number;
  } | null>(null);
  const panRafRef = useRef<number>(0);
  const pendingViewportRef = useRef<{ x: number; y: number; zoom: number } | null>(null);
  const isPanningRef = useRef(false);
  const panStartRef = useRef({ clientX: 0, clientY: 0, vx: 0, vy: 0 });
  const activePointersRef = useRef<Map<number, { clientX: number; clientY: number }>>(new Map());
  const pinchStartRef = useRef<{
    midX: number;
    midY: number;
    dist: number;
    vx: number;
    vy: number;
    zoom: number;
  } | null>(null);
  const spaceDownRef = useRef(false);
  const laserPointsRef = useRef<{ x: number; y: number; t: number }[]>([]);
  const isLaserDownRef = useRef(false);
  const startLaserLoopRef = useRef<() => void>(() => {});
  const focusedTextElRef = useRef<{ id: string; dom: HTMLDivElement } | null>(null);

  // Recording refs
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const recChunksRef = useRef<Blob[]>([]);
  const recTracksRef = useRef<MediaStreamTrack[]>([]);
  const recTimerRef = useRef<number | null>(null);
  const recRafRef = useRef<number>(0);
  const recElapsedRef = useRef(0);
  const micTrackRef = useRef<MediaStreamTrack | null>(null);
  const recCountdownCancelRef = useRef(false);
  const wakeLockRef = useRef<{ release?: () => Promise<void> } | null>(null);

  // Export PDF & PowerPoint options
  const [pdfExportOpen, setPdfExportOpen] = useState(false);
  const [pdfScope, setPdfScope] = useState<'current' | 'all'>('all');
  const [pdfOrientation, setPdfOrientation] = useState<'landscape' | 'portrait'>(
    'landscape'
  );
  const [pdfFormat, setPdfFormat] = useState<'16x9' | 'a4'>('16x9');
  const [pptxExportOpen, setPptxExportOpen] = useState(false);
  const [pptxScope, setPptxScope] = useState<'current' | 'all'>('all');

  const activePageIdx = Math.min(
    project.activePageIndex,
    Math.max(0, project.pages.length - 1)
  );
  const page = project.pages[activePageIdx];

  // Keep latest project & reveal state refs for thumbnail generation and recording compositor
  const projectRef = useRef(project);
  projectRef.current = project;
  const isRecordingRef = useRef(isRecording);
  isRecordingRef.current = isRecording;
  const stepRevealActiveRef = useRef(stepRevealActive);
  stepRevealActiveRef.current = stepRevealActive;
  const revealStepByPageRef = useRef(revealStepByPage);
  revealStepByPageRef.current = revealStepByPage;
  const curtainActiveRef = useRef(curtainActive);
  curtainActiveRef.current = curtainActive;
  const curtainPercentRef = useRef(curtainPercent);
  curtainPercentRef.current = curtainPercent;
  const isPausedRef = useRef(isPaused);
  isPausedRef.current = isPaused;
  const cameraConfigRef = useRef(cameraConfig);
  cameraConfigRef.current = cameraConfig;
  const imgCacheRef = useRef<Map<string, HTMLImageElement>>(new Map());

  const pageMaxStep = useMemo(
    () => page.elements.reduce((m, el) => Math.max(m, el.step || 0), 0),
    [page.elements]
  );
  const currentRevealStep = revealStepByPage[page.id] ?? 0;

  const setCurrentPageRevealStep = useCallback(
    (nextStep: number) => {
      const clamped = Math.max(0, Math.min(pageMaxStep, nextStep));
      setRevealStepByPage((prev) => ({ ...prev, [page.id]: clamped }));
    },
    [page.id, pageMaxStep]
  );

  const currentPageExtraH = Math.max(360, page?.extraHeight ?? DEFAULT_EXTEND_H);

  // Snapshot thumbnail periodically on stroke/element changes (paused while recording for zero lag)
  useEffect(() => {
    if (isRecording) return;
    const t = setTimeout(async () => {
      if (!page || isRecordingRef.current) return;
      const thumb = await renderPageToDataUrl(page, 480, 270);
      if (thumb && thumb !== projectRef.current.thumbnailDataUrl) {
        onUpdateProject({
          ...projectRef.current,
          thumbnailDataUrl: thumb,
        });
      }
    }, 1400);
    return () => clearTimeout(t);
  }, [page?.strokes.length, page?.elements.length, activePageIdx, isRecording]);

  // Lazy PowerPoint sidebar 16:9 slide thumbnails (paused while recording)
  useEffect(() => {
    if (!pagesPanelOpen || presentationMode || isRecording) return;
    let alive = true;
    const timer = window.setTimeout(async () => {
      for (const pg of project.pages) {
        if (!alive || isRecordingRef.current) break;
        const sig = `${pg.background}|${pg.customBgColor || ''}|${pg.elements.length}|${pg.strokes.length}`;
        if (slideThumbs[pg.id]?.sig === sig) continue;
        const url = await renderPageToDataUrl(pg, 320, 180).catch(() => '');
        if (!alive || !url) continue;
        setSlideThumbs((prev) => ({ ...prev, [pg.id]: { sig, url } }));
      }
    }, 260);
    return () => {
      alive = false;
      window.clearTimeout(timer);
    };
  }, [pagesPanelOpen, presentationMode, isRecording, project.pages, slideThumbs]);

  // Lightweight shallow snapshot helper (avoids cloning heavy base64 images on every stroke)
  const clonePagesShallow = useCallback(
    (pages: BoardPage[]): BoardPage[] =>
      pages.map((pg) => ({
        ...pg,
        elements: [...pg.elements],
        strokes: [...pg.strokes],
      })),
    []
  );

  // History helper: push snapshot before mutating pages
  const commitPages = useCallback(
    (
      updater: (pages: BoardPage[], activeIdx: number) => {
        pages: BoardPage[];
        activePageIndex?: number;
      },
      recordHistory = true
    ) => {
      if (recordHistory) {
        setUndoStack((prev) => [
          ...prev.slice(-39),
          {
            pages: clonePagesShallow(projectRef.current.pages),
            activePageIndex: projectRef.current.activePageIndex,
          },
        ]);
        setRedoStack([]);
      }
      const res = updater(
        projectRef.current.pages,
        projectRef.current.activePageIndex
      );
      onUpdateProject({
        ...projectRef.current,
        pages: res.pages,
        activePageIndex: res.activePageIndex ?? projectRef.current.activePageIndex,
        updatedAt: Date.now(),
      });
    },
    [clonePagesShallow, onUpdateProject]
  );

  const handleUndo = useCallback(() => {
    if (undoStack.length === 0) return;
    const prevSnap = undoStack[undoStack.length - 1];
    setUndoStack((s) => s.slice(0, -1));
    setRedoStack((r) => [
      ...r,
      {
        pages: clonePagesShallow(projectRef.current.pages),
        activePageIndex: projectRef.current.activePageIndex,
      },
    ]);
    onUpdateProject({
      ...projectRef.current,
      pages: prevSnap.pages,
      activePageIndex: prevSnap.activePageIndex,
      updatedAt: Date.now(),
    });
    setSelectedIds([]);
    setSelectedStrokeId(null);
  }, [clonePagesShallow, onUpdateProject, undoStack]);

  const handleRedo = useCallback(() => {
    if (redoStack.length === 0) return;
    const nextSnap = redoStack[redoStack.length - 1];
    setRedoStack((r) => r.slice(0, -1));
    setUndoStack((u) => [
      ...u,
      {
        pages: clonePagesShallow(projectRef.current.pages),
        activePageIndex: projectRef.current.activePageIndex,
      },
    ]);
    onUpdateProject({
      ...projectRef.current,
      pages: nextSnap.pages,
      activePageIndex: nextSnap.activePageIndex,
      updatedAt: Date.now(),
    });
  }, [clonePagesShallow, onUpdateProject, redoStack]);

  const updateCurrentPage = useCallback(
    (patch: Partial<BoardPage>, recordHistory = true) => {
      commitPages(
        (pages, idx) => ({
          pages: pages.map((pg, i) => (i === idx ? { ...pg, ...patch } : pg)),
        }),
        recordHistory
      );
    },
    [commitPages]
  );

  // Canvas redraw for all vector strokes + active stroke
  const redrawInkCanvas = useCallback(() => {
    const cv = inkCanvasRef.current;
    const wrap = viewportRef.current;
    if (!cv || !wrap || !page) return;
    const dpr = isRecordingRef.current
      ? Math.min(window.devicePixelRatio || 1, 1.25)
      : Math.min(window.devicePixelRatio || 1, 2);
    const w = wrap.clientWidth;
    const h = wrap.clientHeight;
    const targetW = Math.floor(w * dpr);
    const targetH = Math.floor(h * dpr);
    const sizeMatch = cv.width === targetW && cv.height === targetH;
    const { x, y, zoom } = project.viewport;
    const vpSig = `${page.id}|${x}|${y}|${zoom}|${targetW}x${targetH}`;

    // Skip full clear & redraw when the newly committed stroke was already drawn incrementally
    const lastStroke = page.strokes[page.strokes.length - 1];
    if (
      skipNextRedrawStrokeIdRef.current &&
      lastStroke &&
      lastStroke.id === skipNextRedrawStrokeIdRef.current &&
      sizeMatch &&
      lastInkViewportRef.current === vpSig &&
      !selectedStrokeId &&
      !activeStrokeRef.current
    ) {
      skipNextRedrawStrokeIdRef.current = null;
      const ctx = cv.getContext('2d');
      if (ctx && lastStroke.points.length >= 2) {
        const pts = lastStroke.points;
        const prev = pts[pts.length - 2];
        const curr = pts[pts.length - 1];
        const pressure =
          lastStroke.tool === 'highlighter' ? 1 : 0.45 + curr.p * 0.85;
        ctx.save();
        ctx.setTransform(dpr * zoom, 0, 0, dpr * zoom, dpr * x, dpr * y);
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.globalAlpha = lastStroke.opacity;
        ctx.strokeStyle = lastStroke.color;
        ctx.lineWidth = lastStroke.width * pressure;
        ctx.beginPath();
        ctx.moveTo((prev.x + curr.x) / 2, (prev.y + curr.y) / 2);
        ctx.lineTo(curr.x, curr.y);
        ctx.stroke();
        ctx.restore();
      }
      inkDirtyRef.current = true;
      return;
    }
    skipNextRedrawStrokeIdRef.current = null;

    if (!sizeMatch) {
      cv.width = targetW;
      cv.height = targetH;
    }
    const ctx = cv.getContext('2d');
    if (!ctx) return;
    lastInkViewportRef.current = vpSig;

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, cv.width, cv.height);

    ctx.setTransform(dpr * zoom, 0, 0, dpr * zoom, dpr * x, dpr * y);

    for (const s of page.strokes) {
      drawStrokeOnContext(ctx, s);
      if (selectedStrokeId === s.id && s.points.length > 0) {
        let minX = Infinity,
          minY = Infinity,
          maxX = -Infinity,
          maxY = -Infinity;
        for (const p of s.points) {
          if (p.x < minX) minX = p.x;
          if (p.y < minY) minY = p.y;
          if (p.x > maxX) maxX = p.x;
          if (p.y > maxY) maxY = p.y;
        }
        ctx.save();
        ctx.strokeStyle = '#0ea5e9';
        ctx.lineWidth = 2 / zoom;
        ctx.setLineDash([6 / zoom, 4 / zoom]);
        ctx.strokeRect(
          minX - 10,
          minY - 10,
          Math.max(20, maxX - minX + 20),
          Math.max(20, maxY - minY + 20)
        );
        ctx.restore();
      }
    }

    if (activeStrokeRef.current) {
      drawStrokeOnContext(ctx, activeStrokeRef.current);
    }
    inkDirtyRef.current = true;
  }, [page, project.viewport, selectedStrokeId]);

  // O(1) incremental segment draw during active pen move so tablet writing stays zero-lag even while recording
  const drawIncrementalStrokeSegment = useCallback((s: InkStroke) => {
    let ctx = cachedDrawEnvRef.current?.ctx ?? null;
    let dpr = cachedDrawEnvRef.current?.dpr ?? 1;
    if (!ctx) {
      const cv = inkCanvasRef.current;
      const wrap = viewportRef.current;
      if (!cv || !wrap || s.points.length === 0) return;
      dpr = isRecordingRef.current
        ? Math.min(window.devicePixelRatio || 1, 1.25)
        : Math.min(window.devicePixelRatio || 1, 2);
      const w = wrap.clientWidth;
      const h = wrap.clientHeight;
      if (cv.width !== Math.floor(w * dpr) || cv.height !== Math.floor(h * dpr)) {
        redrawInkCanvas();
        return;
      }
      ctx = cv.getContext('2d');
    }
    if (!ctx || s.points.length === 0) return;
    const { x, y, zoom } = projectRef.current.viewport;
    ctx.save();
    ctx.setTransform(dpr * zoom, 0, 0, dpr * zoom, dpr * x, dpr * y);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.globalAlpha = s.opacity;
    ctx.strokeStyle = s.color;
    ctx.fillStyle = s.color;

    const len = s.points.length;
    if (len === 1) {
      const pt = s.points[0];
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, (s.width * pt.p) / 2, 0, Math.PI * 2);
      ctx.fill();
    } else {
      const i = len - 1;
      const prev = s.points[i - 1];
      const curr = s.points[i];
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
      ctx.stroke();
    }
    ctx.restore();
    inkDirtyRef.current = true;
  }, [redrawInkCanvas]);

  useLayoutEffect(() => {
    redrawInkCanvas();
  }, [redrawInkCanvas]);

  useEffect(() => {
    const wrap = viewportRef.current;
    if (!wrap) return;
    const ro = new ResizeObserver(() => redrawInkCanvas());
    ro.observe(wrap);
    return () => ro.disconnect();
  }, [redrawInkCanvas]);

  // Lazy laser animation loop (only runs while laser points are visible)
  useEffect(() => {
    let raf = 0;
    const tick = () => {
      raf = 0;
      const cv = laserCanvasRef.current;
      const wrap = viewportRef.current;
      if (cv && wrap) {
        if (cv.width !== wrap.clientWidth || cv.height !== wrap.clientHeight) {
          cv.width = wrap.clientWidth;
          cv.height = wrap.clientHeight;
        }
        const ctx = cv.getContext('2d');
        if (ctx) {
          ctx.clearRect(0, 0, cv.width, cv.height);
          const now = performance.now();
          const pts = laserPointsRef.current.filter((p) => now - p.t < 650);
          laserPointsRef.current = pts;
          if (pts.length > 1) {
            ctx.lineCap = 'round';
            ctx.lineJoin = 'round';
            for (let i = 1; i < pts.length; i++) {
              const alpha = Math.max(0, 1 - (now - pts[i].t) / 650);
              ctx.strokeStyle = `rgba(239, 68, 68, ${alpha})`;
              ctx.lineWidth = 6 * alpha + 2;
              ctx.shadowColor = '#f59e0b';
              ctx.shadowBlur = 12;
              ctx.beginPath();
              ctx.moveTo(pts[i - 1].x, pts[i - 1].y);
              ctx.lineTo(pts[i].x, pts[i].y);
              ctx.stroke();
            }
          }
        }
      }
      if (laserPointsRef.current.length > 0 || isLaserDownRef.current) {
        raf = requestAnimationFrame(tick);
      }
    };
    startLaserLoopRef.current = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };
    return () => {
      if (raf) cancelAnimationFrame(raf);
      if (inkRafRef.current) cancelAnimationFrame(inkRafRef.current);
      if (panRafRef.current) cancelAnimationFrame(panRafRef.current);
    };
  }, []);

  useEffect(() => {
    redrawInkCanvas();
  }, [isRecording, redrawInkCanvas]);

  // Coordinate conversions
  const clientToBoard = (clientX: number, clientY: number) => {
    const wrap = viewportRef.current;
    if (!wrap) return { x: 0, y: 0 };
    const rect = wrap.getBoundingClientRect();
    const { x: vx, y: vy, zoom } = project.viewport;
    return {
      x: (clientX - rect.left - vx) / zoom,
      y: (clientY - rect.top - vy) / zoom,
    };
  };

  // Hit test a vector stroke
  const hitTestStroke = (bx: number, by: number, radius = 14): InkStroke | null => {
    for (let i = page.strokes.length - 1; i >= 0; i--) {
      const s = page.strokes[i];
      if (s.hidden || s.locked) continue;
      for (const p of s.points) {
        if (Math.hypot(p.x - bx, p.y - by) <= Math.max(radius, s.width)) {
          return s;
        }
      }
    }
    return null;
  };

  // Partial eraser: splits stroke points outside eraser radius into clean sub-strokes
  const eraseAtPoint = (bx: number, by: number) => {
    const r = eraserSize / project.viewport.zoom;
    let changed = false;
    const nextStrokes: InkStroke[] = [];

    for (const s of page.strokes) {
      if (s.locked || s.hidden) {
        nextStrokes.push(s);
        continue;
      }
      let anyHit = false;
      let segment: InkPoint[] = [];
      for (const p of s.points) {
        if (Math.hypot(p.x - bx, p.y - by) <= r) {
          anyHit = true;
          changed = true;
          if (segment.length >= 2) {
            nextStrokes.push({ ...s, id: makeId('st'), points: segment });
          }
          segment = [];
        } else {
          segment.push(p);
        }
      }
      if (!anyHit) {
        nextStrokes.push(s);
      } else if (segment.length >= 2) {
        nextStrokes.push({ ...s, id: makeId('st'), points: segment });
      }
    }

    if (changed) {
      updateCurrentPage({ strokes: nextStrokes }, false);
    }
  };

  const isInkMode =
    tool === 'pen' ||
    tool === 'finePen' ||
    tool === 'thickPen' ||
    tool === 'highlighter' ||
    tool === 'eraser' ||
    tool === 'eraserObject' ||
    tool === 'laser';

  const safeSetPointerCapture = (el: HTMLDivElement, pointerId: number) => {
    try {
      el.setPointerCapture(pointerId);
    } catch {
      // ignore on older browsers
    }
  };

  // Pointer handlers on the board surface
  const handleBoardPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (shapesMenuOpen) setShapesMenuOpen(false);
    if (bgMenuOpen) setBgMenuOpen(false);
    if (exportMenuOpen) setExportMenuOpen(false);

    activePointersRef.current.set(e.pointerId, {
      clientX: e.clientX,
      clientY: e.clientY,
    });

    // Two-finger gesture on tablet: Pan left/right/up/down & pinch zoom in ANY tool
    if (activePointersRef.current.size === 2) {
      const pts = Array.from(activePointersRef.current.values());
      const midX = (pts[0].clientX + pts[1].clientX) / 2;
      const midY = (pts[0].clientY + pts[1].clientY) / 2;
      const dist = Math.max(
        10,
        Math.hypot(pts[1].clientX - pts[0].clientX, pts[1].clientY - pts[0].clientY)
      );
      activeStrokeRef.current = null;
      isLaserDownRef.current = false;
      isPanningRef.current = false;
      redrawInkCanvas();
      pinchStartRef.current = {
        midX,
        midY,
        dist,
        vx: projectRef.current.viewport.x,
        vy: projectRef.current.viewport.y,
        zoom: projectRef.current.viewport.zoom,
      };
      return;
    }

    // Middle mouse or Space+Drag or Pan tool -> Pan
    if (tool === 'pan' || spaceDownRef.current || e.button === 1) {
      isPanningRef.current = true;
      panStartRef.current = {
        clientX: e.clientX,
        clientY: e.clientY,
        vx: projectRef.current.viewport.x,
        vy: projectRef.current.viewport.y,
      };
      safeSetPointerCapture(e.currentTarget, e.pointerId);
      return;
    }

    // Palm rejection: if enabled, ignore finger touch for drawing & pan smoothly instead
    if (
      settings.palmRejection &&
      e.pointerType === 'touch' &&
      isInkMode
    ) {
      isPanningRef.current = true;
      panStartRef.current = {
        clientX: e.clientX,
        clientY: e.clientY,
        vx: projectRef.current.viewport.x,
        vy: projectRef.current.viewport.y,
      };
      safeSetPointerCapture(e.currentTarget, e.pointerId);
      return;
    }

    if (tool === 'laser') {
      isLaserDownRef.current = true;
      const rect = e.currentTarget.getBoundingClientRect();
      laserPointsRef.current.push({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        t: performance.now(),
      });
      startLaserLoopRef.current();
      safeSetPointerCapture(e.currentTarget, e.pointerId);
      return;
    }

    const pt = clientToBoard(e.clientX, e.clientY);

    if (tool === 'select') {
      const hitS = hitTestStroke(pt.x, pt.y);
      if (hitS) {
        setSelectedStrokeId(hitS.id);
        setSelectedIds([]);
      } else {
        setSelectedStrokeId(null);
        setSelectedIds([]);
        setEditingTextId(null);
        // Dragging empty board in Select mode also pans the board smoothly
        isPanningRef.current = true;
        panStartRef.current = {
          clientX: e.clientX,
          clientY: e.clientY,
          vx: projectRef.current.viewport.x,
          vy: projectRef.current.viewport.y,
        };
        safeSetPointerCapture(e.currentTarget, e.pointerId);
      }
      return;
    }

    if (tool === 'eraserObject') {
      const hitS = hitTestStroke(pt.x, pt.y, 18);
      if (hitS) {
        commitPages((pages, idx) => ({
          pages: pages.map((pg, i) =>
            i === idx
              ? { ...pg, strokes: pg.strokes.filter((s) => s.id !== hitS.id) }
              : pg
          ),
        }));
      }
      return;
    }

    if (tool === 'eraser') {
      // Snapshot before erasing
      setUndoStack((prev) => [
        ...prev.slice(-39),
        {
          pages: clonePagesShallow(projectRef.current.pages),
          activePageIndex: projectRef.current.activePageIndex,
        },
      ]);
      setRedoStack([]);
      eraseAtPoint(pt.x, pt.y);
      activeStrokeRef.current = {
        id: 'erasing',
        tool: 'pen',
        color: '#000',
        width: 1,
        opacity: 0,
        points: [],
      };
      safeSetPointerCapture(e.currentTarget, e.pointerId);
      return;
    }

    if (
      tool === 'pen' ||
      tool === 'finePen' ||
      tool === 'thickPen' ||
      tool === 'highlighter'
    ) {
      const cv = inkCanvasRef.current;
      const wrap = viewportRef.current;
      if (cv && wrap) {
        const dpr = isRecordingRef.current
          ? Math.min(window.devicePixelRatio || 1, 1.25)
          : Math.min(window.devicePixelRatio || 1, 2);
        const ctx = cv.getContext('2d');
        if (ctx) {
          cachedDrawEnvRef.current = {
            ctx,
            rect: wrap.getBoundingClientRect(),
            dpr,
          };
        }
      }
      const width =
        tool === 'finePen'
          ? 2
          : tool === 'thickPen'
          ? 10
          : tool === 'highlighter'
          ? Math.max(18, penWidth * 3.5)
          : penWidth;
      const p = e.pointerType === 'pen' && e.pressure > 0 ? e.pressure : 0.7;

      activeStrokeRef.current = {
        id: makeId('st'),
        tool: tool === 'highlighter' ? 'highlighter' : 'pen',
        color,
        width,
        opacity: tool === 'highlighter' ? highlighterOpacity : 1,
        points: [{ x: pt.x, y: pt.y, p }],
      };
      if (activeStrokeRef.current.opacity >= 0.99) {
        drawIncrementalStrokeSegment(activeStrokeRef.current);
      } else {
        redrawInkCanvas();
      }
      safeSetPointerCapture(e.currentTarget, e.pointerId);
    }
  };

  const scheduleViewportUpdate = (nextVp: { x: number; y: number; zoom: number }) => {
    pendingViewportRef.current = nextVp;
    if (panRafRef.current) return;
    panRafRef.current = requestAnimationFrame(() => {
      panRafRef.current = 0;
      const vp = pendingViewportRef.current;
      if (!vp) return;
      onUpdateProject({
        ...projectRef.current,
        viewport: vp,
      });
    });
  };

  const handleBoardPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (activePointersRef.current.has(e.pointerId)) {
      activePointersRef.current.set(e.pointerId, {
        clientX: e.clientX,
        clientY: e.clientY,
      });
    }

    if (activePointersRef.current.size >= 2 && pinchStartRef.current) {
      const pts = Array.from(activePointersRef.current.values());
      const midX = (pts[0].clientX + pts[1].clientX) / 2;
      const midY = (pts[0].clientY + pts[1].clientY) / 2;
      const dist = Math.max(
        10,
        Math.hypot(pts[1].clientX - pts[0].clientX, pts[1].clientY - pts[0].clientY)
      );
      const ps = pinchStartRef.current;
      const wrap = viewportRef.current;
      const rect = wrap?.getBoundingClientRect();
      const originX = rect ? ps.midX - rect.left : ps.midX;
      const originY = rect ? ps.midY - rect.top : ps.midY;
      const nextZoom = Math.max(0.25, Math.min(4, ps.zoom * (dist / ps.dist)));
      const zoomRatio = nextZoom / ps.zoom;
      const nx =
        originX - (originX - ps.vx) * zoomRatio + (midX - ps.midX);
      const ny =
        originY - (originY - ps.vy) * zoomRatio + (midY - ps.midY);
      scheduleViewportUpdate({ x: nx, y: ny, zoom: nextZoom });
      return;
    }

    if (isPanningRef.current) {
      const dx = e.clientX - panStartRef.current.clientX;
      const dy = e.clientY - panStartRef.current.clientY;
      scheduleViewportUpdate({
        ...projectRef.current.viewport,
        x: panStartRef.current.vx + dx,
        y: panStartRef.current.vy + dy,
      });
      return;
    }

    if (tool === 'laser' && isLaserDownRef.current) {
      const rect = e.currentTarget.getBoundingClientRect();
      laserPointsRef.current.push({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        t: performance.now(),
      });
      startLaserLoopRef.current();
      return;
    }

    if (!activeStrokeRef.current) return;

    if (tool === 'eraser') {
      const pt = clientToBoard(e.clientX, e.clientY);
      eraseAtPoint(pt.x, pt.y);
      return;
    }

    const nativeEv = e.nativeEvent as PointerEvent & {
      getCoalescedEvents?: () => PointerEvent[];
    };
    const coalesced = nativeEv.getCoalescedEvents?.();
    const samples = coalesced && coalesced.length > 0 ? coalesced : [nativeEv];
    const cachedRect = cachedDrawEnvRef.current?.rect ?? viewportRef.current?.getBoundingClientRect();
    if (!cachedRect) return;
    const { x: vx, y: vy, zoom } = projectRef.current.viewport;
    const pts = activeStrokeRef.current.points;
    const isSolid = activeStrokeRef.current.opacity >= 0.99;
    let added = false;

    for (const evSample of samples) {
      const bx = (evSample.clientX - cachedRect.left - vx) / zoom;
      const by = (evSample.clientY - cachedRect.top - vy) / zoom;
      const last = pts[pts.length - 1];
      if (last && Math.hypot(bx - last.x, by - last.y) < 1.5) continue;
      const p = evSample.pointerType === 'pen' && evSample.pressure > 0 ? evSample.pressure : 0.7;
      pts.push({ x: bx, y: by, p });
      added = true;
      if (isSolid) {
        drawIncrementalStrokeSegment(activeStrokeRef.current);
      }
    }

    if (added && !isSolid && !inkRafRef.current) {
      inkRafRef.current = requestAnimationFrame(() => {
        inkRafRef.current = 0;
        redrawInkCanvas();
      });
    }
  };

  const handleBoardPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    activePointersRef.current.delete(e.pointerId);
    if (activePointersRef.current.size < 2) {
      pinchStartRef.current = null;
    }
    cachedDrawEnvRef.current = null;
    try {
      if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
    } catch {
      // ignore
    }

    if (isPanningRef.current) {
      isPanningRef.current = false;
      return;
    }
    if (tool === 'laser') {
      isLaserDownRef.current = false;
      return;
    }
    const finished = activeStrokeRef.current;
    activeStrokeRef.current = null;
    if (!finished || finished.id === 'erasing') return;
    if (finished.points.length === 0) return;

    if (finished.opacity >= 0.99) {
      skipNextRedrawStrokeIdRef.current = finished.id;
    }
    commitPages((pages, idx) => ({
      pages: pages.map((pg, i) =>
        i === idx ? { ...pg, strokes: [...pg.strokes, finished] } : pg
      ),
    }));
  };

  // Wheel Zoom centered at pointer + natural horizontal/vertical scroll
  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (e.ctrlKey || Math.abs(e.deltaY) > 0 || Math.abs(e.deltaX) > 0) {
      const wrap = viewportRef.current;
      if (!wrap) return;
      const rect = wrap.getBoundingClientRect();
      const px = e.clientX - rect.left;
      const py = e.clientY - rect.top;

      if (e.ctrlKey) {
        e.preventDefault();
        const factor = e.deltaY < 0 ? 1.1 : 0.9;
        const oldZoom = project.viewport.zoom;
        const nextZoom = Math.max(0.25, Math.min(4, oldZoom * factor));
        const nx = px - ((px - project.viewport.x) / oldZoom) * nextZoom;
        const ny = py - ((py - project.viewport.y) / oldZoom) * nextZoom;
        onUpdateProject({
          ...project,
          viewport: { x: nx, y: ny, zoom: nextZoom },
        });
      } else {
        onUpdateProject({
          ...project,
          viewport: {
            ...project.viewport,
            x: project.viewport.x - e.deltaX,
            y: project.viewport.y - e.deltaY,
          },
        });
      }
    }
  };

  // Zoom Helpers
  const setZoomLevel = (nextZoom: number) => {
    const clamped = Math.max(0.25, Math.min(4, Number(nextZoom.toFixed(2))));
    const wrap = viewportRef.current;
    if (!wrap) return;
    const cx = wrap.clientWidth / 2;
    const cy = wrap.clientHeight / 2;
    const oldZ = project.viewport.zoom;
    onUpdateProject({
      ...project,
      viewport: {
        x: cx - ((cx - project.viewport.x) / oldZ) * clamped,
        y: cy - ((cy - project.viewport.y) / oldZ) * clamped,
        zoom: clamped,
      },
    });
  };

  const fitSlideToViewport = useCallback(
    (presentOverride?: boolean) => {
      const wrap = viewportRef.current;
      if (!wrap) return;
      const w = wrap.clientWidth;
      const h = wrap.clientHeight;
      if (w < 60 || h < 60) return;
      const isPres = presentOverride ?? presentationMode;
      const pad = isPres ? 16 : 36;
      const zoom = Math.max(
        0.25,
        Math.min(1.5, Math.min((w - pad) / SLIDE_W, (h - pad) / SLIDE_H))
      );
      const nx = (w - SLIDE_W * zoom) / 2;
      const ny = (h - SLIDE_H * zoom) / 2;
      onUpdateProject({
        ...projectRef.current,
        viewport: {
          x: Math.round(nx),
          y: Math.round(ny),
          zoom: Number(zoom.toFixed(3)),
        },
      });
    },
    [onUpdateProject, presentationMode]
  );

  // Auto-center the 16:9 PowerPoint slide cleanly on open, slide switch, sidebar toggle, or Presentation Mode change
  useEffect(() => {
    const id = requestAnimationFrame(() => {
      fitSlideToViewport();
    });
    return () => cancelAnimationFrame(id);
  }, [project.id, activePageIdx, presentationMode, pagesPanelOpen, fitSlideToViewport]);

  const resetViewport = () => {
    fitSlideToViewport();
  };

  const panToDownwardExtension = useCallback(() => {
    const wrap = viewportRef.current;
    if (!wrap) return;
    const zoom = projectRef.current.viewport.zoom;
    const h = wrap.clientHeight;
    const targetBoardY = SLIDE_H - 120;
    const nextY = Math.round(h * 0.12 - targetBoardY * zoom);
    onUpdateProject({
      ...projectRef.current,
      viewport: {
        ...projectRef.current.viewport,
        x: Math.round((wrap.clientWidth - SLIDE_W * zoom) / 2),
        y: nextY,
      },
    });
  }, [onUpdateProject]);

  const extendBoardDownward = useCallback(
    (delta = 450) => {
      const nextExtra = Math.min(3600, currentPageExtraH + delta);
      updateCurrentPage({ extraHeight: nextExtra });
      requestAnimationFrame(() => panToDownwardExtension());
      onToast('تم تمديد السبورة للأسفل لكتابة خطوات وحلول إضافية', 'info');
    },
    [currentPageExtraH, onToast, panToDownwardExtension, updateCurrentPage]
  );

  const fitAllContent = () => {
    const wrap = viewportRef.current;
    if (!wrap) return;
    let minX = Infinity,
      minY = Infinity,
      maxX = -Infinity,
      maxY = -Infinity;
    for (const el of page.elements) {
      minX = Math.min(minX, el.x);
      minY = Math.min(minY, el.y);
      maxX = Math.max(maxX, el.x + el.width);
      maxY = Math.max(maxY, el.y + el.height);
    }
    for (const s of page.strokes) {
      for (const p of s.points) {
        minX = Math.min(minX, p.x);
        minY = Math.min(minY, p.y);
        maxX = Math.max(maxX, p.x);
        maxY = Math.max(maxY, p.y);
      }
    }
    if (!Number.isFinite(minX)) {
      resetViewport();
      return;
    }
    const contentW = Math.max(200, maxX - minX + 120);
    const contentH = Math.max(200, maxY - minY + 120);
    const nextZ = Math.max(
      0.3,
      Math.min(1.5, Math.min(wrap.clientWidth / contentW, wrap.clientHeight / contentH))
    );
    const cx = (minX + maxX) / 2;
    const cy = (minY + maxY) / 2;
    onUpdateProject({
      ...project,
      viewport: {
        x: wrap.clientWidth / 2 - cx * nextZ,
        y: wrap.clientHeight / 2 - cy * nextZ,
        zoom: nextZ,
      },
    });
  };

  // Element Mutations
  const addTextElement = (initialHtml = 'اكتب النص هنا (عربي / English / Türkçe)...') => {
    const center = clientToBoard(
      (viewportRef.current?.clientWidth || 1000) / 2,
      (viewportRef.current?.clientHeight || 600) / 2
    );
    const isDarkBg = page.background === 'dark';
    const el: TextBoardElement = {
      id: makeId('txt'),
      type: 'text',
      x: Math.round(center.x - 180),
      y: Math.round(center.y - 45),
      width: 420,
      height: 85,
      rotation: 0,
      html: initialHtml,
      fontSize: 30,
      fontFamily: 'sans',
      color: isDarkBg && color === '#0f172a' ? '#f8fafc' : color,
      bgColor: 'transparent',
      borderColor: 'transparent',
      align: 'right',
      dir: 'rtl',
      step: 0,
    };
    commitPages((pages, idx) => ({
      pages: pages.map((pg, i) =>
        i === idx ? { ...pg, elements: [...pg.elements, el] } : pg
      ),
    }));
    setSelectedIds([el.id]);
    setTool('select');
    setEditingTextId(el.id);
  };

  const insertIntoTextBox = (content: string, isHtml = false) => {
    const focused = focusedTextElRef.current;
    if (focused && document.contains(focused.dom) && editingTextId === focused.id) {
      focused.dom.focus();
      try {
        document.execCommand(isHtml ? 'insertHTML' : 'insertText', false, content);
      } catch {
        if (isHtml) focused.dom.innerHTML += content;
        else focused.dom.textContent = (focused.dom.textContent || '') + content;
      }
      return;
    }
    if (singleSelectedEl && singleSelectedEl.type === 'text') {
      const nextHtml = `${singleSelectedEl.html}${isHtml ? content : ` ${content}`}`;
      updateElement(singleSelectedEl.id, { html: nextHtml });
      setEditingTextId(singleSelectedEl.id);
      return;
    }
    addTextElement(content);
  };

  const addGeometryElement = (kind: GeometryKind) => {
    const center = clientToBoard(
      (viewportRef.current?.clientWidth || 1000) / 2,
      (viewportRef.current?.clientHeight || 600) / 2
    );
    const isLinear =
      kind === 'line' ||
      kind === 'segment' ||
      kind === 'ray' ||
      kind === 'arrow' ||
      kind === 'doubleArrow';
    const el: GeometryBoardElement = {
      id: makeId('geo'),
      type: 'geometry',
      kind,
      x: Math.round(center.x - 140),
      y: Math.round(center.y - (isLinear ? 35 : 110)),
      width: isLinear ? 300 : 260,
      height: isLinear ? 70 : 220,
      rotation: 0,
      strokeColor:
        color === '#ffffff' && page.background !== 'dark' ? '#0284c7' : color,
      fillColor: isLinear ? 'transparent' : '#0ea5e9',
      fillOpacity: 0.1,
      strokeWidth: 3.5,
      ...(kind === 'triangle' || kind === 'rightTriangle'
        ? {
            vertices:
              kind === 'rightTriangle'
                ? [
                    { x: 0.12, y: 0.12 },
                    { x: 0.12, y: 0.88 },
                    { x: 0.88, y: 0.88 },
                  ]
                : [
                    { x: 0.5, y: 0.1 },
                    { x: 0.9, y: 0.88 },
                    { x: 0.1, y: 0.88 },
                  ],
            vertexLabels: ['أ', 'ب', 'جـ'],
            showAngles: true,
            showSides: false,
          }
        : {}),
      ...(kind === 'circle'
        ? {
            circleFeatures: {
              center: true,
              radius: true,
              diameter: false,
              chord: false,
              tangent: false,
            },
          }
        : {}),
      step: 0,
    };
    commitPages((pages, idx) => ({
      pages: pages.map((pg, i) =>
        i === idx ? { ...pg, elements: [...pg.elements, el] } : pg
      ),
    }));
    setSelectedIds([el.id]);
    setTool('select');
    setShapesMenuOpen(false);
  };

  const insertImageData = (
    src: string,
    width = 460,
    height = 340,
    name = 'صورة',
    offsetIdx = 0
  ) => {
    const center = clientToBoard(
      (viewportRef.current?.clientWidth || 1000) / 2,
      (viewportRef.current?.clientHeight || 600) / 2
    );
    const el: ImageBoardElement = {
      id: makeId('img'),
      type: 'image',
      src,
      x: Math.round(center.x - width / 2 + offsetIdx * 40),
      y: Math.round(center.y - height / 2 + offsetIdx * 40),
      width,
      height,
      rotation: 0,
      opacity: 1,
      borderRadius: 8,
      sourceName: name,
      step: 0,
    };
    commitPages((pages, idx) => ({
      pages: pages.map((pg, i) =>
        i === idx ? { ...pg, elements: [...pg.elements, el] } : pg
      ),
    }));
    setSelectedIds([el.id]);
    setTool('select');
  };

  const handleImageFileUpload = (file: File) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result !== 'string') return;
      const dataUrl = reader.result;
      insertImageData(dataUrl, 480, 340, file.name);
      onAddMedia({
        id: makeId('med'),
        name: file.name,
        kind: 'image',
        dataUrl,
        mimeType: file.type,
        createdAt: Date.now(),
      });
    };
    reader.readAsDataURL(file);
  };

  const updateElement = (id: string, patch: Partial<BoardElement>, recordHistory = true) => {
    commitPages(
      (pages, idx) => ({
        pages: pages.map((pg, i) =>
          i === idx
            ? {
                ...pg,
                elements: pg.elements.map((el) =>
                  el.id === id ? ({ ...el, ...patch } as BoardElement) : el
                ),
              }
            : pg
        ),
      }),
      recordHistory
    );
  };

  const deleteSelected = useCallback(() => {
    if (selectedStrokeId) {
      commitPages((pages, idx) => ({
        pages: pages.map((pg, i) =>
          i === idx
            ? {
                ...pg,
                strokes: pg.strokes.filter((s) => s.id !== selectedStrokeId),
              }
            : pg
        ),
      }));
      setSelectedStrokeId(null);
      return;
    }
    if (selectedIds.length === 0) return;
    commitPages((pages, idx) => ({
      pages: pages.map((pg, i) =>
        i === idx
          ? {
              ...pg,
              elements: pg.elements.filter((el) => !selectedIds.includes(el.id)),
            }
          : pg
      ),
    }));
    setSelectedIds([]);
  }, [commitPages, selectedIds, selectedStrokeId]);

  const copySelected = useCallback(() => {
    if (selectedIds.length === 0) return;
    const items = page.elements.filter((el) => selectedIds.includes(el.id));
    if (items.length > 0) {
      setClipboardElements(structuredClone(items));
      onToast('تم نسخ العناصر المحددة', 'info');
    }
  }, [onToast, page.elements, selectedIds]);

  const pasteClipboard = useCallback(() => {
    if (clipboardElements.length === 0) return;
    const clones = clipboardElements.map((el) => ({
      ...structuredClone(el),
      id: makeId(el.type),
      x: el.x + 32,
      y: el.y + 32,
    }));
    commitPages((pages, idx) => ({
      pages: pages.map((pg, i) =>
        i === idx ? { ...pg, elements: [...pg.elements, ...clones] } : pg
      ),
    }));
    setSelectedIds(clones.map((c) => c.id));
  }, [clipboardElements, commitPages]);

  // Drag / Resize / Rotate Board Elements
  const startTransformElement = (
    e: React.PointerEvent,
    el: BoardElement,
    action: 'move' | 'resize' | 'rotate'
  ) => {
    if (el.locked) return;
    if (el.type === 'text' && editingTextId === el.id && action === 'move') return;
    e.stopPropagation();
    e.preventDefault();

    const multi = e.shiftKey
      ? selectedIds.includes(el.id)
        ? selectedIds
        : [...selectedIds, el.id]
      : selectedIds.includes(el.id)
      ? selectedIds
      : [el.id];
    setSelectedIds(multi);
    setSelectedStrokeId(null);

    const sx = e.clientX;
    const sy = e.clientY;
    const zoom = project.viewport.zoom;
    const origPositions = page.elements
      .filter((item) => multi.includes(item.id))
      .map((item) => ({
        id: item.id,
        x: item.x,
        y: item.y,
        w: item.width,
        h: item.height,
        rot: item.rotation,
      }));

    // Save pre-drag snapshot once
    setUndoStack((prev) => [
      ...prev.slice(-39),
      {
        pages: structuredClone(projectRef.current.pages),
        activePageIndex: projectRef.current.activePageIndex,
      },
    ]);
    setRedoStack([]);

    const onMove = (ev: PointerEvent) => {
      const dx = (ev.clientX - sx) / zoom;
      const dy = (ev.clientY - sy) / zoom;
      commitPages(
        (pages, idx) => ({
          pages: pages.map((pg, i) =>
            i === idx
              ? {
                  ...pg,
                  elements: pg.elements.map((item) => {
                    const orig = origPositions.find((o) => o.id === item.id);
                    if (!orig) return item;
                    if (action === 'move') {
                      return {
                        ...item,
                        x: Math.round(orig.x + dx),
                        y: Math.round(orig.y + dy),
                      };
                    }
                    if (action === 'resize') {
                      return {
                        ...item,
                        width: Math.max(60, Math.round(orig.w + dx)),
                        height: Math.max(40, Math.round(orig.h + dy)),
                      };
                    }
                    return {
                      ...item,
                      rotation: Math.round(orig.rot + dx * 0.5),
                    };
                  }),
                }
              : pg
          ),
        }),
        false
      );
    };
    const onUp = () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
    };
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
  };

  // Drag individual triangle vertex
  const startDragTriangleVertex = (
    el: GeometryBoardElement,
    vIndex: 0 | 1 | 2,
    e: React.PointerEvent
  ) => {
    e.stopPropagation();
    e.preventDefault();
    const sx = e.clientX;
    const sy = e.clientY;
    const zoom = project.viewport.zoom;
    const baseVerts =
      el.vertices ?? [
        { x: 0.5, y: 0.1 },
        { x: 0.9, y: 0.88 },
        { x: 0.1, y: 0.88 },
      ];
    const orig = baseVerts[vIndex];

    const onMove = (ev: PointerEvent) => {
      const dx = (ev.clientX - sx) / zoom / el.width;
      const dy = (ev.clientY - sy) / zoom / el.height;
      const nextVerts = [...baseVerts] as [
        { x: number; y: number },
        { x: number; y: number },
        { x: number; y: number }
      ];
      nextVerts[vIndex] = {
        x: Math.max(0.02, Math.min(0.98, orig.x + dx)),
        y: Math.max(0.02, Math.min(0.98, orig.y + dy)),
      };
      updateElement(el.id, { vertices: nextVerts }, false);
    };
    const onUp = () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
    };
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
  };

  // Keyboard shortcuts + Desktop PowerPoint Slide/Step Navigation
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isTyping =
        target?.isContentEditable ||
        target?.tagName === 'INPUT' ||
        target?.tagName === 'TEXTAREA' ||
        target?.tagName === 'SELECT';
      if (e.code === 'Space' && !isTyping) {
        spaceDownRef.current = true;
      }
      if (e.key === 'Escape' && presentationMode) {
        setPresentationMode(false);
        setHideControlsInPresent(false);
        return;
      }
      if (isTyping) return;

      if (presentationMode) {
        if (e.key === 'ArrowLeft' || e.key === 'PageDown' || e.key === 'ArrowDown') {
          e.preventDefault();
          if (stepRevealActive && pageMaxStep > 0 && currentRevealStep < pageMaxStep) {
            setCurrentPageRevealStep(currentRevealStep + 1);
          } else if (activePageIdx < projectRef.current.pages.length - 1) {
            onUpdateProject({
              ...projectRef.current,
              activePageIndex: activePageIdx + 1,
            });
          }
          return;
        }
        if (e.key === 'ArrowRight' || e.key === 'PageUp' || e.key === 'ArrowUp') {
          e.preventDefault();
          if (stepRevealActive && pageMaxStep > 0 && currentRevealStep > 0) {
            setCurrentPageRevealStep(currentRevealStep - 1);
          } else if (activePageIdx > 0) {
            onUpdateProject({
              ...projectRef.current,
              activePageIndex: activePageIdx - 1,
            });
          }
          return;
        }
      }

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') {
        e.preventDefault();
        if (e.shiftKey) handleRedo();
        else handleUndo();
      } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'c') {
        e.preventDefault();
        copySelected();
      } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'v') {
        e.preventDefault();
        pasteClipboard();
      } else if (e.key === 'Delete' || e.key === 'Backspace') {
        e.preventDefault();
        deleteSelected();
      }
    };
    const onKeyUp = (e: KeyboardEvent) => {
      if (e.code === 'Space') spaceDownRef.current = false;
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
  }, [
    activePageIdx,
    copySelected,
    currentRevealStep,
    deleteSelected,
    handleRedo,
    handleUndo,
    onUpdateProject,
    pageMaxStep,
    pasteClipboard,
    presentationMode,
    setCurrentPageRevealStep,
    stepRevealActive,
  ]);

  // Camera Control
  const toggleCamera = async (facingOverride?: 'user' | 'environment') => {
    const targetFacing = facingOverride ?? cameraConfig.facing;
    if (cameraStream && !facingOverride) {
      cameraStream.getTracks().forEach((t) => t.stop());
      setCameraStream(null);
      setCameraConfig((c) => ({ ...c, active: false }));
      return;
    }
    try {
      if (cameraStream) {
        cameraStream.getTracks().forEach((t) => t.stop());
      }
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: targetFacing },
      });
      setCameraStream(stream);
      setCameraConfig((c) => ({ ...c, active: true, facing: targetFacing }));
      onToast('تم تشغيل كاميرا المعلم', 'success');
    } catch {
      onToast('تعذر الوصول للكاميرا. تأكد من منح الإذن في المتصفح.', 'error');
    }
  };

  useEffect(() => {
    if (camVideoRef.current) {
      camVideoRef.current.srcObject = cameraStream;
    }
  }, [cameraStream, cameraConfig.active]);

  // Cleanup camera & recording on unmount
  useEffect(() => {
    return () => {
      recCountdownCancelRef.current = true;
      cameraStream?.getTracks().forEach((t) => t.stop());
      recTracksRef.current.forEach((t) => t.stop());
      if (recRafRef.current) cancelAnimationFrame(recRafRef.current);
      if (recTimerRef.current) clearInterval(recTimerRef.current);
      wakeLockRef.current?.release?.().catch(() => {});
    };
  }, []);

  // Warn before accidentally closing tab while recording
  useEffect(() => {
    if (!isRecording) return;
    const onBeforeUnload = (e: BeforeUnloadEvent) => {
      e.preventDefault();
      e.returnValue = '';
    };
    window.addEventListener('beforeunload', onBeforeUnload);
    return () => window.removeEventListener('beforeunload', onBeforeUnload);
  }, [isRecording]);

  const playCountdownBeep = (isFinal = false) => {
    try {
      const AC =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!AC) return;
      const ctx = new AC();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = isFinal ? 880 : 587;
      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.16);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.17);
      setTimeout(() => ctx.close().catch(() => {}), 260);
    } catch {
      // ignore audio restrictions
    }
  };

  const cancelRecordingCountdown = () => {
    recCountdownCancelRef.current = true;
    setRecCountdown(null);
  };

  const clearCurrentInkOnly = useCallback(() => {
    if (!page || page.strokes.length === 0) return;
    commitPages((pages, idx) => ({
      pages: pages.map((pg, i) => (i === idx ? { ...pg, strokes: [] } : pg)),
    }));
    onToast('تم مسح خطوط القلم مع الحفاظ على محتوى الشريحة', 'info');
  }, [commitPages, onToast, page]);

  // Free drag-and-drop for Teacher Camera PIP (clamped to board viewport, synced with recorded video)
  const startDragCameraPip = (e: React.PointerEvent<HTMLDivElement>) => {
    e.stopPropagation();
    e.preventDefault();
    const wrap = viewportRef.current;
    const pip = camPipRef.current;
    if (!wrap || !pip) return;
    const wrapRect = wrap.getBoundingClientRect();
    const pipRect = pip.getBoundingClientRect();
    const offsetX = e.clientX - pipRect.left;
    const offsetY = e.clientY - pipRect.top;

    const onMove = (ev: PointerEvent) => {
      const maxLeft = Math.max(8, wrapRect.width - pipRect.width - 8);
      const maxTop = Math.max(8, wrapRect.height - pipRect.height - 8);
      const nextLeft = Math.max(8, Math.min(maxLeft, ev.clientX - wrapRect.left - offsetX));
      const nextTop = Math.max(8, Math.min(maxTop, ev.clientY - wrapRect.top - offsetY));
      setCameraConfig((prev) => ({
        ...prev,
        xPct: nextLeft / Math.max(1, wrapRect.width),
        yPct: nextTop / Math.max(1, wrapRect.height),
      }));
    };
    const onUp = () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
    };
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onUp);
  };

  // Free drag-and-drop for Floating Presentation & Recording Dock
  const startDragDock = (e: React.PointerEvent) => {
    e.stopPropagation();
    e.preventDefault();
    const dockEl = dockRef.current;
    if (!dockEl) return;
    const rect = dockEl.getBoundingClientRect();
    const offsetX = e.clientX - rect.left;
    const offsetY = e.clientY - rect.top;

    const onMove = (ev: PointerEvent) => {
      const maxLeft = Math.max(8, window.innerWidth - rect.width - 8);
      const maxTop = Math.max(8, window.innerHeight - Math.min(rect.height, 140) - 8);
      const nx = Math.max(8, Math.min(maxLeft, ev.clientX - offsetX));
      const ny = Math.max(8, Math.min(maxTop, ev.clientY - offsetY));
      setDockPos({ x: nx, y: ny });
    };
    const onUp = () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
    };
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onUp);
  };

  // Recording Studio (Board Canvas+Cam+Mic OR Full DisplayMedia) with configurable countdown & cached compositor
  const startRecording = async () => {
    if (isRecording || recCountdown !== null) return;
    const preTracks: MediaStreamTrack[] = [];
    try {
      const width = recQuality === '1080p' ? 1920 : 1280;
      const height = recQuality === '1080p' ? 1080 : 720;

      // 1. Acquire permissions BEFORE countdown so OS prompts never cut into 3-2-1
      let displayStream: MediaStream | null = null;
      if (recordSource === 'screen' && navigator.mediaDevices?.getDisplayMedia) {
        displayStream = await navigator.mediaDevices.getDisplayMedia({
          video: { width, height },
          audio: true,
        });
        displayStream.getTracks().forEach((t) => preTracks.push(t));
      }

      let micAudioTrack: MediaStreamTrack | null = null;
      try {
        const mic = await navigator.mediaDevices.getUserMedia({
          audio: {
            echoCancellation: true,
            noiseSuppression: true,
            autoGainControl: true,
          },
        });
        micAudioTrack = mic.getAudioTracks()[0] ?? null;
        if (micAudioTrack) {
          micAudioTrack.enabled = !micMuted;
          preTracks.push(micAudioTrack);
        }
      } catch {
        onToast('تنبيه: لم يتم تفعيل الميكروفون، سيتم تسجيل الصورة فقط.', 'info');
      }

      // 2. Prepare clean board mode before countdown starts
      if (cleanRecordMode) {
        setSelectedIds([]);
        setSelectedStrokeId(null);
        setEditingTextId(null);
        setPresentationMode(true);
        setRecPanelOpen(false);
        setHideControlsInPresent(false);
      }

      // 3. Optional Countdown (0 = immediate start, 3 or 5 seconds if enabled)
      recCountdownCancelRef.current = false;
      if (recCountdownSec > 0) {
        for (let n = recCountdownSec; n >= 1; n--) {
          if (recCountdownCancelRef.current) {
            preTracks.forEach((t) => t.stop());
            return;
          }
          setRecCountdown(n);
          playCountdownBeep(false);
          await new Promise<void>((resolve) => window.setTimeout(resolve, 820));
        }
        setRecCountdown(null);
        if (recCountdownCancelRef.current) {
          preTracks.forEach((t) => t.stop());
          return;
        }
        playCountdownBeep(true);
      }

      let videoStream: MediaStream;
      if (displayStream) {
        videoStream = displayStream;
      } else {
        // Composite 16:9 canvas stream with offscreen static-layer cache for zero-lag tablet writing
        const compCanvas = document.createElement('canvas');
        compCanvas.width = width;
        compCanvas.height = height;
        const cctx = compCanvas.getContext('2d');

        const staticCanvas = document.createElement('canvas');
        staticCanvas.width = width;
        staticCanvas.height = height;
        const sctx = staticCanvas.getContext('2d');

        // Pre-warm image cache for slides
        projectRef.current.pages.forEach((pItem) => {
          pItem.elements.forEach((el) => {
            if (el.type === 'image' && !imgCacheRef.current.has(el.src)) {
              const img = new Image();
              img.crossOrigin = 'anonymous';
              img.src = el.src;
              imgCacheRef.current.set(el.src, img);
            }
          });
        });

        let lastStaticKey = '';
        let lastElementsRef: BoardElement[] | null = null;
        let lastDrawTime = 0;
        let lastOverlayKey = '';
        inkDirtyRef.current = true;

        const drawFrame = (now = performance.now()) => {
          recRafRef.current = requestAnimationFrame(drawFrame);
          if (!cctx || !sctx) return;
          if (isPausedRef.current) return;
          if (now - lastDrawTime < 55) return; // ~18fps keeps stylus ultra-responsive on tablets
          lastDrawTime = now;

          const wrap = viewportRef.current;
          const inkCv = inkCanvasRef.current;
          const laserCv = laserCanvasRef.current;
          const curProj = projectRef.current;
          const pg =
            curProj.pages[curProj.activePageIndex] ?? curProj.pages[0];

          const viewW = Math.max(320, wrap?.clientWidth || 1600);
          const viewH = Math.max(240, wrap?.clientHeight || 900);
          const fitScale = Math.min(width / viewW, height / viewH);
          const padX = (width - viewW * fitScale) / 2;
          const padY = (height - viewH * fitScale) / 2;

          const activeReveal = stepRevealActiveRef.current;
          const pageStep = revealStepByPageRef.current[pg.id] ?? 0;

          let readyImgs = 0;
          for (const el of pg.elements) {
            if (el.type === 'image') {
              const cached = imgCacheRef.current.get(el.src);
              if (cached?.complete && cached.naturalWidth > 0) readyImgs++;
            }
          }

          const pgExtraH = Math.max(360, pg.extraHeight ?? DEFAULT_EXTEND_H);
          const totalBoardH = SLIDE_H + pgExtraH;
          const staticKey = `${pg.id}|${pg.background}|${pg.customBgColor || ''}|${pgExtraH}|${curProj.viewport.x}|${curProj.viewport.y}|${curProj.viewport.zoom}|${activeReveal}|${pageStep}|${viewW}x${viewH}|${readyImgs}`;
          let staticChanged = false;
          if (staticKey !== lastStaticKey || pg.elements !== lastElementsRef) {
            lastStaticKey = staticKey;
            lastElementsRef = pg.elements;
            staticChanged = true;

            // Outer desktop stage backdrop matching PowerPoint presentation deck
            sctx.fillStyle = settings.theme === 'dark' ? '#060b16' : '#dce3ee';
            sctx.fillRect(0, 0, width, height);

            sctx.save();
            sctx.translate(padX, padY);
            sctx.scale(fitScale, fitScale);

            const maxStepOnPage = pg.elements.reduce(
              (m, el) => Math.max(m, el.step || 0),
              0
            );

            sctx.save();
            sctx.translate(curProj.viewport.x, curProj.viewport.y);
            sctx.scale(curProj.viewport.zoom, curProj.viewport.zoom);

            // Framed 16:9 Slide + seamless Downward Board Extension surface
            sctx.fillStyle =
              pg.customBgColor ||
              (pg.background === 'dark' ? '#0f172a' : '#ffffff');
            sctx.fillRect(0, 0, SLIDE_W, totalBoardH);
            drawGridOnCanvas(sctx, pg, SLIDE_W, totalBoardH);

            // Crisp 16:9 Slide Boundary + subtle dashed extension divider
            sctx.save();
            sctx.strokeStyle =
              pg.background === 'dark'
                ? 'rgba(245,158,11,0.35)'
                : 'rgba(15,23,42,0.16)';
            sctx.lineWidth = 2;
            sctx.strokeRect(0, 0, SLIDE_W, totalBoardH);
            sctx.setLineDash([12, 8]);
            sctx.strokeStyle = 'rgba(245,158,11,0.45)';
            sctx.beginPath();
            sctx.moveTo(0, SLIDE_H);
            sctx.lineTo(SLIDE_W, SLIDE_H);
            sctx.stroke();
            sctx.restore();

            for (const el of pg.elements) {
              if (el.hidden) continue;
              if (
                activeReveal &&
                maxStepOnPage > 0 &&
                (el.step || 0) > pageStep
              ) {
                continue;
              }
              if (el.type === 'image') {
                let cached = imgCacheRef.current.get(el.src);
                if (!cached) {
                  cached = new Image();
                  cached.crossOrigin = 'anonymous';
                  cached.src = el.src;
                  imgCacheRef.current.set(el.src, cached);
                }
                if (cached.complete && cached.naturalWidth > 0) {
                  sctx.save();
                  sctx.globalAlpha = el.opacity;
                  sctx.translate(el.x + el.width / 2, el.y + el.height / 2);
                  sctx.rotate(((el.rotation || 0) * Math.PI) / 180);
                  sctx.drawImage(
                    cached,
                    -el.width / 2,
                    -el.height / 2,
                    el.width,
                    el.height
                  );
                  sctx.restore();
                }
              } else if (el.type === 'text') {
                drawTextElementOnContext(sctx, el);
              } else if (el.type === 'equation') {
                drawEquationElementOnContext(sctx, el);
              } else if (el.type === 'geometry') {
                drawGeometryElementOnContext(sctx, el);
              }
            }
            sctx.restore();
            sctx.restore();
          }

          const hasLaser = laserPointsRef.current.length > 0;
          const camVid = camVideoRef.current;
          const camCfg = cameraConfigRef.current;
          const hasCam = Boolean(camCfg.active && camVid && camVid.readyState >= 2);
          const overlayKey = `${curtainActiveRef.current ? curtainPercentRef.current : -1}|${hasCam ? `${camCfg.xPct}-${camCfg.yPct}-${camCfg.size}-${camCfg.shape}` : 'nocam'}`;
          const overlayChanged = overlayKey !== lastOverlayKey;
          lastOverlayKey = overlayKey;

          // Skip GPU/CPU frame composite completely when the board is idle
          if (!staticChanged && !inkDirtyRef.current && !hasLaser && !hasCam && !overlayChanged) {
            return;
          }
          inkDirtyRef.current = false;

          // Fast blit of cached static slide layer
          cctx.drawImage(staticCanvas, 0, 0);

          // Composite live handwritten ink, laser & curtain
          cctx.save();
          cctx.translate(padX, padY);
          cctx.scale(fitScale, fitScale);

          if (inkCv && wrap && inkCv.width > 0 && inkCv.height > 0) {
            cctx.drawImage(inkCv, 0, 0, viewW, viewH);
          }
          if (
            laserCv &&
            hasLaser &&
            laserCv.width > 0 &&
            laserCv.height > 0
          ) {
            cctx.drawImage(laserCv, 0, 0, viewW, viewH);
          }

          if (curtainActiveRef.current) {
            const cy = (curtainPercentRef.current / 100) * viewH;
            cctx.save();
            cctx.fillStyle = 'rgba(15, 23, 42, 0.94)';
            cctx.fillRect(0, cy, viewW, viewH - cy);
            cctx.strokeStyle = '#f59e0b';
            cctx.lineWidth = 3;
            cctx.beginPath();
            cctx.moveTo(0, cy);
            cctx.lineTo(viewW, cy);
            cctx.stroke();
            cctx.restore();
          }
          cctx.restore();

          // Composite live camera PIP onto recording video if active (safe for Chrome 55+)
          if (hasCam && camVid) {
            const cw =
              camCfg.size === 'sm'
                ? width * 0.16
                : camCfg.size === 'lg'
                ? width * 0.28
                : width * 0.22;
            const ch = camCfg.shape === 'circle' ? cw : (cw * 9) / 16;
            const margin = 28;
            const cx =
              camCfg.xPct !== undefined
                ? Math.max(8, Math.min(width - cw - 8, camCfg.xPct * width))
                : camCfg.corner.includes('right')
                ? width - cw - margin
                : margin;
            const cy =
              camCfg.yPct !== undefined
                ? Math.max(8, Math.min(height - ch - 8, camCfg.yPct * height))
                : camCfg.corner.includes('bottom')
                ? height - ch - margin
                : margin;

            cctx.save();
            if (camCfg.shape === 'circle') {
              cctx.beginPath();
              cctx.arc(cx + cw / 2, cy + ch / 2, cw / 2, 0, Math.PI * 2);
            } else {
              roundRectPath(cctx, cx, cy, cw, ch, 14);
            }
            cctx.clip();
            if (camCfg.mirrored) {
              cctx.translate(cx + cw, cy);
              cctx.scale(-1, 1);
              cctx.drawImage(camVid, 0, 0, cw, ch);
            } else {
              cctx.drawImage(camVid, cx, cy, cw, ch);
            }
            cctx.restore();
          }
        };
        drawFrame(performance.now());
        videoStream = compCanvas.captureStream(18);
      }

      const tracks = [...videoStream.getTracks()];
      if (micAudioTrack) {
        micTrackRef.current = micAudioTrack;
        tracks.push(micAudioTrack);
      }

      // Prioritize VP8 / H264 before VP9 — VP9 software encoding severely lags Android tablets
      const preferredTypes = [
        'video/webm;codecs=vp8,opus',
        'video/webm;codecs=h264,opus',
        'video/webm',
        'video/mp4',
        'video/webm;codecs=vp9,opus',
      ];
      const mimeType =
        (typeof MediaRecorder !== 'undefined' &&
        typeof MediaRecorder.isTypeSupported === 'function'
          ? preferredTypes.find((t) => MediaRecorder.isTypeSupported(t))
          : undefined) || 'video/webm';
      let recorder: MediaRecorder;
      try {
        recorder = new MediaRecorder(new MediaStream(tracks), {
          mimeType,
          videoBitsPerSecond: recQuality === '1080p' ? 2_400_000 : 1_350_000,
        });
      } catch {
        recorder = new MediaRecorder(new MediaStream(tracks), { mimeType });
      }
      recChunksRef.current = [];
      recTracksRef.current = tracks;
      recElapsedRef.current = 0;
      setRecSeconds(0);

      // Keep tablet screen awake during recording when supported
      try {
        const wl = (
          navigator as unknown as {
            wakeLock?: { request: (type: string) => Promise<{ release: () => Promise<void> }> };
          }
        ).wakeLock;
        if (wl) {
          wakeLockRef.current = await wl.request('screen');
        }
      } catch {
        // ignore if unsupported
      }

      recorder.ondataavailable = (ev) => {
        if (ev.data && ev.data.size > 0) recChunksRef.current.push(ev.data);
      };
      recorder.onstop = () => {
        if (recRafRef.current) cancelAnimationFrame(recRafRef.current);
        if (recTimerRef.current) clearInterval(recTimerRef.current);
        wakeLockRef.current?.release?.().catch(() => {});
        wakeLockRef.current = null;
        const blob = new Blob(recChunksRef.current, { type: mimeType });
        recTracksRef.current.forEach((t) => t.stop());
        recTracksRef.current = [];
        micTrackRef.current = null;
        mediaRecorderRef.current = null;
        setIsRecording(false);
        setIsPaused(false);
        if (cleanRecordMode) {
          setPresentationMode(false);
          setHideControlsInPresent(false);
        }

        if (!blob || blob.size === 0) {
          onToast('لم يتم التقاط بيانات فيديو صالحة. جرّب تسجيل السبورة بجودة 720p.', 'error');
          return;
        }

        onSaveVideo({
          id: makeId('vid'),
          title: `${projectRef.current.title} - ${new Date().toLocaleTimeString('ar-EG')}`,
          mimeType,
          blob,
          durationSec: Math.max(1, recElapsedRef.current),
          width,
          height,
          createdAt: Date.now(),
        });
        onToast('تم تسجيل الدرس! اختر «تنزيل وحفظ» لحفظ الفيديو على جهازك.', 'success');
        setTimeout(() => onOpenVideosLibrary(), 180);
      };

      mediaRecorderRef.current = recorder;
      recorder.start(1000);
      setIsRecording(true);
      setIsPaused(false);
      recTimerRef.current = window.setInterval(() => {
        recElapsedRef.current += 1;
        setRecSeconds(recElapsedRef.current);
      }, 1000);
      onToast('بدأ تسجيل الدرس الآن', 'success');
    } catch {
      preTracks.forEach((t) => t.stop());
      setRecCountdown(null);
      onToast('تعذر بدء التسجيل. تحقق من صلاحيات الكاميرا أو الشاشة.', 'error');
    }
  };

  const togglePauseResume = () => {
    const rec = mediaRecorderRef.current;
    if (!rec) return;
    if (rec.state === 'recording') {
      rec.pause();
      setIsPaused(true);
      if (recTimerRef.current) clearInterval(recTimerRef.current);
    } else if (rec.state === 'paused') {
      rec.resume();
      setIsPaused(false);
      recTimerRef.current = window.setInterval(() => {
        recElapsedRef.current += 1;
        setRecSeconds(recElapsedRef.current);
      }, 1000);
    }
  };

  const stopRecording = () => {
    const rec = mediaRecorderRef.current;
    if (rec && rec.state !== 'inactive') {
      rec.stop();
    }
  };

  const toggleMicMute = () => {
    setMicMuted((m) => {
      const next = !m;
      if (micTrackRef.current) micTrackRef.current.enabled = !next;
      return next;
    });
  };

  // Selected Single Element
  const singleSelectedEl = useMemo(() => {
    if (selectedIds.length !== 1) return null;
    return page.elements.find((e) => e.id === selectedIds[0]) ?? null;
  }, [page.elements, selectedIds]);

  // Slide + Downward Extension Pattern Style (applied directly to the 1600px framed stage)
  const slideBgStyle: React.CSSProperties = useMemo(() => {
    const baseColor =
      page.customBgColor || (page.background === 'dark' ? '#0f172a' : '#ffffff');
    const isDark = page.background === 'dark';

    if (page.background === 'grid' || page.background === 'geometry') {
      const lineCol = isDark ? 'rgba(148,163,184,0.14)' : 'rgba(15,23,42,0.08)';
      return {
        backgroundColor: baseColor,
        backgroundImage: `linear-gradient(to right, ${lineCol} 1px, transparent 1px), linear-gradient(to bottom, ${lineCol} 1px, transparent 1px)`,
        backgroundSize: '40px 40px',
      };
    }
    if (page.background === 'lined') {
      const lineCol = isDark ? 'rgba(148,163,184,0.18)' : 'rgba(2,132,199,0.16)';
      return {
        backgroundColor: baseColor,
        backgroundImage: `linear-gradient(to bottom, ${lineCol} 1px, transparent 1px)`,
        backgroundSize: '100% 44px',
        backgroundPosition: '0px 16px',
      };
    }
    if (page.background === 'dots') {
      const dotCol = isDark ? 'rgba(148,163,184,0.3)' : 'rgba(15,23,42,0.2)';
      return {
        backgroundColor: baseColor,
        backgroundImage: `radial-gradient(${dotCol} 1.8px, transparent 1.8px)`,
        backgroundSize: '32px 32px',
      };
    }
    return { backgroundColor: baseColor };
  }, [page.background, page.customBgColor]);

  const toolBtn = (active: boolean) =>
    `flex items-center gap-1.5 px-2.5 py-2 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
      active
        ? 'bg-amber-500 text-slate-950 font-extrabold shadow-xs'
        : 'bg-slate-100 dark:bg-[#1b2742] hover:bg-slate-200 dark:hover:bg-[#243456] text-slate-700 dark:text-slate-200'
    }`;

  return (
    <div
      dir="rtl"
      className="h-screen w-screen flex flex-col bg-slate-100 dark:bg-[#090e1a] text-slate-900 dark:text-slate-100 overflow-hidden select-none"
    >
      {/* Top Studio Bar (Hidden in Presentation Mode) */}
      {!presentationMode && (
        <header className="px-3 py-2 bg-white dark:bg-[#111a2e] border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2 overflow-x-auto studio-scroll shrink-0 z-30">
          {/* Right/Start: Back Home & Lesson Title & Mode Switch */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onBackHome}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-xs font-bold whitespace-nowrap cursor-pointer"
              title="العودة للصفحة الرئيسية"
            >
              <ArrowRight className="w-4 h-4" />
              <span>الرئيسية</span>
            </button>

            <button
              type="button"
              onClick={() => setPagesPanelOpen((v) => !v)}
              className={toolBtn(pagesPanelOpen)}
              title="صفحات الدرس"
            >
              <PanelLeft className="w-4 h-4" />
              <span className="font-mono tabular-nums">
                {activePageIdx + 1}/{project.pages.length}
              </span>
            </button>

            <div className="hidden lg:flex flex-col px-2 max-w-[200px]">
              <span className="text-xs font-bold truncate">{project.title}</span>
              <span className="text-[10px] text-slate-500 dark:text-slate-400 truncate">
                {project.grade} · {project.subject}
              </span>
            </div>
          </div>

          {/* Center: Core Writing, Math, Geometry, PDF, Undo/Redo */}
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => setTool('select')}
              className={toolBtn(tool === 'select')}
              title="تحديد وتحريك العناصر (يمكن أيضاً تحديد المسارات)"
            >
              <MousePointer2 className="w-4 h-4" />
              <span>تحديد</span>
            </button>

            <button
              type="button"
              onClick={() => setTool('pan')}
              className={toolBtn(tool === 'pan')}
              title="تحريك مساحة العمل (أو اضغط مسافة)"
            >
              <Hand className="w-4 h-4" />
              <span>تحريك</span>
            </button>

            <span className="w-px h-6 bg-slate-300 dark:bg-slate-700 mx-0.5 shrink-0" />

            <button
              type="button"
              onClick={() => setTool('pen')}
              className={toolBtn(tool === 'pen')}
              title="قلم عادي"
            >
              <Pencil className="w-4 h-4" />
              <span>قلم</span>
            </button>

            <button
              type="button"
              onClick={() => setTool('finePen')}
              className={toolBtn(tool === 'finePen')}
              title="قلم رفيع"
            >
              <span>رفيع</span>
            </button>

            <button
              type="button"
              onClick={() => setTool('thickPen')}
              className={toolBtn(tool === 'thickPen')}
              title="قلم سميك"
            >
              <span>سميك</span>
            </button>

            <button
              type="button"
              onClick={() => setTool('highlighter')}
              className={toolBtn(tool === 'highlighter')}
              title="قلم تمييز"
            >
              <Highlighter className="w-4 h-4" />
              <span>تمييز</span>
            </button>

            <button
              type="button"
              onClick={() => setTool('laser')}
              className={toolBtn(tool === 'laser')}
              title="مؤشر ليزر مؤقت"
            >
              <Sparkles className="w-4 h-4" />
              <span>ليزر</span>
            </button>

            <button
              type="button"
              onClick={() => setTool('eraser')}
              className={toolBtn(tool === 'eraser')}
              title="ممحاة حرة"
            >
              <Eraser className="w-4 h-4" />
              <span>ممحاة</span>
            </button>

            <button
              type="button"
              onClick={() => setTool('eraserObject')}
              className={toolBtn(tool === 'eraserObject')}
              title="مسح مسار كامل بنقرة واحدة"
            >
              <span>مسح عنصر</span>
            </button>

            <span className="w-px h-6 bg-slate-300 dark:bg-slate-700 mx-0.5 shrink-0" />

            <button
              type="button"
              onClick={() => addTextElement()}
              className={toolBtn(false)}
              title="إضافة نص (عربي / إنجليزي / تركي)"
            >
              <Type className="w-4 h-4" />
              <span>نص</span>
            </button>

            <button
              type="button"
              onClick={() => setMathPaletteOpen((v) => !v)}
              onMouseDown={(e) => e.preventDefault()}
              className={toolBtn(mathPaletteOpen)}
              title="شريط الرموز والكسور السريع داخل النص"
            >
              <span className="font-mono font-bold text-amber-500">∑</span>
              <span>رموز</span>
            </button>

            <button
              type="button"
              onClick={() => setEquationModal({ open: true })}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer"
              title="إدراج معادلة KaTeX (كسور، جذور، أسس، أنظمة)"
            >
              <Sigma className="w-4 h-4" />
              <span>معادلة KaTeX</span>
            </button>

            {/* Geometry Shapes Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setShapesMenuOpen((v) => !v);
                  setBgMenuOpen(false);
                  setExportMenuOpen(false);
                }}
                className={toolBtn(shapesMenuOpen)}
                title="أشكال هندسية"
              >
                <Shapes className="w-4 h-4" />
                <span>هندسة</span>
              </button>
              {shapesMenuOpen && (
                <div className="fixed mt-2 w-52 max-h-80 overflow-y-auto studio-scroll rounded-2xl bg-white dark:bg-[#18243d] border border-slate-200 dark:border-slate-700 shadow-2xl p-1.5 z-50 space-y-0.5">
                  {GEOMETRY_CATALOG.map((g) => (
                    <button
                      key={g.kind}
                      type="button"
                      onClick={() => addGeometryElement(g.kind)}
                      className="w-full text-right px-3 py-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-700/70 text-xs font-semibold cursor-pointer"
                    >
                      {g.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => imageUploadRef.current?.click()}
              className={toolBtn(false)}
              title="إدراج صورة"
            >
              <ImageIcon className="w-4 h-4" />
              <span>صورة</span>
            </button>
            <input
              ref={imageUploadRef}
              type="file"
              accept="image/*"
              hidden
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) handleImageFileUpload(f);
                e.target.value = '';
              }}
            />

            <button
              type="button"
              onClick={() => setPdfModalOpen(true)}
              className={toolBtn(false)}
              title="استيراد ملف أو كتاب PDF"
            >
              <FileText className="w-4 h-4 text-amber-500" />
              <span>PDF</span>
            </button>

            <button
              type="button"
              onClick={() => setPptxModalOpen(true)}
              className={toolBtn(false)}
              title="استيراد عرض PowerPoint (.pptx) إلى الشرائح"
            >
              <Presentation className="w-4 h-4 text-sky-500" />
              <span>PPTX</span>
            </button>

            <span className="w-px h-6 bg-slate-300 dark:bg-slate-700 mx-0.5 shrink-0" />

            <button
              type="button"
              onClick={handleUndo}
              disabled={undoStack.length === 0}
              className="p-2 rounded-xl bg-slate-100 dark:bg-[#1b2742] hover:bg-slate-200 dark:hover:bg-[#243456] disabled:opacity-35 cursor-pointer disabled:cursor-default"
              title="تراجع (Ctrl+Z)"
            >
              <Undo2 className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleRedo}
              disabled={redoStack.length === 0}
              className="p-2 rounded-xl bg-slate-100 dark:bg-[#1b2742] hover:bg-slate-200 dark:hover:bg-[#243456] disabled:opacity-35 cursor-pointer disabled:cursor-default"
              title="إعادة (Ctrl+Shift+Z)"
            >
              <Redo2 className="w-4 h-4" />
            </button>
          </div>

          {/* Left/End: Recording, Export, Present */}
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => setRecPanelOpen((v) => !v)}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold whitespace-nowrap cursor-pointer ${
                isRecording
                  ? 'bg-red-600 text-white'
                  : 'bg-slate-100 dark:bg-[#1b2742] hover:bg-slate-200 dark:hover:bg-[#243456]'
              }`}
              title="استوديو تسجيل الدرس والكاميرا"
            >
              <Video className="w-4 h-4 text-red-500" />
              <span>{isRecording ? 'جاري التسجيل' : 'تسجيل'}</span>
            </button>

            {/* Export Menu */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setExportMenuOpen((v) => !v);
                  setShapesMenuOpen(false);
                  setBgMenuOpen(false);
                }}
                className={toolBtn(exportMenuOpen)}
                title="تصدير PDF / PNG / لقطة شاشة"
              >
                <Download className="w-4 h-4" />
                <span>تصدير</span>
              </button>
              {exportMenuOpen && (
                <div className="fixed left-16 mt-2 w-60 rounded-2xl bg-white dark:bg-[#18243d] border border-slate-200 dark:border-slate-700 shadow-2xl p-1.5 z-50 space-y-1">
                  <button
                    type="button"
                    onClick={() => {
                      setExportMenuOpen(false);
                      setPptxExportOpen(true);
                    }}
                    className="w-full text-right px-3 py-2 rounded-xl hover:bg-amber-500/15 text-xs font-bold text-amber-600 dark:text-amber-400 cursor-pointer flex items-center justify-between"
                  >
                    <span>تصدير PowerPoint (.pptx)</span>
                    <Presentation className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setExportMenuOpen(false);
                      setPdfExportOpen(true);
                    }}
                    className="w-full text-right px-3 py-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-700/70 text-xs font-semibold cursor-pointer"
                  >
                    تصدير إلى ملف PDF
                  </button>
                  <button
                    type="button"
                    onClick={async () => {
                      setExportMenuOpen(false);
                      try {
                        const res = await downloadPagePng(page, `${project.title}_${page.title}`);
                        onToast(
                          res.native
                            ? res.shared
                              ? 'تم فتح نافذة حفظ ومشاركة الصورة PNG'
                              : `تم حفظ الصورة PNG في: ${res.path}`
                            : 'تم تنزيل صورة PNG عالية الجودة',
                          'success'
                        );
                      } catch (err) {
                        onToast(
                          err instanceof Error ? err.message : 'تعذر تصدير صورة PNG',
                          'error'
                        );
                      }
                    }}
                    className="w-full text-right px-3 py-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-700/70 text-xs font-semibold cursor-pointer"
                  >
                    تصدير الصفحة كصورة PNG
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setExportMenuOpen(false);
                      setMediaModalOpen(true);
                    }}
                    className="w-full text-right px-3 py-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-700/70 text-xs font-semibold cursor-pointer"
                  >
                    فتح مكتبة الوسائط
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setExportMenuOpen(false);
                      onOpenVideosLibrary();
                    }}
                    className="w-full text-right px-3 py-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-700/70 text-xs font-semibold cursor-pointer"
                  >
                    استوديو الفيديو ({videosCount})
                  </button>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={onToggleTheme}
              className="p-2 rounded-xl bg-slate-100 dark:bg-[#1b2742] hover:bg-slate-200 dark:hover:bg-[#243456] cursor-pointer"
              title="تبديل المظهر"
            >
              {settings.theme === 'dark' ? (
                <Sun className="w-4 h-4 text-amber-400" />
              ) : (
                <Moon className="w-4 h-4" />
              )}
            </button>

            <button
              type="button"
              onClick={() => {
                setSelectedIds([]);
                setSelectedStrokeId(null);
                setPresentationMode(true);
              }}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-extrabold whitespace-nowrap cursor-pointer"
            >
              <Presentation className="w-4 h-4" />
              <span>وضع الشرح</span>
            </button>
          </div>
        </header>
      )}

      {/* Secondary Quick Strip: Colors, Widths, Measuring Tools, Backgrounds, Gadgets, Selected Element Controls */}
      {!presentationMode && (
        <div className="px-3 py-1.5 bg-slate-50 dark:bg-[#0d1526] border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3 overflow-x-auto studio-scroll shrink-0 z-25 text-xs">
          {/* Colors + Pen/Eraser Sizes */}
          <div className="flex items-center gap-2 shrink-0">
            <div className="flex items-center gap-1 bg-white dark:bg-slate-900 px-2 py-1 rounded-xl border border-slate-200 dark:border-slate-800">
              {PEN_COLORS.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => {
                    setColor(c);
                    if (selectedStrokeId) {
                      commitPages((pages, idx) => ({
                        pages: pages.map((pg, i) =>
                          i === idx
                            ? {
                                ...pg,
                                strokes: pg.strokes.map((s) =>
                                  s.id === selectedStrokeId ? { ...s, color: c } : s
                                ),
                              }
                            : pg
                        ),
                      }));
                    }
                    if (singleSelectedEl) {
                      if (singleSelectedEl.type === 'text')
                        updateElement(singleSelectedEl.id, { color: c });
                      if (singleSelectedEl.type === 'equation')
                        updateElement(singleSelectedEl.id, { color: c });
                      if (singleSelectedEl.type === 'geometry')
                        updateElement(singleSelectedEl.id, { strokeColor: c });
                    }
                  }}
                  className={`w-5 h-5 rounded-full border cursor-pointer transition-transform ${
                    color.toLowerCase() === c.toLowerCase()
                      ? 'ring-2 ring-amber-400 scale-115 border-white'
                      : 'border-slate-400'
                  }`}
                  style={{ backgroundColor: c }}
                />
              ))}
              <input
                type="color"
                value={color}
                onChange={(e) => setColor(e.target.value)}
                className="w-5 h-5 rounded cursor-pointer bg-transparent border-0 p-0"
                title="تخصيص اللون"
              />
            </div>

            {tool === 'eraser' ? (
              <div className="flex items-center gap-1.5">
                <span className="text-slate-500">حجم الممحاة:</span>
                <input
                  type="range"
                  min={8}
                  max={60}
                  value={eraserSize}
                  onChange={(e) => setEraserSize(Number(e.target.value))}
                  className="w-20 accent-amber-500 cursor-pointer"
                />
              </div>
            ) : tool === 'highlighter' ? (
              <div className="flex items-center gap-1.5">
                <span className="text-slate-500">الشفافية:</span>
                <input
                  type="range"
                  min={15}
                  max={70}
                  value={Math.round(highlighterOpacity * 100)}
                  onChange={(e) =>
                    setHighlighterOpacity(Number(e.target.value) / 100)
                  }
                  className="w-20 accent-amber-500 cursor-pointer"
                />
              </div>
            ) : (
              <div className="flex items-center gap-1.5">
                <span className="text-slate-500">السماكة:</span>
                <input
                  type="range"
                  min={1}
                  max={18}
                  value={penWidth}
                  onChange={(e) => setPenWidth(Number(e.target.value))}
                  className="w-20 accent-amber-500 cursor-pointer"
                />
                <span className="font-mono tabular-nums w-5 text-center">
                  {penWidth}
                </span>
              </div>
            )}
          </div>

          {/* Selected Element / Stroke Inspector OR Measuring & Background Tools */}
          {singleSelectedEl || selectedStrokeId ? (
            <div className="flex items-center gap-2 shrink-0">
              {singleSelectedEl?.type === 'text' && (
                <>
                  <select
                    value={singleSelectedEl.fontSize}
                    onChange={(e) =>
                      updateElement(singleSelectedEl.id, {
                        fontSize: Number(e.target.value),
                      })
                    }
                    className="rounded-lg bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 px-2 py-1 font-mono cursor-pointer"
                  >
                    {[18, 22, 26, 30, 36, 44, 54].map((sz) => (
                      <option key={sz} value={sz}>
                        {sz}px
                      </option>
                    ))}
                  </select>
                  <button
                    type="button"
                    onClick={() =>
                      updateElement(singleSelectedEl.id, {
                        dir: singleSelectedEl.dir === 'rtl' ? 'ltr' : 'rtl',
                        align: singleSelectedEl.dir === 'rtl' ? 'left' : 'right',
                      })
                    }
                    className="px-2 py-1 rounded-lg bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 font-bold cursor-pointer"
                    title="تبديل اتجاه النص RTL / LTR"
                  >
                    {singleSelectedEl.dir === 'rtl' ? 'عربي RTL' : 'LTR'}
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      updateElement(singleSelectedEl.id, {
                        bgColor:
                          singleSelectedEl.bgColor === 'transparent'
                            ? '#fef3c7'
                            : 'transparent',
                        borderColor:
                          singleSelectedEl.borderColor === 'transparent'
                            ? '#f59e0b'
                            : 'transparent',
                      })
                    }
                    className="px-2 py-1 rounded-lg bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 cursor-pointer"
                  >
                    إطار وخلفية
                  </button>
                </>
              )}

              {singleSelectedEl?.type === 'equation' && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setEquationModal({
                        open: true,
                        editId: singleSelectedEl.id,
                        latex: singleSelectedEl.latex,
                        color: singleSelectedEl.color,
                        size: singleSelectedEl.fontSize,
                        bgColor: singleSelectedEl.bgColor,
                      })
                    }
                    className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-sky-600 text-white font-bold cursor-pointer"
                    title="تعديل كود KaTeX للمعادلة"
                  >
                    <Sigma className="w-3.5 h-3.5" />
                    <span>تعديل KaTeX</span>
                  </button>
                  <select
                    value={singleSelectedEl.fontSize}
                    onChange={(e) =>
                      updateElement(singleSelectedEl.id, {
                        fontSize: Number(e.target.value),
                      })
                    }
                    className="rounded-lg bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 px-2 py-1 font-mono cursor-pointer"
                  >
                    {[22, 26, 30, 34, 38, 44, 52, 60].map((sz) => (
                      <option key={sz} value={sz}>
                        {sz}px
                      </option>
                    ))}
                  </select>
                  <button
                    type="button"
                    onClick={() =>
                      updateElement(singleSelectedEl.id, {
                        bgColor:
                          singleSelectedEl.bgColor === 'transparent'
                            ? '#ffffff'
                            : 'transparent',
                      })
                    }
                    className="px-2 py-1 rounded-lg bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 cursor-pointer"
                  >
                    {singleSelectedEl.bgColor === 'transparent' ? 'إضافة خلفية' : 'خلفية شفافة'}
                  </button>
                </>
              )}

              {singleSelectedEl?.type === 'geometry' &&
                singleSelectedEl.kind === 'circle' && (
                  <div className="flex items-center gap-1">
                    {(
                      [
                        { k: 'radius', label: 'نصف قطر' },
                        { k: 'diameter', label: 'قطر' },
                        { k: 'chord', label: 'وتر' },
                        { k: 'tangent', label: 'مماس' },
                      ] as const
                    ).map((feat) => {
                      const cf = singleSelectedEl.circleFeatures ?? {};
                      const on = Boolean(cf[feat.k]);
                      return (
                        <button
                          key={feat.k}
                          type="button"
                          onClick={() =>
                            updateElement(singleSelectedEl.id, {
                              circleFeatures: { ...cf, [feat.k]: !on },
                            })
                          }
                          className={`px-2 py-1 rounded-lg border cursor-pointer ${
                            on
                              ? 'bg-sky-600 text-white border-sky-500'
                              : 'bg-white dark:bg-slate-800 border-slate-300 dark:border-slate-700'
                          }`}
                        >
                          {feat.label}
                        </button>
                      );
                    })}
                  </div>
                )}

              {singleSelectedEl && (
                <>
                  <select
                    value={singleSelectedEl.step || 0}
                    onChange={(e) =>
                      updateElement(singleSelectedEl.id, {
                        step: Number(e.target.value),
                      })
                    }
                    className="rounded-lg bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 px-2 py-1 font-mono cursor-pointer"
                    title="خطوة الظهور التدريجي"
                  >
                    <option value={0}>دائم (0)</option>
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((st) => (
                      <option key={st} value={st}>
                        خطوة {st}
                      </option>
                    ))}
                  </select>
                  <button
                    type="button"
                    onClick={() =>
                      updateElement(singleSelectedEl.id, {
                        locked: !singleSelectedEl.locked,
                      })
                    }
                    className="p-1.5 rounded-lg bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 cursor-pointer"
                    title={singleSelectedEl.locked ? 'إلغاء التثبيت' : 'تثبيت العنصر'}
                  >
                    {singleSelectedEl.locked ? (
                      <Lock className="w-3.5 h-3.5 text-amber-500" />
                    ) : (
                      <Unlock className="w-3.5 h-3.5" />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={copySelected}
                    className="p-1.5 rounded-lg bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 cursor-pointer"
                    title="نسخ العنصر"
                  >
                    <Copy className="w-3.5 h-3.5" />
                  </button>
                </>
              )}

              <button
                type="button"
                onClick={deleteSelected}
                className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-red-600 hover:bg-red-500 text-white font-bold cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>حذف</span>
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-1.5 shrink-0">
              {clipboardElements.length > 0 && (
                <button
                  type="button"
                  onClick={pasteClipboard}
                  className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-sky-600 text-white font-bold cursor-pointer"
                >
                  <ClipboardPaste className="w-3.5 h-3.5" />
                  <span>لصق</span>
                </button>
              )}

              {/* Background Picker */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setBgMenuOpen((v) => !v)}
                  className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 cursor-pointer"
                >
                  <Grid className="w-3.5 h-3.5 text-amber-500" />
                  <span>
                    الخلفية:{' '}
                    {BACKGROUNDS.find((b) => b.id === page.background)?.label}
                  </span>
                </button>
                {bgMenuOpen && (
                  <div className="fixed mt-2 w-44 rounded-xl bg-white dark:bg-[#18243d] border border-slate-200 dark:border-slate-700 shadow-2xl p-1.5 z-50 space-y-1">
                    {BACKGROUNDS.map((bg) => (
                      <button
                        key={bg.id}
                        type="button"
                        onClick={() => {
                          updateCurrentPage({
                            background: bg.id,
                            customBgColor: undefined,
                          });
                          setBgMenuOpen(false);
                        }}
                        className={`w-full text-right px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                          page.background === bg.id
                            ? 'bg-amber-500 text-slate-950 font-bold'
                            : 'hover:bg-slate-100 dark:hover:bg-slate-700'
                        }`}
                      >
                        {bg.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={() => setRuler((r) => ({ ...r, visible: !r.visible }))}
                className={`flex items-center gap-1 px-2.5 py-1 rounded-lg border cursor-pointer ${
                  ruler.visible
                    ? 'bg-amber-500 text-slate-950 border-amber-400 font-bold'
                    : 'bg-white dark:bg-slate-800 border-slate-300 dark:border-slate-700'
                }`}
              >
                <Ruler className="w-3.5 h-3.5" />
                <span>مسطرة</span>
              </button>

              <button
                type="button"
                onClick={() =>
                  setProtractor((p) => ({ ...p, visible: !p.visible }))
                }
                className={`flex items-center gap-1 px-2.5 py-1 rounded-lg border cursor-pointer ${
                  protractor.visible
                    ? 'bg-amber-500 text-slate-950 border-amber-400 font-bold'
                    : 'bg-white dark:bg-slate-800 border-slate-300 dark:border-slate-700'
                }`}
              >
                <Compass className="w-3.5 h-3.5" />
                <span>منقلة</span>
              </button>

              <button
                type="button"
                onClick={() => setShowTimer((v) => !v)}
                className={`p-1.5 rounded-lg border cursor-pointer ${
                  showTimer
                    ? 'bg-amber-500 text-slate-950 border-amber-400'
                    : 'bg-white dark:bg-slate-800 border-slate-300 dark:border-slate-700'
                }`}
                title="مؤقت وساعة الحصة"
              >
                <Clock className="w-3.5 h-3.5" />
              </button>

              <button
                type="button"
                onClick={() => setShowCalc((v) => !v)}
                className={`p-1.5 rounded-lg border cursor-pointer ${
                  showCalc
                    ? 'bg-sky-600 text-white border-sky-500'
                    : 'bg-white dark:bg-slate-800 border-slate-300 dark:border-slate-700'
                }`}
                title="آلة حاسبة"
              >
                <Calculator className="w-3.5 h-3.5" />
              </button>

              <button
                type="button"
                onClick={() => setCurtainActive((v) => !v)}
                className={`flex items-center gap-1 px-2.5 py-1 rounded-lg border cursor-pointer ${
                  curtainActive
                    ? 'bg-amber-500 text-slate-950 border-amber-400 font-bold'
                    : 'bg-white dark:bg-slate-800 border-slate-300 dark:border-slate-700'
                }`}
                title="ستارة الكشف التدريجي (اسحبها للأسفل أثناء الشرح والتسجيل)"
              >
                <PanelTopClose className="w-3.5 h-3.5" />
                <span>ستارة الشرح</span>
              </button>

              {pageMaxStep > 0 && (
                <button
                  type="button"
                  onClick={() => setStepRevealActive((v) => !v)}
                  className={`flex items-center gap-1 px-2.5 py-1 rounded-lg border cursor-pointer ${
                    stepRevealActive
                      ? 'bg-sky-600 text-white border-sky-500 font-bold'
                      : 'bg-white dark:bg-slate-800 border-slate-300 dark:border-slate-700'
                  }`}
                  title="تشغيل/إيقاف الظهور التدريجي شوي شوي"
                >
                  <ListOrdered className="w-3.5 h-3.5" />
                  <span>شوي شوي ({currentRevealStep}/{pageMaxStep})</span>
                </button>
              )}

              <button
                type="button"
                onClick={async () => {
                  try {
                    const res = await downloadPagePng(page, `screenshot_${project.title}`);
                    onToast(
                      res.native
                        ? res.shared
                          ? 'تم فتح نافذة حفظ ومشاركة لقطة الشاشة'
                          : `تم حفظ لقطة الشاشة في: ${res.path}`
                        : 'تم التقاط لقطة شاشة للسبورة وحفظها',
                      'success'
                    );
                  } catch (err) {
                    onToast(
                      err instanceof Error ? err.message : 'تعذر حفظ لقطة الشاشة',
                      'error'
                    );
                  }
                }}
                className="p-1.5 rounded-lg bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 cursor-pointer"
                title="لقطة شاشة PNG"
              >
                <ScreenshotIcon className="w-3.5 h-3.5" />
              </button>

              <button
                type="button"
                onClick={() => setClearConfirmOpen(true)}
                className="px-2.5 py-1 rounded-lg bg-red-500/10 hover:bg-red-600 hover:text-white text-red-500 font-bold cursor-pointer"
              >
                مسح السبورة
              </button>
            </div>
          )}
        </div>
      )}

      {/* Quick Inline Math Symbols & Fraction Bar (from سبورة التناسب) */}
      {!presentationMode && mathPaletteOpen && (
        <div className="px-3 py-1.5 bg-[#18233b] text-white border-b border-amber-500/40 flex items-center gap-1.5 overflow-x-auto studio-scroll shrink-0 z-25">
          <button
            type="button"
            onMouseDown={(e) => e.preventDefault()}
            onClick={() =>
              insertIntoTextBox(
                '<span class="fr" contenteditable="true"><span>أ</span><span>ب</span></span>&nbsp;',
                true
              )
            }
            className="px-3 py-1 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-extrabold whitespace-nowrap shrink-0 cursor-pointer"
            title="إدراج كسر بسط ومقام قابل للتعديل"
          >
            a/b كسر
          </button>
          <span className="w-px h-5 bg-slate-600 mx-0.5 shrink-0" />
          {MATH_PALETTE_SYMBOLS.map((sym) => (
            <button
              key={sym}
              type="button"
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => insertIntoTextBox(sym, false)}
              className="px-2.5 py-1 rounded-lg bg-[#2b3b5e] hover:bg-sky-600 text-white text-base font-semibold whitespace-nowrap shrink-0 cursor-pointer"
            >
              {sym}
            </button>
          ))}
        </div>
      )}

      {/* Main Board Area + Optional Pages Panel */}
      <div className="flex-1 flex min-h-0 overflow-hidden relative">
        {/* Desktop PowerPoint Slide Navigator Sidebar (16:9 Live Thumbnails + Reorder) */}
        {!presentationMode && pagesPanelOpen && (
          <aside className="w-56 shrink-0 bg-white dark:bg-[#0f172a] border-l border-slate-200 dark:border-slate-800 p-3 flex flex-col gap-3 overflow-y-auto studio-scroll z-20">
            <div className="flex items-center justify-between gap-1">
              <span className="text-xs font-bold whitespace-nowrap">شرائح العرض</span>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() =>
                    onUpdateProject({
                      ...project,
                      mode: project.mode === 'infinite' ? 'pages' : 'infinite',
                    })
                  }
                  className="text-[10px] px-2 py-0.5 rounded bg-sky-600/15 text-sky-500 font-bold cursor-pointer whitespace-nowrap"
                >
                  {project.mode === 'infinite' ? 'سبورة ممتدة' : 'عرض شرائح'}
                </button>
                <button
                  type="button"
                  onClick={() => setPagesPanelOpen(false)}
                  className="p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 dark:text-slate-400 cursor-pointer"
                  title="إغلاق شريط الشرائح"
                  aria-label="إغلاق شريط الشرائح"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                const nextPg = createPageFromTemplate(
                  project.template,
                  `الشريحة ${project.pages.length + 1}`
                );
                commitPages((pages) => ({
                  pages: [...pages, nextPg],
                  activePageIndex: pages.length,
                }));
              }}
              className="w-full flex items-center justify-center gap-1.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-extrabold cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>شريحة جديدة</span>
            </button>

            <div className="grid grid-cols-2 gap-1.5">
              <button
                type="button"
                onClick={() => {
                  const cover = createProportionCoverPage({
                    subject: project.subject
                      ? `${project.grade} - ${project.subject}`
                      : undefined,
                    unit: project.unit,
                    title: project.title,
                    teacher: project.teacher,
                  });
                  commitPages((pages) => ({
                    pages: [...pages, cover],
                    activePageIndex: pages.length,
                  }));
                }}
                className="px-2 py-1.5 rounded-lg bg-[#0b1220] text-amber-400 border border-amber-500/50 text-[11px] font-bold cursor-pointer hover:bg-[#1e293b]"
                title="إضافة غلاف سبورة التناسب"
              >
                + غلاف التناسب
              </button>
              <button
                type="button"
                onClick={() => {
                  const propPg = createPageFromTemplate(
                    'proportion',
                    project.title || `شريحة ${project.pages.length + 1}`
                  );
                  commitPages((pages) => ({
                    pages: [...pages, propPg],
                    activePageIndex: pages.length,
                  }));
                }}
                className="px-2 py-1.5 rounded-lg bg-[#111a2e] text-white border border-sky-500/40 text-[11px] font-bold cursor-pointer hover:bg-[#1e293b]"
                title="إضافة شريحة بترويسة سبورة التناسب"
              >
                + شريحة التناسب
              </button>
            </div>

            <div className="space-y-2.5 flex-1">
              {project.pages.map((pg, idx) => {
                const thumbUrl = slideThumbs[pg.id]?.url;
                return (
                  <div
                    key={pg.id}
                    onClick={() =>
                      onUpdateProject({ ...project, activePageIndex: idx })
                    }
                    className={`p-2 rounded-xl border cursor-pointer transition-colors ${
                      idx === activePageIdx
                        ? 'border-amber-500 bg-amber-500/10 shadow-xs'
                        : 'border-slate-200 dark:border-slate-800 hover:border-slate-400'
                    }`}
                  >
                    {/* 16:9 Live Slide Preview Thumbnail */}
                    <div className="aspect-video w-full rounded-lg overflow-hidden border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-[#0b1220] relative mb-1.5">
                      {thumbUrl ? (
                        <img
                          src={thumbUrl}
                          alt={pg.title}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-[10px] text-slate-400 font-mono">
                          16:9
                        </div>
                      )}
                      <span
                        className={`absolute top-1 right-1 px-1.5 py-0.5 rounded text-[10px] font-mono font-extrabold ${
                          idx === activePageIdx
                            ? 'bg-amber-500 text-slate-950'
                            : 'bg-slate-950/75 text-white'
                        }`}
                      >
                        {idx + 1}
                      </span>
                    </div>

                    <div className="flex items-center justify-between text-[11px] font-bold gap-1">
                      <span className="truncate">{pg.title}</span>
                      <div
                        className="flex items-center gap-0.5 shrink-0"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <button
                          type="button"
                          disabled={idx === 0}
                          onClick={() => {
                            if (idx === 0) return;
                            commitPages((pages) => {
                              const next = [...pages];
                              const [moved] = next.splice(idx, 1);
                              next.splice(idx - 1, 0, moved);
                              return { pages: next, activePageIndex: idx - 1 };
                            });
                          }}
                          className="p-0.5 rounded hover:bg-slate-200 dark:hover:bg-slate-700 disabled:opacity-25 cursor-pointer"
                          title="تحريك للأعلى"
                        >
                          <ChevronUp className="w-3 h-3" />
                        </button>
                        <button
                          type="button"
                          disabled={idx === project.pages.length - 1}
                          onClick={() => {
                            if (idx === project.pages.length - 1) return;
                            commitPages((pages) => {
                              const next = [...pages];
                              const [moved] = next.splice(idx, 1);
                              next.splice(idx + 1, 0, moved);
                              return { pages: next, activePageIndex: idx + 1 };
                            });
                          }}
                          className="p-0.5 rounded hover:bg-slate-200 dark:hover:bg-slate-700 disabled:opacity-25 cursor-pointer"
                          title="تحريك للأسفل"
                        >
                          <ChevronDown className="w-3 h-3" />
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            const clone: BoardPage = {
                              ...structuredClone(pg),
                              id: makeId('pg'),
                              title: `${pg.title} (نسخة)`,
                            };
                            commitPages((pages) => {
                              const next = [...pages];
                              next.splice(idx + 1, 0, clone);
                              return { pages: next, activePageIndex: idx + 1 };
                            });
                          }}
                          className="p-0.5 rounded hover:bg-slate-200 dark:hover:bg-slate-700 cursor-pointer"
                          title="نسخ الشريحة"
                        >
                          <Copy className="w-3 h-3" />
                        </button>
                        {project.pages.length > 1 && (
                          <button
                            type="button"
                            onClick={() => {
                              commitPages((pages) => ({
                                pages: pages.filter((_, i) => i !== idx),
                                activePageIndex: Math.max(0, idx - 1),
                              }));
                            }}
                            className="p-0.5 rounded hover:bg-red-500/20 text-red-500 cursor-pointer"
                            title="حذف الشريحة"
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </aside>
        )}

        {/* Desktop PowerPoint Framed 16:9 Stage + Downward Board Extension Viewport */}
        <div
          ref={viewportRef}
          style={{ touchAction: 'none' }}
          onPointerDown={handleBoardPointerDown}
          onPointerMove={handleBoardPointerMove}
          onPointerUp={handleBoardPointerUp}
          onPointerCancel={handleBoardPointerUp}
          onWheel={handleWheel}
          className={`flex-1 relative overflow-hidden touch-none select-none bg-[#dce3ee] dark:bg-[#060b16] ${
            tool === 'pan'
              ? 'cursor-grab active:cursor-grabbing'
              : tool === 'pen' || tool === 'finePen' || tool === 'thickPen' || tool === 'highlighter'
              ? 'cursor-crosshair'
              : tool === 'eraser' || tool === 'eraserObject'
              ? 'cursor-cell'
              : 'cursor-default'
          }`}
        >
          {/* PowerPoint 16:9 Slide Surface + Seamless Downward Extension */}
          <div
            style={{
              transform: `translate(${project.viewport.x}px, ${project.viewport.y}px) scale(${project.viewport.zoom})`,
              transformOrigin: '0 0',
              width: SLIDE_W,
              height: SLIDE_H + currentPageExtraH,
              ...slideBgStyle,
            }}
            className="absolute top-0 left-0 pointer-events-none shadow-2xl ring-1 ring-slate-400/50 dark:ring-amber-500/35"
          >
            {/* Subtle slide header badge (editor only, hidden during recording/presentation) */}
            {!presentationMode && (
              <div className="absolute -top-7 right-0 flex items-center gap-2 text-[11px] font-bold text-slate-600 dark:text-slate-300 pointer-events-none">
                <span>شريحة العرض 16:9 ({activePageIdx + 1}/{project.pages.length})</span>
              </div>
            )}

            {/* Dashed divider between 16:9 PowerPoint Slide & Downward Extension Zone */}
            <div
              style={{ top: SLIDE_H }}
              className="absolute inset-x-0 border-t-2 border-dashed border-amber-500/50 pointer-events-none"
            >
              {!isRecording && !(presentationMode && hideControlsInPresent) && (
                <div className="flex items-center justify-between px-4 pt-1.5 text-[11px] font-bold text-amber-600 dark:text-amber-400/80">
                  <span>امتداد السبورة للأسفل — مساحة إضافية للشرح والبرهان</span>
                  <span className="font-mono tabular-nums">{currentPageExtraH}px</span>
                </div>
              )}
            </div>

            {/* Expand downward board height button at bottom edge */}
            {!isRecording && !(presentationMode && hideControlsInPresent) && (
              <div
                style={{ top: SLIDE_H + currentPageExtraH - 44 }}
                className="absolute inset-x-0 flex justify-center pointer-events-auto"
                onPointerDown={(e) => e.stopPropagation()}
              >
                <button
                  type="button"
                  onClick={() => extendBoardDownward(450)}
                  className="flex items-center gap-1.5 px-4 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-extrabold shadow-lg cursor-pointer"
                  title="إضافة مساحة سفلية إضافية للسبورة"
                >
                  <ArrowDown className="w-3.5 h-3.5" />
                  <span>+ تمديد السبورة للأسفل</span>
                </button>
              </div>
            )}
          </div>

          {/* Geometry Cartesian Center Axes inside 1600x900 Slide */}
          {page.background === 'geometry' && (
            <svg
              className="absolute inset-0 w-full h-full pointer-events-none"
              style={{
                transform: `translate(${project.viewport.x}px, ${project.viewport.y}px) scale(${project.viewport.zoom})`,
                transformOrigin: '0 0',
                overflow: 'visible',
              }}
            >
              <line
                x1={60}
                y1={450}
                x2={1540}
                y2={450}
                stroke="#0284c7"
                strokeOpacity={0.45}
                strokeWidth={2}
              />
              <line
                x1={800}
                y1={60}
                x2={800}
                y2={840}
                stroke="#0284c7"
                strokeOpacity={0.45}
                strokeWidth={2}
              />
            </svg>
          )}

          {/* DOM Vector/Rich Layer (Text, KaTeX Equations, Vector Geometry, PDF/Images) */}
          <div
            style={{
              transform: `translate(${project.viewport.x}px, ${project.viewport.y}px) scale(${project.viewport.zoom})`,
              transformOrigin: '0 0',
            }}
            className="absolute top-0 left-0 pointer-events-none"
          >
            {page.elements.map((el) => {
              if (el.hidden) return null;
              if (
                stepRevealActive &&
                pageMaxStep > 0 &&
                (el.step || 0) > currentRevealStep
              ) {
                return null;
              }
              const isSelected = selectedIds.includes(el.id);
              const isEditing = editingTextId === el.id;

              return (
                <div
                  key={el.id}
                  style={{
                    position: 'absolute',
                    left: el.x,
                    top: el.y,
                    width: el.width,
                    minHeight: el.height,
                    transform: `rotate(${el.rotation}deg)`,
                    pointerEvents: isInkMode ? 'none' : 'auto',
                  }}
                  onPointerDown={(e) => startTransformElement(e, el, 'move')}
                  onDoubleClick={(e) => {
                    e.stopPropagation();
                    if (el.locked) return;
                    if (el.type === 'text') setEditingTextId(el.id);
                    if (el.type === 'equation') {
                      setEquationModal({
                        open: true,
                        editId: el.id,
                        latex: el.latex,
                        color: el.color,
                        size: el.fontSize,
                        bgColor: el.bgColor,
                      });
                    }
                  }}
                  className={`${
                    isSelected
                      ? 'ring-2 ring-sky-500 ring-offset-2 ring-offset-transparent'
                      : ''
                  } ${el.locked ? 'cursor-default' : 'cursor-move'}`}
                >
                  {el.type === 'text' && (
                    <div
                      ref={(node) => {
                        if (!node) return;
                        if (isEditing) {
                          focusedTextElRef.current = { id: el.id, dom: node };
                          if (node.dataset.editingInit !== el.id) {
                            node.dataset.editingInit = el.id;
                            node.innerHTML = el.html;
                            requestAnimationFrame(() => {
                              try {
                                node.focus();
                              } catch {
                                // ignore
                              }
                            });
                          }
                        } else if (node.dataset.editingInit) {
                          delete node.dataset.editingInit;
                        }
                      }}
                      dir={el.dir}
                      contentEditable={isEditing}
                      suppressContentEditableWarning
                      onFocus={(e) => {
                        focusedTextElRef.current = {
                          id: el.id,
                          dom: e.currentTarget,
                        };
                      }}
                      onBlur={(e) => {
                        updateElement(el.id, { html: e.currentTarget.innerHTML });
                        setEditingTextId(null);
                      }}
                      style={{
                        fontSize: el.fontSize,
                        fontWeight: el.bold ? 700 : 400,
                        whiteSpace: 'pre-wrap',
                        color: el.color,
                        backgroundColor: el.bgColor,
                        border:
                          el.borderColor && el.borderColor !== 'transparent'
                            ? `2px solid ${el.borderColor}`
                            : 'none',
                        borderRadius: 12,
                        padding: '10px 14px',
                        textAlign: el.align,
                        fontFamily:
                          el.fontFamily === 'display'
                            ? 'var(--font-display)'
                            : el.fontFamily === 'mono'
                            ? 'var(--font-mono)'
                            : 'var(--font-sans)',
                        lineHeight: 1.55,
                      }}
                      className={`w-full h-full outline-none break-words ${
                        isEditing ? 'cursor-text select-text ring-2 ring-sky-500' : 'select-none'
                      }`}
                      dangerouslySetInnerHTML={
                        isEditing ? undefined : { __html: el.html }
                      }
                    />
                  )}

                  {el.type === 'equation' && (
                    <div
                      style={{
                        color: el.color,
                        fontSize: el.fontSize,
                        backgroundColor: el.bgColor,
                      }}
                      className="katex-box w-full h-full flex items-center justify-center p-2 rounded-xl"
                      dangerouslySetInnerHTML={{
                        __html: katex.renderToString(el.latex || '\\square', {
                          throwOnError: false,
                          displayMode: true,
                        }),
                      }}
                    />
                  )}

                  {el.type === 'geometry' && (
                    <div style={{ width: el.width, height: el.height }}>
                      <GeometryRenderer
                        el={el}
                        selected={isSelected}
                        onDragVertex={(vi, ev) =>
                          startDragTriangleVertex(el, vi, ev)
                        }
                      />
                    </div>
                  )}

                  {el.type === 'image' && (
                    <img
                      src={el.src}
                      alt={el.sourceName || 'صورة'}
                      draggable={false}
                      style={{
                        width: el.width,
                        height: el.height,
                        opacity: el.opacity,
                        borderRadius: el.borderRadius,
                        objectFit: 'contain',
                      }}
                      className="block select-none pointer-events-none"
                    />
                  )}

                  {/* Resize & Rotate Handles */}
                  {isSelected && !el.locked && !isEditing && (
                    <>
                      <div
                        onPointerDown={(e) =>
                          startTransformElement(e, el, 'resize')
                        }
                        className="absolute -bottom-2 -left-2 w-4 h-4 rounded-full bg-sky-500 border-2 border-white shadow cursor-nwse-resize"
                        title="تغيير الحجم"
                      />
                      <div
                        onPointerDown={(e) =>
                          startTransformElement(e, el, 'rotate')
                        }
                        className="absolute -top-6 left-1/2 -translate-x-1/2 w-5 h-5 rounded-full bg-amber-500 text-slate-950 flex items-center justify-center shadow cursor-grab"
                        title="تدوير"
                      >
                        <RotateCw className="w-3 h-3" />
                      </div>
                    </>
                  )}
                </div>
              );
            })}
          </div>

          {/* High-DPI Vector Ink Canvas */}
          <canvas
            ref={inkCanvasRef}
            style={{ touchAction: 'none' }}
            className="absolute inset-0 w-full h-full pointer-events-none z-10"
          />

          {/* Fading Laser Canvas */}
          <canvas
            ref={laserCanvasRef}
            className="absolute inset-0 w-full h-full pointer-events-none z-20"
          />

          {/* Live Teacher Camera PIP (Freely Draggable Anywhere & Synced to Recorded Video) */}
          {cameraConfig.active && (
            <div
              ref={camPipRef}
              onPointerDown={startDragCameraPip}
              style={
                cameraConfig.xPct !== undefined && cameraConfig.yPct !== undefined
                  ? {
                      left: `${cameraConfig.xPct * 100}%`,
                      top: `${cameraConfig.yPct * 100}%`,
                      touchAction: 'none',
                    }
                  : { touchAction: 'none' }
              }
              title="اسحب الكاميرا لوضعها في أي مكان على السبورة"
              className={`group absolute z-30 overflow-hidden border-2 border-amber-400 shadow-2xl bg-slate-900 cursor-move touch-none ${
                cameraConfig.xPct !== undefined && cameraConfig.yPct !== undefined
                  ? ''
                  : {
                      'bottom-left': 'left-5 bottom-16',
                      'bottom-right': 'right-5 bottom-16',
                      'top-left': 'left-5 top-5',
                      'top-right': 'right-5 top-5',
                    }[cameraConfig.corner]
              } ${
                cameraConfig.shape === 'circle'
                  ? cameraConfig.size === 'sm'
                    ? 'w-28 h-28 rounded-full'
                    : cameraConfig.size === 'lg'
                    ? 'w-48 h-48 rounded-full'
                    : 'w-36 h-36 rounded-full'
                  : cameraConfig.size === 'sm'
                  ? 'w-44 h-26 rounded-xl'
                  : cameraConfig.size === 'lg'
                  ? 'w-80 h-44 rounded-xl'
                  : 'w-60 h-34 rounded-xl'
              }`}
            >
              <video
                ref={camVideoRef}
                autoPlay
                muted
                playsInline
                className={`w-full h-full object-cover pointer-events-none ${
                  cameraConfig.mirrored ? '-scale-x-100' : ''
                }`}
              />
              <div className="absolute top-1 left-1/2 -translate-x-1/2 px-1.5 py-0.5 rounded-full bg-black/60 text-amber-300 opacity-75 group-hover:opacity-100 pointer-events-none">
                <GripHorizontal className="w-3.5 h-3.5" />
              </div>
            </div>
          )}

          {/* Bottom-Left Quick PowerPoint Slide & Step Flipper in Presentation Mode */}
          {presentationMode && !hideControlsInPresent && (
            <div className="absolute bottom-3 left-3 z-35 flex items-center gap-1 px-2 py-1.5 rounded-xl bg-[#111a2e]/95 text-white border border-slate-700 shadow-lg text-xs">
              <button
                type="button"
                disabled={activePageIdx === 0}
                onClick={() =>
                  onUpdateProject({
                    ...project,
                    activePageIndex: activePageIdx - 1,
                  })
                }
                className="flex items-center gap-0.5 px-2 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-35 font-bold cursor-pointer whitespace-nowrap"
                title="الشريحة السابقة"
              >
                <ChevronRight className="w-3.5 h-3.5" />
                <span>السابق</span>
              </button>
              <span className="px-2 font-mono tabular-nums font-extrabold text-amber-400">
                {activePageIdx + 1} / {project.pages.length}
              </span>
              <button
                type="button"
                disabled={activePageIdx >= project.pages.length - 1}
                onClick={() =>
                  onUpdateProject({
                    ...project,
                    activePageIndex: activePageIdx + 1,
                  })
                }
                className="flex items-center gap-0.5 px-2 py-1 rounded-lg bg-amber-500 hover:bg-amber-400 disabled:opacity-35 text-slate-950 font-extrabold cursor-pointer whitespace-nowrap"
                title="الشريحة التالية"
              >
                <span>التالي</span>
                <ChevronLeft className="w-3.5 h-3.5" />
              </button>
              {stepRevealActive && pageMaxStep > 0 && currentRevealStep < pageMaxStep && (
                <button
                  type="button"
                  onClick={() => setCurrentPageRevealStep(currentRevealStep + 1)}
                  className="px-2 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold cursor-pointer whitespace-nowrap"
                  title="إظهار الخطوة التالية"
                >
                  + خطوة ({currentRevealStep}/{pageMaxStep})
                </button>
              )}
            </div>
          )}

          {/* Bottom-Right Viewport Zoom, Pan, Slide Fit & Downward Board Extension Controls */}
          {(!presentationMode || !hideControlsInPresent) && (
            <div
              className={`absolute bottom-3 right-3 z-35 flex items-center gap-1 px-2 py-1.5 rounded-xl bg-white/95 dark:bg-[#111a2e]/95 border border-slate-200 dark:border-slate-700 shadow-lg text-xs ${
                isRecording ? '' : 'backdrop-blur-md'
              }`}
            >
              <button
                type="button"
                onClick={panToDownwardExtension}
                className="flex items-center gap-1 px-2 py-1 rounded-lg bg-amber-500/15 hover:bg-amber-500 text-amber-600 dark:text-amber-400 hover:text-slate-950 font-bold cursor-pointer whitespace-nowrap"
                title="النزول إلى امتداد السبورة أسفل الشريحة"
              >
                <ArrowDown className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">امتداد ↓</span>
              </button>
              <button
                type="button"
                onClick={() => fitSlideToViewport()}
                className="flex items-center gap-1 px-2 py-1 rounded-lg bg-sky-600/15 hover:bg-sky-600 text-sky-600 dark:text-sky-400 hover:text-white font-bold cursor-pointer whitespace-nowrap"
                title="ملاءمة شريحة PowerPoint 16:9 في وسط الشاشة"
              >
                <ArrowUp className="w-3.5 h-3.5" />
                <span>16:9</span>
              </button>
              <span className="w-px h-4 bg-slate-300 dark:bg-slate-700 mx-0.5" />
              <button
                type="button"
                onClick={() => setZoomLevel(project.viewport.zoom - 0.15)}
                className="p-1.5 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-800 cursor-pointer"
                title="تصغير"
              >
                <ZoomOut className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => fitSlideToViewport()}
                className="px-2 py-1 rounded-lg font-mono tabular-nums font-bold hover:bg-slate-200 dark:hover:bg-slate-800 cursor-pointer"
                title="توسيط وملاءمة الشريحة"
              >
                {Math.round(project.viewport.zoom * 100)}%
              </button>
              <button
                type="button"
                onClick={() => setZoomLevel(project.viewport.zoom + 0.15)}
                className="p-1.5 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-800 cursor-pointer"
                title="تكبير"
              >
                <ZoomIn className="w-3.5 h-3.5" />
              </button>
              <span className="w-px h-4 bg-slate-300 dark:bg-slate-700 mx-0.5 hidden sm:inline" />
              <button
                type="button"
                onClick={fitAllContent}
                className="hidden sm:flex items-center gap-1 px-2 py-1 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-800 cursor-pointer"
                title="عرض كامل محتوى السبورة والامتداد"
              >
                <Maximize className="w-3.5 h-3.5 text-sky-500" />
                <span>عرض الكل</span>
              </button>
            </div>
          )}

          {/* Draggable Screen Curtain ("ستارة الشرح") for gradual slide reveal */}
          {curtainActive && (
            <div
              style={{ top: `${curtainPercent}%` }}
              onPointerMove={(e) => {
                if (!curtainDragRef.current || !viewportRef.current) return;
                const rect = viewportRef.current.getBoundingClientRect();
                const pct = ((e.clientY - rect.top) / Math.max(1, rect.height)) * 100;
                setCurtainPercent(Math.max(8, Math.min(96, Math.round(pct))));
              }}
              onPointerUp={(e) => {
                if (curtainDragRef.current) {
                  curtainDragRef.current = false;
                  try {
                    e.currentTarget.releasePointerCapture(e.pointerId);
                  } catch {
                    // ignore
                  }
                }
              }}
              onPointerDown={(e) => e.stopPropagation()}
              className="absolute inset-x-0 bottom-0 z-25 bg-slate-950/95 border-t-4 border-amber-500 flex flex-col items-center select-none"
            >
              <div
                onPointerDown={(e) => {
                  e.stopPropagation();
                  curtainDragRef.current = true;
                  e.currentTarget.setPointerCapture(e.pointerId);
                }}
                onPointerMove={(e) => {
                  if (!curtainDragRef.current || !viewportRef.current) return;
                  const rect = viewportRef.current.getBoundingClientRect();
                  const pct = ((e.clientY - rect.top) / Math.max(1, rect.height)) * 100;
                  setCurtainPercent(Math.max(8, Math.min(96, Math.round(pct))));
                }}
                onPointerUp={(e) => {
                  curtainDragRef.current = false;
                  try {
                    e.currentTarget.releasePointerCapture(e.pointerId);
                  } catch {
                    // ignore
                  }
                }}
                className="mt-2 px-5 py-1.5 rounded-full bg-amber-500 text-slate-950 text-xs font-extrabold cursor-ns-resize shadow-lg flex items-center gap-2 touch-none"
              >
                <PanelTopClose className="w-3.5 h-3.5" />
                <span>اسحب الستارة للأسفل للكشف تدريجياً</span>
              </div>
            </div>
          )}

          {/* Freely Draggable Recording & Pen Control Dock (Hidden from recorded canvas video) */}
          {presentationMode && (
            hideControlsInPresent ? (
              <div
                ref={dockRef}
                style={
                  dockPos
                    ? { left: dockPos.x, top: dockPos.y, touchAction: 'none' }
                    : undefined
                }
                className={`fixed z-50 flex flex-col items-center gap-1.5 p-1.5 rounded-2xl bg-[#111a2e]/95 text-white border border-slate-700 shadow-2xl ${
                  dockPos ? '' : 'left-2 top-1/2 -translate-y-1/2'
                }`}
              >
                <div
                  onPointerDown={startDragDock}
                  className="w-full flex items-center justify-center py-0.5 text-slate-400 hover:text-amber-400 cursor-move touch-none"
                  title="اسحب الشريط لأي مكان"
                >
                  <GripHorizontal className="w-4 h-4" />
                </div>
                <button
                  type="button"
                  onClick={() => setHideControlsInPresent(false)}
                  className="p-2 rounded-xl bg-amber-500 text-slate-950 cursor-pointer"
                  title="إظهار أدوات القلم والتسجيل"
                >
                  <Eye className="w-4 h-4" />
                </button>
                {isRecording && (
                  <button
                    type="button"
                    onClick={stopRecording}
                    className="flex flex-col items-center gap-0.5 px-1.5 py-1.5 rounded-xl bg-red-600 text-white text-[10px] font-mono tabular-nums font-bold cursor-pointer"
                    title="إنهاء وحفظ التسجيل"
                  >
                    <Square className="w-3 h-3 fill-current" />
                    <span>
                      {Math.floor(recSeconds / 60).toString().padStart(2, '0')}:
                      {(recSeconds % 60).toString().padStart(2, '0')}
                    </span>
                  </button>
                )}
              </div>
            ) : (
              <div
                ref={dockRef}
                style={
                  dockPos
                    ? { left: dockPos.x, top: dockPos.y }
                    : undefined
                }
                className={`fixed z-50 w-[224px] max-h-[92vh] overflow-y-auto studio-scroll flex flex-col gap-2 p-2.5 rounded-2xl bg-[#111a2e]/95 text-white border border-slate-700/90 shadow-2xl text-xs ${
                  isRecording ? '' : 'backdrop-blur-md'
                } ${
                  dockPos ? '' : 'left-3 top-1/2 -translate-y-1/2'
                }`}
              >
                {/* Draggable Dock Header */}
                <div className="flex items-center justify-between gap-1 pb-1.5 border-b border-slate-700/80">
                  <div
                    onPointerDown={startDragDock}
                    className="flex items-center gap-1 flex-1 min-w-0 cursor-move touch-none py-0.5 text-amber-400"
                    title="اسحب الشريط لتحريكه لأي مكان في الشاشة"
                  >
                    <GripHorizontal className="w-4 h-4 shrink-0" />
                    <span className="text-[10px] font-bold truncate">
                      {recordSource === 'board'
                        ? 'اسحب للتحريك · مخفي بالفيديو'
                        : 'اسحب الشريط لأي مكان'}
                    </span>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      onClick={() => setHideControlsInPresent(true)}
                      className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 cursor-pointer"
                      title="طي الشريط"
                    >
                      <EyeOff className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setPresentationMode(false);
                        setHideControlsInPresent(false);
                      }}
                      className="p-1.5 rounded-lg bg-slate-800 hover:bg-red-600 text-slate-200 cursor-pointer"
                      title="إنهاء وضع الشرح"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Recording Status & Controls */}
                <div className="space-y-1.5 p-2 rounded-xl bg-[#0b1220] border border-slate-800">
                  {isRecording ? (
                    <>
                      <div className="flex items-center justify-between">
                        <span className="flex items-center gap-1.5 text-[11px] font-bold">
                          <span
                            className={`w-2 h-2 rounded-full ${
                              isPaused ? 'bg-amber-400' : 'bg-red-500 animate-pulse'
                            }`}
                          />
                          <span>{isPaused ? 'متوقف مؤقتاً' : 'يسجل الآن'}</span>
                        </span>
                        <span className="font-mono tabular-nums text-xs font-extrabold text-amber-400">
                          {Math.floor(recSeconds / 60).toString().padStart(2, '0')}:
                          {(recSeconds % 60).toString().padStart(2, '0')}
                        </span>
                      </div>
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={togglePauseResume}
                          className="flex-1 flex items-center justify-center gap-1 py-1.5 rounded-lg bg-amber-500 text-slate-950 font-extrabold cursor-pointer"
                          title={isPaused ? 'استكمال' : 'إيقاف مؤقت'}
                        >
                          {isPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
                          <span>{isPaused ? 'استكمال' : 'مؤقت'}</span>
                        </button>
                        <button
                          type="button"
                          onClick={stopRecording}
                          className="flex-1 flex items-center justify-center gap-1 py-1.5 rounded-lg bg-red-600 hover:bg-red-500 text-white font-extrabold cursor-pointer"
                          title="إنهاء وحفظ الفيديو"
                        >
                          <Square className="w-3 h-3 fill-current" />
                          <span>حفظ</span>
                        </button>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={startRecording}
                          className="flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-lg bg-red-600 hover:bg-red-500 text-white font-extrabold cursor-pointer"
                          title="بدء التسجيل"
                        >
                          <Video className="w-3.5 h-3.5" />
                          <span>
                            {recCountdownSec === 0
                              ? 'بدء فوري'
                              : `تسجيل (${recCountdownSec}ث)`}
                          </span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setRecPanelOpen((v) => !v)}
                          className="px-2 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-[11px] font-bold cursor-pointer"
                          title="إعدادات التسجيل"
                        >
                          خيارات
                        </button>
                      </div>
                      <div className="flex items-center justify-between gap-1 text-[10px] text-slate-400">
                        <span>العداد:</span>
                        <div className="flex items-center gap-1">
                          {([0, 3, 5] as const).map((sec) => (
                            <button
                              key={sec}
                              type="button"
                              onClick={() => setRecCountdownSec(sec)}
                              className={`px-1.5 py-0.5 rounded font-bold cursor-pointer ${
                                recCountdownSec === sec
                                  ? 'bg-amber-500 text-slate-950'
                                  : 'bg-slate-800 text-slate-300'
                              }`}
                            >
                              {sec === 0 ? 'فوري' : `${sec}ث`}
                            </button>
                          ))}
                        </div>
                      </div>
                    </>
                  )}

                  <div className="grid grid-cols-2 gap-1 pt-0.5">
                    <button
                      type="button"
                      onClick={toggleMicMute}
                      className={`flex items-center justify-center gap-1 py-1 rounded-lg text-[11px] font-bold cursor-pointer ${
                        micMuted ? 'bg-red-500/20 text-red-400' : 'bg-slate-800 text-sky-400'
                      }`}
                    >
                      {micMuted ? <MicOff className="w-3.5 h-3.5" /> : <Mic className="w-3.5 h-3.5" />}
                      <span>{micMuted ? 'مكتوم' : 'صوت'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleCamera()}
                      className={`flex items-center justify-center gap-1 py-1 rounded-lg text-[11px] font-bold cursor-pointer ${
                        cameraConfig.active ? 'bg-sky-600 text-white' : 'bg-slate-800 text-slate-300'
                      }`}
                    >
                      <Camera className="w-3.5 h-3.5" />
                      <span>كاميرا</span>
                    </button>
                  </div>
                </div>

                {/* Quick KaTeX & Text Insert in Presentation/Recording Mode */}
                <div className="grid grid-cols-2 gap-1">
                  <button
                    type="button"
                    onClick={() => setEquationModal({ open: true })}
                    className="flex items-center justify-center gap-1 px-2 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-500 text-white font-bold cursor-pointer"
                    title="إدراج معادلة KaTeX جديدة"
                  >
                    <Sigma className="w-3.5 h-3.5" />
                    <span>معادلة KaTeX</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => addTextElement()}
                    className="flex items-center justify-center gap-1 px-2 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-100 font-bold cursor-pointer"
                    title="إضافة مربع نص"
                  >
                    <Type className="w-3.5 h-3.5" />
                    <span>نص</span>
                  </button>
                </div>

                {/* Full Pen & Drawing Freedom */}
                <div className="grid grid-cols-2 gap-1">
                  <button
                    type="button"
                    onClick={() => setTool('pen')}
                    className={`flex items-center gap-1.5 px-2 py-1.5 rounded-lg font-bold cursor-pointer ${
                      tool === 'pen' ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 hover:bg-slate-700'
                    }`}
                  >
                    <Pencil className="w-3.5 h-3.5" />
                    <span>قلم</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setTool('finePen')}
                    className={`flex items-center justify-center px-2 py-1.5 rounded-lg font-bold cursor-pointer ${
                      tool === 'finePen' ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 hover:bg-slate-700'
                    }`}
                  >
                    <span>قلم رفيع</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setTool('thickPen')}
                    className={`flex items-center justify-center px-2 py-1.5 rounded-lg font-bold cursor-pointer ${
                      tool === 'thickPen' ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 hover:bg-slate-700'
                    }`}
                  >
                    <span>قلم سميك</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setTool('highlighter')}
                    className={`flex items-center gap-1.5 px-2 py-1.5 rounded-lg font-bold cursor-pointer ${
                      tool === 'highlighter' ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 hover:bg-slate-700'
                    }`}
                  >
                    <Highlighter className="w-3.5 h-3.5" />
                    <span>تمييز</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setTool('laser')}
                    className={`flex items-center gap-1.5 px-2 py-1.5 rounded-lg font-bold cursor-pointer ${
                      tool === 'laser' ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 hover:bg-slate-700'
                    }`}
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>ليزر</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setTool('pan')}
                    className={`flex items-center gap-1.5 px-2 py-1.5 rounded-lg font-bold cursor-pointer ${
                      tool === 'pan' ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 hover:bg-slate-700'
                    }`}
                  >
                    <Hand className="w-3.5 h-3.5" />
                    <span>تحريك</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setTool('eraser')}
                    className={`flex items-center gap-1.5 px-2 py-1.5 rounded-lg font-bold cursor-pointer ${
                      tool === 'eraser' ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 hover:bg-slate-700'
                    }`}
                  >
                    <Eraser className="w-3.5 h-3.5" />
                    <span>ممحاة</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setTool('eraserObject')}
                    className={`flex items-center justify-center px-2 py-1.5 rounded-lg font-bold cursor-pointer ${
                      tool === 'eraserObject' ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 hover:bg-slate-700'
                    }`}
                  >
                    <span>مسح مسار</span>
                  </button>
                </div>

                {/* Colors Swatches + Custom Color */}
                <div className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-[#0b1220] border border-slate-800">
                  {DOCK_COLORS.map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setColor(c)}
                      className={`w-5 h-5 rounded-full border cursor-pointer transition-transform ${
                        color.toLowerCase() === c.toLowerCase()
                          ? 'ring-2 ring-amber-400 scale-115 border-white'
                          : 'border-slate-500'
                      }`}
                      style={{ backgroundColor: c }}
                    />
                  ))}
                  <input
                    type="color"
                    value={color}
                    onChange={(e) => setColor(e.target.value)}
                    className="w-5 h-5 rounded bg-transparent border-0 p-0 cursor-pointer"
                    title="تخصيص لون"
                  />
                </div>

                {/* Thickness / Eraser Size Presets */}
                {tool === 'eraser' ? (
                  <div className="flex items-center justify-between gap-1 px-1.5 py-1 rounded-xl bg-[#0b1220] border border-slate-800">
                    <span className="text-[10px] text-slate-400">ممحاة:</span>
                    {[12, 22, 36, 52].map((sz) => (
                      <button
                        key={sz}
                        type="button"
                        onClick={() => setEraserSize(sz)}
                        className={`px-1.5 py-0.5 rounded text-[10px] font-mono font-bold cursor-pointer ${
                          eraserSize === sz ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-300'
                        }`}
                      >
                        {sz}
                      </button>
                    ))}
                  </div>
                ) : (
                  <div className="flex items-center justify-between gap-1 px-1.5 py-1 rounded-xl bg-[#0b1220] border border-slate-800">
                    <span className="text-[10px] text-slate-400">سماكة:</span>
                    {DOCK_WIDTHS.map((w) => (
                      <button
                        key={w}
                        type="button"
                        onClick={() => {
                          setPenWidth(w);
                          if (tool === 'finePen' || tool === 'thickPen') setTool('pen');
                        }}
                        className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold cursor-pointer ${
                          penWidth === w ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-300'
                        }`}
                      >
                        {w}
                      </button>
                    ))}
                  </div>
                )}

                {/* Undo / Redo / Clear Ink Only */}
                <div className="grid grid-cols-3 gap-1">
                  <button
                    type="button"
                    disabled={undoStack.length === 0}
                    onClick={handleUndo}
                    className="flex items-center justify-center gap-1 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-35 cursor-pointer"
                    title="تراجع"
                  >
                    <Undo2 className="w-3.5 h-3.5" />
                    <span className="text-[10px]">تراجع</span>
                  </button>
                  <button
                    type="button"
                    disabled={redoStack.length === 0}
                    onClick={handleRedo}
                    className="flex items-center justify-center gap-1 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-35 cursor-pointer"
                    title="إعادة"
                  >
                    <Redo2 className="w-3.5 h-3.5" />
                    <span className="text-[10px]">إعادة</span>
                  </button>
                  <button
                    type="button"
                    onClick={clearCurrentInkOnly}
                    className="flex items-center justify-center gap-1 py-1.5 rounded-lg bg-red-500/15 hover:bg-red-600 text-red-400 hover:text-white cursor-pointer"
                    title="مسح خطوط القلم فقط"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span className="text-[10px]">حبر</span>
                  </button>
                </div>

                {/* Slide Controls, Curtain & Step Reveal */}
                <div className="pt-1.5 border-t border-slate-700/80 space-y-1.5">
                  <div className="flex items-center justify-between gap-1">
                    <button
                      type="button"
                      disabled={activePageIdx === 0}
                      onClick={() =>
                        onUpdateProject({
                          ...project,
                          activePageIndex: activePageIdx - 1,
                        })
                      }
                      className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-35 cursor-pointer"
                      title="الشريحة السابقة"
                    >
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                    <span className="font-mono tabular-nums text-[11px] font-bold">
                      {activePageIdx + 1}/{project.pages.length}
                    </span>
                    <button
                      type="button"
                      disabled={activePageIdx === project.pages.length - 1}
                      onClick={() =>
                        onUpdateProject({
                          ...project,
                          activePageIndex: activePageIdx + 1,
                        })
                      }
                      className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-35 cursor-pointer"
                      title="الشريحة التالية"
                    >
                      <ChevronLeft className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        const nextPg = createPageFromTemplate(
                          project.template,
                          `الشريحة ${project.pages.length + 1}`
                        );
                        commitPages((pages) => ({
                          pages: [...pages, nextPg],
                          activePageIndex: pages.length,
                        }));
                      }}
                      className="flex items-center gap-0.5 px-2 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-500 text-white text-[10px] font-bold cursor-pointer"
                      title="إضافة شريحة جديدة"
                    >
                      <Plus className="w-3 h-3" />
                      <span>شريحة</span>
                    </button>
                  </div>

                  {stepRevealActive && pageMaxStep > 0 && (
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        disabled={currentRevealStep <= 0}
                        onClick={() => setCurrentPageRevealStep(currentRevealStep - 1)}
                        className="px-2 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-35 text-[11px] font-bold cursor-pointer"
                      >
                        - رجوع
                      </button>
                      <button
                        type="button"
                        disabled={currentRevealStep >= pageMaxStep}
                        onClick={() => setCurrentPageRevealStep(currentRevealStep + 1)}
                        className="flex-1 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 disabled:opacity-35 text-[11px] font-extrabold cursor-pointer"
                      >
                        + التالي ({currentRevealStep}/{pageMaxStep})
                      </button>
                    </div>
                  )}

                  <div className="grid grid-cols-2 gap-1">
                    <button
                      type="button"
                      onClick={panToDownwardExtension}
                      className="flex items-center justify-center gap-1 py-1.5 rounded-lg bg-amber-500/15 hover:bg-amber-500 text-amber-300 hover:text-slate-950 font-bold cursor-pointer"
                      title="النزول إلى مساحة الامتداد أسفل الشريحة"
                    >
                      <ArrowDown className="w-3.5 h-3.5" />
                      <span>امتداد ↓</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => fitSlideToViewport()}
                      className="flex items-center justify-center gap-1 py-1.5 rounded-lg bg-sky-600/20 hover:bg-sky-600 text-sky-300 hover:text-white font-bold cursor-pointer"
                      title="العودة وتوسيط الشريحة 16:9"
                    >
                      <ArrowUp className="w-3.5 h-3.5" />
                      <span>الشريحة ↑</span>
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => setCurtainActive((v) => !v)}
                    className={`w-full flex items-center justify-center gap-1.5 py-1.5 rounded-lg font-bold cursor-pointer ${
                      curtainActive ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 hover:bg-slate-700'
                    }`}
                  >
                    <PanelTopClose className="w-3.5 h-3.5" />
                    <span>ستارة الشرح</span>
                  </button>
                </div>
              </div>
            )
          )}

          {/* 3-2-1 Countdown Overlay before Recording Starts */}
          {recCountdown !== null && (
            <div className="fixed inset-0 z-[70] bg-slate-950/70 backdrop-blur-xs flex flex-col items-center justify-center gap-5 text-white select-none">
              <div className="w-36 h-36 rounded-full bg-[#111a2e] border-4 border-amber-500 shadow-2xl flex items-center justify-center">
                <span className="font-mono tabular-nums text-7xl font-black text-amber-400 animate-pulse">
                  {recCountdown}
                </span>
              </div>
              <div className="text-center space-y-1">
                <p className="text-lg font-extrabold font-display">
                  استعد للشرح... يبدأ التسجيل خلال لحظات
                </p>
                <p className="text-xs text-slate-300">
                  شريط الأدوات على اليسار مخفي عن الفيديو المسجل
                </p>
              </div>
              <button
                type="button"
                onClick={cancelRecordingCountdown}
                className="px-5 py-2 rounded-xl bg-slate-800 hover:bg-red-600 text-white text-xs font-bold border border-slate-600 cursor-pointer"
              >
                إلغاء البدء
              </button>
            </div>
          )}
          {/* Reopen Slide Strip floating pill when collapsed */}
          {!presentationMode && !slideStripOpen && (
            <button
              type="button"
              onClick={() => setSlideStripOpen(true)}
              className="absolute bottom-3 left-3 z-35 flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/95 dark:bg-[#111a2e]/95 backdrop-blur-md border border-slate-200 dark:border-slate-700 shadow-lg text-xs font-bold cursor-pointer hover:border-amber-500"
              title="فتح شريط الشرائح"
            >
              <Presentation className="w-3.5 h-3.5 text-amber-500" />
              <span>الشرائح</span>
              <span className="font-mono tabular-nums text-sky-500">
                {activePageIdx + 1}/{project.pages.length}
              </span>
              <ChevronUp className="w-3.5 h-3.5 text-slate-400" />
            </button>
          )}
        </div>
      </div>

      {/* Collapsible Bottom PowerPoint-Style Slide Strip */}
      {!presentationMode && slideStripOpen && (
        <div className="shrink-0 bg-white dark:bg-[#111a2e] border-t border-slate-200 dark:border-slate-800 px-3 py-1.5 flex items-center gap-2 overflow-x-auto studio-scroll z-30">
          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              disabled={activePageIdx === 0}
              onClick={() =>
                onUpdateProject({
                  ...project,
                  activePageIndex: activePageIdx - 1,
                })
              }
              className="p-1.5 rounded-lg bg-slate-100 dark:bg-[#1b2742] hover:bg-slate-200 dark:hover:bg-[#243456] disabled:opacity-35 cursor-pointer disabled:cursor-default"
              title="الشريحة السابقة"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              disabled={activePageIdx >= project.pages.length - 1}
              onClick={() =>
                onUpdateProject({
                  ...project,
                  activePageIndex: activePageIdx + 1,
                })
              }
              className="p-1.5 rounded-lg bg-slate-100 dark:bg-[#1b2742] hover:bg-slate-200 dark:hover:bg-[#243456] disabled:opacity-35 cursor-pointer disabled:cursor-default"
              title="الشريحة التالية"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto studio-scroll flex-1 py-0.5">
            {project.pages.map((pg, idx) => {
              const isAct = idx === activePageIdx;
              return (
                <button
                  key={pg.id}
                  type="button"
                  onClick={() =>
                    onUpdateProject({ ...project, activePageIndex: idx })
                  }
                  className={`flex items-center gap-1.5 px-2.5 py-1 rounded-xl border text-xs font-bold whitespace-nowrap cursor-pointer transition-colors shrink-0 ${
                    isAct
                      ? 'bg-amber-500 text-slate-950 border-amber-400 shadow-xs'
                      : 'bg-slate-100 dark:bg-[#1b2742] border-slate-200 dark:border-slate-700 hover:border-sky-400'
                  }`}
                >
                  <span className="font-mono tabular-nums text-[11px] opacity-80">
                    {idx + 1}
                  </span>
                  <span className="max-w-[110px] truncate">{pg.title}</span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            {stepRevealActive && pageMaxStep > 0 && (
              <div className="flex items-center gap-1 bg-emerald-500/10 border border-emerald-500/35 rounded-xl px-1.5 py-1">
                <button
                  type="button"
                  disabled={currentRevealStep <= 0}
                  onClick={() => setCurrentPageRevealStep(0)}
                  className="p-1 rounded-lg hover:bg-emerald-500/20 disabled:opacity-35 cursor-pointer"
                  title="إخفاء الكل والبدء من الصفر"
                >
                  <RotateCcw className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                </button>
                <button
                  type="button"
                  disabled={currentRevealStep <= 0}
                  onClick={() => setCurrentPageRevealStep(currentRevealStep - 1)}
                  className="px-2 py-0.5 rounded-lg bg-white dark:bg-slate-800 text-xs font-bold disabled:opacity-35 cursor-pointer"
                  title="إخفاء خطوة"
                >
                  -
                </button>
                <button
                  type="button"
                  disabled={currentRevealStep >= pageMaxStep}
                  onClick={() => setCurrentPageRevealStep(currentRevealStep + 1)}
                  className="px-2.5 py-0.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 disabled:opacity-35 text-white text-xs font-extrabold cursor-pointer whitespace-nowrap"
                  title="إظهار العنصر التالي شوي شوي"
                >
                  التالي ({currentRevealStep}/{pageMaxStep})
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setCurrentPageRevealStep(
                      currentRevealStep >= pageMaxStep ? 0 : pageMaxStep
                    )
                  }
                  className="px-2 py-0.5 rounded-lg bg-white dark:bg-slate-800 text-[11px] font-bold cursor-pointer whitespace-nowrap"
                >
                  {currentRevealStep >= pageMaxStep ? 'إخفاء' : 'إظهار الكل'}
                </button>
              </div>
            )}

            <button
              type="button"
              onClick={() => {
                const nextPg = createPageFromTemplate(
                  project.template,
                  `الشريحة ${project.pages.length + 1}`
                );
                commitPages((pages) => ({
                  pages: [...pages, nextPg],
                  activePageIndex: pages.length,
                }));
              }}
              className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-extrabold whitespace-nowrap cursor-pointer"
              title="إضافة شريحة جديدة"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>شريحة جديدة</span>
            </button>

            <button
              type="button"
              onClick={() => {
                const propPg = createPageFromTemplate(
                  'proportion',
                  project.title || `التناسب ${project.pages.length + 1}`
                );
                commitPages((pages) => ({
                  pages: [...pages, propPg],
                  activePageIndex: pages.length,
                }));
              }}
              className="hidden sm:flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-[#111a2e] text-amber-400 border border-amber-500/40 hover:bg-[#1e293b] text-xs font-bold whitespace-nowrap cursor-pointer"
              title="إضافة شريحة بتصميم سبورة التناسب"
            >
              <span>+ شريحة التناسب</span>
            </button>

            <button
              type="button"
              onClick={() => {
                const titleSlide: BoardPage = {
                  ...createPageFromTemplate('white', 'شريحة عنوان'),
                  elements: [
                    {
                      id: makeId('txt'),
                      type: 'text',
                      x: 240,
                      y: 220,
                      width: 1120,
                      height: 120,
                      rotation: 0,
                      html: 'عنوان الشريحة أو الدرس',
                      fontSize: 44,
                      fontFamily: 'display',
                      color: '#0f172a',
                      bgColor: 'transparent',
                      borderColor: 'transparent',
                      align: 'center',
                      dir: 'rtl',
                      bold: true,
                      step: 0,
                    },
                    {
                      id: makeId('txt'),
                      type: 'text',
                      x: 340,
                      y: 365,
                      width: 920,
                      height: 90,
                      rotation: 0,
                      html: 'الأفكار الرئيسية / التمهيد والأهداف',
                      fontSize: 26,
                      fontFamily: 'sans',
                      color: '#475569',
                      bgColor: '#f1f5f9',
                      borderColor: '#cbd5e1',
                      align: 'center',
                      dir: 'rtl',
                      step: 0,
                    },
                  ],
                };
                commitPages((pages) => ({
                  pages: [...pages, titleSlide],
                  activePageIndex: pages.length,
                }));
              }}
              className="hidden sm:flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-slate-100 dark:bg-[#1b2742] hover:bg-slate-200 dark:hover:bg-[#243456] text-xs font-bold whitespace-nowrap cursor-pointer"
              title="إضافة شريحة عنوان جاهزة"
            >
              <span>+ شريحة عنوان</span>
            </button>

            <button
              type="button"
              onClick={() => setPptxModalOpen(true)}
              className="hidden md:flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-sky-600/15 hover:bg-sky-600 hover:text-white text-sky-600 dark:text-sky-400 text-xs font-bold whitespace-nowrap cursor-pointer"
              title="استيراد شرائح من ملف PowerPoint"
            >
              <Presentation className="w-3.5 h-3.5" />
              <span>استيراد PPTX</span>
            </button>

            <button
              type="button"
              onClick={() => setSlideStripOpen(false)}
              className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 dark:text-slate-400 cursor-pointer"
              title="إغلاق شريط الشرائح"
              aria-label="إغلاق شريط الشرائح"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Measuring Tools Overlays */}
      <RulerWidget
        state={ruler}
        onChange={(p) => setRuler((prev) => ({ ...prev, ...p }))}
        onClose={() => setRuler((prev) => ({ ...prev, visible: false }))}
      />
      <ProtractorWidget
        state={protractor}
        onChange={(p) => setProtractor((prev) => ({ ...prev, ...p }))}
        onClose={() => setProtractor((prev) => ({ ...prev, visible: false }))}
      />

      {/* Teacher Timer & Calculator */}
      <TeacherGadgets
        showTimer={showTimer}
        onCloseTimer={() => setShowTimer(false)}
        showCalc={showCalc}
        onCloseCalc={() => setShowCalc(false)}
      />

      {/* Recording Studio Panel */}
      <RecordingStudioPanel
        open={recPanelOpen}
        onClose={() => setRecPanelOpen(false)}
        recordSource={recordSource}
        onChangeRecordSource={setRecordSource}
        quality={recQuality}
        onChangeQuality={setRecQuality}
        countdownSec={recCountdownSec}
        onChangeCountdownSec={setRecCountdownSec}
        isRecording={isRecording}
        isPaused={isPaused}
        elapsedSec={recSeconds}
        micMuted={micMuted}
        onToggleMicMute={toggleMicMute}
        onStartRecord={startRecording}
        onPauseResume={togglePauseResume}
        onStopRecord={stopRecording}
        cameraConfig={cameraConfig}
        onToggleCamera={() => toggleCamera()}
        onUpdateCameraConfig={(p) => setCameraConfig((c) => ({ ...c, ...p }))}
        onSwitchCameraFacing={() =>
          toggleCamera(cameraConfig.facing === 'user' ? 'environment' : 'user')
        }
        onOpenVideosLibrary={onOpenVideosLibrary}
        videosCount={videosCount}
        cleanRecordMode={cleanRecordMode}
        onToggleCleanRecordMode={() => setCleanRecordMode((v) => !v)}
        onOpenPptxImport={() => {
          setRecPanelOpen(false);
          setPptxModalOpen(true);
        }}
      />

      {/* Equation Editor Modal */}
      {equationModal.open && (
        <EquationEditorModal
          initialLatex={equationModal.latex}
          initialColor={
            equationModal.color ??
            (page.background === 'dark' && color === '#0f172a' ? '#38bdf8' : color)
          }
          initialSize={equationModal.size ?? 36}
          initialBgColor={equationModal.bgColor ?? 'transparent'}
          onSave={(latex, eqColor, eqSize, eqBg) => {
            if (equationModal.editId) {
              updateElement(equationModal.editId, {
                latex,
                color: eqColor,
                fontSize: eqSize,
                bgColor: eqBg,
              });
            } else {
              const center = clientToBoard(
                (viewportRef.current?.clientWidth || 1000) / 2,
                (viewportRef.current?.clientHeight || 600) / 2
              );
              const el: EquationBoardElement = {
                id: makeId('eq'),
                type: 'equation',
                x: Math.round(center.x - 210),
                y: Math.round(center.y - 55),
                width: 420,
                height: 110,
                rotation: 0,
                latex,
                color: eqColor,
                fontSize: eqSize,
                bgColor: eqBg,
                step: 0,
              };
              commitPages((pages, idx) => ({
                pages: pages.map((pg, i) =>
                  i === idx ? { ...pg, elements: [...pg.elements, el] } : pg
                ),
              }));
              setSelectedIds([el.id]);
              setTool('select');
            }
          }}
          onClose={() => setEquationModal({ open: false })}
        />
      )}

      {/* PDF Import Modal */}
      {pdfModalOpen && (
        <React.Suspense fallback={null}>
          <PdfImportModal
            existingPdfs={media.filter((m) => m.kind === 'pdf')}
            onInsertPages={(pages) => {
              pages.forEach((p, idx) => {
                insertImageData(p.dataUrl, p.width, p.height, p.name, idx);
              });
              onToast(`تم إدراج ${pages.length} صفحة على السبورة`, 'success');
            }}
            onSaveMediaAsset={onAddMedia}
            onClose={() => setPdfModalOpen(false)}
          />
        </React.Suspense>
      )}

      {/* Media Library Modal */}
      {mediaModalOpen && (
        <MediaLibraryModal
          media={media}
          onAddAsset={onAddMedia}
          onDeleteAsset={onDeleteMedia}
          onInsertImage={(asset) =>
            insertImageData(asset.dataUrl, 480, 340, asset.name)
          }
          onOpenPdf={() => setPdfModalOpen(true)}
          onClose={() => setMediaModalOpen(false)}
        />
      )}

      {/* Clear Board Confirmation Modal */}
      {clearConfirmOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/65 flex items-center justify-center p-4"
          onClick={() => setClearConfirmOpen(false)}
        >
          <div
            className="w-full max-w-sm rounded-2xl bg-white dark:bg-[#111a2e] border border-slate-200 dark:border-slate-700 p-5 space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-sm font-bold text-red-500">
              مسح محتويات هذه الصفحة؟
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-300">
              سيتم مسح جميع الخطوط والعناصر في الصفحة الحالية. يمكنك التراجع بزر Undo إذا رغبت.
            </p>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setClearConfirmOpen(false)}
                className="px-3.5 py-2 rounded-xl bg-slate-200 dark:bg-slate-800 text-xs font-semibold cursor-pointer"
              >
                إلغاء
              </button>
              <button
                type="button"
                onClick={() => {
                  updateCurrentPage({ elements: [], strokes: [] });
                  setClearConfirmOpen(false);
                }}
                className="px-4 py-2 rounded-xl bg-red-600 text-white text-xs font-extrabold cursor-pointer"
              >
                تأكيد المسح
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Export PDF Dialog */}
      {pdfExportOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/65 flex items-center justify-center p-4"
          onClick={() => setPdfExportOpen(false)}
        >
          <div
            className="w-full max-w-md rounded-2xl bg-white dark:bg-[#111a2e] border border-slate-200 dark:border-slate-700 p-5 space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-base font-bold font-display">
              تصدير الدرس إلى ملف PDF
            </h3>
            <div className="space-y-3 text-xs">
              <div>
                <label className="block font-semibold mb-1">نطاق التصدير</label>
                <select
                  value={pdfScope}
                  onChange={(e) =>
                    setPdfScope(e.target.value as 'current' | 'all')
                  }
                  className="w-full rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 px-3 py-2 cursor-pointer"
                >
                  <option value="all">
                    جميع صفحات الدرس ({project.pages.length})
                  </option>
                  <option value="current">الصفحة الحالية فقط</option>
                </select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold mb-1">حجم الورقة</label>
                  <select
                    value={pdfFormat}
                    onChange={(e) =>
                      setPdfFormat(e.target.value as '16x9' | 'a4')
                    }
                    className="w-full rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 px-3 py-2 cursor-pointer"
                  >
                    <option value="16x9">شاشة عريضة 16:9</option>
                    <option value="a4">ورق A4 للطباعة</option>
                  </select>
                </div>
                {pdfFormat === 'a4' && (
                  <div>
                    <label className="block font-semibold mb-1">الاتجاه</label>
                    <select
                      value={pdfOrientation}
                      onChange={(e) =>
                        setPdfOrientation(
                          e.target.value as 'landscape' | 'portrait'
                        )
                      }
                      className="w-full rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 px-3 py-2 cursor-pointer"
                    >
                      <option value="landscape">أفقي</option>
                      <option value="portrait">عمودي</option>
                    </select>
                  </div>
                )}
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setPdfExportOpen(false)}
                className="px-4 py-2 rounded-xl bg-slate-200 dark:bg-slate-800 text-xs font-semibold cursor-pointer"
              >
                إلغاء
              </button>
              <button
                type="button"
                onClick={async () => {
                  setPdfExportOpen(false);
                  try {
                    const res = await exportProjectPdf(project, {
                      scope: pdfScope,
                      orientation: pdfOrientation,
                      format: pdfFormat,
                    });
                    onToast(
                      res.native
                        ? res.shared
                          ? 'تم فتح نافذة حفظ ومشاركة ملف PDF'
                          : `تم حفظ ملف PDF في: ${res.path}`
                        : 'تم تصدير وتنزيل ملف PDF بنجاح',
                      'success'
                    );
                  } catch (err) {
                    onToast(
                      err instanceof Error ? err.message : 'تعذر تصدير ملف PDF',
                      'error'
                    );
                  }
                }}
                className="flex items-center gap-1.5 px-5 py-2 rounded-xl bg-amber-500 text-slate-950 text-xs font-extrabold cursor-pointer"
              >
                <Check className="w-4 h-4" />
                <span>تصدير وحفظ PDF</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* PowerPoint Import Modal */}
      {pptxModalOpen && (
        <React.Suspense fallback={null}>
          <PptxImportModal
            mode="board"
            onAppendSlidesToLesson={(slides) => {
              commitPages((pages) => ({
                pages: [...pages, ...slides],
                activePageIndex: pages.length,
              }));
              onToast(`تمت إضافة ${slides.length} شريحة PowerPoint إلى الدرس`, 'success');
            }}
            onCreateProjectFromSlides={(title, slides) => {
              onCreateProjectFromPptx(title, slides);
            }}
            onClose={() => setPptxModalOpen(false)}
          />
        </React.Suspense>
      )}

      {/* Export PowerPoint (.pptx) Dialog */}
      {pptxExportOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/65 flex items-center justify-center p-4"
          onClick={() => setPptxExportOpen(false)}
        >
          <div
            className="w-full max-w-md rounded-2xl bg-white dark:bg-[#111a2e] border border-slate-200 dark:border-slate-700 p-5 space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-2">
              <Presentation className="w-5 h-5 text-amber-500" />
              <h3 className="text-base font-bold font-display">
                تصدير الدرس إلى PowerPoint (.pptx)
              </h3>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              سيتم تصدير النصوص، الصور، الأشكال الهندسية، المعادلات، والكتابة اليدوية كشرائح عرض PowerPoint 16:9 جاهزة للتشغيل والتعديل.
            </p>
            <div className="text-xs">
              <label className="block font-semibold mb-1">نطاق التصدير</label>
              <select
                value={pptxScope}
                onChange={(e) =>
                  setPptxScope(e.target.value as 'current' | 'all')
                }
                className="w-full rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 px-3 py-2 cursor-pointer"
              >
                <option value="all">
                  جميع شرائح الدرس ({project.pages.length})
                </option>
                <option value="current">الشريحة الحالية فقط</option>
              </select>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setPptxExportOpen(false)}
                className="px-4 py-2 rounded-xl bg-slate-200 dark:bg-slate-800 text-xs font-semibold cursor-pointer"
              >
                إلغاء
              </button>
              <button
                type="button"
                onClick={async () => {
                  setPptxExportOpen(false);
                  try {
                    const { exportProjectPptx } = await import('../../pptx/pptxEngine');
                    const res = await exportProjectPptx(project, { scope: pptxScope });
                    onToast(
                      res.native
                        ? res.shared
                          ? 'تم فتح نافذة حفظ ومشاركة PowerPoint'
                          : `تم حفظ عرض PowerPoint في: ${res.path}`
                        : 'تم تصدير وتنزيل عرض PowerPoint (.pptx) بنجاح',
                      'success'
                    );
                  } catch (err) {
                    onToast(
                      err instanceof Error ? err.message : 'تعذر تصدير ملف PowerPoint',
                      'error'
                    );
                  }
                }}
                className="flex items-center gap-1.5 px-5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-extrabold cursor-pointer"
              >
                <Check className="w-4 h-4" />
                <span>تصدير وحفظ PPTX</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
