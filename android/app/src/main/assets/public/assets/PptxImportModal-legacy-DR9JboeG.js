;
(function () {
  function _toConsumableArray(r) { var a = _iterableToArray(r); return a === r ? _arrayLikeToArray(r) : a || _unsupportedIterableToArray(r) || _nonIterableSpread(); }
  function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
  function _iterableToArray(r) { var e = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r; if (null != e) { for (var t, o = [], a = e.call(r); !(t = a.next()).done;) o.push(t.value); return o; } }
  function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag"; function i(r, n, o, i) { var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype); return _regeneratorDefine2(u, "_invoke", function (r, n, o) { var i, c, u, f = 0, p = o || [], y = !1, G = { p: 0, n: 0, v: e, a: d, f: d.bind(e, 4), d: function d(t, r) { return i = t, c = 0, u = e, G.n = r, a; } }; function d(r, n) { for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) { var o, i = p[t], d = G.p, l = i[2]; r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0)); } if (o || r > 1) return a; throw y = !0, n; } return function (o, p, l) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) { i || (c ? (c > 1 && (G.n = c < 3 ? -1 : u), d(c, u)) : G.v = u); try { if (f = 2, i) { if (c || (o = "next"), t = i[o]) { if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object"); if (!t.done) return t; u = t.value, c < 2 && (c = 0); } else 1 === c && (t = i.return) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1); i = e; } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break; } catch (t) { i = e, c = 1, u = t; } finally { f = 1; } } return { value: t, done: y }; }; }(r, o, i), !0), u; } var a = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} t = Object.getPrototypeOf; var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function () { return this; }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c); function f(e) { return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function () { return this; }), _regeneratorDefine2(u, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: f }; })(); }
  function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
  function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
  function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
  function _slicedToArray(r, e) { return _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
  function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
  function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
  function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
  function _iterableToArrayLimit(r, t) { var e = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r; if (null != e) { var l, n, i, a, u = [], o = !0, f = !1; try { if (i = (e = e.call(r)).next, 0 === t) { if (Object(e) !== e) return; o = !1; } else for (; !(o = (l = i.call(e)).done) && (u.push(l.value), u.length !== t); o = !0); } catch (r) { f = !0, n = r; } finally { try { if (!o && null != e.return && (a = e.return(), Object(a) !== a)) return; } finally { if (f) throw n; } } return u; } }
  System.register(["./index-legacy-B1Vsq3xh.js", "./loader-circle-legacy-DJburbUZ.js", "./upload-legacy-DxrBR6Lj.js", "./type-legacy-BaQaToK7.js", "./pptxEngine-legacy-1_jnME5u.js"], function (_export, _context) {
    "use strict";

    var require_react, __toESM, Presentation, createLucideIcon, Check, X, require_jsx_runtime, Image, decodeHtmlEntities, LoaderCircle, Upload, Shapes, ListOrdered, Type, parsePptxFile, __iconNode, FileSpreadsheet, import_react, import_jsx_runtime, PptxImportModal;
    return {
      setters: [function (_indexLegacy000Js) {
        require_react = _indexLegacy000Js.F;
        __toESM = _indexLegacy000Js.R;
        Presentation = _indexLegacy000Js.a;
        createLucideIcon = _indexLegacy000Js.h;
        Check = _indexLegacy000Js.m;
        X = _indexLegacy000Js.n;
        require_jsx_runtime = _indexLegacy000Js.t;
        Image = _indexLegacy000Js.u;
        decodeHtmlEntities = _indexLegacy000Js.x;
      }, function (_loaderCircleLegacy006Js) {
        LoaderCircle = _loaderCircleLegacy006Js.t;
      }, function (_uploadLegacy009Js) {
        Upload = _uploadLegacy009Js.t;
      }, function (_typeLegacy005Js) {
        Shapes = _typeLegacy005Js.n;
        ListOrdered = _typeLegacy005Js.r;
        Type = _typeLegacy005Js.t;
      }, function (_pptxEngineLegacy00fJs) {
        parsePptxFile = _pptxEngineLegacy00fJs.parsePptxFile;
      }],
      execute: function execute() {
        // node_modules/lucide-react/dist/esm/icons/file-spreadsheet.js
        /**
        * @license lucide-react v0.546.0 - ISC
        *
        * This source code is licensed under the ISC license.
        * See the LICENSE file in the root directory of this source tree.
        */
        __iconNode = [["path", {
          d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",
          key: "1rqfz7"
        }], ["path", {
          d: "M14 2v4a2 2 0 0 0 2 2h4",
          key: "tnqrlb"
        }], ["path", {
          d: "M8 13h2",
          key: "yr2amv"
        }], ["path", {
          d: "M14 13h2",
          key: "un5t4a"
        }], ["path", {
          d: "M8 17h2",
          key: "2yhykz"
        }], ["path", {
          d: "M14 17h2",
          key: "10kma7"
        }]];
        FileSpreadsheet = createLucideIcon("file-spreadsheet", __iconNode); // src/components/pptx/PptxImportModal.tsx
        import_react = /* @__PURE__ */__toESM(require_react(), 1);
        import_jsx_runtime = require_jsx_runtime();
        _export("PptxImportModal", PptxImportModal = function PptxImportModal(_ref) {
          var mode = _ref.mode,
            onCreateProjectFromSlides = _ref.onCreateProjectFromSlides,
            onAppendSlidesToLesson = _ref.onAppendSlidesToLesson,
            onClose = _ref.onClose;
          var fileRef = (0, import_react.useRef)(null);
          var _ref2 = (0, import_react.useState)(null),
            _ref3 = _slicedToArray(_ref2, 2),
            rawFile = _ref3[0],
            setRawFile = _ref3[1];
          var _ref4 = (0, import_react.useState)(true),
            _ref5 = _slicedToArray(_ref4, 2),
            autoStepReveal = _ref5[0],
            setAutoStepReveal = _ref5[1];
          var _ref6 = (0, import_react.useState)(true),
            _ref7 = _slicedToArray(_ref6, 2),
            splitParagraphs = _ref7[0],
            setSplitParagraphs = _ref7[1];
          var _ref8 = (0, import_react.useState)(false),
            _ref9 = _slicedToArray(_ref8, 2),
            loading = _ref9[0],
            setLoading = _ref9[1];
          var _ref0 = (0, import_react.useState)(null),
            _ref1 = _slicedToArray(_ref0, 2),
            error = _ref1[0],
            setError = _ref1[1];
          var _ref10 = (0, import_react.useState)(null),
            _ref11 = _slicedToArray(_ref10, 2),
            parsed = _ref11[0],
            setParsed = _ref11[1];
          var _ref12 = (0, import_react.useState)([]),
            _ref13 = _slicedToArray(_ref12, 2),
            selectedIndices = _ref13[0],
            setSelectedIndices = _ref13[1];
          var runParse = /*#__PURE__*/function () {
            var _ref14 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee(file, stepOpt, splitOpt) {
              var res, _t;
              return _regenerator().w(function (_context2) {
                while (1) switch (_context2.p = _context2.n) {
                  case 0:
                    setLoading(true);
                    setError(null);
                    _context2.p = 1;
                    _context2.n = 2;
                    return parsePptxFile(file, {
                      autoStepReveal: stepOpt,
                      splitParagraphs: splitOpt
                    });
                  case 2:
                    res = _context2.v;
                    if (res.slides.length === 0) {
                      setError("لم يتم العثور على شرائح صالحة داخل هذا الملف.");
                      setParsed(null);
                    } else {
                      setParsed(res);
                      setSelectedIndices(res.slides.map(function (_, idx) {
                        return idx;
                      }));
                    }
                    _context2.n = 4;
                    break;
                  case 3:
                    _context2.p = 3;
                    _t = _context2.v;
                    setError("تعذر قراءة ملف PowerPoint. تأكد أن الملف بصيغة .pptx الحديثة وأنه غير تالف أو محمي بكلمة مرور.");
                  case 4:
                    _context2.p = 4;
                    setLoading(false);
                    return _context2.f(4);
                  case 5:
                    return _context2.a(2);
                }
              }, _callee, null, [[1, 3, 4, 5]]);
            }));
            return function runParse(_x, _x2, _x3) {
              return _ref14.apply(this, arguments);
            };
          }();
          var handleFileChange = /*#__PURE__*/function () {
            var _ref15 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2(e) {
              var _e$target$files, file;
              return _regenerator().w(function (_context3) {
                while (1) switch (_context3.n) {
                  case 0:
                    file = (_e$target$files = e.target.files) === null || _e$target$files === void 0 ? void 0 : _e$target$files[0];
                    e.target.value = "";
                    if (file) {
                      _context3.n = 1;
                      break;
                    }
                    return _context3.a(2);
                  case 1:
                    setRawFile(file);
                    _context3.n = 2;
                    return runParse(file, autoStepReveal, splitParagraphs);
                  case 2:
                    return _context3.a(2);
                }
              }, _callee2);
            }));
            return function handleFileChange(_x4) {
              return _ref15.apply(this, arguments);
            };
          }();
          var handleToggleAutoStep = /*#__PURE__*/function () {
            var _ref16 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3(next) {
              return _regenerator().w(function (_context4) {
                while (1) switch (_context4.n) {
                  case 0:
                    setAutoStepReveal(next);
                    if (!rawFile) {
                      _context4.n = 1;
                      break;
                    }
                    _context4.n = 1;
                    return runParse(rawFile, next, splitParagraphs);
                  case 1:
                    return _context4.a(2);
                }
              }, _callee3);
            }));
            return function handleToggleAutoStep(_x5) {
              return _ref16.apply(this, arguments);
            };
          }();
          var handleToggleSplit = /*#__PURE__*/function () {
            var _ref17 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee4(next) {
              return _regenerator().w(function (_context5) {
                while (1) switch (_context5.n) {
                  case 0:
                    setSplitParagraphs(next);
                    if (!rawFile) {
                      _context5.n = 1;
                      break;
                    }
                    _context5.n = 1;
                    return runParse(rawFile, autoStepReveal, next);
                  case 1:
                    return _context5.a(2);
                }
              }, _callee4);
            }));
            return function handleToggleSplit(_x6) {
              return _ref17.apply(this, arguments);
            };
          }();
          var toggleSlide = function toggleSlide(idx) {
            setSelectedIndices(function (prev) {
              return prev.includes(idx) ? prev.filter(function (i) {
                return i !== idx;
              }) : [].concat(_toConsumableArray(prev), [idx]).sort(function (a, b) {
                return a - b;
              });
            });
          };
          var toggleAll = function toggleAll() {
            if (!parsed) return;
            if (selectedIndices.length === parsed.slides.length) setSelectedIndices([]);else setSelectedIndices(parsed.slides.map(function (_, i) {
              return i;
            }));
          };
          var chosenSlides = parsed ? selectedIndices.map(function (idx) {
            return structuredClone(parsed.slides[idx]);
          }) : [];
          return /* @__PURE__ */(0, import_jsx_runtime.jsx)("div", {
            dir: "rtl",
            className: "fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4",
            onClick: onClose,
            children: /* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
              className: "w-full max-w-4xl max-h-[90vh] flex flex-col rounded-2xl bg-white dark:bg-[#111a2e] border border-slate-200 dark:border-slate-700 shadow-2xl overflow-hidden text-slate-900 dark:text-slate-100",
              onClick: function onClick(e) {
                return e.stopPropagation();
              },
              children: [/* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
                className: "flex items-center justify-between px-5 py-3.5 border-b border-slate-200 dark:border-slate-800",
                children: [/* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
                  className: "flex items-center gap-2.5",
                  children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)(Presentation, {
                    className: "w-5 h-5 text-amber-500"
                  }), /* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
                    children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)("h2", {
                      className: "text-base font-bold font-display",
                      children: "استيراد PowerPoint (.pptx) لتسجيل الدرس"
                    }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("p", {
                      className: "text-xs text-slate-500 dark:text-slate-400",
                      children: "يحوّل شرائح البوربوينت إلى شرائح تفاعلية تظهر خطوة بخطوة «شوي شوي» أثناء التسجيل والشرح"
                    })]
                  })]
                }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("button", {
                  type: "button",
                  onClick: onClose,
                  className: "p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer",
                  children: /* @__PURE__ */(0, import_jsx_runtime.jsx)(X, {
                    className: "w-5 h-5"
                  })
                })]
              }), /* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
                className: "flex-1 overflow-y-auto studio-scroll p-5 space-y-4",
                children: [/* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
                  className: "flex flex-wrap items-center justify-between gap-3",
                  children: [/* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
                    className: "flex items-center gap-3",
                    children: [/* @__PURE__ */(0, import_jsx_runtime.jsxs)("button", {
                      type: "button",
                      onClick: function onClick() {
                        var _fileRef$current;
                        return (_fileRef$current = fileRef.current) === null || _fileRef$current === void 0 ? void 0 : _fileRef$current.click();
                      },
                      className: "flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-extrabold cursor-pointer",
                      children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)(Upload, {
                        className: "w-4 h-4"
                      }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("span", {
                        children: "اختيار ملف PowerPoint (.pptx)"
                      })]
                    }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("input", {
                      ref: fileRef,
                      type: "file",
                      accept: ".pptx,application/vnd.openxmlformats-officedocument.presentationml.presentation",
                      hidden: true,
                      onChange: handleFileChange
                    })]
                  }), parsed && /* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
                    className: "flex items-center gap-3 text-xs",
                    children: [/* @__PURE__ */(0, import_jsx_runtime.jsxs)("span", {
                      className: "font-bold text-slate-600 dark:text-slate-300",
                      children: [parsed.title, " (", parsed.slides.length, " شريحة)"]
                    }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("button", {
                      type: "button",
                      onClick: toggleAll,
                      className: "px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 font-bold cursor-pointer",
                      children: selectedIndices.length === parsed.slides.length ? "إلاء تحديد الكل".replace("إلاء", "إلغاء") : "تحديد جميع الشرائح"
                    })]
                  })]
                }), /* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
                  className: "p-3 rounded-xl bg-sky-500/10 border border-sky-500/30 flex flex-wrap items-center gap-4 text-xs",
                  children: [/* @__PURE__ */(0, import_jsx_runtime.jsxs)("label", {
                    className: "flex items-center gap-2 font-bold cursor-pointer",
                    children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)("input", {
                      type: "checkbox",
                      checked: autoStepReveal,
                      onChange: function onChange(e) {
                        return handleToggleAutoStep(e.target.checked);
                      },
                      className: "accent-amber-500 w-4 h-4"
                    }), /* @__PURE__ */(0, import_jsx_runtime.jsx)(ListOrdered, {
                      className: "w-4 h-4 text-amber-500 shrink-0"
                    }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("span", {
                      children: "تجهيز للظهور التدريجي «شوي شوي» أثناء التسجيل"
                    })]
                  }), /* @__PURE__ */(0, import_jsx_runtime.jsxs)("label", {
                    className: "flex items-center gap-2 font-semibold cursor-pointer",
                    children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)("input", {
                      type: "checkbox",
                      checked: splitParagraphs,
                      onChange: function onChange(e) {
                        return handleToggleSplit(e.target.checked);
                      },
                      className: "accent-sky-500 w-4 h-4"
                    }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("span", {
                      children: "تقسيم سطور وفقرات الشريحة لإظهارها سطراً بسطر"
                    })]
                  })]
                }), error && /* @__PURE__ */(0, import_jsx_runtime.jsx)("div", {
                  className: "p-3 rounded-xl bg-red-500/10 border border-red-500/40 text-red-500 text-xs font-semibold",
                  children: error
                }), loading && /* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
                  className: "py-16 flex flex-col items-center justify-center gap-3 text-slate-400",
                  children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)(LoaderCircle, {
                    className: "w-8 h-8 animate-spin text-amber-500"
                  }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("span", {
                    className: "text-sm",
                    children: "جاري قراءة شرائح PowerPoint وترتيب خطوات الشرح..."
                  })]
                }), !loading && parsed && /* @__PURE__ */(0, import_jsx_runtime.jsx)("div", {
                  className: "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3",
                  children: parsed.slides.map(function (slide, idx) {
                    var isSel = selectedIndices.includes(idx);
                    var textsCount = slide.elements.filter(function (e) {
                      return e.type === "text";
                    }).length;
                    var imgsCount = slide.elements.filter(function (e) {
                      return e.type === "image";
                    }).length;
                    var shapesCount = slide.elements.filter(function (e) {
                      return e.type === "geometry";
                    }).length;
                    var maxStep = slide.elements.reduce(function (acc, e) {
                      return Math.max(acc, e.step || 0);
                    }, 0);
                    var firstText = slide.elements.find(function (e) {
                      return e.type === "text";
                    });
                    var bg = slide.customBgColor || (slide.background === "dark" ? "#0f172a" : "#ffffff");
                    return /* @__PURE__ */(0, import_jsx_runtime.jsxs)("button", {
                      type: "button",
                      onClick: function onClick() {
                        return toggleSlide(idx);
                      },
                      className: "rounded-xl border-2 p-2.5 text-right transition-all cursor-pointer flex flex-col gap-2 ".concat(isSel ? "border-amber-500 bg-amber-500/10" : "border-slate-200 dark:border-slate-700 hover:border-sky-400"),
                      children: [/* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
                        className: "aspect-video w-full rounded-lg border border-slate-200 dark:border-slate-700 p-3 flex flex-col justify-between overflow-hidden",
                        style: {
                          backgroundColor: bg,
                          color: slide.background === "dark" ? "#f8fafc" : "#0f172a"
                        },
                        children: [/* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
                          className: "flex items-center justify-between gap-2",
                          children: [/* @__PURE__ */(0, import_jsx_runtime.jsxs)("span", {
                            className: "font-mono text-[11px] opacity-65",
                            children: ["شريحة ", idx + 1, maxStep > 0 ? " \xB7 ".concat(maxStep, " \u062E\u0637\u0648\u0629") : ""]
                          }), isSel && /* @__PURE__ */(0, import_jsx_runtime.jsx)("span", {
                            className: "w-5 h-5 rounded-full bg-amber-500 text-slate-950 flex items-center justify-center shrink-0",
                            children: /* @__PURE__ */(0, import_jsx_runtime.jsx)(Check, {
                              className: "w-3.5 h-3.5"
                            })
                          })]
                        }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("div", {
                          className: "text-xs font-bold line-clamp-2 leading-relaxed",
                          children: firstText && firstText.type === "text" ? decodeHtmlEntities(firstText.html) : slide.title
                        }), /* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
                          className: "flex items-center gap-3 text-[10px] opacity-75",
                          children: [/* @__PURE__ */(0, import_jsx_runtime.jsxs)("span", {
                            className: "flex items-center gap-1",
                            children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)(Type, {
                              className: "w-3 h-3"
                            }), textsCount]
                          }), /* @__PURE__ */(0, import_jsx_runtime.jsxs)("span", {
                            className: "flex items-center gap-1",
                            children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)(Image, {
                              className: "w-3 h-3"
                            }), imgsCount]
                          }), /* @__PURE__ */(0, import_jsx_runtime.jsxs)("span", {
                            className: "flex items-center gap-1",
                            children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)(Shapes, {
                              className: "w-3 h-3"
                            }), shapesCount]
                          })]
                        })]
                      }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("div", {
                        className: "text-xs font-bold truncate px-0.5",
                        children: slide.title
                      })]
                    }, slide.id);
                  })
                }), !loading && !parsed && !error && /* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
                  className: "py-16 text-center border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-2xl text-slate-500 dark:text-slate-400 space-y-2",
                  children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)(FileSpreadsheet, {
                    className: "w-10 h-10 mx-auto text-amber-500/70"
                  }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("div", {
                    className: "text-sm font-semibold",
                    children: "اختر أي ملف PowerPoint (.pptx) من جهازك"
                  }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("div", {
                    className: "text-xs opacity-80",
                    children: "تستطيع إظهار سطور وعناصر كل شريحة تدريجياً «شوي شوي» مع الكتابة فوقها وتسجيل الفيديو مباشرة"
                  })]
                })]
              }), /* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
                className: "flex flex-wrap items-center justify-end gap-2.5 px-5 py-3.5 border-t border-slate-200 dark:border-slate-800",
                children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)("button", {
                  type: "button",
                  onClick: onClose,
                  className: "px-4 py-2 rounded-xl bg-slate-200 dark:bg-slate-800 text-xs font-semibold cursor-pointer",
                  children: "إغلاق"
                }), mode === "board" && onAppendSlidesToLesson && /* @__PURE__ */(0, import_jsx_runtime.jsxs)("button", {
                  type: "button",
                  disabled: chosenSlides.length === 0,
                  onClick: function onClick() {
                    if (!parsed) return;
                    onAppendSlidesToLesson(chosenSlides, parsed.title);
                    onClose();
                  },
                  className: "flex items-center gap-2 px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold disabled:opacity-40 cursor-pointer disabled:cursor-default",
                  children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)(Check, {
                    className: "w-4 h-4"
                  }), /* @__PURE__ */(0, import_jsx_runtime.jsxs)("span", {
                    children: ["إضافة للدرس الحالي (", chosenSlides.length, " شريحة)"]
                  })]
                }), onCreateProjectFromSlides && /* @__PURE__ */(0, import_jsx_runtime.jsxs)("button", {
                  type: "button",
                  disabled: chosenSlides.length === 0,
                  onClick: function onClick() {
                    if (!parsed) return;
                    onCreateProjectFromSlides(parsed.title, chosenSlides);
                    onClose();
                  },
                  className: "flex items-center gap-2 px-5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-extrabold disabled:opacity-40 cursor-pointer disabled:cursor-default",
                  children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)(Presentation, {
                    className: "w-4 h-4"
                  }), /* @__PURE__ */(0, import_jsx_runtime.jsxs)("span", {
                    children: ["فتح كدرس شرائح جديد (", chosenSlides.length, ")"]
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