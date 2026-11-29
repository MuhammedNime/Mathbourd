;
(function () {
  function _slicedToArray(r, e) { return _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
  function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
  function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
  function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
  function _iterableToArrayLimit(r, t) { var e = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r; if (null != e) { var l, n, i, a, u = [], o = !0, f = !1; try { if (i = (e = e.call(r)).next, 0 === t) { if (Object(e) !== e) return; o = !1; } else for (; !(o = (l = i.call(e)).done) && (u.push(l.value), u.length !== t); o = !0); } catch (r) { f = !0, n = r; } finally { try { if (!o && null != e.return && (a = e.return(), Object(a) !== a)) return; } finally { if (f) throw n; } } return u; } }
  System.register(["./index-legacy-CwTNwInl.js"], function (_export, _context) {
    "use strict";

    var _objectSpread2, Check, createLucideIcon, __toESM, Moon, PenTool, X, Sun, require_react, require_jsx_runtime, __iconNode, ShieldCheck, import_react, import_jsx_runtime, DEFAULT_PEN_COLORS, SettingsModal;
    return {
      setters: [function (_indexLegacy000Js) {
        _objectSpread2 = _indexLegacy000Js.A;
        Check = _indexLegacy000Js.C;
        createLucideIcon = _indexLegacy000Js.T;
        __toESM = _indexLegacy000Js.X;
        Moon = _indexLegacy000Js.h;
        PenTool = _indexLegacy000Js.m;
        X = _indexLegacy000Js.n;
        Sun = _indexLegacy000Js.o;
        require_react = _indexLegacy000Js.q;
        require_jsx_runtime = _indexLegacy000Js.t;
      }],
      execute: function execute() {
        // node_modules/lucide-react/dist/esm/icons/shield-check.js
        /**
        * @license lucide-react v0.546.0 - ISC
        *
        * This source code is licensed under the ISC license.
        * See the LICENSE file in the root directory of this source tree.
        */
        __iconNode = [["path", {
          d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
          key: "oel41y"
        }], ["path", {
          d: "m9 12 2 2 4-4",
          key: "dzmm74"
        }]];
        ShieldCheck = createLucideIcon("shield-check", __iconNode); // src/components/settings/SettingsModal.tsx
        import_react = /* @__PURE__ */__toESM(require_react(), 1);
        import_jsx_runtime = require_jsx_runtime();
        DEFAULT_PEN_COLORS = ["#0f172a", "#0284c7", "#dc2626", "#059669", "#d97706", "#7c3aed", "#ffffff"];
        _export("SettingsModal", SettingsModal = function SettingsModal(_ref) {
          var settings = _ref.settings,
            onSave = _ref.onSave,
            onClose = _ref.onClose;
          var _ref2 = (0, import_react.useState)(settings),
            _ref3 = _slicedToArray(_ref2, 2),
            form = _ref3[0],
            setForm = _ref3[1];
          var handleSubmit = function handleSubmit(e) {
            e.preventDefault();
            onSave(form);
            onClose();
          };
          return /* @__PURE__ */(0, import_jsx_runtime.jsx)("div", {
            dir: "rtl",
            className: "fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4",
            onClick: onClose,
            children: /* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
              className: "w-full max-w-xl max-h-[92vh] flex flex-col rounded-2xl bg-white dark:bg-[#111a2e] border border-slate-200 dark:border-slate-700 shadow-2xl overflow-hidden text-slate-900 dark:text-slate-100",
              onClick: function onClick(e) {
                return e.stopPropagation();
              },
              children: [/* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
                className: "flex items-center justify-between px-5 py-3.5 border-b border-slate-200 dark:border-slate-800 shrink-0",
                children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)("h2", {
                  className: "text-base font-bold font-display",
                  children: "إعدادات Math Board Studio"
                }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("button", {
                  type: "button",
                  onClick: onClose,
                  className: "p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer",
                  children: /* @__PURE__ */(0, import_jsx_runtime.jsx)(X, {
                    className: "w-5 h-5"
                  })
                })]
              }), /* @__PURE__ */(0, import_jsx_runtime.jsxs)("form", {
                onSubmit: handleSubmit,
                className: "flex-1 overflow-y-auto studio-scroll p-5 space-y-4",
                children: [/* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
                  className: "flex items-center justify-between",
                  children: [/* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
                    children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)("div", {
                      className: "text-sm font-bold",
                      children: "مظهر الواجهة"
                    }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("div", {
                      className: "text-xs text-slate-500 dark:text-slate-400",
                      children: "اختر الوضع المريح للإضاءة أثناء الشرح"
                    })]
                  }), /* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
                    className: "flex items-center gap-1 p-1 rounded-xl bg-slate-100 dark:bg-slate-800",
                    children: [/* @__PURE__ */(0, import_jsx_runtime.jsxs)("button", {
                      type: "button",
                      onClick: function onClick() {
                        return setForm(_objectSpread2(_objectSpread2({}, form), {}, {
                          theme: "dark"
                        }));
                      },
                      className: "flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ".concat(form.theme === "dark" ? "bg-slate-900 text-amber-400 shadow-xs" : "text-slate-500"),
                      children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)(Moon, {
                        className: "w-3.5 h-3.5"
                      }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("span", {
                        children: "داكن"
                      })]
                    }), /* @__PURE__ */(0, import_jsx_runtime.jsxs)("button", {
                      type: "button",
                      onClick: function onClick() {
                        return setForm(_objectSpread2(_objectSpread2({}, form), {}, {
                          theme: "light"
                        }));
                      },
                      className: "flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ".concat(form.theme === "light" ? "bg-white text-slate-900 shadow-xs" : "text-slate-400"),
                      children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)(Sun, {
                        className: "w-3.5 h-3.5"
                      }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("span", {
                        children: "فاتح"
                      })]
                    })]
                  })]
                }), /* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
                  className: "grid grid-cols-1 sm:grid-cols-2 gap-3",
                  children: [/* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
                    children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)("label", {
                      className: "block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1",
                      children: "اسم المعلم الافتراضي"
                    }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("input", {
                      type: "text",
                      value: form.defaultTeacher,
                      onChange: function onChange(e) {
                        return setForm(_objectSpread2(_objectSpread2({}, form), {}, {
                          defaultTeacher: e.target.value
                        }));
                      },
                      className: "w-full rounded-xl bg-slate-50 dark:bg-[#0b1220] border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs"
                    })]
                  }), /* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
                    children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)("label", {
                      className: "block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1",
                      children: "الصف الافتراضي"
                    }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("input", {
                      type: "text",
                      value: form.defaultGrade,
                      onChange: function onChange(e) {
                        return setForm(_objectSpread2(_objectSpread2({}, form), {}, {
                          defaultGrade: e.target.value
                        }));
                      },
                      className: "w-full rounded-xl bg-slate-50 dark:bg-[#0b1220] border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs"
                    })]
                  })]
                }), /* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
                  children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)("label", {
                    className: "block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1",
                    children: "المادة الافتراضية"
                  }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("input", {
                    type: "text",
                    value: form.defaultSubject,
                    onChange: function onChange(e) {
                      return setForm(_objectSpread2(_objectSpread2({}, form), {}, {
                        defaultSubject: e.target.value
                      }));
                    },
                    className: "w-full rounded-xl bg-slate-50 dark:bg-[#0b1220] border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs"
                  })]
                }), /* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
                  className: "p-3.5 rounded-xl bg-slate-50 dark:bg-[#0b1220] border border-slate-200 dark:border-slate-800 space-y-3",
                  children: [/* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
                    className: "flex items-center gap-2 text-xs font-bold",
                    children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)(PenTool, {
                      className: "w-4 h-4 text-amber-500"
                    }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("span", {
                      children: "الإعدادات الافتراضية للقلم والتمييز"
                    })]
                  }), /* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
                    className: "flex items-center justify-between gap-2 flex-wrap",
                    children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)("span", {
                      className: "text-xs text-slate-500 dark:text-slate-400",
                      children: "لون القلم الافتراضي"
                    }), /* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
                      className: "flex items-center gap-1.5",
                      children: [DEFAULT_PEN_COLORS.map(function (c) {
                        return /* @__PURE__ */(0, import_jsx_runtime.jsx)("button", {
                          type: "button",
                          onClick: function onClick() {
                            return setForm(_objectSpread2(_objectSpread2({}, form), {}, {
                              defaultPenColor: c
                            }));
                          },
                          className: "w-6 h-6 rounded-full border cursor-pointer transition-transform ".concat(form.defaultPenColor.toLowerCase() === c.toLowerCase() ? "ring-2 ring-amber-400 scale-110 border-white" : "border-slate-400"),
                          style: {
                            backgroundColor: c
                          }
                        }, c);
                      }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("input", {
                        type: "color",
                        value: form.defaultPenColor,
                        onChange: function onChange(e) {
                          return setForm(_objectSpread2(_objectSpread2({}, form), {}, {
                            defaultPenColor: e.target.value
                          }));
                        },
                        className: "w-6 h-6 rounded cursor-pointer bg-transparent border-0 p-0",
                        title: "تخصيص اللون"
                      })]
                    })]
                  }), /* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
                    className: "grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1",
                    children: [/* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
                      children: [/* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
                        className: "flex items-center justify-between text-xs mb-1",
                        children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)("span", {
                          className: "text-slate-500 dark:text-slate-400",
                          children: "سماكة القلم الافتراضية"
                        }), /* @__PURE__ */(0, import_jsx_runtime.jsxs)("span", {
                          className: "font-mono tabular-nums font-bold text-amber-500",
                          children: [form.defaultPenWidth, " px"]
                        })]
                      }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("input", {
                        type: "range",
                        min: 1,
                        max: 18,
                        value: form.defaultPenWidth,
                        onChange: function onChange(e) {
                          return setForm(_objectSpread2(_objectSpread2({}, form), {}, {
                            defaultPenWidth: Number(e.target.value)
                          }));
                        },
                        className: "w-full accent-amber-500 cursor-pointer"
                      })]
                    }), /* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
                      children: [/* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
                        className: "flex items-center justify-between text-xs mb-1",
                        children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)("span", {
                          className: "text-slate-500 dark:text-slate-400",
                          children: "شفافية قلم التمييز"
                        }), /* @__PURE__ */(0, import_jsx_runtime.jsxs)("span", {
                          className: "font-mono tabular-nums font-bold text-sky-500",
                          children: [Math.round(form.highlighterOpacity * 100), "%"]
                        })]
                      }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("input", {
                        type: "range",
                        min: 15,
                        max: 70,
                        value: Math.round(form.highlighterOpacity * 100),
                        onChange: function onChange(e) {
                          return setForm(_objectSpread2(_objectSpread2({}, form), {}, {
                            highlighterOpacity: Number(e.target.value) / 100
                          }));
                        },
                        className: "w-full accent-sky-500 cursor-pointer"
                      })]
                    })]
                  })]
                }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("div", {
                  className: "p-3.5 rounded-xl bg-slate-50 dark:bg-[#0b1220] border border-slate-200 dark:border-slate-800 space-y-2.5",
                  children: /* @__PURE__ */(0, import_jsx_runtime.jsxs)("label", {
                    className: "flex items-center justify-between cursor-pointer",
                    children: [/* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
                      children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)("div", {
                        className: "text-xs font-bold",
                        children: "رفض لمس راحة اليد (وضع القلم فقط Stylus)"
                      }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("div", {
                        className: "text-[11px] text-slate-500 dark:text-slate-400",
                        children: "عند التفعيل: يكتب القلم فقط وتبقى اللمسة باليد للتمرير والتحريك"
                      })]
                    }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("input", {
                      type: "checkbox",
                      checked: form.palmRejection,
                      onChange: function onChange(e) {
                        return setForm(_objectSpread2(_objectSpread2({}, form), {}, {
                          palmRejection: e.target.checked
                        }));
                      },
                      className: "w-5 h-5 accent-amber-500 cursor-pointer"
                    })]
                  })
                }), /* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
                  className: "flex items-start gap-2.5 p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-xs text-emerald-700 dark:text-emerald-300",
                  children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)(ShieldCheck, {
                    className: "w-4 h-4 shrink-0 mt-0.5"
                  }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("span", {
                    children: "جميع دروسك وملفاتك وتسجيلاتك محفوظة محلياً داخل قاعدة بيانات التابلت (IndexedDB) ولا يتم رفع أي ملف إلى أي خادم خارجي."
                  })]
                }), /* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
                  className: "flex items-center justify-end gap-2 pt-2",
                  children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)("button", {
                    type: "button",
                    onClick: onClose,
                    className: "px-4 py-2 rounded-xl bg-slate-200 dark:bg-slate-800 text-xs font-semibold cursor-pointer",
                    children: "إغلاق"
                  }), /* @__PURE__ */(0, import_jsx_runtime.jsxs)("button", {
                    type: "submit",
                    className: "flex items-center gap-1.5 px-5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-extrabold cursor-pointer",
                    children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)(Check, {
                      className: "w-4 h-4"
                    }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("span", {
                      children: "حفظ الإعدادات"
                    })]
                  })]
                })]
              })]
            })
          });
        });
      }
    };
  });
})();