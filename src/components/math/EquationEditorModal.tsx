import React, { useMemo, useRef, useState } from 'react';
import katex from 'katex';
import { X, Check, Delete, RotateCcw, Copy, AlertTriangle } from 'lucide-react';

interface EquationEditorModalProps {
  initialLatex?: string;
  initialColor?: string;
  initialSize?: number;
  initialBgColor?: string;
  onSave: (latex: string, color: string, fontSize: number, bgColor: string) => void;
  onClose: () => void;
}

interface TemplateChip {
  label: string;
  previewLatex: string;
  insert: string;
  cursorBack?: number;
}

const TABS: { id: string; label: string; items: TemplateChip[] }[] = [
  {
    id: 'fractions',
    label: 'الكسور والأسس',
    items: [
      { label: 'كسر كبير', previewLatex: '\\dfrac{a}{b}', insert: '\\dfrac{}{}', cursorBack: 3 },
      { label: 'كسر', previewLatex: '\\frac{a}{b}', insert: '\\frac{}{}', cursorBack: 3 },
      {
        label: 'كسر متداخل',
        previewLatex: '\\frac{\\frac{a}{b}}{c}',
        insert: '\\frac{\\frac{}{}}{}',
        cursorBack: 6,
      },
      { label: 'أس', previewLatex: 'x^n', insert: '^{}', cursorBack: 1 },
      { label: 'تربيع', previewLatex: 'x^2', insert: '^{2}' },
      { label: 'تكعيب', previewLatex: 'x^3', insert: '^{3}' },
      { label: 'مؤشر سفلي', previewLatex: 'x_n', insert: '_{}', cursorBack: 1 },
      { label: 'توافيق', previewLatex: '\\binom{n}{k}', insert: '\\binom{}{}', cursorBack: 3 },
      { label: 'قوسان', previewLatex: '(x)', insert: '\\left(  \\right)', cursorBack: 8 },
    ],
  },
  {
    id: 'roots',
    label: 'الجذور والعمليات',
    items: [
      { label: 'جذر تربيعي', previewLatex: '\\sqrt{x}', insert: '\\sqrt{}', cursorBack: 1 },
      { label: 'جذر تكعيبي', previewLatex: '\\sqrt[3]{x}', insert: '\\sqrt[3]{}', cursorBack: 1 },
      { label: 'جذر نوني', previewLatex: '\\sqrt[n]{x}', insert: '\\sqrt[]{}', cursorBack: 3 },
      { label: 'زائد/ناقص', previewLatex: '\\pm', insert: ' \\pm ' },
      { label: 'ضرب', previewLatex: '\\times', insert: ' \\times ' },
      { label: 'قسمة', previewLatex: '\\div', insert: ' \\div ' },
      { label: 'نقطة ضرب', previewLatex: '\\cdot', insert: ' \\cdot ' },
      { label: 'لا يساوي', previewLatex: '\\neq', insert: ' \\neq ' },
      { label: 'تقريباً', previewLatex: '\\approx', insert: ' \\approx ' },
      { label: 'أصغر أو يساوي', previewLatex: '\\le', insert: ' \\le ' },
      { label: 'أكبر أو يساوي', previewLatex: '\\ge', insert: ' \\ge ' },
    ],
  },
  {
    id: 'equations',
    label: 'المعادلات والأنظمة',
    items: [
      {
        label: 'نظام معادلتين',
        previewLatex: '\\begin{cases} a \\\\ b \\end{cases}',
        insert: '\\begin{cases} x + y = 5 \\\\ x - y = 1 \\end{cases}',
      },
      {
        label: 'أسطر محاذاة',
        previewLatex: '\\begin{aligned} a&=b \\\\ c&=d \\end{aligned}',
        insert: '\\begin{aligned} 2x + 4 &= 10 \\\\ 2x &= 6 \\\\ x &= 3 \\end{aligned}',
      },
      {
        label: 'قانون عام',
        previewLatex: '\\frac{-b\\pm\\sqrt{\\Delta}}{2a}',
        insert: 'x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}',
      },
      {
        label: 'مصفوفة ٢×٢',
        previewLatex: '\\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}',
        insert: '\\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}',
      },
      { label: 'يكافئ', previewLatex: '\\iff', insert: ' \\iff ' },
      { label: 'يؤدي إلى', previewLatex: '\\Rightarrow', insert: ' \\Rightarrow ' },
      { label: 'تناسب', previewLatex: '\\frac{a}{b}=\\frac{c}{d}', insert: '\\frac{a}{b} = \\frac{c}{d}' },
      { label: 'قيمة مطلقة', previewLatex: '|x|', insert: '| |', cursorBack: 1 },
      { label: 'تلوين جزء', previewLatex: '\\color{#dc2626}{x}', insert: '\\color{#dc2626}{}', cursorBack: 1 },
      { label: 'نص داخل كود', previewLatex: '\\text{cm}', insert: '\\text{}', cursorBack: 1 },
    ],
  },
  {
    id: 'trig',
    label: 'المثلثات والهندسة',
    items: [
      { label: 'sin', previewLatex: '\\sin(\\theta)', insert: '\\sin()' , cursorBack: 1},
      { label: 'cos', previewLatex: '\\cos(\\theta)', insert: '\\cos()' , cursorBack: 1},
      { label: 'tan', previewLatex: '\\tan(\\theta)', insert: '\\tan()' , cursorBack: 1},
      { label: 'cot', previewLatex: '\\cot(\\theta)', insert: '\\cot()' , cursorBack: 1},
      { label: 'زاوية', previewLatex: '\\widehat{ABC}', insert: '\\widehat{}', cursorBack: 1 },
      { label: 'قطعة مستقيمة', previewLatex: '\\overline{AB}', insert: '\\overline{}', cursorBack: 1 },
      { label: 'رمز زاوية', previewLatex: '\\angle ABC', insert: '\\angle ' },
      { label: 'مثلث', previewLatex: '\\triangle ABC', insert: '\\triangle ' },
      { label: 'تعامد', previewLatex: '\\perp', insert: ' \\perp ' },
      { label: 'توازي', previewLatex: '\\parallel', insert: ' \\parallel ' },
      { label: 'تطابق', previewLatex: '\\cong', insert: ' \\cong ' },
      { label: 'تشابه', previewLatex: '\\sim', insert: ' \\sim ' },
      { label: 'درجة', previewLatex: '^{\\circ}', insert: '^{\\circ}' },
      { label: 'متجه/شعاع', previewLatex: '\\overrightarrow{AB}', insert: '\\overrightarrow{}', cursorBack: 1 },
    ],
  },
  {
    id: 'calculus',
    label: 'الرموز والمجاميع',
    items: [
      { label: 'مجموع', previewLatex: '\\sum_{i=1}^{n}', insert: '\\sum_{i=1}^{n} ', cursorBack: 0 },
      { label: 'جداء', previewLatex: '\\prod_{i=1}^{n}', insert: '\\prod_{i=1}^{n} ', cursorBack: 0 },
      { label: 'تكامل', previewLatex: '\\int_{a}^{b}', insert: '\\int_{a}^{b}  dx', cursorBack: 3 },
      { label: 'نهاية', previewLatex: '\\lim_{x\\to 0}', insert: '\\lim_{x \\to 0} ' },
      { label: 'π', previewLatex: '\\pi', insert: '\\pi' },
      { label: '∞', previewLatex: '\\infty', insert: '\\infty' },
      { label: 'α', previewLatex: '\\alpha', insert: '\\alpha' },
      { label: 'β', previewLatex: '\\beta', insert: '\\beta' },
      { label: 'θ', previewLatex: '\\theta', insert: '\\theta' },
      { label: 'λ', previewLatex: '\\lambda', insert: '\\lambda' },
      { label: 'Δ', previewLatex: '\\Delta', insert: '\\Delta' },
    ],
  },
];

