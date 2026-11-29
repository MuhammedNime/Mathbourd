export type BoardBackground =
  | 'white'
  | 'grid'
  | 'lined'
  | 'dots'
  | 'geometry'
  | 'dark';

export type LessonTemplateId =
  | 'proportion'
  | 'white'
  | 'grid'
  | 'lined'
  | 'geometry'
  | 'algebra'
  | 'trig'
  | 'exam'
  | 'exercise'
  | 'title'
  | 'blank';

export type BoardMode = 'infinite' | 'pages';

export type StudioTool =
  | 'select'
  | 'pan'
  | 'pen'
  | 'finePen'
  | 'thickPen'
  | 'highlighter'
  | 'laser'
  | 'eraser'
  | 'eraserObject'
  | 'text'
  | 'equation'
  | 'shape';

export type GeometryKind =
  | 'line'
  | 'ray'
  | 'segment'
  | 'arrow'
  | 'doubleArrow'
  | 'circle'
  | 'arc'
  | 'triangle'
  | 'rightTriangle'
  | 'square'
  | 'rect'
  | 'parallelogram'
  | 'rhombus'
  | 'trapezoid'
  | 'polygon';

export interface InkPoint {
  x: number;
  y: number;
  p: number; // pressure 0.1..1
}

export interface InkStroke {
  id: string;
  tool: 'pen' | 'highlighter';
  color: string;
  width: number;
  opacity: number;
  points: InkPoint[];
  locked?: boolean;
  hidden?: boolean;
}

export interface BaseBoardElement {
  id: string;
  x: number;
  y: number;
  width: number;
  height: number;
  rotation: number;
  locked?: boolean;
  hidden?: boolean;
  step?: number; // progressive reveal order (0 = always visible)
}

export interface TextBoardElement extends BaseBoardElement {
  type: 'text';
  html: string;
  fontSize: number;
  fontFamily: 'sans' | 'display' | 'mono';
  color: string;
  bgColor: string;
  borderColor: string;
  align: 'right' | 'center' | 'left';
  dir: 'rtl' | 'ltr' | 'auto';
  bold?: boolean;
}

export interface EquationBoardElement extends BaseBoardElement {
  type: 'equation';
  latex: string;
  color: string;
  fontSize: number;
  bgColor: string;
}

export interface GeometryBoardElement extends BaseBoardElement {
  type: 'geometry';
  kind: GeometryKind;
  strokeColor: string;
  fillColor: string;
  fillOpacity: number;
  strokeWidth: number;
  /** Custom triangle vertices in local 0..1 normalized coordinates */
  vertices?: [
    { x: number; y: number },
    { x: number; y: number },
    { x: number; y: number }
  ];
  vertexLabels?: [string, string, string];
  showAngles?: boolean;
  showSides?: boolean;
  /** Circle overlays */
  circleFeatures?: {
    center?: boolean;
    radius?: boolean;
    diameter?: boolean;
    chord?: boolean;
    tangent?: boolean;
    label?: string;
  };
  sidesCount?: number; // for polygon
  label?: string;
}

export interface ImageBoardElement extends BaseBoardElement {
  type: 'image';
  src: string;
  opacity: number;
  borderRadius: number;
  crop?: { x: number; y: number; w: number; h: number }; // 0..1 normalized
  sourceName?: string;
}

export type BoardElement =
  | TextBoardElement
  | EquationBoardElement
  | GeometryBoardElement
  | ImageBoardElement;

export interface BoardPage {
  id: string;
  title: string;
  background: BoardBackground;
  customBgColor?: string;
  extraHeight?: number;
  elements: BoardElement[];
  strokes: InkStroke[];
}

export interface ViewportState {
  x: number;
  y: number;
  zoom: number;
}

export interface LessonProject {
  id: string;
  title: string;
  grade: string;
  subject: string;
  unit: string;
  teacher: string;
  folderId: string | null;
  template: LessonTemplateId;
  mode: BoardMode;
  pages: BoardPage[];
  activePageIndex: number;
  viewport: ViewportState;
  thumbnailDataUrl?: string | null;
  createdAt: number;
  updatedAt: number;
}

export interface Folder {
  id: string;
  name: string;
  color: string;
  createdAt: number;
}

export interface MediaAsset {
  id: string;
  name: string;
  kind: 'image' | 'pdf';
  dataUrl: string;
  mimeType: string;
  pageCount?: number;
  createdAt: number;
}

export interface RecordedVideo {
  id: string;
  title: string;
  mimeType: string;
  blob: Blob;
  durationSec: number;
  width: number;
  height: number;
  createdAt: number;
}

export interface MeasuringToolState {
  visible: boolean;
  x: number;
  y: number;
  rotation: number;
  scale: number;
  measureAngle?: number;
  radius?: number;
  angle?: number;
}

export interface ProtractorToolState extends MeasuringToolState {
  measureAngle: number;
}

export interface CompassToolState {
  visible: boolean;
  x: number;
  y: number;
  radius: number;
  angle: number;
  scale: number;
}

export interface CameraOverlayConfig {
  active: boolean;
  facing: 'user' | 'environment';
  corner: 'bottom-left' | 'bottom-right' | 'top-left' | 'top-right';
  shape: 'rect' | 'circle';
  size: 'sm' | 'md' | 'lg';
  mirrored: boolean;
  xPct?: number;
  yPct?: number;
}

export interface AppSettings {
  theme: 'dark' | 'light';
  defaultTeacher: string;
  defaultSubject: string;
  defaultGrade: string;
  palmRejection: boolean;
  stylusOnly: boolean;
  defaultPenColor: string;
  defaultPenWidth: number;
  highlighterOpacity: number;
}

export interface ToastItem {
  id: string;
  text: string;
  tone: 'info' | 'success' | 'error';
}

export interface BackupPayload {
  version: number;
  app: string;
  exportedAt: number;
  projects: LessonProject[];
  folders: Folder[];
  media: MediaAsset[];
  settings?: AppSettings;
}

