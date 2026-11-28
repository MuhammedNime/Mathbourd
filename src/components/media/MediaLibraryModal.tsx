import React, { useRef, useState } from 'react';
import { Image as ImageIcon, FileText, Trash2, Upload, X, Plus } from 'lucide-react';
import { MediaAsset } from '../../types/studio';
import { makeId } from '../../data/templates';

interface MediaLibraryModalProps {
  media: MediaAsset[];
  onAddAsset: (asset: MediaAsset) => void;
  onDeleteAsset: (id: string) => void;
  onInsertImage?: (asset: MediaAsset) => void;
  onOpenPdf?: () => void;
  onClose: () => void;
}

export const MediaLibraryModal: React.FC<MediaLibraryModalProps> = ({
  media,
  onAddAsset,
  onDeleteAsset,
  onInsertImage,
  onOpenPdf,
  onClose,
}) => {
  const [filter, setFilter] = useState<'all' | 'image' | 'pdf'>('all');
  const fileRef = useRef<HTMLInputElement>(null);

  const filtered = media.filter((m) => (filter === 'all' ? true : m.kind === filter));

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result !== 'string') return;
      onAddAsset({
        id: makeId('med'),
        name: file.name,
        kind: file.type === 'application/pdf' ? 'pdf' : 'image',
        dataUrl: reader.result,
        mimeType: file.type,
        createdAt: Date.now(),
      });
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  return (
    <div
      dir="rtl"
      className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl max-h-[88vh] flex flex-col rounded-2xl bg-white dark:bg-[#111a2e] border border-slate-200 dark:border-slate-700 shadow-2xl overflow-hidden text-slate-900 dark:text-slate-100"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-200 dark:border-slate-800">
          <div>
            <h2 className="text-base font-bold font-display">
              مكتبة الوسائط والملفات المحلية
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              جميع الصور وملفات الكتب والرسومات المحفوظة لإعادة استخدامها في أي درس
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0f172a]">
          <div className="flex items-center gap-1 p-1 rounded-xl bg-slate-200 dark:bg-slate-800">
            {(
              [
                { id: 'all', label: 'الكل' },
                { id: 'image', label: 'الصور' },
                { id: 'pdf', label: 'ملفات PDF' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                  filter === tab.id
                    ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold cursor-pointer"
            >
              <Upload className="w-4 h-4" />
              <span>استيراد صورة أو ملف</span>
            </button>
            <input
              ref={fileRef}
              type="file"
              accept="image/*,application/pdf"
              hidden
              onChange={handleUpload}
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto studio-scroll p-5">
          {filtered.length === 0 ? (
            <div className="py-16 text-center text-sm text-slate-500 dark:text-slate-400">
              لا توجد وسائط محفوظة بعد. يمكنك استيراد صور أو ملفات PDF من هنا أو من داخل السبورة.
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {filtered.map((item) => (
                <div
                  key={item.id}
                  className="rounded-xl border border-slate-200 dark:border-slate-700/80 bg-slate-50 dark:bg-[#16213a] p-2.5 flex flex-col justify-between gap-2"
                >
                  <div className="h-32 rounded-lg bg-white dark:bg-[#0b1220] flex items-center justify-center overflow-hidden">
                    {item.kind === 'image' ? (
                      <img
                        src={item.dataUrl}
                        alt={item.name}
                        className="w-full h-full object-contain"
                      />
                    ) : (
                      <div className="flex flex-col items-center gap-1.5 text-amber-500">
                        <FileText className="w-9 h-9" />
                        <span className="text-[11px] font-bold">PDF</span>
                      </div>
                    )}
                  </div>

                  <div className="text-xs font-semibold truncate" title={item.name}>
                    {item.name}
                  </div>

                  <div className="flex items-center justify-between gap-1.5">
                    {item.kind === 'image' && onInsertImage ? (
                      <button
                        type="button"
                        onClick={() => {
                          onInsertImage(item);
                          onClose();
                        }}
                        className="flex-1 flex items-center justify-center gap-1 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 text-[11px] font-bold cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>إدراج</span>
                      </button>
                    ) : item.kind === 'pdf' && onOpenPdf ? (
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onOpenPdf();
                        }}
                        className="flex-1 flex items-center justify-center gap-1 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-500 text-white text-[11px] font-bold cursor-pointer"
                      >
                        <ImageIcon className="w-3.5 h-3.5" />
                        <span>تصفح الصفحات</span>
                      </button>
                    ) : (
                      <span className="text-[11px] text-slate-400">محفوظ</span>
                    )}

                    <button
                      type="button"
                      onClick={() => onDeleteAsset(item.id)}
                      className="p-1.5 rounded-lg bg-red-500/10 hover:bg-red-600 text-red-500 hover:text-white cursor-pointer"
                      title="حذف من المكتبة"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
