import { F as require_react, N as saveBlobSmart, P as shareBlobSmart, R as __toESM, c as Pencil, d as Film, f as Download, h as createLucideIcon, m as Check, n as X, r as Trash2, t as require_jsx_runtime } from "./index-BuyHHFfj.js";
import { t as LoaderCircle } from "./loader-circle-BxrExfw7.js";
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Share2 = createLucideIcon("share-2", [
	["circle", {
		cx: "18",
		cy: "5",
		r: "3",
		key: "gq8acd"
	}],
	["circle", {
		cx: "6",
		cy: "12",
		r: "3",
		key: "w7nqdw"
	}],
	["circle", {
		cx: "18",
		cy: "19",
		r: "3",
		key: "1xt0gg"
	}],
	["line", {
		x1: "8.59",
		x2: "15.42",
		y1: "13.51",
		y2: "17.49",
		key: "47mynk"
	}],
	["line", {
		x1: "15.41",
		x2: "8.59",
		y1: "6.51",
		y2: "10.49",
		key: "1n3mei"
	}]
]);
// src/components/recording/VideosLibraryModal.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
function fmtDuration(sec) {
	return `${Math.floor(sec / 60).toString().padStart(2, "0")}:${(sec % 60).toString().padStart(2, "0")}`;
}
var VideosLibraryModal = ({ videos, onRenameVideo, onDeleteVideo, onToast, onClose }) => {
	var _videos$0$id, _videos$, _ref, _videos$find;
	const [selectedId, setSelectedId] = (0, import_react.useState)((_videos$0$id = (_videos$ = videos[0]) === null || _videos$ === void 0 ? void 0 : _videos$.id) !== null && _videos$0$id !== void 0 ? _videos$0$id : null);
	const [videoUrl, setVideoUrl] = (0, import_react.useState)(null);
	const [editingId, setEditingId] = (0, import_react.useState)(null);
	const [draftTitle, setDraftTitle] = (0, import_react.useState)("");
	const [confirmDeleteId, setConfirmDeleteId] = (0, import_react.useState)(null);
	const [busyAction, setBusyAction] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		if (videos.length > 0 && (!selectedId || !videos.some((v) => v.id === selectedId))) setSelectedId(videos[0].id);
	}, [videos, selectedId]);
	const selected = (_ref = (_videos$find = videos.find((v) => v.id === selectedId)) !== null && _videos$find !== void 0 ? _videos$find : videos[0]) !== null && _ref !== void 0 ? _ref : null;
	(0, import_react.useEffect)(() => {
		if (!selected) {
			setVideoUrl(null);
			return;
		}
		const url = URL.createObjectURL(selected.blob);
		setVideoUrl(url);
		return () => URL.revokeObjectURL(url);
	}, [selected === null || selected === void 0 ? void 0 : selected.id]);
	const extFor = (mime) => mime.includes("mp4") ? "mp4" : "webm";
	const handleDownload = async (v) => {
		if (busyAction) return;
		setBusyAction("download");
		try {
			if (!v.blob || v.blob.size === 0) {
				onToast === null || onToast === void 0 || onToast("ملف الفيديو فارغ ولا يمكن تنزيله", "error");
				return;
			}
			const safeTitle = (v.title || "math_lesson").replace(/[^\u0600-\u06FFa-zA-Z0-9_-]/g, "_");
			const res = await saveBlobSmart(v.blob, `${safeTitle}.${extFor(v.mimeType)}`, v.mimeType || "video/webm");
			if (res.native) onToast === null || onToast === void 0 || onToast(res.shared ? "تم فتح نافذة الحفظ والمشاركة للفيديو" : `تم حفظ الفيديو في الجهاز: ${res.path}`, "success");
			else onToast === null || onToast === void 0 || onToast(`بدأ تنزيل الفيديو: ${res.path || safeTitle}`, "success");
		} catch (err) {
			const msg = err instanceof Error ? err.message : "تعذر تصدير الفيديو";
			onToast === null || onToast === void 0 || onToast(msg, "error");
		} finally {
			setBusyAction(null);
		}
	};
	const handleShare = async (v) => {
		if (busyAction) return;
		setBusyAction("share");
		try {
			if (!v.blob || v.blob.size === 0) {
				onToast === null || onToast === void 0 || onToast("ملف الفيديو فارغ ولا يمكن مشاركته", "error");
				return;
			}
			const safeTitle = (v.title || "math_lesson").replace(/[^\u0600-\u06FFa-zA-Z0-9_-]/g, "_");
			const res = await shareBlobSmart(v.blob, `${safeTitle}.${extFor(v.mimeType)}`, v.mimeType || "video/webm", v.title);
			onToast === null || onToast === void 0 || onToast(res.shared ? "تمت مشاركة الفيديو بنجاح" : "تم حفظ الفيديو على الجهاز", "success");
		} catch (err) {
			const msg = err instanceof Error ? err.message : "تعذر مشاركة الفيديو";
			onToast === null || onToast === void 0 || onToast(msg, "error");
		} finally {
			setBusyAction(null);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		dir: "rtl",
		className: "fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-4",
		onClick: onClose,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "w-full max-w-5xl max-h-[90vh] flex flex-col rounded-2xl bg-white dark:bg-[#111a2e] border border-slate-200 dark:border-slate-700 shadow-2xl overflow-hidden text-slate-900 dark:text-slate-100",
			onClick: (e) => e.stopPropagation(),
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between px-5 py-3.5 border-b border-slate-200 dark:border-slate-800",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Film, { className: "w-5 h-5 text-amber-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-base font-bold font-display",
						children: "الفيديوهات المسجلة وتجهيز النشر (YouTube 16:9)"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-slate-500 dark:text-slate-400",
						children: "معاينة الدروس المسجلة، إعادة التسمية، التنزيل إلى الجهاز أو المشاركة المباشرة"
					})] })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: onClose,
					className: "p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-5 h-5" })
				})]
			}), videos.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "py-20 text-center text-sm text-slate-500 dark:text-slate-400",
				children: "لا توجد دروس مسجلة بعد. افتح أي درس واضغط على زر «تسجيل» لإنشاء فيديو 16:9 جاهز للنشر."
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex-1 grid grid-cols-1 lg:grid-cols-3 min-h-0 overflow-hidden",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "lg:col-span-2 p-5 flex flex-col gap-3 bg-slate-50 dark:bg-[#0b1220] border-b lg:border-b-0 lg:border-l border-slate-200 dark:border-slate-800 overflow-y-auto studio-scroll",
					children: selected && videoUrl && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "aspect-video w-full rounded-xl overflow-hidden bg-black shadow-lg",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
							src: videoUrl,
							controls: true,
							className: "w-full h-full object-contain"
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-sm font-bold",
							children: selected.title
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-xs text-slate-500 dark:text-slate-400 font-mono tabular-nums mt-0.5",
							children: [
								selected.width,
								"×",
								selected.height,
								" (16:9) · المدة",
								" ",
								fmtDuration(selected.durationSec),
								" ·",
								" ",
								(selected.blob.size / 1048576).toFixed(2),
								" MB"
							]
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								disabled: busyAction !== null,
								onClick: () => handleDownload(selected),
								className: "flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 disabled:opacity-60 text-slate-950 text-xs font-extrabold cursor-pointer",
								children: [busyAction === "download" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-4 h-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: busyAction === "download" ? "جاري الحفظ..." : `تنزيل وحفظ (.${extFor(selected.mimeType)})` })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								disabled: busyAction !== null,
								onClick: () => handleShare(selected),
								className: "flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-sky-600 hover:bg-sky-500 disabled:opacity-60 text-white text-xs font-bold cursor-pointer",
								children: [busyAction === "share" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-4 h-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Share2, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "مشاركة" })]
							})]
						})]
					})] })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "p-4 overflow-y-auto studio-scroll space-y-2.5",
					children: videos.map((v) => {
						const isSel = (selected === null || selected === void 0 ? void 0 : selected.id) === v.id;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							onClick: () => setSelectedId(v.id),
							className: `rounded-xl p-3 border cursor-pointer transition-colors ${isSel ? "border-amber-500 bg-amber-500/10" : "border-slate-200 dark:border-slate-800 hover:border-slate-400 dark:hover:border-slate-600"}`,
							children: editingId === v.id ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-1.5",
								onClick: (e) => e.stopPropagation(),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									value: draftTitle,
									onChange: (e) => setDraftTitle(e.target.value),
									className: "flex-1 rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 px-2 py-1 text-xs"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => {
										if (draftTitle.trim()) onRenameVideo(v.id, draftTitle.trim());
										setEditingId(null);
									},
									className: "p-1.5 rounded-lg bg-emerald-600 text-white cursor-pointer",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-3.5 h-3.5" })
								})]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-start justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-xs font-bold truncate",
										children: v.title
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-[11px] text-slate-500 dark:text-slate-400 font-mono tabular-nums mt-1",
										children: [
											fmtDuration(v.durationSec),
											" ·",
											" ",
											(v.blob.size / 1048576).toFixed(1),
											" MB ·",
											" ",
											new Date(v.createdAt).toLocaleDateString("ar-EG")
										]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-1 shrink-0",
									onClick: (e) => e.stopPropagation(),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => {
											setEditingId(v.id);
											setDraftTitle(v.title);
										},
										className: "p-1.5 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-800 cursor-pointer",
										title: "تعديل الاسم",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { className: "w-3.5 h-3.5" })
									}), confirmDeleteId === v.id ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => {
											onDeleteVideo(v.id);
											setConfirmDeleteId(null);
										},
										className: "px-2 py-1 rounded-lg bg-red-600 text-white text-[11px] font-bold cursor-pointer",
										children: "تأكيد الحذف"
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setConfirmDeleteId(v.id),
										className: "p-1.5 rounded-lg hover:bg-red-500/15 text-red-500 cursor-pointer",
										title: "حذف الفيديو",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-3.5 h-3.5" })
									})]
								})]
							})
						}, v.id);
					})
				})]
			})]
		})
	});
};
export { VideosLibraryModal };
