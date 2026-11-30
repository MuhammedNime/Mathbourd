import React, { useEffect, useState } from 'react';
import {
  Download,
  Film,
  Pencil,
  Share2,
  Trash2,
  X,
  Check,
  Loader2,
} from 'lucide-react';
import { RecordedVideo } from '../../types/studio';
import { saveBlobSmart, shareBlobSmart } from '../../utils/nativeSave';

interface VideosLibraryModalProps {
  videos: RecordedVideo[];
  onRenameVideo: (id: string, title: string) => void;
  onDeleteVideo: (id: string) => void;
  onToast?: (text: string, tone?: 'info' | 'success' | 'error') => void;
  onClose: () => void;
}

function fmtDuration(sec: number): string {
  const m = Math.floor(sec / 60)
    .toString()
    .padStart(2, '0');
  const s = (sec % 60).toString().padStart(2, '0');
  return `${m}:${s}`;
}

export const VideosLibraryModal: React.FC<VideosLibraryModalProps> = ({
  videos,
  onRenameVideo,
  onDeleteVideo,
  onToast,
  onClose,
}) => {
  const [selectedId, setSelectedId] = useState<string | null>(
    videos[0]?.id ?? null
  );
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draftTitle, setDraftTitle] = useState('');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [busyAction, setBusyAction] = useState<'download' | 'share' | null>(null);

  useEffect(() => {
    if (videos.length > 0 && (!selectedId || !videos.some((v) => v.id === selectedId))) {
      setSelectedId(videos[0].id);
    }
  }, [videos, selectedId]);

  const selected = videos.find((v) => v.id === selectedId) ?? videos[0] ?? null;

  useEffect(() => {
    if (!selected) {
      setVideoUrl(null);
      return;
    }
    const url = URL.createObjectURL(selected.blob);
    setVideoUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [selected?.id]);

  const extFor = (mime: string) => (mime.includes('mp4') ? 'mp4' : 'webm');

  const handleDownload = async (v: RecordedVideo) => {
    if (busyAction) return;
    setBusyAction('download');
    try {
      if (!v.blob || v.blob.size === 0) {
        onToast?.('ملف الفيديو فارغ ولا يمكن تنزيله', 'error');
        return;
      }
      const safeTitle = (v.title || 'math_lesson').replace(
        /[^\u0600-\u06FFa-zA-Z0-9_-]/g,
        '_'
      );
      const res = await saveBlobSmart(
        v.blob,
        `${safeTitle}.${extFor(v.mimeType)}`,
        v.mimeType || 'video/webm'
      );
      if (res.native) {
        onToast?.(
          res.shared
            ? 'تم فتح نافذة الحفظ والمشاركة للفيديو'
            : `تم حفظ الفيديو في الجهاز: ${res.path}`,
          'success'
        );
      } else {
        onToast?.(`بدأ تنزيل الفيديو: ${res.path || safeTitle}`, 'success');
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'تعذر تصدير الفيديو';
      onToast?.(msg, 'error');
    } finally {
      setBusyAction(null);
    }
  };

  const handleShare = async (v: RecordedVideo) => {
    if (busyAction) return;
    setBusyAction('share');
    try {
      if (!v.blob || v.blob.size === 0) {
        onToast?.('ملف الفيديو فارغ ولا يمكن مشاركته', 'error');
        return;
      }
      const safeTitle = (v.title || 'math_lesson').replace(
        /[^\u0600-\u06FFa-zA-Z0-9_-]/g,
        '_'
      );
      const res = await shareBlobSmart(
        v.blob,
        `${safeTitle}.${extFor(v.mimeType)}`,
        v.mimeType || 'video/webm',
        v.title
      );
      onToast?.(
        res.shared ? 'تمت مشاركة الفيديو بنجاح' : 'تم حفظ الفيديو على الجهاز',
        'success'
      );
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'تعذر مشاركة الفيديو';
      onToast?.(msg, 'error');
    } finally {
      setBusyAction(null);
    }
  };

  return (
    <div
      dir="rtl"
      className="fixed inset-0 z-[75] bg-black/75 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-5xl max-h-[90vh] flex flex-col rounded-2xl bg-white dark:bg-[#111a2e] border border-slate-200 dark:border-slate-700 shadow-2xl overflow-hidden text-slate-900 dark:text-slate-100"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-2.5">
            <Film className="w-5 h-5 text-amber-500" />
            <div>
              <h2 className="text-base font-bold font-display">
                الفيديوهات المسجلة وتجهيز النشر (YouTube 16:9)
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                معاينة الدروس المسجلة، إعادة التسمية، التنزيل إلى الجهاز أو المشاركة المباشرة
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {videos.length === 0 ? (
          <div className="py-20 text-center text-sm text-slate-500 dark:text-slate-400">
            لا توجد دروس مسجلة بعد. افتح أي درس واضغط على زر «تسجيل» لإنشاء فيديو 16:9 جاهز للنشر.
          </div>
        ) : (
          <div className="flex-1 grid grid-cols-1 lg:grid-cols-3 min-h-0 overflow-hidden">
            {/* Video Preview Player */}
            <div className="lg:col-span-2 p-5 flex flex-col gap-3 bg-slate-50 dark:bg-[#0b1220] border-b lg:border-b-0 lg:border-l border-slate-200 dark:border-slate-800 overflow-y-auto studio-scroll">
              {selected && videoUrl && (
                <>
                  <div className="aspect-video w-full rounded-xl overflow-hidden bg-black shadow-lg">
                    <video
                      src={videoUrl}
                      controls
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <div className="text-sm font-bold">{selected.title}</div>
                      <div className="text-xs text-slate-500 dark:text-slate-400 font-mono tabular-nums mt-0.5">
                        {selected.width}×{selected.height} (16:9) · المدة{' '}
                        {fmtDuration(selected.durationSec)} ·{' '}
                        {(selected.blob.size / (1024 * 1024)).toFixed(2)} MB
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        disabled={busyAction !== null}
                        onClick={() => handleDownload(selected)}
                        className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 disabled:opacity-60 text-slate-950 text-xs font-extrabold cursor-pointer"
                      >
                        {busyAction === 'download' ? (
                          <Loader2 className="w-4 h-4 animate-spin" />
                        ) : (
                          <Download className="w-4 h-4" />
                        )}
                        <span>
                          {busyAction === 'download'
                            ? 'جاري الحفظ...'
                            : `تنزيل وحفظ (.${extFor(selected.mimeType)})`}
                        </span>
                      </button>
                      <button
                        type="button"
                        disabled={busyAction !== null}
                        onClick={() => handleShare(selected)}
                        className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-sky-600 hover:bg-sky-500 disabled:opacity-60 text-white text-xs font-bold cursor-pointer"
                      >
                        {busyAction === 'share' ? (
                          <Loader2 className="w-4 h-4 animate-spin" />
                        ) : (
                          <Share2 className="w-4 h-4" />
                        )}
                        <span>مشاركة</span>
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Video List */}
            <div className="p-4 overflow-y-auto studio-scroll space-y-2.5">
              {videos.map((v) => {
                const isSel = selected?.id === v.id;
                return (
                  <div
                    key={v.id}
                    onClick={() => setSelectedId(v.id)}
                    className={`rounded-xl p-3 border cursor-pointer transition-colors ${
                      isSel
                        ? 'border-amber-500 bg-amber-500/10'
                        : 'border-slate-200 dark:border-slate-800 hover:border-slate-400 dark:hover:border-slate-600'
                    }`}
                  >
                    {editingId === v.id ? (
                      <div
                        className="flex items-center gap-1.5"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <input
                          type="text"
                          value={draftTitle}
                          onChange={(e) => setDraftTitle(e.target.value)}
                          className="flex-1 rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 px-2 py-1 text-xs"
                        />
                        <button
                          type="button"
                          onClick={() => {
                            if (draftTitle.trim()) {
                              onRenameVideo(v.id, draftTitle.trim());
                            }
                            setEditingId(null);
                          }}
                          className="p-1.5 rounded-lg bg-emerald-600 text-white cursor-pointer"
                        >
                          <Check className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ) : (
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <div className="text-xs font-bold truncate">
                            {v.title}
                          </div>
                          <div className="text-[11px] text-slate-500 dark:text-slate-400 font-mono tabular-nums mt-1">
                            {fmtDuration(v.durationSec)} ·{' '}
                            {(v.blob.size / (1024 * 1024)).toFixed(1)} MB ·{' '}
                            {new Date(v.createdAt).toLocaleDateString('ar-EG')}
                          </div>
                        </div>

                        <div
                          className="flex items-center gap-1 shrink-0"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <button
                            type="button"
                            onClick={() => {
                              setEditingId(v.id);
                              setDraftTitle(v.title);
                            }}
                            className="p-1.5 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-800 cursor-pointer"
                            title="تعديل الاسم"
                          >
                            <Pencil className="w-3.5 h-3.5" />
                          </button>

                          {confirmDeleteId === v.id ? (
                            <button
                              type="button"
                              onClick={() => {
                                onDeleteVideo(v.id);
                                setConfirmDeleteId(null);
                              }}
                              className="px-2 py-1 rounded-lg bg-red-600 text-white text-[11px] font-bold cursor-pointer"
                            >
                              تأكيد الحذف
                            </button>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(v.id)}
                              className="p-1.5 rounded-lg hover:bg-red-500/15 text-red-500 cursor-pointer"
                              title="حذف الفيديو"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
