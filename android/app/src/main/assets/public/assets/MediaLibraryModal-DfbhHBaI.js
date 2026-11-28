import { L as __toESM, P as require_react, h as createLucideIcon, n as X, o as Plus, r as Trash2, t as require_jsx_runtime, u as Image, v as makeId } from "./index-BCeRGpWM.js";
import { t as Upload } from "./upload-BnIH2gQ8.js";
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var FileText = createLucideIcon("file-text", [
	["path", {
		d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",
		key: "1rqfz7"
	}],
	["path", {
		d: "M14 2v4a2 2 0 0 0 2 2h4",
		key: "tnqrlb"
	}],
	["path", {
		d: "M10 9H8",
		key: "b1mrlr"
	}],
	["path", {
		d: "M16 13H8",
		key: "t4e002"
	}],
	["path", {
		d: "M16 17H8",
		key: "z1uh3a"
	}]
]);
// src/components/media/MediaLibraryModal.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var MediaLibraryModal = ({ media, onAddAsset, onDeleteAsset, onInsertImage, onOpenPdf, onClose }) => {
	const [filter, setFilter] = (0, import_react.useState)("all");
	const fileRef = (0, import_react.useRef)(null);
	const filtered = media.filter((m) => filter === "all" ? true : m.kind === filter);
	const handleUpload = (e) => {
		var _e$target$files;
		const file = (_e$target$files = e.target.files) === null || _e$target$files === void 0 ? void 0 : _e$target$files[0];
		if (!file) return;
		const reader = new FileReader();
		reader.onload = () => {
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
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		dir: "rtl",
		className: "fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4",
		onClick: onClose,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "w-full max-w-4xl max-h-[88vh] flex flex-col rounded-2xl bg-white dark:bg-[#111a2e] border border-slate-200 dark:border-slate-700 shadow-2xl overflow-hidden text-slate-900 dark:text-slate-100",
			onClick: (e) => e.stopPropagation(),
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between px-5 py-3.5 border-b border-slate-200 dark:border-slate-800",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-base font-bold font-display",
						children: "مكتبة الوسائط والملفات المحلية"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-slate-500 dark:text-slate-400",
						children: "جميع الصور وملفات الكتب والرسومات المحفوظة لإعادة استخدامها في أي درس"
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onClose,
						className: "p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-5 h-5" })
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center justify-between gap-3 px-5 py-3 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0f172a]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex items-center gap-1 p-1 rounded-xl bg-slate-200 dark:bg-slate-800",
						children: [
							{
								id: "all",
								label: "الكل"
							},
							{
								id: "image",
								label: "الصور"
							},
							{
								id: "pdf",
								label: "ملفات PDF"
							}
						].map((tab) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setFilter(tab.id),
							className: `px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${filter === tab.id ? "bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-xs" : "text-slate-600 dark:text-slate-400"}`,
							children: tab.label
						}, tab.id))
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => {
								var _fileRef$current;
								return (_fileRef$current = fileRef.current) === null || _fileRef$current === void 0 ? void 0 : _fileRef$current.click();
							},
							className: "flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold cursor-pointer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "استيراد صورة أو ملف" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							ref: fileRef,
							type: "file",
							accept: "image/*,application/pdf",
							hidden: true,
							onChange: handleUpload
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex-1 overflow-y-auto studio-scroll p-5",
					children: filtered.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "py-16 text-center text-sm text-slate-500 dark:text-slate-400",
						children: "لا توجد وسائط محفوظة بعد. يمكنك استيراد صور أو ملفات PDF من هنا أو من داخل السبورة."
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4",
						children: filtered.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-xl border border-slate-200 dark:border-slate-700/80 bg-slate-50 dark:bg-[#16213a] p-2.5 flex flex-col justify-between gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "h-32 rounded-lg bg-white dark:bg-[#0b1220] flex items-center justify-center overflow-hidden",
									children: item.kind === "image" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src: item.dataUrl,
										alt: item.name,
										className: "w-full h-full object-contain"
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-col items-center gap-1.5 text-amber-500",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "w-9 h-9" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[11px] font-bold",
											children: "PDF"
										})]
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-xs font-semibold truncate",
									title: item.name,
									children: item.name
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-1.5",
									children: [item.kind === "image" && onInsertImage ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => {
											onInsertImage(item);
											onClose();
										},
										className: "flex-1 flex items-center justify-center gap-1 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 text-[11px] font-bold cursor-pointer",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "إدراج" })]
									}) : item.kind === "pdf" && onOpenPdf ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => {
											onClose();
											onOpenPdf();
										},
										className: "flex-1 flex items-center justify-center gap-1 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-500 text-white text-[11px] font-bold cursor-pointer",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Image, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "تصفح الصفحات" })]
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[11px] text-slate-400",
										children: "محفوظ"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => onDeleteAsset(item.id),
										className: "p-1.5 rounded-lg bg-red-500/10 hover:bg-red-600 text-red-500 hover:text-white cursor-pointer",
										title: "حذف من المكتبة",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-3.5 h-3.5" })
									})]
								})
							]
						}, item.id))
					})
				})
			]
		})
	});
};
export { MediaLibraryModal, FileText as t };