const QUICK_KEYPAD = [
  '0', '1', '2', '3', '4', '5', '6', '7', '8', '9',
  'x', 'y', 'z', 'a', 'b', 'c', '+', '-', '=', '(', ')', ',', '.', '\\', '{', '}', '^', '_',
];

const EQ_COLORS = ['#0f172a', '#0284c7', '#dc2626', '#059669', '#d97706', '#7c3aed', '#ffffff'];

const EQ_BG_PRESETS: { label: string; value: string }[] = [
  { label: 'شفاف', value: 'transparent' },
  { label: 'بطاقة بيضاء', value: '#ffffff' },
  { label: 'بطاقة داكنة', value: '#0f172a' },
  { label: 'أصفر فاتح', value: '#fef3c7' },
  { label: 'أزرق فاتح', value: '#e0f2fe' },
];

export const EquationEditorModal: React.FC<EquationEditorModalProps> = ({
  initialLatex = '\\dfrac{a}{b} = \\dfrac{c}{d}',
  initialColor = '#0284c7',
  initialSize = 36,
  initialBgColor = 'transparent',
  onSave,
  onClose,
}) => {
  const [latex, setLatex] = useState(initialLatex);
  const [color, setColor] = useState(initialColor);
  const [fontSize, setFontSize] = useState(initialSize);
  const [bgColor, setBgColor] = useState(initialBgColor);
  const [activeTab, setActiveTab] = useState(TABS[0].id);
  const [copied, setCopied] = useState(false);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const { renderedHtml, syntaxError } = useMemo(() => {
    const expr = latex.trim() || '\\square';
    let errMsg: string | null = null;
    try {
      katex.renderToString(expr, { throwOnError: true, displayMode: true });
    } catch (err) {
      errMsg = err instanceof Error ? err.message.replace(/^KaTeX parse error:\s*/i, '') : 'تحقق من صيغة KaTeX';
    }
    let html = '';
    try {
      html = katex.renderToString(expr, {
        throwOnError: false,
        displayMode: true,
      });
    } catch {
      html = '';
    }
    return { renderedHtml: html, syntaxError: errMsg };
  }, [latex]);

  const insertSnippet = (snippet: string, cursorBack = 0) => {
    const el = inputRef.current;
    if (!el) {
      setLatex((prev) => prev + snippet);
      return;
    }
    const start = el.selectionStart ?? latex.length;
    const end = el.selectionEnd ?? latex.length;
    const next = latex.slice(0, start) + snippet + latex.slice(end);
    setLatex(next);
    const nextPos = start + snippet.length - cursorBack;
    requestAnimationFrame(() => {
      el.focus();
      el.setSelectionRange(nextPos, nextPos);
    });
  };

  const handleBackspace = () => {
    const el = inputRef.current;
    if (!el) return;
    const start = el.selectionStart ?? latex.length;
    const end = el.selectionEnd ?? latex.length;
    if (start !== end) {
      const next = latex.slice(0, start) + latex.slice(end);
      setLatex(next);
      requestAnimationFrame(() => {
        el.focus();
        el.setSelectionRange(start, start);
      });
    } else if (start > 0) {
      const next = latex.slice(0, start - 1) + latex.slice(end);
      setLatex(next);
      requestAnimationFrame(() => {
        el.focus();
        el.setSelectionRange(start - 1, start - 1);
      });
    }
  };

  const handleCopyLatex = () => {
    if (!latex.trim()) return;
    navigator.clipboard?.writeText(latex).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const currentTab = TABS.find((t) => t.id === activeTab) ?? TABS[0];

  return (
    <div
      dir="rtl"
      className="fixed inset-0 z-[60] bg-black/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl max-h-[92vh] flex flex-col rounded-2xl bg-white dark:bg-[#111a2e] border border-slate-200 dark:border-slate-700 shadow-2xl overflow-hidden text-slate-900 dark:text-slate-100"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0f172a]">
          <div>
            <h2 className="text-base font-bold font-display text-slate-900 dark:text-amber-400">
              محرر معادلات KaTeX الاحترافي
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              اكتب كود KaTeX بحرية كاملة أو اختر القوالب الجاهزة مع معاينة فورية دقيقة
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-800 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto studio-scroll p-4 space-y-4">
          {/* Live Rendered Math Preview */}
          <div
            className="rounded-xl border border-slate-200 dark:border-slate-700 p-5 min-h-[116px] flex flex-col items-center justify-center overflow-x-auto relative"
            style={{
              backgroundColor:
                bgColor !== 'transparent' ? bgColor : undefined,
            }}
          >
            <div
              className="katex-box"
              style={{
                color:
                  color === '#ffffff' && bgColor === 'transparent'
                    ? '#f8fafc'
                    : color,
                fontSize,
              }}
              dangerouslySetInnerHTML={{ __html: renderedHtml }}
            />
            {syntaxError && (
              <div className="mt-2 flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-amber-500/15 border border-amber-500/40 text-amber-600 dark:text-amber-300 text-[11px]" dir="ltr">
                <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate max-w-md">{syntaxError}</span>
              </div>
            )}
          </div>

          {/* Category Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`px-3.5 py-2 rounded-lg text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  activeTab === tab.id
                    ? 'bg-amber-500 text-slate-950'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Template Chips Grid */}
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2">
            {currentTab.items.map((item) => {
              let chipHtml = '';
              try {
                chipHtml = katex.renderToString(item.previewLatex, {
                  throwOnError: false,
                });
              } catch {
                chipHtml = item.label;
              }
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => insertSnippet(item.insert, item.cursorBack || 0)}
                  className="flex flex-col items-center justify-center gap-1 p-2.5 rounded-xl border border-slate-200 dark:border-slate-700/80 bg-white dark:bg-[#17233d] hover:border-sky-500 hover:bg-sky-50 dark:hover:bg-sky-950/40 transition-colors cursor-pointer min-h-[72px]"
                >
                  <span
                    className="katex-box text-base"
                    dangerouslySetInnerHTML={{ __html: chipHtml }}
                  />
                  <span className="text-[11px] text-slate-500 dark:text-slate-400">
                    {item.label}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Quick Tablet Touch Keypad */}
          <div className="flex flex-wrap items-center gap-1.5 bg-slate-100 dark:bg-[#0f172a] p-2.5 rounded-xl border border-slate-200 dark:border-slate-800">
            {QUICK_KEYPAD.map((k) => (
              <button
                key={k}
                type="button"
                onClick={() => insertSnippet(k)}
                className="min-w-[36px] h-9 px-2 rounded-lg bg-white dark:bg-slate-800 hover:bg-sky-500 hover:text-white border border-slate-200 dark:border-slate-700 font-mono text-sm font-semibold cursor-pointer transition-colors"
              >
                {k}
              </button>
            ))}
            <button
              type="button"
              onClick={handleBackspace}
              className="h-9 px-3 rounded-lg bg-red-100 dark:bg-red-950/60 hover:bg-red-600 hover:text-white text-red-700 dark:text-red-300 flex items-center gap-1 text-xs font-semibold cursor-pointer"
              title="حذف حرف"
            >
              <Delete className="w-4 h-4" />
              <span>مسح</span>
            </button>
            <button
              type="button"
              onClick={() => setLatex('')}
              className="h-9 px-3 rounded-lg bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600 flex items-center gap-1 text-xs font-semibold cursor-pointer"
              title="إفراغ المعادلة"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>تصفير</span>
            </button>
          </div>

          {/* Direct editable KaTeX expression box (LTR for math structure) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 items-start">
            <div className="md:col-span-2">
              <div className="flex items-center justify-between mb-1">
                <label className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  كود KaTeX / LaTeX الحر:
                </label>
                <button
                  type="button"
                  onClick={handleCopyLatex}
                  className="flex items-center gap-1 px-2 py-0.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-[11px] font-semibold cursor-pointer"
                >
                  <Copy className="w-3 h-3" />
                  <span>{copied ? 'تم النسخ' : 'نسخ الكود'}</span>
                </button>
              </div>
              <textarea
                ref={inputRef}
                dir="ltr"
                rows={3}
                value={latex}
                onChange={(e) => setLatex(e.target.value)}
                placeholder="مثال: \dfrac{-b \pm \sqrt{b^2 - 4ac}}{2a}"
                className="w-full rounded-xl bg-slate-50 dark:bg-[#0b1220] border border-slate-300 dark:border-slate-700 px-3 py-2 font-mono text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:border-amber-500"
              />
            </div>

            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  الحجم:
                </span>
                <select
                  value={fontSize}
                  onChange={(e) => setFontSize(Number(e.target.value))}
                  className="rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 px-2.5 py-1.5 text-xs font-mono cursor-pointer"
                >
                  {[22, 26, 30, 34, 38, 44, 52, 60].map((sz) => (
                    <option key={sz} value={sz}>
                      {sz} px
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <span className="block text-[11px] text-slate-500 dark:text-slate-400 mb-1">
                  لون المعادلة:
                </span>
                <div className="flex items-center gap-1.5 flex-wrap">
                  {EQ_COLORS.map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setColor(c)}
                      className={`w-6 h-6 rounded-full border cursor-pointer ${
                        color.toLowerCase() === c.toLowerCase()
                          ? 'ring-2 ring-amber-400 border-white scale-110'
                          : 'border-slate-400'
                      }`}
                      style={{ backgroundColor: c }}
                    />
                  ))}
                  <input
                    type="color"
                    value={color}
                    onChange={(e) => setColor(e.target.value)}
                    className="w-6 h-6 rounded bg-transparent border-0 p-0 cursor-pointer"
                    title="تخصيص لون"
                  />
                </div>
              </div>

              <div>
                <span className="block text-[11px] text-slate-500 dark:text-slate-400 mb-1">
                  خلفية المعادلة:
                </span>
                <div className="flex flex-wrap gap-1">
                  {EQ_BG_PRESETS.map((bg) => (
                    <button
                      key={bg.value}
                      type="button"
                      onClick={() => setBgColor(bg.value)}
                      className={`px-2 py-1 rounded-lg text-[10px] font-bold border cursor-pointer ${
                        bgColor === bg.value
                          ? 'border-amber-500 bg-amber-500/20 text-amber-600 dark:text-amber-300'
                          : 'border-slate-300 dark:border-slate-700 bg-slate-100 dark:bg-slate-800'
                      }`}
                    >
                      {bg.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-3 px-5 py-3.5 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0f172a]">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 text-xs font-semibold cursor-pointer"
          >
            إلغاء
          </button>
          <button
            type="button"
            onClick={() => {
              if (!latex.trim()) return;
              onSave(latex, color, fontSize, bgColor);
              onClose();
            }}
            className="flex items-center gap-1.5 px-5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-extrabold cursor-pointer"
          >
            <Check className="w-4 h-4" />
            <span>إدراج معادلة KaTeX</span>
          </button>
        </div>
      </div>
    </div>
  );
};
