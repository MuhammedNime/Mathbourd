import React, { useEffect, useState } from 'react';
import { Calculator, Clock, Pause, Play, RotateCcw, X } from 'lucide-react';

interface TeacherGadgetsProps {
  showTimer: boolean;
  onCloseTimer: () => void;
  showCalc: boolean;
  onCloseCalc: () => void;
}

export const TeacherGadgets: React.FC<TeacherGadgetsProps> = ({
  showTimer,
  onCloseTimer,
  showCalc,
  onCloseCalc,
}) => {
  // Timer / Stopwatch state
  const [mode, setMode] = useState<'stopwatch' | 'countdown'>('countdown');
  const [seconds, setSeconds] = useState(300); // 5 min default
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      setSeconds((s) => {
        if (mode === 'countdown') {
          if (s <= 1) {
            setRunning(false);
            return 0;
          }
          return s - 1;
        }
        return s + 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [running, mode]);

  const mins = Math.floor(seconds / 60)
    .toString()
    .padStart(2, '0');
  const secs = (seconds % 60).toString().padStart(2, '0');

  // Calculator state
  const [expr, setExpr] = useState('0');

  const pressCalc = (val: string) => {
    if (val === 'C') {
      setExpr('0');
      return;
    }
    if (val === '⌫') {
      setExpr((prev) => (prev.length <= 1 ? '0' : prev.slice(0, -1)));
      return;
    }
    if (val === '=') {
      try {
        const sanitized = expr
          .replace(/×/g, '*')
          .replace(/÷/g, '/')
          .replace(/π/g, String(Math.PI))
          .replace(/√\(/g, 'Math.sqrt(');
        // Evaluate purely arithmetic expression safely
        if (/^[0-9+\-*/().\sMathsqrtPI]+$/.test(sanitized)) {
          const fn = new Function(`return (${sanitized});`);
          const res = fn();
          if (typeof res === 'number' && Number.isFinite(res)) {
            setExpr(String(Number(res.toFixed(6))));
          } else {
            setExpr('خطأ');
          }
        }
      } catch {
        setExpr('خطأ');
      }
      return;
    }
    setExpr((prev) => (prev === '0' || prev === 'خطأ' ? val : prev + val));
  };

  return (
    <>
      {showTimer && (
        <div
          dir="rtl"
          className="fixed top-20 left-4 z-45 w-64 rounded-2xl bg-white/95 dark:bg-[#111a2e]/95 backdrop-blur-md border border-slate-200 dark:border-slate-700 shadow-2xl p-3.5 text-slate-900 dark:text-slate-100"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="flex items-center gap-1.5 text-xs font-bold">
              <Clock className="w-4 h-4 text-amber-500" />
              <span>مؤقت الحصة</span>
            </span>
            <button
              type="button"
              onClick={onCloseTimer}
              className="p-1 rounded hover:bg-slate-200 dark:hover:bg-slate-800 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="flex gap-1 p-1 rounded-lg bg-slate-100 dark:bg-slate-800 mb-2 text-[11px] font-bold">
            <button
              type="button"
              onClick={() => {
                setRunning(false);
                setMode('countdown');
                setSeconds(300);
              }}
              className={`flex-1 py-1 rounded-md cursor-pointer ${
                mode === 'countdown'
                  ? 'bg-white dark:bg-slate-700 shadow-xs'
                  : 'text-slate-500'
              }`}
            >
              مؤقت تنازلي
            </button>
            <button
              type="button"
              onClick={() => {
                setRunning(false);
                setMode('stopwatch');
                setSeconds(0);
              }}
              className={`flex-1 py-1 rounded-md cursor-pointer ${
                mode === 'stopwatch'
                  ? 'bg-white dark:bg-slate-700 shadow-xs'
                  : 'text-slate-500'
              }`}
            >
              ساعة إيقاف
            </button>
          </div>

          <div className="text-center font-mono tabular-nums text-3xl font-extrabold py-2 text-amber-500">
            {mins}:{secs}
          </div>

          {mode === 'countdown' && !running && (
            <div className="flex items-center justify-center gap-1.5 mb-2.5 text-[11px]">
              {[1, 3, 5, 10].map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setSeconds(m * 60)}
                  className="px-2 py-0.5 rounded bg-slate-200 dark:bg-slate-800 hover:bg-sky-600 hover:text-white cursor-pointer"
                >
                  {m} د
                </button>
              ))}
            </div>
          )}

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setRunning((r) => !r)}
              className="flex-1 flex items-center justify-center gap-1 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-extrabold cursor-pointer"
            >
              {running ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              <span>{running ? 'إيقاف' : 'بدء'}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setRunning(false);
                setSeconds(mode === 'countdown' ? 300 : 0);
              }}
              className="p-2 rounded-xl bg-slate-200 dark:bg-slate-800 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {showCalc && (
        <div
          dir="rtl"
          className="fixed top-20 right-4 z-45 w-64 rounded-2xl bg-white/95 dark:bg-[#111a2e]/95 backdrop-blur-md border border-slate-200 dark:border-slate-700 shadow-2xl p-3.5 text-slate-900 dark:text-slate-100"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="flex items-center gap-1.5 text-xs font-bold">
              <Calculator className="w-4 h-4 text-sky-500" />
              <span>آلة حاسبة سريعة</span>
            </span>
            <button
              type="button"
              onClick={onCloseCalc}
              className="p-1 rounded hover:bg-slate-200 dark:hover:bg-slate-800 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>

          <div
            dir="ltr"
            className="rounded-xl bg-slate-100 dark:bg-[#0b1220] border border-slate-200 dark:border-slate-800 px-3 py-2 text-right font-mono tabular-nums text-lg font-bold mb-2.5 truncate"
          >
            {expr}
          </div>

          <div dir="ltr" className="grid grid-cols-4 gap-1.5 text-sm font-mono font-bold">
            {[
              'C', '(', ')', '÷',
              '7', '8', '9', '×',
              '4', '5', '6', '-',
              '1', '2', '3', '+',
              '0', '.', '⌫', '=',
            ].map((k) => (
              <button
                key={k}
                type="button"
                onClick={() => pressCalc(k)}
                className={`h-9 rounded-lg cursor-pointer transition-colors ${
                  k === '='
                    ? 'bg-amber-500 hover:bg-amber-400 text-slate-950'
                    : ['÷', '×', '-', '+'].includes(k)
                    ? 'bg-sky-600/15 text-sky-500 hover:bg-sky-600 hover:text-white'
                    : k === 'C'
                    ? 'bg-red-500/15 text-red-500 hover:bg-red-600 hover:text-white'
                    : 'bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                {k}
              </button>
            ))}
          </div>
        </div>
      )}
    </>
  );
};
