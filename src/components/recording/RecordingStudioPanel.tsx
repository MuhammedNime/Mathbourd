import React from 'react';
import {
  CircleDot,
  Pause,
  Play,
  Square,
  Mic,
  MicOff,
  Video,
  VideoOff,
  RefreshCw,
  Circle,
  RectangleHorizontal,
  Maximize2,
  X,
  Film,
  Presentation,
  EyeOff,
  Timer,
} from 'lucide-react';
import { CameraOverlayConfig } from '../../types/studio';

interface RecordingStudioPanelProps {
  open: boolean;
  onClose: () => void;
  recordSource: 'board' | 'screen';
  onChangeRecordSource: (s: 'board' | 'screen') => void;
  quality: '720p' | '1080p';
  onChangeQuality: (q: '720p' | '1080p') => void;
  countdownSec: 0 | 3 | 5;
  onChangeCountdownSec: (sec: 0 | 3 | 5) => void;
  isRecording: boolean;
  isPaused: boolean;
  elapsedSec: number;
  micMuted: boolean;
  onToggleMicMute: () => void;
  onStartRecord: () => void;
  onPauseResume: () => void;
  onStopRecord: () => void;
  cameraConfig: CameraOverlayConfig;
  onToggleCamera: () => void;
  onUpdateCameraConfig: (patch: Partial<CameraOverlayConfig>) => void;
  onSwitchCameraFacing: () => void;
  onOpenVideosLibrary: () => void;
  videosCount: number;
  cleanRecordMode: boolean;
  onToggleCleanRecordMode: () => void;
  onOpenPptxImport: () => void;
}

function fmt(sec: number): string {
  const h = Math.floor(sec / 3600);
  const m = Math.floor((sec % 3600) / 60)
    .toString()
    .padStart(2, '0');
  const s = (sec % 60).toString().padStart(2, '0');
  return h > 0 ? `${h}:${m}:${s}` : `${m}:${s}`;
}

