;
(function () {
  function _slicedToArray(r, e) { return _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
  function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
  function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
  function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
  function _iterableToArrayLimit(r, t) { var e = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r; if (null != e) { var l, n, i, a, u = [], o = !0, f = !1; try { if (i = (e = e.call(r)).next, 0 === t) { if (Object(e) !== e) return; o = !1; } else for (; !(o = (l = i.call(e)).done) && (u.push(l.value), u.length !== t); o = !0); } catch (r) { f = !0, n = r; } finally { try { if (!o && null != e.return && (a = e.return(), Object(a) !== a)) return; } finally { if (f) throw n; } } return u; } }
  System.register(["./index-legacy-B7vQdsce.js", "./upload-legacy-BuJ29Ks1.js"], function (_export, _context) {
    "use strict";

    var require_react, __toESM, createLucideIcon, X, Plus, Trash2, require_jsx_runtime, Image, makeId, Upload, __iconNode, FileText, import_react, import_jsx_runtime, MediaLibraryModal;
    return {
      setters: [function (_indexLegacy000Js) {
        require_react = _indexLegacy000Js.F;
        __toESM = _indexLegacy000Js.R;
        createLucideIcon = _indexLegacy000Js.h;
        X = _indexLegacy000Js.n;
        Plus = _indexLegacy000Js.o;
        Trash2 = _indexLegacy000Js.r;
        require_jsx_runtime = _indexLegacy000Js.t;
        Image = _indexLegacy000Js.u;
        makeId = _indexLegacy000Js.v;
      }, function (_uploadLegacy009Js) {
        Upload = _uploadLegacy009Js.t;
      }],
      execute: function execute() {
        // node_modules/lucide-react/dist/esm/icons/file-text.js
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
          d: "M10 9H8",
          key: "b1mrlr"
        }], ["path", {
          d: "M16 13H8",
          key: "t4e002"
        }], ["path", {
          d: "M16 17H8",
          key: "z1uh3a"
        }]];
        _export("t", FileText = createLucideIcon("file-text", __iconNode)); // src/components/media/MediaLibraryModal.tsx
        import_react = /* @__PURE__ */__toESM(require_react(), 1);
        import_jsx_runtime = require_jsx_runtime();
        _export("MediaLibraryModal", MediaLibraryModal = function MediaLibraryModal(_ref) {
          var media = _ref.media,
            onAddAsset = _ref.onAddAsset,
            onDeleteAsset = _ref.onDeleteAsset,
            onInsertImage = _ref.onInsertImage,
            onOpenPdf = _ref.onOpenPdf,
            onClose = _ref.onClose;
          var _ref2 = (0, import_react.useState)("all"),
            _ref3 = _slicedToArray(_ref2, 2),
            filter = _ref3[0],
            setFilter = _ref3[1];
          var fileRef = (0, import_react.useRef)(null);
          var filtered = media.filter(function (m) {
            return filter === "all" ? true : m.kind === filter;
          });
          var handleUpload = function handleUpload(e) {
            var _e$target$files;
            var file = (_e$target$files = e.target.files) === null || _e$target$files === void 0 ? void 0 : _e$target$files[0];
            if (!file) return;
            var reader = new FileReader();
            reader.onload = function () {
              if (typeof reader.result !== "string") return;
              onAddAsset({
                id: makeId("med"),
                name: file.name,
                kind: file.type === "application/pdf" ? "pdf" : "image",
                dataUrl: reader.result,
                mimeType: file.type,
                createdAt: Date.now()
              });
            };
            reader.readAsDataURL(file);
            e.target.value = "";
          };
          return /* @__PURE__ */(0, import_jsx_runtime.jsx)("div", {
            dir: "rtl",
            className: "fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4",
            onClick: onClose,
            children: /* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
              className: "w-full max-w-4xl max-h-[88vh] flex flex-col rounded-2xl bg-white dark:bg-[#111a2e] border border-slate-200 dark:border-slate-700 shadow-2xl overflow-hidden text-slate-900 dark:text-slate-100",
              onClick: function onClick(e) {
                return e.stopPropagation();
              },
              children: [/* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
                className: "flex items-center justify-between px-5 py-3.5 border-b border-slate-200 dark:border-slate-800",
                children: [/* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
                  children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)("h2", {
                    className: "text-base font-bold font-display",
                    children: "مكتبة الوسائط والملفات المحلية"
                  }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("p", {
                    className: "text-xs text-slate-500 dark:text-slate-400",
                    children: "جميع الصور وملفات الكتب والرسومات المحفوظة لإعادة استخدامها في أي درس"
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
                className: "flex flex-wrap items-center justify-between gap-3 px-5 py-3 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0f172a]",
                children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)("div", {
                  className: "flex items-center gap-1 p-1 rounded-xl bg-slate-200 dark:bg-slate-800",
                  children: [{
                    id: "all",
                    label: "الكل"
                  }, {
                    id: "image",
                    label: "الصور"
                  }, {
                    id: "pdf",
                    label: "ملفات PDF"
                  }].map(function (tab) {
                    return /* @__PURE__ */(0, import_jsx_runtime.jsx)("button", {
                      type: "button",
                      onClick: function onClick() {
                        return setFilter(tab.id);
                      },
                      className: "px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ".concat(filter === tab.id ? "bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-xs" : "text-slate-600 dark:text-slate-400"),
                      children: tab.label
                    }, tab.id);
                  })
                }), /* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
                  className: "flex items-center gap-2",
                  children: [/* @__PURE__ */(0, import_jsx_runtime.jsxs)("button", {
                    type: "button",
                    onClick: function onClick() {
                      var _fileRef$current;
                      return (_fileRef$current = fileRef.current) === null || _fileRef$current === void 0 ? void 0 : _fileRef$current.click();
                    },
                    className: "flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold cursor-pointer",
                    children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)(Upload, {
                      className: "w-4 h-4"
                    }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("span", {
                      children: "استيراد صورة أو ملف"
                    })]
                  }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("input", {
                    ref: fileRef,
                    type: "file",
                    accept: "image/*,application/pdf",
                    hidden: true,
                    onChange: handleUpload
                  })]
                })]
              }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("div", {
                className: "flex-1 overflow-y-auto studio-scroll p-5",
                children: filtered.length === 0 ? /* @__PURE__ */(0, import_jsx_runtime.jsx)("div", {
                  className: "py-16 text-center text-sm text-slate-500 dark:text-slate-400",
                  children: "لا توجد وسائط محفوظة بعد. يمكنك استيراد صور أو ملفات PDF من هنا أو من داخل السبورة."
                }) : /* @__PURE__ */(0, import_jsx_runtime.jsx)("div", {
                  className: "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4",
                  children: filtered.map(function (item) {
                    return /* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
                      className: "rounded-xl border border-slate-200 dark:border-slate-700/80 bg-slate-50 dark:bg-[#16213a] p-2.5 flex flex-col justify-between gap-2",
                      children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)("div", {
                        className: "h-32 rounded-lg bg-white dark:bg-[#0b1220] flex items-center justify-center overflow-hidden",
                        children: item.kind === "image" ? /* @__PURE__ */(0, import_jsx_runtime.jsx)("img", {
                          src: item.dataUrl,
                          alt: item.name,
                          className: "w-full h-full object-contain"
                        }) : /* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
                          className: "flex flex-col items-center gap-1.5 text-amber-500",
                          children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)(FileText, {
                            className: "w-9 h-9"
                          }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("span", {
                            className: "text-[11px] font-bold",
                            children: "PDF"
                          })]
                        })
                      }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("div", {
                        className: "text-xs font-semibold truncate",
                        title: item.name,
                        children: item.name
                      }), /* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
                        className: "flex items-center justify-between gap-1.5",
                        children: [item.kind === "image" && onInsertImage ? /* @__PURE__ */(0, import_jsx_runtime.jsxs)("button", {
                          type: "button",
                          onClick: function onClick() {
                            onInsertImage(item);
                            onClose();
                          },
                          className: "flex-1 flex items-center justify-center gap-1 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 text-[11px] font-bold cursor-pointer",
                          children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)(Plus, {
                            className: "w-3.5 h-3.5"
                          }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("span", {
                            children: "إدراج"
                          })]
                        }) : item.kind === "pdf" && onOpenPdf ? /* @__PURE__ */(0, import_jsx_runtime.jsxs)("button", {
                          type: "button",
                          onClick: function onClick() {
                            onClose();
                            onOpenPdf();
                          },
                          className: "flex-1 flex items-center justify-center gap-1 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-500 text-white text-[11px] font-bold cursor-pointer",
                          children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)(Image, {
                            className: "w-3.5 h-3.5"
                          }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("span", {
                            children: "تصفح الصفحات"
                          })]
                        }) : /* @__PURE__ */(0, import_jsx_runtime.jsx)("span", {
                          className: "text-[11px] text-slate-400",
                          children: "محفوظ"
                        }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("button", {
                          type: "button",
                          onClick: function onClick() {
                            return onDeleteAsset(item.id);
                          },
                          className: "p-1.5 rounded-lg bg-red-500/10 hover:bg-red-600 text-red-500 hover:text-white cursor-pointer",
                          title: "حذف من المكتبة",
                          children: /* @__PURE__ */(0, import_jsx_runtime.jsx)(Trash2, {
                            className: "w-3.5 h-3.5"
                          })
                        })]
                      })]
                    }, item.id);
                  })
                })
              })]
            })
          });
        });
      }
    };
  });
})();