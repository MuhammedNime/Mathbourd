;
(function () {
  function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag"; function i(r, n, o, i) { var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype); return _regeneratorDefine2(u, "_invoke", function (r, n, o) { var i, c, u, f = 0, p = o || [], y = !1, G = { p: 0, n: 0, v: e, a: d, f: d.bind(e, 4), d: function d(t, r) { return i = t, c = 0, u = e, G.n = r, a; } }; function d(r, n) { for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) { var o, i = p[t], d = G.p, l = i[2]; r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0)); } if (o || r > 1) return a; throw y = !0, n; } return function (o, p, l) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) { i || (c ? (c > 1 && (G.n = c < 3 ? -1 : u), d(c, u)) : G.v = u); try { if (f = 2, i) { if (c || (o = "next"), t = i[o]) { if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object"); if (!t.done) return t; u = t.value, c < 2 && (c = 0); } else 1 === c && (t = i.return) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1); i = e; } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break; } catch (t) { i = e, c = 1, u = t; } finally { f = 1; } } return { value: t, done: y }; }; }(r, o, i), !0), u; } var a = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} t = Object.getPrototypeOf; var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function () { return this; }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c); function f(e) { return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function () { return this; }), _regeneratorDefine2(u, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: f }; })(); }
  function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
  function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
  function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
  function _slicedToArray(r, e) { return _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
  function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
  function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
  function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
  function _iterableToArrayLimit(r, t) { var e = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r; if (null != e) { var l, n, i, a, u = [], o = !0, f = !1; try { if (i = (e = e.call(r)).next, 0 === t) { if (Object(e) !== e) return; o = !1; } else for (; !(o = (l = i.call(e)).done) && (u.push(l.value), u.length !== t); o = !0); } catch (r) { f = !0, n = r; } finally { try { if (!o && null != e.return && (a = e.return(), Object(a) !== a)) return; } finally { if (f) throw n; } } return u; } }
  System.register(["./index-legacy-B7vQdsce.js", "./loader-circle-legacy-34dKL4Z8.js"], function (_export, _context) {
    "use strict";

    var require_react, saveBlobSmart, shareBlobSmart, __toESM, Pencil, Film, Download, createLucideIcon, Check, X, Trash2, require_jsx_runtime, LoaderCircle, __iconNode, Share2, import_react, import_jsx_runtime, VideosLibraryModal;
    function fmtDuration(sec) {
      return "".concat(Math.floor(sec / 60).toString().padStart(2, "0"), ":").concat((sec % 60).toString().padStart(2, "0"));
    }
    return {
      setters: [function (_indexLegacy000Js) {
        require_react = _indexLegacy000Js.F;
        saveBlobSmart = _indexLegacy000Js.N;
        shareBlobSmart = _indexLegacy000Js.P;
        __toESM = _indexLegacy000Js.R;
        Pencil = _indexLegacy000Js.c;
        Film = _indexLegacy000Js.d;
        Download = _indexLegacy000Js.f;
        createLucideIcon = _indexLegacy000Js.h;
        Check = _indexLegacy000Js.m;
        X = _indexLegacy000Js.n;
        Trash2 = _indexLegacy000Js.r;
        require_jsx_runtime = _indexLegacy000Js.t;
      }, function (_loaderCircleLegacy006Js) {
        LoaderCircle = _loaderCircleLegacy006Js.t;
      }],
      execute: function execute() {
        // node_modules/lucide-react/dist/esm/icons/share-2.js
        /**
        * @license lucide-react v0.546.0 - ISC
        *
        * This source code is licensed under the ISC license.
        * See the LICENSE file in the root directory of this source tree.
        */
        __iconNode = [["circle", {
          cx: "18",
          cy: "5",
          r: "3",
          key: "gq8acd"
        }], ["circle", {
          cx: "6",
          cy: "12",
          r: "3",
          key: "w7nqdw"
        }], ["circle", {
          cx: "18",
          cy: "19",
          r: "3",
          key: "1xt0gg"
        }], ["line", {
          x1: "8.59",
          x2: "15.42",
          y1: "13.51",
          y2: "17.49",
          key: "47mynk"
        }], ["line", {
          x1: "15.41",
          x2: "8.59",
          y1: "6.51",
          y2: "10.49",
          key: "1n3mei"
        }]];
        Share2 = createLucideIcon("share-2", __iconNode); // src/components/recording/VideosLibraryModal.tsx
        import_react = /* @__PURE__ */__toESM(require_react(), 1);
        import_jsx_runtime = require_jsx_runtime();
        _export("VideosLibraryModal", VideosLibraryModal = function VideosLibraryModal(_ref2) {
          var videos = _ref2.videos,
            onRenameVideo = _ref2.onRenameVideo,
            onDeleteVideo = _ref2.onDeleteVideo,
            onToast = _ref2.onToast,
            onClose = _ref2.onClose;
          var _videos$0$id, _videos$, _ref, _videos$find;
          var _ref3 = (0, import_react.useState)((_videos$0$id = (_videos$ = videos[0]) === null || _videos$ === void 0 ? void 0 : _videos$.id) !== null && _videos$0$id !== void 0 ? _videos$0$id : null),
            _ref4 = _slicedToArray(_ref3, 2),
            selectedId = _ref4[0],
            setSelectedId = _ref4[1];
          var _ref5 = (0, import_react.useState)(null),
            _ref6 = _slicedToArray(_ref5, 2),
            videoUrl = _ref6[0],
            setVideoUrl = _ref6[1];
          var _ref7 = (0, import_react.useState)(null),
            _ref8 = _slicedToArray(_ref7, 2),
            editingId = _ref8[0],
            setEditingId = _ref8[1];
          var _ref9 = (0, import_react.useState)(""),
            _ref0 = _slicedToArray(_ref9, 2),
            draftTitle = _ref0[0],
            setDraftTitle = _ref0[1];
          var _ref1 = (0, import_react.useState)(null),
            _ref10 = _slicedToArray(_ref1, 2),
            confirmDeleteId = _ref10[0],
            setConfirmDeleteId = _ref10[1];
          var _ref11 = (0, import_react.useState)(null),
            _ref12 = _slicedToArray(_ref11, 2),
            busyAction = _ref12[0],
            setBusyAction = _ref12[1];
          (0, import_react.useEffect)(function () {
            if (videos.length > 0 && (!selectedId || !videos.some(function (v) {
              return v.id === selectedId;
            }))) setSelectedId(videos[0].id);
          }, [videos, selectedId]);
          var selected = (_ref = (_videos$find = videos.find(function (v) {
            return v.id === selectedId;
          })) !== null && _videos$find !== void 0 ? _videos$find : videos[0]) !== null && _ref !== void 0 ? _ref : null;
          (0, import_react.useEffect)(function () {
            if (!selected) {
              setVideoUrl(null);
              return;
            }
            var url = URL.createObjectURL(selected.blob);
            setVideoUrl(url);
            return function () {
              return URL.revokeObjectURL(url);
            };
          }, [selected === null || selected === void 0 ? void 0 : selected.id]);
          var extFor = function extFor(mime) {
            return mime.includes("mp4") ? "mp4" : "webm";
          };
          var handleDownload = /*#__PURE__*/function () {
            var _ref13 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee(v) {
              var safeTitle, res, msg, _t;
              return _regenerator().w(function (_context2) {
                while (1) switch (_context2.p = _context2.n) {
                  case 0:
                    if (!busyAction) {
                      _context2.n = 1;
                      break;
                    }
                    return _context2.a(2);
                  case 1:
                    setBusyAction("download");
                    _context2.p = 2;
                    if (!(!v.blob || v.blob.size === 0)) {
                      _context2.n = 3;
                      break;
                    }
                    onToast === null || onToast === void 0 || onToast("ملف الفيديو فارغ ولا يمكن تنزيله", "error");
                    return _context2.a(2);
                  case 3:
                    safeTitle = (v.title || "math_lesson").replace(/[^\u0600-\u06FFa-zA-Z0-9_-]/g, "_");
                    _context2.n = 4;
                    return saveBlobSmart(v.blob, "".concat(safeTitle, ".").concat(extFor(v.mimeType)), v.mimeType || "video/webm");
                  case 4:
                    res = _context2.v;
                    if (res.native) onToast === null || onToast === void 0 || onToast(res.shared ? "تم فتح نافذة الحفظ والمشاركة للفيديو" : "\u062A\u0645 \u062D\u0641\u0638 \u0627\u0644\u0641\u064A\u062F\u064A\u0648 \u0641\u064A \u0627\u0644\u062C\u0647\u0627\u0632: ".concat(res.path), "success");else onToast === null || onToast === void 0 || onToast("\u0628\u062F\u0623 \u062A\u0646\u0632\u064A\u0644 \u0627\u0644\u0641\u064A\u062F\u064A\u0648: ".concat(res.path || safeTitle), "success");
                    _context2.n = 6;
                    break;
                  case 5:
                    _context2.p = 5;
                    _t = _context2.v;
                    msg = _t instanceof Error ? _t.message : "تعذر تصدير الفيديو";
                    onToast === null || onToast === void 0 || onToast(msg, "error");
                  case 6:
                    _context2.p = 6;
                    setBusyAction(null);
                    return _context2.f(6);
                  case 7:
                    return _context2.a(2);
                }
              }, _callee, null, [[2, 5, 6, 7]]);
            }));
            return function handleDownload(_x) {
              return _ref13.apply(this, arguments);
            };
          }();
          var handleShare = /*#__PURE__*/function () {
            var _ref14 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2(v) {
              var safeTitle, res, msg, _t2;
              return _regenerator().w(function (_context3) {
                while (1) switch (_context3.p = _context3.n) {
                  case 0:
                    if (!busyAction) {
                      _context3.n = 1;
                      break;
                    }
                    return _context3.a(2);
                  case 1:
                    setBusyAction("share");
                    _context3.p = 2;
                    if (!(!v.blob || v.blob.size === 0)) {
                      _context3.n = 3;
                      break;
                    }
                    onToast === null || onToast === void 0 || onToast("ملف الفيديو فارغ ولا يمكن مشاركته", "error");
                    return _context3.a(2);
                  case 3:
                    safeTitle = (v.title || "math_lesson").replace(/[^\u0600-\u06FFa-zA-Z0-9_-]/g, "_");
                    _context3.n = 4;
                    return shareBlobSmart(v.blob, "".concat(safeTitle, ".").concat(extFor(v.mimeType)), v.mimeType || "video/webm", v.title);
                  case 4:
                    res = _context3.v;
                    onToast === null || onToast === void 0 || onToast(res.shared ? "تمت مشاركة الفيديو بنجاح" : "تم حفظ الفيديو على الجهاز", "success");
                    _context3.n = 6;
                    break;
                  case 5:
                    _context3.p = 5;
                    _t2 = _context3.v;
                    msg = _t2 instanceof Error ? _t2.message : "تعذر مشاركة الفيديو";
                    onToast === null || onToast === void 0 || onToast(msg, "error");
                  case 6:
                    _context3.p = 6;
                    setBusyAction(null);
                    return _context3.f(6);
                  case 7:
                    return _context3.a(2);
                }
              }, _callee2, null, [[2, 5, 6, 7]]);
            }));
            return function handleShare(_x2) {
              return _ref14.apply(this, arguments);
            };
          }();
          return /* @__PURE__ */(0, import_jsx_runtime.jsx)("div", {
            dir: "rtl",
            className: "fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-4",
            onClick: onClose,
            children: /* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
              className: "w-full max-w-5xl max-h-[90vh] flex flex-col rounded-2xl bg-white dark:bg-[#111a2e] border border-slate-200 dark:border-slate-700 shadow-2xl overflow-hidden text-slate-900 dark:text-slate-100",
              onClick: function onClick(e) {
                return e.stopPropagation();
              },
              children: [/* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
                className: "flex items-center justify-between px-5 py-3.5 border-b border-slate-200 dark:border-slate-800",
                children: [/* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
                  className: "flex items-center gap-2.5",
                  children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)(Film, {
                    className: "w-5 h-5 text-amber-500"
                  }), /* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
                    children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)("h2", {
                      className: "text-base font-bold font-display",
                      children: "الفيديوهات المسجلة وتجهيز النشر (YouTube 16:9)"
                    }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("p", {
                      className: "text-xs text-slate-500 dark:text-slate-400",
                      children: "معاينة الدروس المسجلة، إعادة التسمية، التنزيل إلى الجهاز أو المشاركة المباشرة"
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
              }), videos.length === 0 ? /* @__PURE__ */(0, import_jsx_runtime.jsx)("div", {
                className: "py-20 text-center text-sm text-slate-500 dark:text-slate-400",
                children: "لا توجد دروس مسجلة بعد. افتح أي درس واضغط على زر «تسجيل» لإنشاء فيديو 16:9 جاهز للنشر."
              }) : /* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
                className: "flex-1 grid grid-cols-1 lg:grid-cols-3 min-h-0 overflow-hidden",
                children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)("div", {
                  className: "lg:col-span-2 p-5 flex flex-col gap-3 bg-slate-50 dark:bg-[#0b1220] border-b lg:border-b-0 lg:border-l border-slate-200 dark:border-slate-800 overflow-y-auto studio-scroll",
                  children: selected && videoUrl && /* @__PURE__ */(0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, {
                    children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)("div", {
                      className: "aspect-video w-full rounded-xl overflow-hidden bg-black shadow-lg",
                      children: /* @__PURE__ */(0, import_jsx_runtime.jsx)("video", {
                        src: videoUrl,
                        controls: true,
                        className: "w-full h-full object-contain"
                      })
                    }), /* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
                      className: "flex flex-wrap items-center justify-between gap-3",
                      children: [/* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
                        children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)("div", {
                          className: "text-sm font-bold",
                          children: selected.title
                        }), /* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
                          className: "text-xs text-slate-500 dark:text-slate-400 font-mono tabular-nums mt-0.5",
                          children: [selected.width, "×", selected.height, " (16:9) · المدة", " ", fmtDuration(selected.durationSec), " ·", " ", (selected.blob.size / 1048576).toFixed(2), " MB"]
                        })]
                      }), /* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
                        className: "flex items-center gap-2",
                        children: [/* @__PURE__ */(0, import_jsx_runtime.jsxs)("button", {
                          type: "button",
                          disabled: busyAction !== null,
                          onClick: function onClick() {
                            return handleDownload(selected);
                          },
                          className: "flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 disabled:opacity-60 text-slate-950 text-xs font-extrabold cursor-pointer",
                          children: [busyAction === "download" ? /* @__PURE__ */(0, import_jsx_runtime.jsx)(LoaderCircle, {
                            className: "w-4 h-4 animate-spin"
                          }) : /* @__PURE__ */(0, import_jsx_runtime.jsx)(Download, {
                            className: "w-4 h-4"
                          }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("span", {
                            children: busyAction === "download" ? "جاري الحفظ..." : "\u062A\u0646\u0632\u064A\u0644 \u0648\u062D\u0641\u0638 (.".concat(extFor(selected.mimeType), ")")
                          })]
                        }), /* @__PURE__ */(0, import_jsx_runtime.jsxs)("button", {
                          type: "button",
                          disabled: busyAction !== null,
                          onClick: function onClick() {
                            return handleShare(selected);
                          },
                          className: "flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-sky-600 hover:bg-sky-500 disabled:opacity-60 text-white text-xs font-bold cursor-pointer",
                          children: [busyAction === "share" ? /* @__PURE__ */(0, import_jsx_runtime.jsx)(LoaderCircle, {
                            className: "w-4 h-4 animate-spin"
                          }) : /* @__PURE__ */(0, import_jsx_runtime.jsx)(Share2, {
                            className: "w-4 h-4"
                          }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("span", {
                            children: "مشاركة"
                          })]
                        })]
                      })]
                    })]
                  })
                }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("div", {
                  className: "p-4 overflow-y-auto studio-scroll space-y-2.5",
                  children: videos.map(function (v) {
                    var isSel = (selected === null || selected === void 0 ? void 0 : selected.id) === v.id;
                    return /* @__PURE__ */(0, import_jsx_runtime.jsx)("div", {
                      onClick: function onClick() {
                        return setSelectedId(v.id);
                      },
                      className: "rounded-xl p-3 border cursor-pointer transition-colors ".concat(isSel ? "border-amber-500 bg-amber-500/10" : "border-slate-200 dark:border-slate-800 hover:border-slate-400 dark:hover:border-slate-600"),
                      children: editingId === v.id ? /* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
                        className: "flex items-center gap-1.5",
                        onClick: function onClick(e) {
                          return e.stopPropagation();
                        },
                        children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)("input", {
                          type: "text",
                          value: draftTitle,
                          onChange: function onChange(e) {
                            return setDraftTitle(e.target.value);
                          },
                          className: "flex-1 rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 px-2 py-1 text-xs"
                        }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("button", {
                          type: "button",
                          onClick: function onClick() {
                            if (draftTitle.trim()) onRenameVideo(v.id, draftTitle.trim());
                            setEditingId(null);
                          },
                          className: "p-1.5 rounded-lg bg-emerald-600 text-white cursor-pointer",
                          children: /* @__PURE__ */(0, import_jsx_runtime.jsx)(Check, {
                            className: "w-3.5 h-3.5"
                          })
                        })]
                      }) : /* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
                        className: "flex items-start justify-between gap-2",
                        children: [/* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
                          className: "min-w-0",
                          children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)("div", {
                            className: "text-xs font-bold truncate",
                            children: v.title
                          }), /* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
                            className: "text-[11px] text-slate-500 dark:text-slate-400 font-mono tabular-nums mt-1",
                            children: [fmtDuration(v.durationSec), " ·", " ", (v.blob.size / 1048576).toFixed(1), " MB ·", " ", new Date(v.createdAt).toLocaleDateString("ar-EG")]
                          })]
                        }), /* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
                          className: "flex items-center gap-1 shrink-0",
                          onClick: function onClick(e) {
                            return e.stopPropagation();
                          },
                          children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)("button", {
                            type: "button",
                            onClick: function onClick() {
                              setEditingId(v.id);
                              setDraftTitle(v.title);
                            },
                            className: "p-1.5 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-800 cursor-pointer",
                            title: "تعديل الاسم",
                            children: /* @__PURE__ */(0, import_jsx_runtime.jsx)(Pencil, {
                              className: "w-3.5 h-3.5"
                            })
                          }), confirmDeleteId === v.id ? /* @__PURE__ */(0, import_jsx_runtime.jsx)("button", {
                            type: "button",
                            onClick: function onClick() {
                              onDeleteVideo(v.id);
                              setConfirmDeleteId(null);
                            },
                            className: "px-2 py-1 rounded-lg bg-red-600 text-white text-[11px] font-bold cursor-pointer",
                            children: "تأكيد الحذف"
                          }) : /* @__PURE__ */(0, import_jsx_runtime.jsx)("button", {
                            type: "button",
                            onClick: function onClick() {
                              return setConfirmDeleteId(v.id);
                            },
                            className: "p-1.5 rounded-lg hover:bg-red-500/15 text-red-500 cursor-pointer",
                            title: "حذف الفيديو",
                            children: /* @__PURE__ */(0, import_jsx_runtime.jsx)(Trash2, {
                              className: "w-3.5 h-3.5"
                            })
                          })]
                        })]
                      })
                    }, v.id);
                  })
                })]
              })]
            })
          });
        });
      }
    };
  });
})();