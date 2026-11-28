import { F as __toESM, M as require_react, a as Presentation, b as decodeHtmlEntities, h as createLucideIcon, m as Check, n as X, t as require_jsx_runtime, u as Image } from "./index-Dw51wWI1.js";
import { t as LoaderCircle } from "./loader-circle-zcKLGvMg.js";
import { t as Upload } from "./upload-DbK_VjRc.js";
import { n as Shapes, r as ListOrdered, t as Type } from "./type-Cu0lf7XD.js";
import { parsePptxFile } from "./pptxEngine-Cf4W-Lv2.js";
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var FileSpreadsheet = createLucideIcon("file-spreadsheet", [
	["path", {
		d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",
		key: "1rqfz7"
	}],
	["path", {
		d: "M14 2v4a2 2 0 0 0 2 2h4",
		key: "tnqrlb"
	}],
	["path", {
		d: "M8 13h2",
		key: "yr2amv"
	}],
	["path", {
		d: "M14 13h2",
		key: "un5t4a"
	}],
	["path", {
		d: "M8 17h2",
		key: "2yhykz"
	}],
	["path", {
		d: "M14 17h2",
		key: "10kma7"
	}]
]);
// src/components/pptx/PptxImportModal.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var PptxImportModal = ({ mode, onCreateProjectFromSlides, onAppendSlidesToLesson, onClose }) => {
	const fileRef = (0, import_react.useRef)(null);
	const [rawFile, setRawFile] = (0, import_react.useState)(null);
	const [autoStepReveal, setAutoStepReveal] = (0, import_react.useState)(true);
	const [splitParagraphs, setSplitParagraphs] = (0, import_react.useState)(true);
	const [loading, setLoading] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)(null);
	const [parsed, setParsed] = (0, import_react.useState)(null);
	const [selectedIndices, setSelectedIndices] = (0, import_react.useState)([]);
	const runParse = async (file, stepOpt, splitOpt) => {
		setLoading(true);
		setError(null);
		try {
			const res = await parsePptxFile(file, {
				autoStepReveal: stepOpt,
				splitParagraphs: splitOpt
			});
			if (res.slides.length === 0) {
				setError("لم يتم العثور على شرائح صالحة داخل هذا الملف.");
				setParsed(null);
			} else {
				setParsed(res);
				setSelectedIndices(res.slides.map((_, idx) => idx));
			}
		} catch (_unused) {
			setError("تعذر قراءة ملف PowerPoint. تأكد أن الملف بصيغة .pptx الحديثة وأنه غير تالف أو محمي بكلمة مرور.");
		} finally {
			setLoading(false);
		}
	};
	const handleFileChange = async (e) => {
		var _e$target$files;
		const file = (_e$target$files = e.target.files) === null || _e$target$files === void 0 ? void 0 : _e$target$files[0];
		e.target.value = "";
		if (!file) return;
		setRawFile(file);
		await runParse(file, autoStepReveal, splitParagraphs);
	};
	const handleToggleAutoStep = async (next) => {
		setAutoStepReveal(next);
		if (rawFile) await runParse(rawFile, next, splitParagraphs);
	};
	const handleToggleSplit = async (next) => {
		setSplitParagraphs(next);
		if (rawFile) await runParse(rawFile, autoStepReveal, next);
	};
	const toggleSlide = (idx) => {
		setSelectedIndices((prev) => prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx].sort((a, b) => a - b));
	};
	const toggleAll = () => {
		if (!parsed) return;
		if (selectedIndices.length === parsed.slides.length) setSelectedIndices([]);
		else setSelectedIndices(parsed.slides.map((_, i) => i));
	};
	const chosenSlides = parsed ? selectedIndices.map((idx) => structuredClone(parsed.slides[idx])) : [];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		dir: "rtl",
		className: "fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4",
		onClick: onClose,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "w-full max-w-4xl max-h-[90vh] flex flex-col rounded-2xl bg-white dark:bg-[#111a2e] border border-slate-200 dark:border-slate-700 shadow-2xl overflow-hidden text-slate-900 dark:text-slate-100",
			onClick: (e) => e.stopPropagation(),
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between px-5 py-3.5 border-b border-slate-200 dark:border-slate-800",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Presentation, { className: "w-5 h-5 text-amber-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-base font-bold font-display",
							children: "استيراد PowerPoint (.pptx) لتسجيل الدرس"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-slate-500 dark:text-slate-400",
							children: "يحوّل شرائح البوربوينت إلى شرائح تفاعلية تظهر خطوة بخطوة «شوي شوي» أثناء التسجيل والشرح"
						})] })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onClose,
						className: "p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-5 h-5" })
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex-1 overflow-y-auto studio-scroll p-5 space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => {
										var _fileRef$current;
										return (_fileRef$current = fileRef.current) === null || _fileRef$current === void 0 ? void 0 : _fileRef$current.click();
									},
									className: "flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-extrabold cursor-pointer",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "اختيار ملف PowerPoint (.pptx)" })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									ref: fileRef,
									type: "file",
									accept: ".pptx,application/vnd.openxmlformats-officedocument.presentationml.presentation",
									hidden: true,
									onChange: handleFileChange
								})]
							}), parsed && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-3 text-xs",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "font-bold text-slate-600 dark:text-slate-300",
									children: [
										parsed.title,
										" (",
										parsed.slides.length,
										" شريحة)"
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: toggleAll,
									className: "px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 font-bold cursor-pointer",
									children: selectedIndices.length === parsed.slides.length ? "إلاء تحديد الكل".replace("إلاء", "إلغاء") : "تحديد جميع الشرائح"
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-3 rounded-xl bg-sky-500/10 border border-sky-500/30 flex flex-wrap items-center gap-4 text-xs",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "flex items-center gap-2 font-bold cursor-pointer",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "checkbox",
										checked: autoStepReveal,
										onChange: (e) => handleToggleAutoStep(e.target.checked),
										className: "accent-amber-500 w-4 h-4"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ListOrdered, { className: "w-4 h-4 text-amber-500 shrink-0" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "تجهيز للظهور التدريجي «شوي شوي» أثناء التسجيل" })
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "flex items-center gap-2 font-semibold cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "checkbox",
									checked: splitParagraphs,
									onChange: (e) => handleToggleSplit(e.target.checked),
									className: "accent-sky-500 w-4 h-4"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "تقسيم سطور وفقرات الشريحة لإظهارها سطراً بسطر" })]
							})]
						}),
						error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "p-3 rounded-xl bg-red-500/10 border border-red-500/40 text-red-500 text-xs font-semibold",
							children: error
						}),
						loading && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "py-16 flex flex-col items-center justify-center gap-3 text-slate-400",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-8 h-8 animate-spin text-amber-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-sm",
								children: "جاري قراءة شرائح PowerPoint وترتيب خطوات الشرح..."
							})]
						}),
						!loading && parsed && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3",
							children: parsed.slides.map((slide, idx) => {
								const isSel = selectedIndices.includes(idx);
								const textsCount = slide.elements.filter((e) => e.type === "text").length;
								const imgsCount = slide.elements.filter((e) => e.type === "image").length;
								const shapesCount = slide.elements.filter((e) => e.type === "geometry").length;
								const maxStep = slide.elements.reduce((acc, e) => Math.max(acc, e.step || 0), 0);
								const firstText = slide.elements.find((e) => e.type === "text");
								const bg = slide.customBgColor || (slide.background === "dark" ? "#0f172a" : "#ffffff");
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => toggleSlide(idx),
									className: `rounded-xl border-2 p-2.5 text-right transition-all cursor-pointer flex flex-col gap-2 ${isSel ? "border-amber-500 bg-amber-500/10" : "border-slate-200 dark:border-slate-700 hover:border-sky-400"}`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "aspect-video w-full rounded-lg border border-slate-200 dark:border-slate-700 p-3 flex flex-col justify-between overflow-hidden",
										style: {
											backgroundColor: bg,
											color: slide.background === "dark" ? "#f8fafc" : "#0f172a"
										},
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center justify-between gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "font-mono text-[11px] opacity-65",
													children: [
														"شريحة ",
														idx + 1,
														maxStep > 0 ? ` · ${maxStep} خطوة` : ""
													]
												}), isSel && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "w-5 h-5 rounded-full bg-amber-500 text-slate-950 flex items-center justify-center shrink-0",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-3.5 h-3.5" })
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "text-xs font-bold line-clamp-2 leading-relaxed",
												children: firstText && firstText.type === "text" ? decodeHtmlEntities(firstText.html) : slide.title
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-3 text-[10px] opacity-75",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "flex items-center gap-1",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Type, { className: "w-3 h-3" }), textsCount]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "flex items-center gap-1",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Image, { className: "w-3 h-3" }), imgsCount]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "flex items-center gap-1",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shapes, { className: "w-3 h-3" }), shapesCount]
													})
												]
											})
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-xs font-bold truncate px-0.5",
										children: slide.title
									})]
								}, slide.id);
							})
						}),
						!loading && !parsed && !error && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "py-16 text-center border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-2xl text-slate-500 dark:text-slate-400 space-y-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileSpreadsheet, { className: "w-10 h-10 mx-auto text-amber-500/70" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-sm font-semibold",
									children: "اختر أي ملف PowerPoint (.pptx) من جهازك"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-xs opacity-80",
									children: "تستطيع إظهار سطور وعناصر كل شريحة تدريجياً «شوي شوي» مع الكتابة فوقها وتسجيل الفيديو مباشرة"
								})
							]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center justify-end gap-2.5 px-5 py-3.5 border-t border-slate-200 dark:border-slate-800",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: onClose,
							className: "px-4 py-2 rounded-xl bg-slate-200 dark:bg-slate-800 text-xs font-semibold cursor-pointer",
							children: "إغلاق"
						}),
						mode === "board" && onAppendSlidesToLesson && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							disabled: chosenSlides.length === 0,
							onClick: () => {
								if (!parsed) return;
								onAppendSlidesToLesson(chosenSlides, parsed.title);
								onClose();
							},
							className: "flex items-center gap-2 px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold disabled:opacity-40 cursor-pointer disabled:cursor-default",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
								"إضافة للدرس الحالي (",
								chosenSlides.length,
								" شريحة)"
							] })]
						}),
						onCreateProjectFromSlides && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							disabled: chosenSlides.length === 0,
							onClick: () => {
								if (!parsed) return;
								onCreateProjectFromSlides(parsed.title, chosenSlides);
								onClose();
							},
							className: "flex items-center gap-2 px-5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-extrabold disabled:opacity-40 cursor-pointer disabled:cursor-default",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Presentation, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
								"فتح كدرس شرائح جديد (",
								chosenSlides.length,
								")"
							] })]
						})
					]
				})
			]
		})
	});
};
export { PptxImportModal };