export const RecordingStudioPanel: React.FC<RecordingStudioPanelProps> = ({
  open,
  onClose,
  recordSource,
  onChangeRecordSource,
  quality,
  onChangeQuality,
  countdownSec,
  onChangeCountdownSec,
  isRecording,
  isPaused,
  elapsedSec,
  micMuted,
  onToggleMicMute,
  onStartRecord,
  onPauseResume,
  onStopRecord,
  cameraConfig,
  onToggleCamera,
  onUpdateCameraConfig,
  onSwitchCameraFacing,
  onOpenVideosLibrary,
  videosCount,
  cleanRecordMode,
  onToggleCleanRecordMode,
  onOpenPptxImport,
}) => {
  if (!open) return null;

  const canDisplayMedia =
    typeof navigator !== 'undefined' &&
    Boolean(navigator.mediaDevices?.getDisplayMedia);
  const canRecordVideo = typeof MediaRecorder !== 'undefined';

  return (
    <div
      dir="rtl"
      onPointerDown={(e) => e.stopPropagation()}
      className="fixed bottom-4 left-4 z-[60] w-[348px] max-w-[94vw] max-h-[86vh] overflow-y-auto studio-scroll rounded-2xl bg-white/95 dark:bg-[#111a2e]/95 backdrop-blur-md border border-slate-200 dark:border-slate-700 shadow-2xl p-4 text-slate-900 dark:text-slate-100 space-y-3.5"
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          {isRecording && (
            <span
              className={`w-2.5 h-2.5 rounded-full ${
                isPaused ? 'bg-amber-500' : 'bg-red-500 animate-pulse'
              }`}
            />
          )}
          <span className="text-sm font-extrabold font-display">
            استوديو تسجيل الدرس (16:9)
          </span>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="p-1 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-800 cursor-pointer"
          title="تصغير لوحة التسجيل"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {!canRecordVideo && (
        <div className="rounded-xl bg-red-500/15 border border-red-500/40 px-3 py-2 text-[11px] font-bold text-red-600 dark:text-red-300">
          هذا المتصفح لا يدعم تسجيل الفيديو المباشر (MediaRecorder). استخدم متصفح Chrome حديثاً أو تطبيق الأندرويد.
        </div>
      )}

      {/* Live Timer & State */}
      <div className="flex items-center justify-between px-3 py-2 rounded-xl bg-slate-100 dark:bg-[#0b1220] border border-slate-200 dark:border-slate-800">
        <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
          {isRecording
            ? isPaused
              ? 'التسجيل متوقف مؤقتاً'
              : 'جاري التسجيل الآن'
            : 'جاهز للتسجيل'}
        </span>
        <span className="font-mono tabular-nums text-lg font-bold text-amber-500">
          {fmt(elapsedSec)}
        </span>
      </div>

      {/* Recording Controls */}
      <div className="flex items-center gap-2">
        {!isRecording ? (
          <button
            type="button"
            onClick={onStartRecord}
            className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs font-extrabold cursor-pointer transition-colors"
          >
            <CircleDot className="w-4 h-4" />
            <span>
              {countdownSec === 0
                ? 'بدء التسجيل فوراً'
                : `بدء التسجيل (${countdownSec} ث)`}
            </span>
          </button>
        ) : (
          <>
            <button
              type="button"
              onClick={onPauseResume}
              className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-extrabold cursor-pointer"
            >
              {isPaused ? (
                <>
                  <Play className="w-4 h-4" />
                  <span>استكمال</span>
                </>
              ) : (
                <>
                  <Pause className="w-4 h-4" />
                  <span>إيقاف مؤقت</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={onStopRecord}
              className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-extrabold cursor-pointer"
            >
              <Square className="w-4 h-4 fill-current text-red-400" />
              <span>إنهاء وحفظ</span>
            </button>
          </>
        )}

        <button
          type="button"
          onClick={onToggleMicMute}
          className={`p-2.5 rounded-xl border cursor-pointer ${
            micMuted
              ? 'bg-red-500/15 border-red-500/50 text-red-500'
              : 'bg-slate-100 dark:bg-slate-800 border-slate-300 dark:border-slate-700 text-sky-500'
          }`}
          title={micMuted ? 'إلغاء كتم الميكروفون' : 'كتم الميكروفون'}
        >
          {micMuted ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
        </button>
      </div>

      {/* Countdown Selector */}
      <div className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-xs">
        <span className="flex items-center gap-1.5 font-semibold">
          <Timer className="w-3.5 h-3.5 text-amber-500" />
          <span>مؤقت بدء التسجيل</span>
        </span>
        <div className="flex items-center gap-1">
          {([0, 3, 5] as const).map((sec) => (
            <button
              key={sec}
              type="button"
              disabled={isRecording}
              onClick={() => onChangeCountdownSec(sec)}
              className={`px-2 py-1 rounded-lg text-[11px] font-bold cursor-pointer disabled:opacity-50 ${
                countdownSec === sec
                  ? 'bg-amber-500 text-slate-950'
                  : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300'
              }`}
            >
              {sec === 0 ? 'فوري' : `${sec}ث`}
            </button>
          ))}
        </div>
      </div>

      {/* Mode & Quality (disabled while recording) */}
      <div className="grid grid-cols-2 gap-2 text-xs">
        <div>
          <label className="block text-[11px] text-slate-500 dark:text-slate-400 mb-1">
            مصدر الفيديو
          </label>
          <select
            disabled={isRecording}
            value={recordSource}
            onChange={(e) =>
              onChangeRecordSource(e.target.value as 'board' | 'screen')
            }
            className="w-full rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 px-2 py-1.5 text-xs disabled:opacity-50 cursor-pointer"
          >
            <option value="board">السبورة + الكاميرا (للتّابلت)</option>
            {canDisplayMedia && <option value="screen">تسجيل الشاشة الكاملة</option>}
          </select>
        </div>

        <div>
          <label className="block text-[11px] text-slate-500 dark:text-slate-400 mb-1">
            جودة التصدير (16:9)
          </label>
          <select
            disabled={isRecording}
            value={quality}
            onChange={(e) => onChangeQuality(e.target.value as '720p' | '1080p')}
            className="w-full rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 px-2 py-1.5 text-xs font-mono disabled:opacity-50 cursor-pointer"
          >
            <option value="720p">720p HD</option>
            <option value="1080p">1080p Full HD</option>
          </select>
        </div>
      </div>

      {/* PowerPoint & Clean Recording Shortcuts */}
      <div className="space-y-1.5 text-xs">
        <label className="flex items-center justify-between px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
          <span className="flex items-center gap-1.5 font-semibold">
            <EyeOff className="w-3.5 h-3.5 text-sky-500" />
            <span>شريط القلم الحر (مخفي عن الفيديو)</span>
          </span>
          <input
            type="checkbox"
            checked={cleanRecordMode}
            onChange={onToggleCleanRecordMode}
            className="accent-amber-500 w-4 h-4"
          />
        </label>

        {!isRecording && (
          <button
            type="button"
            onClick={onOpenPptxImport}
            className="w-full flex items-center justify-center gap-2 py-2 rounded-xl bg-sky-600/15 hover:bg-sky-600 hover:text-white text-sky-600 dark:text-sky-400 font-bold cursor-pointer transition-colors"
          >
            <Presentation className="w-4 h-4" />
            <span>استيراد شرائح PowerPoint للتسجيل</span>
          </button>
        )}
      </div>

      {/* Camera PIP Controls */}
      <div className="pt-2 border-t border-slate-200 dark:border-slate-800 space-y-2">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-xs font-bold block">كاميرا المعلم</span>
            {cameraConfig.active && (
              <span className="text-[10px] text-slate-500 dark:text-slate-400">
                اسحب إطار الكاميرا بالسبورة لوضعه في أي مكان
              </span>
            )}
          </div>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={onToggleCamera}
              className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer ${
                cameraConfig.active
                  ? 'bg-sky-600 text-white'
                  : 'bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
              }`}
            >
              {cameraConfig.active ? (
                <>
                  <Video className="w-3.5 h-3.5" />
                  <span>مفعّلة</span>
                </>
              ) : (
                <>
                  <VideoOff className="w-3.5 h-3.5" />
                  <span>تشغيل</span>
                </>
              )}
            </button>

            {cameraConfig.active && (
              <button
                type="button"
                onClick={onSwitchCameraFacing}
                className="p-1.5 rounded-lg bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 cursor-pointer"
                title="تبديل الكاميرا الأمامية / الخلفية"
              >
                <RefreshCw className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {cameraConfig.active && (
          <div className="flex items-center justify-between gap-1.5 text-[11px]">
            <button
              type="button"
              onClick={() => {
                const order: CameraOverlayConfig['corner'][] = [
                  'bottom-left',
                  'bottom-right',
                  'top-left',
                  'top-right',
                ];
                const next =
                  order[(order.indexOf(cameraConfig.corner) + 1) % order.length];
                onUpdateCameraConfig({
                  corner: next,
                  xPct: undefined,
                  yPct: undefined,
                });
              }}
              className="flex items-center gap-1 px-2 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 cursor-pointer"
            >
              <Maximize2 className="w-3 h-3" />
              <span>تغيير الزاوية</span>
            </button>

            <button
              type="button"
              onClick={() =>
                onUpdateCameraConfig({
                  shape: cameraConfig.shape === 'rect' ? 'circle' : 'rect',
                })
              }
              className="flex items-center gap-1 px-2 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 cursor-pointer"
            >
              {cameraConfig.shape === 'rect' ? (
                <Circle className="w-3 h-3" />
              ) : (
                <RectangleHorizontal className="w-3 h-3" />
              )}
              <span>{cameraConfig.shape === 'rect' ? 'دائري' : 'مستطيل'}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                const sizes: CameraOverlayConfig['size'][] = ['sm', 'md', 'lg'];
                const next =
                  sizes[(sizes.indexOf(cameraConfig.size) + 1) % sizes.length];
                onUpdateCameraConfig({ size: next });
              }}
              className="px-2 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 cursor-pointer"
            >
              الحجم: {cameraConfig.size === 'sm' ? 'صغير' : cameraConfig.size === 'md' ? 'وسط' : 'كبير'}
            </button>
          </div>
        )}
      </div>

      {/* Videos Library Link */}
      <button
        type="button"
        onClick={onOpenVideosLibrary}
        className="w-full flex items-center justify-between px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800/90 hover:bg-slate-200 dark:hover:bg-slate-800 text-xs font-bold cursor-pointer transition-colors"
      >
        <span className="flex items-center gap-2">
          <Film className="w-4 h-4 text-amber-500" />
          <span>استوديو الفيديو والتصدير للنشر</span>
        </span>
        <span className="font-mono tabular-nums text-sky-500">
          {videosCount}
        </span>
      </button>
    </div>
  );
};
