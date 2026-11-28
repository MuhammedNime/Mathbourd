import React, { useRef, useState } from 'react';
import {
  Check,
  FileSpreadsheet,
  Loader2,
  Presentation,
  Upload,
  X,
  Image as ImageIcon,
  Type,
  Shapes,
  ListOrdered,
} from 'lucide-react';
import { BoardPage } from '../../types/studio';
import { ParsedPptxResult, parsePptxFile } from '../../pptx/pptxEngine';
import { decodeHtmlEntities } from '../../export/exportBoard';

interface PptxImportModalProps {
  mode: 'home' | 'board';
  onCreateProjectFromSlides?: (title: string, slides: BoardPage[]) => void;
  onAppendSlidesToLesson?: (slides: BoardPage[], title: string) => void;
  onClose: () => void;
}

export const PptxImportModal: React.FC<PptxImportModalProps> = ({
  mode,
  onCreateProjectFromSlides,
  onAppendSlidesToLesson,
  onClose,
}) => {
  const fileRef = useRef<HTMLInputElement>(null);
  const [rawFile, setRawFile] = useState<File | null>(null);
  const [autoStepReveal, setAutoStepReveal] = useState(true);
  const [splitParagraphs, setSplitParagraphs] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [parsed, setParsed] = useState<ParsedPptxResult | null>(null);
  const [selectedIndices, setSelectedIndices] = useState<number[]>([]);

  const runParse = async (
    file: File,
    stepOpt: boolean,
    splitOpt: boolean
  ) => {
    setLoading(true);
    setError(null);
    try {
      const res = await parsePptxFile(file, {
        autoStepReveal: stepOpt,
        splitParagraphs: splitOpt,
      });
      if (res.slides.length === 0) {
        setError('لم يتم العثور على شرائح صالحة داخل هذا الملف.');
        setParsed(null);
      } else {
        setParsed(res);
        setSelectedIndices(res.slides.map((_, idx) => idx));
      }
    } catch {
      setError(
        'تعذر قراءة ملف PowerPoint. تأكد أن الملف بصيغة .pptx الحديثة وأنه غير تالف أو محمي بكلمة مرور.'
      );
    } finally {
      setLoading(false);
    }
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setRawFile(file);
    await runParse(file, autoStepReveal, splitParagraphs);
  };

  const handleToggleAutoStep = async (next: boolean) => {
    setAutoStepReveal(next);
    if (rawFile) await runParse(rawFile, next, splitParagraphs);
  };

  const handleToggleSplit = async (next: boolean) => {
    setSplitParagraphs(next);
    if (rawFile) await runParse(rawFile, autoStepReveal, next);
  };

  const toggleSlide = (idx: number) => {
    setSelectedIndices((prev) =>
      prev.includes(idx)
        ? prev.filter((i) => i !== idx)
        : [...prev, idx].sort((a, b) => a - b)
    );
  };

  const toggleAll = () => {
    if (!parsed) return;
    if (selectedIndices.length === parsed.slides.length) {
      setSelectedIndices([]);
    } else {
      setSelectedIndices(parsed.slides.map((_, i) => i));
    }
  };

  const chosenSlides = parsed
    ? selectedIndices.map((idx) => structuredClone(parsed.slides[idx]))
    : [];

  return (
    <div
      dir="rtl"
      className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl max-h-[90vh] flex flex-col rounded-2xl bg-white dark:bg-[#111a2e] border border-slate-200 dark:border-slate-700 shadow-2xl overflow-hidden text-slate-900 dark:text-slate-100"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-2.5">
            <Presentation className="w-5 h-5 text-amber-500" />
            <div>
              <h2 className="text-base font-bold font-display">
                استيراد PowerPoint (.pptx) لتسجيل الدرس
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                يحوّل شرائح البوربوينت إلى شرائح تفاعلية تظهر خطوة بخطوة «شوي شوي» أثناء التسجيل والشرح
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

        <div className="flex-1 overflow-y-auto studio-scroll p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-extrabold cursor-pointer"
              >
                <Upload className="w-4 h-4" />
                <span>اختيار ملف PowerPoint (.pptx)</span>
              </button>
              <input
                ref={fileRef}
                type="file"
                accept=".pptx,application/vnd.openxmlformats-officedocument.presentationml.presentation"
                hidden
                onChange={handleFileChange}
              />
            </div>

            {parsed && (
              <div className="flex items-center gap-3 text-xs">
                <span className="font-bold text-slate-600 dark:text-slate-300">
                  {parsed.title} ({parsed.slides.length} شريحة)
                </span>
                <button
                  type="button"
                  onClick={toggleAll}
                  className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 font-bold cursor-pointer"
                >
                  {selectedIndices.length === parsed.slides.length
                    ? 'إلاء تحديد الكل'.replace('إلاء', 'إلغاء')
                    : 'تحديد جميع الشرائح'}
                </button>
              </div>
            )}
          </div>

          {/* Step-by-step Reveal Options for Lesson Recording */}
          <div className="p-3 rounded-xl bg-sky-500/10 border border-sky-500/30 flex flex-wrap items-center gap-4 text-xs">
            <label className="flex items-center gap-2 font-bold cursor-pointer">
              <input
                type="checkbox"
                checked={autoStepReveal}
                onChange={(e) => handleToggleAutoStep(e.target.checked)}
                className="accent-amber-500 w-4 h-4"
              />
              <ListOrdered className="w-4 h-4 text-amber-500 shrink-0" />
              <span>تجهيز للظهور التدريجي «شوي شوي» أثناء التسجيل</span>
            </label>

            <label className="flex items-center gap-2 font-semibold cursor-pointer">
              <input
                type="checkbox"
                checked={splitParagraphs}
                onChange={(e) => handleToggleSplit(e.target.checked)}
                className="accent-sky-500 w-4 h-4"
              />
              <span>تقسيم سطور وفقرات الشريحة لإظهارها سطراً بسطر</span>
            </label>
          </div>

          {error && (
            <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/40 text-red-500 text-xs font-semibold">
              {error}
            </div>
          )}

          {loading && (
            <div className="py-16 flex flex-col items-center justify-center gap-3 text-slate-400">
              <Loader2 className="w-8 h-8 animate-spin text-amber-500" />
              <span className="text-sm">جاري قراءة شرائح PowerPoint وترتيب خطوات الشرح...</span>
            </div>
          )}

          {!loading && parsed && (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              {parsed.slides.map((slide, idx) => {
                const isSel = selectedIndices.includes(idx);
                const textsCount = slide.elements.filter((e) => e.type === 'text').length;
                const imgsCount = slide.elements.filter((e) => e.type === 'image').length;
                const shapesCount = slide.elements.filter(
                  (e) => e.type === 'geometry'
                ).length;
                const maxStep = slide.elements.reduce(
                  (acc, e) => Math.max(acc, e.step || 0),
                  0
                );
                const firstText = slide.elements.find((e) => e.type === 'text');
                const bg =
                  slide.customBgColor ||
                  (slide.background === 'dark' ? '#0f172a' : '#ffffff');

                return (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => toggleSlide(idx)}
                    className={`rounded-xl border-2 p-2.5 text-right transition-all cursor-pointer flex flex-col gap-2 ${
                      isSel
                        ? 'border-amber-500 bg-amber-500/10'
                        : 'border-slate-200 dark:border-slate-700 hover:border-sky-400'
                    }`}
                  >
                    <div
                      className="aspect-video w-full rounded-lg border border-slate-200 dark:border-slate-700 p-3 flex flex-col justify-between overflow-hidden"
                      style={{
                        backgroundColor: bg,
                        color: slide.background === 'dark' ? '#f8fafc' : '#0f172a',
                      }}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[11px] opacity-65">
                          شريحة {idx + 1}
                          {maxStep > 0 ? ` · ${maxStep} خطوة` : ''}
                        </span>
                        {isSel && (
                          <span className="w-5 h-5 rounded-full bg-amber-500 text-slate-950 flex items-center justify-center shrink-0">
                            <Check className="w-3.5 h-3.5" />
                          </span>
                        )}
                      </div>
                      <div className="text-xs font-bold line-clamp-2 leading-relaxed">
                        {firstText && firstText.type === 'text'
                          ? decodeHtmlEntities(firstText.html)
                          : slide.title}
                      </div>
                      <div className="flex items-center gap-3 text-[10px] opacity-75">
                        <span className="flex items-center gap-1">
                          <Type className="w-3 h-3" />
                          {textsCount}
                        </span>
                        <span className="flex items-center gap-1">
                          <ImageIcon className="w-3 h-3" />
                          {imgsCount}
                        </span>
                        <span className="flex items-center gap-1">
                          <Shapes className="w-3 h-3" />
                          {shapesCount}
                        </span>
                      </div>
                    </div>

                    <div className="text-xs font-bold truncate px-0.5">
                      {slide.title}
                    </div>
                  </button>
                );
              })}
            </div>
          )}

          {!loading && !parsed && !error && (
            <div className="py-16 text-center border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-2xl text-slate-500 dark:text-slate-400 space-y-2">
              <FileSpreadsheet className="w-10 h-10 mx-auto text-amber-500/70" />
              <div className="text-sm font-semibold">
                اختر أي ملف PowerPoint (.pptx) من جهازك
              </div>
              <div className="text-xs opacity-80">
                تستطيع إظهار سطور وعناصر كل شريحة تدريجياً «شوي شوي» مع الكتابة فوقها وتسجيل الفيديو مباشرة
              </div>
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-end gap-2.5 px-5 py-3.5 border-t border-slate-200 dark:border-slate-800">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-slate-200 dark:bg-slate-800 text-xs font-semibold cursor-pointer"
          >
            إغلاق
          </button>

          {mode === 'board' && onAppendSlidesToLesson && (
            <button
              type="button"
              disabled={chosenSlides.length === 0}
              onClick={() => {
                if (!parsed) return;
                onAppendSlidesToLesson(chosenSlides, parsed.title);
                onClose();
              }}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold disabled:opacity-40 cursor-pointer disabled:cursor-default"
            >
              <Check className="w-4 h-4" />
              <span>إضافة للدرس الحالي ({chosenSlides.length} شريحة)</span>
            </button>
          )}

          {onCreateProjectFromSlides && (
            <button
              type="button"
              disabled={chosenSlides.length === 0}
              onClick={() => {
                if (!parsed) return;
                onCreateProjectFromSlides(parsed.title, chosenSlides);
                onClose();
              }}
              className="flex items-center gap-2 px-5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-extrabold disabled:opacity-40 cursor-pointer disabled:cursor-default"
            >
              <Presentation className="w-4 h-4" />
              <span>فتح كدرس شرائح جديد ({chosenSlides.length})</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
