import React, { useState } from 'react';
import { Check, Moon, Sun, X, ShieldCheck } from 'lucide-react';
import { AppSettings } from '../../types/studio';

interface SettingsModalProps {
  settings: AppSettings;
  onSave: (next: AppSettings) => void;
  onClose: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  settings,
  onSave,
  onClose,
}) => {
  const [form, setForm] = useState<AppSettings>(settings);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(form);
    onClose();
  };

  return (
    <div
      dir="rtl"
      className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl rounded-2xl bg-white dark:bg-[#111a2e] border border-slate-200 dark:border-slate-700 shadow-2xl overflow-hidden text-slate-900 dark:text-slate-100"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-200 dark:border-slate-800">
          <h2 className="text-base font-bold font-display">
            إعدادات Math Board Studio
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          {/* Theme */}
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm font-bold">مظهر الواجهة</div>
              <div className="text-xs text-slate-500 dark:text-slate-400">
                اختر الوضع المريح للإضاءة أثناء الشرح
              </div>
            </div>
            <div className="flex items-center gap-1 p-1 rounded-xl bg-slate-100 dark:bg-slate-800">
              <button
                type="button"
                onClick={() => setForm({ ...form, theme: 'dark' })}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                  form.theme === 'dark'
                    ? 'bg-slate-900 text-amber-400 shadow-xs'
                    : 'text-slate-500'
                }`}
              >
                <Moon className="w-3.5 h-3.5" />
                <span>داكن</span>
              </button>
              <button
                type="button"
                onClick={() => setForm({ ...form, theme: 'light' })}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                  form.theme === 'light'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-400'
                }`}
              >
                <Sun className="w-3.5 h-3.5" />
                <span>فاتح</span>
              </button>
            </div>
          </div>

          {/* Default Teacher / Subject / Grade */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">
                اسم المعلم الافتراضي
              </label>
              <input
                type="text"
                value={form.defaultTeacher}
                onChange={(e) =>
                  setForm({ ...form, defaultTeacher: e.target.value })
                }
                className="w-full rounded-xl bg-slate-50 dark:bg-[#0b1220] border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">
                الصف الافتراضي
              </label>
              <input
                type="text"
                value={form.defaultGrade}
                onChange={(e) =>
                  setForm({ ...form, defaultGrade: e.target.value })
                }
                className="w-full rounded-xl bg-slate-50 dark:bg-[#0b1220] border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">
              المادة الافتراضية
            </label>
            <input
              type="text"
              value={form.defaultSubject}
              onChange={(e) =>
                setForm({ ...form, defaultSubject: e.target.value })
              }
              className="w-full rounded-xl bg-slate-50 dark:bg-[#0b1220] border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs"
            />
          </div>

          {/* Stylus / Palm rejection */}
          <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#0b1220] border border-slate-200 dark:border-slate-800 space-y-2.5">
            <label className="flex items-center justify-between cursor-pointer">
              <div>
                <div className="text-xs font-bold">
                  رفض لمس راحة اليد (وضع القلم فقط Stylus)
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400">
                  عند التفعيل: يكتب القلم فقط وتبقى اللمسة باليد للتمرير والتحريك
                </div>
              </div>
              <input
                type="checkbox"
                checked={form.palmRejection}
                onChange={(e) =>
                  setForm({ ...form, palmRejection: e.target.checked })
                }
                className="w-5 h-5 accent-amber-500 cursor-pointer"
              />
            </label>
          </div>

          {/* Privacy note */}
          <div className="flex items-start gap-2.5 p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-xs text-emerald-700 dark:text-emerald-300">
            <ShieldCheck className="w-4 h-4 shrink-0 mt-0.5" />
            <span>
              جميع دروسك وملفاتك وتسجيلاتك محفوظة محلياً داخل قاعدة بيانات التابلت (IndexedDB) ولا يتم رفع أي ملف إلى أي خادم خارجي.
            </span>
          </div>

          <div className="flex items-center justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-slate-200 dark:bg-slate-800 text-xs font-semibold cursor-pointer"
            >
              إلغاء
            </button>
            <button
              type="submit"
              className="flex items-center gap-1.5 px-5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-extrabold cursor-pointer"
            >
              <Check className="w-4 h-4" />
              <span>حفظ الإعدادات</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
