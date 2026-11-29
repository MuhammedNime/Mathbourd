import React, { useEffect, useRef, useState } from 'react';
import * as pdfjsLib from 'pdfjs-dist';
import pdfWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
import { FileText, Upload, X, Check, Loader2, Layers } from 'lucide-react';
import { MediaAsset } from '../../types/studio';
import { makeId } from '../../data/templates';

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerUrl;

interface PdfImportModalProps {
  existingPdfs: MediaAsset[];
  onInsertPages: (pages: { dataUrl: string; width: number; height: number; name: string }[]) => void;
  onSaveMediaAsset: (asset: MediaAsset) => void;
  onClose: () => void;
}

interface PageThumb {
  pageNumber: number;
  thumbUrl: string;
  width: number;
  height: number;
}

const BATCH_SIZE = 24;

export const PdfImportModal: React.FC<PdfImportModalProps> = ({
  existingPdfs,
  onInsertPages,
  onSaveMediaAsset,
  onClose,
}) => {
  const fileRef = useRef<HTMLInputElement>(null);
  const [loading, setLoading] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pdfDoc, setPdfDoc] = useState<pdfjsLib.PDFDocumentProxy | null>(null);
  const [pdfName, setPdfName] = useState('');
  const [totalPages, setTotalPages] = useState(0);
  const [thumbs, setThumbs] = useState<PageThumb[]>([]);
  const [selectedPages, setSelectedPages] = useState<number[]>([]);
  const [inserting, setInserting] = useState(false);
  const [rangeStart, setRangeStart] = useState(1);
  const [rangeEnd, setRangeEnd] = useState(5);

  const renderPageRangeThumbs = async (
    doc: pdfjsLib.PDFDocumentProxy,
    fromPage: number,
    toPage: number
  ): Promise<PageThumb[]> => {
    const start = Math.max(1, fromPage);
    const end = Math.min(doc.numPages, toPage);
    const rendered: PageThumb[] = [];
    for (let p = start; p <= end; p++) {
      const page = await doc.getPage(p);
      const vp = page.getViewport({ scale: 0.42 });
      const canvas = document.createElement('canvas');
      canvas.width = vp.width;
      canvas.height = vp.height;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        await page.render({ canvasContext: ctx, viewport: vp, canvas }).promise;
        rendered.push({
          pageNumber: p,
          thumbUrl: canvas.toDataURL('image/jpeg', 0.8),
          width: vp.width,
          height: vp.height,
        });
      }
    }
    return rendered;
  };

  const loadPdfDataUrl = async (dataUrl: string, name: string) => {
    setLoading(true);
    setError(null);
    setThumbs([]);
    setSelectedPages([]);
    setPdfName(name);
    setTotalPages(0);
    try {
      const base64 = dataUrl.split(',')[1];
      const bin = atob(base64);
      const bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);

      const doc = await pdfjsLib.getDocument({ data: bytes }).promise;
      setPdfDoc(doc);
      setTotalPages(doc.numPages);
      setRangeStart(1);
      setRangeEnd(Math.min(5, doc.numPages));

      const firstBatch = await renderPageRangeThumbs(doc, 1, Math.min(doc.numPages, BATCH_SIZE));
      setThumbs(firstBatch);
      if (firstBatch.length > 0) setSelectedPages([1]);
    } catch {
      setError('تعذر قراءة ملف PDF. تأكد من سلامة الملف وأنه غير محمي بكلمة مرور.');
    } finally {
      setLoading(false);
    }
  };

  const handleLoadMore = async () => {
    if (!pdfDoc || loadingMore) return;
    const lastLoaded = thumbs.length > 0 ? thumbs[thumbs.length - 1].pageNumber : 0;
    if (lastLoaded >= pdfDoc.numPages) return;
    setLoadingMore(true);
    try {
      const nextBatch = await renderPageRangeThumbs(
        pdfDoc,
        lastLoaded + 1,
        Math.min(pdfDoc.numPages, lastLoaded + BATCH_SIZE)
      );
      setThumbs((prev) => {
        const existingNums = new Set(prev.map((t) => t.pageNumber));
        return [...prev, ...nextBatch.filter((t) => !existingNums.has(t.pageNumber))].sort(
          (a, b) => a.pageNumber - b.pageNumber
        );
      });
    } finally {
      setLoadingMore(false);
    }
  };

  const handleApplyPageRange = async (previewToo: boolean) => {
    if (!pdfDoc || totalPages === 0) return;
    const s = Math.max(1, Math.min(totalPages, Math.round(rangeStart)));
    const e = Math.max(s, Math.min(totalPages, Math.round(rangeEnd)));
    const cappedEnd = Math.min(e, s + 29); // avoid giant accidental freezes on 30+ pages at once
    const list: number[] = [];
    for (let p = s; p <= cappedEnd; p++) list.push(p);
    setSelectedPages(list);

    if (previewToo) {
      setLoadingMore(true);
      try {
        const existingNums = new Set(thumbs.map((t) => t.pageNumber));
        const missing = list.filter((n) => !existingNums.has(n));
        if (missing.length > 0) {
          const added: PageThumb[] = [];
          for (const p of missing) {
            const batch = await renderPageRangeThumbs(pdfDoc, p, p);
            added.push(...batch);
          }
          setThumbs((prev) =>
            [...prev, ...added].sort((a, b) => a.pageNumber - b.pageNumber)
          );
        }
      } finally {
        setLoadingMore(false);
      }
    }
  };

  useEffect(() => {
    return () => {
      void pdfDoc?.cleanup();
    };
  }, [pdfDoc]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async () => {
      if (typeof reader.result !== 'string') return;
      const dataUrl = reader.result;
      await loadPdfDataUrl(dataUrl, file.name);
      onSaveMediaAsset({
        id: makeId('pdf'),
        name: file.name,
        kind: 'pdf',
        dataUrl,
        mimeType: file.type || 'application/pdf',
        createdAt: Date.now(),
      });
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const toggleSelectPage = (num: number) => {
    setSelectedPages((prev) =>
      prev.includes(num) ? prev.filter((p) => p !== num) : [...prev, num].sort((a, b) => a - b)
    );
  };

  const handleInsertSelected = async () => {
    if (!pdfDoc || selectedPages.length === 0) return;
    setInserting(true);
    try {
      const results: { dataUrl: string; width: number; height: number; name: string }[] = [];
      for (const pageNum of selectedPages) {
        const page = await pdfDoc.getPage(pageNum);
        const vp = page.getViewport({ scale: 2.0 });
        const canvas = document.createElement('canvas');
        canvas.width = vp.width;
        canvas.height = vp.height;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          await page.render({ canvasContext: ctx, viewport: vp, canvas }).promise;
          results.push({
            dataUrl: canvas.toDataURL('image/png'),
            width: Math.min(900, Math.round(vp.width * 0.55)),
            height: Math.round((Math.min(900, Math.round(vp.width * 0.55)) * vp.height) / vp.width),
            name: `${pdfName} - صفحة ${pageNum}`,
          });
        }
      }
      onInsertPages(results);
      onClose();
    } finally {
      setInserting(false);
    }
  };

  const lastThumbPage = thumbs.length > 0 ? thumbs[thumbs.length - 1].pageNumber : 0;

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
            <FileText className="w-5 h-5 text-amber-500" />
            <div>
              <h2 className="text-base font-bold font-display">
                استيراد صفحات الكتب والملفات (PDF)
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                اختر كتاب PDF أو حدّد نطاق الصفحات لإدراجها مباشرة على السبورة بدقة عالية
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
          {/* Upload Bar & Saved PDFs */}
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-extrabold cursor-pointer"
            >
              <Upload className="w-4 h-4" />
              <span>اختيار ملف PDF من الجهاز</span>
            </button>
            <input
              ref={fileRef}
              type="file"
              accept="application/pdf,.pdf"
              hidden
              onChange={handleFileChange}
            />

            {existingPdfs.length > 0 && (
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  ملفات سابقة:
                </span>
                {existingPdfs.slice(0, 4).map((pdf) => (
                  <button
                    key={pdf.id}
                    type="button"
                    onClick={() => loadPdfDataUrl(pdf.dataUrl, pdf.name)}
                    className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-sky-500/20 border border-slate-300 dark:border-slate-700 text-xs truncate max-w-[180px] cursor-pointer"
                  >
                    {pdf.name}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Direct Page-Range Selector for Large Textbooks (100+ pages) */}
          {!loading && totalPages > 0 && (
            <div className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-xl bg-slate-100 dark:bg-[#0b1220] border border-slate-200 dark:border-slate-800 text-xs">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="font-bold text-slate-600 dark:text-slate-300">
                  تحديد نطاق صفحات سريع (الإجمالي {totalPages} صفحة):
                </span>
                <label className="flex items-center gap-1">
                  <span>من</span>
                  <input
                    type="number"
                    min={1}
                    max={totalPages}
                    value={rangeStart}
                    onChange={(e) => setRangeStart(Number(e.target.value) || 1)}
                    className="w-16 rounded-lg bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 px-2 py-1 text-center font-mono"
                  />
                </label>
                <label className="flex items-center gap-1">
                  <span>إلى</span>
                  <input
                    type="number"
                    min={1}
                    max={totalPages}
                    value={rangeEnd}
                    onChange={(e) => setRangeEnd(Number(e.target.value) || 1)}
                    className="w-16 rounded-lg bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 px-2 py-1 text-center font-mono"
                  />
                </label>
                <button
                  type="button"
                  onClick={() => handleApplyPageRange(true)}
                  className="px-3 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-500 text-white font-bold cursor-pointer"
                >
                  معاينة وتحديد النطاق
                </button>
              </div>
              <button
                type="button"
                onClick={() => setSelectedPages([])}
                className="px-2.5 py-1 rounded-lg bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-semibold cursor-pointer"
              >
                إلغاء التحديد ({selectedPages.length})
              </button>
            </div>
          )}

          {error && (
            <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/40 text-red-500 text-xs font-semibold">
              {error}
            </div>
          )}

          {loading && (
            <div className="py-16 flex flex-col items-center justify-center gap-3 text-slate-400">
              <Loader2 className="w-8 h-8 animate-spin text-amber-500" />
              <span className="text-sm">جاري معالجة صفحات الكتاب...</span>
            </div>
          )}

          {!loading && thumbs.length > 0 && (
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold text-slate-600 dark:text-slate-300">
                  {pdfName} · المعروض {thumbs.length} من {totalPages} صفحة
                </span>
                <span className="text-xs text-sky-500 font-semibold">
                  محدد للإدراج: {selectedPages.length} صفحة
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                {thumbs.map((t) => {
                  const isSel = selectedPages.includes(t.pageNumber);
                  return (
                    <button
                      key={t.pageNumber}
                      type="button"
                      onClick={() => toggleSelectPage(t.pageNumber)}
                      className={`group relative rounded-xl overflow-hidden border-2 p-1.5 transition-all cursor-pointer text-right ${
                        isSel
                          ? 'border-amber-500 bg-amber-500/10'
                          : 'border-slate-200 dark:border-slate-700 hover:border-sky-400'
                      }`}
                    >
                      <img
                        src={t.thumbUrl}
                        alt={`صفحة ${t.pageNumber}`}
                        className="w-full h-44 object-contain bg-white rounded-lg"
                      />
                      <div className="flex items-center justify-between mt-1.5 px-1 text-xs">
                        <span className="font-mono tabular-nums font-bold">
                          صفحة {t.pageNumber}
                        </span>
                        {isSel && (
                          <span className="w-5 h-5 rounded-full bg-amber-500 text-slate-950 flex items-center justify-center">
                            <Check className="w-3.5 h-3.5" />
                          </span>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>

              {lastThumbPage < totalPages && (
                <div className="pt-4 flex justify-center">
                  <button
                    type="button"
                    disabled={loadingMore}
                    onClick={handleLoadMore}
                    className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-200 dark:bg-slate-800 hover:bg-amber-500 hover:text-slate-950 text-xs font-extrabold cursor-pointer disabled:opacity-50"
                  >
                    {loadingMore ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <Layers className="w-4 h-4" />
                    )}
                    <span>
                      تحميل الصفحات التالية ({lastThumbPage + 1} –{' '}
                      {Math.min(totalPages, lastThumbPage + BATCH_SIZE)} من {totalPages})
                    </span>
                  </button>
                </div>
              )}
            </div>
          )}

          {!loading && thumbs.length === 0 && !error && (
            <div className="py-16 text-center border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-2xl text-slate-500 dark:text-slate-400 text-sm">
              اختر ملف PDF من جهازك لعرض الصفحات وإدراجها على السبورة بدقة عالية
            </div>
          )}
        </div>

        <div className="flex items-center justify-end gap-3 px-5 py-3.5 border-t border-slate-200 dark:border-slate-800">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-slate-200 dark:bg-slate-800 text-xs font-semibold cursor-pointer"
          >
            إغلاق
          </button>
          <button
            type="button"
            disabled={selectedPages.length === 0 || inserting}
            onClick={handleInsertSelected}
            className="flex items-center gap-2 px-5 py-2 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold disabled:opacity-40 cursor-pointer disabled:cursor-default"
          >
            {inserting ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Check className="w-4 h-4" />
            )}
            <span>إدراج الصفحات المحددة ({selectedPages.length})</span>
          </button>
        </div>
      </div>
    </div>
  );
};
