;
(function () {
  function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
  function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag"; function i(r, n, o, i) { var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype); return _regeneratorDefine2(u, "_invoke", function (r, n, o) { var i, c, u, f = 0, p = o || [], y = !1, G = { p: 0, n: 0, v: e, a: d, f: d.bind(e, 4), d: function d(t, r) { return i = t, c = 0, u = e, G.n = r, a; } }; function d(r, n) { for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) { var o, i = p[t], d = G.p, l = i[2]; r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0)); } if (o || r > 1) return a; throw y = !0, n; } return function (o, p, l) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) { i || (c ? (c > 1 && (G.n = c < 3 ? -1 : u), d(c, u)) : G.v = u); try { if (f = 2, i) { if (c || (o = "next"), t = i[o]) { if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object"); if (!t.done) return t; u = t.value, c < 2 && (c = 0); } else 1 === c && (t = i.return) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1); i = e; } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break; } catch (t) { i = e, c = 1, u = t; } finally { f = 1; } } return { value: t, done: y }; }; }(r, o, i), !0), u; } var a = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} t = Object.getPrototypeOf; var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function () { return this; }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c); function f(e) { return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function () { return this; }), _regeneratorDefine2(u, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: f }; })(); }
  function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
  function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
  function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
  function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
  function _slicedToArray(r, e) { return _iterableToArrayLimit(r, e) || _unsupportedIterableToArray2(r, e) || _nonIterableRest(); }
  function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
  function _iterableToArrayLimit(r, t) { var e = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r; if (null != e) { var l, n, i, a, u = [], o = !0, f = !1; try { if (i = (e = e.call(r)).next, 0 === t) { if (Object(e) !== e) return; o = !1; } else for (; !(o = (l = i.call(e)).done) && (u.push(l.value), u.length !== t); o = !0); } catch (r) { f = !0, n = r; } finally { try { if (!o && null != e.return && (a = e.return(), Object(a) !== a)) return; } finally { if (f) throw n; } } return u; } }
  function _callSpread(a, e, l) { return a.apply(e, l); }
  function _toConsumableArray(r) { var a = _iterableToArray(r); return a === r ? _arrayLikeToArray2(r) : a || _unsupportedIterableToArray2(r) || _nonIterableSpread(); }
  function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
  function _unsupportedIterableToArray2(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray2(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray2(r, a) : void 0; } }
  function _iterableToArray(r) { var e = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r; if (null != e) { for (var t, o = [], a = e.call(r); !(t = a.next()).done;) o.push(t.value); return o; } }
  function _arrayLikeToArray2(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
  function _defineProperties(e, r) { for (var t = 0; t < r.length; t++) { var o = r[t]; o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o); } }
  function _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }
  function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
  function _toPrimitive(t, e) { if ("object" != _typeof(t) || !t) return t; var r; if ("undefined" != typeof Symbol && void 0 !== (r = t[Symbol.toPrimitive])) { var i = r.call(t, e || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === e ? String : Number)(t); }
  function _classCallCheck(a, n) { if (!(a instanceof n)) throw new TypeError("Cannot call a class as a function"); }
  function _callSuper(t, o, e) { return o = _getPrototypeOf(o), _possibleConstructorReturn(t, _isNativeReflectConstruct() ? Reflect.construct(o, e || [], _getPrototypeOf(t).constructor) : o.apply(t, e)); }
  function _possibleConstructorReturn(t, e) { if (e && ("object" == _typeof(e) || "function" == typeof e)) return e; if (void 0 !== e) throw new TypeError("Derived constructors may only return object or undefined"); return _assertThisInitialized(t); }
  function _assertThisInitialized(e) { if (void 0 === e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called"); return e; }
  function _inherits(t, e) { if ("function" != typeof e && null !== e) throw new TypeError("Super expression must either be null or a function"); t.prototype = Object.create(e && e.prototype, { constructor: { value: t, writable: !0, configurable: !0 } }), Object.defineProperty(t, "prototype", { writable: !1 }), e && _setPrototypeOf(t, e); }
  function _wrapNativeSuper(t) { var r = "function" == typeof Map ? new Map() : void 0; return _wrapNativeSuper = function _wrapNativeSuper(t) { if (null === t || !_isNativeFunction(t)) return t; if ("function" != typeof t) throw new TypeError("Super expression must either be null or a function"); if (void 0 !== r) { if (r.has(t)) return r.get(t); r.set(t, Wrapper); } function Wrapper() { return _construct(t, arguments, _getPrototypeOf(this).constructor); } return Wrapper.prototype = Object.create(t.prototype, { constructor: { value: Wrapper, enumerable: !1, writable: !0, configurable: !0 } }), _setPrototypeOf(Wrapper, t); }, _wrapNativeSuper(t); }
  function _construct(t, e, r) { if (_isNativeReflectConstruct()) return Reflect.construct.apply(null, arguments); var o = [null]; o.push.apply(o, e); var p = new (t.bind.apply(t, o))(); return r && _setPrototypeOf(p, r.prototype), p; }
  function _isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); } catch (t) {} return (_isNativeReflectConstruct = function _isNativeReflectConstruct() { return !!t; })(); }
  function _isNativeFunction(t) { try { return -1 !== Function.toString.call(t).indexOf("[native code]"); } catch (n) { return "function" == typeof t; } }
  function _setPrototypeOf(t, e) { return _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function (t, e) { return t.__proto__ = e, t; }, _setPrototypeOf(t, e); }
  function _getPrototypeOf(t) { return _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function (t) { return t.__proto__ || Object.getPrototypeOf(t); }, _getPrototypeOf(t); }
  function _createForOfIteratorHelper(r, e) { var t = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (!t) { if (Array.isArray(r) || (t = _unsupportedIterableToArray(r)) || e && r && "number" == typeof r.length) { t && (r = t); var _n = 0, F = function F() {}; return { s: F, n: function n() { return _n >= r.length ? { done: !0 } : { done: !1, value: r[_n++] }; }, e: function e(r) { throw r; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var o, a = !0, u = !1; return { s: function s() { t = t.call(r); }, n: function n() { var r = t.next(); return a = r.done, r; }, e: function e(r) { u = !0, o = r; }, f: function f() { try { a || null == t.return || t.return(); } finally { if (u) throw o; } } }; }
  function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
  function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
  System.register(["./index-legacy-B7vQdsce.js", "./MediaLibraryModal-legacy-Bn3sSaCA.js", "./type-legacy-Cq1bHQUi.js"], function (_export, _context) {
    "use strict";

    var renderPageToDataUrl, drawEquationElementOnContext, drawTextElementOnContext, drawStrokeOnContext, require_react, __vitePreload, exportProjectPdf, __toESM, downloadPagePng, drawGridOnCanvas, createProportionCoverPage, Presentation, Pencil, Film, Download, createPageFromTemplate, createLucideIcon, Sun, roundRectPath, Moon, Check, X, Plus, Copy, Trash2, Play, require_jsx_runtime, Image$1, makeId, drawGeometryElementOnContext, _objectSpread2, MediaLibraryModal, FileText, Shapes, ListOrdered, Type, __iconNode$45, ArrowRight, __iconNode$44, Calculator, __iconNode$43, Camera, __iconNode$42, ChevronLeft, __iconNode$41, ChevronRight, __iconNode$40, ChevronUp, __iconNode$39, CircleDot, __iconNode$38, Circle, __iconNode$37, ClipboardPaste, __iconNode$36, Clock, __iconNode$35, Compass, __iconNode$34, Delete, __iconNode$33, Eraser, __iconNode$32, EyeOff, __iconNode$31, Eye, __iconNode$30, Focus, __iconNode$29, Grid3x3, __iconNode$28, GripHorizontal, __iconNode$27, Hand, __iconNode$26, Highlighter, __iconNode$25, LockOpen, __iconNode$24, Lock, __iconNode$23, Maximize2, __iconNode$22, Maximize, __iconNode$21, MicOff, __iconNode$20, Mic, __iconNode$19, MousePointer2, __iconNode$18, PanelLeft, __iconNode$17, PanelTopClose, __iconNode$16, Pause, __iconNode$15, RectangleHorizontal, __iconNode$14, Redo2, __iconNode$13, RefreshCw, __iconNode$12, RotateCcw, __iconNode$11, RotateCw, __iconNode$10, Ruler, __iconNode$9, Sigma, __iconNode$8, Sparkles, __iconNode$7, Square, __iconNode$6, Timer, __iconNode$5, TriangleAlert, __iconNode$4, Undo2, __iconNode$3, VideoOff, __iconNode$2, Video, __iconNode$1, ZoomIn, __iconNode, ZoomOut, import_react, ParseError, uppercase, hyphenate, ESCAPE_LOOKUP, ESCAPE_REGEX, escape, _getBaseElem, characterNodesTypes, isCharacterBox, protocolFromUrl, SETTINGS_SCHEMA, Settings, Style, D, Dc, T, Tc, S, Sc, SS, SSc, styles, _sup, _sub, _fracNum, _fracDen, _cramp, text$1, Style$1, scriptData, allBlocks, doubleBrushStroke, hLinePad, sqrtMain, sqrtSize1, sqrtSize2, sqrtSize3, sqrtSize4, phasePath, sqrtTall, sqrtPath, innerPath, path, tallDelim, DocumentFragment, ptPerUnit, relativeUnit, validUnit, calculateSize, makeEm, createClass, cssStyleToString, initNode, _toNode, invalidAttributeNameRegex, _toMarkup, Span, Anchor, Img, iCombinations, SymbolNode, SvgNode, PathNode, LineNode, hasHtmlDomChildren, fontMetricsData, sigmasAndXis, extraCharacterMap, fontMetricsBySizeIndex, symbols, math, text, main, ams, accent, bin, close, inner, mathord, op, open, punct, rel, spacing, textord, ligatures, mathTextSymbols, i, ch, textSymbols, _i, _ch, letters, _i2, _ch2, wideChar, _i3, _ch3, _i4, _ch4, extraLatin, _i5, _ch5, boldUpright, italic, boldItalic, script, noFont, fraktur, doubleStruck, boldFraktur, sansSerif, boldSansSerif, italicSansSerif, monospace, wideLatinLetterData, wideNumeralData, wideCharacterFont, lookupSymbol, makeSymbol, mathsym, boldSymbol, makeOrd, canCombine, tryCombineChars, sizeElementFromChildren, makeSpan, makeSvgSpan, makeLineSpan, makeAnchor, makeFragment, wrapFragment, getVListChildrenAndDepth, makeVList, makeGlue, retrieveTextFontName, fontMap, svgData, staticSvg, thinspace, mediumspace, thickspace, spacings, tightSpacings, _functions, _htmlGroupBuilders, _mathmlGroupBuilders, normalizeArgument, ordargument, binLeftCanceller, binRightCanceller, styleMap$1, DomEnum, buildExpression$1, _traverseNonSpaceNodes, checkPartialGroup, _getOutermostNode, getTypeOfDomTree, makeNullDelimiter, buildGroup$1, MathNode, TextNode, SpaceNode, noVariantSymbols, rowLikeTypes, makeText, makeRow, mathFontVariants, getVariant, buildExpression, buildExpressionRow, buildGroup, sizeStyleMap, sizeMultipliers, sizeAtStyle, Options, optionsFromSettings, displayWrap, buildTree, buildHTMLTree, stretchyCodePoint, stretchyMathML, katexImagesData, wideAccentLabels, stretchySvg, stretchyEnclose, atomList, nonAtomList, Atoms, NonAtoms, _getBaseSymbol2, htmlBuilder$a, mathmlBuilder$9, NON_STRETCHY_ACCENT_REGEX, paddedNode, binrelClass, cdArrowFunctionName, newCell, isStartOfArrow, isLabelEnd, htmlBuilder$8, mathmlBuilder$7, globalMap, checkControlSequence, getRHS, letCommand, getMetrics, styleWrap, centerSpan, makeSmallDelim, mathrmSize, makeLargeDelim, makeGlyphSpan, makeInner, lapInEms, lap, verts, doubleVerts, makeStackedDelim, vbPad, emPad, sqrtSvg, makeSqrtImage, stackLargeDelimiters, stackAlwaysDelimiters, stackNeverDelimiters, sizeToMaxHeight, makeSizedDelim, stackNeverDelimiterSequence, stackAlwaysDelimiterSequence, stackLargeDelimiterSequence, delimTypeToFont, traverseSequence, makeCustomSizedDelim, makeLeftRightDelim, delimiterSizes, delimiters, htmlBuilder$7, mathmlBuilder$6, _environments, _macros, SourceLocation, Token, validateAmsEnvironmentContext, gatherEnvironments, htmlBuilder$6, alignMap, mathmlBuilder$5, alignedHandler, environments, htmlBuilder$5, mathmlBuilder$4, fontAliases, htmlBuilder$4, mathmlBuilder$3, wrapWithStyle, stylArray, delimFromValue, htmlBuilder$3, mathmlBuilder$2, sizeData, chooseMathStyle, assembleSupSub, noSuccessor, htmlBuilder$2, mathmlBuilder$1, singleCharBigOps, singleCharIntegrals, htmlBuilder$1, mathmlBuilder, handler, sizeFuncs, htmlBuilder, styleMap, htmlBuilderDelegate, defaultVariant, cssSpace, regularSpace, pad, textFontFamilies, textFontWeights, textFontShapes, optionsWithFont, makeVerb, functions, spaceRegexString, controlWordRegexString, controlSymbolRegexString, controlWordWhitespaceRegexString, controlSpaceRegexString, combiningDiacriticalMarkString, combiningDiacriticalMarksEndRegex, tokenRegexString, Lexer, Namespace, macros, digitToNumber, newcommand, dotsByToken, dotsbGroups, spaceAfterDots, latexRaiseA, braketHelper, implicitCommands, MacroExpander, unicodeSubRegEx, uSubsAndSups, unicodeAccents, unicodeSymbols, Parser, parseTree, render, renderToString, generateParseTree, renderError, renderToDomTree, renderToHTMLTree, version, __domTree, katex, import_jsx_runtime, GeometryRenderer, RulerWidget, ProtractorWidget, TABS, QUICK_KEYPAD, EQ_COLORS, EQ_BG_PRESETS, EquationEditorModal, RecordingStudioPanel, TeacherGadgets, PdfImportModal, PptxImportModal, PEN_COLORS, DOCK_COLORS, DOCK_WIDTHS, MATH_PALETTE_SYMBOLS, GEOMETRY_CATALOG, BACKGROUNDS, BoardWorkspace;
    function getImplicitDefault(type) {
      if (typeof type !== "string") return type.enum[0];
      switch (type) {
        case "boolean":
          return false;
        case "string":
          return "";
        case "number":
          return 0;
        case "object":
          return {};
        default:
          throw new Error("Unexpected schema type; settings must declare an explicit default.");
      }
    }
    function getDefaultValue(schema) {
      if (Object.prototype.hasOwnProperty.call(schema, "default") && schema.default !== void 0) return schema.default;
      return getImplicitDefault(Array.isArray(schema.type) ? schema.type[0] : schema.type);
    }
    function applySetting(target, prop, options, schema) {
      var optionValue = Object.prototype.hasOwnProperty.call(options, prop) ? options[prop] : void 0;
      var processor = Object.prototype.hasOwnProperty.call(schema, "processor") ? schema.processor : void 0;
      target[prop] = optionValue !== void 0 ? processor ? processor(optionValue) : optionValue : getDefaultValue(schema);
    }
    /**
    * The main Settings object
    *
    * The current options stored are:
    *  - displayMode: Whether the expression should be typeset as inline math
    *                 (false, the default), meaning that the math starts in
    *                 \textstyle and is placed in an inline-block); or as display
    *                 math (true), meaning that the math starts in \displaystyle
    *                 and is placed in a block with vertical margin.
    */

    /**
    * Given a codepoint, return the name of the script or script family
    * it is from, or null if it is not part of a known block
    */
    function scriptFromCodepoint(codepoint) {
      for (var i = 0; i < scriptData.length; i++) {
        var script = scriptData[i];
        for (var _i = 0; _i < script.blocks.length; _i++) {
          var block = script.blocks[_i];
          if (codepoint >= block[0] && codepoint <= block[1]) return script.name;
        }
      }
      return null;
    }
    /**
    * A flattened version of all the supported blocks in a single array.
    * This is an optimization to make supportedCodepoint() fast.
    */

    /**
    * Given a codepoint, return true if it falls within one of the
    * scripts or script families defined above and false otherwise.
    *
    * Micro benchmarks shows that this is faster than
    * /[\u3000-\u30FF\u4E00-\u9FAF\uFF00-\uFF60\uAC00-\uD7AF\u0900-\u109F]/.test()
    * in Firefox, Chrome and Node.
    */
    function supportedCodepoint(codepoint) {
      for (var i = 0; i < allBlocks.length; i += 2) if (codepoint >= allBlocks[i] && codepoint <= allBlocks[i + 1]) return true;
      return false;
    }
    /**
    * This file provides support to domTree.js and delimiter.js.
    * It's a storehouse of path geometry for SVG images.
    */

    function isMathDomNode(node) {
      return "toText" in node;
    }
    /**
    * This node represents a document fragment, which contains elements, but when
    * placed into the DOM doesn't have any representation itself. It only contains
    * children and doesn't have any DOM node properties.
    */

    function assertSymbolDomNode(group) {
      if (group instanceof SymbolNode) return group;else throw new Error("Expected symbolNode but got " + String(group) + ".");
    }
    function assertSpan(group) {
      if (group instanceof Span) return group;else throw new Error("Expected span<HtmlDomNode> but got " + String(group) + ".");
    }
    /**
    * Whether an HtmlDomNode has HtmlDomNode children.
    * HtmlDomNode is a base type representing a union of
    * SymbolNode, SvgSpan, DomSpan, Anchor, and documentFragment.
    * In the last three cases, the children are HtmlDomNode[].
    */

    /**
    * This function adds new font metrics to default metricMap
    * It can also override existing metrics
    */
    function setFontMetrics(fontName, metrics) {
      fontMetricsData[fontName] = metrics;
    }
    /**
    * This function is a convenience function for looking up information in the
    * metricMap table. It takes a character as a string, and a font.
    *
    * Note: the `width` property may be undefined if fontMetricsData.js wasn't
    * built using `Make extended_metrics`.
    */
    function getCharacterMetrics(character, font, mode) {
      if (!fontMetricsData[font]) throw new Error("Font metrics not found for font: " + font + ".");
      var ch = character.charCodeAt(0);
      var metrics = fontMetricsData[font][ch];
      if (!metrics && character[0] in extraCharacterMap) {
        ch = extraCharacterMap[character[0]].charCodeAt(0);
        metrics = fontMetricsData[font][ch];
      }
      if (!metrics && mode === "text") {
        if (supportedCodepoint(ch)) metrics = fontMetricsData[font][77];
      }
      if (metrics) return {
        depth: metrics[0],
        height: metrics[1],
        italic: metrics[2],
        skew: metrics[3],
        width: metrics[4]
      };
    }
    /**
    * Get the font metrics for a given size.
    */
    function getGlobalMetrics(size) {
      var sizeIndex;
      if (size >= 5) sizeIndex = 0;else if (size >= 3) sizeIndex = 1;else sizeIndex = 2;
      if (!fontMetricsBySizeIndex[sizeIndex]) {
        var metrics = fontMetricsBySizeIndex[sizeIndex] = {
          cssEmPerMu: sigmasAndXis.quad[sizeIndex] / 18
        };
        for (var _i6 = 0, _Object$keys = Object.keys(sigmasAndXis); _i6 < _Object$keys.length; _i6++) {
          var key = _Object$keys[_i6];
          metrics[key] = sigmasAndXis[key][sizeIndex];
        }
      }
      return fontMetricsBySizeIndex[sizeIndex];
    }
    /**
    * This file holds a list of all no-argument functions and single-character
    * symbols (like 'a' or ';').
    *
    * For each of the symbols, there are three properties they can have:
    * - font (required): the font to be used for this symbol. Either "main" (the
    normal font), or "ams" (the ams fonts).
    * - group (required): the ParseNode group type the symbol should have (i.e.
    "textord", "mathord", etc).
    See https://github.com/KaTeX/KaTeX/wiki/Examining-TeX#group-types
    * - replace: the character that this symbol or function should be
    *   replaced with (i.e. "\phi" has a replace value of "\u03d5", the phi
    *   character in the main font).
    *
    * The outermost map in the table indicates what mode the symbols should be
    * accepted in (e.g. "math" or "text").
    */

    /** `acceptUnicodeChar = true` is only applicable if `replace` is set. */
    function defineSymbol(mode, font, group, replace, name, acceptUnicodeChar) {
      symbols[mode][name] = {
        font: font,
        group: group,
        replace: replace
      };
      if (acceptUnicodeChar && replace) symbols[mode][replace] = symbols[mode][name];
    }
    function handleStrict(params) {
      var strict = params.strict,
        errorCode = params.errorCode,
        errorMsg = params.errorMsg,
        token = params.token,
        report = params.report;
      var behavior = strict;
      if (typeof strict === "function") {
        if (report) behavior = strict(errorCode, errorMsg, token);else try {
          behavior = strict(errorCode, errorMsg, token);
        } catch (error) {
          behavior = "error";
        }
      }
      switch (behavior) {
        case true:
        case "error":
          if (report) throw new ParseError("LaTeX-incompatible input and strict mode is set to 'error': " + (errorMsg + " [" + errorCode + "]"), token);else return true;
        case false:
        case "ignore":
          if (!report) return false;
          break;
        default:
          typeof console !== "undefined" && console.warn("LaTeX-incompatible input and strict mode is set to 'warn': " + (errorMsg + " [" + errorCode + "]"));
          if (!report) return false;
      }
    }
    /**
    * This module contains general functions that can be used for building
    * different kinds of domTree nodes in a consistent manner.
    */
    /**
    * Looks up the given symbol in fontMetrics, after applying any symbol
    * replacements defined in symbol.js
    */

    function defineFunction(data) {
      var type = data.type,
        names = data.names,
        htmlBuilder = data.htmlBuilder,
        mathmlBuilder = data.mathmlBuilder;
      for (var i = 0; i < names.length; ++i) _functions[names[i]] = data;
      if (type) {
        if (htmlBuilder) _htmlGroupBuilders[type] = htmlBuilder;
        if (mathmlBuilder) _mathmlGroupBuilders[type] = mathmlBuilder;
      }
    }
    /**
    * Use this to register only the HTML and MathML builders for a function (e.g.
    * if the function's ParseNode is generated in Parser.js rather than via a
    * stand-alone handler provided to `defineFunction`).
    */
    function defineFunctionBuilders(_ref) {
      var type = _ref.type,
        htmlBuilder = _ref.htmlBuilder,
        mathmlBuilder = _ref.mathmlBuilder;
      if (htmlBuilder) _htmlGroupBuilders[type] = htmlBuilder;
      if (mathmlBuilder) _mathmlGroupBuilders[type] = mathmlBuilder;
    }
    /**
    * Combine an array of HTML DOM nodes (e.g., the output of `buildExpression`)
    * into an unbreakable HTML node of class .katex-base, with proper struts to
    * guarantee correct vertical extent.  `buildHTML` calls this repeatedly to
    * make up the entire expression as a sequence of unbreakable units.
    */
    function buildHTMLUnbreakable(children, options) {
      var body = makeSpan(["katex-base"], children, options);
      var strut = makeSpan(["katex-strut"]);
      strut.style.height = makeEm(body.height + body.depth);
      if (body.depth) strut.style.verticalAlign = makeEm(-body.depth);
      body.children.unshift(strut);
      return body;
    }
    /**
    * Take an entire parse tree, and build it into an appropriate set of HTML
    * nodes.
    */
    function buildHTML(tree, options) {
      var tag = null;
      if (tree.length === 1 && tree[0].type === "tag") {
        tag = tree[0].tag;
        tree = tree[0].body;
      }
      var expression = buildExpression$1(tree, options, "root");
      var eqnNum;
      if (expression.length === 2 && expression[1].hasClass("katex-tag")) eqnNum = expression.pop();
      var children = [];
      var parts = [];
      for (var i = 0; i < expression.length; i++) {
        parts.push(expression[i]);
        if (expression[i].hasClass("mbin") || expression[i].hasClass("mrel") || expression[i].hasClass("allowbreak")) {
          var nobreak = false;
          while (i < expression.length - 1 && expression[i + 1].hasClass("mspace") && !expression[i + 1].hasClass("katex-newline")) {
            i++;
            parts.push(expression[i]);
            if (expression[i].hasClass("nobreak")) nobreak = true;
          }
          if (!nobreak) {
            children.push(buildHTMLUnbreakable(parts, options));
            parts = [];
          }
        } else if (expression[i].hasClass("katex-newline")) {
          parts.pop();
          if (parts.length > 0) {
            children.push(buildHTMLUnbreakable(parts, options));
            parts = [];
          }
          children.push(expression[i]);
        }
      }
      if (parts.length > 0) children.push(buildHTMLUnbreakable(parts, options));
      var tagChild;
      if (tag) {
        tagChild = buildHTMLUnbreakable(buildExpression$1(tag, options, true), options);
        tagChild.classes = ["katex-tag"];
        children.push(tagChild);
      } else if (eqnNum) children.push(eqnNum);
      var htmlNode = makeSpan(["katex-html"], children);
      htmlNode.setAttribute("aria-hidden", "true");
      if (tagChild) {
        var strut = tagChild.children[0];
        strut.style.height = makeEm(htmlNode.height + htmlNode.depth);
        if (htmlNode.depth) strut.style.verticalAlign = makeEm(-htmlNode.depth);
      }
      return htmlNode;
    }
    /**
    * These objects store data about MathML nodes. This is the MathML equivalent
    * of the types in domTree.js. Since MathML handles its own rendering, and
    * since we're mainly using MathML to improve accessibility, we don't manage
    * any of the styling state that the plain DOM nodes do.
    *
    * The `toNode` and `toMarkup` functions work similarly to how they do in
    * domTree.js, creating namespaced DOM nodes and HTML text markup respectively.
    */
    function newDocumentFragment(children) {
      return new DocumentFragment(children);
    }
    /**
    * This node represents a general purpose MathML node of any type. The
    * constructor requires the type of node to create (for example, `"mo"` or
    * `"mspace"`, corresponding to `<mo>` and `<mspace>` tags).
    */

    /**
    * Check for <mi>.</mi> which is how a dot renders in MathML,
    * or <mo separator="true" lspace="0em" rspace="0em">,</mo>
    * which is how a braced comma {,} renders in MathML
    */
    function isNumberPunctuation(group) {
      if (!group) return false;
      if (group.type === "mi" && group.children.length === 1) {
        var child = group.children[0];
        return child instanceof TextNode && child.text === ".";
      } else if (group.type === "mo" && group.children.length === 1 && group.getAttribute("separator") === "true" && group.getAttribute("lspace") === "0em" && group.getAttribute("rspace") === "0em") {
        var _child = group.children[0];
        return _child instanceof TextNode && _child.text === ",";
      } else return false;
    }
    /**
    * Takes a list of nodes, builds them, and returns a list of the generated
    * MathML nodes.  Also combine consecutive <mtext> outputs into a single
    * <mtext> tag.
    */

    /**
    * Takes a full parse tree and settings and builds a MathML representation of
    * it. In particular, we put the elements from building the parse tree into a
    * <semantics> tag so we can also include that TeX source as an annotation.
    *
    * Note that we actually return a domTree element with a `<math>` inside it so
    * we can do appropriate styling.
    */
    function buildMathML(tree, texExpression, options, isDisplayMode, forMathmlOnly) {
      var expression = buildExpression(tree, options);
      var wrapper;
      if (expression.length === 1 && expression[0] instanceof MathNode && rowLikeTypes.has(expression[0].type)) wrapper = expression[0];else wrapper = new MathNode("mrow", expression);
      var annotation = new MathNode("annotation", [new TextNode(texExpression)]);
      annotation.setAttribute("encoding", "application/x-tex");
      var semantics = new MathNode("semantics", [wrapper, annotation]);
      var math = new MathNode("math", [semantics]);
      math.setAttribute("xmlns", "http://www.w3.org/1998/Math/MathML");
      if (isDisplayMode) math.setAttribute("display", "block");
      return makeSpan([forMathmlOnly ? "katex" : "katex-mathml"], [math]);
    }
    /**
    * This file contains information about the options that the Parser carries
    * around with it while parsing. Data is held in an `Options` object, and when
    * recursing, a new `Options` object can be created with the `.with*` and
    * `.reset` functions.
    */

    function isAtom(value) {
      return Atoms.has(value);
    }
    /**
    * Asserts that the node is of the given type and returns it with stricter
    * typing. Throws if the node's type does not match.
    */
    function assertNodeType(node, type) {
      if (!node || node.type !== type) throw new Error("Expected node of type " + type + ", but got " + (node ? "node of type " + node.type : String(node)));
      return node;
    }
    /**
    * Returns the node more strictly typed iff it is of the given type. Otherwise,
    * returns null.
    */
    function assertSymbolNodeType(node) {
      var typedNode = checkSymbolNodeType(node);
      if (!typedNode) throw new Error("Expected node of symbol group type, but got " + (node ? "node of type " + node.type : String(node)));
      return typedNode;
    }
    /**
    * Returns the node more strictly typed if it is of the given type. Otherwise,
    * returns null.
    */
    function checkSymbolNodeType(node) {
      if (node.type === "atom" || NonAtoms.has(node.type)) return node;
      return null;
    }
    /**
    * Returns the string spelled out by a group of plain characters, throwing the
    * given ParseError if the group holds anything else. With allowSpaces, a
    * literal space counts as a character; `~` and `\ ` do not.
    */
    function assertCharacterGroup(group, errorMessage, allowSpaces) {
      var text = "";
      var _iterator = _createForOfIteratorHelper(group.body),
        _step;
      try {
        for (_iterator.s(); !(_step = _iterator.n()).done;) {
          var node = _step.value;
          if (node.type === "textord") text += node.text;else if (allowSpaces && node.type === "spacing" && node.text === " ") text += " ";else throw new ParseError(errorMessage, group);
        }
      } catch (err) {
        _iterator.e(err);
      } finally {
        _iterator.f();
      }
      return text;
    }
    function htmlBuilder$9(group, options) {
      var elements = buildExpression$1(group.body, options, true);
      return makeSpan([group.mclass], elements, options);
    }
    function mathmlBuilder$8(group, options) {
      var node;
      var inner = buildExpression(group.body, options);
      if (group.mclass === "minner") node = new MathNode("mpadded", inner);else if (group.mclass === "mord") {
        if (group.isCharacterBox) {
          node = inner[0];
          node.type = "mi";
        } else node = new MathNode("mi", inner);
      } else {
        if (group.isCharacterBox) {
          node = inner[0];
          node.type = "mo";
        } else node = new MathNode("mo", inner);
        if (group.mclass === "mbin") {
          node.attributes.lspace = "0.22em";
          node.attributes.rspace = "0.22em";
        } else if (group.mclass === "mpunct") {
          node.attributes.lspace = "0em";
          node.attributes.rspace = "0.17em";
        } else if (group.mclass === "mopen" || group.mclass === "mclose") {
          node.attributes.lspace = "0em";
          node.attributes.rspace = "0em";
        }
      }
      return node;
    }
    function cdArrow(arrowChar, labels, parser) {
      var funcName = cdArrowFunctionName[arrowChar];
      switch (funcName) {
        case "\\\\cdrightarrow":
        case "\\\\cdleftarrow":
          return parser.callFunction(funcName, [labels[0]], [labels[1]]);
        case "\\uparrow":
        case "\\downarrow":
          var leftLabel = parser.callFunction("\\\\cdleft", [labels[0]], []);
          var bareArrow = {
            type: "atom",
            text: funcName,
            mode: "math",
            family: "rel"
          };
          var arrowGroup = {
            type: "ordgroup",
            mode: "math",
            body: [leftLabel, parser.callFunction("\\Big", [bareArrow], []), parser.callFunction("\\\\cdright", [labels[1]], [])]
          };
          return parser.callFunction("\\\\cdparent", [arrowGroup], []);
        case "\\\\cdlongequal":
          return parser.callFunction("\\\\cdlongequal", [], []);
        case "\\Vert":
          return parser.callFunction("\\Big", [{
            type: "textord",
            text: "\\Vert",
            mode: "math"
          }], []);
        default:
          return {
            type: "textord",
            text: " ",
            mode: "math"
          };
      }
    }
    function parseCD(parser) {
      var parsedRows = [];
      parser.gullet.beginGroup();
      parser.gullet.macros.set("\\cr", "\\\\\\relax");
      parser.gullet.beginGroup();
      while (true) {
        parsedRows.push(parser.parseExpression(false, "\\\\"));
        parser.gullet.endGroup();
        parser.gullet.beginGroup();
        var next = parser.fetch().text;
        if (next === "&" || next === "\\\\") parser.consume();else if (next === "\\end") {
          if (parsedRows[parsedRows.length - 1].length === 0) parsedRows.pop();
          break;
        } else throw new ParseError("Expected \\\\ or \\cr or \\end", parser.nextToken);
      }
      var row = [];
      var body = [row];
      for (var i = 0; i < parsedRows.length; i++) {
        var rowNodes = parsedRows[i];
        var cell = newCell();
        for (var j = 0; j < rowNodes.length; j++) if (!isStartOfArrow(rowNodes[j])) cell.body.push(rowNodes[j]);else {
          row.push(cell);
          j += 1;
          var arrowChar = assertSymbolNodeType(rowNodes[j]).text;
          var labels = new Array(2);
          labels[0] = {
            type: "ordgroup",
            mode: "math",
            body: []
          };
          labels[1] = {
            type: "ordgroup",
            mode: "math",
            body: []
          };
          if ("=|.".includes(arrowChar)) ;else if ("<>AV".includes(arrowChar)) for (var labelNum = 0; labelNum < 2; labelNum++) {
            var inLabel = true;
            for (var k = j + 1; k < rowNodes.length; k++) {
              if (isLabelEnd(rowNodes[k], arrowChar)) {
                inLabel = false;
                j = k;
                break;
              }
              if (isStartOfArrow(rowNodes[k])) throw new ParseError("Missing a " + arrowChar + " character to complete a CD arrow.", rowNodes[k]);
              labels[labelNum].body.push(rowNodes[k]);
            }
            if (inLabel) throw new ParseError("Missing a " + arrowChar + " character to complete a CD arrow.", rowNodes[j]);
          } else throw new ParseError("Expected one of \"<>AV=|.\" after @", rowNodes[j]);
          var wrappedArrow = {
            type: "styling",
            body: [cdArrow(arrowChar, labels, parser)],
            mode: "math",
            style: "display",
            resetFont: true
          };
          row.push(wrappedArrow);
          cell = newCell();
        }
        if (i % 2 === 0) row.push(cell);else row.shift();
        row = [];
        body.push(row);
      }
      parser.gullet.endGroup();
      parser.gullet.endGroup();
      return {
        type: "array",
        mode: "math",
        body: body,
        arraystretch: 1,
        addJot: true,
        rowGaps: [null],
        cols: new Array(body[0].length).fill({
          type: "align",
          align: "c",
          pregap: .25,
          postgap: .25
        }),
        colSeparationType: "CD",
        hLinesBeforeRow: new Array(body.length + 1).fill([])
      };
    }
    function isMiddleDelimNode(node) {
      return "isMiddle" in node;
    }
    function checkDelimiter(delim, context) {
      var symDelim = checkSymbolNodeType(delim);
      if (symDelim && delimiters.has(symDelim.text)) return symDelim;else if (symDelim) throw new ParseError("Invalid delimiter '" + symDelim.text + "' after '" + context.funcName + "'", delim);else throw new ParseError("Invalid delimiter type '" + delim.type + "'", delim);
    }
    function assertParsed(group) {
      if (!group.body) throw new Error("Bug: The leftright ParseNode wasn't fully parsed.");
    }
    function defineEnvironment(_ref) {
      var type = _ref.type,
        names = _ref.names,
        props = _ref.props,
        handler = _ref.handler,
        htmlBuilder = _ref.htmlBuilder,
        mathmlBuilder = _ref.mathmlBuilder;
      var data = {
        type: type,
        numArgs: props.numArgs || 0,
        allowedInText: false,
        numOptionalArgs: 0,
        handler: handler
      };
      for (var i = 0; i < names.length; ++i) _environments[names[i]] = data;
      if (htmlBuilder) _htmlGroupBuilders[type] = htmlBuilder;
      if (mathmlBuilder) _mathmlGroupBuilders[type] = mathmlBuilder;
    }
    /**
    * All registered global/built-in macros.
    * `macros.js` exports this same dictionary again and makes it public.
    * `Parser.js` requires this dictionary via `macros.js`.
    */

    function defineMacro(name, body) {
      _macros[name] = body;
    }
    /**
    * Lexing or parsing positional information for error reporting.
    * This object is immutable.
    */

    function getHLines(parser) {
      var hlineInfo = [];
      parser.consumeSpaces();
      var nxt = parser.fetch().text;
      if (nxt === "\\relax") {
        parser.consume();
        parser.consumeSpaces();
        nxt = parser.fetch().text;
      }
      while (nxt === "\\hline" || nxt === "\\hdashline") {
        parser.consume();
        hlineInfo.push(nxt === "\\hdashline");
        parser.consumeSpaces();
        nxt = parser.fetch().text;
      }
      return hlineInfo;
    }
    function getAutoTag(name) {
      if (!name.includes("ed")) return !name.includes("*");
    }
    /**
    * Parse the body of the environment, with rows delimited by \\ and
    * columns delimited by &, and create a nested list in row-major order
    * with one group per cell.  If given an optional argument style
    * ("text", "display", etc.), then each cell is cast into that style.
    */
    function parseArray(parser, _ref, style) {
      var hskipBeforeAndAfter = _ref.hskipBeforeAndAfter,
        addJot = _ref.addJot,
        cols = _ref.cols,
        arraystretch = _ref.arraystretch,
        colSeparationType = _ref.colSeparationType,
        autoTag = _ref.autoTag,
        singleRow = _ref.singleRow,
        emptySingleRow = _ref.emptySingleRow,
        maxNumCols = _ref.maxNumCols,
        leqno = _ref.leqno;
      parser.gullet.beginGroup();
      if (!singleRow) parser.gullet.macros.set("\\cr", "\\\\\\relax");
      if (!arraystretch) {
        var stretch = parser.gullet.expandMacroAsText("\\arraystretch");
        if (stretch == null) arraystretch = 1;else {
          arraystretch = parseFloat(stretch);
          if (!arraystretch || arraystretch < 0) throw new ParseError("Invalid \\arraystretch: " + stretch);
        }
      }
      parser.gullet.beginGroup();
      var row = [];
      var body = [row];
      var rowGaps = [];
      var hLinesBeforeRow = [];
      var tags = autoTag != null ? [] : void 0;
      function beginRow() {
        if (autoTag) parser.gullet.macros.set("\\@eqnsw", "1", true);
      }
      function endRow() {
        if (tags) {
          if (parser.gullet.macros.get("\\df@tag")) {
            tags.push(parser.subparse([new Token("\\df@tag")]));
            parser.gullet.macros.set("\\df@tag", void 0, true);
          } else tags.push(Boolean(autoTag) && parser.gullet.macros.get("\\@eqnsw") === "1");
        }
      }
      beginRow();
      hLinesBeforeRow.push(getHLines(parser));
      while (true) {
        var cellBody = parser.parseExpression(false, singleRow ? "\\end" : "\\\\");
        parser.gullet.endGroup();
        parser.gullet.beginGroup();
        var cell = {
          type: "ordgroup",
          mode: parser.mode,
          body: cellBody
        };
        if (style) cell = {
          type: "styling",
          mode: parser.mode,
          style: style,
          resetFont: true,
          body: [cell]
        };
        row.push(cell);
        var next = parser.fetch().text;
        if (next === "&") {
          if (maxNumCols && row.length === maxNumCols) {
            if (singleRow || colSeparationType) throw new ParseError("Too many tab characters: &", parser.nextToken);else handleStrict({
              strict: parser.settings.strict,
              errorCode: "textEnv",
              errorMsg: "Too few columns specified in the {array} column argument.",
              report: true
            });
          }
          parser.consume();
        } else if (next === "\\end") {
          endRow();
          if (row.length === 1 && cell.type === "styling" && cell.body.length === 1 && cell.body[0].type === "ordgroup" && cell.body[0].body.length === 0 && (body.length > 1 || !emptySingleRow) && !Array.isArray(tags == null ? void 0 : tags[tags.length - 1]) && !(autoTag && (tags == null ? void 0 : tags[tags.length - 1]) === true)) body.pop();
          if (hLinesBeforeRow.length < body.length + 1) hLinesBeforeRow.push([]);
          break;
        } else if (next === "\\\\") {
          parser.consume();
          var size = void 0;
          if (parser.gullet.future().text !== " ") size = parser.parseSizeGroup(true);
          rowGaps.push(size ? size.value : null);
          endRow();
          hLinesBeforeRow.push(getHLines(parser));
          row = [];
          body.push(row);
          beginRow();
        } else throw new ParseError("Expected & or \\\\ or \\cr or \\end", parser.nextToken);
      }
      parser.gullet.endGroup();
      parser.gullet.endGroup();
      return {
        type: "array",
        mode: parser.mode,
        addJot: addJot,
        arraystretch: arraystretch,
        body: body,
        cols: cols,
        rowGaps: rowGaps,
        hskipBeforeAndAfter: hskipBeforeAndAfter,
        hLinesBeforeRow: hLinesBeforeRow,
        colSeparationType: colSeparationType,
        tags: tags,
        leqno: leqno
      };
    }
    function dCellStyle(envName) {
      if (envName.slice(0, 1) === "d") return "display";else return "text";
    }
    function sizingGroup(value, options, baseOptions) {
      var inner = buildExpression$1(value, options, false);
      var multiplier = options.sizeMultiplier / baseOptions.sizeMultiplier;
      for (var i = 0; i < inner.length; i++) {
        var pos = inner[i].classes.indexOf("katex-sizing");
        if (pos < 0) Array.prototype.push.apply(inner[i].classes, options.sizingClasses(baseOptions));else if (inner[i].classes[pos + 1] === "reset-size" + options.size) inner[i].classes[pos + 1] = "reset-size" + baseOptions.size;
        inner[i].height *= multiplier;
        inner[i].depth *= multiplier;
      }
      return makeFragment(inner);
    }
    function isStyleStr(s) {
      return s in styleMap;
    }
    function dist(a, b) {
      return Math.hypot(b.x - a.x, b.y - a.y);
    }
    function angleDeg(prev, vertex, next) {
      var v1 = {
        x: prev.x - vertex.x,
        y: prev.y - vertex.y
      };
      var v2 = {
        x: next.x - vertex.x,
        y: next.y - vertex.y
      };
      var dot = v1.x * v2.x + v1.y * v2.y;
      var mag = Math.hypot(v1.x, v1.y) * Math.hypot(v2.x, v2.y);
      if (!mag) return 0;
      var cos = Math.max(-1, Math.min(1, dot / mag));
      return Math.round(Math.acos(cos) * 180 / Math.PI);
    }
    // src/components/recording/RecordingStudioPanel.tsx
    function fmt(sec) {
      var h = Math.floor(sec / 3600);
      var m = Math.floor(sec % 3600 / 60).toString().padStart(2, "0");
      var s = (sec % 60).toString().padStart(2, "0");
      return h > 0 ? "".concat(h, ":").concat(m, ":").concat(s) : "".concat(m, ":").concat(s);
    }
    return {
      setters: [function (_indexLegacy000Js) {
        renderPageToDataUrl = _indexLegacy000Js.A;
        drawEquationElementOnContext = _indexLegacy000Js.C;
        drawTextElementOnContext = _indexLegacy000Js.D;
        drawStrokeOnContext = _indexLegacy000Js.E;
        require_react = _indexLegacy000Js.F;
        __vitePreload = _indexLegacy000Js.M;
        exportProjectPdf = _indexLegacy000Js.O;
        __toESM = _indexLegacy000Js.R;
        downloadPagePng = _indexLegacy000Js.S;
        drawGridOnCanvas = _indexLegacy000Js.T;
        createProportionCoverPage = _indexLegacy000Js._;
        Presentation = _indexLegacy000Js.a;
        Pencil = _indexLegacy000Js.c;
        Film = _indexLegacy000Js.d;
        Download = _indexLegacy000Js.f;
        createPageFromTemplate = _indexLegacy000Js.g;
        createLucideIcon = _indexLegacy000Js.h;
        Sun = _indexLegacy000Js.i;
        roundRectPath = _indexLegacy000Js.j;
        Moon = _indexLegacy000Js.l;
        Check = _indexLegacy000Js.m;
        X = _indexLegacy000Js.n;
        Plus = _indexLegacy000Js.o;
        Copy = _indexLegacy000Js.p;
        Trash2 = _indexLegacy000Js.r;
        Play = _indexLegacy000Js.s;
        require_jsx_runtime = _indexLegacy000Js.t;
        Image$1 = _indexLegacy000Js.u;
        makeId = _indexLegacy000Js.v;
        drawGeometryElementOnContext = _indexLegacy000Js.w;
        _objectSpread2 = _indexLegacy000Js.y;
      }, function (_MediaLibraryModalLegacy004Js) {
        MediaLibraryModal = _MediaLibraryModalLegacy004Js.MediaLibraryModal;
        FileText = _MediaLibraryModalLegacy004Js.t;
      }, function (_typeLegacy005Js) {
        Shapes = _typeLegacy005Js.n;
        ListOrdered = _typeLegacy005Js.r;
        Type = _typeLegacy005Js.t;
      }],
      execute: function execute() {
        // node_modules/lucide-react/dist/esm/icons/arrow-right.js
        /**
        * @license lucide-react v0.546.0 - ISC
        *
        * This source code is licensed under the ISC license.
        * See the LICENSE file in the root directory of this source tree.
        */
        __iconNode$45 = [["path", {
          d: "M5 12h14",
          key: "1ays0h"
        }], ["path", {
          d: "m12 5 7 7-7 7",
          key: "xquz4c"
        }]];
        ArrowRight = createLucideIcon("arrow-right", __iconNode$45); // node_modules/lucide-react/dist/esm/icons/calculator.js
        /**
        * @license lucide-react v0.546.0 - ISC
        *
        * This source code is licensed under the ISC license.
        * See the LICENSE file in the root directory of this source tree.
        */
        __iconNode$44 = [["rect", {
          width: "16",
          height: "20",
          x: "4",
          y: "2",
          rx: "2",
          key: "1nb95v"
        }], ["line", {
          x1: "8",
          x2: "16",
          y1: "6",
          y2: "6",
          key: "x4nwl0"
        }], ["line", {
          x1: "16",
          x2: "16",
          y1: "14",
          y2: "18",
          key: "wjye3r"
        }], ["path", {
          d: "M16 10h.01",
          key: "1m94wz"
        }], ["path", {
          d: "M12 10h.01",
          key: "1nrarc"
        }], ["path", {
          d: "M8 10h.01",
          key: "19clt8"
        }], ["path", {
          d: "M12 14h.01",
          key: "1etili"
        }], ["path", {
          d: "M8 14h.01",
          key: "6423bh"
        }], ["path", {
          d: "M12 18h.01",
          key: "mhygvu"
        }], ["path", {
          d: "M8 18h.01",
          key: "lrp35t"
        }]];
        Calculator = createLucideIcon("calculator", __iconNode$44); // node_modules/lucide-react/dist/esm/icons/camera.js
        /**
        * @license lucide-react v0.546.0 - ISC
        *
        * This source code is licensed under the ISC license.
        * See the LICENSE file in the root directory of this source tree.
        */
        __iconNode$43 = [["path", {
          d: "M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z",
          key: "18u6gg"
        }], ["circle", {
          cx: "12",
          cy: "13",
          r: "3",
          key: "1vg3eu"
        }]];
        Camera = createLucideIcon("camera", __iconNode$43); // node_modules/lucide-react/dist/esm/icons/chevron-left.js
        /**
        * @license lucide-react v0.546.0 - ISC
        *
        * This source code is licensed under the ISC license.
        * See the LICENSE file in the root directory of this source tree.
        */
        __iconNode$42 = [["path", {
          d: "m15 18-6-6 6-6",
          key: "1wnfg3"
        }]];
        ChevronLeft = createLucideIcon("chevron-left", __iconNode$42); // node_modules/lucide-react/dist/esm/icons/chevron-right.js
        /**
        * @license lucide-react v0.546.0 - ISC
        *
        * This source code is licensed under the ISC license.
        * See the LICENSE file in the root directory of this source tree.
        */
        __iconNode$41 = [["path", {
          d: "m9 18 6-6-6-6",
          key: "mthhwq"
        }]];
        ChevronRight = createLucideIcon("chevron-right", __iconNode$41); // node_modules/lucide-react/dist/esm/icons/chevron-up.js
        /**
        * @license lucide-react v0.546.0 - ISC
        *
        * This source code is licensed under the ISC license.
        * See the LICENSE file in the root directory of this source tree.
        */
        __iconNode$40 = [["path", {
          d: "m18 15-6-6-6 6",
          key: "153udz"
        }]];
        ChevronUp = createLucideIcon("chevron-up", __iconNode$40); // node_modules/lucide-react/dist/esm/icons/circle-dot.js
        /**
        * @license lucide-react v0.546.0 - ISC
        *
        * This source code is licensed under the ISC license.
        * See the LICENSE file in the root directory of this source tree.
        */
        __iconNode$39 = [["circle", {
          cx: "12",
          cy: "12",
          r: "10",
          key: "1mglay"
        }], ["circle", {
          cx: "12",
          cy: "12",
          r: "1",
          key: "41hilf"
        }]];
        CircleDot = createLucideIcon("circle-dot", __iconNode$39); // node_modules/lucide-react/dist/esm/icons/circle.js
        /**
        * @license lucide-react v0.546.0 - ISC
        *
        * This source code is licensed under the ISC license.
        * See the LICENSE file in the root directory of this source tree.
        */
        __iconNode$38 = [["circle", {
          cx: "12",
          cy: "12",
          r: "10",
          key: "1mglay"
        }]];
        Circle = createLucideIcon("circle", __iconNode$38); // node_modules/lucide-react/dist/esm/icons/clipboard-paste.js
        /**
        * @license lucide-react v0.546.0 - ISC
        *
        * This source code is licensed under the ISC license.
        * See the LICENSE file in the root directory of this source tree.
        */
        __iconNode$37 = [["path", {
          d: "M11 14h10",
          key: "1w8e9d"
        }], ["path", {
          d: "M16 4h2a2 2 0 0 1 2 2v1.344",
          key: "1e62lh"
        }], ["path", {
          d: "m17 18 4-4-4-4",
          key: "z2g111"
        }], ["path", {
          d: "M8 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 1.793-1.113",
          key: "bjbb7m"
        }], ["rect", {
          x: "8",
          y: "2",
          width: "8",
          height: "4",
          rx: "1",
          key: "ublpy"
        }]];
        ClipboardPaste = createLucideIcon("clipboard-paste", __iconNode$37); // node_modules/lucide-react/dist/esm/icons/clock.js
        /**
        * @license lucide-react v0.546.0 - ISC
        *
        * This source code is licensed under the ISC license.
        * See the LICENSE file in the root directory of this source tree.
        */
        __iconNode$36 = [["path", {
          d: "M12 6v6l4 2",
          key: "mmk7yg"
        }], ["circle", {
          cx: "12",
          cy: "12",
          r: "10",
          key: "1mglay"
        }]];
        Clock = createLucideIcon("clock", __iconNode$36); // node_modules/lucide-react/dist/esm/icons/compass.js
        /**
        * @license lucide-react v0.546.0 - ISC
        *
        * This source code is licensed under the ISC license.
        * See the LICENSE file in the root directory of this source tree.
        */
        __iconNode$35 = [["path", {
          d: "m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z",
          key: "9ktpf1"
        }], ["circle", {
          cx: "12",
          cy: "12",
          r: "10",
          key: "1mglay"
        }]];
        Compass = createLucideIcon("compass", __iconNode$35); // node_modules/lucide-react/dist/esm/icons/delete.js
        /**
        * @license lucide-react v0.546.0 - ISC
        *
        * This source code is licensed under the ISC license.
        * See the LICENSE file in the root directory of this source tree.
        */
        __iconNode$34 = [["path", {
          d: "M10 5a2 2 0 0 0-1.344.519l-6.328 5.74a1 1 0 0 0 0 1.481l6.328 5.741A2 2 0 0 0 10 19h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2z",
          key: "1yo7s0"
        }], ["path", {
          d: "m12 9 6 6",
          key: "anjzzh"
        }], ["path", {
          d: "m18 9-6 6",
          key: "1fp51s"
        }]];
        Delete = createLucideIcon("delete", __iconNode$34); // node_modules/lucide-react/dist/esm/icons/eraser.js
        /**
        * @license lucide-react v0.546.0 - ISC
        *
        * This source code is licensed under the ISC license.
        * See the LICENSE file in the root directory of this source tree.
        */
        __iconNode$33 = [["path", {
          d: "M21 21H8a2 2 0 0 1-1.42-.587l-3.994-3.999a2 2 0 0 1 0-2.828l10-10a2 2 0 0 1 2.829 0l5.999 6a2 2 0 0 1 0 2.828L12.834 21",
          key: "g5wo59"
        }], ["path", {
          d: "m5.082 11.09 8.828 8.828",
          key: "1wx5vj"
        }]];
        Eraser = createLucideIcon("eraser", __iconNode$33); // node_modules/lucide-react/dist/esm/icons/eye-off.js
        /**
        * @license lucide-react v0.546.0 - ISC
        *
        * This source code is licensed under the ISC license.
        * See the LICENSE file in the root directory of this source tree.
        */
        __iconNode$32 = [["path", {
          d: "M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49",
          key: "ct8e1f"
        }], ["path", {
          d: "M14.084 14.158a3 3 0 0 1-4.242-4.242",
          key: "151rxh"
        }], ["path", {
          d: "M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143",
          key: "13bj9a"
        }], ["path", {
          d: "m2 2 20 20",
          key: "1ooewy"
        }]];
        EyeOff = createLucideIcon("eye-off", __iconNode$32); // node_modules/lucide-react/dist/esm/icons/eye.js
        /**
        * @license lucide-react v0.546.0 - ISC
        *
        * This source code is licensed under the ISC license.
        * See the LICENSE file in the root directory of this source tree.
        */
        __iconNode$31 = [["path", {
          d: "M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",
          key: "1nclc0"
        }], ["circle", {
          cx: "12",
          cy: "12",
          r: "3",
          key: "1v7zrd"
        }]];
        Eye = createLucideIcon("eye", __iconNode$31); // node_modules/lucide-react/dist/esm/icons/focus.js
        /**
        * @license lucide-react v0.546.0 - ISC
        *
        * This source code is licensed under the ISC license.
        * See the LICENSE file in the root directory of this source tree.
        */
        __iconNode$30 = [["circle", {
          cx: "12",
          cy: "12",
          r: "3",
          key: "1v7zrd"
        }], ["path", {
          d: "M3 7V5a2 2 0 0 1 2-2h2",
          key: "aa7l1z"
        }], ["path", {
          d: "M17 3h2a2 2 0 0 1 2 2v2",
          key: "4qcy5o"
        }], ["path", {
          d: "M21 17v2a2 2 0 0 1-2 2h-2",
          key: "6vwrx8"
        }], ["path", {
          d: "M7 21H5a2 2 0 0 1-2-2v-2",
          key: "ioqczr"
        }]];
        Focus = createLucideIcon("focus", __iconNode$30); // node_modules/lucide-react/dist/esm/icons/grid-3x3.js
        /**
        * @license lucide-react v0.546.0 - ISC
        *
        * This source code is licensed under the ISC license.
        * See the LICENSE file in the root directory of this source tree.
        */
        __iconNode$29 = [["rect", {
          width: "18",
          height: "18",
          x: "3",
          y: "3",
          rx: "2",
          key: "afitv7"
        }], ["path", {
          d: "M3 9h18",
          key: "1pudct"
        }], ["path", {
          d: "M3 15h18",
          key: "5xshup"
        }], ["path", {
          d: "M9 3v18",
          key: "fh3hqa"
        }], ["path", {
          d: "M15 3v18",
          key: "14nvp0"
        }]];
        Grid3x3 = createLucideIcon("grid-3x3", __iconNode$29); // node_modules/lucide-react/dist/esm/icons/grip-horizontal.js
        /**
        * @license lucide-react v0.546.0 - ISC
        *
        * This source code is licensed under the ISC license.
        * See the LICENSE file in the root directory of this source tree.
        */
        __iconNode$28 = [["circle", {
          cx: "12",
          cy: "9",
          r: "1",
          key: "124mty"
        }], ["circle", {
          cx: "19",
          cy: "9",
          r: "1",
          key: "1ruzo2"
        }], ["circle", {
          cx: "5",
          cy: "9",
          r: "1",
          key: "1a8b28"
        }], ["circle", {
          cx: "12",
          cy: "15",
          r: "1",
          key: "1e56xg"
        }], ["circle", {
          cx: "19",
          cy: "15",
          r: "1",
          key: "1a92ep"
        }], ["circle", {
          cx: "5",
          cy: "15",
          r: "1",
          key: "5r1jwy"
        }]];
        GripHorizontal = createLucideIcon("grip-horizontal", __iconNode$28); // node_modules/lucide-react/dist/esm/icons/hand.js
        /**
        * @license lucide-react v0.546.0 - ISC
        *
        * This source code is licensed under the ISC license.
        * See the LICENSE file in the root directory of this source tree.
        */
        __iconNode$27 = [["path", {
          d: "M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2",
          key: "1fvzgz"
        }], ["path", {
          d: "M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2",
          key: "1kc0my"
        }], ["path", {
          d: "M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8",
          key: "10h0bg"
        }], ["path", {
          d: "M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15",
          key: "1s1gnw"
        }]];
        Hand = createLucideIcon("hand", __iconNode$27); // node_modules/lucide-react/dist/esm/icons/highlighter.js
        /**
        * @license lucide-react v0.546.0 - ISC
        *
        * This source code is licensed under the ISC license.
        * See the LICENSE file in the root directory of this source tree.
        */
        __iconNode$26 = [["path", {
          d: "m9 11-6 6v3h9l3-3",
          key: "1a3l36"
        }], ["path", {
          d: "m22 12-4.6 4.6a2 2 0 0 1-2.8 0l-5.2-5.2a2 2 0 0 1 0-2.8L14 4",
          key: "14a9rk"
        }]];
        Highlighter = createLucideIcon("highlighter", __iconNode$26); // node_modules/lucide-react/dist/esm/icons/lock-open.js
        /**
        * @license lucide-react v0.546.0 - ISC
        *
        * This source code is licensed under the ISC license.
        * See the LICENSE file in the root directory of this source tree.
        */
        __iconNode$25 = [["rect", {
          width: "18",
          height: "11",
          x: "3",
          y: "11",
          rx: "2",
          ry: "2",
          key: "1w4ew1"
        }], ["path", {
          d: "M7 11V7a5 5 0 0 1 9.9-1",
          key: "1mm8w8"
        }]];
        LockOpen = createLucideIcon("lock-open", __iconNode$25); // node_modules/lucide-react/dist/esm/icons/lock.js
        /**
        * @license lucide-react v0.546.0 - ISC
        *
        * This source code is licensed under the ISC license.
        * See the LICENSE file in the root directory of this source tree.
        */
        __iconNode$24 = [["rect", {
          width: "18",
          height: "11",
          x: "3",
          y: "11",
          rx: "2",
          ry: "2",
          key: "1w4ew1"
        }], ["path", {
          d: "M7 11V7a5 5 0 0 1 10 0v4",
          key: "fwvmzm"
        }]];
        Lock = createLucideIcon("lock", __iconNode$24); // node_modules/lucide-react/dist/esm/icons/maximize-2.js
        /**
        * @license lucide-react v0.546.0 - ISC
        *
        * This source code is licensed under the ISC license.
        * See the LICENSE file in the root directory of this source tree.
        */
        __iconNode$23 = [["path", {
          d: "M15 3h6v6",
          key: "1q9fwt"
        }], ["path", {
          d: "m21 3-7 7",
          key: "1l2asr"
        }], ["path", {
          d: "m3 21 7-7",
          key: "tjx5ai"
        }], ["path", {
          d: "M9 21H3v-6",
          key: "wtvkvv"
        }]];
        Maximize2 = createLucideIcon("maximize-2", __iconNode$23); // node_modules/lucide-react/dist/esm/icons/maximize.js
        /**
        * @license lucide-react v0.546.0 - ISC
        *
        * This source code is licensed under the ISC license.
        * See the LICENSE file in the root directory of this source tree.
        */
        __iconNode$22 = [["path", {
          d: "M8 3H5a2 2 0 0 0-2 2v3",
          key: "1dcmit"
        }], ["path", {
          d: "M21 8V5a2 2 0 0 0-2-2h-3",
          key: "1e4gt3"
        }], ["path", {
          d: "M3 16v3a2 2 0 0 0 2 2h3",
          key: "wsl5sc"
        }], ["path", {
          d: "M16 21h3a2 2 0 0 0 2-2v-3",
          key: "18trek"
        }]];
        Maximize = createLucideIcon("maximize", __iconNode$22); // node_modules/lucide-react/dist/esm/icons/mic-off.js
        /**
        * @license lucide-react v0.546.0 - ISC
        *
        * This source code is licensed under the ISC license.
        * See the LICENSE file in the root directory of this source tree.
        */
        __iconNode$21 = [["path", {
          d: "M12 19v3",
          key: "npa21l"
        }], ["path", {
          d: "M15 9.34V5a3 3 0 0 0-5.68-1.33",
          key: "1gzdoj"
        }], ["path", {
          d: "M16.95 16.95A7 7 0 0 1 5 12v-2",
          key: "cqa7eg"
        }], ["path", {
          d: "M18.89 13.23A7 7 0 0 0 19 12v-2",
          key: "16hl24"
        }], ["path", {
          d: "m2 2 20 20",
          key: "1ooewy"
        }], ["path", {
          d: "M9 9v3a3 3 0 0 0 5.12 2.12",
          key: "r2i35w"
        }]];
        MicOff = createLucideIcon("mic-off", __iconNode$21); // node_modules/lucide-react/dist/esm/icons/mic.js
        /**
        * @license lucide-react v0.546.0 - ISC
        *
        * This source code is licensed under the ISC license.
        * See the LICENSE file in the root directory of this source tree.
        */
        __iconNode$20 = [["path", {
          d: "M12 19v3",
          key: "npa21l"
        }], ["path", {
          d: "M19 10v2a7 7 0 0 1-14 0v-2",
          key: "1vc78b"
        }], ["rect", {
          x: "9",
          y: "2",
          width: "6",
          height: "13",
          rx: "3",
          key: "s6n7sd"
        }]];
        Mic = createLucideIcon("mic", __iconNode$20); // node_modules/lucide-react/dist/esm/icons/mouse-pointer-2.js
        /**
        * @license lucide-react v0.546.0 - ISC
        *
        * This source code is licensed under the ISC license.
        * See the LICENSE file in the root directory of this source tree.
        */
        __iconNode$19 = [["path", {
          d: "M4.037 4.688a.495.495 0 0 1 .651-.651l16 6.5a.5.5 0 0 1-.063.947l-6.124 1.58a2 2 0 0 0-1.438 1.435l-1.579 6.126a.5.5 0 0 1-.947.063z",
          key: "edeuup"
        }]];
        MousePointer2 = createLucideIcon("mouse-pointer-2", __iconNode$19); // node_modules/lucide-react/dist/esm/icons/panel-left.js
        /**
        * @license lucide-react v0.546.0 - ISC
        *
        * This source code is licensed under the ISC license.
        * See the LICENSE file in the root directory of this source tree.
        */
        __iconNode$18 = [["rect", {
          width: "18",
          height: "18",
          x: "3",
          y: "3",
          rx: "2",
          key: "afitv7"
        }], ["path", {
          d: "M9 3v18",
          key: "fh3hqa"
        }]];
        PanelLeft = createLucideIcon("panel-left", __iconNode$18); // node_modules/lucide-react/dist/esm/icons/panel-top-close.js
        /**
        * @license lucide-react v0.546.0 - ISC
        *
        * This source code is licensed under the ISC license.
        * See the LICENSE file in the root directory of this source tree.
        */
        __iconNode$17 = [["rect", {
          width: "18",
          height: "18",
          x: "3",
          y: "3",
          rx: "2",
          key: "afitv7"
        }], ["path", {
          d: "M3 9h18",
          key: "1pudct"
        }], ["path", {
          d: "m9 16 3-3 3 3",
          key: "1idcnm"
        }]];
        PanelTopClose = createLucideIcon("panel-top-close", __iconNode$17); // node_modules/lucide-react/dist/esm/icons/pause.js
        /**
        * @license lucide-react v0.546.0 - ISC
        *
        * This source code is licensed under the ISC license.
        * See the LICENSE file in the root directory of this source tree.
        */
        __iconNode$16 = [["rect", {
          x: "14",
          y: "3",
          width: "5",
          height: "18",
          rx: "1",
          key: "kaeet6"
        }], ["rect", {
          x: "5",
          y: "3",
          width: "5",
          height: "18",
          rx: "1",
          key: "1wsw3u"
        }]];
        Pause = createLucideIcon("pause", __iconNode$16); // node_modules/lucide-react/dist/esm/icons/rectangle-horizontal.js
        /**
        * @license lucide-react v0.546.0 - ISC
        *
        * This source code is licensed under the ISC license.
        * See the LICENSE file in the root directory of this source tree.
        */
        __iconNode$15 = [["rect", {
          width: "20",
          height: "12",
          x: "2",
          y: "6",
          rx: "2",
          key: "9lu3g6"
        }]];
        RectangleHorizontal = createLucideIcon("rectangle-horizontal", __iconNode$15); // node_modules/lucide-react/dist/esm/icons/redo-2.js
        /**
        * @license lucide-react v0.546.0 - ISC
        *
        * This source code is licensed under the ISC license.
        * See the LICENSE file in the root directory of this source tree.
        */
        __iconNode$14 = [["path", {
          d: "m15 14 5-5-5-5",
          key: "12vg1m"
        }], ["path", {
          d: "M20 9H9.5A5.5 5.5 0 0 0 4 14.5A5.5 5.5 0 0 0 9.5 20H13",
          key: "6uklza"
        }]];
        Redo2 = createLucideIcon("redo-2", __iconNode$14); // node_modules/lucide-react/dist/esm/icons/refresh-cw.js
        /**
        * @license lucide-react v0.546.0 - ISC
        *
        * This source code is licensed under the ISC license.
        * See the LICENSE file in the root directory of this source tree.
        */
        __iconNode$13 = [["path", {
          d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",
          key: "v9h5vc"
        }], ["path", {
          d: "M21 3v5h-5",
          key: "1q7to0"
        }], ["path", {
          d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",
          key: "3uifl3"
        }], ["path", {
          d: "M8 16H3v5",
          key: "1cv678"
        }]];
        RefreshCw = createLucideIcon("refresh-cw", __iconNode$13); // node_modules/lucide-react/dist/esm/icons/rotate-ccw.js
        /**
        * @license lucide-react v0.546.0 - ISC
        *
        * This source code is licensed under the ISC license.
        * See the LICENSE file in the root directory of this source tree.
        */
        __iconNode$12 = [["path", {
          d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",
          key: "1357e3"
        }], ["path", {
          d: "M3 3v5h5",
          key: "1xhq8a"
        }]];
        RotateCcw = createLucideIcon("rotate-ccw", __iconNode$12); // node_modules/lucide-react/dist/esm/icons/rotate-cw.js
        /**
        * @license lucide-react v0.546.0 - ISC
        *
        * This source code is licensed under the ISC license.
        * See the LICENSE file in the root directory of this source tree.
        */
        __iconNode$11 = [["path", {
          d: "M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8",
          key: "1p45f6"
        }], ["path", {
          d: "M21 3v5h-5",
          key: "1q7to0"
        }]];
        RotateCw = createLucideIcon("rotate-cw", __iconNode$11); // node_modules/lucide-react/dist/esm/icons/ruler.js
        /**
        * @license lucide-react v0.546.0 - ISC
        *
        * This source code is licensed under the ISC license.
        * See the LICENSE file in the root directory of this source tree.
        */
        __iconNode$10 = [["path", {
          d: "M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z",
          key: "icamh8"
        }], ["path", {
          d: "m14.5 12.5 2-2",
          key: "inckbg"
        }], ["path", {
          d: "m11.5 9.5 2-2",
          key: "fmmyf7"
        }], ["path", {
          d: "m8.5 6.5 2-2",
          key: "vc6u1g"
        }], ["path", {
          d: "m17.5 15.5 2-2",
          key: "wo5hmg"
        }]];
        Ruler = createLucideIcon("ruler", __iconNode$10); // node_modules/lucide-react/dist/esm/icons/sigma.js
        /**
        * @license lucide-react v0.546.0 - ISC
        *
        * This source code is licensed under the ISC license.
        * See the LICENSE file in the root directory of this source tree.
        */
        __iconNode$9 = [["path", {
          d: "M18 7V5a1 1 0 0 0-1-1H6.5a.5.5 0 0 0-.4.8l4.5 6a2 2 0 0 1 0 2.4l-4.5 6a.5.5 0 0 0 .4.8H17a1 1 0 0 0 1-1v-2",
          key: "wuwx1p"
        }]];
        Sigma = createLucideIcon("sigma", __iconNode$9); // node_modules/lucide-react/dist/esm/icons/sparkles.js
        /**
        * @license lucide-react v0.546.0 - ISC
        *
        * This source code is licensed under the ISC license.
        * See the LICENSE file in the root directory of this source tree.
        */
        __iconNode$8 = [["path", {
          d: "M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z",
          key: "1s2grr"
        }], ["path", {
          d: "M20 2v4",
          key: "1rf3ol"
        }], ["path", {
          d: "M22 4h-4",
          key: "gwowj6"
        }], ["circle", {
          cx: "4",
          cy: "20",
          r: "2",
          key: "6kqj1y"
        }]];
        Sparkles = createLucideIcon("sparkles", __iconNode$8); // node_modules/lucide-react/dist/esm/icons/square.js
        /**
        * @license lucide-react v0.546.0 - ISC
        *
        * This source code is licensed under the ISC license.
        * See the LICENSE file in the root directory of this source tree.
        */
        __iconNode$7 = [["rect", {
          width: "18",
          height: "18",
          x: "3",
          y: "3",
          rx: "2",
          key: "afitv7"
        }]];
        Square = createLucideIcon("square", __iconNode$7); // node_modules/lucide-react/dist/esm/icons/timer.js
        /**
        * @license lucide-react v0.546.0 - ISC
        *
        * This source code is licensed under the ISC license.
        * See the LICENSE file in the root directory of this source tree.
        */
        __iconNode$6 = [["line", {
          x1: "10",
          x2: "14",
          y1: "2",
          y2: "2",
          key: "14vaq8"
        }], ["line", {
          x1: "12",
          x2: "15",
          y1: "14",
          y2: "11",
          key: "17fdiu"
        }], ["circle", {
          cx: "12",
          cy: "14",
          r: "8",
          key: "1e1u0o"
        }]];
        Timer = createLucideIcon("timer", __iconNode$6); // node_modules/lucide-react/dist/esm/icons/triangle-alert.js
        /**
        * @license lucide-react v0.546.0 - ISC
        *
        * This source code is licensed under the ISC license.
        * See the LICENSE file in the root directory of this source tree.
        */
        __iconNode$5 = [["path", {
          d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",
          key: "wmoenq"
        }], ["path", {
          d: "M12 9v4",
          key: "juzpu7"
        }], ["path", {
          d: "M12 17h.01",
          key: "p32p05"
        }]];
        TriangleAlert = createLucideIcon("triangle-alert", __iconNode$5); // node_modules/lucide-react/dist/esm/icons/undo-2.js
        /**
        * @license lucide-react v0.546.0 - ISC
        *
        * This source code is licensed under the ISC license.
        * See the LICENSE file in the root directory of this source tree.
        */
        __iconNode$4 = [["path", {
          d: "M9 14 4 9l5-5",
          key: "102s5s"
        }], ["path", {
          d: "M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11",
          key: "f3b9sd"
        }]];
        Undo2 = createLucideIcon("undo-2", __iconNode$4); // node_modules/lucide-react/dist/esm/icons/video-off.js
        /**
        * @license lucide-react v0.546.0 - ISC
        *
        * This source code is licensed under the ISC license.
        * See the LICENSE file in the root directory of this source tree.
        */
        __iconNode$3 = [["path", {
          d: "M10.66 6H14a2 2 0 0 1 2 2v2.5l5.248-3.062A.5.5 0 0 1 22 7.87v8.196",
          key: "w8jjjt"
        }], ["path", {
          d: "M16 16a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h2",
          key: "1xawa7"
        }], ["path", {
          d: "m2 2 20 20",
          key: "1ooewy"
        }]];
        VideoOff = createLucideIcon("video-off", __iconNode$3); // node_modules/lucide-react/dist/esm/icons/video.js
        /**
        * @license lucide-react v0.546.0 - ISC
        *
        * This source code is licensed under the ISC license.
        * See the LICENSE file in the root directory of this source tree.
        */
        __iconNode$2 = [["path", {
          d: "m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5",
          key: "ftymec"
        }], ["rect", {
          x: "2",
          y: "6",
          width: "14",
          height: "12",
          rx: "2",
          key: "158x01"
        }]];
        Video = createLucideIcon("video", __iconNode$2); // node_modules/lucide-react/dist/esm/icons/zoom-in.js
        /**
        * @license lucide-react v0.546.0 - ISC
        *
        * This source code is licensed under the ISC license.
        * See the LICENSE file in the root directory of this source tree.
        */
        __iconNode$1 = [["circle", {
          cx: "11",
          cy: "11",
          r: "8",
          key: "4ej97u"
        }], ["line", {
          x1: "21",
          x2: "16.65",
          y1: "21",
          y2: "16.65",
          key: "13gj7c"
        }], ["line", {
          x1: "11",
          x2: "11",
          y1: "8",
          y2: "14",
          key: "1vmskp"
        }], ["line", {
          x1: "8",
          x2: "14",
          y1: "11",
          y2: "11",
          key: "durymu"
        }]];
        ZoomIn = createLucideIcon("zoom-in", __iconNode$1); // node_modules/lucide-react/dist/esm/icons/zoom-out.js
        /**
        * @license lucide-react v0.546.0 - ISC
        *
        * This source code is licensed under the ISC license.
        * See the LICENSE file in the root directory of this source tree.
        */
        __iconNode = [["circle", {
          cx: "11",
          cy: "11",
          r: "8",
          key: "4ej97u"
        }], ["line", {
          x1: "21",
          x2: "16.65",
          y1: "21",
          y2: "16.65",
          key: "13gj7c"
        }], ["line", {
          x1: "8",
          x2: "14",
          y1: "11",
          y2: "11",
          key: "durymu"
        }]];
        ZoomOut = createLucideIcon("zoom-out", __iconNode); // node_modules/katex/dist/katex.mjs
        import_react = /* @__PURE__ */__toESM(require_react(), 1);
        /**
        * This is the ParseError class, which is the main error thrown by KaTeX
        * functions when something has gone wrong. This is used to distinguish internal
        * errors from errors in the expression that the user provided.
        *
        * If possible, a caller should provide a Token or ParseNode with information
        * about where in the source string the problem occurred.
        */
        ParseError = /*#__PURE__*/function (_Error) {
          function ParseError(message, token) {
            var _this;
            _classCallCheck(this, ParseError);
            var error = "KaTeX parse error: " + message;
            var start;
            var end;
            var loc = token && token.loc;
            if (loc && loc.start <= loc.end) {
              var input = loc.lexer.input;
              start = loc.start;
              end = loc.end;
              if (start === input.length) error += " at end of input: ";else error += " at position " + (start + 1) + ": ";
              var underlined = input.slice(start, end).replace(/[^]/g, "$&̲");
              var left;
              if (start > 15) left = "…" + input.slice(start - 15, start);else left = input.slice(0, start);
              var right;
              if (end + 15 < input.length) right = input.slice(end, end + 15) + "…";else right = input.slice(end);
              error += left + underlined + right;
            }
            _this = _callSuper(this, ParseError, [error]);
            _this.name = "ParseError";
            _this.position = void 0;
            _this.length = void 0;
            _this.rawMessage = void 0;
            Object.setPrototypeOf(_this, ParseError.prototype);
            _this.position = start;
            if (start != null && end != null) _this.length = end - start;
            _this.rawMessage = message;
            return _this;
          }
          _inherits(ParseError, _Error);
          return _createClass(ParseError);
        }(/*#__PURE__*/_wrapNativeSuper(Error));
        /**
        * This file contains a list of utility functions which are useful in other
        * files.
        */
        uppercase = /([A-Z])/g;
        hyphenate = function hyphenate(str) {
          return str.replace(uppercase, "-$1").toLowerCase();
        };
        ESCAPE_LOOKUP = {
          "&": "&amp;",
          ">": "&gt;",
          "<": "&lt;",
          "\"": "&quot;",
          "'": "&#x27;"
        };
        ESCAPE_REGEX = /[&><"']/g;
        /**
        * Escapes text to prevent scripting attacks.
        */
        escape = function escape(text) {
          return String(text).replace(ESCAPE_REGEX, function (match) {
            return ESCAPE_LOOKUP[match];
          });
        };
        /**
        * Sometimes we want to pull out the innermost element of a group. In most
        * cases, this will just be the group itself, but when ordgroups and colors have
        * a single element, we want to pull that out.
        */
        _getBaseElem = function getBaseElem(group) {
          if (group.type === "ordgroup") {
            if (group.body.length === 1) return _getBaseElem(group.body[0]);else return group;
          } else if (group.type === "color") {
            if (group.body.length === 1) return _getBaseElem(group.body[0]);else return group;
          } else if (group.type === "font") return _getBaseElem(group.body);else return group;
        };
        characterNodesTypes = /* @__PURE__ */new Set(["mathord", "textord", "atom"]);
        /**
        * TeXbook algorithms often reference "character boxes", which are simply groups
        * with a single character in them. To decide if something is a character box,
        * we find its innermost group, and see if it is a single character.
        */
        isCharacterBox = function isCharacterBox(group) {
          return characterNodesTypes.has(_getBaseElem(group).type);
        };
        /**
        * Return the protocol of a URL, or "_relative" if the URL does not specify a
        * protocol (and thus is relative), or `null` if URL has invalid protocol
        * (so should be outright rejected).
        */
        protocolFromUrl = function protocolFromUrl(url) {
          var protocol = /^[\x00-\x20]*([^\\/#?]*?)(:|&#0*58|&#x0*3a|&colon)/i.exec(url);
          if (!protocol) return "_relative";
          if (protocol[2] !== ":") return null;
          if (!/^[a-zA-Z][a-zA-Z0-9+\-.]*$/.test(protocol[1])) return null;
          return protocol[1].toLowerCase();
        };
        SETTINGS_SCHEMA = {
          displayMode: {
            type: "boolean",
            description: "Render math in display mode, which puts the math in display style (so \\int and \\sum are large, for example), and centers the math on the page on its own line.",
            cli: "-d, --display-mode"
          },
          output: {
            type: {
              enum: ["htmlAndMathml", "html", "mathml"]
            },
            description: "Determines the markup language of the output.",
            cli: "-F, --format <type>"
          },
          leqno: {
            type: "boolean",
            description: "Render display math in leqno style (left-justified tags)."
          },
          fleqn: {
            type: "boolean",
            description: "Render display math flush left."
          },
          throwOnError: {
            type: "boolean",
            default: true,
            cli: "-t, --no-throw-on-error",
            cliDescription: "Render errors (in the color given by --error-color) instead of throwing a ParseError exception when encountering an error."
          },
          errorColor: {
            type: "string",
            default: "#cc0000",
            cli: "-c, --error-color <color>",
            cliDescription: "A color string given in the format 'rgb' or 'rrggbb' (no #). This option determines the color of errors rendered by the -t option.",
            cliProcessor: function cliProcessor(color) {
              return "#" + color;
            }
          },
          macros: {
            type: "object",
            cli: "-m, --macro <def>",
            cliDescription: "Define custom macro of the form '\\foo:expansion' (use multiple -m arguments for multiple macros).",
            cliDefault: [],
            cliProcessor: function cliProcessor(def, defs) {
              defs.push(def);
              return defs;
            }
          },
          minRuleThickness: {
            type: "number",
            description: "Specifies a minimum thickness, in ems, for fraction lines, `\\sqrt` top lines, `{array}` vertical lines, `\\hline`, `\\hdashline`, `\\underline`, `\\overline`, and the borders of `\\fbox`, `\\boxed`, and `\\fcolorbox`.",
            processor: function processor(t) {
              return Math.max(0, t);
            },
            cli: "--min-rule-thickness <size>",
            cliProcessor: parseFloat
          },
          colorIsTextColor: {
            type: "boolean",
            description: "Makes \\color behave like LaTeX's 2-argument \\textcolor, instead of LaTeX's one-argument \\color mode change.",
            cli: "-b, --color-is-text-color"
          },
          strict: {
            type: [{
              enum: ["warn", "ignore", "error"]
            }, "boolean", "function"],
            description: "Turn on strict / LaTeX faithfulness mode, which throws an error if the input uses features that are not supported by LaTeX.",
            cli: "-S, --strict",
            cliDefault: false
          },
          trust: {
            type: ["boolean", "function"],
            description: "Trust the input, enabling all HTML features such as \\url.",
            cli: "-T, --trust"
          },
          maxSize: {
            type: "number",
            default: 1e400,
            description: "If non-zero, all user-specified sizes, e.g. in \\rule{500em}{500em}, will be capped to maxSize ems. Otherwise, elements and spaces can be arbitrarily large",
            processor: function processor(s) {
              return Math.max(0, s);
            },
            cli: "-s, --max-size <n>",
            cliProcessor: parseInt
          },
          maxExpand: {
            type: "number",
            default: 1e3,
            description: "Limit the number of macro expansions to the specified number, to prevent e.g. infinite macro loops. If set to Infinity, the macro expander will try to fully expand as in LaTeX.",
            processor: function processor(n) {
              return Math.max(0, n);
            },
            cli: "-e, --max-expand <n>",
            cliProcessor: function cliProcessor(n) {
              return n === "Infinity" ? 1e400 : parseInt(n);
            }
          },
          globalGroup: {
            type: "boolean",
            cli: false
          }
        };
        Settings = /*#__PURE__*/function () {
          function Settings(options) {
            _classCallCheck(this, Settings);
            if (options === void 0) options = {};
            this.displayMode = void 0;
            this.output = void 0;
            this.leqno = void 0;
            this.fleqn = void 0;
            this.throwOnError = void 0;
            this.errorColor = void 0;
            this.macros = void 0;
            this.minRuleThickness = void 0;
            this.colorIsTextColor = void 0;
            this.strict = void 0;
            this.trust = void 0;
            this.maxSize = void 0;
            this.maxExpand = void 0;
            this.globalGroup = void 0;
            options = options || {};
            for (var _i7 = 0, _Object$keys2 = Object.keys(SETTINGS_SCHEMA); _i7 < _Object$keys2.length; _i7++) {
              var prop = _Object$keys2[_i7];
              var schema = SETTINGS_SCHEMA[prop];
              if (schema) applySetting(this, prop, options, schema);
            }
          }
          /**
          * Check whether to test potentially dangerous input, and return
          * `true` (trusted) or `false` (untrusted).  The sole argument `context`
          * should be an object with `command` field specifying the relevant LaTeX
          * command (as a string starting with `\`), and any other arguments, etc.
          * If `context` has a `url` field, a `protocol` field will automatically
          * get added by this function (changing the specified object).
          */
          return _createClass(Settings, [{
            key: "isTrusted",
            value: function isTrusted(context) {
              if ("url" in context && context.url && !context.protocol) {
                var protocol = protocolFromUrl(context.url);
                if (protocol == null) return false;
                context.protocol = protocol;
              }
              var trust = typeof this.trust === "function" ? this.trust(context) : this.trust;
              return Boolean(trust);
            }
          }]);
        }();
        /**
        * This file contains information and classes for the various kinds of styles
        * used in TeX. It provides a generic `Style` class, which holds information
        * about a specific style. It then provides instances of all the different kinds
        * of styles possible, and provides functions to move between them and get
        * information about them.
        */
        /**
        * The main style class. Contains a unique id for the style, a size (which is
        * the same for cramped and uncramped version of a style), and a cramped flag.
        */
        Style = /*#__PURE__*/function () {
          function Style(id, size, cramped) {
            _classCallCheck(this, Style);
            this.id = void 0;
            this.size = void 0;
            this.cramped = void 0;
            this.id = id;
            this.size = size;
            this.cramped = cramped;
          }
          /**
          * Get the style of a superscript given a base in the current style.
          */
          return _createClass(Style, [{
            key: "sup",
            value: function sup() {
              return styles[_sup[this.id]];
            }
            /**
            * Get the style of a subscript given a base in the current style.
            */
          }, {
            key: "sub",
            value: function sub() {
              return styles[_sub[this.id]];
            }
            /**
            * Get the style of a fraction numerator given the fraction in the current
            * style.
            */
          }, {
            key: "fracNum",
            value: function fracNum() {
              return styles[_fracNum[this.id]];
            }
            /**
            * Get the style of a fraction denominator given the fraction in the current
            * style.
            */
          }, {
            key: "fracDen",
            value: function fracDen() {
              return styles[_fracDen[this.id]];
            }
            /**
            * Get the cramped version of a style (in particular, cramping a cramped style
            * doesn't change the style).
            */
          }, {
            key: "cramp",
            value: function cramp() {
              return styles[_cramp[this.id]];
            }
            /**
            * Get a text or display version of this style.
            */
          }, {
            key: "text",
            value: function text() {
              return styles[text$1[this.id]];
            }
            /**
            * Return true if this style is tightly spaced (scriptstyle/scriptscriptstyle)
            */
          }, {
            key: "isTight",
            value: function isTight() {
              return this.size >= 2;
            }
          }]);
        }();
        D = 0;
        Dc = 1;
        T = 2;
        Tc = 3;
        S = 4;
        Sc = 5;
        SS = 6;
        SSc = 7;
        styles = [new Style(D, 0, false), new Style(Dc, 0, true), new Style(T, 1, false), new Style(Tc, 1, true), new Style(S, 2, false), new Style(Sc, 2, true), new Style(SS, 3, false), new Style(SSc, 3, true)];
        _sup = [S, Sc, S, Sc, SS, SSc, SS, SSc];
        _sub = [Sc, Sc, Sc, Sc, SSc, SSc, SSc, SSc];
        _fracNum = [T, Tc, S, Sc, SS, SSc, SS, SSc];
        _fracDen = [Tc, Tc, Sc, Sc, SSc, SSc, SSc, SSc];
        _cramp = [Dc, Dc, Tc, Tc, Sc, Sc, SSc, SSc];
        text$1 = [D, Dc, T, Tc, T, Tc, T, Tc];
        Style$1 = {
          DISPLAY: styles[D],
          TEXT: styles[T],
          SCRIPT: styles[S],
          SCRIPTSCRIPT: styles[SS]
        };
        /**
        * Unicode block data for the families of scripts we support in \text{}.
        * Scripts only need to appear here if they do not have font metrics.
        */
        scriptData = [{
          name: "latin",
          blocks: [[256, 591], [768, 879]]
        }, {
          name: "cyrillic",
          blocks: [[1024, 1279]]
        }, {
          name: "armenian",
          blocks: [[1328, 1423]]
        }, {
          name: "brahmic",
          blocks: [[2304, 4255]]
        }, {
          name: "georgian",
          blocks: [[4256, 4351]]
        }, {
          name: "cjk",
          blocks: [[12288, 12543], [19968, 40879], [65280, 65376]]
        }, {
          name: "hangul",
          blocks: [[44032, 55215]]
        }];
        allBlocks = [];
        scriptData.forEach(function (s) {
          return s.blocks.forEach(function (b) {
            var _allBlocks;
            return (_allBlocks = allBlocks).push.apply(_allBlocks, _toConsumableArray(b));
          });
        });
        doubleBrushStroke = function doubleBrushStroke(svgPath) {
          return svgPath + " " + svgPath;
        };
        hLinePad = 80;
        sqrtMain = function sqrtMain(extraVinculum, hLinePad) {
          return "M95," + (622 + extraVinculum + hLinePad) + "\nc-2.7,0,-7.17,-2.7,-13.5,-8c-5.8,-5.3,-9.5,-10,-9.5,-14\nc0,-2,0.3,-3.3,1,-4c1.3,-2.7,23.83,-20.7,67.5,-54\nc44.2,-33.3,65.8,-50.3,66.5,-51c1.3,-1.3,3,-2,5,-2c4.7,0,8.7,3.3,12,10\ns173,378,173,378c0.7,0,35.3,-71,104,-213c68.7,-142,137.5,-285,206.5,-429\nc69,-144,104.5,-217.7,106.5,-221\nl" + extraVinculum / 2.075 + " -" + extraVinculum + "\nc5.3,-9.3,12,-14,20,-14\nH400000v" + (40 + extraVinculum) + "H845.2724\ns-225.272,467,-225.272,467s-235,486,-235,486c-2.7,4.7,-9,7,-19,7\nc-6,0,-10,-1,-12,-3s-194,-422,-194,-422s-65,47,-65,47z\nM" + (834 + extraVinculum) + " " + hLinePad + "h400000v" + (40 + extraVinculum) + "h-400000z";
        };
        sqrtSize1 = function sqrtSize1(extraVinculum, hLinePad) {
          return "M263," + (601 + extraVinculum + hLinePad) + "c0.7,0,18,39.7,52,119\nc34,79.3,68.167,158.7,102.5,238c34.3,79.3,51.8,119.3,52.5,120\nc340,-704.7,510.7,-1060.3,512,-1067\nl" + extraVinculum / 2.084 + " -" + extraVinculum + "\nc4.7,-7.3,11,-11,19,-11\nH40000v" + (40 + extraVinculum) + "H1012.3\ns-271.3,567,-271.3,567c-38.7,80.7,-84,175,-136,283c-52,108,-89.167,185.3,-111.5,232\nc-22.3,46.7,-33.8,70.3,-34.5,71c-4.7,4.7,-12.3,7,-23,7s-12,-1,-12,-1\ns-109,-253,-109,-253c-72.7,-168,-109.3,-252,-110,-252c-10.7,8,-22,16.7,-34,26\nc-22,17.3,-33.3,26,-34,26s-26,-26,-26,-26s76,-59,76,-59s76,-60,76,-60z\nM" + (1001 + extraVinculum) + " " + hLinePad + "h400000v" + (40 + extraVinculum) + "h-400000z";
        };
        sqrtSize2 = function sqrtSize2(extraVinculum, hLinePad) {
          return "M983 " + (10 + extraVinculum + hLinePad) + "\nl" + extraVinculum / 3.13 + " -" + extraVinculum + "\nc4,-6.7,10,-10,18,-10 H400000v" + (40 + extraVinculum) + "\nH1013.1s-83.4,268,-264.1,840c-180.7,572,-277,876.3,-289,913c-4.7,4.7,-12.7,7,-24,7\ns-12,0,-12,0c-1.3,-3.3,-3.7,-11.7,-7,-25c-35.3,-125.3,-106.7,-373.3,-214,-744\nc-10,12,-21,25,-33,39s-32,39,-32,39c-6,-5.3,-15,-14,-27,-26s25,-30,25,-30\nc26.7,-32.7,52,-63,76,-91s52,-60,52,-60s208,722,208,722\nc56,-175.3,126.3,-397.3,211,-666c84.7,-268.7,153.8,-488.2,207.5,-658.5\nc53.7,-170.3,84.5,-266.8,92.5,-289.5z\nM" + (1001 + extraVinculum) + " " + hLinePad + "h400000v" + (40 + extraVinculum) + "h-400000z";
        };
        sqrtSize3 = function sqrtSize3(extraVinculum, hLinePad) {
          return "M424," + (2398 + extraVinculum + hLinePad) + "\nc-1.3,-0.7,-38.5,-172,-111.5,-514c-73,-342,-109.8,-513.3,-110.5,-514\nc0,-2,-10.7,14.3,-32,49c-4.7,7.3,-9.8,15.7,-15.5,25c-5.7,9.3,-9.8,16,-12.5,20\ns-5,7,-5,7c-4,-3.3,-8.3,-7.7,-13,-13s-13,-13,-13,-13s76,-122,76,-122s77,-121,77,-121\ns209,968,209,968c0,-2,84.7,-361.7,254,-1079c169.3,-717.3,254.7,-1077.7,256,-1081\nl" + extraVinculum / 4.223 + " -" + extraVinculum + "c4,-6.7,10,-10,18,-10 H400000\nv" + (40 + extraVinculum) + "H1014.6\ns-87.3,378.7,-272.6,1166c-185.3,787.3,-279.3,1182.3,-282,1185\nc-2,6,-10,9,-24,9\nc-8,0,-12,-0.7,-12,-2z M" + (1001 + extraVinculum) + " " + hLinePad + "\nh400000v" + (40 + extraVinculum) + "h-400000z";
        };
        sqrtSize4 = function sqrtSize4(extraVinculum, hLinePad) {
          return "M473," + (2713 + extraVinculum + hLinePad) + "\nc339.3,-1799.3,509.3,-2700,510,-2702 l" + extraVinculum / 5.298 + " -" + extraVinculum + "\nc3.3,-7.3,9.3,-11,18,-11 H400000v" + (40 + extraVinculum) + "H1017.7\ns-90.5,478,-276.2,1466c-185.7,988,-279.5,1483,-281.5,1485c-2,6,-10,9,-24,9\nc-8,0,-12,-0.7,-12,-2c0,-1.3,-5.3,-32,-16,-92c-50.7,-293.3,-119.7,-693.3,-207,-1200\nc0,-1.3,-5.3,8.7,-16,30c-10.7,21.3,-21.3,42.7,-32,64s-16,33,-16,33s-26,-26,-26,-26\ns76,-153,76,-153s77,-151,77,-151c0.7,0.7,35.7,202,105,604c67.3,400.7,102,602.7,104,\n606zM" + (1001 + extraVinculum) + " " + hLinePad + "h400000v" + (40 + extraVinculum) + "H1017.7z";
        };
        phasePath = function phasePath(y) {
          var x = y / 2;
          return "M400000 " + y + " H0 L" + x + " 0 l65 45 L145 " + (y - 80) + " H400000z";
        };
        sqrtTall = function sqrtTall(extraVinculum, hLinePad, viewBoxHeight) {
          var vertSegment = viewBoxHeight - 54 - hLinePad - extraVinculum;
          return "M702 " + (extraVinculum + hLinePad) + "H400000" + (40 + extraVinculum) + "\nH742v" + vertSegment + "l-4 4-4 4c-.667.7 -2 1.5-4 2.5s-4.167 1.833-6.5 2.5-5.5 1-9.5 1\nh-12l-28-84c-16.667-52-96.667 -294.333-240-727l-212 -643 -85 170\nc-4-3.333-8.333-7.667-13 -13l-13-13l77-155 77-156c66 199.333 139 419.667\n219 661 l218 661zM702 " + hLinePad + "H400000v" + (40 + extraVinculum) + "H742z";
        };
        sqrtPath = function sqrtPath(size, extraVinculum, viewBoxHeight) {
          extraVinculum = 1e3 * extraVinculum;
          var path = "";
          switch (size) {
            case "sqrtMain":
              path = sqrtMain(extraVinculum, hLinePad);
              break;
            case "sqrtSize1":
              path = sqrtSize1(extraVinculum, hLinePad);
              break;
            case "sqrtSize2":
              path = sqrtSize2(extraVinculum, hLinePad);
              break;
            case "sqrtSize3":
              path = sqrtSize3(extraVinculum, hLinePad);
              break;
            case "sqrtSize4":
              path = sqrtSize4(extraVinculum, hLinePad);
              break;
            case "sqrtTall":
              path = sqrtTall(extraVinculum, hLinePad, viewBoxHeight);
          }
          return path;
        };
        innerPath = function innerPath(name, height) {
          switch (name) {
            case "⎜":
              return doubleBrushStroke("M291 0 H417 V" + height + " H291z");
            case "∣":
              return doubleBrushStroke("M145 0 H188 V" + height + " H145z");
            case "∥":
              return doubleBrushStroke("M145 0 H188 V" + height + " H145z") + doubleBrushStroke("M367 0 H410 V" + height + " H367z");
            case "⎟":
              return doubleBrushStroke("M457 0 H583 V" + height + " H457z");
            case "⎢":
              return doubleBrushStroke("M319 0 H403 V" + height + " H319z");
            case "⎥":
              return doubleBrushStroke("M263 0 H347 V" + height + " H263z");
            case "⎪":
              return doubleBrushStroke("M384 0 H504 V" + height + " H384z");
            case "⏐":
              return doubleBrushStroke("M312 0 H355 V" + height + " H312z");
            case "‖":
              return doubleBrushStroke("M257 0 H300 V" + height + " H257z") + doubleBrushStroke("M478 0 H521 V" + height + " H478z");
            default:
              return "";
          }
        };
        path = {
          doubleleftarrow: "M262 157\nl10-10c34-36 62.7-77 86-123 3.3-8 5-13.3 5-16 0-5.3-6.7-8-20-8-7.3\n 0-12.2.5-14.5 1.5-2.3 1-4.8 4.5-7.5 10.5-49.3 97.3-121.7 169.3-217 216-28\n 14-57.3 25-88 33-6.7 2-11 3.8-13 5.5-2 1.7-3 4.2-3 7.5s1 5.8 3 7.5\nc2 1.7 6.3 3.5 13 5.5 68 17.3 128.2 47.8 180.5 91.5 52.3 43.7 93.8 96.2 124.5\n 157.5 9.3 8 15.3 12.3 18 13h6c12-.7 18-4 18-10 0-2-1.7-7-5-15-23.3-46-52-87\n-86-123l-10-10h399738v-40H218c328 0 0 0 0 0l-10-8c-26.7-20-65.7-43-117-69 2.7\n-2 6-3.7 10-5 36.7-16 72.3-37.3 107-64l10-8h399782v-40z\nm8 0v40h399730v-40zm0 194v40h399730v-40z",
          doublerightarrow: "M399738 392l\n-10 10c-34 36-62.7 77-86 123-3.3 8-5 13.3-5 16 0 5.3 6.7 8 20 8 7.3 0 12.2-.5\n 14.5-1.5 2.3-1 4.8-4.5 7.5-10.5 49.3-97.3 121.7-169.3 217-216 28-14 57.3-25 88\n-33 6.7-2 11-3.8 13-5.5 2-1.7 3-4.2 3-7.5s-1-5.8-3-7.5c-2-1.7-6.3-3.5-13-5.5-68\n-17.3-128.2-47.8-180.5-91.5-52.3-43.7-93.8-96.2-124.5-157.5-9.3-8-15.3-12.3-18\n-13h-6c-12 .7-18 4-18 10 0 2 1.7 7 5 15 23.3 46 52 87 86 123l10 10H0v40h399782\nc-328 0 0 0 0 0l10 8c26.7 20 65.7 43 117 69-2.7 2-6 3.7-10 5-36.7 16-72.3 37.3\n-107 64l-10 8H0v40zM0 157v40h399730v-40zm0 194v40h399730v-40z",
          leftarrow: "M400000 241H110l3-3c68.7-52.7 113.7-120\n 135-202 4-14.7 6-23 6-25 0-7.3-7-11-21-11-8 0-13.2.8-15.5 2.5-2.3 1.7-4.2 5.8\n-5.5 12.5-1.3 4.7-2.7 10.3-4 17-12 48.7-34.8 92-68.5 130S65.3 228.3 18 247\nc-10 4-16 7.7-18 11 0 8.7 6 14.3 18 17 47.3 18.7 87.8 47 121.5 85S196 441.3 208\n 490c.7 2 1.3 5 2 9s1.2 6.7 1.5 8c.3 1.3 1 3.3 2 6s2.2 4.5 3.5 5.5c1.3 1 3.3\n 1.8 6 2.5s6 1 10 1c14 0 21-3.7 21-11 0-2-2-10.3-6-25-20-79.3-65-146.7-135-202\n l-3-3h399890zM100 241v40h399900v-40z",
          leftbrace: "M6 548l-6-6v-35l6-11c56-104 135.3-181.3 238-232 57.3-28.7 117\n-45 179-50h399577v120H403c-43.3 7-81 15-113 26-100.7 33-179.7 91-237 174-2.7\n 5-6 9-10 13-.7 1-7.3 1-20 1H6z",
          leftbraceunder: "M0 6l6-6h17c12.688 0 19.313.3 20 1 4 4 7.313 8.3 10 13\n 35.313 51.3 80.813 93.8 136.5 127.5 55.688 33.7 117.188 55.8 184.5 66.5.688\n 0 2 .3 4 1 18.688 2.7 76 4.3 172 5h399450v120H429l-6-1c-124.688-8-235-61.7\n-331-161C60.687 138.7 32.312 99.3 7 54L0 41V6z",
          leftgroup: "M400000 80\nH435C64 80 168.3 229.4 21 260c-5.9 1.2-18 0-18 0-2 0-3-1-3-3v-38C76 61 257 0\n 435 0h399565z",
          leftgroupunder: "M400000 262\nH435C64 262 168.3 112.6 21 82c-5.9-1.2-18 0-18 0-2 0-3 1-3 3v38c76 158 257 219\n 435 219h399565z",
          leftharpoon: "M0 267c.7 5.3 3 10 7 14h399993v-40H93c3.3\n-3.3 10.2-9.5 20.5-18.5s17.8-15.8 22.5-20.5c50.7-52 88-110.3 112-175 4-11.3 5\n-18.3 3-21-1.3-4-7.3-6-18-6-8 0-13 .7-15 2s-4.7 6.7-8 16c-42 98.7-107.3 174.7\n-196 228-6.7 4.7-10.7 8-12 10-1.3 2-2 5.7-2 11zm100-26v40h399900v-40z",
          leftharpoonplus: "M0 267c.7 5.3 3 10 7 14h399993v-40H93c3.3-3.3 10.2-9.5\n 20.5-18.5s17.8-15.8 22.5-20.5c50.7-52 88-110.3 112-175 4-11.3 5-18.3 3-21-1.3\n-4-7.3-6-18-6-8 0-13 .7-15 2s-4.7 6.7-8 16c-42 98.7-107.3 174.7-196 228-6.7 4.7\n-10.7 8-12 10-1.3 2-2 5.7-2 11zm100-26v40h399900v-40zM0 435v40h400000v-40z\nm0 0v40h400000v-40z",
          leftharpoondown: "M7 241c-4 4-6.333 8.667-7 14 0 5.333.667 9 2 11s5.333\n 5.333 12 10c90.667 54 156 130 196 228 3.333 10.667 6.333 16.333 9 17 2 .667 5\n 1 9 1h5c10.667 0 16.667-2 18-6 2-2.667 1-9.667-3-21-32-87.333-82.667-157.667\n-152-211l-3-3h399907v-40zM93 281 H400000 v-40L7 241z",
          leftharpoondownplus: "M7 435c-4 4-6.3 8.7-7 14 0 5.3.7 9 2 11s5.3 5.3 12\n 10c90.7 54 156 130 196 228 3.3 10.7 6.3 16.3 9 17 2 .7 5 1 9 1h5c10.7 0 16.7\n-2 18-6 2-2.7 1-9.7-3-21-32-87.3-82.7-157.7-152-211l-3-3h399907v-40H7zm93 0\nv40h399900v-40zM0 241v40h399900v-40zm0 0v40h399900v-40z",
          lefthook: "M400000 281 H103s-33-11.2-61-33.5S0 197.3 0 164s14.2-61.2 42.5\n-83.5C70.8 58.2 104 47 142 47 c16.7 0 25 6.7 25 20 0 12-8.7 18.7-26 20-40 3.3\n-68.7 15.7-86 37-10 12-15 25.3-15 40 0 22.7 9.8 40.7 29.5 54 19.7 13.3 43.5 21\n 71.5 23h399859zM103 281v-40h399897v40z",
          leftlinesegment: doubleBrushStroke("M40 281 V428 H0 V94 H40 V241 H400000 v40z"),
          leftbracketunder: doubleBrushStroke("M0 0 h120 V290 H399995 v120 H0z"),
          leftbracketover: doubleBrushStroke("M0 440 h120 V150 H399995 v-120 H0z"),
          leftmapsto: doubleBrushStroke("M40 281 V448H0V74H40V241H400000v40z"),
          leftToFrom: "M0 147h400000v40H0zm0 214c68 40 115.7 95.7 143 167h22c15.3 0 23\n-.3 23-1 0-1.3-5.3-13.7-16-37-18-35.3-41.3-69-70-101l-7-8h399905v-40H95l7-8\nc28.7-32 52-65.7 70-101 10.7-23.3 16-35.7 16-37 0-.7-7.7-1-23-1h-22C115.7 265.3\n 68 321 0 361zm0-174v-40h399900v40zm100 154v40h399900v-40z",
          longequal: doubleBrushStroke("M0 50 h400000 v40H0z m0 194h40000v40H0z"),
          midbrace: "M200428 334\nc-100.7-8.3-195.3-44-280-108-55.3-42-101.7-93-139-153l-9-14c-2.7 4-5.7 8.7-9 14\n-53.3 86.7-123.7 153-211 199-66.7 36-137.3 56.3-212 62H0V214h199568c178.3-11.7\n 311.7-78.3 403-201 6-8 9.7-12 11-12 .7-.7 6.7-1 18-1s17.3.3 18 1c1.3 0 5 4 11\n 12 44.7 59.3 101.3 106.3 170 141s145.3 54.3 229 60h199572v120z",
          midbraceunder: "M199572 214\nc100.7 8.3 195.3 44 280 108 55.3 42 101.7 93 139 153l9 14c2.7-4 5.7-8.7 9-14\n 53.3-86.7 123.7-153 211-199 66.7-36 137.3-56.3 212-62h199568v120H200432c-178.3\n 11.7-311.7 78.3-403 201-6 8-9.7 12-11 12-.7.7-6.7 1-18 1s-17.3-.3-18-1c-1.3 0\n-5-4-11-12-44.7-59.3-101.3-106.3-170-141s-145.3-54.3-229-60H0V214z",
          oiintSize1: "M512.6 71.6c272.6 0 320.3 106.8 320.3 178.2 0 70.8-47.7 177.6\n-320.3 177.6S193.1 320.6 193.1 249.8c0-71.4 46.9-178.2 319.5-178.2z\nm368.1 178.2c0-86.4-60.9-215.4-368.1-215.4-306.4 0-367.3 129-367.3 215.4 0 85.8\n60.9 214.8 367.3 214.8 307.2 0 368.1-129 368.1-214.8z",
          oiintSize2: "M757.8 100.1c384.7 0 451.1 137.6 451.1 230 0 91.3-66.4 228.8\n-451.1 228.8-386.3 0-452.7-137.5-452.7-228.8 0-92.4 66.4-230 452.7-230z\nm502.4 230c0-111.2-82.4-277.2-502.4-277.2s-504 166-504 277.2\nc0 110 84 276 504 276s502.4-166 502.4-276z",
          oiiintSize1: "M681.4 71.6c408.9 0 480.5 106.8 480.5 178.2 0 70.8-71.6 177.6\n-480.5 177.6S202.1 320.6 202.1 249.8c0-71.4 70.5-178.2 479.3-178.2z\nm525.8 178.2c0-86.4-86.8-215.4-525.7-215.4-437.9 0-524.7 129-524.7 215.4 0\n85.8 86.8 214.8 524.7 214.8 438.9 0 525.7-129 525.7-214.8z",
          oiiintSize2: "M1021.2 53c603.6 0 707.8 165.8 707.8 277.2 0 110-104.2 275.8\n-707.8 275.8-606 0-710.2-165.8-710.2-275.8C311 218.8 415.2 53 1021.2 53z\nm770.4 277.1c0-131.2-126.4-327.6-770.5-327.6S248.4 198.9 248.4 330.1\nc0 130 128.8 326.4 772.7 326.4s770.5-196.4 770.5-326.4z",
          rightarrow: "M0 241v40h399891c-47.3 35.3-84 78-110 128\n-16.7 32-27.7 63.7-33 95 0 1.3-.2 2.7-.5 4-.3 1.3-.5 2.3-.5 3 0 7.3 6.7 11 20\n 11 8 0 13.2-.8 15.5-2.5 2.3-1.7 4.2-5.5 5.5-11.5 2-13.3 5.7-27 11-41 14.7-44.7\n 39-84.5 73-119.5s73.7-60.2 119-75.5c6-2 9-5.7 9-11s-3-9-9-11c-45.3-15.3-85\n-40.5-119-75.5s-58.3-74.8-73-119.5c-4.7-14-8.3-27.3-11-40-1.3-6.7-3.2-10.8-5.5\n-12.5-2.3-1.7-7.5-2.5-15.5-2.5-14 0-21 3.7-21 11 0 2 2 10.3 6 25 20.7 83.3 67\n 151.7 139 205zm0 0v40h399900v-40z",
          rightbrace: "M400000 542l\n-6 6h-17c-12.7 0-19.3-.3-20-1-4-4-7.3-8.3-10-13-35.3-51.3-80.8-93.8-136.5-127.5\ns-117.2-55.8-184.5-66.5c-.7 0-2-.3-4-1-18.7-2.7-76-4.3-172-5H0V214h399571l6 1\nc124.7 8 235 61.7 331 161 31.3 33.3 59.7 72.7 85 118l7 13v35z",
          rightbraceunder: "M399994 0l6 6v35l-6 11c-56 104-135.3 181.3-238 232-57.3\n 28.7-117 45-179 50H-300V214h399897c43.3-7 81-15 113-26 100.7-33 179.7-91 237\n-174 2.7-5 6-9 10-13 .7-1 7.3-1 20-1h17z",
          rightgroup: "M0 80h399565c371 0 266.7 149.4 414 180 5.9 1.2 18 0 18 0 2 0\n 3-1 3-3v-38c-76-158-257-219-435-219H0z",
          rightgroupunder: "M0 262h399565c371 0 266.7-149.4 414-180 5.9-1.2 18 0 18\n 0 2 0 3 1 3 3v38c-76 158-257 219-435 219H0z",
          rightharpoon: "M0 241v40h399993c4.7-4.7 7-9.3 7-14 0-9.3\n-3.7-15.3-11-18-92.7-56.7-159-133.7-199-231-3.3-9.3-6-14.7-8-16-2-1.3-7-2-15-2\n-10.7 0-16.7 2-18 6-2 2.7-1 9.7 3 21 15.3 42 36.7 81.8 64 119.5 27.3 37.7 58\n 69.2 92 94.5zm0 0v40h399900v-40z",
          rightharpoonplus: "M0 241v40h399993c4.7-4.7 7-9.3 7-14 0-9.3-3.7-15.3-11\n-18-92.7-56.7-159-133.7-199-231-3.3-9.3-6-14.7-8-16-2-1.3-7-2-15-2-10.7 0-16.7\n 2-18 6-2 2.7-1 9.7 3 21 15.3 42 36.7 81.8 64 119.5 27.3 37.7 58 69.2 92 94.5z\nm0 0v40h399900v-40z m100 194v40h399900v-40zm0 0v40h399900v-40z",
          rightharpoondown: "M399747 511c0 7.3 6.7 11 20 11 8 0 13-.8 15-2.5s4.7-6.8\n 8-15.5c40-94 99.3-166.3 178-217 13.3-8 20.3-12.3 21-13 5.3-3.3 8.5-5.8 9.5\n-7.5 1-1.7 1.5-5.2 1.5-10.5s-2.3-10.3-7-15H0v40h399908c-34 25.3-64.7 57-92 95\n-27.3 38-48.7 77.7-64 119-3.3 8.7-5 14-5 16zM0 241v40h399900v-40z",
          rightharpoondownplus: "M399747 705c0 7.3 6.7 11 20 11 8 0 13-.8\n 15-2.5s4.7-6.8 8-15.5c40-94 99.3-166.3 178-217 13.3-8 20.3-12.3 21-13 5.3-3.3\n 8.5-5.8 9.5-7.5 1-1.7 1.5-5.2 1.5-10.5s-2.3-10.3-7-15H0v40h399908c-34 25.3\n-64.7 57-92 95-27.3 38-48.7 77.7-64 119-3.3 8.7-5 14-5 16zM0 435v40h399900v-40z\nm0-194v40h400000v-40zm0 0v40h400000v-40z",
          righthook: "M399859 241c-764 0 0 0 0 0 40-3.3 68.7-15.7 86-37 10-12 15-25.3\n 15-40 0-22.7-9.8-40.7-29.5-54-19.7-13.3-43.5-21-71.5-23-17.3-1.3-26-8-26-20 0\n-13.3 8.7-20 26-20 38 0 71 11.2 99 33.5 0 0 7 5.6 21 16.7 14 11.2 21 33.5 21\n 66.8s-14 61.2-42 83.5c-28 22.3-61 33.5-99 33.5L0 241z M0 281v-40h399859v40z",
          rightlinesegment: doubleBrushStroke("M399960 241 V94 h40 V428 h-40 V281 H0 v-40z"),
          rightbracketunder: doubleBrushStroke("M399995 0 h-120 V290 H0 v120 H400000z"),
          rightbracketover: doubleBrushStroke("M399995 440 h-120 V150 H0 v-120 H399995z"),
          rightToFrom: "M400000 167c-70.7-42-118-97.7-142-167h-23c-15.3 0-23 .3-23\n 1 0 1.3 5.3 13.7 16 37 18 35.3 41.3 69 70 101l7 8H0v40h399905l-7 8c-28.7 32\n-52 65.7-70 101-10.7 23.3-16 35.7-16 37 0 .7 7.7 1 23 1h23c24-69.3 71.3-125 142\n-167z M100 147v40h399900v-40zM0 341v40h399900v-40z",
          twoheadleftarrow: "M0 167c68 40\n 115.7 95.7 143 167h22c15.3 0 23-.3 23-1 0-1.3-5.3-13.7-16-37-18-35.3-41.3-69\n-70-101l-7-8h125l9 7c50.7 39.3 85 86 103 140h46c0-4.7-6.3-18.7-19-42-18-35.3\n-40-67.3-66-96l-9-9h399716v-40H284l9-9c26-28.7 48-60.7 66-96 12.7-23.333 19\n-37.333 19-42h-46c-18 54-52.3 100.7-103 140l-9 7H95l7-8c28.7-32 52-65.7 70-101\n 10.7-23.333 16-35.7 16-37 0-.7-7.7-1-23-1h-22C115.7 71.3 68 127 0 167z",
          twoheadrightarrow: "M400000 167\nc-68-40-115.7-95.7-143-167h-22c-15.3 0-23 .3-23 1 0 1.3 5.3 13.7 16 37 18 35.3\n 41.3 69 70 101l7 8h-125l-9-7c-50.7-39.3-85-86-103-140h-46c0 4.7 6.3 18.7 19 42\n 18 35.3 40 67.3 66 96l9 9H0v40h399716l-9 9c-26 28.7-48 60.7-66 96-12.7 23.333\n-19 37.333-19 42h46c18-54 52.3-100.7 103-140l9-7h125l-7 8c-28.7 32-52 65.7-70\n 101-10.7 23.333-16 35.7-16 37 0 .7 7.7 1 23 1h22c27.3-71.3 75-127 143-167z",
          tilde1: "M200 55.538c-77 0-168 73.953-177 73.953-3 0-7\n-2.175-9-5.437L2 97c-1-2-2-4-2-6 0-4 2-7 5-9l20-12C116 12 171 0 207 0c86 0\n 114 68 191 68 78 0 168-68 177-68 4 0 7 2 9 5l12 19c1 2.175 2 4.35 2 6.525 0\n 4.35-2 7.613-5 9.788l-19 13.05c-92 63.077-116.937 75.308-183 76.128\n-68.267.847-113-73.952-191-73.952z",
          tilde2: "M344 55.266c-142 0-300.638 81.316-311.5 86.418\n-8.01 3.762-22.5 10.91-23.5 5.562L1 120c-1-2-1-3-1-4 0-5 3-9 8-10l18.4-9C160.9\n 31.9 283 0 358 0c148 0 188 122 331 122s314-97 326-97c4 0 8 2 10 7l7 21.114\nc1 2.14 1 3.21 1 4.28 0 5.347-3 9.626-7 10.696l-22.3 12.622C852.6 158.372 751\n 181.476 676 181.476c-149 0-189-126.21-332-126.21z",
          tilde3: "M786 59C457 59 32 175.242 13 175.242c-6 0-10-3.457\n-11-10.37L.15 138c-1-7 3-12 10-13l19.2-6.4C378.4 40.7 634.3 0 804.3 0c337 0\n 411.8 157 746.8 157 328 0 754-112 773-112 5 0 10 3 11 9l1 14.075c1 8.066-.697\n 16.595-6.697 17.492l-21.052 7.31c-367.9 98.146-609.15 122.696-778.15 122.696\n -338 0-409-156.573-744-156.573z",
          tilde4: "M786 58C457 58 32 177.487 13 177.487c-6 0-10-3.345\n-11-10.035L.15 143c-1-7 3-12 10-13l22-6.7C381.2 35 637.15 0 807.15 0c337 0 409\n 177 744 177 328 0 754-127 773-127 5 0 10 3 11 9l1 14.794c1 7.805-3 13.38-9\n 14.495l-20.7 5.574c-366.85 99.79-607.3 139.372-776.3 139.372-338 0-409\n -175.236-744-175.236z",
          vec: "M377 20c0-5.333 1.833-10 5.5-14S391 0 397 0c4.667 0 8.667 1.667 12 5\n3.333 2.667 6.667 9 10 19 6.667 24.667 20.333 43.667 41 57 7.333 4.667 11\n10.667 11 18 0 6-1 10-3 12s-6.667 5-14 9c-28.667 14.667-53.667 35.667-75 63\n-1.333 1.333-3.167 3.5-5.5 6.5s-4 4.833-5 5.5c-1 .667-2.5 1.333-4.5 2s-4.333 1\n-7 1c-4.667 0-9.167-1.833-13.5-5.5S337 184 337 178c0-12.667 15.667-32.333 47-59\nH213l-171-1c-8.667-6-13-12.333-13-19 0-4.667 4.333-11.333 13-20h359\nc-16-25.333-24-45-24-59z",
          widehat1: "M529 0h5l519 115c5 1 9 5 9 10 0 1-1 2-1 3l-4 22\nc-1 5-5 9-11 9h-2L532 67 19 159h-2c-5 0-9-4-11-9l-5-22c-1-6 2-12 8-13z",
          widehat2: "M1181 0h2l1171 176c6 0 10 5 10 11l-2 23c-1 6-5 10\n-11 10h-1L1182 67 15 220h-1c-6 0-10-4-11-10l-2-23c-1-6 4-11 10-11z",
          widehat3: "M1181 0h2l1171 236c6 0 10 5 10 11l-2 23c-1 6-5 10\n-11 10h-1L1182 67 15 280h-1c-6 0-10-4-11-10l-2-23c-1-6 4-11 10-11z",
          widehat4: "M1181 0h2l1171 296c6 0 10 5 10 11l-2 23c-1 6-5 10\n-11 10h-1L1182 67 15 340h-1c-6 0-10-4-11-10l-2-23c-1-6 4-11 10-11z",
          widecheck1: "M529,159h5l519,-115c5,-1,9,-5,9,-10c0,-1,-1,-2,-1,-3l-4,-22c-1,\n-5,-5,-9,-11,-9h-2l-512,92l-513,-92h-2c-5,0,-9,4,-11,9l-5,22c-1,6,2,12,8,13z",
          widecheck2: "M1181,220h2l1171,-176c6,0,10,-5,10,-11l-2,-23c-1,-6,-5,-10,\n-11,-10h-1l-1168,153l-1167,-153h-1c-6,0,-10,4,-11,10l-2,23c-1,6,4,11,10,11z",
          widecheck3: "M1181,280h2l1171,-236c6,0,10,-5,10,-11l-2,-23c-1,-6,-5,-10,\n-11,-10h-1l-1168,213l-1167,-213h-1c-6,0,-10,4,-11,10l-2,23c-1,6,4,11,10,11z",
          widecheck4: "M1181,340h2l1171,-296c6,0,10,-5,10,-11l-2,-23c-1,-6,-5,-10,\n-11,-10h-1l-1168,273l-1167,-273h-1c-6,0,-10,4,-11,10l-2,23c-1,6,4,11,10,11z",
          baraboveleftarrow: "M400000 620h-399890l3 -3c68.7 -52.7 113.7 -120 135 -202\nc4 -14.7 6 -23 6 -25c0 -7.3 -7 -11 -21 -11c-8 0 -13.2 0.8 -15.5 2.5\nc-2.3 1.7 -4.2 5.8 -5.5 12.5c-1.3 4.7 -2.7 10.3 -4 17c-12 48.7 -34.8 92 -68.5 130\ns-74.2 66.3 -121.5 85c-10 4 -16 7.7 -18 11c0 8.7 6 14.3 18 17c47.3 18.7 87.8 47\n121.5 85s56.5 81.3 68.5 130c0.7 2 1.3 5 2 9s1.2 6.7 1.5 8c0.3 1.3 1 3.3 2 6\ns2.2 4.5 3.5 5.5c1.3 1 3.3 1.8 6 2.5s6 1 10 1c14 0 21 -3.7 21 -11\nc0 -2 -2 -10.3 -6 -25c-20 -79.3 -65 -146.7 -135 -202l-3 -3h399890z\nM100 620v40h399900v-40z M0 241v40h399900v-40zM0 241v40h399900v-40z",
          rightarrowabovebar: "M0 241v40h399891c-47.3 35.3-84 78-110 128-16.7 32\n-27.7 63.7-33 95 0 1.3-.2 2.7-.5 4-.3 1.3-.5 2.3-.5 3 0 7.3 6.7 11 20 11 8 0\n13.2-.8 15.5-2.5 2.3-1.7 4.2-5.5 5.5-11.5 2-13.3 5.7-27 11-41 14.7-44.7 39\n-84.5 73-119.5s73.7-60.2 119-75.5c6-2 9-5.7 9-11s-3-9-9-11c-45.3-15.3-85-40.5\n-119-75.5s-58.3-74.8-73-119.5c-4.7-14-8.3-27.3-11-40-1.3-6.7-3.2-10.8-5.5\n-12.5-2.3-1.7-7.5-2.5-15.5-2.5-14 0-21 3.7-21 11 0 2 2 10.3 6 25 20.7 83.3 67\n151.7 139 205zm96 379h399894v40H0zm0 0h399904v40H0z",
          baraboveshortleftharpoon: "M507,435c-4,4,-6.3,8.7,-7,14c0,5.3,0.7,9,2,11\nc1.3,2,5.3,5.3,12,10c90.7,54,156,130,196,228c3.3,10.7,6.3,16.3,9,17\nc2,0.7,5,1,9,1c0,0,5,0,5,0c10.7,0,16.7,-2,18,-6c2,-2.7,1,-9.7,-3,-21\nc-32,-87.3,-82.7,-157.7,-152,-211c0,0,-3,-3,-3,-3l399351,0l0,-40\nc-398570,0,-399437,0,-399437,0z M593 435 v40 H399500 v-40z\nM0 281 v-40 H399908 v40z M0 281 v-40 H399908 v40z",
          rightharpoonaboveshortbar: "M0,241 l0,40c399126,0,399993,0,399993,0\nc4.7,-4.7,7,-9.3,7,-14c0,-9.3,-3.7,-15.3,-11,-18c-92.7,-56.7,-159,-133.7,-199,\n-231c-3.3,-9.3,-6,-14.7,-8,-16c-2,-1.3,-7,-2,-15,-2c-10.7,0,-16.7,2,-18,6\nc-2,2.7,-1,9.7,3,21c15.3,42,36.7,81.8,64,119.5c27.3,37.7,58,69.2,92,94.5z\nM0 241 v40 H399908 v-40z M0 475 v-40 H399500 v40z M0 475 v-40 H399500 v40z",
          shortbaraboveleftharpoon: "M7,435c-4,4,-6.3,8.7,-7,14c0,5.3,0.7,9,2,11\nc1.3,2,5.3,5.3,12,10c90.7,54,156,130,196,228c3.3,10.7,6.3,16.3,9,17c2,0.7,5,1,9,\n1c0,0,5,0,5,0c10.7,0,16.7,-2,18,-6c2,-2.7,1,-9.7,-3,-21c-32,-87.3,-82.7,-157.7,\n-152,-211c0,0,-3,-3,-3,-3l399907,0l0,-40c-399126,0,-399993,0,-399993,0z\nM93 435 v40 H400000 v-40z M500 241 v40 H400000 v-40z M500 241 v40 H400000 v-40z",
          shortrightharpoonabovebar: "M53,241l0,40c398570,0,399437,0,399437,0\nc4.7,-4.7,7,-9.3,7,-14c0,-9.3,-3.7,-15.3,-11,-18c-92.7,-56.7,-159,-133.7,-199,\n-231c-3.3,-9.3,-6,-14.7,-8,-16c-2,-1.3,-7,-2,-15,-2c-10.7,0,-16.7,2,-18,6\nc-2,2.7,-1,9.7,3,21c15.3,42,36.7,81.8,64,119.5c27.3,37.7,58,69.2,92,94.5z\nM500 241 v40 H399408 v-40z M500 435 v40 H400000 v-40z"
        };
        tallDelim = function tallDelim(label, midHeight) {
          switch (label) {
            case "lbrack":
              return "M403 1759 V84 H666 V0 H319 V1759 v" + midHeight + " v1759 v84 h347 v-84\nH403z M403 1759 V0 H319 V1759 v" + midHeight + " v1759 v84 h84z";
            case "rbrack":
              return "M347 1759 V0 H0 V84 H263 V1759 v" + midHeight + " v1759 H0 v84 H347z\nM347 1759 V0 H263 V1759 v" + midHeight + " v1759 h84z";
            case "vert":
              return "M145 15 v585 v" + midHeight + " v585 c2.667,10,9.667,15,21,15\nc10,0,16.667,-5,20,-15 v-585 v" + -midHeight + " v-585 c-2.667,-10,-9.667,-15,-21,-15\nc-10,0,-16.667,5,-20,15z M188 15 H145 v585 v" + midHeight + " v585 h43z";
            case "doublevert":
              return "M145 15 v585 v" + midHeight + " v585 c2.667,10,9.667,15,21,15\nc10,0,16.667,-5,20,-15 v-585 v" + -midHeight + " v-585 c-2.667,-10,-9.667,-15,-21,-15\nc-10,0,-16.667,5,-20,15z M188 15 H145 v585 v" + midHeight + " v585 h43z\nM367 15 v585 v" + midHeight + " v585 c2.667,10,9.667,15,21,15\nc10,0,16.667,-5,20,-15 v-585 v" + -midHeight + " v-585 c-2.667,-10,-9.667,-15,-21,-15\nc-10,0,-16.667,5,-20,15z M410 15 H367 v585 v" + midHeight + " v585 h43z";
            case "lfloor":
              return "M319 602 V0 H403 V602 v" + midHeight + " v1715 h263 v84 H319z\nMM319 602 V0 H403 V602 v" + midHeight + " v1715 H319z";
            case "rfloor":
              return "M319 602 V0 H403 V602 v" + midHeight + " v1799 H0 v-84 H319z\nMM319 602 V0 H403 V602 v" + midHeight + " v1715 H319z";
            case "lceil":
              return "M403 1759 V84 H666 V0 H319 V1759 v" + midHeight + " v602 h84z\nM403 1759 V0 H319 V1759 v" + midHeight + " v602 h84z";
            case "rceil":
              return "M347 1759 V0 H0 V84 H263 V1759 v" + midHeight + " v602 h84z\nM347 1759 V0 h-84 V1759 v" + midHeight + " v602 h84z";
            case "lparen":
              return "M863,9c0,-2,-2,-5,-6,-9c0,0,-17,0,-17,0c-12.7,0,-19.3,0.3,-20,1\nc-5.3,5.3,-10.3,11,-15,17c-242.7,294.7,-395.3,682,-458,1162c-21.3,163.3,-33.3,349,\n-36,557 l0," + (midHeight + 84) + "c0.2,6,0,26,0,60c2,159.3,10,310.7,24,454c53.3,528,210,\n949.7,470,1265c4.7,6,9.7,11.7,15,17c0.7,0.7,7,1,19,1c0,0,18,0,18,0c4,-4,6,-7,6,-9\nc0,-2.7,-3.3,-8.7,-10,-18c-135.3,-192.7,-235.5,-414.3,-300.5,-665c-65,-250.7,-102.5,\n-544.7,-112.5,-882c-2,-104,-3,-167,-3,-189\nl0,-" + (midHeight + 92) + "c0,-162.7,5.7,-314,17,-454c20.7,-272,63.7,-513,129,-723c65.3,\n-210,155.3,-396.3,270,-559c6.7,-9.3,10,-15.3,10,-18z";
            case "rparen":
              return "M76,0c-16.7,0,-25,3,-25,9c0,2,2,6.3,6,13c21.3,28.7,42.3,60.3,\n63,95c96.7,156.7,172.8,332.5,228.5,527.5c55.7,195,92.8,416.5,111.5,664.5\nc11.3,139.3,17,290.7,17,454c0,28,1.7,43,3.3,45l0," + (midHeight + 9) + "\nc-3,4,-3.3,16.7,-3.3,38c0,162,-5.7,313.7,-17,455c-18.7,248,-55.8,469.3,-111.5,664\nc-55.7,194.7,-131.8,370.3,-228.5,527c-20.7,34.7,-41.7,66.3,-63,95c-2,3.3,-4,7,-6,11\nc0,7.3,5.7,11,17,11c0,0,11,0,11,0c9.3,0,14.3,-0.3,15,-1c5.3,-5.3,10.3,-11,15,-17\nc242.7,-294.7,395.3,-681.7,458,-1161c21.3,-164.7,33.3,-350.7,36,-558\nl0,-" + (midHeight + 144) + "c-2,-159.3,-10,-310.7,-24,-454c-53.3,-528,-210,-949.7,\n-470,-1265c-4.7,-6,-9.7,-11.7,-15,-17c-0.7,-0.7,-6.7,-1,-18,-1z";
            default:
              throw new Error("Unknown stretchy delimiter.");
          }
        };
        DocumentFragment = /*#__PURE__*/function () {
          function DocumentFragment(children) {
            _classCallCheck(this, DocumentFragment);
            this.children = void 0;
            this.classes = void 0;
            this.height = void 0;
            this.depth = void 0;
            this.maxFontSize = void 0;
            this.style = void 0;
            this.children = children;
            this.classes = [];
            this.height = 0;
            this.depth = 0;
            this.maxFontSize = 0;
            this.style = {};
          }
          return _createClass(DocumentFragment, [{
            key: "hasClass",
            value: function hasClass(className) {
              return this.classes.includes(className);
            }
            /** Convert the fragment into a node. */
          }, {
            key: "toNode",
            value: function toNode() {
              var frag = document.createDocumentFragment();
              for (var i = 0; i < this.children.length; i++) frag.appendChild(this.children[i].toNode());
              return frag;
            }
            /** Convert the fragment into HTML markup. */
          }, {
            key: "toMarkup",
            value: function toMarkup() {
              var markup = "";
              for (var i = 0; i < this.children.length; i++) markup += this.children[i].toMarkup();
              return markup;
            }
            /**
            * Converts the math node into a string, similar to innerText. Applies to
            * MathDomNode's only.
            */
          }, {
            key: "toText",
            value: function toText() {
              return this.children.map(function (child) {
                if (isMathDomNode(child)) return child.toText();
                throw new Error("Expected MathDomNode with toText, got " + child.constructor.name);
              }).join("");
            }
          }]);
        }();
        /**
        * This file does conversion between units.  In particular, it provides
        * calculateSize to convert other units into ems.
        */
        ptPerUnit = {
          "pt": 1,
          "mm": 7227 / 2540,
          "cm": 7227 / 254,
          "in": 72.27,
          "bp": 1.00375,
          "pc": 12,
          "dd": 1238 / 1157,
          "cc": 14856 / 1157,
          "nd": 685 / 642,
          "nc": 1370 / 107,
          "sp": 1 / 65536,
          "px": 1.00375
        };
        relativeUnit = {
          "ex": true,
          "em": true,
          "mu": true
        };
        /**
        * Determine whether the specified unit (either a string defining the unit
        * or a "size" parse node containing a unit field) is valid.
        */
        validUnit = function validUnit(unit) {
          if (typeof unit !== "string") unit = unit.unit;
          return unit in ptPerUnit || unit in relativeUnit || unit === "ex";
        };
        calculateSize = function calculateSize(sizeValue, options) {
          var scale;
          if (sizeValue.unit in ptPerUnit) scale = ptPerUnit[sizeValue.unit] / options.fontMetrics().ptPerEm / options.sizeMultiplier;else if (sizeValue.unit === "mu") scale = options.fontMetrics().cssEmPerMu;else {
            var unitOptions;
            if (options.style.isTight()) unitOptions = options.havingStyle(options.style.text());else unitOptions = options;
            if (sizeValue.unit === "ex") scale = unitOptions.fontMetrics().xHeight;else if (sizeValue.unit === "em") scale = unitOptions.fontMetrics().quad;else throw new ParseError("Invalid unit: '" + sizeValue.unit + "'");
            if (unitOptions !== options) scale *= unitOptions.sizeMultiplier / options.sizeMultiplier;
          }
          return Math.min(sizeValue.number * scale, options.maxSize);
        };
        /**
        * Round `n` to 4 decimal places, or to the nearest 1/10,000th em. See
        * https://github.com/KaTeX/KaTeX/pull/2460.
        */
        makeEm = function makeEm(n) {
          return +n.toFixed(4) + "em";
        };
        /**
        * These objects store the data about the DOM nodes we create, as well as some
        * extra data. They can then be transformed into real DOM nodes with the
        * `toNode` function or HTML markup using `toMarkup`. They are useful for both
        * storing extra properties on the nodes, as well as providing a way to easily
        * work with the DOM.
        *
        * Similar functions for working with MathML nodes exist in mathMLTree.js.
        *
        * TODO: refactor `span` and `anchor` into common superclass when
        * target environments support class inheritance
        */
        /**
        * Create an HTML className based on a list of classes. In addition to joining
        * with spaces, we also remove empty classes.
        */
        createClass = function createClass(classes) {
          return classes.filter(function (cls) {
            return cls;
          }).join(" ");
        };
        /**
        * Serialize a CssStyle object into a semicolon-delimited inline-style string
        * (hyphenating camelCase property names). Returns "" when no property is set.
        */
        cssStyleToString = function cssStyleToString(style) {
          var styles = "";
          for (var _i8 = 0, _Object$keys3 = Object.keys(style); _i8 < _Object$keys3.length; _i8++) {
            var key = _Object$keys3[_i8];
            var value = style[key];
            if (value !== void 0) styles += hyphenate(key) + ":" + value + ";";
          }
          return styles;
        };
        initNode = function initNode(classes, options, style) {
          this.classes = classes || [];
          this.attributes = {};
          this.height = 0;
          this.depth = 0;
          this.maxFontSize = 0;
          this.style = style || {};
          if (options) {
            if (options.style.isTight()) this.classes.push("mtight");
            var color = options.getColor();
            if (color) this.style.color = color;
          }
        };
        /**
        * Convert into an HTML node
        */
        _toNode = function toNode(tagName) {
          var node = document.createElement(tagName);
          node.className = createClass(this.classes);
          Object.assign(node.style, this.style);
          for (var _i9 = 0, _Object$keys4 = Object.keys(this.attributes); _i9 < _Object$keys4.length; _i9++) {
            var attr = _Object$keys4[_i9];
            node.setAttribute(attr, this.attributes[attr]);
          }
          for (var i = 0; i < this.children.length; i++) node.appendChild(this.children[i].toNode());
          return node;
        };
        /**
        * https://w3c.github.io/html-reference/syntax.html#syntax-attributes
        *
        * > Attribute Names must consist of one or more characters
        * other than the space characters, U+0000 NULL,
        * '"', "'", ">", "/", "=", the control characters,
        * and any characters that are not defined by Unicode.
        */
        invalidAttributeNameRegex = /[\s"'>/=\x00-\x1f]/;
        /**
        * Convert into an HTML markup string
        */
        _toMarkup = function toMarkup(tagName) {
          var markup = "<" + tagName;
          if (this.classes.length) markup += " class=\"" + escape(createClass(this.classes)) + "\"";
          var styles = cssStyleToString(this.style);
          if (styles) markup += " style=\"" + escape(styles) + "\"";
          for (var _i0 = 0, _Object$keys5 = Object.keys(this.attributes); _i0 < _Object$keys5.length; _i0++) {
            var attr = _Object$keys5[_i0];
            if (invalidAttributeNameRegex.test(attr)) throw new ParseError("Invalid attribute name '" + attr + "'");
            markup += " " + attr + "=\"" + escape(this.attributes[attr]) + "\"";
          }
          markup += ">";
          for (var i = 0; i < this.children.length; i++) markup += this.children[i].toMarkup();
          markup += "</" + tagName + ">";
          return markup;
        };
        /**
        * This node represents a span node, with a className, a list of children, and
        * an inline style. It also contains information about its height, depth, and
        * maxFontSize.
        *
        * Represents two types with different uses: SvgSpan to wrap an SVG and DomSpan
        * otherwise. This typesafety is important when HTML builders access a span's
        * children.
        */
        Span = /*#__PURE__*/function () {
          function Span(classes, children, options, style) {
            _classCallCheck(this, Span);
            this.children = void 0;
            this.attributes = void 0;
            this.classes = void 0;
            this.height = void 0;
            this.depth = void 0;
            this.width = void 0;
            this.maxFontSize = void 0;
            this.style = void 0;
            /**
            * Italic correction carried over from a SymbolNode when the symbol is
            * wrapped in a vlist (e.g. \oiint / \oiiint).  Read by supsub to adjust
            * subscript positioning.  Only set when nonzero; use `?? 0` at read sites.
            */
            this.italic = void 0;
            initNode.call(this, classes, options, style);
            this.children = children || [];
          }
          /**
          * Sets an arbitrary attribute on the span. Warning: use this wisely. Not
          * all browsers support attributes the same, and having too many custom
          * attributes is probably bad.
          */
          return _createClass(Span, [{
            key: "setAttribute",
            value: function setAttribute(attribute, value) {
              this.attributes[attribute] = value;
            }
          }, {
            key: "hasClass",
            value: function hasClass(className) {
              return this.classes.includes(className);
            }
          }, {
            key: "toNode",
            value: function toNode() {
              return _toNode.call(this, "span");
            }
          }, {
            key: "toMarkup",
            value: function toMarkup() {
              return _toMarkup.call(this, "span");
            }
          }]);
        }();
        /**
        * This node represents an anchor (<a>) element with a hyperlink.  See `span`
        * for further details.
        */
        Anchor = /*#__PURE__*/function () {
          function Anchor(href, classes, children, options) {
            _classCallCheck(this, Anchor);
            this.children = void 0;
            this.attributes = void 0;
            this.classes = void 0;
            this.height = void 0;
            this.depth = void 0;
            this.maxFontSize = void 0;
            this.style = void 0;
            initNode.call(this, classes, options);
            this.children = children || [];
            this.setAttribute("href", href);
          }
          return _createClass(Anchor, [{
            key: "setAttribute",
            value: function setAttribute(attribute, value) {
              this.attributes[attribute] = value;
            }
          }, {
            key: "hasClass",
            value: function hasClass(className) {
              return this.classes.includes(className);
            }
          }, {
            key: "toNode",
            value: function toNode() {
              return _toNode.call(this, "a");
            }
          }, {
            key: "toMarkup",
            value: function toMarkup() {
              return _toMarkup.call(this, "a");
            }
          }]);
        }();
        /**
        * This node represents an image embed (<img>) element.
        */
        Img = /*#__PURE__*/function () {
          function Img(src, alt, style) {
            _classCallCheck(this, Img);
            this.src = void 0;
            this.alt = void 0;
            this.classes = void 0;
            this.height = void 0;
            this.depth = void 0;
            this.maxFontSize = void 0;
            this.style = void 0;
            this.alt = alt;
            this.src = src;
            this.classes = ["mord"];
            this.height = 0;
            this.depth = 0;
            this.maxFontSize = 0;
            this.style = style;
          }
          return _createClass(Img, [{
            key: "hasClass",
            value: function hasClass(className) {
              return this.classes.includes(className);
            }
          }, {
            key: "toNode",
            value: function toNode() {
              var node = document.createElement("img");
              node.src = this.src;
              node.alt = this.alt;
              node.className = "mord";
              Object.assign(node.style, this.style);
              return node;
            }
          }, {
            key: "toMarkup",
            value: function toMarkup() {
              var markup = "<img src=\"" + escape(this.src) + "\"" + (" alt=\"" + escape(this.alt) + "\"");
              var styles = cssStyleToString(this.style);
              if (styles) markup += " style=\"" + escape(styles) + "\"";
              markup += "'/>";
              return markup;
            }
          }]);
        }();
        iCombinations = {
          "î": "ı̂",
          "ï": "ı̈",
          "í": "ı́",
          "ì": "ı̀"
        };
        /**
        * A symbol node contains information about a single symbol. It either renders
        * to a single text node, or a span with a single text node in it, depending on
        * whether it has CSS classes, styles, or needs italic correction.
        */
        SymbolNode = /*#__PURE__*/function () {
          function SymbolNode(text, height, depth, italic, skew, width, classes, style) {
            _classCallCheck(this, SymbolNode);
            this.text = void 0;
            this.height = void 0;
            this.depth = void 0;
            this.italic = void 0;
            this.skew = void 0;
            this.width = void 0;
            this.maxFontSize = void 0;
            this.classes = void 0;
            this.style = void 0;
            this.text = text;
            this.height = height || 0;
            this.depth = depth || 0;
            this.italic = italic || 0;
            this.skew = skew || 0;
            this.width = width || 0;
            this.classes = classes || [];
            this.style = style || {};
            this.maxFontSize = 0;
            var script = scriptFromCodepoint(this.text.charCodeAt(0));
            if (script) this.classes.push(script + "_fallback");
            if (/[îïíì]/.test(this.text)) this.text = iCombinations[this.text];
          }
          return _createClass(SymbolNode, [{
            key: "hasClass",
            value: function hasClass(className) {
              return this.classes.includes(className);
            }
            /**
            * Creates a text node or span from a symbol node. Note that a span is only
            * created if it is needed.
            */
          }, {
            key: "toNode",
            value: function toNode() {
              var node = document.createTextNode(this.text);
              var span = null;
              if (this.italic > 0) {
                span = document.createElement("span");
                span.style.marginRight = makeEm(this.italic);
              }
              if (this.classes.length > 0) {
                span = span || document.createElement("span");
                span.className = createClass(this.classes);
              }
              if (Object.keys(this.style).length > 0) {
                span = span || document.createElement("span");
                Object.assign(span.style, this.style);
              }
              if (span) {
                span.appendChild(node);
                return span;
              } else return node;
            }
            /**
            * Creates markup for a symbol node.
            */
          }, {
            key: "toMarkup",
            value: function toMarkup() {
              var needsSpan = false;
              var markup = "<span";
              if (this.classes.length) {
                needsSpan = true;
                markup += " class=\"";
                markup += escape(createClass(this.classes));
                markup += "\"";
              }
              var styles = "";
              if (this.italic > 0) styles += "margin-right:" + makeEm(this.italic) + ";";
              styles += cssStyleToString(this.style);
              if (styles) {
                needsSpan = true;
                markup += " style=\"" + escape(styles) + "\"";
              }
              var escaped = escape(this.text);
              if (needsSpan) {
                markup += ">";
                markup += escaped;
                markup += "</span>";
                return markup;
              } else return escaped;
            }
          }]);
        }();
        /**
        * SVG nodes are used to render stretchy wide elements.
        */
        SvgNode = /*#__PURE__*/function () {
          function SvgNode(children, attributes) {
            _classCallCheck(this, SvgNode);
            this.children = void 0;
            this.attributes = void 0;
            this.children = children || [];
            this.attributes = attributes || {};
          }
          return _createClass(SvgNode, [{
            key: "toNode",
            value: function toNode() {
              var node = document.createElementNS("http://www.w3.org/2000/svg", "svg");
              for (var _i1 = 0, _Object$keys6 = Object.keys(this.attributes); _i1 < _Object$keys6.length; _i1++) {
                var attr = _Object$keys6[_i1];
                node.setAttribute(attr, this.attributes[attr]);
              }
              for (var i = 0; i < this.children.length; i++) node.appendChild(this.children[i].toNode());
              return node;
            }
          }, {
            key: "toMarkup",
            value: function toMarkup() {
              var markup = "<svg xmlns=\"http://www.w3.org/2000/svg\"";
              for (var _i10 = 0, _Object$keys7 = Object.keys(this.attributes); _i10 < _Object$keys7.length; _i10++) {
                var attr = _Object$keys7[_i10];
                markup += " " + attr + "=\"" + escape(this.attributes[attr]) + "\"";
              }
              markup += ">";
              for (var i = 0; i < this.children.length; i++) markup += this.children[i].toMarkup();
              markup += "</svg>";
              return markup;
            }
          }]);
        }();
        PathNode = /*#__PURE__*/function () {
          function PathNode(pathName, alternate) {
            _classCallCheck(this, PathNode);
            this.pathName = void 0;
            this.alternate = void 0;
            this.pathName = pathName;
            this.alternate = alternate;
          }
          return _createClass(PathNode, [{
            key: "toNode",
            value: function toNode() {
              var node = document.createElementNS("http://www.w3.org/2000/svg", "path");
              if (this.alternate) node.setAttribute("d", this.alternate);else node.setAttribute("d", path[this.pathName]);
              return node;
            }
          }, {
            key: "toMarkup",
            value: function toMarkup() {
              if (this.alternate) return "<path d=\"" + escape(this.alternate) + "\"/>";else return "<path d=\"" + escape(path[this.pathName]) + "\"/>";
            }
          }]);
        }();
        LineNode = /*#__PURE__*/function () {
          function LineNode(attributes) {
            _classCallCheck(this, LineNode);
            this.attributes = void 0;
            this.attributes = attributes || {};
          }
          return _createClass(LineNode, [{
            key: "toNode",
            value: function toNode() {
              var node = document.createElementNS("http://www.w3.org/2000/svg", "line");
              for (var _i11 = 0, _Object$keys8 = Object.keys(this.attributes); _i11 < _Object$keys8.length; _i11++) {
                var attr = _Object$keys8[_i11];
                node.setAttribute(attr, this.attributes[attr]);
              }
              return node;
            }
          }, {
            key: "toMarkup",
            value: function toMarkup() {
              var markup = "<line";
              for (var _i12 = 0, _Object$keys9 = Object.keys(this.attributes); _i12 < _Object$keys9.length; _i12++) {
                var attr = _Object$keys9[_i12];
                markup += " " + attr + "=\"" + escape(this.attributes[attr]) + "\"";
              }
              markup += "/>";
              return markup;
            }
          }]);
        }();
        hasHtmlDomChildren = function hasHtmlDomChildren(node) {
          return node instanceof Span || node instanceof Anchor || node instanceof DocumentFragment;
        };
        fontMetricsData = {
          "AMS-Regular": {
            "32": [0, 0, 0, 0, .25],
            "65": [0, .68889, 0, 0, .72222],
            "66": [0, .68889, 0, 0, .66667],
            "67": [0, .68889, 0, 0, .72222],
            "68": [0, .68889, 0, 0, .72222],
            "69": [0, .68889, 0, 0, .66667],
            "70": [0, .68889, 0, 0, .61111],
            "71": [0, .68889, 0, 0, .77778],
            "72": [0, .68889, 0, 0, .77778],
            "73": [0, .68889, 0, 0, .38889],
            "74": [.16667, .68889, 0, 0, .5],
            "75": [0, .68889, 0, 0, .77778],
            "76": [0, .68889, 0, 0, .66667],
            "77": [0, .68889, 0, 0, .94445],
            "78": [0, .68889, 0, 0, .72222],
            "79": [.16667, .68889, 0, 0, .77778],
            "80": [0, .68889, 0, 0, .61111],
            "81": [.16667, .68889, 0, 0, .77778],
            "82": [0, .68889, 0, 0, .72222],
            "83": [0, .68889, 0, 0, .55556],
            "84": [0, .68889, 0, 0, .66667],
            "85": [0, .68889, 0, 0, .72222],
            "86": [0, .68889, 0, 0, .72222],
            "87": [0, .68889, 0, 0, 1],
            "88": [0, .68889, 0, 0, .72222],
            "89": [0, .68889, 0, 0, .72222],
            "90": [0, .68889, 0, 0, .66667],
            "107": [0, .68889, 0, 0, .55556],
            "160": [0, 0, 0, 0, .25],
            "165": [0, .675, .025, 0, .75],
            "174": [.15559, .69224, 0, 0, .94666],
            "240": [0, .68889, 0, 0, .55556],
            "295": [0, .68889, 0, 0, .54028],
            "710": [0, .825, 0, 0, 2.33334],
            "732": [0, .9, 0, 0, 2.33334],
            "770": [0, .825, 0, 0, 2.33334],
            "771": [0, .9, 0, 0, 2.33334],
            "989": [.08167, .58167, 0, 0, .77778],
            "1008": [0, .43056, .04028, 0, .66667],
            "8245": [0, .54986, 0, 0, .275],
            "8463": [0, .68889, 0, 0, .54028],
            "8487": [0, .68889, 0, 0, .72222],
            "8498": [0, .68889, 0, 0, .55556],
            "8502": [0, .68889, 0, 0, .66667],
            "8503": [0, .68889, 0, 0, .44445],
            "8504": [0, .68889, 0, 0, .66667],
            "8513": [0, .68889, 0, 0, .63889],
            "8592": [-.03598, .46402, 0, 0, .5],
            "8594": [-.03598, .46402, 0, 0, .5],
            "8602": [-.13313, .36687, 0, 0, 1],
            "8603": [-.13313, .36687, 0, 0, 1],
            "8606": [.01354, .52239, 0, 0, 1],
            "8608": [.01354, .52239, 0, 0, 1],
            "8610": [.01354, .52239, 0, 0, 1.11111],
            "8611": [.01354, .52239, 0, 0, 1.11111],
            "8619": [0, .54986, 0, 0, 1],
            "8620": [0, .54986, 0, 0, 1],
            "8621": [-.13313, .37788, 0, 0, 1.38889],
            "8622": [-.13313, .36687, 0, 0, 1],
            "8624": [0, .69224, 0, 0, .5],
            "8625": [0, .69224, 0, 0, .5],
            "8630": [0, .43056, 0, 0, 1],
            "8631": [0, .43056, 0, 0, 1],
            "8634": [.08198, .58198, 0, 0, .77778],
            "8635": [.08198, .58198, 0, 0, .77778],
            "8638": [.19444, .69224, 0, 0, .41667],
            "8639": [.19444, .69224, 0, 0, .41667],
            "8642": [.19444, .69224, 0, 0, .41667],
            "8643": [.19444, .69224, 0, 0, .41667],
            "8644": [.1808, .675, 0, 0, 1],
            "8646": [.1808, .675, 0, 0, 1],
            "8647": [.1808, .675, 0, 0, 1],
            "8648": [.19444, .69224, 0, 0, .83334],
            "8649": [.1808, .675, 0, 0, 1],
            "8650": [.19444, .69224, 0, 0, .83334],
            "8651": [.01354, .52239, 0, 0, 1],
            "8652": [.01354, .52239, 0, 0, 1],
            "8653": [-.13313, .36687, 0, 0, 1],
            "8654": [-.13313, .36687, 0, 0, 1],
            "8655": [-.13313, .36687, 0, 0, 1],
            "8666": [.13667, .63667, 0, 0, 1],
            "8667": [.13667, .63667, 0, 0, 1],
            "8669": [-.13313, .37788, 0, 0, 1],
            "8672": [-.064, .437, 0, 0, 1.334],
            "8674": [-.064, .437, 0, 0, 1.334],
            "8705": [0, .825, 0, 0, .5],
            "8708": [0, .68889, 0, 0, .55556],
            "8709": [.08167, .58167, 0, 0, .77778],
            "8717": [0, .43056, 0, 0, .42917],
            "8722": [-.03598, .46402, 0, 0, .5],
            "8724": [.08198, .69224, 0, 0, .77778],
            "8726": [.08167, .58167, 0, 0, .77778],
            "8733": [0, .69224, 0, 0, .77778],
            "8736": [0, .69224, 0, 0, .72222],
            "8737": [0, .69224, 0, 0, .72222],
            "8738": [.03517, .52239, 0, 0, .72222],
            "8739": [.08167, .58167, 0, 0, .22222],
            "8740": [.25142, .74111, 0, 0, .27778],
            "8741": [.08167, .58167, 0, 0, .38889],
            "8742": [.25142, .74111, 0, 0, .5],
            "8756": [0, .69224, 0, 0, .66667],
            "8757": [0, .69224, 0, 0, .66667],
            "8764": [-.13313, .36687, 0, 0, .77778],
            "8765": [-.13313, .37788, 0, 0, .77778],
            "8769": [-.13313, .36687, 0, 0, .77778],
            "8770": [-.03625, .46375, 0, 0, .77778],
            "8774": [.30274, .79383, 0, 0, .77778],
            "8776": [-.01688, .48312, 0, 0, .77778],
            "8778": [.08167, .58167, 0, 0, .77778],
            "8782": [.06062, .54986, 0, 0, .77778],
            "8783": [.06062, .54986, 0, 0, .77778],
            "8785": [.08198, .58198, 0, 0, .77778],
            "8786": [.08198, .58198, 0, 0, .77778],
            "8787": [.08198, .58198, 0, 0, .77778],
            "8790": [0, .69224, 0, 0, .77778],
            "8791": [.22958, .72958, 0, 0, .77778],
            "8796": [.08198, .91667, 0, 0, .77778],
            "8806": [.25583, .75583, 0, 0, .77778],
            "8807": [.25583, .75583, 0, 0, .77778],
            "8808": [.25142, .75726, 0, 0, .77778],
            "8809": [.25142, .75726, 0, 0, .77778],
            "8812": [.25583, .75583, 0, 0, .5],
            "8814": [.20576, .70576, 0, 0, .77778],
            "8815": [.20576, .70576, 0, 0, .77778],
            "8816": [.30274, .79383, 0, 0, .77778],
            "8817": [.30274, .79383, 0, 0, .77778],
            "8818": [.22958, .72958, 0, 0, .77778],
            "8819": [.22958, .72958, 0, 0, .77778],
            "8822": [.1808, .675, 0, 0, .77778],
            "8823": [.1808, .675, 0, 0, .77778],
            "8828": [.13667, .63667, 0, 0, .77778],
            "8829": [.13667, .63667, 0, 0, .77778],
            "8830": [.22958, .72958, 0, 0, .77778],
            "8831": [.22958, .72958, 0, 0, .77778],
            "8832": [.20576, .70576, 0, 0, .77778],
            "8833": [.20576, .70576, 0, 0, .77778],
            "8840": [.30274, .79383, 0, 0, .77778],
            "8841": [.30274, .79383, 0, 0, .77778],
            "8842": [.13597, .63597, 0, 0, .77778],
            "8843": [.13597, .63597, 0, 0, .77778],
            "8847": [.03517, .54986, 0, 0, .77778],
            "8848": [.03517, .54986, 0, 0, .77778],
            "8858": [.08198, .58198, 0, 0, .77778],
            "8859": [.08198, .58198, 0, 0, .77778],
            "8861": [.08198, .58198, 0, 0, .77778],
            "8862": [0, .675, 0, 0, .77778],
            "8863": [0, .675, 0, 0, .77778],
            "8864": [0, .675, 0, 0, .77778],
            "8865": [0, .675, 0, 0, .77778],
            "8872": [0, .69224, 0, 0, .61111],
            "8873": [0, .69224, 0, 0, .72222],
            "8874": [0, .69224, 0, 0, .88889],
            "8876": [0, .68889, 0, 0, .61111],
            "8877": [0, .68889, 0, 0, .61111],
            "8878": [0, .68889, 0, 0, .72222],
            "8879": [0, .68889, 0, 0, .72222],
            "8882": [.03517, .54986, 0, 0, .77778],
            "8883": [.03517, .54986, 0, 0, .77778],
            "8884": [.13667, .63667, 0, 0, .77778],
            "8885": [.13667, .63667, 0, 0, .77778],
            "8888": [0, .54986, 0, 0, 1.11111],
            "8890": [.19444, .43056, 0, 0, .55556],
            "8891": [.19444, .69224, 0, 0, .61111],
            "8892": [.19444, .69224, 0, 0, .61111],
            "8901": [0, .54986, 0, 0, .27778],
            "8903": [.08167, .58167, 0, 0, .77778],
            "8905": [.08167, .58167, 0, 0, .77778],
            "8906": [.08167, .58167, 0, 0, .77778],
            "8907": [0, .69224, 0, 0, .77778],
            "8908": [0, .69224, 0, 0, .77778],
            "8909": [-.03598, .46402, 0, 0, .77778],
            "8910": [0, .54986, 0, 0, .76042],
            "8911": [0, .54986, 0, 0, .76042],
            "8912": [.03517, .54986, 0, 0, .77778],
            "8913": [.03517, .54986, 0, 0, .77778],
            "8914": [0, .54986, 0, 0, .66667],
            "8915": [0, .54986, 0, 0, .66667],
            "8916": [0, .69224, 0, 0, .66667],
            "8918": [.0391, .5391, 0, 0, .77778],
            "8919": [.0391, .5391, 0, 0, .77778],
            "8920": [.03517, .54986, 0, 0, 1.33334],
            "8921": [.03517, .54986, 0, 0, 1.33334],
            "8922": [.38569, .88569, 0, 0, .77778],
            "8923": [.38569, .88569, 0, 0, .77778],
            "8926": [.13667, .63667, 0, 0, .77778],
            "8927": [.13667, .63667, 0, 0, .77778],
            "8928": [.30274, .79383, 0, 0, .77778],
            "8929": [.30274, .79383, 0, 0, .77778],
            "8934": [.23222, .74111, 0, 0, .77778],
            "8935": [.23222, .74111, 0, 0, .77778],
            "8936": [.23222, .74111, 0, 0, .77778],
            "8937": [.23222, .74111, 0, 0, .77778],
            "8938": [.20576, .70576, 0, 0, .77778],
            "8939": [.20576, .70576, 0, 0, .77778],
            "8940": [.30274, .79383, 0, 0, .77778],
            "8941": [.30274, .79383, 0, 0, .77778],
            "8994": [.19444, .69224, 0, 0, .77778],
            "8995": [.19444, .69224, 0, 0, .77778],
            "9416": [.15559, .69224, 0, 0, .90222],
            "9484": [0, .69224, 0, 0, .5],
            "9488": [0, .69224, 0, 0, .5],
            "9492": [0, .37788, 0, 0, .5],
            "9496": [0, .37788, 0, 0, .5],
            "9585": [.19444, .68889, 0, 0, .88889],
            "9586": [.19444, .74111, 0, 0, .88889],
            "9632": [0, .675, 0, 0, .77778],
            "9633": [0, .675, 0, 0, .77778],
            "9650": [0, .54986, 0, 0, .72222],
            "9651": [0, .54986, 0, 0, .72222],
            "9654": [.03517, .54986, 0, 0, .77778],
            "9660": [0, .54986, 0, 0, .72222],
            "9661": [0, .54986, 0, 0, .72222],
            "9664": [.03517, .54986, 0, 0, .77778],
            "9674": [.11111, .69224, 0, 0, .66667],
            "9733": [.19444, .69224, 0, 0, .94445],
            "10003": [0, .69224, 0, 0, .83334],
            "10016": [0, .69224, 0, 0, .83334],
            "10731": [.11111, .69224, 0, 0, .66667],
            "10846": [.19444, .75583, 0, 0, .61111],
            "10877": [.13667, .63667, 0, 0, .77778],
            "10878": [.13667, .63667, 0, 0, .77778],
            "10885": [.25583, .75583, 0, 0, .77778],
            "10886": [.25583, .75583, 0, 0, .77778],
            "10887": [.13597, .63597, 0, 0, .77778],
            "10888": [.13597, .63597, 0, 0, .77778],
            "10889": [.26167, .75726, 0, 0, .77778],
            "10890": [.26167, .75726, 0, 0, .77778],
            "10891": [.48256, .98256, 0, 0, .77778],
            "10892": [.48256, .98256, 0, 0, .77778],
            "10901": [.13667, .63667, 0, 0, .77778],
            "10902": [.13667, .63667, 0, 0, .77778],
            "10933": [.25142, .75726, 0, 0, .77778],
            "10934": [.25142, .75726, 0, 0, .77778],
            "10935": [.26167, .75726, 0, 0, .77778],
            "10936": [.26167, .75726, 0, 0, .77778],
            "10937": [.26167, .75726, 0, 0, .77778],
            "10938": [.26167, .75726, 0, 0, .77778],
            "10949": [.25583, .75583, 0, 0, .77778],
            "10950": [.25583, .75583, 0, 0, .77778],
            "10955": [.28481, .79383, 0, 0, .77778],
            "10956": [.28481, .79383, 0, 0, .77778],
            "57350": [.08167, .58167, 0, 0, .22222],
            "57351": [.08167, .58167, 0, 0, .38889],
            "57352": [.08167, .58167, 0, 0, .77778],
            "57353": [0, .43056, .04028, 0, .66667],
            "57356": [.25142, .75726, 0, 0, .77778],
            "57357": [.25142, .75726, 0, 0, .77778],
            "57358": [.41951, .91951, 0, 0, .77778],
            "57359": [.30274, .79383, 0, 0, .77778],
            "57360": [.30274, .79383, 0, 0, .77778],
            "57361": [.41951, .91951, 0, 0, .77778],
            "57366": [.25142, .75726, 0, 0, .77778],
            "57367": [.25142, .75726, 0, 0, .77778],
            "57368": [.25142, .75726, 0, 0, .77778],
            "57369": [.25142, .75726, 0, 0, .77778],
            "57370": [.13597, .63597, 0, 0, .77778],
            "57371": [.13597, .63597, 0, 0, .77778]
          },
          "Caligraphic-Regular": {
            "32": [0, 0, 0, 0, .25],
            "65": [0, .68333, 0, .19445, .79847],
            "66": [0, .68333, .03041, .13889, .65681],
            "67": [0, .68333, .05834, .13889, .52653],
            "68": [0, .68333, .02778, .08334, .77139],
            "69": [0, .68333, .08944, .11111, .52778],
            "70": [0, .68333, .09931, .11111, .71875],
            "71": [.09722, .68333, .0593, .11111, .59487],
            "72": [0, .68333, .00965, .11111, .84452],
            "73": [0, .68333, .07382, 0, .54452],
            "74": [.09722, .68333, .18472, .16667, .67778],
            "75": [0, .68333, .01445, .05556, .76195],
            "76": [0, .68333, 0, .13889, .68972],
            "77": [0, .68333, 0, .13889, 1.2009],
            "78": [0, .68333, .14736, .08334, .82049],
            "79": [0, .68333, .02778, .11111, .79611],
            "80": [0, .68333, .08222, .08334, .69556],
            "81": [.09722, .68333, 0, .11111, .81667],
            "82": [0, .68333, 0, .08334, .8475],
            "83": [0, .68333, .075, .13889, .60556],
            "84": [0, .68333, .25417, 0, .54464],
            "85": [0, .68333, .09931, .08334, .62583],
            "86": [0, .68333, .08222, 0, .61278],
            "87": [0, .68333, .08222, .08334, .98778],
            "88": [0, .68333, .14643, .13889, .7133],
            "89": [.09722, .68333, .08222, .08334, .66834],
            "90": [0, .68333, .07944, .13889, .72473],
            "160": [0, 0, 0, 0, .25]
          },
          "Fraktur-Regular": {
            "32": [0, 0, 0, 0, .25],
            "33": [0, .69141, 0, 0, .29574],
            "34": [0, .69141, 0, 0, .21471],
            "38": [0, .69141, 0, 0, .73786],
            "39": [0, .69141, 0, 0, .21201],
            "40": [.24982, .74947, 0, 0, .38865],
            "41": [.24982, .74947, 0, 0, .38865],
            "42": [0, .62119, 0, 0, .27764],
            "43": [.08319, .58283, 0, 0, .75623],
            "44": [0, .10803, 0, 0, .27764],
            "45": [.08319, .58283, 0, 0, .75623],
            "46": [0, .10803, 0, 0, .27764],
            "47": [.24982, .74947, 0, 0, .50181],
            "48": [0, .47534, 0, 0, .50181],
            "49": [0, .47534, 0, 0, .50181],
            "50": [0, .47534, 0, 0, .50181],
            "51": [.18906, .47534, 0, 0, .50181],
            "52": [.18906, .47534, 0, 0, .50181],
            "53": [.18906, .47534, 0, 0, .50181],
            "54": [0, .69141, 0, 0, .50181],
            "55": [.18906, .47534, 0, 0, .50181],
            "56": [0, .69141, 0, 0, .50181],
            "57": [.18906, .47534, 0, 0, .50181],
            "58": [0, .47534, 0, 0, .21606],
            "59": [.12604, .47534, 0, 0, .21606],
            "61": [-.13099, .36866, 0, 0, .75623],
            "63": [0, .69141, 0, 0, .36245],
            "65": [0, .69141, 0, 0, .7176],
            "66": [0, .69141, 0, 0, .88397],
            "67": [0, .69141, 0, 0, .61254],
            "68": [0, .69141, 0, 0, .83158],
            "69": [0, .69141, 0, 0, .66278],
            "70": [.12604, .69141, 0, 0, .61119],
            "71": [0, .69141, 0, 0, .78539],
            "72": [.06302, .69141, 0, 0, .7203],
            "73": [0, .69141, 0, 0, .55448],
            "74": [.12604, .69141, 0, 0, .55231],
            "75": [0, .69141, 0, 0, .66845],
            "76": [0, .69141, 0, 0, .66602],
            "77": [0, .69141, 0, 0, 1.04953],
            "78": [0, .69141, 0, 0, .83212],
            "79": [0, .69141, 0, 0, .82699],
            "80": [.18906, .69141, 0, 0, .82753],
            "81": [.03781, .69141, 0, 0, .82699],
            "82": [0, .69141, 0, 0, .82807],
            "83": [0, .69141, 0, 0, .82861],
            "84": [0, .69141, 0, 0, .66899],
            "85": [0, .69141, 0, 0, .64576],
            "86": [0, .69141, 0, 0, .83131],
            "87": [0, .69141, 0, 0, 1.04602],
            "88": [0, .69141, 0, 0, .71922],
            "89": [.18906, .69141, 0, 0, .83293],
            "90": [.12604, .69141, 0, 0, .60201],
            "91": [.24982, .74947, 0, 0, .27764],
            "93": [.24982, .74947, 0, 0, .27764],
            "94": [0, .69141, 0, 0, .49965],
            "97": [0, .47534, 0, 0, .50046],
            "98": [0, .69141, 0, 0, .51315],
            "99": [0, .47534, 0, 0, .38946],
            "100": [0, .62119, 0, 0, .49857],
            "101": [0, .47534, 0, 0, .40053],
            "102": [.18906, .69141, 0, 0, .32626],
            "103": [.18906, .47534, 0, 0, .5037],
            "104": [.18906, .69141, 0, 0, .52126],
            "105": [0, .69141, 0, 0, .27899],
            "106": [0, .69141, 0, 0, .28088],
            "107": [0, .69141, 0, 0, .38946],
            "108": [0, .69141, 0, 0, .27953],
            "109": [0, .47534, 0, 0, .76676],
            "110": [0, .47534, 0, 0, .52666],
            "111": [0, .47534, 0, 0, .48885],
            "112": [.18906, .52396, 0, 0, .50046],
            "113": [.18906, .47534, 0, 0, .48912],
            "114": [0, .47534, 0, 0, .38919],
            "115": [0, .47534, 0, 0, .44266],
            "116": [0, .62119, 0, 0, .33301],
            "117": [0, .47534, 0, 0, .5172],
            "118": [0, .52396, 0, 0, .5118],
            "119": [0, .52396, 0, 0, .77351],
            "120": [.18906, .47534, 0, 0, .38865],
            "121": [.18906, .47534, 0, 0, .49884],
            "122": [.18906, .47534, 0, 0, .39054],
            "160": [0, 0, 0, 0, .25],
            "8216": [0, .69141, 0, 0, .21471],
            "8217": [0, .69141, 0, 0, .21471],
            "58112": [0, .62119, 0, 0, .49749],
            "58113": [0, .62119, 0, 0, .4983],
            "58114": [.18906, .69141, 0, 0, .33328],
            "58115": [.18906, .69141, 0, 0, .32923],
            "58116": [.18906, .47534, 0, 0, .50343],
            "58117": [0, .69141, 0, 0, .33301],
            "58118": [0, .62119, 0, 0, .33409],
            "58119": [0, .47534, 0, 0, .50073]
          },
          "Main-Bold": {
            "32": [0, 0, 0, 0, .25],
            "33": [0, .69444, 0, 0, .35],
            "34": [0, .69444, 0, 0, .60278],
            "35": [.19444, .69444, 0, 0, .95833],
            "36": [.05556, .75, 0, 0, .575],
            "37": [.05556, .75, 0, 0, .95833],
            "38": [0, .69444, 0, 0, .89444],
            "39": [0, .69444, 0, 0, .31944],
            "40": [.25, .75, 0, 0, .44722],
            "41": [.25, .75, 0, 0, .44722],
            "42": [0, .75, 0, 0, .575],
            "43": [.13333, .63333, 0, 0, .89444],
            "44": [.19444, .15556, 0, 0, .31944],
            "45": [0, .44444, 0, 0, .38333],
            "46": [0, .15556, 0, 0, .31944],
            "47": [.25, .75, 0, 0, .575],
            "48": [0, .64444, 0, 0, .575],
            "49": [0, .64444, 0, 0, .575],
            "50": [0, .64444, 0, 0, .575],
            "51": [0, .64444, 0, 0, .575],
            "52": [0, .64444, 0, 0, .575],
            "53": [0, .64444, 0, 0, .575],
            "54": [0, .64444, 0, 0, .575],
            "55": [0, .64444, 0, 0, .575],
            "56": [0, .64444, 0, 0, .575],
            "57": [0, .64444, 0, 0, .575],
            "58": [0, .44444, 0, 0, .31944],
            "59": [.19444, .44444, 0, 0, .31944],
            "60": [.08556, .58556, 0, 0, .89444],
            "61": [-.10889, .39111, 0, 0, .89444],
            "62": [.08556, .58556, 0, 0, .89444],
            "63": [0, .69444, 0, 0, .54305],
            "64": [0, .69444, 0, 0, .89444],
            "65": [0, .68611, 0, 0, .86944],
            "66": [0, .68611, 0, 0, .81805],
            "67": [0, .68611, 0, 0, .83055],
            "68": [0, .68611, 0, 0, .88194],
            "69": [0, .68611, 0, 0, .75555],
            "70": [0, .68611, 0, 0, .72361],
            "71": [0, .68611, 0, 0, .90416],
            "72": [0, .68611, 0, 0, .9],
            "73": [0, .68611, 0, 0, .43611],
            "74": [0, .68611, 0, 0, .59444],
            "75": [0, .68611, 0, 0, .90138],
            "76": [0, .68611, 0, 0, .69166],
            "77": [0, .68611, 0, 0, 1.09166],
            "78": [0, .68611, 0, 0, .9],
            "79": [0, .68611, 0, 0, .86388],
            "80": [0, .68611, 0, 0, .78611],
            "81": [.19444, .68611, 0, 0, .86388],
            "82": [0, .68611, 0, 0, .8625],
            "83": [0, .68611, 0, 0, .63889],
            "84": [0, .68611, 0, 0, .8],
            "85": [0, .68611, 0, 0, .88472],
            "86": [0, .68611, .01597, 0, .86944],
            "87": [0, .68611, .01597, 0, 1.18888],
            "88": [0, .68611, 0, 0, .86944],
            "89": [0, .68611, .02875, 0, .86944],
            "90": [0, .68611, 0, 0, .70277],
            "91": [.25, .75, 0, 0, .31944],
            "92": [.25, .75, 0, 0, .575],
            "93": [.25, .75, 0, 0, .31944],
            "94": [0, .69444, 0, 0, .575],
            "95": [.31, .13444, .03194, 0, .575],
            "97": [0, .44444, 0, 0, .55902],
            "98": [0, .69444, 0, 0, .63889],
            "99": [0, .44444, 0, 0, .51111],
            "100": [0, .69444, 0, 0, .63889],
            "101": [0, .44444, 0, 0, .52708],
            "102": [0, .69444, .10903, 0, .35139],
            "103": [.19444, .44444, .01597, 0, .575],
            "104": [0, .69444, 0, 0, .63889],
            "105": [0, .69444, 0, 0, .31944],
            "106": [.19444, .69444, 0, 0, .35139],
            "107": [0, .69444, 0, 0, .60694],
            "108": [0, .69444, 0, 0, .31944],
            "109": [0, .44444, 0, 0, .95833],
            "110": [0, .44444, 0, 0, .63889],
            "111": [0, .44444, 0, 0, .575],
            "112": [.19444, .44444, 0, 0, .63889],
            "113": [.19444, .44444, 0, 0, .60694],
            "114": [0, .44444, 0, 0, .47361],
            "115": [0, .44444, 0, 0, .45361],
            "116": [0, .63492, 0, 0, .44722],
            "117": [0, .44444, 0, 0, .63889],
            "118": [0, .44444, .01597, 0, .60694],
            "119": [0, .44444, .01597, 0, .83055],
            "120": [0, .44444, 0, 0, .60694],
            "121": [.19444, .44444, .01597, 0, .60694],
            "122": [0, .44444, 0, 0, .51111],
            "123": [.25, .75, 0, 0, .575],
            "124": [.25, .75, 0, 0, .31944],
            "125": [.25, .75, 0, 0, .575],
            "126": [.35, .34444, 0, 0, .575],
            "160": [0, 0, 0, 0, .25],
            "163": [0, .69444, 0, 0, .86853],
            "168": [0, .69444, 0, 0, .575],
            "172": [0, .44444, 0, 0, .76666],
            "176": [0, .69444, 0, 0, .86944],
            "177": [.13333, .63333, 0, 0, .89444],
            "184": [.17014, 0, 0, 0, .51111],
            "198": [0, .68611, 0, 0, 1.04166],
            "215": [.13333, .63333, 0, 0, .89444],
            "216": [.04861, .73472, 0, 0, .89444],
            "223": [0, .69444, 0, 0, .59722],
            "230": [0, .44444, 0, 0, .83055],
            "247": [.13333, .63333, 0, 0, .89444],
            "248": [.09722, .54167, 0, 0, .575],
            "305": [0, .44444, 0, 0, .31944],
            "338": [0, .68611, 0, 0, 1.16944],
            "339": [0, .44444, 0, 0, .89444],
            "567": [.19444, .44444, 0, 0, .35139],
            "710": [0, .69444, 0, 0, .575],
            "711": [0, .63194, 0, 0, .575],
            "713": [0, .59611, 0, 0, .575],
            "714": [0, .69444, 0, 0, .575],
            "715": [0, .69444, 0, 0, .575],
            "728": [0, .69444, 0, 0, .575],
            "729": [0, .69444, 0, 0, .31944],
            "730": [0, .69444, 0, 0, .86944],
            "732": [0, .69444, 0, 0, .575],
            "733": [0, .69444, 0, 0, .575],
            "915": [0, .68611, 0, 0, .69166],
            "916": [0, .68611, 0, 0, .95833],
            "920": [0, .68611, 0, 0, .89444],
            "923": [0, .68611, 0, 0, .80555],
            "926": [0, .68611, 0, 0, .76666],
            "928": [0, .68611, 0, 0, .9],
            "931": [0, .68611, 0, 0, .83055],
            "933": [0, .68611, 0, 0, .89444],
            "934": [0, .68611, 0, 0, .83055],
            "936": [0, .68611, 0, 0, .89444],
            "937": [0, .68611, 0, 0, .83055],
            "8211": [0, .44444, .03194, 0, .575],
            "8212": [0, .44444, .03194, 0, 1.14999],
            "8216": [0, .69444, 0, 0, .31944],
            "8217": [0, .69444, 0, 0, .31944],
            "8220": [0, .69444, 0, 0, .60278],
            "8221": [0, .69444, 0, 0, .60278],
            "8224": [.19444, .69444, 0, 0, .51111],
            "8225": [.19444, .69444, 0, 0, .51111],
            "8242": [0, .55556, 0, 0, .34444],
            "8407": [0, .72444, .15486, 0, .575],
            "8463": [0, .69444, 0, 0, .66759],
            "8465": [0, .69444, 0, 0, .83055],
            "8467": [0, .69444, 0, 0, .47361],
            "8472": [.19444, .44444, 0, 0, .74027],
            "8476": [0, .69444, 0, 0, .83055],
            "8501": [0, .69444, 0, 0, .70277],
            "8592": [-.10889, .39111, 0, 0, 1.14999],
            "8593": [.19444, .69444, 0, 0, .575],
            "8594": [-.10889, .39111, 0, 0, 1.14999],
            "8595": [.19444, .69444, 0, 0, .575],
            "8596": [-.10889, .39111, 0, 0, 1.14999],
            "8597": [.25, .75, 0, 0, .575],
            "8598": [.19444, .69444, 0, 0, 1.14999],
            "8599": [.19444, .69444, 0, 0, 1.14999],
            "8600": [.19444, .69444, 0, 0, 1.14999],
            "8601": [.19444, .69444, 0, 0, 1.14999],
            "8636": [-.10889, .39111, 0, 0, 1.14999],
            "8637": [-.10889, .39111, 0, 0, 1.14999],
            "8640": [-.10889, .39111, 0, 0, 1.14999],
            "8641": [-.10889, .39111, 0, 0, 1.14999],
            "8656": [-.10889, .39111, 0, 0, 1.14999],
            "8657": [.19444, .69444, 0, 0, .70277],
            "8658": [-.10889, .39111, 0, 0, 1.14999],
            "8659": [.19444, .69444, 0, 0, .70277],
            "8660": [-.10889, .39111, 0, 0, 1.14999],
            "8661": [.25, .75, 0, 0, .70277],
            "8704": [0, .69444, 0, 0, .63889],
            "8706": [0, .69444, .06389, 0, .62847],
            "8707": [0, .69444, 0, 0, .63889],
            "8709": [.05556, .75, 0, 0, .575],
            "8711": [0, .68611, 0, 0, .95833],
            "8712": [.08556, .58556, 0, 0, .76666],
            "8715": [.08556, .58556, 0, 0, .76666],
            "8722": [.13333, .63333, 0, 0, .89444],
            "8723": [.13333, .63333, 0, 0, .89444],
            "8725": [.25, .75, 0, 0, .575],
            "8726": [.25, .75, 0, 0, .575],
            "8727": [-.02778, .47222, 0, 0, .575],
            "8728": [-.02639, .47361, 0, 0, .575],
            "8729": [-.02639, .47361, 0, 0, .575],
            "8730": [.18, .82, 0, 0, .95833],
            "8733": [0, .44444, 0, 0, .89444],
            "8734": [0, .44444, 0, 0, 1.14999],
            "8736": [0, .69224, 0, 0, .72222],
            "8739": [.25, .75, 0, 0, .31944],
            "8741": [.25, .75, 0, 0, .575],
            "8743": [0, .55556, 0, 0, .76666],
            "8744": [0, .55556, 0, 0, .76666],
            "8745": [0, .55556, 0, 0, .76666],
            "8746": [0, .55556, 0, 0, .76666],
            "8747": [.19444, .69444, .12778, 0, .56875],
            "8764": [-.10889, .39111, 0, 0, .89444],
            "8768": [.19444, .69444, 0, 0, .31944],
            "8771": [.00222, .50222, 0, 0, .89444],
            "8773": [.027, .638, 0, 0, .894],
            "8776": [.02444, .52444, 0, 0, .89444],
            "8781": [.00222, .50222, 0, 0, .89444],
            "8801": [.00222, .50222, 0, 0, .89444],
            "8804": [.19667, .69667, 0, 0, .89444],
            "8805": [.19667, .69667, 0, 0, .89444],
            "8810": [.08556, .58556, 0, 0, 1.14999],
            "8811": [.08556, .58556, 0, 0, 1.14999],
            "8826": [.08556, .58556, 0, 0, .89444],
            "8827": [.08556, .58556, 0, 0, .89444],
            "8834": [.08556, .58556, 0, 0, .89444],
            "8835": [.08556, .58556, 0, 0, .89444],
            "8838": [.19667, .69667, 0, 0, .89444],
            "8839": [.19667, .69667, 0, 0, .89444],
            "8846": [0, .55556, 0, 0, .76666],
            "8849": [.19667, .69667, 0, 0, .89444],
            "8850": [.19667, .69667, 0, 0, .89444],
            "8851": [0, .55556, 0, 0, .76666],
            "8852": [0, .55556, 0, 0, .76666],
            "8853": [.13333, .63333, 0, 0, .89444],
            "8854": [.13333, .63333, 0, 0, .89444],
            "8855": [.13333, .63333, 0, 0, .89444],
            "8856": [.13333, .63333, 0, 0, .89444],
            "8857": [.13333, .63333, 0, 0, .89444],
            "8866": [0, .69444, 0, 0, .70277],
            "8867": [0, .69444, 0, 0, .70277],
            "8868": [0, .69444, 0, 0, .89444],
            "8869": [0, .69444, 0, 0, .89444],
            "8900": [-.02639, .47361, 0, 0, .575],
            "8901": [-.02639, .47361, 0, 0, .31944],
            "8902": [-.02778, .47222, 0, 0, .575],
            "8968": [.25, .75, 0, 0, .51111],
            "8969": [.25, .75, 0, 0, .51111],
            "8970": [.25, .75, 0, 0, .51111],
            "8971": [.25, .75, 0, 0, .51111],
            "8994": [-.13889, .36111, 0, 0, 1.14999],
            "8995": [-.13889, .36111, 0, 0, 1.14999],
            "9651": [.19444, .69444, 0, 0, 1.02222],
            "9657": [-.02778, .47222, 0, 0, .575],
            "9661": [.19444, .69444, 0, 0, 1.02222],
            "9667": [-.02778, .47222, 0, 0, .575],
            "9711": [.19444, .69444, 0, 0, 1.14999],
            "9824": [.12963, .69444, 0, 0, .89444],
            "9825": [.12963, .69444, 0, 0, .89444],
            "9826": [.12963, .69444, 0, 0, .89444],
            "9827": [.12963, .69444, 0, 0, .89444],
            "9837": [0, .75, 0, 0, .44722],
            "9838": [.19444, .69444, 0, 0, .44722],
            "9839": [.19444, .69444, 0, 0, .44722],
            "10216": [.25, .75, 0, 0, .44722],
            "10217": [.25, .75, 0, 0, .44722],
            "10815": [0, .68611, 0, 0, .9],
            "10927": [.19667, .69667, 0, 0, .89444],
            "10928": [.19667, .69667, 0, 0, .89444],
            "57376": [.19444, .69444, 0, 0, 0]
          },
          "Main-BoldItalic": {
            "32": [0, 0, 0, 0, .25],
            "33": [0, .69444, .11417, 0, .38611],
            "34": [0, .69444, .07939, 0, .62055],
            "35": [.19444, .69444, .06833, 0, .94444],
            "37": [.05556, .75, .12861, 0, .94444],
            "38": [0, .69444, .08528, 0, .88555],
            "39": [0, .69444, .12945, 0, .35555],
            "40": [.25, .75, .15806, 0, .47333],
            "41": [.25, .75, .03306, 0, .47333],
            "42": [0, .75, .14333, 0, .59111],
            "43": [.10333, .60333, .03306, 0, .88555],
            "44": [.19444, .14722, 0, 0, .35555],
            "45": [0, .44444, .02611, 0, .41444],
            "46": [0, .14722, 0, 0, .35555],
            "47": [.25, .75, .15806, 0, .59111],
            "48": [0, .64444, .13167, 0, .59111],
            "49": [0, .64444, .13167, 0, .59111],
            "50": [0, .64444, .13167, 0, .59111],
            "51": [0, .64444, .13167, 0, .59111],
            "52": [.19444, .64444, .13167, 0, .59111],
            "53": [0, .64444, .13167, 0, .59111],
            "54": [0, .64444, .13167, 0, .59111],
            "55": [.19444, .64444, .13167, 0, .59111],
            "56": [0, .64444, .13167, 0, .59111],
            "57": [0, .64444, .13167, 0, .59111],
            "58": [0, .44444, .06695, 0, .35555],
            "59": [.19444, .44444, .06695, 0, .35555],
            "61": [-.10889, .39111, .06833, 0, .88555],
            "63": [0, .69444, .11472, 0, .59111],
            "64": [0, .69444, .09208, 0, .88555],
            "65": [0, .68611, 0, 0, .86555],
            "66": [0, .68611, .0992, 0, .81666],
            "67": [0, .68611, .14208, 0, .82666],
            "68": [0, .68611, .09062, 0, .87555],
            "69": [0, .68611, .11431, 0, .75666],
            "70": [0, .68611, .12903, 0, .72722],
            "71": [0, .68611, .07347, 0, .89527],
            "72": [0, .68611, .17208, 0, .8961],
            "73": [0, .68611, .15681, 0, .47166],
            "74": [0, .68611, .145, 0, .61055],
            "75": [0, .68611, .14208, 0, .89499],
            "76": [0, .68611, 0, 0, .69777],
            "77": [0, .68611, .17208, 0, 1.07277],
            "78": [0, .68611, .17208, 0, .8961],
            "79": [0, .68611, .09062, 0, .85499],
            "80": [0, .68611, .0992, 0, .78721],
            "81": [.19444, .68611, .09062, 0, .85499],
            "82": [0, .68611, .02559, 0, .85944],
            "83": [0, .68611, .11264, 0, .64999],
            "84": [0, .68611, .12903, 0, .7961],
            "85": [0, .68611, .17208, 0, .88083],
            "86": [0, .68611, .18625, 0, .86555],
            "87": [0, .68611, .18625, 0, 1.15999],
            "88": [0, .68611, .15681, 0, .86555],
            "89": [0, .68611, .19803, 0, .86555],
            "90": [0, .68611, .14208, 0, .70888],
            "91": [.25, .75, .1875, 0, .35611],
            "93": [.25, .75, .09972, 0, .35611],
            "94": [0, .69444, .06709, 0, .59111],
            "95": [.31, .13444, .09811, 0, .59111],
            "97": [0, .44444, .09426, 0, .59111],
            "98": [0, .69444, .07861, 0, .53222],
            "99": [0, .44444, .05222, 0, .53222],
            "100": [0, .69444, .10861, 0, .59111],
            "101": [0, .44444, .085, 0, .53222],
            "102": [.19444, .69444, .21778, 0, .4],
            "103": [.19444, .44444, .105, 0, .53222],
            "104": [0, .69444, .09426, 0, .59111],
            "105": [0, .69326, .11387, 0, .35555],
            "106": [.19444, .69326, .1672, 0, .35555],
            "107": [0, .69444, .11111, 0, .53222],
            "108": [0, .69444, .10861, 0, .29666],
            "109": [0, .44444, .09426, 0, .94444],
            "110": [0, .44444, .09426, 0, .64999],
            "111": [0, .44444, .07861, 0, .59111],
            "112": [.19444, .44444, .07861, 0, .59111],
            "113": [.19444, .44444, .105, 0, .53222],
            "114": [0, .44444, .11111, 0, .50167],
            "115": [0, .44444, .08167, 0, .48694],
            "116": [0, .63492, .09639, 0, .385],
            "117": [0, .44444, .09426, 0, .62055],
            "118": [0, .44444, .11111, 0, .53222],
            "119": [0, .44444, .11111, 0, .76777],
            "120": [0, .44444, .12583, 0, .56055],
            "121": [.19444, .44444, .105, 0, .56166],
            "122": [0, .44444, .13889, 0, .49055],
            "126": [.35, .34444, .11472, 0, .59111],
            "160": [0, 0, 0, 0, .25],
            "168": [0, .69444, .11473, 0, .59111],
            "176": [0, .69444, 0, 0, .94888],
            "184": [.17014, 0, 0, 0, .53222],
            "198": [0, .68611, .11431, 0, 1.02277],
            "216": [.04861, .73472, .09062, 0, .88555],
            "223": [.19444, .69444, .09736, 0, .665],
            "230": [0, .44444, .085, 0, .82666],
            "248": [.09722, .54167, .09458, 0, .59111],
            "305": [0, .44444, .09426, 0, .35555],
            "338": [0, .68611, .11431, 0, 1.14054],
            "339": [0, .44444, .085, 0, .82666],
            "567": [.19444, .44444, .04611, 0, .385],
            "710": [0, .69444, .06709, 0, .59111],
            "711": [0, .63194, .08271, 0, .59111],
            "713": [0, .59444, .10444, 0, .59111],
            "714": [0, .69444, .08528, 0, .59111],
            "715": [0, .69444, 0, 0, .59111],
            "728": [0, .69444, .10333, 0, .59111],
            "729": [0, .69444, .12945, 0, .35555],
            "730": [0, .69444, 0, 0, .94888],
            "732": [0, .69444, .11472, 0, .59111],
            "733": [0, .69444, .11472, 0, .59111],
            "915": [0, .68611, .12903, 0, .69777],
            "916": [0, .68611, 0, 0, .94444],
            "920": [0, .68611, .09062, 0, .88555],
            "923": [0, .68611, 0, 0, .80666],
            "926": [0, .68611, .15092, 0, .76777],
            "928": [0, .68611, .17208, 0, .8961],
            "931": [0, .68611, .11431, 0, .82666],
            "933": [0, .68611, .10778, 0, .88555],
            "934": [0, .68611, .05632, 0, .82666],
            "936": [0, .68611, .10778, 0, .88555],
            "937": [0, .68611, .0992, 0, .82666],
            "8211": [0, .44444, .09811, 0, .59111],
            "8212": [0, .44444, .09811, 0, 1.18221],
            "8216": [0, .69444, .12945, 0, .35555],
            "8217": [0, .69444, .12945, 0, .35555],
            "8220": [0, .69444, .16772, 0, .62055],
            "8221": [0, .69444, .07939, 0, .62055]
          },
          "Main-Italic": {
            "32": [0, 0, 0, 0, .25],
            "33": [0, .69444, .12417, 0, .30667],
            "34": [0, .69444, .06961, 0, .51444],
            "35": [.19444, .69444, .06616, 0, .81777],
            "37": [.05556, .75, .13639, 0, .81777],
            "38": [0, .69444, .09694, 0, .76666],
            "39": [0, .69444, .12417, 0, .30667],
            "40": [.25, .75, .16194, 0, .40889],
            "41": [.25, .75, .03694, 0, .40889],
            "42": [0, .75, .14917, 0, .51111],
            "43": [.05667, .56167, .03694, 0, .76666],
            "44": [.19444, .10556, 0, 0, .30667],
            "45": [0, .43056, .02826, 0, .35778],
            "46": [0, .10556, 0, 0, .30667],
            "47": [.25, .75, .16194, 0, .51111],
            "48": [0, .64444, .13556, 0, .51111],
            "49": [0, .64444, .13556, 0, .51111],
            "50": [0, .64444, .13556, 0, .51111],
            "51": [0, .64444, .13556, 0, .51111],
            "52": [.19444, .64444, .13556, 0, .51111],
            "53": [0, .64444, .13556, 0, .51111],
            "54": [0, .64444, .13556, 0, .51111],
            "55": [.19444, .64444, .13556, 0, .51111],
            "56": [0, .64444, .13556, 0, .51111],
            "57": [0, .64444, .13556, 0, .51111],
            "58": [0, .43056, .0582, 0, .30667],
            "59": [.19444, .43056, .0582, 0, .30667],
            "61": [-.13313, .36687, .06616, 0, .76666],
            "63": [0, .69444, .1225, 0, .51111],
            "64": [0, .69444, .09597, 0, .76666],
            "65": [0, .68333, 0, 0, .74333],
            "66": [0, .68333, .10257, 0, .70389],
            "67": [0, .68333, .14528, 0, .71555],
            "68": [0, .68333, .09403, 0, .755],
            "69": [0, .68333, .12028, 0, .67833],
            "70": [0, .68333, .13305, 0, .65277],
            "71": [0, .68333, .08722, 0, .77361],
            "72": [0, .68333, .16389, 0, .74333],
            "73": [0, .68333, .15806, 0, .38555],
            "74": [0, .68333, .14028, 0, .525],
            "75": [0, .68333, .14528, 0, .76888],
            "76": [0, .68333, 0, 0, .62722],
            "77": [0, .68333, .16389, 0, .89666],
            "78": [0, .68333, .16389, 0, .74333],
            "79": [0, .68333, .09403, 0, .76666],
            "80": [0, .68333, .10257, 0, .67833],
            "81": [.19444, .68333, .09403, 0, .76666],
            "82": [0, .68333, .03868, 0, .72944],
            "83": [0, .68333, .11972, 0, .56222],
            "84": [0, .68333, .13305, 0, .71555],
            "85": [0, .68333, .16389, 0, .74333],
            "86": [0, .68333, .18361, 0, .74333],
            "87": [0, .68333, .18361, 0, .99888],
            "88": [0, .68333, .15806, 0, .74333],
            "89": [0, .68333, .19383, 0, .74333],
            "90": [0, .68333, .14528, 0, .61333],
            "91": [.25, .75, .1875, 0, .30667],
            "93": [.25, .75, .10528, 0, .30667],
            "94": [0, .69444, .06646, 0, .51111],
            "95": [.31, .12056, .09208, 0, .51111],
            "97": [0, .43056, .07671, 0, .51111],
            "98": [0, .69444, .06312, 0, .46],
            "99": [0, .43056, .05653, 0, .46],
            "100": [0, .69444, .10333, 0, .51111],
            "101": [0, .43056, .07514, 0, .46],
            "102": [.19444, .69444, .21194, 0, .30667],
            "103": [.19444, .43056, .08847, 0, .46],
            "104": [0, .69444, .07671, 0, .51111],
            "105": [0, .65536, .1019, 0, .30667],
            "106": [.19444, .65536, .14467, 0, .30667],
            "107": [0, .69444, .10764, 0, .46],
            "108": [0, .69444, .10333, 0, .25555],
            "109": [0, .43056, .07671, 0, .81777],
            "110": [0, .43056, .07671, 0, .56222],
            "111": [0, .43056, .06312, 0, .51111],
            "112": [.19444, .43056, .06312, 0, .51111],
            "113": [.19444, .43056, .08847, 0, .46],
            "114": [0, .43056, .10764, 0, .42166],
            "115": [0, .43056, .08208, 0, .40889],
            "116": [0, .61508, .09486, 0, .33222],
            "117": [0, .43056, .07671, 0, .53666],
            "118": [0, .43056, .10764, 0, .46],
            "119": [0, .43056, .10764, 0, .66444],
            "120": [0, .43056, .12042, 0, .46389],
            "121": [.19444, .43056, .08847, 0, .48555],
            "122": [0, .43056, .12292, 0, .40889],
            "126": [.35, .31786, .11585, 0, .51111],
            "160": [0, 0, 0, 0, .25],
            "168": [0, .66786, .10474, 0, .51111],
            "176": [0, .69444, 0, 0, .83129],
            "184": [.17014, 0, 0, 0, .46],
            "198": [0, .68333, .12028, 0, .88277],
            "216": [.04861, .73194, .09403, 0, .76666],
            "223": [.19444, .69444, .10514, 0, .53666],
            "230": [0, .43056, .07514, 0, .71555],
            "248": [.09722, .52778, .09194, 0, .51111],
            "338": [0, .68333, .12028, 0, .98499],
            "339": [0, .43056, .07514, 0, .71555],
            "710": [0, .69444, .06646, 0, .51111],
            "711": [0, .62847, .08295, 0, .51111],
            "713": [0, .56167, .10333, 0, .51111],
            "714": [0, .69444, .09694, 0, .51111],
            "715": [0, .69444, 0, 0, .51111],
            "728": [0, .69444, .10806, 0, .51111],
            "729": [0, .66786, .11752, 0, .30667],
            "730": [0, .69444, 0, 0, .83129],
            "732": [0, .66786, .11585, 0, .51111],
            "733": [0, .69444, .1225, 0, .51111],
            "915": [0, .68333, .13305, 0, .62722],
            "916": [0, .68333, 0, 0, .81777],
            "920": [0, .68333, .09403, 0, .76666],
            "923": [0, .68333, 0, 0, .69222],
            "926": [0, .68333, .15294, 0, .66444],
            "928": [0, .68333, .16389, 0, .74333],
            "931": [0, .68333, .12028, 0, .71555],
            "933": [0, .68333, .11111, 0, .76666],
            "934": [0, .68333, .05986, 0, .71555],
            "936": [0, .68333, .11111, 0, .76666],
            "937": [0, .68333, .10257, 0, .71555],
            "8211": [0, .43056, .09208, 0, .51111],
            "8212": [0, .43056, .09208, 0, 1.02222],
            "8216": [0, .69444, .12417, 0, .30667],
            "8217": [0, .69444, .12417, 0, .30667],
            "8220": [0, .69444, .1685, 0, .51444],
            "8221": [0, .69444, .06961, 0, .51444],
            "8463": [0, .68889, 0, 0, .54028]
          },
          "Main-Regular": {
            "32": [0, 0, 0, 0, .25],
            "33": [0, .69444, 0, 0, .27778],
            "34": [0, .69444, 0, 0, .5],
            "35": [.19444, .69444, 0, 0, .83334],
            "36": [.05556, .75, 0, 0, .5],
            "37": [.05556, .75, 0, 0, .83334],
            "38": [0, .69444, 0, 0, .77778],
            "39": [0, .69444, 0, 0, .27778],
            "40": [.25, .75, 0, 0, .38889],
            "41": [.25, .75, 0, 0, .38889],
            "42": [0, .75, 0, 0, .5],
            "43": [.08333, .58333, 0, 0, .77778],
            "44": [.19444, .10556, 0, 0, .27778],
            "45": [0, .43056, 0, 0, .33333],
            "46": [0, .10556, 0, 0, .27778],
            "47": [.25, .75, 0, 0, .5],
            "48": [0, .64444, 0, 0, .5],
            "49": [0, .64444, 0, 0, .5],
            "50": [0, .64444, 0, 0, .5],
            "51": [0, .64444, 0, 0, .5],
            "52": [0, .64444, 0, 0, .5],
            "53": [0, .64444, 0, 0, .5],
            "54": [0, .64444, 0, 0, .5],
            "55": [0, .64444, 0, 0, .5],
            "56": [0, .64444, 0, 0, .5],
            "57": [0, .64444, 0, 0, .5],
            "58": [0, .43056, 0, 0, .27778],
            "59": [.19444, .43056, 0, 0, .27778],
            "60": [.0391, .5391, 0, 0, .77778],
            "61": [-.13313, .36687, 0, 0, .77778],
            "62": [.0391, .5391, 0, 0, .77778],
            "63": [0, .69444, 0, 0, .47222],
            "64": [0, .69444, 0, 0, .77778],
            "65": [0, .68333, 0, 0, .75],
            "66": [0, .68333, 0, 0, .70834],
            "67": [0, .68333, 0, 0, .72222],
            "68": [0, .68333, 0, 0, .76389],
            "69": [0, .68333, 0, 0, .68056],
            "70": [0, .68333, 0, 0, .65278],
            "71": [0, .68333, 0, 0, .78472],
            "72": [0, .68333, 0, 0, .75],
            "73": [0, .68333, 0, 0, .36111],
            "74": [0, .68333, 0, 0, .51389],
            "75": [0, .68333, 0, 0, .77778],
            "76": [0, .68333, 0, 0, .625],
            "77": [0, .68333, 0, 0, .91667],
            "78": [0, .68333, 0, 0, .75],
            "79": [0, .68333, 0, 0, .77778],
            "80": [0, .68333, 0, 0, .68056],
            "81": [.19444, .68333, 0, 0, .77778],
            "82": [0, .68333, 0, 0, .73611],
            "83": [0, .68333, 0, 0, .55556],
            "84": [0, .68333, 0, 0, .72222],
            "85": [0, .68333, 0, 0, .75],
            "86": [0, .68333, .01389, 0, .75],
            "87": [0, .68333, .01389, 0, 1.02778],
            "88": [0, .68333, 0, 0, .75],
            "89": [0, .68333, .025, 0, .75],
            "90": [0, .68333, 0, 0, .61111],
            "91": [.25, .75, 0, 0, .27778],
            "92": [.25, .75, 0, 0, .5],
            "93": [.25, .75, 0, 0, .27778],
            "94": [0, .69444, 0, 0, .5],
            "95": [.31, .12056, .02778, 0, .5],
            "97": [0, .43056, 0, 0, .5],
            "98": [0, .69444, 0, 0, .55556],
            "99": [0, .43056, 0, 0, .44445],
            "100": [0, .69444, 0, 0, .55556],
            "101": [0, .43056, 0, 0, .44445],
            "102": [0, .69444, .07778, 0, .30556],
            "103": [.19444, .43056, .01389, 0, .5],
            "104": [0, .69444, 0, 0, .55556],
            "105": [0, .66786, 0, 0, .27778],
            "106": [.19444, .66786, 0, 0, .30556],
            "107": [0, .69444, 0, 0, .52778],
            "108": [0, .69444, 0, 0, .27778],
            "109": [0, .43056, 0, 0, .83334],
            "110": [0, .43056, 0, 0, .55556],
            "111": [0, .43056, 0, 0, .5],
            "112": [.19444, .43056, 0, 0, .55556],
            "113": [.19444, .43056, 0, 0, .52778],
            "114": [0, .43056, 0, 0, .39167],
            "115": [0, .43056, 0, 0, .39445],
            "116": [0, .61508, 0, 0, .38889],
            "117": [0, .43056, 0, 0, .55556],
            "118": [0, .43056, .01389, 0, .52778],
            "119": [0, .43056, .01389, 0, .72222],
            "120": [0, .43056, 0, 0, .52778],
            "121": [.19444, .43056, .01389, 0, .52778],
            "122": [0, .43056, 0, 0, .44445],
            "123": [.25, .75, 0, 0, .5],
            "124": [.25, .75, 0, 0, .27778],
            "125": [.25, .75, 0, 0, .5],
            "126": [.35, .31786, 0, 0, .5],
            "160": [0, 0, 0, 0, .25],
            "163": [0, .69444, 0, 0, .76909],
            "167": [.19444, .69444, 0, 0, .44445],
            "168": [0, .66786, 0, 0, .5],
            "172": [0, .43056, 0, 0, .66667],
            "176": [0, .69444, 0, 0, .75],
            "177": [.08333, .58333, 0, 0, .77778],
            "182": [.19444, .69444, 0, 0, .61111],
            "184": [.17014, 0, 0, 0, .44445],
            "198": [0, .68333, 0, 0, .90278],
            "215": [.08333, .58333, 0, 0, .77778],
            "216": [.04861, .73194, 0, 0, .77778],
            "223": [0, .69444, 0, 0, .5],
            "230": [0, .43056, 0, 0, .72222],
            "247": [.08333, .58333, 0, 0, .77778],
            "248": [.09722, .52778, 0, 0, .5],
            "305": [0, .43056, 0, 0, .27778],
            "338": [0, .68333, 0, 0, 1.01389],
            "339": [0, .43056, 0, 0, .77778],
            "567": [.19444, .43056, 0, 0, .30556],
            "710": [0, .69444, 0, 0, .5],
            "711": [0, .62847, 0, 0, .5],
            "713": [0, .56778, 0, 0, .5],
            "714": [0, .69444, 0, 0, .5],
            "715": [0, .69444, 0, 0, .5],
            "728": [0, .69444, 0, 0, .5],
            "729": [0, .66786, 0, 0, .27778],
            "730": [0, .69444, 0, 0, .75],
            "732": [0, .66786, 0, 0, .5],
            "733": [0, .69444, 0, 0, .5],
            "915": [0, .68333, 0, 0, .625],
            "916": [0, .68333, 0, 0, .83334],
            "920": [0, .68333, 0, 0, .77778],
            "923": [0, .68333, 0, 0, .69445],
            "926": [0, .68333, 0, 0, .66667],
            "928": [0, .68333, 0, 0, .75],
            "931": [0, .68333, 0, 0, .72222],
            "933": [0, .68333, 0, 0, .77778],
            "934": [0, .68333, 0, 0, .72222],
            "936": [0, .68333, 0, 0, .77778],
            "937": [0, .68333, 0, 0, .72222],
            "8211": [0, .43056, .02778, 0, .5],
            "8212": [0, .43056, .02778, 0, 1],
            "8216": [0, .69444, 0, 0, .27778],
            "8217": [0, .69444, 0, 0, .27778],
            "8220": [0, .69444, 0, 0, .5],
            "8221": [0, .69444, 0, 0, .5],
            "8224": [.19444, .69444, 0, 0, .44445],
            "8225": [.19444, .69444, 0, 0, .44445],
            "8230": [0, .123, 0, 0, 1.172],
            "8242": [0, .55556, 0, 0, .275],
            "8407": [0, .71444, .15382, 0, .5],
            "8463": [0, .68889, 0, 0, .54028],
            "8465": [0, .69444, 0, 0, .72222],
            "8467": [0, .69444, 0, .11111, .41667],
            "8472": [.19444, .43056, 0, .11111, .63646],
            "8476": [0, .69444, 0, 0, .72222],
            "8501": [0, .69444, 0, 0, .61111],
            "8592": [-.13313, .36687, 0, 0, 1],
            "8593": [.19444, .69444, 0, 0, .5],
            "8594": [-.13313, .36687, 0, 0, 1],
            "8595": [.19444, .69444, 0, 0, .5],
            "8596": [-.13313, .36687, 0, 0, 1],
            "8597": [.25, .75, 0, 0, .5],
            "8598": [.19444, .69444, 0, 0, 1],
            "8599": [.19444, .69444, 0, 0, 1],
            "8600": [.19444, .69444, 0, 0, 1],
            "8601": [.19444, .69444, 0, 0, 1],
            "8614": [.011, .511, 0, 0, 1],
            "8617": [.011, .511, 0, 0, 1.126],
            "8618": [.011, .511, 0, 0, 1.126],
            "8636": [-.13313, .36687, 0, 0, 1],
            "8637": [-.13313, .36687, 0, 0, 1],
            "8640": [-.13313, .36687, 0, 0, 1],
            "8641": [-.13313, .36687, 0, 0, 1],
            "8652": [.011, .671, 0, 0, 1],
            "8656": [-.13313, .36687, 0, 0, 1],
            "8657": [.19444, .69444, 0, 0, .61111],
            "8658": [-.13313, .36687, 0, 0, 1],
            "8659": [.19444, .69444, 0, 0, .61111],
            "8660": [-.13313, .36687, 0, 0, 1],
            "8661": [.25, .75, 0, 0, .61111],
            "8704": [0, .69444, 0, 0, .55556],
            "8706": [0, .69444, .05556, .08334, .5309],
            "8707": [0, .69444, 0, 0, .55556],
            "8709": [.05556, .75, 0, 0, .5],
            "8711": [0, .68333, 0, 0, .83334],
            "8712": [.0391, .5391, 0, 0, .66667],
            "8715": [.0391, .5391, 0, 0, .66667],
            "8722": [.08333, .58333, 0, 0, .77778],
            "8723": [.08333, .58333, 0, 0, .77778],
            "8725": [.25, .75, 0, 0, .5],
            "8726": [.25, .75, 0, 0, .5],
            "8727": [-.03472, .46528, 0, 0, .5],
            "8728": [-.05555, .44445, 0, 0, .5],
            "8729": [-.05555, .44445, 0, 0, .5],
            "8730": [.2, .8, 0, 0, .83334],
            "8733": [0, .43056, 0, 0, .77778],
            "8734": [0, .43056, 0, 0, 1],
            "8736": [0, .69224, 0, 0, .72222],
            "8739": [.25, .75, 0, 0, .27778],
            "8741": [.25, .75, 0, 0, .5],
            "8743": [0, .55556, 0, 0, .66667],
            "8744": [0, .55556, 0, 0, .66667],
            "8745": [0, .55556, 0, 0, .66667],
            "8746": [0, .55556, 0, 0, .66667],
            "8747": [.19444, .69444, .11111, 0, .41667],
            "8764": [-.13313, .36687, 0, 0, .77778],
            "8768": [.19444, .69444, 0, 0, .27778],
            "8771": [-.03625, .46375, 0, 0, .77778],
            "8773": [-.022, .589, 0, 0, .778],
            "8776": [-.01688, .48312, 0, 0, .77778],
            "8781": [-.03625, .46375, 0, 0, .77778],
            "8784": [-.133, .673, 0, 0, .778],
            "8801": [-.03625, .46375, 0, 0, .77778],
            "8804": [.13597, .63597, 0, 0, .77778],
            "8805": [.13597, .63597, 0, 0, .77778],
            "8810": [.0391, .5391, 0, 0, 1],
            "8811": [.0391, .5391, 0, 0, 1],
            "8826": [.0391, .5391, 0, 0, .77778],
            "8827": [.0391, .5391, 0, 0, .77778],
            "8834": [.0391, .5391, 0, 0, .77778],
            "8835": [.0391, .5391, 0, 0, .77778],
            "8838": [.13597, .63597, 0, 0, .77778],
            "8839": [.13597, .63597, 0, 0, .77778],
            "8846": [0, .55556, 0, 0, .66667],
            "8849": [.13597, .63597, 0, 0, .77778],
            "8850": [.13597, .63597, 0, 0, .77778],
            "8851": [0, .55556, 0, 0, .66667],
            "8852": [0, .55556, 0, 0, .66667],
            "8853": [.08333, .58333, 0, 0, .77778],
            "8854": [.08333, .58333, 0, 0, .77778],
            "8855": [.08333, .58333, 0, 0, .77778],
            "8856": [.08333, .58333, 0, 0, .77778],
            "8857": [.08333, .58333, 0, 0, .77778],
            "8866": [0, .69444, 0, 0, .61111],
            "8867": [0, .69444, 0, 0, .61111],
            "8868": [0, .69444, 0, 0, .77778],
            "8869": [0, .69444, 0, 0, .77778],
            "8872": [.249, .75, 0, 0, .867],
            "8900": [-.05555, .44445, 0, 0, .5],
            "8901": [-.05555, .44445, 0, 0, .27778],
            "8902": [-.03472, .46528, 0, 0, .5],
            "8904": [.005, .505, 0, 0, .9],
            "8942": [.03, .903, 0, 0, .278],
            "8943": [-.19, .313, 0, 0, 1.172],
            "8945": [-.1, .823, 0, 0, 1.282],
            "8968": [.25, .75, 0, 0, .44445],
            "8969": [.25, .75, 0, 0, .44445],
            "8970": [.25, .75, 0, 0, .44445],
            "8971": [.25, .75, 0, 0, .44445],
            "8994": [-.14236, .35764, 0, 0, 1],
            "8995": [-.14236, .35764, 0, 0, 1],
            "9136": [.244, .744, 0, 0, .412],
            "9137": [.244, .745, 0, 0, .412],
            "9651": [.19444, .69444, 0, 0, .88889],
            "9657": [-.03472, .46528, 0, 0, .5],
            "9661": [.19444, .69444, 0, 0, .88889],
            "9667": [-.03472, .46528, 0, 0, .5],
            "9711": [.19444, .69444, 0, 0, 1],
            "9824": [.12963, .69444, 0, 0, .77778],
            "9825": [.12963, .69444, 0, 0, .77778],
            "9826": [.12963, .69444, 0, 0, .77778],
            "9827": [.12963, .69444, 0, 0, .77778],
            "9837": [0, .75, 0, 0, .38889],
            "9838": [.19444, .69444, 0, 0, .38889],
            "9839": [.19444, .69444, 0, 0, .38889],
            "10216": [.25, .75, 0, 0, .38889],
            "10217": [.25, .75, 0, 0, .38889],
            "10222": [.244, .744, 0, 0, .412],
            "10223": [.244, .745, 0, 0, .412],
            "10229": [.011, .511, 0, 0, 1.609],
            "10230": [.011, .511, 0, 0, 1.638],
            "10231": [.011, .511, 0, 0, 1.859],
            "10232": [.024, .525, 0, 0, 1.609],
            "10233": [.024, .525, 0, 0, 1.638],
            "10234": [.024, .525, 0, 0, 1.858],
            "10236": [.011, .511, 0, 0, 1.638],
            "10815": [0, .68333, 0, 0, .75],
            "10927": [.13597, .63597, 0, 0, .77778],
            "10928": [.13597, .63597, 0, 0, .77778],
            "57376": [.19444, .69444, 0, 0, 0]
          },
          "Math-BoldItalic": {
            "32": [0, 0, 0, 0, .25],
            "48": [0, .44444, 0, 0, .575],
            "49": [0, .44444, 0, 0, .575],
            "50": [0, .44444, 0, 0, .575],
            "51": [.19444, .44444, 0, 0, .575],
            "52": [.19444, .44444, 0, 0, .575],
            "53": [.19444, .44444, 0, 0, .575],
            "54": [0, .64444, 0, 0, .575],
            "55": [.19444, .44444, 0, 0, .575],
            "56": [0, .64444, 0, 0, .575],
            "57": [.19444, .44444, 0, 0, .575],
            "65": [0, .68611, 0, 0, .86944],
            "66": [0, .68611, .04835, 0, .8664],
            "67": [0, .68611, .06979, 0, .81694],
            "68": [0, .68611, .03194, 0, .93812],
            "69": [0, .68611, .05451, 0, .81007],
            "70": [0, .68611, .15972, 0, .68889],
            "71": [0, .68611, 0, 0, .88673],
            "72": [0, .68611, .08229, 0, .98229],
            "73": [0, .68611, .07778, 0, .51111],
            "74": [0, .68611, .10069, 0, .63125],
            "75": [0, .68611, .06979, 0, .97118],
            "76": [0, .68611, 0, 0, .75555],
            "77": [0, .68611, .11424, 0, 1.14201],
            "78": [0, .68611, .11424, 0, .95034],
            "79": [0, .68611, .03194, 0, .83666],
            "80": [0, .68611, .15972, 0, .72309],
            "81": [.19444, .68611, 0, 0, .86861],
            "82": [0, .68611, .00421, 0, .87235],
            "83": [0, .68611, .05382, 0, .69271],
            "84": [0, .68611, .15972, 0, .63663],
            "85": [0, .68611, .11424, 0, .80027],
            "86": [0, .68611, .25555, 0, .67778],
            "87": [0, .68611, .15972, 0, 1.09305],
            "88": [0, .68611, .07778, 0, .94722],
            "89": [0, .68611, .25555, 0, .67458],
            "90": [0, .68611, .06979, 0, .77257],
            "97": [0, .44444, 0, 0, .63287],
            "98": [0, .69444, 0, 0, .52083],
            "99": [0, .44444, 0, 0, .51342],
            "100": [0, .69444, 0, 0, .60972],
            "101": [0, .44444, 0, 0, .55361],
            "102": [.19444, .69444, .11042, 0, .56806],
            "103": [.19444, .44444, .03704, 0, .5449],
            "104": [0, .69444, 0, 0, .66759],
            "105": [0, .69326, 0, 0, .4048],
            "106": [.19444, .69326, .0622, 0, .47083],
            "107": [0, .69444, .01852, 0, .6037],
            "108": [0, .69444, .0088, 0, .34815],
            "109": [0, .44444, 0, 0, 1.0324],
            "110": [0, .44444, 0, 0, .71296],
            "111": [0, .44444, 0, 0, .58472],
            "112": [.19444, .44444, 0, 0, .60092],
            "113": [.19444, .44444, .03704, 0, .54213],
            "114": [0, .44444, .03194, 0, .5287],
            "115": [0, .44444, 0, 0, .53125],
            "116": [0, .63492, 0, 0, .41528],
            "117": [0, .44444, 0, 0, .68102],
            "118": [0, .44444, .03704, 0, .56666],
            "119": [0, .44444, .02778, 0, .83148],
            "120": [0, .44444, 0, 0, .65903],
            "121": [.19444, .44444, .03704, 0, .59028],
            "122": [0, .44444, .04213, 0, .55509],
            "160": [0, 0, 0, 0, .25],
            "915": [0, .68611, .15972, 0, .65694],
            "916": [0, .68611, 0, 0, .95833],
            "920": [0, .68611, .03194, 0, .86722],
            "923": [0, .68611, 0, 0, .80555],
            "926": [0, .68611, .07458, 0, .84125],
            "928": [0, .68611, .08229, 0, .98229],
            "931": [0, .68611, .05451, 0, .88507],
            "933": [0, .68611, .15972, 0, .67083],
            "934": [0, .68611, 0, 0, .76666],
            "936": [0, .68611, .11653, 0, .71402],
            "937": [0, .68611, .04835, 0, .8789],
            "945": [0, .44444, 0, 0, .76064],
            "946": [.19444, .69444, .03403, 0, .65972],
            "947": [.19444, .44444, .06389, 0, .59003],
            "948": [0, .69444, .03819, 0, .52222],
            "949": [0, .44444, 0, 0, .52882],
            "950": [.19444, .69444, .06215, 0, .50833],
            "951": [.19444, .44444, .03704, 0, .6],
            "952": [0, .69444, .03194, 0, .5618],
            "953": [0, .44444, 0, 0, .41204],
            "954": [0, .44444, 0, 0, .66759],
            "955": [0, .69444, 0, 0, .67083],
            "956": [.19444, .44444, 0, 0, .70787],
            "957": [0, .44444, .06898, 0, .57685],
            "958": [.19444, .69444, .03021, 0, .50833],
            "959": [0, .44444, 0, 0, .58472],
            "960": [0, .44444, .03704, 0, .68241],
            "961": [.19444, .44444, 0, 0, .6118],
            "962": [.09722, .44444, .07917, 0, .42361],
            "963": [0, .44444, .03704, 0, .68588],
            "964": [0, .44444, .13472, 0, .52083],
            "965": [0, .44444, .03704, 0, .63055],
            "966": [.19444, .44444, 0, 0, .74722],
            "967": [.19444, .44444, 0, 0, .71805],
            "968": [.19444, .69444, .03704, 0, .75833],
            "969": [0, .44444, .03704, 0, .71782],
            "977": [0, .69444, 0, 0, .69155],
            "981": [.19444, .69444, 0, 0, .7125],
            "982": [0, .44444, .03194, 0, .975],
            "1009": [.19444, .44444, 0, 0, .6118],
            "1013": [0, .44444, 0, 0, .48333],
            "57649": [0, .44444, 0, 0, .39352],
            "57911": [.19444, .44444, 0, 0, .43889]
          },
          "Math-Italic": {
            "32": [0, 0, 0, 0, .25],
            "48": [0, .43056, 0, 0, .5],
            "49": [0, .43056, 0, 0, .5],
            "50": [0, .43056, 0, 0, .5],
            "51": [.19444, .43056, 0, 0, .5],
            "52": [.19444, .43056, 0, 0, .5],
            "53": [.19444, .43056, 0, 0, .5],
            "54": [0, .64444, 0, 0, .5],
            "55": [.19444, .43056, 0, 0, .5],
            "56": [0, .64444, 0, 0, .5],
            "57": [.19444, .43056, 0, 0, .5],
            "65": [0, .68333, 0, .13889, .75],
            "66": [0, .68333, .05017, .08334, .75851],
            "67": [0, .68333, .07153, .08334, .71472],
            "68": [0, .68333, .02778, .05556, .82792],
            "69": [0, .68333, .05764, .08334, .7382],
            "70": [0, .68333, .13889, .08334, .64306],
            "71": [0, .68333, 0, .08334, .78625],
            "72": [0, .68333, .08125, .05556, .83125],
            "73": [0, .68333, .07847, .11111, .43958],
            "74": [0, .68333, .09618, .16667, .55451],
            "75": [0, .68333, .07153, .05556, .84931],
            "76": [0, .68333, 0, .02778, .68056],
            "77": [0, .68333, .10903, .08334, .97014],
            "78": [0, .68333, .10903, .08334, .80347],
            "79": [0, .68333, .02778, .08334, .76278],
            "80": [0, .68333, .13889, .08334, .64201],
            "81": [.19444, .68333, 0, .08334, .79056],
            "82": [0, .68333, .00773, .08334, .75929],
            "83": [0, .68333, .05764, .08334, .6132],
            "84": [0, .68333, .13889, .08334, .58438],
            "85": [0, .68333, .10903, .02778, .68278],
            "86": [0, .68333, .22222, 0, .58333],
            "87": [0, .68333, .13889, 0, .94445],
            "88": [0, .68333, .07847, .08334, .82847],
            "89": [0, .68333, .22222, 0, .58056],
            "90": [0, .68333, .07153, .08334, .68264],
            "97": [0, .43056, 0, 0, .52859],
            "98": [0, .69444, 0, 0, .42917],
            "99": [0, .43056, 0, .05556, .43276],
            "100": [0, .69444, 0, .16667, .52049],
            "101": [0, .43056, 0, .05556, .46563],
            "102": [.19444, .69444, .10764, .16667, .48959],
            "103": [.19444, .43056, .03588, .02778, .47697],
            "104": [0, .69444, 0, 0, .57616],
            "105": [0, .65952, 0, 0, .34451],
            "106": [.19444, .65952, .05724, 0, .41181],
            "107": [0, .69444, .03148, 0, .5206],
            "108": [0, .69444, .01968, .08334, .29838],
            "109": [0, .43056, 0, 0, .87801],
            "110": [0, .43056, 0, 0, .60023],
            "111": [0, .43056, 0, .05556, .48472],
            "112": [.19444, .43056, 0, .08334, .50313],
            "113": [.19444, .43056, .03588, .08334, .44641],
            "114": [0, .43056, .02778, .05556, .45116],
            "115": [0, .43056, 0, .05556, .46875],
            "116": [0, .61508, 0, .08334, .36111],
            "117": [0, .43056, 0, .02778, .57246],
            "118": [0, .43056, .03588, .02778, .48472],
            "119": [0, .43056, .02691, .08334, .71592],
            "120": [0, .43056, 0, .02778, .57153],
            "121": [.19444, .43056, .03588, .05556, .49028],
            "122": [0, .43056, .04398, .05556, .46505],
            "160": [0, 0, 0, 0, .25],
            "915": [0, .68333, .13889, .08334, .61528],
            "916": [0, .68333, 0, .16667, .83334],
            "920": [0, .68333, .02778, .08334, .76278],
            "923": [0, .68333, 0, .16667, .69445],
            "926": [0, .68333, .07569, .08334, .74236],
            "928": [0, .68333, .08125, .05556, .83125],
            "931": [0, .68333, .05764, .08334, .77986],
            "933": [0, .68333, .13889, .05556, .58333],
            "934": [0, .68333, 0, .08334, .66667],
            "936": [0, .68333, .11, .05556, .61222],
            "937": [0, .68333, .05017, .08334, .7724],
            "945": [0, .43056, .0037, .02778, .6397],
            "946": [.19444, .69444, .05278, .08334, .56563],
            "947": [.19444, .43056, .05556, 0, .51773],
            "948": [0, .69444, .03785, .05556, .44444],
            "949": [0, .43056, 0, .08334, .46632],
            "950": [.19444, .69444, .07378, .08334, .4375],
            "951": [.19444, .43056, .03588, .05556, .49653],
            "952": [0, .69444, .02778, .08334, .46944],
            "953": [0, .43056, 0, .05556, .35394],
            "954": [0, .43056, 0, 0, .57616],
            "955": [0, .69444, 0, 0, .58334],
            "956": [.19444, .43056, 0, .02778, .60255],
            "957": [0, .43056, .06366, .02778, .49398],
            "958": [.19444, .69444, .04601, .11111, .4375],
            "959": [0, .43056, 0, .05556, .48472],
            "960": [0, .43056, .03588, 0, .57003],
            "961": [.19444, .43056, 0, .08334, .51702],
            "962": [.09722, .43056, .07986, .08334, .36285],
            "963": [0, .43056, .03588, 0, .57141],
            "964": [0, .43056, .1132, .02778, .43715],
            "965": [0, .43056, .03588, .02778, .54028],
            "966": [.19444, .43056, 0, .08334, .65417],
            "967": [.19444, .43056, 0, .05556, .62569],
            "968": [.19444, .69444, .03588, .11111, .65139],
            "969": [0, .43056, .03588, 0, .62245],
            "977": [0, .69444, 0, .08334, .59144],
            "981": [.19444, .69444, 0, .08334, .59583],
            "982": [0, .43056, .02778, 0, .82813],
            "1009": [.19444, .43056, 0, .08334, .51702],
            "1013": [0, .43056, 0, .05556, .4059],
            "57649": [0, .43056, 0, .02778, .32246],
            "57911": [.19444, .43056, 0, .08334, .38403]
          },
          "SansSerif-Bold": {
            "32": [0, 0, 0, 0, .25],
            "33": [0, .69444, 0, 0, .36667],
            "34": [0, .69444, 0, 0, .55834],
            "35": [.19444, .69444, 0, 0, .91667],
            "36": [.05556, .75, 0, 0, .55],
            "37": [.05556, .75, 0, 0, 1.02912],
            "38": [0, .69444, 0, 0, .83056],
            "39": [0, .69444, 0, 0, .30556],
            "40": [.25, .75, 0, 0, .42778],
            "41": [.25, .75, 0, 0, .42778],
            "42": [0, .75, 0, 0, .55],
            "43": [.11667, .61667, 0, 0, .85556],
            "44": [.10556, .13056, 0, 0, .30556],
            "45": [0, .45833, 0, 0, .36667],
            "46": [0, .13056, 0, 0, .30556],
            "47": [.25, .75, 0, 0, .55],
            "48": [0, .69444, 0, 0, .55],
            "49": [0, .69444, 0, 0, .55],
            "50": [0, .69444, 0, 0, .55],
            "51": [0, .69444, 0, 0, .55],
            "52": [0, .69444, 0, 0, .55],
            "53": [0, .69444, 0, 0, .55],
            "54": [0, .69444, 0, 0, .55],
            "55": [0, .69444, 0, 0, .55],
            "56": [0, .69444, 0, 0, .55],
            "57": [0, .69444, 0, 0, .55],
            "58": [0, .45833, 0, 0, .30556],
            "59": [.10556, .45833, 0, 0, .30556],
            "61": [-.09375, .40625, 0, 0, .85556],
            "63": [0, .69444, 0, 0, .51945],
            "64": [0, .69444, 0, 0, .73334],
            "65": [0, .69444, 0, 0, .73334],
            "66": [0, .69444, 0, 0, .73334],
            "67": [0, .69444, 0, 0, .70278],
            "68": [0, .69444, 0, 0, .79445],
            "69": [0, .69444, 0, 0, .64167],
            "70": [0, .69444, 0, 0, .61111],
            "71": [0, .69444, 0, 0, .73334],
            "72": [0, .69444, 0, 0, .79445],
            "73": [0, .69444, 0, 0, .33056],
            "74": [0, .69444, 0, 0, .51945],
            "75": [0, .69444, 0, 0, .76389],
            "76": [0, .69444, 0, 0, .58056],
            "77": [0, .69444, 0, 0, .97778],
            "78": [0, .69444, 0, 0, .79445],
            "79": [0, .69444, 0, 0, .79445],
            "80": [0, .69444, 0, 0, .70278],
            "81": [.10556, .69444, 0, 0, .79445],
            "82": [0, .69444, 0, 0, .70278],
            "83": [0, .69444, 0, 0, .61111],
            "84": [0, .69444, 0, 0, .73334],
            "85": [0, .69444, 0, 0, .76389],
            "86": [0, .69444, .01528, 0, .73334],
            "87": [0, .69444, .01528, 0, 1.03889],
            "88": [0, .69444, 0, 0, .73334],
            "89": [0, .69444, .0275, 0, .73334],
            "90": [0, .69444, 0, 0, .67223],
            "91": [.25, .75, 0, 0, .34306],
            "93": [.25, .75, 0, 0, .34306],
            "94": [0, .69444, 0, 0, .55],
            "95": [.35, .10833, .03056, 0, .55],
            "97": [0, .45833, 0, 0, .525],
            "98": [0, .69444, 0, 0, .56111],
            "99": [0, .45833, 0, 0, .48889],
            "100": [0, .69444, 0, 0, .56111],
            "101": [0, .45833, 0, 0, .51111],
            "102": [0, .69444, .07639, 0, .33611],
            "103": [.19444, .45833, .01528, 0, .55],
            "104": [0, .69444, 0, 0, .56111],
            "105": [0, .69444, 0, 0, .25556],
            "106": [.19444, .69444, 0, 0, .28611],
            "107": [0, .69444, 0, 0, .53056],
            "108": [0, .69444, 0, 0, .25556],
            "109": [0, .45833, 0, 0, .86667],
            "110": [0, .45833, 0, 0, .56111],
            "111": [0, .45833, 0, 0, .55],
            "112": [.19444, .45833, 0, 0, .56111],
            "113": [.19444, .45833, 0, 0, .56111],
            "114": [0, .45833, .01528, 0, .37222],
            "115": [0, .45833, 0, 0, .42167],
            "116": [0, .58929, 0, 0, .40417],
            "117": [0, .45833, 0, 0, .56111],
            "118": [0, .45833, .01528, 0, .5],
            "119": [0, .45833, .01528, 0, .74445],
            "120": [0, .45833, 0, 0, .5],
            "121": [.19444, .45833, .01528, 0, .5],
            "122": [0, .45833, 0, 0, .47639],
            "126": [.35, .34444, 0, 0, .55],
            "160": [0, 0, 0, 0, .25],
            "168": [0, .69444, 0, 0, .55],
            "176": [0, .69444, 0, 0, .73334],
            "180": [0, .69444, 0, 0, .55],
            "184": [.17014, 0, 0, 0, .48889],
            "305": [0, .45833, 0, 0, .25556],
            "567": [.19444, .45833, 0, 0, .28611],
            "710": [0, .69444, 0, 0, .55],
            "711": [0, .63542, 0, 0, .55],
            "713": [0, .63778, 0, 0, .55],
            "728": [0, .69444, 0, 0, .55],
            "729": [0, .69444, 0, 0, .30556],
            "730": [0, .69444, 0, 0, .73334],
            "732": [0, .69444, 0, 0, .55],
            "733": [0, .69444, 0, 0, .55],
            "915": [0, .69444, 0, 0, .58056],
            "916": [0, .69444, 0, 0, .91667],
            "920": [0, .69444, 0, 0, .85556],
            "923": [0, .69444, 0, 0, .67223],
            "926": [0, .69444, 0, 0, .73334],
            "928": [0, .69444, 0, 0, .79445],
            "931": [0, .69444, 0, 0, .79445],
            "933": [0, .69444, 0, 0, .85556],
            "934": [0, .69444, 0, 0, .79445],
            "936": [0, .69444, 0, 0, .85556],
            "937": [0, .69444, 0, 0, .79445],
            "8211": [0, .45833, .03056, 0, .55],
            "8212": [0, .45833, .03056, 0, 1.10001],
            "8216": [0, .69444, 0, 0, .30556],
            "8217": [0, .69444, 0, 0, .30556],
            "8220": [0, .69444, 0, 0, .55834],
            "8221": [0, .69444, 0, 0, .55834]
          },
          "SansSerif-Italic": {
            "32": [0, 0, 0, 0, .25],
            "33": [0, .69444, .05733, 0, .31945],
            "34": [0, .69444, .00316, 0, .5],
            "35": [.19444, .69444, .05087, 0, .83334],
            "36": [.05556, .75, .11156, 0, .5],
            "37": [.05556, .75, .03126, 0, .83334],
            "38": [0, .69444, .03058, 0, .75834],
            "39": [0, .69444, .07816, 0, .27778],
            "40": [.25, .75, .13164, 0, .38889],
            "41": [.25, .75, .02536, 0, .38889],
            "42": [0, .75, .11775, 0, .5],
            "43": [.08333, .58333, .02536, 0, .77778],
            "44": [.125, .08333, 0, 0, .27778],
            "45": [0, .44444, .01946, 0, .33333],
            "46": [0, .08333, 0, 0, .27778],
            "47": [.25, .75, .13164, 0, .5],
            "48": [0, .65556, .11156, 0, .5],
            "49": [0, .65556, .11156, 0, .5],
            "50": [0, .65556, .11156, 0, .5],
            "51": [0, .65556, .11156, 0, .5],
            "52": [0, .65556, .11156, 0, .5],
            "53": [0, .65556, .11156, 0, .5],
            "54": [0, .65556, .11156, 0, .5],
            "55": [0, .65556, .11156, 0, .5],
            "56": [0, .65556, .11156, 0, .5],
            "57": [0, .65556, .11156, 0, .5],
            "58": [0, .44444, .02502, 0, .27778],
            "59": [.125, .44444, .02502, 0, .27778],
            "61": [-.13, .37, .05087, 0, .77778],
            "63": [0, .69444, .11809, 0, .47222],
            "64": [0, .69444, .07555, 0, .66667],
            "65": [0, .69444, 0, 0, .66667],
            "66": [0, .69444, .08293, 0, .66667],
            "67": [0, .69444, .11983, 0, .63889],
            "68": [0, .69444, .07555, 0, .72223],
            "69": [0, .69444, .11983, 0, .59722],
            "70": [0, .69444, .13372, 0, .56945],
            "71": [0, .69444, .11983, 0, .66667],
            "72": [0, .69444, .08094, 0, .70834],
            "73": [0, .69444, .13372, 0, .27778],
            "74": [0, .69444, .08094, 0, .47222],
            "75": [0, .69444, .11983, 0, .69445],
            "76": [0, .69444, 0, 0, .54167],
            "77": [0, .69444, .08094, 0, .875],
            "78": [0, .69444, .08094, 0, .70834],
            "79": [0, .69444, .07555, 0, .73611],
            "80": [0, .69444, .08293, 0, .63889],
            "81": [.125, .69444, .07555, 0, .73611],
            "82": [0, .69444, .08293, 0, .64584],
            "83": [0, .69444, .09205, 0, .55556],
            "84": [0, .69444, .13372, 0, .68056],
            "85": [0, .69444, .08094, 0, .6875],
            "86": [0, .69444, .1615, 0, .66667],
            "87": [0, .69444, .1615, 0, .94445],
            "88": [0, .69444, .13372, 0, .66667],
            "89": [0, .69444, .17261, 0, .66667],
            "90": [0, .69444, .11983, 0, .61111],
            "91": [.25, .75, .15942, 0, .28889],
            "93": [.25, .75, .08719, 0, .28889],
            "94": [0, .69444, .0799, 0, .5],
            "95": [.35, .09444, .08616, 0, .5],
            "97": [0, .44444, .00981, 0, .48056],
            "98": [0, .69444, .03057, 0, .51667],
            "99": [0, .44444, .08336, 0, .44445],
            "100": [0, .69444, .09483, 0, .51667],
            "101": [0, .44444, .06778, 0, .44445],
            "102": [0, .69444, .21705, 0, .30556],
            "103": [.19444, .44444, .10836, 0, .5],
            "104": [0, .69444, .01778, 0, .51667],
            "105": [0, .67937, .09718, 0, .23889],
            "106": [.19444, .67937, .09162, 0, .26667],
            "107": [0, .69444, .08336, 0, .48889],
            "108": [0, .69444, .09483, 0, .23889],
            "109": [0, .44444, .01778, 0, .79445],
            "110": [0, .44444, .01778, 0, .51667],
            "111": [0, .44444, .06613, 0, .5],
            "112": [.19444, .44444, .0389, 0, .51667],
            "113": [.19444, .44444, .04169, 0, .51667],
            "114": [0, .44444, .10836, 0, .34167],
            "115": [0, .44444, .0778, 0, .38333],
            "116": [0, .57143, .07225, 0, .36111],
            "117": [0, .44444, .04169, 0, .51667],
            "118": [0, .44444, .10836, 0, .46111],
            "119": [0, .44444, .10836, 0, .68334],
            "120": [0, .44444, .09169, 0, .46111],
            "121": [.19444, .44444, .10836, 0, .46111],
            "122": [0, .44444, .08752, 0, .43472],
            "126": [.35, .32659, .08826, 0, .5],
            "160": [0, 0, 0, 0, .25],
            "168": [0, .67937, .06385, 0, .5],
            "176": [0, .69444, 0, 0, .73752],
            "184": [.17014, 0, 0, 0, .44445],
            "305": [0, .44444, .04169, 0, .23889],
            "567": [.19444, .44444, .04169, 0, .26667],
            "710": [0, .69444, .0799, 0, .5],
            "711": [0, .63194, .08432, 0, .5],
            "713": [0, .60889, .08776, 0, .5],
            "714": [0, .69444, .09205, 0, .5],
            "715": [0, .69444, 0, 0, .5],
            "728": [0, .69444, .09483, 0, .5],
            "729": [0, .67937, .07774, 0, .27778],
            "730": [0, .69444, 0, 0, .73752],
            "732": [0, .67659, .08826, 0, .5],
            "733": [0, .69444, .09205, 0, .5],
            "915": [0, .69444, .13372, 0, .54167],
            "916": [0, .69444, 0, 0, .83334],
            "920": [0, .69444, .07555, 0, .77778],
            "923": [0, .69444, 0, 0, .61111],
            "926": [0, .69444, .12816, 0, .66667],
            "928": [0, .69444, .08094, 0, .70834],
            "931": [0, .69444, .11983, 0, .72222],
            "933": [0, .69444, .09031, 0, .77778],
            "934": [0, .69444, .04603, 0, .72222],
            "936": [0, .69444, .09031, 0, .77778],
            "937": [0, .69444, .08293, 0, .72222],
            "8211": [0, .44444, .08616, 0, .5],
            "8212": [0, .44444, .08616, 0, 1],
            "8216": [0, .69444, .07816, 0, .27778],
            "8217": [0, .69444, .07816, 0, .27778],
            "8220": [0, .69444, .14205, 0, .5],
            "8221": [0, .69444, .00316, 0, .5]
          },
          "SansSerif-Regular": {
            "32": [0, 0, 0, 0, .25],
            "33": [0, .69444, 0, 0, .31945],
            "34": [0, .69444, 0, 0, .5],
            "35": [.19444, .69444, 0, 0, .83334],
            "36": [.05556, .75, 0, 0, .5],
            "37": [.05556, .75, 0, 0, .83334],
            "38": [0, .69444, 0, 0, .75834],
            "39": [0, .69444, 0, 0, .27778],
            "40": [.25, .75, 0, 0, .38889],
            "41": [.25, .75, 0, 0, .38889],
            "42": [0, .75, 0, 0, .5],
            "43": [.08333, .58333, 0, 0, .77778],
            "44": [.125, .08333, 0, 0, .27778],
            "45": [0, .44444, 0, 0, .33333],
            "46": [0, .08333, 0, 0, .27778],
            "47": [.25, .75, 0, 0, .5],
            "48": [0, .65556, 0, 0, .5],
            "49": [0, .65556, 0, 0, .5],
            "50": [0, .65556, 0, 0, .5],
            "51": [0, .65556, 0, 0, .5],
            "52": [0, .65556, 0, 0, .5],
            "53": [0, .65556, 0, 0, .5],
            "54": [0, .65556, 0, 0, .5],
            "55": [0, .65556, 0, 0, .5],
            "56": [0, .65556, 0, 0, .5],
            "57": [0, .65556, 0, 0, .5],
            "58": [0, .44444, 0, 0, .27778],
            "59": [.125, .44444, 0, 0, .27778],
            "61": [-.13, .37, 0, 0, .77778],
            "63": [0, .69444, 0, 0, .47222],
            "64": [0, .69444, 0, 0, .66667],
            "65": [0, .69444, 0, 0, .66667],
            "66": [0, .69444, 0, 0, .66667],
            "67": [0, .69444, 0, 0, .63889],
            "68": [0, .69444, 0, 0, .72223],
            "69": [0, .69444, 0, 0, .59722],
            "70": [0, .69444, 0, 0, .56945],
            "71": [0, .69444, 0, 0, .66667],
            "72": [0, .69444, 0, 0, .70834],
            "73": [0, .69444, 0, 0, .27778],
            "74": [0, .69444, 0, 0, .47222],
            "75": [0, .69444, 0, 0, .69445],
            "76": [0, .69444, 0, 0, .54167],
            "77": [0, .69444, 0, 0, .875],
            "78": [0, .69444, 0, 0, .70834],
            "79": [0, .69444, 0, 0, .73611],
            "80": [0, .69444, 0, 0, .63889],
            "81": [.125, .69444, 0, 0, .73611],
            "82": [0, .69444, 0, 0, .64584],
            "83": [0, .69444, 0, 0, .55556],
            "84": [0, .69444, 0, 0, .68056],
            "85": [0, .69444, 0, 0, .6875],
            "86": [0, .69444, .01389, 0, .66667],
            "87": [0, .69444, .01389, 0, .94445],
            "88": [0, .69444, 0, 0, .66667],
            "89": [0, .69444, .025, 0, .66667],
            "90": [0, .69444, 0, 0, .61111],
            "91": [.25, .75, 0, 0, .28889],
            "93": [.25, .75, 0, 0, .28889],
            "94": [0, .69444, 0, 0, .5],
            "95": [.35, .09444, .02778, 0, .5],
            "97": [0, .44444, 0, 0, .48056],
            "98": [0, .69444, 0, 0, .51667],
            "99": [0, .44444, 0, 0, .44445],
            "100": [0, .69444, 0, 0, .51667],
            "101": [0, .44444, 0, 0, .44445],
            "102": [0, .69444, .06944, 0, .30556],
            "103": [.19444, .44444, .01389, 0, .5],
            "104": [0, .69444, 0, 0, .51667],
            "105": [0, .67937, 0, 0, .23889],
            "106": [.19444, .67937, 0, 0, .26667],
            "107": [0, .69444, 0, 0, .48889],
            "108": [0, .69444, 0, 0, .23889],
            "109": [0, .44444, 0, 0, .79445],
            "110": [0, .44444, 0, 0, .51667],
            "111": [0, .44444, 0, 0, .5],
            "112": [.19444, .44444, 0, 0, .51667],
            "113": [.19444, .44444, 0, 0, .51667],
            "114": [0, .44444, .01389, 0, .34167],
            "115": [0, .44444, 0, 0, .38333],
            "116": [0, .57143, 0, 0, .36111],
            "117": [0, .44444, 0, 0, .51667],
            "118": [0, .44444, .01389, 0, .46111],
            "119": [0, .44444, .01389, 0, .68334],
            "120": [0, .44444, 0, 0, .46111],
            "121": [.19444, .44444, .01389, 0, .46111],
            "122": [0, .44444, 0, 0, .43472],
            "126": [.35, .32659, 0, 0, .5],
            "160": [0, 0, 0, 0, .25],
            "168": [0, .67937, 0, 0, .5],
            "176": [0, .69444, 0, 0, .66667],
            "184": [.17014, 0, 0, 0, .44445],
            "305": [0, .44444, 0, 0, .23889],
            "567": [.19444, .44444, 0, 0, .26667],
            "710": [0, .69444, 0, 0, .5],
            "711": [0, .63194, 0, 0, .5],
            "713": [0, .60889, 0, 0, .5],
            "714": [0, .69444, 0, 0, .5],
            "715": [0, .69444, 0, 0, .5],
            "728": [0, .69444, 0, 0, .5],
            "729": [0, .67937, 0, 0, .27778],
            "730": [0, .69444, 0, 0, .66667],
            "732": [0, .67659, 0, 0, .5],
            "733": [0, .69444, 0, 0, .5],
            "915": [0, .69444, 0, 0, .54167],
            "916": [0, .69444, 0, 0, .83334],
            "920": [0, .69444, 0, 0, .77778],
            "923": [0, .69444, 0, 0, .61111],
            "926": [0, .69444, 0, 0, .66667],
            "928": [0, .69444, 0, 0, .70834],
            "931": [0, .69444, 0, 0, .72222],
            "933": [0, .69444, 0, 0, .77778],
            "934": [0, .69444, 0, 0, .72222],
            "936": [0, .69444, 0, 0, .77778],
            "937": [0, .69444, 0, 0, .72222],
            "8211": [0, .44444, .02778, 0, .5],
            "8212": [0, .44444, .02778, 0, 1],
            "8216": [0, .69444, 0, 0, .27778],
            "8217": [0, .69444, 0, 0, .27778],
            "8220": [0, .69444, 0, 0, .5],
            "8221": [0, .69444, 0, 0, .5]
          },
          "Script-Regular": {
            "32": [0, 0, 0, 0, .25],
            "65": [0, .7, .22925, 0, .80253],
            "66": [0, .7, .04087, 0, .90757],
            "67": [0, .7, .1689, 0, .66619],
            "68": [0, .7, .09371, 0, .77443],
            "69": [0, .7, .18583, 0, .56162],
            "70": [0, .7, .13634, 0, .89544],
            "71": [0, .7, .17322, 0, .60961],
            "72": [0, .7, .29694, 0, .96919],
            "73": [0, .7, .19189, 0, .80907],
            "74": [.27778, .7, .19189, 0, 1.05159],
            "75": [0, .7, .31259, 0, .91364],
            "76": [0, .7, .19189, 0, .87373],
            "77": [0, .7, .15981, 0, 1.08031],
            "78": [0, .7, .3525, 0, .9015],
            "79": [0, .7, .08078, 0, .73787],
            "80": [0, .7, .08078, 0, 1.01262],
            "81": [0, .7, .03305, 0, .88282],
            "82": [0, .7, .06259, 0, .85],
            "83": [0, .7, .19189, 0, .86767],
            "84": [0, .7, .29087, 0, .74697],
            "85": [0, .7, .25815, 0, .79996],
            "86": [0, .7, .27523, 0, .62204],
            "87": [0, .7, .27523, 0, .80532],
            "88": [0, .7, .26006, 0, .94445],
            "89": [0, .7, .2939, 0, .70961],
            "90": [0, .7, .24037, 0, .8212],
            "160": [0, 0, 0, 0, .25]
          },
          "Size1-Regular": {
            "32": [0, 0, 0, 0, .25],
            "40": [.35001, .85, 0, 0, .45834],
            "41": [.35001, .85, 0, 0, .45834],
            "47": [.35001, .85, 0, 0, .57778],
            "91": [.35001, .85, 0, 0, .41667],
            "92": [.35001, .85, 0, 0, .57778],
            "93": [.35001, .85, 0, 0, .41667],
            "123": [.35001, .85, 0, 0, .58334],
            "125": [.35001, .85, 0, 0, .58334],
            "160": [0, 0, 0, 0, .25],
            "710": [0, .72222, 0, 0, .55556],
            "732": [0, .72222, 0, 0, .55556],
            "770": [0, .72222, 0, 0, .55556],
            "771": [0, .72222, 0, 0, .55556],
            "8214": [-99e-5, .601, 0, 0, .77778],
            "8593": [1e-5, .6, 0, 0, .66667],
            "8595": [1e-5, .6, 0, 0, .66667],
            "8657": [1e-5, .6, 0, 0, .77778],
            "8659": [1e-5, .6, 0, 0, .77778],
            "8719": [.25001, .75, 0, 0, .94445],
            "8720": [.25001, .75, 0, 0, .94445],
            "8721": [.25001, .75, 0, 0, 1.05556],
            "8730": [.35001, .85, 0, 0, 1],
            "8739": [-.00599, .606, 0, 0, .33333],
            "8741": [-.00599, .606, 0, 0, .55556],
            "8747": [.30612, .805, .19445, 0, .47222],
            "8748": [.306, .805, .19445, 0, .47222],
            "8749": [.306, .805, .19445, 0, .47222],
            "8750": [.30612, .805, .19445, 0, .47222],
            "8896": [.25001, .75, 0, 0, .83334],
            "8897": [.25001, .75, 0, 0, .83334],
            "8898": [.25001, .75, 0, 0, .83334],
            "8899": [.25001, .75, 0, 0, .83334],
            "8968": [.35001, .85, 0, 0, .47222],
            "8969": [.35001, .85, 0, 0, .47222],
            "8970": [.35001, .85, 0, 0, .47222],
            "8971": [.35001, .85, 0, 0, .47222],
            "9168": [-99e-5, .601, 0, 0, .66667],
            "10216": [.35001, .85, 0, 0, .47222],
            "10217": [.35001, .85, 0, 0, .47222],
            "10752": [.25001, .75, 0, 0, 1.11111],
            "10753": [.25001, .75, 0, 0, 1.11111],
            "10754": [.25001, .75, 0, 0, 1.11111],
            "10756": [.25001, .75, 0, 0, .83334],
            "10758": [.25001, .75, 0, 0, .83334]
          },
          "Size2-Regular": {
            "32": [0, 0, 0, 0, .25],
            "40": [.65002, 1.15, 0, 0, .59722],
            "41": [.65002, 1.15, 0, 0, .59722],
            "47": [.65002, 1.15, 0, 0, .81111],
            "91": [.65002, 1.15, 0, 0, .47222],
            "92": [.65002, 1.15, 0, 0, .81111],
            "93": [.65002, 1.15, 0, 0, .47222],
            "123": [.65002, 1.15, 0, 0, .66667],
            "125": [.65002, 1.15, 0, 0, .66667],
            "160": [0, 0, 0, 0, .25],
            "710": [0, .75, 0, 0, 1],
            "732": [0, .75, 0, 0, 1],
            "770": [0, .75, 0, 0, 1],
            "771": [0, .75, 0, 0, 1],
            "8719": [.55001, 1.05, 0, 0, 1.27778],
            "8720": [.55001, 1.05, 0, 0, 1.27778],
            "8721": [.55001, 1.05, 0, 0, 1.44445],
            "8730": [.65002, 1.15, 0, 0, 1],
            "8747": [.86225, 1.36, .44445, 0, .55556],
            "8748": [.862, 1.36, .44445, 0, .55556],
            "8749": [.862, 1.36, .44445, 0, .55556],
            "8750": [.86225, 1.36, .44445, 0, .55556],
            "8896": [.55001, 1.05, 0, 0, 1.11111],
            "8897": [.55001, 1.05, 0, 0, 1.11111],
            "8898": [.55001, 1.05, 0, 0, 1.11111],
            "8899": [.55001, 1.05, 0, 0, 1.11111],
            "8968": [.65002, 1.15, 0, 0, .52778],
            "8969": [.65002, 1.15, 0, 0, .52778],
            "8970": [.65002, 1.15, 0, 0, .52778],
            "8971": [.65002, 1.15, 0, 0, .52778],
            "10216": [.65002, 1.15, 0, 0, .61111],
            "10217": [.65002, 1.15, 0, 0, .61111],
            "10752": [.55001, 1.05, 0, 0, 1.51112],
            "10753": [.55001, 1.05, 0, 0, 1.51112],
            "10754": [.55001, 1.05, 0, 0, 1.51112],
            "10756": [.55001, 1.05, 0, 0, 1.11111],
            "10758": [.55001, 1.05, 0, 0, 1.11111]
          },
          "Size3-Regular": {
            "32": [0, 0, 0, 0, .25],
            "40": [.95003, 1.45, 0, 0, .73611],
            "41": [.95003, 1.45, 0, 0, .73611],
            "47": [.95003, 1.45, 0, 0, 1.04445],
            "91": [.95003, 1.45, 0, 0, .52778],
            "92": [.95003, 1.45, 0, 0, 1.04445],
            "93": [.95003, 1.45, 0, 0, .52778],
            "123": [.95003, 1.45, 0, 0, .75],
            "125": [.95003, 1.45, 0, 0, .75],
            "160": [0, 0, 0, 0, .25],
            "710": [0, .75, 0, 0, 1.44445],
            "732": [0, .75, 0, 0, 1.44445],
            "770": [0, .75, 0, 0, 1.44445],
            "771": [0, .75, 0, 0, 1.44445],
            "8730": [.95003, 1.45, 0, 0, 1],
            "8968": [.95003, 1.45, 0, 0, .58334],
            "8969": [.95003, 1.45, 0, 0, .58334],
            "8970": [.95003, 1.45, 0, 0, .58334],
            "8971": [.95003, 1.45, 0, 0, .58334],
            "10216": [.95003, 1.45, 0, 0, .75],
            "10217": [.95003, 1.45, 0, 0, .75]
          },
          "Size4-Regular": {
            "32": [0, 0, 0, 0, .25],
            "40": [1.25003, 1.75, 0, 0, .79167],
            "41": [1.25003, 1.75, 0, 0, .79167],
            "47": [1.25003, 1.75, 0, 0, 1.27778],
            "91": [1.25003, 1.75, 0, 0, .58334],
            "92": [1.25003, 1.75, 0, 0, 1.27778],
            "93": [1.25003, 1.75, 0, 0, .58334],
            "123": [1.25003, 1.75, 0, 0, .80556],
            "125": [1.25003, 1.75, 0, 0, .80556],
            "160": [0, 0, 0, 0, .25],
            "710": [0, .825, 0, 0, 1.8889],
            "732": [0, .825, 0, 0, 1.8889],
            "770": [0, .825, 0, 0, 1.8889],
            "771": [0, .825, 0, 0, 1.8889],
            "8730": [1.25003, 1.75, 0, 0, 1],
            "8968": [1.25003, 1.75, 0, 0, .63889],
            "8969": [1.25003, 1.75, 0, 0, .63889],
            "8970": [1.25003, 1.75, 0, 0, .63889],
            "8971": [1.25003, 1.75, 0, 0, .63889],
            "9115": [.64502, 1.155, 0, 0, .875],
            "9116": [1e-5, .6, 0, 0, .875],
            "9117": [.64502, 1.155, 0, 0, .875],
            "9118": [.64502, 1.155, 0, 0, .875],
            "9119": [1e-5, .6, 0, 0, .875],
            "9120": [.64502, 1.155, 0, 0, .875],
            "9121": [.64502, 1.155, 0, 0, .66667],
            "9122": [-99e-5, .601, 0, 0, .66667],
            "9123": [.64502, 1.155, 0, 0, .66667],
            "9124": [.64502, 1.155, 0, 0, .66667],
            "9125": [-99e-5, .601, 0, 0, .66667],
            "9126": [.64502, 1.155, 0, 0, .66667],
            "9127": [1e-5, .9, 0, 0, .88889],
            "9128": [.65002, 1.15, 0, 0, .88889],
            "9129": [.90001, 0, 0, 0, .88889],
            "9130": [0, .3, 0, 0, .88889],
            "9131": [1e-5, .9, 0, 0, .88889],
            "9132": [.65002, 1.15, 0, 0, .88889],
            "9133": [.90001, 0, 0, 0, .88889],
            "9143": [.88502, .915, 0, 0, 1.05556],
            "10216": [1.25003, 1.75, 0, 0, .80556],
            "10217": [1.25003, 1.75, 0, 0, .80556],
            "57344": [-.00499, .605, 0, 0, 1.05556],
            "57345": [-.00499, .605, 0, 0, 1.05556],
            "57680": [0, .12, 0, 0, .45],
            "57681": [0, .12, 0, 0, .45],
            "57682": [0, .12, 0, 0, .45],
            "57683": [0, .12, 0, 0, .45]
          },
          "Typewriter-Regular": {
            "32": [0, 0, 0, 0, .525],
            "33": [0, .61111, 0, 0, .525],
            "34": [0, .61111, 0, 0, .525],
            "35": [0, .61111, 0, 0, .525],
            "36": [.08333, .69444, 0, 0, .525],
            "37": [.08333, .69444, 0, 0, .525],
            "38": [0, .61111, 0, 0, .525],
            "39": [0, .61111, 0, 0, .525],
            "40": [.08333, .69444, 0, 0, .525],
            "41": [.08333, .69444, 0, 0, .525],
            "42": [0, .52083, 0, 0, .525],
            "43": [-.08056, .53055, 0, 0, .525],
            "44": [.13889, .125, 0, 0, .525],
            "45": [-.08056, .53055, 0, 0, .525],
            "46": [0, .125, 0, 0, .525],
            "47": [.08333, .69444, 0, 0, .525],
            "48": [0, .61111, 0, 0, .525],
            "49": [0, .61111, 0, 0, .525],
            "50": [0, .61111, 0, 0, .525],
            "51": [0, .61111, 0, 0, .525],
            "52": [0, .61111, 0, 0, .525],
            "53": [0, .61111, 0, 0, .525],
            "54": [0, .61111, 0, 0, .525],
            "55": [0, .61111, 0, 0, .525],
            "56": [0, .61111, 0, 0, .525],
            "57": [0, .61111, 0, 0, .525],
            "58": [0, .43056, 0, 0, .525],
            "59": [.13889, .43056, 0, 0, .525],
            "60": [-.05556, .55556, 0, 0, .525],
            "61": [-.19549, .41562, 0, 0, .525],
            "62": [-.05556, .55556, 0, 0, .525],
            "63": [0, .61111, 0, 0, .525],
            "64": [0, .61111, 0, 0, .525],
            "65": [0, .61111, 0, 0, .525],
            "66": [0, .61111, 0, 0, .525],
            "67": [0, .61111, 0, 0, .525],
            "68": [0, .61111, 0, 0, .525],
            "69": [0, .61111, 0, 0, .525],
            "70": [0, .61111, 0, 0, .525],
            "71": [0, .61111, 0, 0, .525],
            "72": [0, .61111, 0, 0, .525],
            "73": [0, .61111, 0, 0, .525],
            "74": [0, .61111, 0, 0, .525],
            "75": [0, .61111, 0, 0, .525],
            "76": [0, .61111, 0, 0, .525],
            "77": [0, .61111, 0, 0, .525],
            "78": [0, .61111, 0, 0, .525],
            "79": [0, .61111, 0, 0, .525],
            "80": [0, .61111, 0, 0, .525],
            "81": [.13889, .61111, 0, 0, .525],
            "82": [0, .61111, 0, 0, .525],
            "83": [0, .61111, 0, 0, .525],
            "84": [0, .61111, 0, 0, .525],
            "85": [0, .61111, 0, 0, .525],
            "86": [0, .61111, 0, 0, .525],
            "87": [0, .61111, 0, 0, .525],
            "88": [0, .61111, 0, 0, .525],
            "89": [0, .61111, 0, 0, .525],
            "90": [0, .61111, 0, 0, .525],
            "91": [.08333, .69444, 0, 0, .525],
            "92": [.08333, .69444, 0, 0, .525],
            "93": [.08333, .69444, 0, 0, .525],
            "94": [0, .61111, 0, 0, .525],
            "95": [.09514, 0, 0, 0, .525],
            "96": [0, .61111, 0, 0, .525],
            "97": [0, .43056, 0, 0, .525],
            "98": [0, .61111, 0, 0, .525],
            "99": [0, .43056, 0, 0, .525],
            "100": [0, .61111, 0, 0, .525],
            "101": [0, .43056, 0, 0, .525],
            "102": [0, .61111, 0, 0, .525],
            "103": [.22222, .43056, 0, 0, .525],
            "104": [0, .61111, 0, 0, .525],
            "105": [0, .61111, 0, 0, .525],
            "106": [.22222, .61111, 0, 0, .525],
            "107": [0, .61111, 0, 0, .525],
            "108": [0, .61111, 0, 0, .525],
            "109": [0, .43056, 0, 0, .525],
            "110": [0, .43056, 0, 0, .525],
            "111": [0, .43056, 0, 0, .525],
            "112": [.22222, .43056, 0, 0, .525],
            "113": [.22222, .43056, 0, 0, .525],
            "114": [0, .43056, 0, 0, .525],
            "115": [0, .43056, 0, 0, .525],
            "116": [0, .55358, 0, 0, .525],
            "117": [0, .43056, 0, 0, .525],
            "118": [0, .43056, 0, 0, .525],
            "119": [0, .43056, 0, 0, .525],
            "120": [0, .43056, 0, 0, .525],
            "121": [.22222, .43056, 0, 0, .525],
            "122": [0, .43056, 0, 0, .525],
            "123": [.08333, .69444, 0, 0, .525],
            "124": [.08333, .69444, 0, 0, .525],
            "125": [.08333, .69444, 0, 0, .525],
            "126": [0, .61111, 0, 0, .525],
            "127": [0, .61111, 0, 0, .525],
            "160": [0, 0, 0, 0, .525],
            "176": [0, .61111, 0, 0, .525],
            "184": [.19445, 0, 0, 0, .525],
            "305": [0, .43056, 0, 0, .525],
            "567": [.22222, .43056, 0, 0, .525],
            "711": [0, .56597, 0, 0, .525],
            "713": [0, .56555, 0, 0, .525],
            "714": [0, .61111, 0, 0, .525],
            "715": [0, .61111, 0, 0, .525],
            "728": [0, .61111, 0, 0, .525],
            "730": [0, .61111, 0, 0, .525],
            "770": [0, .61111, 0, 0, .525],
            "771": [0, .61111, 0, 0, .525],
            "776": [0, .61111, 0, 0, .525],
            "915": [0, .61111, 0, 0, .525],
            "916": [0, .61111, 0, 0, .525],
            "920": [0, .61111, 0, 0, .525],
            "923": [0, .61111, 0, 0, .525],
            "926": [0, .61111, 0, 0, .525],
            "928": [0, .61111, 0, 0, .525],
            "931": [0, .61111, 0, 0, .525],
            "933": [0, .61111, 0, 0, .525],
            "934": [0, .61111, 0, 0, .525],
            "936": [0, .61111, 0, 0, .525],
            "937": [0, .61111, 0, 0, .525],
            "8216": [0, .61111, 0, 0, .525],
            "8217": [0, .61111, 0, 0, .525],
            "8242": [0, .61111, 0, 0, .525],
            "9251": [.11111, .21944, 0, 0, .525]
          }
        };
        /**
        * This file contains metrics regarding fonts and individual symbols. The sigma
        * and xi variables, as well as the metricMap map contain data extracted from
        * TeX, TeX font metrics, and the TTF files. These data are then exposed via the
        * `metrics` variable and the getCharacterMetrics function.
        */
        sigmasAndXis = {
          slant: [.25, .25, .25],
          space: [0, 0, 0],
          stretch: [0, 0, 0],
          shrink: [0, 0, 0],
          xHeight: [.431, .431, .431],
          quad: [1, 1.171, 1.472],
          extraSpace: [0, 0, 0],
          num1: [.677, .732, .925],
          num2: [.394, .384, .387],
          num3: [.444, .471, .504],
          denom1: [.686, .752, 1.025],
          denom2: [.345, .344, .532],
          sup1: [.413, .503, .504],
          sup2: [.363, .431, .404],
          sup3: [.289, .286, .294],
          sub1: [.15, .143, .2],
          sub2: [.247, .286, .4],
          supDrop: [.386, .353, .494],
          subDrop: [.05, .071, .1],
          delim1: [2.39, 1.7, 1.98],
          delim2: [1.01, 1.157, 1.42],
          axisHeight: [.25, .25, .25],
          defaultRuleThickness: [.04, .049, .049],
          bigOpSpacing1: [.111, .111, .111],
          bigOpSpacing2: [.166, .166, .166],
          bigOpSpacing3: [.2, .2, .2],
          bigOpSpacing4: [.6, .611, .611],
          bigOpSpacing5: [.1, .143, .143],
          sqrtRuleThickness: [.04, .04, .04],
          ptPerEm: [10, 10, 10],
          doubleRuleSep: [.2, .2, .2],
          arrayRuleWidth: [.04, .04, .04],
          fboxsep: [.3, .3, .3],
          fboxrule: [.04, .04, .04]
        };
        extraCharacterMap = {
          "Å": "A",
          "Ð": "D",
          "Þ": "o",
          "å": "a",
          "ð": "d",
          "þ": "o",
          "А": "A",
          "Б": "B",
          "В": "B",
          "Г": "F",
          "Д": "A",
          "Е": "E",
          "Ж": "K",
          "З": "3",
          "И": "N",
          "Й": "N",
          "К": "K",
          "Л": "N",
          "М": "M",
          "Н": "H",
          "О": "O",
          "П": "N",
          "Р": "P",
          "С": "C",
          "Т": "T",
          "У": "y",
          "Ф": "O",
          "Х": "X",
          "Ц": "U",
          "Ч": "h",
          "Ш": "W",
          "Щ": "W",
          "Ъ": "B",
          "Ы": "X",
          "Ь": "B",
          "Э": "3",
          "Ю": "X",
          "Я": "R",
          "а": "a",
          "б": "b",
          "в": "a",
          "г": "r",
          "д": "y",
          "е": "e",
          "ж": "m",
          "з": "e",
          "и": "n",
          "й": "n",
          "к": "n",
          "л": "n",
          "м": "m",
          "н": "n",
          "о": "o",
          "п": "n",
          "р": "p",
          "с": "c",
          "т": "o",
          "у": "y",
          "ф": "b",
          "х": "x",
          "ц": "n",
          "ч": "n",
          "ш": "w",
          "щ": "w",
          "ъ": "a",
          "ы": "m",
          "ь": "a",
          "э": "e",
          "ю": "m",
          "я": "r"
        };
        fontMetricsBySizeIndex = {};
        symbols = {
          "math": {},
          "text": {}
        };
        math = "math";
        text = "text";
        main = "main";
        ams = "ams";
        accent = "accent-token";
        bin = "bin";
        close = "close";
        inner = "inner";
        mathord = "mathord";
        op = "op-token";
        open = "open";
        punct = "punct";
        rel = "rel";
        spacing = "spacing";
        textord = "textord";
        defineSymbol(math, main, rel, "≡", "\\equiv", true);
        defineSymbol(math, main, rel, "≺", "\\prec", true);
        defineSymbol(math, main, rel, "≻", "\\succ", true);
        defineSymbol(math, main, rel, "∼", "\\sim", true);
        defineSymbol(math, main, rel, "⊥", "\\perp");
        defineSymbol(math, main, rel, "⪯", "\\preceq", true);
        defineSymbol(math, main, rel, "⪰", "\\succeq", true);
        defineSymbol(math, main, rel, "≃", "\\simeq", true);
        defineSymbol(math, main, rel, "∣", "\\mid", true);
        defineSymbol(math, main, rel, "≪", "\\ll", true);
        defineSymbol(math, main, rel, "≫", "\\gg", true);
        defineSymbol(math, main, rel, "≍", "\\asymp", true);
        defineSymbol(math, main, rel, "∥", "\\parallel");
        defineSymbol(math, main, rel, "⋈", "\\bowtie", true);
        defineSymbol(math, main, rel, "⌣", "\\smile", true);
        defineSymbol(math, main, rel, "⊑", "\\sqsubseteq", true);
        defineSymbol(math, main, rel, "⊒", "\\sqsupseteq", true);
        defineSymbol(math, main, rel, "≐", "\\doteq", true);
        defineSymbol(math, main, rel, "⌢", "\\frown", true);
        defineSymbol(math, main, rel, "∋", "\\ni", true);
        defineSymbol(math, main, rel, "∝", "\\propto", true);
        defineSymbol(math, main, rel, "⊢", "\\vdash", true);
        defineSymbol(math, main, rel, "⊣", "\\dashv", true);
        defineSymbol(math, main, rel, "∋", "\\owns");
        defineSymbol(math, main, punct, ".", "\\ldotp");
        defineSymbol(math, main, punct, "⋅", "\\cdotp");
        defineSymbol(math, main, punct, "⋅", "·");
        defineSymbol(text, main, textord, "⋅", "·");
        defineSymbol(math, main, textord, "#", "\\#");
        defineSymbol(text, main, textord, "#", "\\#");
        defineSymbol(math, main, textord, "&", "\\&");
        defineSymbol(text, main, textord, "&", "\\&");
        defineSymbol(math, main, textord, "ℵ", "\\aleph", true);
        defineSymbol(math, main, textord, "∀", "\\forall", true);
        defineSymbol(math, main, textord, "ℏ", "\\hbar", true);
        defineSymbol(math, main, textord, "∃", "\\exists", true);
        defineSymbol(math, main, textord, "∇", "\\nabla", true);
        defineSymbol(math, main, textord, "♭", "\\flat", true);
        defineSymbol(math, main, textord, "ℓ", "\\ell", true);
        defineSymbol(math, main, textord, "♮", "\\natural", true);
        defineSymbol(math, main, textord, "♣", "\\clubsuit", true);
        defineSymbol(math, main, textord, "℘", "\\wp", true);
        defineSymbol(math, main, textord, "♯", "\\sharp", true);
        defineSymbol(math, main, textord, "♢", "\\diamondsuit", true);
        defineSymbol(math, main, textord, "ℜ", "\\Re", true);
        defineSymbol(math, main, textord, "♡", "\\heartsuit", true);
        defineSymbol(math, main, textord, "ℑ", "\\Im", true);
        defineSymbol(math, main, textord, "♠", "\\spadesuit", true);
        defineSymbol(math, main, textord, "§", "\\S", true);
        defineSymbol(text, main, textord, "§", "\\S");
        defineSymbol(math, main, textord, "¶", "\\P", true);
        defineSymbol(text, main, textord, "¶", "\\P");
        defineSymbol(math, main, textord, "†", "\\dag");
        defineSymbol(text, main, textord, "†", "\\dag");
        defineSymbol(text, main, textord, "†", "\\textdagger");
        defineSymbol(math, main, textord, "‡", "\\ddag");
        defineSymbol(text, main, textord, "‡", "\\ddag");
        defineSymbol(text, main, textord, "‡", "\\textdaggerdbl");
        defineSymbol(math, main, close, "⎱", "\\rmoustache", true);
        defineSymbol(math, main, open, "⎰", "\\lmoustache", true);
        defineSymbol(math, main, close, "⟯", "\\rgroup", true);
        defineSymbol(math, main, open, "⟮", "\\lgroup", true);
        defineSymbol(math, main, bin, "∓", "\\mp", true);
        defineSymbol(math, main, bin, "⊖", "\\ominus", true);
        defineSymbol(math, main, bin, "⊎", "\\uplus", true);
        defineSymbol(math, main, bin, "⊓", "\\sqcap", true);
        defineSymbol(math, main, bin, "∗", "\\ast");
        defineSymbol(math, main, bin, "⊔", "\\sqcup", true);
        defineSymbol(math, main, bin, "◯", "\\bigcirc", true);
        defineSymbol(math, main, bin, "∙", "\\bullet", true);
        defineSymbol(math, main, bin, "‡", "\\ddagger");
        defineSymbol(math, main, bin, "≀", "\\wr", true);
        defineSymbol(math, main, bin, "⨿", "\\amalg");
        defineSymbol(math, main, bin, "&", "\\And");
        defineSymbol(math, main, rel, "⟵", "\\longleftarrow", true);
        defineSymbol(math, main, rel, "⇐", "\\Leftarrow", true);
        defineSymbol(math, main, rel, "⟸", "\\Longleftarrow", true);
        defineSymbol(math, main, rel, "⟶", "\\longrightarrow", true);
        defineSymbol(math, main, rel, "⇒", "\\Rightarrow", true);
        defineSymbol(math, main, rel, "⟹", "\\Longrightarrow", true);
        defineSymbol(math, main, rel, "↔", "\\leftrightarrow", true);
        defineSymbol(math, main, rel, "⟷", "\\longleftrightarrow", true);
        defineSymbol(math, main, rel, "⇔", "\\Leftrightarrow", true);
        defineSymbol(math, main, rel, "⟺", "\\Longleftrightarrow", true);
        defineSymbol(math, main, rel, "↦", "\\mapsto", true);
        defineSymbol(math, main, rel, "⟼", "\\longmapsto", true);
        defineSymbol(math, main, rel, "↗", "\\nearrow", true);
        defineSymbol(math, main, rel, "↩", "\\hookleftarrow", true);
        defineSymbol(math, main, rel, "↪", "\\hookrightarrow", true);
        defineSymbol(math, main, rel, "↘", "\\searrow", true);
        defineSymbol(math, main, rel, "↼", "\\leftharpoonup", true);
        defineSymbol(math, main, rel, "⇀", "\\rightharpoonup", true);
        defineSymbol(math, main, rel, "↙", "\\swarrow", true);
        defineSymbol(math, main, rel, "↽", "\\leftharpoondown", true);
        defineSymbol(math, main, rel, "⇁", "\\rightharpoondown", true);
        defineSymbol(math, main, rel, "↖", "\\nwarrow", true);
        defineSymbol(math, main, rel, "⇌", "\\rightleftharpoons", true);
        defineSymbol(math, ams, rel, "≮", "\\nless", true);
        defineSymbol(math, ams, rel, "", "\\@nleqslant");
        defineSymbol(math, ams, rel, "", "\\@nleqq");
        defineSymbol(math, ams, rel, "⪇", "\\lneq", true);
        defineSymbol(math, ams, rel, "≨", "\\lneqq", true);
        defineSymbol(math, ams, rel, "", "\\@lvertneqq");
        defineSymbol(math, ams, rel, "⋦", "\\lnsim", true);
        defineSymbol(math, ams, rel, "⪉", "\\lnapprox", true);
        defineSymbol(math, ams, rel, "⊀", "\\nprec", true);
        defineSymbol(math, ams, rel, "⋠", "\\npreceq", true);
        defineSymbol(math, ams, rel, "⋨", "\\precnsim", true);
        defineSymbol(math, ams, rel, "⪹", "\\precnapprox", true);
        defineSymbol(math, ams, rel, "≁", "\\nsim", true);
        defineSymbol(math, ams, rel, "", "\\@nshortmid");
        defineSymbol(math, ams, rel, "∤", "\\nmid", true);
        defineSymbol(math, ams, rel, "⊬", "\\nvdash", true);
        defineSymbol(math, ams, rel, "⊭", "\\nvDash", true);
        defineSymbol(math, ams, rel, "⋪", "\\ntriangleleft");
        defineSymbol(math, ams, rel, "⋬", "\\ntrianglelefteq", true);
        defineSymbol(math, ams, rel, "⊊", "\\subsetneq", true);
        defineSymbol(math, ams, rel, "", "\\@varsubsetneq");
        defineSymbol(math, ams, rel, "⫋", "\\subsetneqq", true);
        defineSymbol(math, ams, rel, "", "\\@varsubsetneqq");
        defineSymbol(math, ams, rel, "≯", "\\ngtr", true);
        defineSymbol(math, ams, rel, "", "\\@ngeqslant");
        defineSymbol(math, ams, rel, "", "\\@ngeqq");
        defineSymbol(math, ams, rel, "⪈", "\\gneq", true);
        defineSymbol(math, ams, rel, "≩", "\\gneqq", true);
        defineSymbol(math, ams, rel, "", "\\@gvertneqq");
        defineSymbol(math, ams, rel, "⋧", "\\gnsim", true);
        defineSymbol(math, ams, rel, "⪊", "\\gnapprox", true);
        defineSymbol(math, ams, rel, "⊁", "\\nsucc", true);
        defineSymbol(math, ams, rel, "⋡", "\\nsucceq", true);
        defineSymbol(math, ams, rel, "⋩", "\\succnsim", true);
        defineSymbol(math, ams, rel, "⪺", "\\succnapprox", true);
        defineSymbol(math, ams, rel, "≆", "\\ncong", true);
        defineSymbol(math, ams, rel, "", "\\@nshortparallel");
        defineSymbol(math, ams, rel, "∦", "\\nparallel", true);
        defineSymbol(math, ams, rel, "⊯", "\\nVDash", true);
        defineSymbol(math, ams, rel, "⋫", "\\ntriangleright");
        defineSymbol(math, ams, rel, "⋭", "\\ntrianglerighteq", true);
        defineSymbol(math, ams, rel, "", "\\@nsupseteqq");
        defineSymbol(math, ams, rel, "⊋", "\\supsetneq", true);
        defineSymbol(math, ams, rel, "", "\\@varsupsetneq");
        defineSymbol(math, ams, rel, "⫌", "\\supsetneqq", true);
        defineSymbol(math, ams, rel, "", "\\@varsupsetneqq");
        defineSymbol(math, ams, rel, "⊮", "\\nVdash", true);
        defineSymbol(math, ams, rel, "⪵", "\\precneqq", true);
        defineSymbol(math, ams, rel, "⪶", "\\succneqq", true);
        defineSymbol(math, ams, rel, "", "\\@nsubseteqq");
        defineSymbol(math, ams, bin, "⊴", "\\unlhd");
        defineSymbol(math, ams, bin, "⊵", "\\unrhd");
        defineSymbol(math, ams, rel, "↚", "\\nleftarrow", true);
        defineSymbol(math, ams, rel, "↛", "\\nrightarrow", true);
        defineSymbol(math, ams, rel, "⇍", "\\nLeftarrow", true);
        defineSymbol(math, ams, rel, "⇏", "\\nRightarrow", true);
        defineSymbol(math, ams, rel, "↮", "\\nleftrightarrow", true);
        defineSymbol(math, ams, rel, "⇎", "\\nLeftrightarrow", true);
        defineSymbol(math, ams, rel, "△", "\\vartriangle");
        defineSymbol(math, ams, textord, "ℏ", "\\hslash");
        defineSymbol(math, ams, textord, "▽", "\\triangledown");
        defineSymbol(math, ams, textord, "◊", "\\lozenge");
        defineSymbol(math, ams, textord, "Ⓢ", "\\circledS");
        defineSymbol(math, ams, textord, "®", "\\circledR");
        defineSymbol(text, ams, textord, "®", "\\circledR");
        defineSymbol(math, ams, textord, "∡", "\\measuredangle", true);
        defineSymbol(math, ams, textord, "∄", "\\nexists");
        defineSymbol(math, ams, textord, "℧", "\\mho");
        defineSymbol(math, ams, textord, "Ⅎ", "\\Finv", true);
        defineSymbol(math, ams, textord, "⅁", "\\Game", true);
        defineSymbol(math, ams, textord, "‵", "\\backprime");
        defineSymbol(math, ams, textord, "▲", "\\blacktriangle");
        defineSymbol(math, ams, textord, "▼", "\\blacktriangledown");
        defineSymbol(math, ams, textord, "■", "\\blacksquare");
        defineSymbol(math, ams, textord, "⧫", "\\blacklozenge");
        defineSymbol(math, ams, textord, "★", "\\bigstar");
        defineSymbol(math, ams, textord, "∢", "\\sphericalangle", true);
        defineSymbol(math, ams, textord, "∁", "\\complement", true);
        defineSymbol(math, ams, textord, "ð", "\\eth", true);
        defineSymbol(text, main, textord, "ð", "ð");
        defineSymbol(math, ams, textord, "╱", "\\diagup");
        defineSymbol(math, ams, textord, "╲", "\\diagdown");
        defineSymbol(math, ams, textord, "□", "\\square");
        defineSymbol(math, ams, textord, "□", "\\Box");
        defineSymbol(math, ams, textord, "◊", "\\Diamond");
        defineSymbol(math, ams, textord, "¥", "\\yen", true);
        defineSymbol(text, ams, textord, "¥", "\\yen", true);
        defineSymbol(math, ams, textord, "✓", "\\checkmark", true);
        defineSymbol(text, ams, textord, "✓", "\\checkmark");
        defineSymbol(math, ams, textord, "ℶ", "\\beth", true);
        defineSymbol(math, ams, textord, "ℸ", "\\daleth", true);
        defineSymbol(math, ams, textord, "ℷ", "\\gimel", true);
        defineSymbol(math, ams, textord, "ϝ", "\\digamma", true);
        defineSymbol(math, ams, textord, "ϰ", "\\varkappa");
        defineSymbol(math, ams, open, "┌", "\\@ulcorner", true);
        defineSymbol(math, ams, close, "┐", "\\@urcorner", true);
        defineSymbol(math, ams, open, "└", "\\@llcorner", true);
        defineSymbol(math, ams, close, "┘", "\\@lrcorner", true);
        defineSymbol(math, ams, rel, "≦", "\\leqq", true);
        defineSymbol(math, ams, rel, "⩽", "\\leqslant", true);
        defineSymbol(math, ams, rel, "⪕", "\\eqslantless", true);
        defineSymbol(math, ams, rel, "≲", "\\lesssim", true);
        defineSymbol(math, ams, rel, "⪅", "\\lessapprox", true);
        defineSymbol(math, ams, rel, "≊", "\\approxeq", true);
        defineSymbol(math, ams, bin, "⋖", "\\lessdot");
        defineSymbol(math, ams, rel, "⋘", "\\lll", true);
        defineSymbol(math, ams, rel, "≶", "\\lessgtr", true);
        defineSymbol(math, ams, rel, "⋚", "\\lesseqgtr", true);
        defineSymbol(math, ams, rel, "⪋", "\\lesseqqgtr", true);
        defineSymbol(math, ams, rel, "≑", "\\doteqdot");
        defineSymbol(math, ams, rel, "≓", "\\risingdotseq", true);
        defineSymbol(math, ams, rel, "≒", "\\fallingdotseq", true);
        defineSymbol(math, ams, rel, "∽", "\\backsim", true);
        defineSymbol(math, ams, rel, "⋍", "\\backsimeq", true);
        defineSymbol(math, ams, rel, "⫅", "\\subseteqq", true);
        defineSymbol(math, ams, rel, "⋐", "\\Subset", true);
        defineSymbol(math, ams, rel, "⊏", "\\sqsubset", true);
        defineSymbol(math, ams, rel, "≼", "\\preccurlyeq", true);
        defineSymbol(math, ams, rel, "⋞", "\\curlyeqprec", true);
        defineSymbol(math, ams, rel, "≾", "\\precsim", true);
        defineSymbol(math, ams, rel, "⪷", "\\precapprox", true);
        defineSymbol(math, ams, rel, "⊲", "\\vartriangleleft");
        defineSymbol(math, ams, rel, "⊴", "\\trianglelefteq");
        defineSymbol(math, ams, rel, "⊨", "\\vDash", true);
        defineSymbol(math, ams, rel, "⊪", "\\Vvdash", true);
        defineSymbol(math, ams, rel, "⌣", "\\smallsmile");
        defineSymbol(math, ams, rel, "⌢", "\\smallfrown");
        defineSymbol(math, ams, rel, "≏", "\\bumpeq", true);
        defineSymbol(math, ams, rel, "≎", "\\Bumpeq", true);
        defineSymbol(math, ams, rel, "≧", "\\geqq", true);
        defineSymbol(math, ams, rel, "⩾", "\\geqslant", true);
        defineSymbol(math, ams, rel, "⪖", "\\eqslantgtr", true);
        defineSymbol(math, ams, rel, "≳", "\\gtrsim", true);
        defineSymbol(math, ams, rel, "⪆", "\\gtrapprox", true);
        defineSymbol(math, ams, bin, "⋗", "\\gtrdot");
        defineSymbol(math, ams, rel, "⋙", "\\ggg", true);
        defineSymbol(math, ams, rel, "≷", "\\gtrless", true);
        defineSymbol(math, ams, rel, "⋛", "\\gtreqless", true);
        defineSymbol(math, ams, rel, "⪌", "\\gtreqqless", true);
        defineSymbol(math, ams, rel, "≖", "\\eqcirc", true);
        defineSymbol(math, ams, rel, "≗", "\\circeq", true);
        defineSymbol(math, ams, rel, "≜", "\\triangleq", true);
        defineSymbol(math, ams, rel, "∼", "\\thicksim");
        defineSymbol(math, ams, rel, "≈", "\\thickapprox");
        defineSymbol(math, ams, rel, "⫆", "\\supseteqq", true);
        defineSymbol(math, ams, rel, "⋑", "\\Supset", true);
        defineSymbol(math, ams, rel, "⊐", "\\sqsupset", true);
        defineSymbol(math, ams, rel, "≽", "\\succcurlyeq", true);
        defineSymbol(math, ams, rel, "⋟", "\\curlyeqsucc", true);
        defineSymbol(math, ams, rel, "≿", "\\succsim", true);
        defineSymbol(math, ams, rel, "⪸", "\\succapprox", true);
        defineSymbol(math, ams, rel, "⊳", "\\vartriangleright");
        defineSymbol(math, ams, rel, "⊵", "\\trianglerighteq");
        defineSymbol(math, ams, rel, "⊩", "\\Vdash", true);
        defineSymbol(math, ams, rel, "∣", "\\shortmid");
        defineSymbol(math, ams, rel, "∥", "\\shortparallel");
        defineSymbol(math, ams, rel, "≬", "\\between", true);
        defineSymbol(math, ams, rel, "⋔", "\\pitchfork", true);
        defineSymbol(math, ams, rel, "∝", "\\varpropto");
        defineSymbol(math, ams, rel, "◀", "\\blacktriangleleft");
        defineSymbol(math, ams, rel, "∴", "\\therefore", true);
        defineSymbol(math, ams, rel, "∍", "\\backepsilon");
        defineSymbol(math, ams, rel, "▶", "\\blacktriangleright");
        defineSymbol(math, ams, rel, "∵", "\\because", true);
        defineSymbol(math, ams, rel, "⋘", "\\llless");
        defineSymbol(math, ams, rel, "⋙", "\\gggtr");
        defineSymbol(math, ams, bin, "⊲", "\\lhd");
        defineSymbol(math, ams, bin, "⊳", "\\rhd");
        defineSymbol(math, ams, rel, "≂", "\\eqsim", true);
        defineSymbol(math, main, rel, "⋈", "\\Join");
        defineSymbol(math, ams, rel, "≑", "\\Doteq", true);
        defineSymbol(math, ams, bin, "∔", "\\dotplus", true);
        defineSymbol(math, ams, bin, "∖", "\\smallsetminus");
        defineSymbol(math, ams, bin, "⋒", "\\Cap", true);
        defineSymbol(math, ams, bin, "⋓", "\\Cup", true);
        defineSymbol(math, ams, bin, "⩞", "\\doublebarwedge", true);
        defineSymbol(math, ams, bin, "⊟", "\\boxminus", true);
        defineSymbol(math, ams, bin, "⊞", "\\boxplus", true);
        defineSymbol(math, ams, bin, "⋇", "\\divideontimes", true);
        defineSymbol(math, ams, bin, "⋉", "\\ltimes", true);
        defineSymbol(math, ams, bin, "⋊", "\\rtimes", true);
        defineSymbol(math, ams, bin, "⋋", "\\leftthreetimes", true);
        defineSymbol(math, ams, bin, "⋌", "\\rightthreetimes", true);
        defineSymbol(math, ams, bin, "⋏", "\\curlywedge", true);
        defineSymbol(math, ams, bin, "⋎", "\\curlyvee", true);
        defineSymbol(math, ams, bin, "⊝", "\\circleddash", true);
        defineSymbol(math, ams, bin, "⊛", "\\circledast", true);
        defineSymbol(math, ams, bin, "⋅", "\\centerdot");
        defineSymbol(math, ams, bin, "⊺", "\\intercal", true);
        defineSymbol(math, ams, bin, "⋒", "\\doublecap");
        defineSymbol(math, ams, bin, "⋓", "\\doublecup");
        defineSymbol(math, ams, bin, "⊠", "\\boxtimes", true);
        defineSymbol(math, ams, rel, "⇢", "\\dashrightarrow", true);
        defineSymbol(math, ams, rel, "⇠", "\\dashleftarrow", true);
        defineSymbol(math, ams, rel, "⇇", "\\leftleftarrows", true);
        defineSymbol(math, ams, rel, "⇆", "\\leftrightarrows", true);
        defineSymbol(math, ams, rel, "⇚", "\\Lleftarrow", true);
        defineSymbol(math, ams, rel, "↞", "\\twoheadleftarrow", true);
        defineSymbol(math, ams, rel, "↢", "\\leftarrowtail", true);
        defineSymbol(math, ams, rel, "↫", "\\looparrowleft", true);
        defineSymbol(math, ams, rel, "⇋", "\\leftrightharpoons", true);
        defineSymbol(math, ams, rel, "↶", "\\curvearrowleft", true);
        defineSymbol(math, ams, rel, "↺", "\\circlearrowleft", true);
        defineSymbol(math, ams, rel, "↰", "\\Lsh", true);
        defineSymbol(math, ams, rel, "⇈", "\\upuparrows", true);
        defineSymbol(math, ams, rel, "↿", "\\upharpoonleft", true);
        defineSymbol(math, ams, rel, "⇃", "\\downharpoonleft", true);
        defineSymbol(math, main, rel, "⊶", "\\origof", true);
        defineSymbol(math, main, rel, "⊷", "\\imageof", true);
        defineSymbol(math, ams, rel, "⊸", "\\multimap", true);
        defineSymbol(math, ams, rel, "↭", "\\leftrightsquigarrow", true);
        defineSymbol(math, ams, rel, "⇉", "\\rightrightarrows", true);
        defineSymbol(math, ams, rel, "⇄", "\\rightleftarrows", true);
        defineSymbol(math, ams, rel, "↠", "\\twoheadrightarrow", true);
        defineSymbol(math, ams, rel, "↣", "\\rightarrowtail", true);
        defineSymbol(math, ams, rel, "↬", "\\looparrowright", true);
        defineSymbol(math, ams, rel, "↷", "\\curvearrowright", true);
        defineSymbol(math, ams, rel, "↻", "\\circlearrowright", true);
        defineSymbol(math, ams, rel, "↱", "\\Rsh", true);
        defineSymbol(math, ams, rel, "⇊", "\\downdownarrows", true);
        defineSymbol(math, ams, rel, "↾", "\\upharpoonright", true);
        defineSymbol(math, ams, rel, "⇂", "\\downharpoonright", true);
        defineSymbol(math, ams, rel, "⇝", "\\rightsquigarrow", true);
        defineSymbol(math, ams, rel, "⇝", "\\leadsto");
        defineSymbol(math, ams, rel, "⇛", "\\Rrightarrow", true);
        defineSymbol(math, ams, rel, "↾", "\\restriction");
        defineSymbol(math, main, textord, "‘", "`");
        defineSymbol(math, main, textord, "$", "\\$");
        defineSymbol(text, main, textord, "$", "\\$");
        defineSymbol(text, main, textord, "$", "\\textdollar");
        defineSymbol(math, main, textord, "%", "\\%");
        defineSymbol(text, main, textord, "%", "\\%");
        defineSymbol(math, main, textord, "_", "\\_");
        defineSymbol(text, main, textord, "_", "\\_");
        defineSymbol(text, main, textord, "_", "\\textunderscore");
        defineSymbol(math, main, textord, "∠", "\\angle", true);
        defineSymbol(math, main, textord, "∞", "\\infty", true);
        defineSymbol(math, main, textord, "′", "\\prime");
        defineSymbol(math, main, textord, "△", "\\triangle");
        defineSymbol(math, main, textord, "Γ", "\\Gamma", true);
        defineSymbol(math, main, textord, "Δ", "\\Delta", true);
        defineSymbol(math, main, textord, "Θ", "\\Theta", true);
        defineSymbol(math, main, textord, "Λ", "\\Lambda", true);
        defineSymbol(math, main, textord, "Ξ", "\\Xi", true);
        defineSymbol(math, main, textord, "Π", "\\Pi", true);
        defineSymbol(math, main, textord, "Σ", "\\Sigma", true);
        defineSymbol(math, main, textord, "Υ", "\\Upsilon", true);
        defineSymbol(math, main, textord, "Φ", "\\Phi", true);
        defineSymbol(math, main, textord, "Ψ", "\\Psi", true);
        defineSymbol(math, main, textord, "Ω", "\\Omega", true);
        defineSymbol(math, main, textord, "A", "Α");
        defineSymbol(math, main, textord, "B", "Β");
        defineSymbol(math, main, textord, "E", "Ε");
        defineSymbol(math, main, textord, "Z", "Ζ");
        defineSymbol(math, main, textord, "H", "Η");
        defineSymbol(math, main, textord, "I", "Ι");
        defineSymbol(math, main, textord, "K", "Κ");
        defineSymbol(math, main, textord, "M", "Μ");
        defineSymbol(math, main, textord, "N", "Ν");
        defineSymbol(math, main, textord, "O", "Ο");
        defineSymbol(math, main, textord, "P", "Ρ");
        defineSymbol(math, main, textord, "T", "Τ");
        defineSymbol(math, main, textord, "X", "Χ");
        defineSymbol(math, main, textord, "¬", "\\neg", true);
        defineSymbol(math, main, textord, "¬", "\\lnot");
        defineSymbol(math, main, textord, "⊤", "\\top");
        defineSymbol(math, main, textord, "⊥", "\\bot");
        defineSymbol(math, main, textord, "∅", "\\emptyset");
        defineSymbol(math, ams, textord, "∅", "\\varnothing");
        defineSymbol(math, main, mathord, "α", "\\alpha", true);
        defineSymbol(math, main, mathord, "β", "\\beta", true);
        defineSymbol(math, main, mathord, "γ", "\\gamma", true);
        defineSymbol(math, main, mathord, "δ", "\\delta", true);
        defineSymbol(math, main, mathord, "ϵ", "\\epsilon", true);
        defineSymbol(math, main, mathord, "ζ", "\\zeta", true);
        defineSymbol(math, main, mathord, "η", "\\eta", true);
        defineSymbol(math, main, mathord, "θ", "\\theta", true);
        defineSymbol(math, main, mathord, "ι", "\\iota", true);
        defineSymbol(math, main, mathord, "κ", "\\kappa", true);
        defineSymbol(math, main, mathord, "λ", "\\lambda", true);
        defineSymbol(math, main, mathord, "μ", "\\mu", true);
        defineSymbol(math, main, mathord, "ν", "\\nu", true);
        defineSymbol(math, main, mathord, "ξ", "\\xi", true);
        defineSymbol(math, main, mathord, "ο", "\\omicron", true);
        defineSymbol(math, main, mathord, "π", "\\pi", true);
        defineSymbol(math, main, mathord, "ρ", "\\rho", true);
        defineSymbol(math, main, mathord, "σ", "\\sigma", true);
        defineSymbol(math, main, mathord, "τ", "\\tau", true);
        defineSymbol(math, main, mathord, "υ", "\\upsilon", true);
        defineSymbol(math, main, mathord, "ϕ", "\\phi", true);
        defineSymbol(math, main, mathord, "χ", "\\chi", true);
        defineSymbol(math, main, mathord, "ψ", "\\psi", true);
        defineSymbol(math, main, mathord, "ω", "\\omega", true);
        defineSymbol(math, main, mathord, "ε", "\\varepsilon", true);
        defineSymbol(math, main, mathord, "ϑ", "\\vartheta", true);
        defineSymbol(math, main, mathord, "ϖ", "\\varpi", true);
        defineSymbol(math, main, mathord, "ϱ", "\\varrho", true);
        defineSymbol(math, main, mathord, "ς", "\\varsigma", true);
        defineSymbol(math, main, mathord, "φ", "\\varphi", true);
        defineSymbol(math, main, bin, "∗", "*", true);
        defineSymbol(math, main, bin, "+", "+");
        defineSymbol(math, main, bin, "−", "-", true);
        defineSymbol(math, main, bin, "⋅", "\\cdot", true);
        defineSymbol(math, main, bin, "∘", "\\circ", true);
        defineSymbol(math, main, bin, "÷", "\\div", true);
        defineSymbol(math, main, bin, "±", "\\pm", true);
        defineSymbol(math, main, bin, "×", "\\times", true);
        defineSymbol(math, main, bin, "∩", "\\cap", true);
        defineSymbol(math, main, bin, "∪", "\\cup", true);
        defineSymbol(math, main, bin, "∖", "\\setminus", true);
        defineSymbol(math, main, bin, "∧", "\\land");
        defineSymbol(math, main, bin, "∨", "\\lor");
        defineSymbol(math, main, bin, "∧", "\\wedge", true);
        defineSymbol(math, main, bin, "∨", "\\vee", true);
        defineSymbol(math, main, textord, "√", "\\surd");
        defineSymbol(math, main, open, "⟨", "\\langle", true);
        defineSymbol(math, main, open, "∣", "\\lvert");
        defineSymbol(math, main, open, "∥", "\\lVert");
        defineSymbol(math, main, close, "?", "?");
        defineSymbol(math, main, close, "!", "!");
        defineSymbol(math, main, close, "⟩", "\\rangle", true);
        defineSymbol(math, main, close, "∣", "\\rvert");
        defineSymbol(math, main, close, "∥", "\\rVert");
        defineSymbol(math, main, rel, "=", "=");
        defineSymbol(math, main, rel, ":", ":");
        defineSymbol(math, main, rel, "≈", "\\approx", true);
        defineSymbol(math, main, rel, "≅", "\\cong", true);
        defineSymbol(math, main, rel, "≥", "\\ge");
        defineSymbol(math, main, rel, "≥", "\\geq", true);
        defineSymbol(math, main, rel, "←", "\\gets");
        defineSymbol(math, main, rel, ">", "\\gt", true);
        defineSymbol(math, main, rel, "∈", "\\in", true);
        defineSymbol(math, main, rel, "", "\\@not");
        defineSymbol(math, main, rel, "⊂", "\\subset", true);
        defineSymbol(math, main, rel, "⊃", "\\supset", true);
        defineSymbol(math, main, rel, "⊆", "\\subseteq", true);
        defineSymbol(math, main, rel, "⊇", "\\supseteq", true);
        defineSymbol(math, ams, rel, "⊈", "\\nsubseteq", true);
        defineSymbol(math, ams, rel, "⊉", "\\nsupseteq", true);
        defineSymbol(math, main, rel, "⊨", "\\models");
        defineSymbol(math, main, rel, "←", "\\leftarrow", true);
        defineSymbol(math, main, rel, "≤", "\\le");
        defineSymbol(math, main, rel, "≤", "\\leq", true);
        defineSymbol(math, main, rel, "<", "\\lt", true);
        defineSymbol(math, main, rel, "→", "\\rightarrow", true);
        defineSymbol(math, main, rel, "→", "\\to");
        defineSymbol(math, ams, rel, "≱", "\\ngeq", true);
        defineSymbol(math, ams, rel, "≰", "\\nleq", true);
        defineSymbol(math, main, spacing, "\xA0", "\\ ");
        defineSymbol(math, main, spacing, "\xA0", "\\space");
        defineSymbol(math, main, spacing, "\xA0", "\\nobreakspace");
        defineSymbol(text, main, spacing, "\xA0", "\\ ");
        defineSymbol(text, main, spacing, "\xA0", " ");
        defineSymbol(text, main, spacing, "\xA0", "\\space");
        defineSymbol(text, main, spacing, "\xA0", "\\nobreakspace");
        defineSymbol(math, main, spacing, "", "\\nobreak");
        defineSymbol(math, main, spacing, "", "\\allowbreak");
        defineSymbol(math, main, punct, ",", ",");
        defineSymbol(math, main, punct, ";", ";");
        defineSymbol(math, ams, bin, "⊼", "\\barwedge", true);
        defineSymbol(math, ams, bin, "⊻", "\\veebar", true);
        defineSymbol(math, main, bin, "⊙", "\\odot", true);
        defineSymbol(math, main, bin, "⊕", "\\oplus", true);
        defineSymbol(math, main, bin, "⊗", "\\otimes", true);
        defineSymbol(math, main, textord, "∂", "\\partial", true);
        defineSymbol(math, main, bin, "⊘", "\\oslash", true);
        defineSymbol(math, ams, bin, "⊚", "\\circledcirc", true);
        defineSymbol(math, ams, bin, "⊡", "\\boxdot", true);
        defineSymbol(math, main, bin, "△", "\\bigtriangleup");
        defineSymbol(math, main, bin, "▽", "\\bigtriangledown");
        defineSymbol(math, main, bin, "†", "\\dagger");
        defineSymbol(math, main, bin, "⋄", "\\diamond");
        defineSymbol(math, main, bin, "⋆", "\\star");
        defineSymbol(math, main, bin, "◃", "\\triangleleft");
        defineSymbol(math, main, bin, "▹", "\\triangleright");
        defineSymbol(math, main, open, "{", "\\{");
        defineSymbol(text, main, textord, "{", "\\{");
        defineSymbol(text, main, textord, "{", "\\textbraceleft");
        defineSymbol(math, main, close, "}", "\\}");
        defineSymbol(text, main, textord, "}", "\\}");
        defineSymbol(text, main, textord, "}", "\\textbraceright");
        defineSymbol(math, main, open, "{", "\\lbrace");
        defineSymbol(math, main, close, "}", "\\rbrace");
        defineSymbol(math, main, open, "[", "\\lbrack", true);
        defineSymbol(text, main, textord, "[", "\\lbrack", true);
        defineSymbol(math, main, close, "]", "\\rbrack", true);
        defineSymbol(text, main, textord, "]", "\\rbrack", true);
        defineSymbol(math, main, open, "(", "\\lparen", true);
        defineSymbol(math, main, close, ")", "\\rparen", true);
        defineSymbol(text, main, textord, "<", "\\textless", true);
        defineSymbol(text, main, textord, ">", "\\textgreater", true);
        defineSymbol(math, main, open, "⌊", "\\lfloor", true);
        defineSymbol(math, main, close, "⌋", "\\rfloor", true);
        defineSymbol(math, main, open, "⌈", "\\lceil", true);
        defineSymbol(math, main, close, "⌉", "\\rceil", true);
        defineSymbol(math, main, textord, "\\", "\\backslash");
        defineSymbol(math, main, textord, "∣", "|");
        defineSymbol(math, main, textord, "∣", "\\vert");
        defineSymbol(text, main, textord, "|", "\\textbar", true);
        defineSymbol(math, main, textord, "∥", "\\|");
        defineSymbol(math, main, textord, "∥", "\\Vert");
        defineSymbol(text, main, textord, "∥", "\\textbardbl");
        defineSymbol(text, main, textord, "~", "\\textasciitilde");
        defineSymbol(text, main, textord, "\\", "\\textbackslash");
        defineSymbol(text, main, textord, "^", "\\textasciicircum");
        defineSymbol(math, main, rel, "↑", "\\uparrow", true);
        defineSymbol(math, main, rel, "⇑", "\\Uparrow", true);
        defineSymbol(math, main, rel, "↓", "\\downarrow", true);
        defineSymbol(math, main, rel, "⇓", "\\Downarrow", true);
        defineSymbol(math, main, rel, "↕", "\\updownarrow", true);
        defineSymbol(math, main, rel, "⇕", "\\Updownarrow", true);
        defineSymbol(math, main, op, "∐", "\\coprod");
        defineSymbol(math, main, op, "⋁", "\\bigvee");
        defineSymbol(math, main, op, "⋀", "\\bigwedge");
        defineSymbol(math, main, op, "⨄", "\\biguplus");
        defineSymbol(math, main, op, "⋂", "\\bigcap");
        defineSymbol(math, main, op, "⋃", "\\bigcup");
        defineSymbol(math, main, op, "∫", "\\int");
        defineSymbol(math, main, op, "∫", "\\intop");
        defineSymbol(math, main, op, "∬", "\\iint");
        defineSymbol(math, main, op, "∭", "\\iiint");
        defineSymbol(math, main, op, "∏", "\\prod");
        defineSymbol(math, main, op, "∑", "\\sum");
        defineSymbol(math, main, op, "⨂", "\\bigotimes");
        defineSymbol(math, main, op, "⨁", "\\bigoplus");
        defineSymbol(math, main, op, "⨀", "\\bigodot");
        defineSymbol(math, main, op, "∮", "\\oint");
        defineSymbol(math, main, op, "∯", "\\oiint");
        defineSymbol(math, main, op, "∰", "\\oiiint");
        defineSymbol(math, main, op, "⨆", "\\bigsqcup");
        defineSymbol(math, main, op, "∫", "\\smallint");
        defineSymbol(text, main, inner, "…", "\\textellipsis");
        defineSymbol(math, main, inner, "…", "\\mathellipsis");
        defineSymbol(text, main, inner, "…", "\\ldots", true);
        defineSymbol(math, main, inner, "…", "\\ldots", true);
        defineSymbol(math, main, inner, "⋯", "\\@cdots", true);
        defineSymbol(math, main, inner, "⋱", "\\ddots", true);
        defineSymbol(math, main, textord, "⋮", "\\varvdots");
        defineSymbol(text, main, textord, "⋮", "\\varvdots");
        defineSymbol(math, main, accent, "ˊ", "\\acute");
        defineSymbol(math, main, accent, "ˋ", "\\grave");
        defineSymbol(math, main, accent, "¨", "\\ddot");
        defineSymbol(math, main, accent, "~", "\\tilde");
        defineSymbol(math, main, accent, "ˉ", "\\bar");
        defineSymbol(math, main, accent, "˘", "\\breve");
        defineSymbol(math, main, accent, "ˇ", "\\check");
        defineSymbol(math, main, accent, "^", "\\hat");
        defineSymbol(math, main, accent, "⃗", "\\vec");
        defineSymbol(math, main, accent, "˙", "\\dot");
        defineSymbol(math, main, accent, "˚", "\\mathring");
        defineSymbol(math, main, mathord, "", "\\@imath");
        defineSymbol(math, main, mathord, "", "\\@jmath");
        defineSymbol(math, main, textord, "ı", "ı");
        defineSymbol(math, main, textord, "ȷ", "ȷ");
        defineSymbol(text, main, textord, "ı", "\\i", true);
        defineSymbol(text, main, textord, "ȷ", "\\j", true);
        defineSymbol(text, main, textord, "ß", "\\ss", true);
        defineSymbol(text, main, textord, "æ", "\\ae", true);
        defineSymbol(text, main, textord, "œ", "\\oe", true);
        defineSymbol(text, main, textord, "ø", "\\o", true);
        defineSymbol(text, main, textord, "Æ", "\\AE", true);
        defineSymbol(text, main, textord, "Œ", "\\OE", true);
        defineSymbol(text, main, textord, "Ø", "\\O", true);
        defineSymbol(text, main, accent, "ˊ", "\\'");
        defineSymbol(text, main, accent, "ˋ", "\\`");
        defineSymbol(text, main, accent, "ˆ", "\\^");
        defineSymbol(text, main, accent, "˜", "\\~");
        defineSymbol(text, main, accent, "ˉ", "\\=");
        defineSymbol(text, main, accent, "˘", "\\u");
        defineSymbol(text, main, accent, "˙", "\\.");
        defineSymbol(text, main, accent, "¸", "\\c");
        defineSymbol(text, main, accent, "˚", "\\r");
        defineSymbol(text, main, accent, "ˇ", "\\v");
        defineSymbol(text, main, accent, "¨", "\\\"");
        defineSymbol(text, main, accent, "˝", "\\H");
        defineSymbol(text, main, accent, "◯", "\\textcircled");
        ligatures = {
          "--": true,
          "---": true,
          "``": true,
          "''": true
        };
        defineSymbol(text, main, textord, "–", "--", true);
        defineSymbol(text, main, textord, "–", "\\textendash");
        defineSymbol(text, main, textord, "—", "---", true);
        defineSymbol(text, main, textord, "—", "\\textemdash");
        defineSymbol(text, main, textord, "‘", "`", true);
        defineSymbol(text, main, textord, "‘", "\\textquoteleft");
        defineSymbol(text, main, textord, "’", "'", true);
        defineSymbol(text, main, textord, "’", "\\textquoteright");
        defineSymbol(text, main, textord, "“", "``", true);
        defineSymbol(text, main, textord, "“", "\\textquotedblleft");
        defineSymbol(text, main, textord, "”", "''", true);
        defineSymbol(text, main, textord, "”", "\\textquotedblright");
        defineSymbol(math, main, textord, "°", "\\degree", true);
        defineSymbol(text, main, textord, "°", "\\degree");
        defineSymbol(text, main, textord, "°", "\\textdegree", true);
        defineSymbol(math, main, textord, "£", "\\pounds");
        defineSymbol(math, main, textord, "£", "\\mathsterling", true);
        defineSymbol(text, main, textord, "£", "\\pounds");
        defineSymbol(text, main, textord, "£", "\\textsterling", true);
        defineSymbol(math, ams, textord, "✠", "\\maltese");
        defineSymbol(text, ams, textord, "✠", "\\maltese");
        mathTextSymbols = "0123456789/@.\"";
        for (i = 0; i < mathTextSymbols.length; i++) {
          ch = mathTextSymbols.charAt(i);
          defineSymbol(math, main, textord, ch, ch);
        }
        textSymbols = "0123456789!@*()-=+\";:?/.,";
        for (_i = 0; _i < textSymbols.length; _i++) {
          _ch = textSymbols.charAt(_i);
          defineSymbol(text, main, textord, _ch, _ch);
        }
        letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
        for (_i2 = 0; _i2 < letters.length; _i2++) {
          _ch2 = letters.charAt(_i2);
          defineSymbol(math, main, mathord, _ch2, _ch2);
          defineSymbol(text, main, textord, _ch2, _ch2);
        }
        defineSymbol(math, ams, textord, "C", "ℂ");
        defineSymbol(text, ams, textord, "C", "ℂ");
        defineSymbol(math, ams, textord, "H", "ℍ");
        defineSymbol(text, ams, textord, "H", "ℍ");
        defineSymbol(math, ams, textord, "N", "ℕ");
        defineSymbol(text, ams, textord, "N", "ℕ");
        defineSymbol(math, ams, textord, "P", "ℙ");
        defineSymbol(text, ams, textord, "P", "ℙ");
        defineSymbol(math, ams, textord, "Q", "ℚ");
        defineSymbol(text, ams, textord, "Q", "ℚ");
        defineSymbol(math, ams, textord, "R", "ℝ");
        defineSymbol(text, ams, textord, "R", "ℝ");
        defineSymbol(math, ams, textord, "Z", "ℤ");
        defineSymbol(text, ams, textord, "Z", "ℤ");
        defineSymbol(math, main, mathord, "h", "ℎ");
        defineSymbol(text, main, mathord, "h", "ℎ");
        for (_i3 = 0; _i3 < letters.length; _i3++) {
          _ch3 = letters.charAt(_i3);
          wideChar = String.fromCharCode(55349, 56320 + _i3);
          defineSymbol(math, main, mathord, _ch3, wideChar);
          defineSymbol(text, main, textord, _ch3, wideChar);
          wideChar = String.fromCharCode(55349, 56372 + _i3);
          defineSymbol(math, main, mathord, _ch3, wideChar);
          defineSymbol(text, main, textord, _ch3, wideChar);
          wideChar = String.fromCharCode(55349, 56424 + _i3);
          defineSymbol(math, main, mathord, _ch3, wideChar);
          defineSymbol(text, main, textord, _ch3, wideChar);
          wideChar = String.fromCharCode(55349, 56580 + _i3);
          defineSymbol(math, main, mathord, _ch3, wideChar);
          defineSymbol(text, main, textord, _ch3, wideChar);
          wideChar = String.fromCharCode(55349, 56684 + _i3);
          defineSymbol(math, main, mathord, _ch3, wideChar);
          defineSymbol(text, main, textord, _ch3, wideChar);
          wideChar = String.fromCharCode(55349, 56736 + _i3);
          defineSymbol(math, main, mathord, _ch3, wideChar);
          defineSymbol(text, main, textord, _ch3, wideChar);
          wideChar = String.fromCharCode(55349, 56788 + _i3);
          defineSymbol(math, main, mathord, _ch3, wideChar);
          defineSymbol(text, main, textord, _ch3, wideChar);
          wideChar = String.fromCharCode(55349, 56840 + _i3);
          defineSymbol(math, main, mathord, _ch3, wideChar);
          defineSymbol(text, main, textord, _ch3, wideChar);
          wideChar = String.fromCharCode(55349, 56944 + _i3);
          defineSymbol(math, main, mathord, _ch3, wideChar);
          defineSymbol(text, main, textord, _ch3, wideChar);
          if (_i3 < 26) {
            wideChar = String.fromCharCode(55349, 56632 + _i3);
            defineSymbol(math, main, mathord, _ch3, wideChar);
            defineSymbol(text, main, textord, _ch3, wideChar);
            wideChar = String.fromCharCode(55349, 56476 + _i3);
            defineSymbol(math, main, mathord, _ch3, wideChar);
            defineSymbol(text, main, textord, _ch3, wideChar);
          }
        }
        wideChar = String.fromCharCode(55349, 56668);
        defineSymbol(math, main, mathord, "k", wideChar);
        defineSymbol(text, main, textord, "k", wideChar);
        for (_i4 = 0; _i4 < 10; _i4++) {
          _ch4 = _i4.toString();
          wideChar = String.fromCharCode(55349, 57294 + _i4);
          defineSymbol(math, main, mathord, _ch4, wideChar);
          defineSymbol(text, main, textord, _ch4, wideChar);
          wideChar = String.fromCharCode(55349, 57314 + _i4);
          defineSymbol(math, main, mathord, _ch4, wideChar);
          defineSymbol(text, main, textord, _ch4, wideChar);
          wideChar = String.fromCharCode(55349, 57324 + _i4);
          defineSymbol(math, main, mathord, _ch4, wideChar);
          defineSymbol(text, main, textord, _ch4, wideChar);
          wideChar = String.fromCharCode(55349, 57334 + _i4);
          defineSymbol(math, main, mathord, _ch4, wideChar);
          defineSymbol(text, main, textord, _ch4, wideChar);
        }
        extraLatin = "ÐÞþ";
        for (_i5 = 0; _i5 < extraLatin.length; _i5++) {
          _ch5 = extraLatin.charAt(_i5);
          defineSymbol(math, main, mathord, _ch5, _ch5);
          defineSymbol(text, main, textord, _ch5, _ch5);
        }
        /**
        * This file provides support for Unicode range U+1D400 to U+1D7FF,
        * Mathematical Alphanumeric Symbols.
        *
        * Function wideCharacterFont takes a wide character as input and returns
        * the font information necessary to render it properly.
        */
        boldUpright = {
          mathClass: "mathbf",
          textClass: "textbf",
          font: "Main-Bold"
        };
        italic = {
          mathClass: "mathnormal",
          textClass: "textit",
          font: "Math-Italic"
        };
        boldItalic = {
          mathClass: "boldsymbol",
          textClass: "boldsymbol",
          font: "Main-BoldItalic"
        };
        script = {
          mathClass: "mathscr",
          textClass: "textscr",
          font: "Script-Regular"
        };
        noFont = {
          mathClass: "",
          textClass: "",
          font: ""
        };
        fraktur = {
          mathClass: "mathfrak",
          textClass: "textfrak",
          font: "Fraktur-Regular"
        };
        doubleStruck = {
          mathClass: "mathbb",
          textClass: "textbb",
          font: "AMS-Regular"
        };
        boldFraktur = {
          mathClass: "mathboldfrak",
          textClass: "textboldfrak",
          font: "Fraktur-Regular"
        };
        sansSerif = {
          mathClass: "mathsf",
          textClass: "textsf",
          font: "SansSerif-Regular"
        };
        boldSansSerif = {
          mathClass: "mathboldsf",
          textClass: "textboldsf",
          font: "SansSerif-Bold"
        };
        italicSansSerif = {
          mathClass: "mathitsf",
          textClass: "textitsf",
          font: "SansSerif-Italic"
        };
        monospace = {
          mathClass: "mathtt",
          textClass: "texttt",
          font: "Typewriter-Regular"
        };
        /**
        * Data below is from https://www.unicode.org/charts/PDF/U1D400.pdf
        * That document sorts characters into groups by font type, say bold or italic.
        *
        * In the arrays below, each object consists of three properties:
        *      * The CSS class of that group when in math mode.
        *      * The CSS class of that group when in text mode.
        *      * The font name, so that KaTeX can get font metrics.
        */
        wideLatinLetterData = [boldUpright, boldUpright, italic, italic, boldItalic, boldItalic, script, noFont, noFont, noFont, fraktur, fraktur, doubleStruck, doubleStruck, boldFraktur, boldFraktur, sansSerif, sansSerif, boldSansSerif, boldSansSerif, italicSansSerif, italicSansSerif, noFont, noFont, monospace, monospace];
        wideNumeralData = [boldUpright, noFont, sansSerif, boldSansSerif, monospace];
        wideCharacterFont = function wideCharacterFont(wideChar) {
          var H = wideChar.charCodeAt(0);
          var L = wideChar.charCodeAt(1);
          var codePoint = (H - 55296) * 1024 + (L - 56320) + 65536;
          if (119808 <= codePoint && codePoint < 120484) return wideLatinLetterData[Math.floor((codePoint - 119808) / 26)];else if (120782 <= codePoint && codePoint <= 120831) return wideNumeralData[Math.floor((codePoint - 120782) / 10)];else if (codePoint === 120485 || codePoint === 120486) return wideLatinLetterData[0];else if (120486 < codePoint && codePoint < 120782) return noFont;else throw new ParseError("Unsupported character: " + wideChar);
        };
        lookupSymbol = function lookupSymbol(value, fontName, mode) {
          if (symbols[mode][value]) {
            var replacement = symbols[mode][value].replace;
            if (replacement) value = replacement;
          }
          return {
            value: value,
            metrics: getCharacterMetrics(value, fontName, mode)
          };
        };
        /**
        * Makes a symbolNode after translation via the list of symbols in symbols.js.
        * Correctly pulls out metrics for the character, and optionally takes a list of
        * classes to be attached to the node.
        *
        * TODO: make argument order closer to makeSpan
        * TODO: add a separate argument for math class (e.g. `mop`, `mbin`), which
        * should if present come first in `classes`.
        */
        makeSymbol = function makeSymbol(value, fontName, mode, options, classes) {
          var lookup = lookupSymbol(value, fontName, mode);
          var metrics = lookup.metrics;
          value = lookup.value;
          var symbolNode;
          if (metrics) {
            var italic = metrics.italic;
            if (mode === "text" || options && options.font === "mathit") italic = 0;
            symbolNode = new SymbolNode(value, metrics.height, metrics.depth, italic, metrics.skew, metrics.width, classes);
          } else {
            handleStrict({
              strict: options.strict,
              errorCode: "symbolNotInFont",
              errorMsg: "No character metrics for '" + value + "' in style '" + fontName + "' and mode '" + mode + "'",
              report: true
            });
            symbolNode = new SymbolNode(value, 0, 0, 0, 0, 0, classes);
          }
          symbolNode.maxFontSize = options.sizeMultiplier;
          if (options.style.isTight()) symbolNode.classes.push("mtight");
          var color = options.getColor();
          if (color) symbolNode.style.color = color;
          return symbolNode;
        };
        /**
        * Makes a symbol in Main-Regular or AMS-Regular.
        * Used for rel, bin, open, close, inner, and punct.
        */
        mathsym = function mathsym(value, mode, options, classes) {
          if (classes === void 0) classes = [];
          if (options.font === "boldsymbol" && lookupSymbol(value, "Main-Bold", mode).metrics) return makeSymbol(value, "Main-Bold", mode, options, classes.concat(["mathbf"]));else if (value === "\\" || symbols[mode][value].font === "main") return makeSymbol(value, "Main-Regular", mode, options, classes);else return makeSymbol(value, "AMS-Regular", mode, options, classes.concat(["amsrm"]));
        };
        /**
        * Determines which of the two font names (Main-Bold and Math-BoldItalic) and
        * corresponding style tags (mathbf or boldsymbol) to use for font "boldsymbol",
        * depending on the symbol.  Use this function instead of fontMap for font
        * "boldsymbol".
        */
        boldSymbol = function boldSymbol(value, mode, type) {
          if (type !== "textord" && lookupSymbol(value, "Math-BoldItalic", mode).metrics) return {
            fontName: "Math-BoldItalic",
            fontClass: "boldsymbol"
          };else return {
            fontName: "Main-Bold",
            fontClass: "mathbf"
          };
        };
        /**
        * Makes either a mathord or textord in the correct font and color.
        */
        makeOrd = function makeOrd(group, options) {
          var type = group.type === "mathord" ? "mathord" : "textord";
          var mode = group.mode;
          var text = group.text;
          var classes = ["mord"];
          var font = options.font,
            fontFamily = options.fontFamily,
            fontWeight = options.fontWeight,
            fontShape = options.fontShape;
          var useFont = mode === "math" || mode === "text" && !!font;
          var fontOrFamily = useFont ? font : fontFamily;
          var wideFontName = "";
          var wideFontClass = "";
          if (text.charCodeAt(0) === 55349) {
            var wideCharData = wideCharacterFont(text);
            wideFontName = wideCharData.font;
            wideFontClass = wideCharData[mode + "Class"];
          }
          if (wideFontName) return makeSymbol(text, wideFontName, mode, options, classes.concat(wideFontClass));else if (fontOrFamily) {
            var fontName;
            var fontClasses;
            if (fontOrFamily === "boldsymbol") {
              var fontData = boldSymbol(text, mode, type);
              fontName = fontData.fontName;
              fontClasses = [fontData.fontClass];
            } else if (useFont) {
              fontName = fontMap[font].fontName;
              fontClasses = [font];
            } else {
              fontName = retrieveTextFontName(fontFamily, fontWeight, fontShape);
              fontClasses = [fontFamily, fontWeight, fontShape];
            }
            if (lookupSymbol(text, fontName, mode).metrics) return makeSymbol(text, fontName, mode, options, classes.concat(fontClasses));else if (Object.prototype.hasOwnProperty.call(ligatures, text) && fontName.slice(0, 10) === "Typewriter") {
              var parts = [];
              for (var i = 0; i < text.length; i++) parts.push(makeSymbol(text[i], fontName, mode, options, classes.concat(fontClasses)));
              return makeFragment(parts);
            }
          }
          if (type === "mathord") return makeSymbol(text, "Math-Italic", mode, options, classes.concat(["mathnormal"]));else if (type === "textord") {
            var _font = symbols[mode][text] && symbols[mode][text].font;
            if (_font === "ams") return makeSymbol(text, retrieveTextFontName("amsrm", fontWeight, fontShape), mode, options, classes.concat("amsrm", fontWeight, fontShape));else if (_font === "main" || !_font) return makeSymbol(text, retrieveTextFontName("textrm", fontWeight, fontShape), mode, options, classes.concat(fontWeight, fontShape));else {
              var _fontName3 = retrieveTextFontName(_font, fontWeight, fontShape);
              return makeSymbol(text, _fontName3, mode, options, classes.concat(_fontName3, fontWeight, fontShape));
            }
          } else throw new Error("unexpected type: " + type + " in makeOrd");
        };
        /**
        * Returns true if subsequent symbolNodes have the same classes, skew, maxFont,
        * and styles. For mathnormal text, the left node must also have zero italic
        * correction so we don't lose spacing between combined glyphs.
        */
        canCombine = function canCombine(prev, next) {
          if (createClass(prev.classes) !== createClass(next.classes) || prev.skew !== next.skew || prev.maxFontSize !== next.maxFontSize || prev.italic !== 0 && prev.hasClass("mathnormal")) return false;
          if (prev.classes.length === 1) {
            var cls = prev.classes[0];
            if (cls === "mbin" || cls === "mord") return false;
          }
          for (var _i13 = 0, _Object$keys0 = Object.keys(prev.style); _i13 < _Object$keys0.length; _i13++) {
            var key = _Object$keys0[_i13];
            if (prev.style[key] !== next.style[key]) return false;
          }
          for (var _i14 = 0, _Object$keys1 = Object.keys(next.style); _i14 < _Object$keys1.length; _i14++) {
            var _key = _Object$keys1[_i14];
            if (prev.style[_key] !== next.style[_key]) return false;
          }
          return true;
        };
        /**
        * Combine consecutive domTree.symbolNodes into a single symbolNode.
        * Note: this function mutates the argument.
        */
        tryCombineChars = function tryCombineChars(chars) {
          for (var i = 0; i < chars.length - 1; i++) {
            var prev = chars[i];
            var next = chars[i + 1];
            if (prev instanceof SymbolNode && next instanceof SymbolNode && canCombine(prev, next)) {
              prev.text += next.text;
              prev.height = Math.max(prev.height, next.height);
              prev.depth = Math.max(prev.depth, next.depth);
              prev.italic = next.italic;
              chars.splice(i + 1, 1);
              i--;
            }
          }
          return chars;
        };
        /**
        * Calculate the height, depth, and maxFontSize of an element based on its
        * children.
        */
        sizeElementFromChildren = function sizeElementFromChildren(elem) {
          var height = 0;
          var depth = 0;
          var maxFontSize = 0;
          for (var i = 0; i < elem.children.length; i++) {
            var child = elem.children[i];
            if (child.height > height) height = child.height;
            if (child.depth > depth) depth = child.depth;
            if (child.maxFontSize > maxFontSize) maxFontSize = child.maxFontSize;
          }
          elem.height = height;
          elem.depth = depth;
          elem.maxFontSize = maxFontSize;
        };
        /**
        * Makes a span with the given list of classes, list of children, and options.
        *
        * TODO(#953): Ensure that `options` is always provided (currently some call
        * sites don't pass it) and make the type below mandatory.
        * TODO: add a separate argument for math class (e.g. `mop`, `mbin`), which
        * should if present come first in `classes`.
        */
        makeSpan = function makeSpan(classes, children, options, style) {
          var span = new Span(classes, children, options, style);
          sizeElementFromChildren(span);
          return span;
        };
        makeSvgSpan = function makeSvgSpan(classes, children, options, style) {
          return new Span(classes, children, options, style);
        };
        makeLineSpan = function makeLineSpan(className, options, thickness) {
          var line = makeSpan([className], [], options);
          line.height = Math.max(thickness || options.fontMetrics().defaultRuleThickness, options.minRuleThickness);
          line.style.borderBottomWidth = makeEm(line.height);
          line.maxFontSize = 1;
          return line;
        };
        /**
        * Makes an anchor with the given href, list of classes, list of children,
        * and options.
        */
        makeAnchor = function makeAnchor(href, classes, children, options) {
          var anchor = new Anchor(href, classes, children, options);
          sizeElementFromChildren(anchor);
          return anchor;
        };
        /**
        * Makes a document fragment with the given list of children.
        */
        makeFragment = function makeFragment(children) {
          var fragment = new DocumentFragment(children);
          sizeElementFromChildren(fragment);
          return fragment;
        };
        /**
        * Wraps group in a span if it's a document fragment, allowing to apply classes
        * and styles
        */
        wrapFragment = function wrapFragment(group, options) {
          if (group instanceof DocumentFragment) return makeSpan([], [group], options);
          return group;
        };
        getVListChildrenAndDepth = function getVListChildrenAndDepth(params) {
          if (params.positionType === "individualShift") {
            var oldChildren = params.children;
            var children = [oldChildren[0]];
            var _depth = -oldChildren[0].shift - oldChildren[0].elem.depth;
            var currPos = _depth;
            for (var i = 1; i < oldChildren.length; i++) {
              var diff = -oldChildren[i].shift - currPos - oldChildren[i].elem.depth;
              var size = diff - (oldChildren[i - 1].elem.height + oldChildren[i - 1].elem.depth);
              currPos = currPos + diff;
              children.push({
                type: "kern",
                size: size
              });
              children.push(oldChildren[i]);
            }
            return {
              children: children,
              depth: _depth
            };
          }
          var depth;
          if (params.positionType === "top") {
            var bottom = params.positionData;
            for (var _i = 0; _i < params.children.length; _i++) {
              var child = params.children[_i];
              bottom -= child.type === "kern" ? child.size : child.elem.height + child.elem.depth;
            }
            depth = bottom;
          } else if (params.positionType === "bottom") depth = -params.positionData;else {
            var firstChild = params.children[0];
            if (firstChild.type !== "elem") throw new Error("First child must have type \"elem\".");
            if (params.positionType === "shift") depth = -firstChild.elem.depth - params.positionData;else if (params.positionType === "firstBaseline") depth = -firstChild.elem.depth;else throw new Error("Invalid positionType " + params.positionType + ".");
          }
          return {
            children: params.children,
            depth: depth
          };
        };
        /**
        * Makes a vertical list by stacking elements and kerns on top of each other.
        * Allows for many different ways of specifying the positioning method.
        *
        * See VListParam documentation above.
        */
        makeVList = function makeVList(params, options) {
          var _getVListChildrenAndD = getVListChildrenAndDepth(params),
            children = _getVListChildrenAndD.children,
            depth = _getVListChildrenAndD.depth;
          var pstrutSize = 0;
          for (var i = 0; i < children.length; i++) {
            var child = children[i];
            if (child.type === "elem") {
              var elem = child.elem;
              pstrutSize = Math.max(pstrutSize, elem.maxFontSize, elem.height);
            }
          }
          pstrutSize += 2;
          var pstrut = makeSpan(["pstrut"], []);
          pstrut.style.height = makeEm(pstrutSize);
          var realChildren = [];
          var minPos = depth;
          var maxPos = depth;
          var currPos = depth;
          for (var _i2 = 0; _i2 < children.length; _i2++) {
            var _child = children[_i2];
            if (_child.type === "kern") currPos += _child.size;else {
              var _elem = _child.elem;
              var classes = _child.wrapperClasses || [];
              var style = _child.wrapperStyle || {};
              var childWrap = makeSpan(classes, [pstrut, _elem], void 0, style);
              childWrap.style.top = makeEm(-pstrutSize - currPos - _elem.depth);
              if (_child.marginLeft) childWrap.style.marginLeft = _child.marginLeft;
              if (_child.marginRight) childWrap.style.marginRight = _child.marginRight;
              realChildren.push(childWrap);
              currPos += _elem.height + _elem.depth;
            }
            minPos = Math.min(minPos, currPos);
            maxPos = Math.max(maxPos, currPos);
          }
          var vlist = makeSpan(["vlist"], realChildren);
          vlist.style.height = makeEm(maxPos);
          var rows;
          if (minPos < 0) {
            var depthStrut = makeSpan(["vlist"], [makeSpan([], [])]);
            depthStrut.style.height = makeEm(-minPos);
            rows = [makeSpan(["vlist-r"], [vlist, makeSpan(["vlist-s"], [new SymbolNode("​")])]), makeSpan(["vlist-r"], [depthStrut])];
          } else rows = [makeSpan(["vlist-r"], [vlist])];
          var vtable = makeSpan(["vlist-t"], rows);
          if (rows.length === 2) vtable.classes.push("vlist-t2");
          vtable.height = maxPos;
          vtable.depth = -minPos;
          return vtable;
        };
        makeGlue = function makeGlue(measurement, options) {
          var rule = makeSpan(["mspace"], [], options);
          var size = calculateSize(measurement, options);
          rule.style.marginRight = makeEm(size);
          return rule;
        };
        retrieveTextFontName = function retrieveTextFontName(fontFamily, fontWeight, fontShape) {
          var baseFontName;
          var fontStylesName;
          switch (fontFamily) {
            case "amsrm":
              baseFontName = "AMS";
              break;
            case "textrm":
              baseFontName = "Main";
              break;
            case "textsf":
              baseFontName = "SansSerif";
              break;
            case "texttt":
              baseFontName = "Typewriter";
              break;
            default:
              baseFontName = fontFamily;
          }
          if (fontWeight === "textbf" && fontShape === "textit") fontStylesName = "BoldItalic";else if (fontWeight === "textbf") fontStylesName = "Bold";else if (fontShape === "textit") fontStylesName = "Italic";else fontStylesName = "Regular";
          return baseFontName + "-" + fontStylesName;
        };
        /**
        * Maps TeX font commands to objects containing:
        * - variant: string used for "mathvariant" attribute in buildMathML.js
        * - fontName: the "style" parameter to fontMetrics.getCharacterMetrics
        */
        fontMap = {
          "mathbf": {
            variant: "bold",
            fontName: "Main-Bold"
          },
          "mathrm": {
            variant: "normal",
            fontName: "Main-Regular"
          },
          "textit": {
            variant: "italic",
            fontName: "Main-Italic"
          },
          "mathit": {
            variant: "italic",
            fontName: "Main-Italic"
          },
          "mathnormal": {
            variant: "italic",
            fontName: "Math-Italic"
          },
          "mathsfit": {
            variant: "sans-serif-italic",
            fontName: "SansSerif-Italic"
          },
          "mathbb": {
            variant: "double-struck",
            fontName: "AMS-Regular"
          },
          "mathcal": {
            variant: "script",
            fontName: "Caligraphic-Regular"
          },
          "mathfrak": {
            variant: "fraktur",
            fontName: "Fraktur-Regular"
          },
          "mathscr": {
            variant: "script",
            fontName: "Script-Regular"
          },
          "mathsf": {
            variant: "sans-serif",
            fontName: "SansSerif-Regular"
          },
          "mathtt": {
            variant: "monospace",
            fontName: "Typewriter-Regular"
          }
        };
        svgData = {
          vec: ["vec", .471, .714],
          oiintSize1: ["oiintSize1", .957, .499],
          oiintSize2: ["oiintSize2", 1.472, .659],
          oiiintSize1: ["oiiintSize1", 1.304, .499],
          oiiintSize2: ["oiiintSize2", 1.98, .659]
        };
        staticSvg = function staticSvg(value, options) {
          var _svgData$value = svgData[value],
            pathName = _svgData$value[0],
            width = _svgData$value[1],
            height = _svgData$value[2];
          var path = new PathNode(pathName);
          var span = makeSvgSpan(["katex-overlay"], [new SvgNode([path], {
            "width": makeEm(width),
            "height": makeEm(height),
            "style": "width:" + makeEm(width),
            "viewBox": "0 0 " + 1e3 * width + " " + 1e3 * height,
            "preserveAspectRatio": "xMinYMin"
          })], options);
          span.height = height;
          span.style.height = makeEm(height);
          span.style.width = makeEm(width);
          return span;
        };
        /**
        * Describes spaces between different classes of atoms.
        */
        thinspace = {
          number: 3,
          unit: "mu"
        };
        mediumspace = {
          number: 4,
          unit: "mu"
        };
        thickspace = {
          number: 5,
          unit: "mu"
        };
        spacings = {
          mord: {
            mop: thinspace,
            mbin: mediumspace,
            mrel: thickspace,
            minner: thinspace
          },
          mop: {
            mord: thinspace,
            mop: thinspace,
            mrel: thickspace,
            minner: thinspace
          },
          mbin: {
            mord: mediumspace,
            mop: mediumspace,
            mopen: mediumspace,
            minner: mediumspace
          },
          mrel: {
            mord: thickspace,
            mop: thickspace,
            mopen: thickspace,
            minner: thickspace
          },
          mopen: {},
          mclose: {
            mop: thinspace,
            mbin: mediumspace,
            mrel: thickspace,
            minner: thinspace
          },
          mpunct: {
            mord: thinspace,
            mop: thinspace,
            mrel: thickspace,
            mopen: thinspace,
            mclose: thinspace,
            mpunct: thinspace,
            minner: thinspace
          },
          minner: {
            mord: thinspace,
            mop: thinspace,
            mbin: mediumspace,
            mrel: thickspace,
            mopen: thinspace,
            mpunct: thinspace,
            minner: thinspace
          }
        };
        tightSpacings = {
          mord: {
            mop: thinspace
          },
          mop: {
            mord: thinspace,
            mop: thinspace
          },
          mbin: {},
          mrel: {},
          mopen: {},
          mclose: {
            mop: thinspace
          },
          mpunct: {},
          minner: {
            mop: thinspace
          }
        };
        /**
        * All registered functions.
        * `functions.js` just exports this same dictionary again and makes it public.
        * `Parser.js` requires this dictionary.
        */
        _functions = {};
        /**
        * All HTML builders. Should be only used in the `define*` and the `build*ML`
        * functions.
        *
        * Builders for different node types are stored side by side, but
        * `HtmlBuilder<T>` is contravariant in `T`, so there is no single type
        * argument that makes storing/retrieving them typecheck.  `any` is used
        * as an existential-quantifier escape hatch.
        */
        _htmlGroupBuilders = {};
        /**
        * All MathML builders. Should be only used in the `define*` and the `build*ML`
        * functions.  See `_htmlGroupBuilders` above for the rationale behind `any`.
        */
        _mathmlGroupBuilders = {};
        normalizeArgument = function normalizeArgument(arg) {
          return arg.type === "ordgroup" && arg.body.length === 1 ? arg.body[0] : arg;
        };
        ordargument = function ordargument(arg) {
          return arg.type === "ordgroup" ? arg.body : [arg];
        };
        /**
        * This file does the main work of building a domTree structure from a parse
        * tree. The entry point is the `buildHTML` function, which takes a parse tree.
        * Then, the buildExpression, buildGroup, and various groupBuilders functions
        * are called, to produce a final HTML tree.
        */
        binLeftCanceller = /* @__PURE__ */new Set(["leftmost", "mbin", "mopen", "mrel", "mop", "mpunct"]);
        binRightCanceller = /* @__PURE__ */new Set(["rightmost", "mrel", "mclose", "mpunct"]);
        styleMap$1 = {
          "display": Style$1.DISPLAY,
          "text": Style$1.TEXT,
          "script": Style$1.SCRIPT,
          "scriptscript": Style$1.SCRIPTSCRIPT
        };
        DomEnum = {
          mord: "mord",
          mop: "mop",
          mbin: "mbin",
          mrel: "mrel",
          mopen: "mopen",
          mclose: "mclose",
          mpunct: "mpunct",
          minner: "minner"
        };
        /**
        * Take a list of nodes, build them in order, and return a list of the built
        * nodes. documentFragments are flattened into their contents, so the
        * returned list contains no fragments. `isRealGroup` is true if `expression`
        * is a real group (no atoms will be added on either side), as opposed to
        * a partial group (e.g. one created by \color). `surrounding` is an array
        * consisting type of nodes that will be added to the left and right.
        */
        buildExpression$1 = function buildExpression(expression, options, isRealGroup, surrounding) {
          if (surrounding === void 0) surrounding = [null, null];
          var groups = [];
          for (var i = 0; i < expression.length; i++) {
            var output = buildGroup$1(expression[i], options);
            if (output instanceof DocumentFragment) {
              var children = output.children;
              groups.push.apply(groups, _toConsumableArray(children));
            } else groups.push(output);
          }
          tryCombineChars(groups);
          if (!isRealGroup) return groups;
          var glueOptions = options;
          if (expression.length === 1) {
            var node = expression[0];
            if (node.type === "sizing") glueOptions = options.havingSize(node.size);else if (node.type === "styling") glueOptions = options.havingStyle(styleMap$1[node.style]);
          }
          var dummyPrev = makeSpan([surrounding[0] || "leftmost"], [], options);
          var dummyNext = makeSpan([surrounding[1] || "rightmost"], [], options);
          var isRoot = isRealGroup === "root";
          _traverseNonSpaceNodes(groups, function (node, prev) {
            var prevType = prev.classes[0];
            var type = node.classes[0];
            if (prevType === "mbin" && binRightCanceller.has(type)) prev.classes[0] = "mord";else if (type === "mbin" && binLeftCanceller.has(prevType)) node.classes[0] = "mord";
          }, {
            node: dummyPrev
          }, dummyNext, isRoot);
          _traverseNonSpaceNodes(groups, function (node, prev) {
            var _tightSpacings$prevTy, _spacings$prevType;
            var prevType = getTypeOfDomTree(prev);
            var type = getTypeOfDomTree(node);
            var space = prevType && type ? node.hasClass("mtight") ? (_tightSpacings$prevTy = tightSpacings[prevType]) == null ? void 0 : _tightSpacings$prevTy[type] : (_spacings$prevType = spacings[prevType]) == null ? void 0 : _spacings$prevType[type] : null;
            if (space) return makeGlue(space, glueOptions);
          }, {
            node: dummyPrev
          }, dummyNext, isRoot);
          return groups;
        };
        _traverseNonSpaceNodes = function traverseNonSpaceNodes(nodes, callback, prev, next, isRoot) {
          if (next) nodes.push(next);
          var i = 0;
          for (; i < nodes.length; i++) {
            var node = nodes[i];
            var partialGroup = checkPartialGroup(node);
            if (partialGroup) {
              _traverseNonSpaceNodes(partialGroup.children, callback, prev, null, isRoot);
              continue;
            }
            var nonspace = !node.hasClass("mspace");
            if (nonspace) {
              var result = callback(node, prev.node);
              if (result) {
                if (prev.insertAfter) prev.insertAfter(result);else {
                  nodes.unshift(result);
                  i++;
                }
              }
            }
            if (nonspace) prev.node = node;else if (isRoot && node.hasClass("katex-newline")) prev.node = makeSpan(["leftmost"]);
            prev.insertAfter = function (index) {
              return function (n) {
                nodes.splice(index + 1, 0, n);
                i++;
              };
            }(i);
          }
          if (next) nodes.pop();
        };
        checkPartialGroup = function checkPartialGroup(node) {
          if (node instanceof DocumentFragment || node instanceof Anchor || node instanceof Span && node.hasClass("enclosing")) return node;
          return null;
        };
        _getOutermostNode = function getOutermostNode(node, side) {
          var partialGroup = checkPartialGroup(node);
          if (partialGroup) {
            var children = partialGroup.children;
            if (children.length) {
              if (side === "right") return _getOutermostNode(children[children.length - 1], "right");else if (side === "left") return _getOutermostNode(children[0], "left");
            }
          }
          return node;
        };
        getTypeOfDomTree = function getTypeOfDomTree(node, side) {
          if (!node) return null;
          if (side) node = _getOutermostNode(node, side);
          return DomEnum[node.classes[0]] || null;
        };
        makeNullDelimiter = function makeNullDelimiter(options, classes) {
          var moreClasses = ["nulldelimiter"].concat(options.baseSizingClasses());
          return makeSpan(classes.concat(moreClasses));
        };
        /**
        * buildGroup is the function that takes a group and calls the correct groupType
        * function for it. It also handles the interaction of size and style changes
        * between parents and children.
        */
        buildGroup$1 = function buildGroup(group, options, baseOptions) {
          if (!group) return makeSpan();
          if (_htmlGroupBuilders[group.type]) {
            var groupNode = _htmlGroupBuilders[group.type](group, options);
            if (baseOptions && options.size !== baseOptions.size) {
              groupNode = makeSpan(options.sizingClasses(baseOptions), [groupNode], options);
              var multiplier = options.sizeMultiplier / baseOptions.sizeMultiplier;
              groupNode.height *= multiplier;
              groupNode.depth *= multiplier;
            }
            return groupNode;
          } else throw new ParseError("Got group of unknown type: '" + group.type + "'");
        };
        MathNode = /*#__PURE__*/function () {
          function MathNode(type, children, classes) {
            _classCallCheck(this, MathNode);
            this.type = void 0;
            this.attributes = void 0;
            this.children = void 0;
            this.classes = void 0;
            this.type = type;
            this.attributes = {};
            this.children = children || [];
            this.classes = classes || [];
          }
          /**
          * Sets an attribute on a MathML node. MathML depends on attributes to convey a
          * semantic content, so this is used heavily.
          */
          return _createClass(MathNode, [{
            key: "setAttribute",
            value: function setAttribute(name, value) {
              this.attributes[name] = value;
            }
            /**
            * Gets an attribute on a MathML node.
            */
          }, {
            key: "getAttribute",
            value: function getAttribute(name) {
              return this.attributes[name];
            }
            /**
            * Converts the math node into a MathML-namespaced DOM element.
            */
          }, {
            key: "toNode",
            value: function toNode() {
              var node = document.createElementNS("http://www.w3.org/1998/Math/MathML", this.type);
              for (var _i15 = 0, _Object$entries = Object.entries(this.attributes); _i15 < _Object$entries.length; _i15++) {
                var _ref2 = _Object$entries[_i15];
                var attr = _ref2[0];
                var value = _ref2[1];
                node.setAttribute(attr, value);
              }
              if (this.classes.length > 0) node.className = createClass(this.classes);
              for (var i = 0; i < this.children.length; i++) if (this.children[i] instanceof TextNode && this.children[i + 1] instanceof TextNode) {
                var text = this.children[i].toText() + this.children[++i].toText();
                while (this.children[i + 1] instanceof TextNode) text += this.children[++i].toText();
                node.appendChild(new TextNode(text).toNode());
              } else node.appendChild(this.children[i].toNode());
              return node;
            }
            /**
            * Converts the math node into an HTML markup string.
            */
          }, {
            key: "toMarkup",
            value: function toMarkup() {
              var markup = "<" + this.type;
              for (var _i16 = 0, _Object$entries2 = Object.entries(this.attributes); _i16 < _Object$entries2.length; _i16++) {
                var _ref4 = _Object$entries2[_i16];
                var attr = _ref4[0];
                var value = _ref4[1];
                markup += " " + attr + "=\"";
                markup += escape(value);
                markup += "\"";
              }
              if (this.classes.length > 0) markup += " class =\"" + escape(createClass(this.classes)) + "\"";
              markup += ">";
              for (var i = 0; i < this.children.length; i++) markup += this.children[i].toMarkup();
              markup += "</" + this.type + ">";
              return markup;
            }
            /**
            * Converts the math node into a string, similar to innerText, but escaped.
            */
          }, {
            key: "toText",
            value: function toText() {
              return this.children.map(function (child) {
                return child.toText();
              }).join("");
            }
          }]);
        }();
        /**
        * This node represents a piece of text.
        */
        TextNode = /*#__PURE__*/function () {
          function TextNode(text) {
            _classCallCheck(this, TextNode);
            this.text = void 0;
            this.text = text;
          }
          /**
          * Converts the text node into a DOM text node.
          */
          return _createClass(TextNode, [{
            key: "toNode",
            value: function toNode() {
              return document.createTextNode(this.text);
            }
            /**
            * Converts the text node into escaped HTML markup
            * (representing the text itself).
            */
          }, {
            key: "toMarkup",
            value: function toMarkup() {
              return escape(this.toText());
            }
            /**
            * Converts the text node into a string
            * (representing the text itself).
            */
          }, {
            key: "toText",
            value: function toText() {
              return this.text;
            }
          }]);
        }();
        /**
        * This node represents a space, but may render as <mspace.../> or as text,
        * depending on the width.
        */
        SpaceNode = /*#__PURE__*/function () {
          /**
          * Create a Space node with width given in CSS ems.
          */
          function SpaceNode(width) {
            _classCallCheck(this, SpaceNode);
            this.width = void 0;
            this.character = void 0;
            this.width = width;
            if (width >= .05555 && width <= .05556) this.character = " ";else if (width >= .1666 && width <= .1667) this.character = " ";else if (width >= .2222 && width <= .2223) this.character = " ";else if (width >= .2777 && width <= .2778) this.character = "  ";else if (width >= -.05556 && width <= -.05555) this.character = " ⁣";else if (width >= -.1667 && width <= -.1666) this.character = " ⁣";else if (width >= -.2223 && width <= -.2222) this.character = " ⁣";else if (width >= -.2778 && width <= -.2777) this.character = " ⁣";else this.character = null;
          }
          /**
          * Converts the math node into a MathML-namespaced DOM element.
          */
          return _createClass(SpaceNode, [{
            key: "toNode",
            value: function toNode() {
              if (this.character) return document.createTextNode(this.character);else {
                var node = document.createElementNS("http://www.w3.org/1998/Math/MathML", "mspace");
                node.setAttribute("width", makeEm(this.width));
                return node;
              }
            }
            /**
            * Converts the math node into an HTML markup string.
            */
          }, {
            key: "toMarkup",
            value: function toMarkup() {
              if (this.character) return "<mtext>" + this.character + "</mtext>";else return "<mspace width=\"" + makeEm(this.width) + "\"/>";
            }
            /**
            * Converts the math node into a string, similar to innerText.
            */
          }, {
            key: "toText",
            value: function toText() {
              if (this.character) return this.character;else return " ";
            }
          }]);
        }();
        /**
        * This file converts a parse tree into a corresponding MathML tree. The main
        * entry point is the `buildMathML` function, which takes a parse tree from the
        * parser.
        */
        noVariantSymbols = /* @__PURE__ */new Set(["\\imath", "\\jmath"]);
        rowLikeTypes = /* @__PURE__ */new Set(["mrow", "mtable"]);
        /**
        * Takes a symbol and converts it into a MathML text node after performing
        * optional replacement from symbols.js.
        */
        makeText = function makeText(text, mode, options) {
          var _options$fontFamily, _options$font;
          if (symbols[mode][text] && symbols[mode][text].replace && text.charCodeAt(0) !== 55349 && !(Object.prototype.hasOwnProperty.call(ligatures, text) && ((options == null || (_options$fontFamily = options.fontFamily) == null ? void 0 : _options$fontFamily.slice(4, 6)) === "tt" || (options == null || (_options$font = options.font) == null ? void 0 : _options$font.slice(4, 6)) === "tt"))) text = symbols[mode][text].replace;
          return new TextNode(text);
        };
        /**
        * Wrap the given array of nodes in an <mrow> node if needed, i.e.,
        * unless the array has length 1.  Always returns a single node.
        */
        makeRow = function makeRow(body) {
          if (body.length === 1) return body[0];else return new MathNode("mrow", body);
        };
        mathFontVariants = {
          mathit: "italic",
          boldsymbol: function boldsymbol(group) {
            return group.type === "textord" ? "bold" : "bold-italic";
          },
          mathbf: "bold",
          mathbb: "double-struck",
          mathsfit: "sans-serif-italic",
          mathfrak: "fraktur",
          mathscr: "script",
          mathcal: "script",
          mathsf: "sans-serif",
          mathtt: "monospace"
        };
        /**
        * Returns the math variant as a string or null if none is required.
        */
        getVariant = function getVariant(group, options) {
          if (group.mode === "text") {
            if (options.fontFamily === "texttt") return "monospace";else if (options.fontFamily === "textsf") {
              if (options.fontShape === "textit" && options.fontWeight === "textbf") return "sans-serif-bold-italic";else if (options.fontShape === "textit") return "sans-serif-italic";else if (options.fontWeight === "textbf") return "bold-sans-serif";else return "sans-serif";
            } else if (options.fontShape === "textit" && options.fontWeight === "textbf") return "bold-italic";else if (options.fontShape === "textit") return "italic";else if (options.fontWeight === "textbf") return "bold";
          }
          var font = options.font;
          if (!font || font === "mathnormal") return null;
          var mode = group.mode;
          var mathVariant = mathFontVariants[font];
          if (mathVariant) return typeof mathVariant === "function" ? mathVariant(group) : mathVariant;
          var text = group.text;
          if (noVariantSymbols.has(text)) return null;
          if (symbols[mode][text]) {
            var replacement = symbols[mode][text].replace;
            if (replacement) text = replacement;
          }
          var fontName = fontMap[font].fontName;
          if (getCharacterMetrics(text, fontName, mode)) return fontMap[font].variant;
          return null;
        };
        buildExpression = function buildExpression(expression, options, isOrdgroup) {
          if (expression.length === 1) {
            var group = buildGroup(expression[0], options);
            if (isOrdgroup && group instanceof MathNode && group.type === "mo") {
              group.setAttribute("lspace", "0em");
              group.setAttribute("rspace", "0em");
            }
            return [group];
          }
          var groups = [];
          var lastGroup;
          for (var i = 0; i < expression.length; i++) {
            var _group = buildGroup(expression[i], options);
            if (_group instanceof MathNode && lastGroup instanceof MathNode) {
              if (_group.type === "mtext" && lastGroup.type === "mtext" && _group.getAttribute("mathvariant") === lastGroup.getAttribute("mathvariant")) {
                var _lastGroup$children;
                _callSpread((_lastGroup$children = lastGroup.children).push, _lastGroup$children, _toConsumableArray(_group.children));
                continue;
              } else if (_group.type === "mn" && lastGroup.type === "mn") {
                var _lastGroup$children2;
                _callSpread((_lastGroup$children2 = lastGroup.children).push, _lastGroup$children2, _toConsumableArray(_group.children));
                continue;
              } else if (isNumberPunctuation(_group) && lastGroup.type === "mn") {
                var _lastGroup$children3;
                _callSpread((_lastGroup$children3 = lastGroup.children).push, _lastGroup$children3, _toConsumableArray(_group.children));
                continue;
              } else if (_group.type === "mn" && isNumberPunctuation(lastGroup)) {
                _group.children = [].concat(_toConsumableArray(lastGroup.children), _toConsumableArray(_group.children));
                groups.pop();
              } else if ((_group.type === "msup" || _group.type === "msub") && _group.children.length >= 1 && (lastGroup.type === "mn" || isNumberPunctuation(lastGroup))) {
                var base = _group.children[0];
                if (base instanceof MathNode && base.type === "mn") {
                  base.children = [].concat(_toConsumableArray(lastGroup.children), _toConsumableArray(base.children));
                  groups.pop();
                }
              } else if (lastGroup.type === "mi" && lastGroup.children.length === 1) {
                var lastChild = lastGroup.children[0];
                if (lastChild instanceof TextNode && lastChild.text === "̸" && (_group.type === "mo" || _group.type === "mi" || _group.type === "mn")) {
                  var child = _group.children[0];
                  if (child instanceof TextNode && child.text.length > 0) {
                    child.text = child.text.slice(0, 1) + "̸" + child.text.slice(1);
                    groups.pop();
                  }
                }
              }
            }
            groups.push(_group);
            lastGroup = _group;
          }
          return groups;
        };
        /**
        * Equivalent to buildExpression, but wraps the elements in an <mrow>
        * if there's more than one.  Returns a single node instead of an array.
        */
        buildExpressionRow = function buildExpressionRow(expression, options, isOrdgroup) {
          return makeRow(buildExpression(expression, options, isOrdgroup));
        };
        /**
        * Takes a group from the parser and calls the appropriate groupBuilders function
        * on it to produce a MathML node.
        */
        buildGroup = function buildGroup(group, options) {
          if (!group) return new MathNode("mrow");
          if (_mathmlGroupBuilders[group.type]) return _mathmlGroupBuilders[group.type](group, options);else throw new ParseError("Got group of unknown type: '" + group.type + "'");
        };
        sizeStyleMap = [[1, 1, 1], [2, 1, 1], [3, 1, 1], [4, 2, 1], [5, 2, 1], [6, 3, 1], [7, 4, 2], [8, 6, 3], [9, 7, 6], [10, 8, 7], [11, 10, 9]];
        sizeMultipliers = [.5, .6, .7, .8, .9, 1, 1.2, 1.44, 1.728, 2.074, 2.488];
        sizeAtStyle = function sizeAtStyle(size, style) {
          return style.size < 2 ? size : sizeStyleMap[size - 1][style.size - 1];
        };
        /**
        * This is the main options class. It contains the current style, size, color,
        * and font.
        *
        * Options objects should not be modified. To create a new Options with
        * different properties, call a `.having*` method.
        */
        Options = /*#__PURE__*/function () {
          function Options(data) {
            _classCallCheck(this, Options);
            this.style = void 0;
            this.color = void 0;
            this.size = void 0;
            this.textSize = void 0;
            this.phantom = void 0;
            this.font = void 0;
            this.fontFamily = void 0;
            this.fontWeight = void 0;
            this.fontShape = void 0;
            this.sizeMultiplier = void 0;
            this.maxSize = void 0;
            this.minRuleThickness = void 0;
            this._fontMetrics = void 0;
            this.strict = void 0;
            this.style = data.style;
            this.color = data.color;
            this.size = data.size || Options.BASESIZE;
            this.textSize = data.textSize || this.size;
            this.phantom = !!data.phantom;
            this.font = data.font || "";
            this.fontFamily = data.fontFamily || "";
            this.fontWeight = data.fontWeight || "";
            this.fontShape = data.fontShape || "";
            this.sizeMultiplier = sizeMultipliers[this.size - 1];
            this.maxSize = data.maxSize;
            this.minRuleThickness = data.minRuleThickness;
            this.strict = data.strict;
            this._fontMetrics = void 0;
          }
          /**
          * Returns a new options object with the same properties as "this".  Properties
          * from "extension" will be copied to the new options object.
          */
          return _createClass(Options, [{
            key: "extend",
            value: function extend(extension) {
              var data = {
                style: this.style,
                size: this.size,
                textSize: this.textSize,
                color: this.color,
                phantom: this.phantom,
                font: this.font,
                fontFamily: this.fontFamily,
                fontWeight: this.fontWeight,
                fontShape: this.fontShape,
                maxSize: this.maxSize,
                minRuleThickness: this.minRuleThickness,
                strict: this.strict
              };
              Object.assign(data, extension);
              return new Options(data);
            }
            /**
            * Return an options object with the given style. If `this.style === style`,
            * returns `this`.
            */
          }, {
            key: "havingStyle",
            value: function havingStyle(style) {
              if (this.style === style) return this;else return this.extend({
                style: style,
                size: sizeAtStyle(this.textSize, style)
              });
            }
            /**
            * Return an options object with a cramped version of the current style. If
            * the current style is cramped, returns `this`.
            */
          }, {
            key: "havingCrampedStyle",
            value: function havingCrampedStyle() {
              return this.havingStyle(this.style.cramp());
            }
            /**
            * Return an options object with the given size and in at least `\textstyle`.
            * Returns `this` if appropriate.
            */
          }, {
            key: "havingSize",
            value: function havingSize(size) {
              if (this.size === size && this.textSize === size) return this;else return this.extend({
                style: this.style.text(),
                size: size,
                textSize: size,
                sizeMultiplier: sizeMultipliers[size - 1]
              });
            }
            /**
            * Like `this.havingSize(BASESIZE).havingStyle(style)`. If `style` is omitted,
            * changes to at least `\textstyle`.
            */
          }, {
            key: "havingBaseStyle",
            value: function havingBaseStyle(style) {
              style = style || this.style.text();
              var wantSize = sizeAtStyle(Options.BASESIZE, style);
              if (this.size === wantSize && this.textSize === Options.BASESIZE && this.style === style) return this;else return this.extend({
                style: style,
                size: wantSize
              });
            }
            /**
            * Remove the effect of sizing changes such as \Huge.
            * Keep the effect of the current style, such as \scriptstyle.
            */
          }, {
            key: "havingBaseSizing",
            value: function havingBaseSizing() {
              var size;
              switch (this.style.id) {
                case 4:
                case 5:
                  size = 3;
                  break;
                case 6:
                case 7:
                  size = 1;
                  break;
                default:
                  size = 6;
              }
              return this.extend({
                style: this.style.text(),
                size: size
              });
            }
            /**
            * Create a new options object with the given color.
            */
          }, {
            key: "withColor",
            value: function withColor(color) {
              return this.extend({
                color: color
              });
            }
            /**
            * Create a new options object with "phantom" set to true.
            */
          }, {
            key: "withPhantom",
            value: function withPhantom() {
              return this.extend({
                phantom: true
              });
            }
            /**
            * Creates a new options object with the given math font or old text font.
            * @type {[type]}
            */
          }, {
            key: "withFont",
            value: function withFont(font) {
              return this.extend({
                font: font
              });
            }
            /**
            * Create a new options objects with the given fontFamily.
            */
          }, {
            key: "withTextFontFamily",
            value: function withTextFontFamily(fontFamily) {
              return this.extend({
                fontFamily: fontFamily,
                font: ""
              });
            }
            /**
            * Creates a new options object with the given font weight
            */
          }, {
            key: "withTextFontWeight",
            value: function withTextFontWeight(fontWeight) {
              return this.extend({
                fontWeight: fontWeight,
                font: ""
              });
            }
            /**
            * Creates a new options object with the given font weight
            */
          }, {
            key: "withTextFontShape",
            value: function withTextFontShape(fontShape) {
              return this.extend({
                fontShape: fontShape,
                font: ""
              });
            }
            /**
            * Return the CSS sizing classes required to switch from enclosing options
            * `oldOptions` to `this`. Returns an array of classes.
            */
          }, {
            key: "sizingClasses",
            value: function sizingClasses(oldOptions) {
              if (oldOptions.size !== this.size) return ["katex-sizing", "reset-size" + oldOptions.size, "size" + this.size];else return [];
            }
            /**
            * Return the CSS sizing classes required to switch to the base size. Like
            * `this.havingSize(BASESIZE).sizingClasses(this)`.
            */
          }, {
            key: "baseSizingClasses",
            value: function baseSizingClasses() {
              if (this.size !== Options.BASESIZE) return ["katex-sizing", "reset-size" + this.size, "size" + Options.BASESIZE];else return [];
            }
            /**
            * Return the font metrics for this size.
            */
          }, {
            key: "fontMetrics",
            value: function fontMetrics() {
              if (!this._fontMetrics) this._fontMetrics = getGlobalMetrics(this.size);
              return this._fontMetrics;
            }
            /**
            * Gets the CSS color of the current options object
            */
          }, {
            key: "getColor",
            value: function getColor() {
              if (this.phantom) return "transparent";else return this.color;
            }
          }]);
        }();
        /**
        * The base size index.
        */
        Options.BASESIZE = 6;
        optionsFromSettings = function optionsFromSettings(settings) {
          return new Options({
            style: settings.displayMode ? Style$1.DISPLAY : Style$1.TEXT,
            maxSize: settings.maxSize,
            minRuleThickness: settings.minRuleThickness,
            strict: settings.strict
          });
        };
        displayWrap = function displayWrap(node, settings) {
          if (settings.displayMode) {
            var classes = ["katex-display"];
            if (settings.leqno) classes.push("leqno");
            if (settings.fleqn) classes.push("fleqn");
            node = makeSpan(classes, [node]);
          }
          return node;
        };
        buildTree = function buildTree(tree, expression, settings) {
          var options = optionsFromSettings(settings);
          var katexNode;
          if (settings.output === "mathml") return buildMathML(tree, expression, options, settings.displayMode, true);else if (settings.output === "html") katexNode = makeSpan(["katex"], [buildHTML(tree, options)]);else katexNode = makeSpan(["katex"], [buildMathML(tree, expression, options, settings.displayMode, false), buildHTML(tree, options)]);
          return displayWrap(katexNode, settings);
        };
        buildHTMLTree = function buildHTMLTree(tree, settings) {
          return displayWrap(makeSpan(["katex"], [buildHTML(tree, optionsFromSettings(settings))]), settings);
        };
        /**
        * This file provides support to buildMathML.js and buildHTML.js
        * for stretchy wide elements rendered from SVG files
        * and other CSS trickery.
        */
        stretchyCodePoint = {
          widehat: "^",
          widecheck: "ˇ",
          widetilde: "~",
          utilde: "~",
          overleftarrow: "←",
          underleftarrow: "←",
          xleftarrow: "←",
          overrightarrow: "→",
          underrightarrow: "→",
          xrightarrow: "→",
          underbrace: "⏟",
          overbrace: "⏞",
          underbracket: "⎵",
          overbracket: "⎴",
          overgroup: "⏠",
          undergroup: "⏡",
          overleftrightarrow: "↔",
          underleftrightarrow: "↔",
          xleftrightarrow: "↔",
          Overrightarrow: "⇒",
          xRightarrow: "⇒",
          overleftharpoon: "↼",
          xleftharpoonup: "↼",
          overrightharpoon: "⇀",
          xrightharpoonup: "⇀",
          xLeftarrow: "⇐",
          xLeftrightarrow: "⇔",
          xhookleftarrow: "↩",
          xhookrightarrow: "↪",
          xmapsto: "↦",
          xrightharpoondown: "⇁",
          xleftharpoondown: "↽",
          xrightleftharpoons: "⇌",
          xleftrightharpoons: "⇋",
          xtwoheadleftarrow: "↞",
          xtwoheadrightarrow: "↠",
          xlongequal: "=",
          xtofrom: "⇄",
          xrightleftarrows: "⇄",
          xrightequilibrium: "⇌",
          xleftequilibrium: "⇋",
          "\\cdrightarrow": "→",
          "\\cdleftarrow": "←",
          "\\cdlongequal": "="
        };
        stretchyMathML = function stretchyMathML(label) {
          var node = new MathNode("mo", [new TextNode(stretchyCodePoint[label.replace(/^\\/, "")])]);
          node.setAttribute("stretchy", "true");
          return node;
        };
        katexImagesData = {
          overrightarrow: [["rightarrow"], .888, 522, "xMaxYMin"],
          overleftarrow: [["leftarrow"], .888, 522, "xMinYMin"],
          underrightarrow: [["rightarrow"], .888, 522, "xMaxYMin"],
          underleftarrow: [["leftarrow"], .888, 522, "xMinYMin"],
          xrightarrow: [["rightarrow"], 1.469, 522, "xMaxYMin"],
          "\\cdrightarrow": [["rightarrow"], 3, 522, "xMaxYMin"],
          xleftarrow: [["leftarrow"], 1.469, 522, "xMinYMin"],
          "\\cdleftarrow": [["leftarrow"], 3, 522, "xMinYMin"],
          Overrightarrow: [["doublerightarrow"], .888, 560, "xMaxYMin"],
          xRightarrow: [["doublerightarrow"], 1.526, 560, "xMaxYMin"],
          xLeftarrow: [["doubleleftarrow"], 1.526, 560, "xMinYMin"],
          overleftharpoon: [["leftharpoon"], .888, 522, "xMinYMin"],
          xleftharpoonup: [["leftharpoon"], .888, 522, "xMinYMin"],
          xleftharpoondown: [["leftharpoondown"], .888, 522, "xMinYMin"],
          overrightharpoon: [["rightharpoon"], .888, 522, "xMaxYMin"],
          xrightharpoonup: [["rightharpoon"], .888, 522, "xMaxYMin"],
          xrightharpoondown: [["rightharpoondown"], .888, 522, "xMaxYMin"],
          xlongequal: [["longequal"], .888, 334, "xMinYMin"],
          "\\cdlongequal": [["longequal"], 3, 334, "xMinYMin"],
          xtwoheadleftarrow: [["twoheadleftarrow"], .888, 334, "xMinYMin"],
          xtwoheadrightarrow: [["twoheadrightarrow"], .888, 334, "xMaxYMin"],
          overleftrightarrow: [["leftarrow", "rightarrow"], .888, 522],
          overbrace: [["leftbrace", "midbrace", "rightbrace"], 1.6, 548],
          underbrace: [["leftbraceunder", "midbraceunder", "rightbraceunder"], 1.6, 548],
          underleftrightarrow: [["leftarrow", "rightarrow"], .888, 522],
          xleftrightarrow: [["leftarrow", "rightarrow"], 1.75, 522],
          xLeftrightarrow: [["doubleleftarrow", "doublerightarrow"], 1.75, 560],
          xrightleftharpoons: [["leftharpoondownplus", "rightharpoonplus"], 1.75, 716],
          xleftrightharpoons: [["leftharpoonplus", "rightharpoondownplus"], 1.75, 716],
          xhookleftarrow: [["leftarrow", "righthook"], 1.08, 522],
          xhookrightarrow: [["lefthook", "rightarrow"], 1.08, 522],
          overlinesegment: [["leftlinesegment", "rightlinesegment"], .888, 522],
          underlinesegment: [["leftlinesegment", "rightlinesegment"], .888, 522],
          overbracket: [["leftbracketover", "rightbracketover"], 1.6, 440],
          underbracket: [["leftbracketunder", "rightbracketunder"], 1.6, 410],
          overgroup: [["leftgroup", "rightgroup"], .888, 342],
          undergroup: [["leftgroupunder", "rightgroupunder"], .888, 342],
          xmapsto: [["leftmapsto", "rightarrow"], 1.5, 522],
          xtofrom: [["leftToFrom", "rightToFrom"], 1.75, 528],
          xrightleftarrows: [["baraboveleftarrow", "rightarrowabovebar"], 1.75, 901],
          xrightequilibrium: [["baraboveshortleftharpoon", "rightharpoonaboveshortbar"], 1.75, 716],
          xleftequilibrium: [["shortbaraboveleftharpoon", "shortrightharpoonabovebar"], 1.75, 716]
        };
        wideAccentLabels = /* @__PURE__ */new Set(["widehat", "widecheck", "widetilde", "utilde"]);
        stretchySvg = function stretchySvg(group, options) {
          function buildSvgSpan_() {
            var viewBoxWidth = 4e5;
            var label = group.label.slice(1);
            if (wideAccentLabels.has(label) && "base" in group) {
              var numChars = group.base.type === "ordgroup" ? group.base.body.length : 1;
              var viewBoxHeight;
              var pathName;
              var _height;
              if (numChars > 5) {
                if (label === "widehat" || label === "widecheck") {
                  viewBoxHeight = 420;
                  viewBoxWidth = 2364;
                  _height = .42;
                  pathName = label + "4";
                } else {
                  viewBoxHeight = 312;
                  viewBoxWidth = 2340;
                  _height = .34;
                  pathName = "tilde4";
                }
              } else {
                var imgIndex = [1, 1, 2, 2, 3, 3][numChars];
                if (label === "widehat" || label === "widecheck") {
                  viewBoxWidth = [0, 1062, 2364, 2364, 2364][imgIndex];
                  viewBoxHeight = [0, 239, 300, 360, 420][imgIndex];
                  _height = [0, .24, .3, .3, .36, .42][imgIndex];
                  pathName = label + imgIndex;
                } else {
                  viewBoxWidth = [0, 600, 1033, 2339, 2340][imgIndex];
                  viewBoxHeight = [0, 260, 286, 306, 312][imgIndex];
                  _height = [0, .26, .286, .3, .306, .34][imgIndex];
                  pathName = "tilde" + imgIndex;
                }
              }
              var path = new PathNode(pathName);
              return {
                span: makeSvgSpan([], [new SvgNode([path], {
                  "width": "100%",
                  "height": makeEm(_height),
                  "viewBox": "0 0 " + viewBoxWidth + " " + viewBoxHeight,
                  "preserveAspectRatio": "none"
                })], options),
                minWidth: 0,
                height: _height
              };
            } else {
              var spans = [];
              var data = katexImagesData[label];
              if (!data) throw new Error("No SVG data for \"" + label + "\".");
              var paths = data[0],
                _minWidth = data[1],
                _viewBoxHeight = data[2];
              var _height2 = _viewBoxHeight / 1e3;
              var numSvgChildren = paths.length;
              var widthClasses;
              var aligns;
              if (numSvgChildren === 1) {
                if (data.length !== 4) throw new Error("Expected 4-tuple for single-path SVG data \"" + label + "\".");
                widthClasses = ["hide-tail"];
                aligns = [data[3]];
              } else if (numSvgChildren === 2) {
                widthClasses = ["halfarrow-left", "halfarrow-right"];
                aligns = ["xMinYMin", "xMaxYMin"];
              } else if (numSvgChildren === 3) {
                widthClasses = ["brace-left", "brace-center", "brace-right"];
                aligns = ["xMinYMin", "xMidYMin", "xMaxYMin"];
              } else throw new Error("Correct katexImagesData or update code here to support\n                    " + numSvgChildren + " children.");
              for (var i = 0; i < numSvgChildren; i++) {
                var _path = new PathNode(paths[i]);
                var _svgNode = new SvgNode([_path], {
                  "width": "400em",
                  "height": makeEm(_height2),
                  "viewBox": "0 0 " + viewBoxWidth + " " + _viewBoxHeight,
                  "preserveAspectRatio": aligns[i] + " slice"
                });
                var _span = makeSvgSpan([widthClasses[i]], [_svgNode], options);
                if (numSvgChildren === 1) return {
                  span: _span,
                  minWidth: _minWidth,
                  height: _height2
                };else {
                  _span.style.height = makeEm(_height2);
                  spans.push(_span);
                }
              }
              return {
                span: makeSpan(["katex-stretchy"], spans, options),
                minWidth: _minWidth,
                height: _height2
              };
            }
          }
          var _buildSvgSpan_ = buildSvgSpan_(),
            span = _buildSvgSpan_.span,
            minWidth = _buildSvgSpan_.minWidth,
            height = _buildSvgSpan_.height;
          span.height = height;
          span.style.height = makeEm(height);
          if (minWidth > 0) span.style.minWidth = makeEm(minWidth);
          return span;
        };
        stretchyEnclose = function stretchyEnclose(inner, label, topPad, bottomPad, options) {
          var img;
          var totalHeight = inner.height + inner.depth + topPad + bottomPad;
          if (/fbox|color|angl/.test(label)) {
            img = makeSpan(["katex-stretchy", label], [], options);
            if (label === "fbox") {
              var color = options.color && options.getColor();
              if (color) img.style.borderColor = color;
            }
          } else {
            var lines = [];
            if (/^[bx]cancel$/.test(label)) lines.push(new LineNode({
              "x1": "0",
              "y1": "0",
              "x2": "100%",
              "y2": "100%",
              "stroke-width": "0.046em"
            }));
            if (/^x?cancel$/.test(label)) lines.push(new LineNode({
              "x1": "0",
              "y1": "100%",
              "x2": "100%",
              "y2": "0",
              "stroke-width": "0.046em"
            }));
            img = makeSvgSpan([], [new SvgNode(lines, {
              "width": "100%",
              "height": makeEm(totalHeight)
            })], options);
          }
          img.height = totalHeight;
          img.style.height = makeEm(totalHeight);
          return img;
        };
        /**
        * Small module for atom-group constants and type guard.  Kept separate from
        * `symbols.ts` so that consumers (notably `contrib/render-a11y-string`) can
        * pull in `isAtom` without dragging in the ~870-line symbol tables.
        */
        atomList = ["bin", "close", "inner", "open", "punct", "rel"];
        nonAtomList = ["accent-token", "mathord", "op-token", "spacing", "textord"];
        Atoms = new Set(atomList);
        NonAtoms = new Set(nonAtomList);
        _getBaseSymbol2 = function getBaseSymbol(group) {
          if (group instanceof SymbolNode) return group;
          if (hasHtmlDomChildren(group) && group.children.length === 1) return _getBaseSymbol2(group.children[0]);
        };
        htmlBuilder$a = function htmlBuilder$a(grp, options) {
          var base;
          var group;
          var supSubGroup;
          if (grp && grp.type === "supsub") {
            group = assertNodeType(grp.base, "accent");
            base = group.base;
            grp.base = base;
            supSubGroup = assertSpan(buildGroup$1(grp, options));
            grp.base = group;
          } else {
            group = assertNodeType(grp, "accent");
            base = group.base;
          }
          var body = buildGroup$1(base, options.havingCrampedStyle());
          var mustShift = group.isShifty && isCharacterBox(base);
          var skew = 0;
          if (mustShift) {
            var _getBaseSymbol$skew, _getBaseSymbol;
            skew = (_getBaseSymbol$skew = (_getBaseSymbol = _getBaseSymbol2(body)) == null ? void 0 : _getBaseSymbol.skew) != null ? _getBaseSymbol$skew : 0;
          }
          var accentBelow = group.label === "\\c";
          var clearance = accentBelow ? body.height + body.depth : Math.min(body.height, options.fontMetrics().xHeight);
          var accentBody;
          if (!group.isStretchy) {
            var accent;
            var width;
            if (group.label === "\\vec") {
              accent = staticSvg("vec", options);
              width = svgData.vec[1];
            } else {
              accent = makeOrd({
                type: "textord",
                mode: group.mode,
                text: group.label
              }, options);
              accent = assertSymbolDomNode(accent);
              accent.italic = 0;
              width = accent.width;
              if (accentBelow) clearance += accent.depth;
            }
            accentBody = makeSpan(["accent-body"], [accent]);
            var accentFull = group.label === "\\textcircled";
            if (accentFull) {
              accentBody.classes.push("accent-full");
              clearance = body.height;
            }
            var left = skew;
            if (!accentFull) left -= width / 2;
            accentBody.style.left = makeEm(left);
            if (group.label === "\\textcircled") accentBody.style.top = ".2em";
            accentBody = makeVList({
              positionType: "firstBaseline",
              children: [{
                type: "elem",
                elem: body
              }, {
                type: "kern",
                size: -clearance
              }, {
                type: "elem",
                elem: accentBody
              }]
            });
          } else {
            accentBody = stretchySvg(group, options);
            accentBody = makeVList({
              positionType: "firstBaseline",
              children: [{
                type: "elem",
                elem: body
              }, {
                type: "elem",
                elem: accentBody,
                wrapperClasses: ["svg-align"],
                wrapperStyle: skew > 0 ? {
                  width: "calc(100% - " + makeEm(2 * skew) + ")",
                  marginLeft: makeEm(2 * skew)
                } : void 0
              }]
            });
          }
          var accentWrap = makeSpan(["mord", "katex-accent"], [accentBody], options);
          if (supSubGroup) {
            supSubGroup.children[0] = accentWrap;
            supSubGroup.height = Math.max(accentWrap.height, supSubGroup.height);
            supSubGroup.classes[0] = "mord";
            return supSubGroup;
          } else return accentWrap;
        };
        mathmlBuilder$9 = function mathmlBuilder$9(group, options) {
          var accentNode = group.isStretchy ? stretchyMathML(group.label) : new MathNode("mo", [makeText(group.label, group.mode)]);
          var node = new MathNode("mover", [buildGroup(group.base, options), accentNode]);
          node.setAttribute("accent", "true");
          return node;
        };
        NON_STRETCHY_ACCENT_REGEX = new RegExp(["\\acute", "\\grave", "\\ddot", "\\tilde", "\\bar", "\\breve", "\\check", "\\hat", "\\vec", "\\dot", "\\mathring"].map(function (accent) {
          return "\\" + accent;
        }).join("|"));
        defineFunction({
          type: "accent",
          names: ["\\acute", "\\grave", "\\ddot", "\\tilde", "\\bar", "\\breve", "\\check", "\\hat", "\\vec", "\\dot", "\\mathring", "\\widecheck", "\\widehat", "\\widetilde", "\\overrightarrow", "\\overleftarrow", "\\Overrightarrow", "\\overleftrightarrow", "\\overgroup", "\\overlinesegment", "\\overleftharpoon", "\\overrightharpoon"],
          numArgs: 1,
          handler: function handler(context, args) {
            var base = normalizeArgument(args[0]);
            var isStretchy = !NON_STRETCHY_ACCENT_REGEX.test(context.funcName);
            var isShifty = !isStretchy || context.funcName === "\\widehat" || context.funcName === "\\widetilde" || context.funcName === "\\widecheck";
            return {
              type: "accent",
              mode: context.parser.mode,
              label: context.funcName,
              isStretchy: isStretchy,
              isShifty: isShifty,
              base: base
            };
          },
          htmlBuilder: htmlBuilder$a,
          mathmlBuilder: mathmlBuilder$9
        });
        defineFunction({
          type: "accent",
          names: ["\\'", "\\`", "\\^", "\\~", "\\=", "\\u", "\\.", "\\\"", "\\c", "\\r", "\\H", "\\v", "\\textcircled"],
          numArgs: 1,
          allowedInText: true,
          allowedInMath: true,
          argTypes: ["primitive"],
          handler: function handler(context, args) {
            var base = args[0];
            var mode = context.parser.mode;
            if (mode === "math") {
              handleStrict({
                strict: context.parser.settings.strict,
                errorCode: "mathVsTextAccents",
                errorMsg: "LaTeX's accent " + context.funcName + " works only in text mode",
                report: true
              });
              mode = "text";
            }
            return {
              type: "accent",
              mode: mode,
              label: context.funcName,
              isStretchy: false,
              isShifty: true,
              base: base
            };
          }
        });
        defineFunction({
          type: "accentUnder",
          names: ["\\underleftarrow", "\\underrightarrow", "\\underleftrightarrow", "\\undergroup", "\\underlinesegment", "\\utilde"],
          numArgs: 1,
          handler: function handler(_ref, args) {
            var parser = _ref.parser,
              funcName = _ref.funcName;
            var base = args[0];
            return {
              type: "accentUnder",
              mode: parser.mode,
              label: funcName,
              base: base
            };
          },
          htmlBuilder: function htmlBuilder(group, options) {
            var innerGroup = buildGroup$1(group.base, options);
            var accentBody = stretchySvg(group, options);
            var kern = group.label === "\\utilde" ? .12 : 0;
            return makeSpan(["mord", "accentunder"], [makeVList({
              positionType: "top",
              positionData: innerGroup.height,
              children: [{
                type: "elem",
                elem: accentBody,
                wrapperClasses: ["svg-align"]
              }, {
                type: "kern",
                size: kern
              }, {
                type: "elem",
                elem: innerGroup
              }]
            })], options);
          },
          mathmlBuilder: function mathmlBuilder(group, options) {
            var accentNode = stretchyMathML(group.label);
            var node = new MathNode("munder", [buildGroup(group.base, options), accentNode]);
            node.setAttribute("accentunder", "true");
            return node;
          }
        });
        paddedNode = function paddedNode(group) {
          var node = new MathNode("mpadded", group ? [group] : []);
          node.setAttribute("width", "+0.6em");
          node.setAttribute("lspace", "0.3em");
          return node;
        };
        defineFunction({
          type: "xArrow",
          names: ["\\xleftarrow", "\\xrightarrow", "\\xLeftarrow", "\\xRightarrow", "\\xleftrightarrow", "\\xLeftrightarrow", "\\xhookleftarrow", "\\xhookrightarrow", "\\xmapsto", "\\xrightharpoondown", "\\xrightharpoonup", "\\xleftharpoondown", "\\xleftharpoonup", "\\xrightleftharpoons", "\\xleftrightharpoons", "\\xlongequal", "\\xtwoheadrightarrow", "\\xtwoheadleftarrow", "\\xtofrom", "\\xrightleftarrows", "\\xrightequilibrium", "\\xleftequilibrium", "\\\\cdrightarrow", "\\\\cdleftarrow", "\\\\cdlongequal"],
          numArgs: 1,
          numOptionalArgs: 1,
          handler: function handler(_ref, args, optArgs) {
            var parser = _ref.parser,
              funcName = _ref.funcName;
            return {
              type: "xArrow",
              mode: parser.mode,
              label: funcName,
              body: args[0],
              below: optArgs[0]
            };
          },
          htmlBuilder: function htmlBuilder(group, options) {
            var style = options.style;
            var newOptions = options.havingStyle(style.sup());
            var upperGroup = wrapFragment(buildGroup$1(group.body, newOptions, options), options);
            var arrowPrefix = group.label.slice(0, 2) === "\\x" ? "x" : "cd";
            upperGroup.classes.push(arrowPrefix + "-arrow-pad");
            var lowerGroup;
            if (group.below) {
              newOptions = options.havingStyle(style.sub());
              lowerGroup = wrapFragment(buildGroup$1(group.below, newOptions, options), options);
              lowerGroup.classes.push(arrowPrefix + "-arrow-pad");
            }
            var arrowBody = stretchySvg(group, options);
            var arrowShift = -options.fontMetrics().axisHeight + .5 * arrowBody.height;
            var upperShift = -options.fontMetrics().axisHeight - .5 * arrowBody.height - .111;
            if (upperGroup.depth > .25 || group.label === "\\xleftequilibrium") upperShift -= upperGroup.depth;
            var vlist;
            if (lowerGroup) {
              var lowerShift = -options.fontMetrics().axisHeight + lowerGroup.height + .5 * arrowBody.height + .111;
              vlist = makeVList({
                positionType: "individualShift",
                children: [{
                  type: "elem",
                  elem: upperGroup,
                  shift: upperShift
                }, {
                  type: "elem",
                  elem: arrowBody,
                  shift: arrowShift,
                  wrapperClasses: ["svg-align"]
                }, {
                  type: "elem",
                  elem: lowerGroup,
                  shift: lowerShift
                }]
              });
            } else vlist = makeVList({
              positionType: "individualShift",
              children: [{
                type: "elem",
                elem: upperGroup,
                shift: upperShift
              }, {
                type: "elem",
                elem: arrowBody,
                shift: arrowShift,
                wrapperClasses: ["svg-align"]
              }]
            });
            return makeSpan(["mrel", "x-arrow"], [vlist], options);
          },
          mathmlBuilder: function mathmlBuilder(group, options) {
            var arrowNode = stretchyMathML(group.label);
            arrowNode.setAttribute("minsize", group.label.charAt(0) === "x" ? "1.75em" : "3.0em");
            var node;
            if (group.body) {
              var upperNode = paddedNode(buildGroup(group.body, options));
              if (group.below) {
                var lowerNode = paddedNode(buildGroup(group.below, options));
                node = new MathNode("munderover", [arrowNode, lowerNode, upperNode]);
              } else node = new MathNode("mover", [arrowNode, upperNode]);
            } else if (group.below) {
              var _lowerNode = paddedNode(buildGroup(group.below, options));
              node = new MathNode("munder", [arrowNode, _lowerNode]);
            } else {
              node = paddedNode();
              node = new MathNode("mover", [arrowNode, node]);
            }
            return node;
          }
        });
        defineFunction({
          type: "mclass",
          names: ["\\mathord", "\\mathbin", "\\mathrel", "\\mathopen", "\\mathclose", "\\mathpunct", "\\mathinner"],
          numArgs: 1,
          primitive: true,
          handler: function handler(_ref, args) {
            var parser = _ref.parser,
              funcName = _ref.funcName;
            var body = args[0];
            return {
              type: "mclass",
              mode: parser.mode,
              mclass: "m" + funcName.slice(5),
              body: ordargument(body),
              isCharacterBox: isCharacterBox(body)
            };
          },
          htmlBuilder: htmlBuilder$9,
          mathmlBuilder: mathmlBuilder$8
        });
        binrelClass = function binrelClass(arg) {
          var atom = arg.type === "ordgroup" && arg.body.length ? arg.body[0] : arg;
          if (atom.type === "atom" && (atom.family === "bin" || atom.family === "rel")) return "m" + atom.family;else return "mord";
        };
        defineFunction({
          type: "mclass",
          names: ["\\@binrel"],
          numArgs: 2,
          handler: function handler(_ref2, args) {
            return {
              type: "mclass",
              mode: _ref2.parser.mode,
              mclass: binrelClass(args[0]),
              body: ordargument(args[1]),
              isCharacterBox: isCharacterBox(args[1])
            };
          }
        });
        defineFunction({
          type: "mclass",
          names: ["\\stackrel", "\\overset", "\\underset"],
          numArgs: 2,
          handler: function handler(_ref3, args) {
            var parser = _ref3.parser,
              funcName = _ref3.funcName;
            var baseArg = args[1];
            var shiftedArg = args[0];
            var mclass;
            if (funcName !== "\\stackrel") mclass = binrelClass(baseArg);else mclass = "mrel";
            var baseOp = {
              type: "op",
              mode: baseArg.mode,
              limits: true,
              alwaysHandleSupSub: true,
              parentIsSupSub: false,
              symbol: false,
              suppressBaseShift: funcName !== "\\stackrel",
              body: ordargument(baseArg)
            };
            var supsub = funcName === "\\underset" ? {
              type: "supsub",
              mode: shiftedArg.mode,
              base: baseOp,
              sub: shiftedArg
            } : {
              type: "supsub",
              mode: shiftedArg.mode,
              base: baseOp,
              sup: shiftedArg
            };
            return {
              type: "mclass",
              mode: parser.mode,
              mclass: mclass,
              body: [supsub],
              isCharacterBox: isCharacterBox(supsub)
            };
          }
        });
        defineFunction({
          type: "pmb",
          names: ["\\pmb"],
          numArgs: 1,
          allowedInText: true,
          handler: function handler(_ref, args) {
            return {
              type: "pmb",
              mode: _ref.parser.mode,
              mclass: binrelClass(args[0]),
              body: ordargument(args[0])
            };
          },
          htmlBuilder: function htmlBuilder(group, options) {
            var elements = buildExpression$1(group.body, options, true);
            var node = makeSpan([group.mclass], elements, options);
            node.style.textShadow = "0.02em 0.01em 0.04px";
            return node;
          },
          mathmlBuilder: function mathmlBuilder(group, style) {
            var inner = buildExpression(group.body, style);
            var node = new MathNode("mstyle", inner);
            node.setAttribute("style", "text-shadow: 0.02em 0.01em 0.04px");
            return node;
          }
        });
        cdArrowFunctionName = {
          ">": "\\\\cdrightarrow",
          "<": "\\\\cdleftarrow",
          "=": "\\\\cdlongequal",
          "A": "\\uparrow",
          "V": "\\downarrow",
          "|": "\\Vert",
          ".": "no arrow"
        };
        newCell = function newCell() {
          return {
            type: "styling",
            body: [],
            mode: "math",
            style: "display",
            resetFont: true
          };
        };
        isStartOfArrow = function isStartOfArrow(node) {
          return node.type === "textord" && node.text === "@";
        };
        isLabelEnd = function isLabelEnd(node, endChar) {
          return (node.type === "mathord" || node.type === "atom") && node.text === endChar;
        };
        defineFunction({
          type: "cdlabel",
          names: ["\\\\cdleft", "\\\\cdright"],
          numArgs: 1,
          handler: function handler(_ref, args) {
            var parser = _ref.parser,
              funcName = _ref.funcName;
            return {
              type: "cdlabel",
              mode: parser.mode,
              side: funcName.slice(4),
              label: args[0]
            };
          },
          htmlBuilder: function htmlBuilder(group, options) {
            var newOptions = options.havingStyle(options.style.sup());
            var label = wrapFragment(buildGroup$1(group.label, newOptions, options), options);
            label.classes.push("cd-label-" + group.side);
            label.style.bottom = makeEm(.8 - label.depth);
            label.height = 0;
            label.depth = 0;
            return label;
          },
          mathmlBuilder: function mathmlBuilder(group, options) {
            var label = new MathNode("mrow", [buildGroup(group.label, options)]);
            label = new MathNode("mpadded", [label]);
            label.setAttribute("width", "0");
            if (group.side === "left") label.setAttribute("lspace", "-1width");
            label.setAttribute("voffset", "0.7em");
            label = new MathNode("mstyle", [label]);
            label.setAttribute("displaystyle", "false");
            label.setAttribute("scriptlevel", "1");
            return label;
          }
        });
        defineFunction({
          type: "cdlabelparent",
          names: ["\\\\cdparent"],
          numArgs: 1,
          handler: function handler(_ref2, args) {
            return {
              type: "cdlabelparent",
              mode: _ref2.parser.mode,
              fragment: args[0]
            };
          },
          htmlBuilder: function htmlBuilder(group, options) {
            var parent = wrapFragment(buildGroup$1(group.fragment, options), options);
            parent.classes.push("cd-vert-arrow");
            return parent;
          },
          mathmlBuilder: function mathmlBuilder(group, options) {
            return new MathNode("mrow", [buildGroup(group.fragment, options)]);
          }
        });
        defineFunction({
          type: "textord",
          names: ["\\@char"],
          numArgs: 1,
          allowedInText: true,
          handler: function handler(_ref, args) {
            var parser = _ref.parser;
            var number = assertCharacterGroup(assertNodeType(args[0], "ordgroup"), "\\@char has non-numeric argument");
            var code = parseInt(number);
            var text;
            if (isNaN(code)) throw new ParseError("\\@char has non-numeric argument " + number);else if (code < 0 || code > 1114111) throw new ParseError("\\@char with invalid code point " + number);else if (code <= 65535) text = String.fromCharCode(code);else {
              code -= 65536;
              text = String.fromCharCode((code >> 10) + 55296, (code & 1023) + 56320);
            }
            return {
              type: "textord",
              mode: parser.mode,
              text: text
            };
          }
        });
        htmlBuilder$8 = function htmlBuilder$8(group, options) {
          return makeFragment(buildExpression$1(group.body, options.withColor(group.color), false));
        };
        mathmlBuilder$7 = function mathmlBuilder$7(group, options) {
          var inner = buildExpression(group.body, options.withColor(group.color));
          var node = new MathNode("mstyle", inner);
          node.setAttribute("mathcolor", group.color);
          return node;
        };
        defineFunction({
          type: "color",
          names: ["\\textcolor"],
          numArgs: 2,
          allowedInText: true,
          argTypes: ["color", "original"],
          handler: function handler(_ref, args) {
            var parser = _ref.parser;
            var color = assertNodeType(args[0], "color-token").color;
            var body = args[1];
            return {
              type: "color",
              mode: parser.mode,
              color: color,
              body: ordargument(body)
            };
          },
          htmlBuilder: htmlBuilder$8,
          mathmlBuilder: mathmlBuilder$7
        });
        defineFunction({
          type: "color",
          names: ["\\color"],
          numArgs: 1,
          allowedInText: true,
          argTypes: ["color"],
          handler: function handler(_ref2, args) {
            var parser = _ref2.parser,
              breakOnTokenText = _ref2.breakOnTokenText;
            var color = assertNodeType(args[0], "color-token").color;
            parser.gullet.macros.set("\\current@color", color);
            var body = parser.parseExpression(true, breakOnTokenText);
            return {
              type: "color",
              mode: parser.mode,
              color: color,
              body: body
            };
          }
        });
        defineFunction({
          type: "cr",
          names: ["\\\\"],
          numArgs: 0,
          numOptionalArgs: 0,
          allowedInText: true,
          handler: function handler(_ref) {
            var parser = _ref.parser;
            var size = parser.gullet.future().text === "[" ? parser.parseSizeGroup(true) : null;
            var newLine = !parser.settings.displayMode || !handleStrict({
              strict: parser.settings.strict,
              errorCode: "newLineInDisplayMode",
              errorMsg: "In LaTeX, \\\\ or \\newline does nothing in display mode",
              report: false
            });
            return {
              type: "cr",
              mode: parser.mode,
              newLine: newLine,
              size: size && assertNodeType(size, "size").value
            };
          },
          htmlBuilder: function htmlBuilder(group, options) {
            var span = makeSpan(["mspace"], [], options);
            if (group.newLine) {
              span.classes.push("katex-newline");
              if (group.size) span.style.marginTop = makeEm(calculateSize(group.size, options));
            }
            return span;
          },
          mathmlBuilder: function mathmlBuilder(group, options) {
            var node = new MathNode("mspace");
            if (group.newLine) {
              node.setAttribute("linebreak", "newline");
              if (group.size) node.setAttribute("height", makeEm(calculateSize(group.size, options)));
            }
            return node;
          }
        });
        globalMap = {
          "\\global": "\\global",
          "\\long": "\\\\globallong",
          "\\\\globallong": "\\\\globallong",
          "\\def": "\\gdef",
          "\\gdef": "\\gdef",
          "\\edef": "\\xdef",
          "\\xdef": "\\xdef",
          "\\let": "\\\\globallet",
          "\\futurelet": "\\\\globalfuture"
        };
        checkControlSequence = function checkControlSequence(tok) {
          var name = tok.text;
          if (/^(?:[\\{}$&#^_]|EOF)$/.test(name)) throw new ParseError("Expected a control sequence", tok);
          return name;
        };
        getRHS = function getRHS(parser) {
          var tok = parser.gullet.popToken();
          if (tok.text === "=") {
            tok = parser.gullet.popToken();
            if (tok.text === " ") tok = parser.gullet.popToken();
          }
          return tok;
        };
        letCommand = function letCommand(parser, name, tok, global) {
          var macro = parser.gullet.macros.get(tok.text);
          if (macro == null) {
            tok.noexpand = true;
            macro = {
              tokens: [tok],
              numArgs: 0,
              unexpandable: !parser.gullet.isExpandable(tok.text)
            };
          }
          parser.gullet.macros.set(name, macro, global);
        };
        defineFunction({
          type: "internal",
          names: ["\\global", "\\long", "\\\\globallong"],
          numArgs: 0,
          allowedInText: true,
          handler: function handler(_ref) {
            var parser = _ref.parser,
              funcName = _ref.funcName;
            parser.consumeSpaces();
            var token = parser.fetch();
            if (globalMap[token.text]) {
              if (funcName === "\\global" || funcName === "\\\\globallong") token.text = globalMap[token.text];
              return assertNodeType(parser.parseFunction(), "internal");
            }
            throw new ParseError("Invalid token after macro prefix", token);
          }
        });
        defineFunction({
          type: "internal",
          names: ["\\def", "\\gdef", "\\edef", "\\xdef"],
          numArgs: 0,
          allowedInText: true,
          primitive: true,
          handler: function handler(_ref2) {
            var parser = _ref2.parser,
              funcName = _ref2.funcName;
            var tok = parser.gullet.popToken();
            var name = tok.text;
            if (/^(?:[\\{}$&#^_]|EOF)$/.test(name)) throw new ParseError("Expected a control sequence", tok);
            var numArgs = 0;
            var insert;
            var delimiters = [[]];
            while (parser.gullet.future().text !== "{") {
              tok = parser.gullet.popToken();
              if (tok.text === "#") {
                if (parser.gullet.future().text === "{") {
                  insert = parser.gullet.future();
                  delimiters[numArgs].push("{");
                  break;
                }
                tok = parser.gullet.popToken();
                if (!/^[1-9]$/.test(tok.text)) throw new ParseError("Invalid argument number \"" + tok.text + "\"");
                if (parseInt(tok.text) !== numArgs + 1) throw new ParseError("Argument number \"" + tok.text + "\" out of order");
                numArgs++;
                delimiters.push([]);
              } else if (tok.text === "EOF") throw new ParseError("Expected a macro definition");else delimiters[numArgs].push(tok.text);
            }
            var tokens = parser.gullet.consumeArg().tokens;
            if (insert) tokens.unshift(insert);
            if (funcName === "\\edef" || funcName === "\\xdef") {
              tokens = parser.gullet.expandTokens(tokens);
              tokens.reverse();
            }
            parser.gullet.macros.set(name, {
              tokens: tokens,
              numArgs: numArgs,
              delimiters: delimiters
            }, funcName === globalMap[funcName]);
            return {
              type: "internal",
              mode: parser.mode
            };
          }
        });
        defineFunction({
          type: "internal",
          names: ["\\let", "\\\\globallet"],
          numArgs: 0,
          allowedInText: true,
          primitive: true,
          handler: function handler(_ref3) {
            var parser = _ref3.parser,
              funcName = _ref3.funcName;
            var name = checkControlSequence(parser.gullet.popToken());
            parser.gullet.consumeSpaces();
            letCommand(parser, name, getRHS(parser), funcName === "\\\\globallet");
            return {
              type: "internal",
              mode: parser.mode
            };
          }
        });
        defineFunction({
          type: "internal",
          names: ["\\futurelet", "\\\\globalfuture"],
          numArgs: 0,
          allowedInText: true,
          primitive: true,
          handler: function handler(_ref4) {
            var parser = _ref4.parser,
              funcName = _ref4.funcName;
            var name = checkControlSequence(parser.gullet.popToken());
            var middle = parser.gullet.popToken();
            var tok = parser.gullet.popToken();
            letCommand(parser, name, tok, funcName === "\\\\globalfuture");
            parser.gullet.pushToken(tok);
            parser.gullet.pushToken(middle);
            return {
              type: "internal",
              mode: parser.mode
            };
          }
        });
        /**
        * This file deals with creating delimiters of various sizes. The TeXbook
        * discusses these routines on page 441-442, in the "Another subroutine sets box
        * x to a specified variable delimiter" paragraph.
        *
        * There are three main routines here. `makeSmallDelim` makes a delimiter in the
        * normal font, but in either text, script, or scriptscript style.
        * `makeLargeDelim` makes a delimiter in textstyle, but in one of the Size1,
        * Size2, Size3, or Size4 fonts. `makeStackedDelim` makes a delimiter out of
        * smaller pieces that are stacked on top of one another.
        *
        * The functions take a parameter `center`, which determines if the delimiter
        * should be centered around the axis.
        *
        * Then, there are three exposed functions. `sizedDelim` makes a delimiter in
        * one of the given sizes. This is used for things like `\bigl`.
        * `customSizedDelim` makes a delimiter with a given total height+depth. It is
        * called in places like `\sqrt`. `leftRightDelim` makes an appropriate
        * delimiter which surrounds an expression of a given height an depth. It is
        * used in `\left` and `\right`.
        */
        /**
        * Get the metrics for a given symbol and font, after transformation (i.e.
        * after following replacement from symbols.js)
        */
        getMetrics = function getMetrics(symbol, font, mode) {
          var metrics = getCharacterMetrics(symbols.math[symbol] && symbols.math[symbol].replace || symbol, font, mode);
          if (!metrics) throw new Error("Unsupported symbol " + symbol + " and font size " + font + ".");
          return metrics;
        };
        /**
        * Puts a delimiter span in a given style, and adds appropriate height, depth,
        * and maxFontSizes.
        */
        styleWrap = function styleWrap(delim, toStyle, options, classes) {
          var newOptions = options.havingBaseStyle(toStyle);
          var span = makeSpan(classes.concat(newOptions.sizingClasses(options)), [delim], options);
          var delimSizeMultiplier = newOptions.sizeMultiplier / options.sizeMultiplier;
          span.height *= delimSizeMultiplier;
          span.depth *= delimSizeMultiplier;
          span.maxFontSize = newOptions.sizeMultiplier;
          return span;
        };
        centerSpan = function centerSpan(span, options, style) {
          var newOptions = options.havingBaseStyle(style);
          var shift = (1 - options.sizeMultiplier / newOptions.sizeMultiplier) * options.fontMetrics().axisHeight;
          span.classes.push("delimcenter");
          span.style.top = makeEm(shift);
          span.height -= shift;
          span.depth += shift;
        };
        /**
        * Makes a small delimiter. This is a delimiter that comes in the Main-Regular
        * font, but is restyled to either be in textstyle, scriptstyle, or
        * scriptscriptstyle.
        */
        makeSmallDelim = function makeSmallDelim(delim, style, center, options, mode, classes) {
          var span = styleWrap(makeSymbol(delim, "Main-Regular", mode, options), style, options, classes);
          if (center) centerSpan(span, options, style);
          return span;
        };
        /**
        * Builds a symbol in the given font size (note size is an integer)
        */
        mathrmSize = function mathrmSize(value, size, mode, options) {
          return makeSymbol(value, "Size" + size + "-Regular", mode, options);
        };
        /**
        * Makes a large delimiter. This is a delimiter that comes in the Size1, Size2,
        * Size3, or Size4 fonts. It is always rendered in textstyle.
        */
        makeLargeDelim = function makeLargeDelim(delim, size, center, options, mode, classes) {
          var inner = mathrmSize(delim, size, mode, options);
          var span = styleWrap(makeSpan(["delimsizing", "size" + size], [inner], options), Style$1.TEXT, options, classes);
          if (center) centerSpan(span, options, Style$1.TEXT);
          return span;
        };
        /**
        * Make a span from a font glyph with the given offset and in the given font.
        * This is used in makeStackedDelim to make the stacking pieces for the delimiter.
        */
        makeGlyphSpan = function makeGlyphSpan(symbol, font, mode, options) {
          var sizeClass;
          if (font === "Size1-Regular") sizeClass = "delim-size1";else sizeClass = "delim-size4";
          return {
            type: "elem",
            elem: makeSpan(["delimsizinginner", sizeClass], [makeSpan([], [makeSymbol(symbol, font, mode, options)])])
          };
        };
        makeInner = function makeInner(ch, height, options) {
          var width = fontMetricsData["Size4-Regular"][ch.charCodeAt(0)] ? fontMetricsData["Size4-Regular"][ch.charCodeAt(0)][4] : fontMetricsData["Size1-Regular"][ch.charCodeAt(0)][4];
          var path = new PathNode("inner", innerPath(ch, Math.round(1e3 * height)));
          var span = makeSvgSpan([], [new SvgNode([path], {
            "width": makeEm(width),
            "height": makeEm(height),
            "style": "width:" + makeEm(width),
            "viewBox": "0 0 " + 1e3 * width + " " + Math.round(1e3 * height),
            "preserveAspectRatio": "xMinYMin"
          })], options);
          span.height = height;
          span.style.height = makeEm(height);
          span.style.width = makeEm(width);
          return {
            type: "elem",
            elem: span
          };
        };
        lapInEms = .008;
        lap = {
          type: "kern",
          size: -1 * lapInEms
        };
        verts = /* @__PURE__ */new Set(["|", "\\lvert", "\\rvert", "\\vert"]);
        doubleVerts = /* @__PURE__ */new Set(["\\|", "\\lVert", "\\rVert", "\\Vert"]);
        /**
        * Make a stacked delimiter out of a given delimiter, with the total height at
        * least `heightTotal`. This routine is mentioned on page 442 of the TeXbook.
        */
        makeStackedDelim = function makeStackedDelim(delim, heightTotal, center, options, mode, classes) {
          var top;
          var middle;
          var repeat;
          var bottom;
          var svgLabel = "";
          var viewBoxWidth = 0;
          top = repeat = bottom = delim;
          middle = null;
          var font = "Size1-Regular";
          if (delim === "\\uparrow") repeat = bottom = "⏐";else if (delim === "\\Uparrow") repeat = bottom = "‖";else if (delim === "\\downarrow") top = repeat = "⏐";else if (delim === "\\Downarrow") top = repeat = "‖";else if (delim === "\\updownarrow") {
            top = "\\uparrow";
            repeat = "⏐";
            bottom = "\\downarrow";
          } else if (delim === "\\Updownarrow") {
            top = "\\Uparrow";
            repeat = "‖";
            bottom = "\\Downarrow";
          } else if (verts.has(delim)) {
            repeat = "∣";
            svgLabel = "vert";
            viewBoxWidth = 333;
          } else if (doubleVerts.has(delim)) {
            repeat = "∥";
            svgLabel = "doublevert";
            viewBoxWidth = 556;
          } else if (delim === "[" || delim === "\\lbrack") {
            top = "⎡";
            repeat = "⎢";
            bottom = "⎣";
            font = "Size4-Regular";
            svgLabel = "lbrack";
            viewBoxWidth = 667;
          } else if (delim === "]" || delim === "\\rbrack") {
            top = "⎤";
            repeat = "⎥";
            bottom = "⎦";
            font = "Size4-Regular";
            svgLabel = "rbrack";
            viewBoxWidth = 667;
          } else if (delim === "\\lfloor" || delim === "⌊") {
            repeat = top = "⎢";
            bottom = "⎣";
            font = "Size4-Regular";
            svgLabel = "lfloor";
            viewBoxWidth = 667;
          } else if (delim === "\\lceil" || delim === "⌈") {
            top = "⎡";
            repeat = bottom = "⎢";
            font = "Size4-Regular";
            svgLabel = "lceil";
            viewBoxWidth = 667;
          } else if (delim === "\\rfloor" || delim === "⌋") {
            repeat = top = "⎥";
            bottom = "⎦";
            font = "Size4-Regular";
            svgLabel = "rfloor";
            viewBoxWidth = 667;
          } else if (delim === "\\rceil" || delim === "⌉") {
            top = "⎤";
            repeat = bottom = "⎥";
            font = "Size4-Regular";
            svgLabel = "rceil";
            viewBoxWidth = 667;
          } else if (delim === "(" || delim === "\\lparen") {
            top = "⎛";
            repeat = "⎜";
            bottom = "⎝";
            font = "Size4-Regular";
            svgLabel = "lparen";
            viewBoxWidth = 875;
          } else if (delim === ")" || delim === "\\rparen") {
            top = "⎞";
            repeat = "⎟";
            bottom = "⎠";
            font = "Size4-Regular";
            svgLabel = "rparen";
            viewBoxWidth = 875;
          } else if (delim === "\\{" || delim === "\\lbrace") {
            top = "⎧";
            middle = "⎨";
            bottom = "⎩";
            repeat = "⎪";
            font = "Size4-Regular";
          } else if (delim === "\\}" || delim === "\\rbrace") {
            top = "⎫";
            middle = "⎬";
            bottom = "⎭";
            repeat = "⎪";
            font = "Size4-Regular";
          } else if (delim === "\\lgroup" || delim === "⟮") {
            top = "⎧";
            bottom = "⎩";
            repeat = "⎪";
            font = "Size4-Regular";
          } else if (delim === "\\rgroup" || delim === "⟯") {
            top = "⎫";
            bottom = "⎭";
            repeat = "⎪";
            font = "Size4-Regular";
          } else if (delim === "\\lmoustache" || delim === "⎰") {
            top = "⎧";
            bottom = "⎭";
            repeat = "⎪";
            font = "Size4-Regular";
          } else if (delim === "\\rmoustache" || delim === "⎱") {
            top = "⎫";
            bottom = "⎩";
            repeat = "⎪";
            font = "Size4-Regular";
          }
          var topMetrics = getMetrics(top, font, mode);
          var topHeightTotal = topMetrics.height + topMetrics.depth;
          var repeatMetrics = getMetrics(repeat, font, mode);
          var repeatHeightTotal = repeatMetrics.height + repeatMetrics.depth;
          var bottomMetrics = getMetrics(bottom, font, mode);
          var bottomHeightTotal = bottomMetrics.height + bottomMetrics.depth;
          var middleHeightTotal = 0;
          var middleFactor = 1;
          if (middle !== null) {
            var middleMetrics = getMetrics(middle, font, mode);
            middleHeightTotal = middleMetrics.height + middleMetrics.depth;
            middleFactor = 2;
          }
          var minHeight = topHeightTotal + bottomHeightTotal + middleHeightTotal;
          var realHeightTotal = minHeight + Math.max(0, Math.ceil((heightTotal - minHeight) / (middleFactor * repeatHeightTotal))) * middleFactor * repeatHeightTotal;
          var axisHeight = options.fontMetrics().axisHeight;
          if (center) axisHeight *= options.sizeMultiplier;
          var depth = realHeightTotal / 2 - axisHeight;
          var stack = [];
          if (svgLabel.length > 0) {
            var midHeight = realHeightTotal - topHeightTotal - bottomHeightTotal;
            var viewBoxHeight = Math.round(realHeightTotal * 1e3);
            var pathStr = tallDelim(svgLabel, Math.round(midHeight * 1e3));
            var path = new PathNode(svgLabel, pathStr);
            var width = makeEm(viewBoxWidth / 1e3);
            var height = makeEm(viewBoxHeight / 1e3);
            var wrapper = makeSvgSpan([], [new SvgNode([path], {
              "width": width,
              "height": height,
              "viewBox": "0 0 " + viewBoxWidth + " " + viewBoxHeight
            })], options);
            wrapper.height = viewBoxHeight / 1e3;
            wrapper.style.width = width;
            wrapper.style.height = height;
            stack.push({
              type: "elem",
              elem: wrapper
            });
          } else {
            stack.push(makeGlyphSpan(bottom, font, mode, options));
            stack.push(lap);
            if (middle === null) {
              var innerHeight = realHeightTotal - topHeightTotal - bottomHeightTotal + 2 * lapInEms;
              stack.push(makeInner(repeat, innerHeight, options));
            } else {
              var _innerHeight = (realHeightTotal - topHeightTotal - bottomHeightTotal - middleHeightTotal) / 2 + 2 * lapInEms;
              stack.push(makeInner(repeat, _innerHeight, options));
              stack.push(lap);
              stack.push(makeGlyphSpan(middle, font, mode, options));
              stack.push(lap);
              stack.push(makeInner(repeat, _innerHeight, options));
            }
            stack.push(lap);
            stack.push(makeGlyphSpan(top, font, mode, options));
          }
          var newOptions = options.havingBaseStyle(Style$1.TEXT);
          return styleWrap(makeSpan(["delimsizing", "mult"], [makeVList({
            positionType: "bottom",
            positionData: depth,
            children: stack
          })], newOptions), Style$1.TEXT, options, classes);
        };
        vbPad = 80;
        emPad = .08;
        sqrtSvg = function sqrtSvg(sqrtName, height, viewBoxHeight, extraVinculum, options) {
          var path = sqrtPath(sqrtName, extraVinculum, viewBoxHeight);
          var pathNode = new PathNode(sqrtName, path);
          return makeSvgSpan(["hide-tail"], [new SvgNode([pathNode], {
            "width": "400em",
            "height": makeEm(height),
            "viewBox": "0 0 400000 " + viewBoxHeight,
            "preserveAspectRatio": "xMinYMin slice"
          })], options);
        };
        /**
        * Make a sqrt image of the given height,
        */
        makeSqrtImage = function makeSqrtImage(height, options) {
          var newOptions = options.havingBaseSizing();
          var delim = traverseSequence("\\surd", height * newOptions.sizeMultiplier, stackLargeDelimiterSequence, newOptions);
          var sizeMultiplier = newOptions.sizeMultiplier;
          var extraVinculum = Math.max(0, options.minRuleThickness - options.fontMetrics().sqrtRuleThickness);
          var span;
          var spanHeight;
          var texHeight;
          var viewBoxHeight;
          var advanceWidth;
          if (delim.type === "small") {
            viewBoxHeight = 1e3 + 1e3 * extraVinculum + vbPad;
            if (height < 1) sizeMultiplier = 1;else if (height < 1.4) sizeMultiplier = .7;
            spanHeight = (1 + extraVinculum + emPad) / sizeMultiplier;
            texHeight = (1 + extraVinculum) / sizeMultiplier;
            span = sqrtSvg("sqrtMain", spanHeight, viewBoxHeight, extraVinculum, options);
            span.style.minWidth = "0.853em";
            advanceWidth = .833 / sizeMultiplier;
          } else if (delim.type === "large") {
            viewBoxHeight = (1e3 + vbPad) * sizeToMaxHeight[delim.size];
            texHeight = (sizeToMaxHeight[delim.size] + extraVinculum) / sizeMultiplier;
            spanHeight = (sizeToMaxHeight[delim.size] + extraVinculum + emPad) / sizeMultiplier;
            span = sqrtSvg("sqrtSize" + delim.size, spanHeight, viewBoxHeight, extraVinculum, options);
            span.style.minWidth = "1.02em";
            advanceWidth = 1 / sizeMultiplier;
          } else {
            spanHeight = height + extraVinculum + emPad;
            texHeight = height + extraVinculum;
            viewBoxHeight = Math.floor(1e3 * height + extraVinculum) + vbPad;
            span = sqrtSvg("sqrtTall", spanHeight, viewBoxHeight, extraVinculum, options);
            span.style.minWidth = "0.742em";
            advanceWidth = 1.056;
          }
          span.height = texHeight;
          span.style.height = makeEm(spanHeight);
          return {
            span: span,
            advanceWidth: advanceWidth,
            ruleWidth: (options.fontMetrics().sqrtRuleThickness + extraVinculum) * sizeMultiplier
          };
        };
        stackLargeDelimiters = /* @__PURE__ */new Set(["(", "\\lparen", ")", "\\rparen", "[", "\\lbrack", "]", "\\rbrack", "\\{", "\\lbrace", "\\}", "\\rbrace", "\\lfloor", "\\rfloor", "⌊", "⌋", "\\lceil", "\\rceil", "⌈", "⌉", "\\surd"]);
        stackAlwaysDelimiters = /* @__PURE__ */new Set(["\\uparrow", "\\downarrow", "\\updownarrow", "\\Uparrow", "\\Downarrow", "\\Updownarrow", "|", "\\|", "\\vert", "\\Vert", "\\lvert", "\\rvert", "\\lVert", "\\rVert", "\\lgroup", "\\rgroup", "⟮", "⟯", "\\lmoustache", "\\rmoustache", "⎰", "⎱"]);
        stackNeverDelimiters = /* @__PURE__ */new Set(["<", ">", "\\langle", "\\rangle", "/", "\\backslash", "\\lt", "\\gt"]);
        sizeToMaxHeight = [0, 1.2, 1.8, 2.4, 3];
        /**
        * Used to create a delimiter of a specific size, where `size` is 1, 2, 3, or 4.
        */
        makeSizedDelim = function makeSizedDelim(delim, size, options, mode, classes) {
          if (delim === "<" || delim === "\\lt" || delim === "⟨") delim = "\\langle";else if (delim === ">" || delim === "\\gt" || delim === "⟩") delim = "\\rangle";
          if (stackLargeDelimiters.has(delim) || stackNeverDelimiters.has(delim)) return makeLargeDelim(delim, size, false, options, mode, classes);else if (stackAlwaysDelimiters.has(delim)) return makeStackedDelim(delim, sizeToMaxHeight[size], false, options, mode, classes);else throw new ParseError("Illegal delimiter: '" + delim + "'");
        };
        stackNeverDelimiterSequence = [{
          type: "small",
          style: Style$1.SCRIPTSCRIPT
        }, {
          type: "small",
          style: Style$1.SCRIPT
        }, {
          type: "small",
          style: Style$1.TEXT
        }, {
          type: "large",
          size: 1
        }, {
          type: "large",
          size: 2
        }, {
          type: "large",
          size: 3
        }, {
          type: "large",
          size: 4
        }];
        stackAlwaysDelimiterSequence = [{
          type: "small",
          style: Style$1.SCRIPTSCRIPT
        }, {
          type: "small",
          style: Style$1.SCRIPT
        }, {
          type: "small",
          style: Style$1.TEXT
        }, {
          type: "stack"
        }];
        stackLargeDelimiterSequence = [{
          type: "small",
          style: Style$1.SCRIPTSCRIPT
        }, {
          type: "small",
          style: Style$1.SCRIPT
        }, {
          type: "small",
          style: Style$1.TEXT
        }, {
          type: "large",
          size: 1
        }, {
          type: "large",
          size: 2
        }, {
          type: "large",
          size: 3
        }, {
          type: "large",
          size: 4
        }, {
          type: "stack"
        }];
        /**
        * Get the font used in a delimiter based on what kind of delimiter it is.
        * TODO(#963) Use more specific font family return type once that is introduced.
        */
        delimTypeToFont = function delimTypeToFont(type) {
          if (type.type === "small") return "Main-Regular";else if (type.type === "large") return "Size" + type.size + "-Regular";else if (type.type === "stack") return "Size4-Regular";else {
            var delimKind = type.type;
            throw new Error("Add support for delim type '" + delimKind + "' here.");
          }
        };
        /**
        * Traverse a sequence of types of delimiters to decide what kind of delimiter
        * should be used to create a delimiter of the given height+depth.
        */
        traverseSequence = function traverseSequence(delim, height, sequence, options) {
          for (var i = Math.min(2, 3 - options.style.size); i < sequence.length; i++) {
            var delimType = sequence[i];
            if (delimType.type === "stack") break;
            var metrics = getMetrics(delim, delimTypeToFont(delimType), "math");
            var heightDepth = metrics.height + metrics.depth;
            if (delimType.type === "small") {
              var newOptions = options.havingBaseStyle(delimType.style);
              heightDepth *= newOptions.sizeMultiplier;
            }
            if (heightDepth > height) return delimType;
          }
          return sequence[sequence.length - 1];
        };
        /**
        * Make a delimiter of a given height+depth, with optional centering. Here, we
        * traverse the sequences, and create a delimiter that the sequence tells us to.
        */
        makeCustomSizedDelim = function makeCustomSizedDelim(delim, height, center, options, mode, classes) {
          if (delim === "<" || delim === "\\lt" || delim === "⟨") delim = "\\langle";else if (delim === ">" || delim === "\\gt" || delim === "⟩") delim = "\\rangle";
          var sequence;
          if (stackNeverDelimiters.has(delim)) sequence = stackNeverDelimiterSequence;else if (stackLargeDelimiters.has(delim)) sequence = stackLargeDelimiterSequence;else sequence = stackAlwaysDelimiterSequence;
          var delimType = traverseSequence(delim, height, sequence, options);
          if (delimType.type === "small") return makeSmallDelim(delim, delimType.style, center, options, mode, classes);else if (delimType.type === "large") return makeLargeDelim(delim, delimType.size, center, options, mode, classes);else return makeStackedDelim(delim, height, center, options, mode, classes);
        };
        /**
        * Make a delimiter for use with `\left` and `\right`, given a height and depth
        * of an expression that the delimiters surround.
        */
        makeLeftRightDelim = function makeLeftRightDelim(delim, height, depth, options, mode, classes) {
          var axisHeight = options.fontMetrics().axisHeight * options.sizeMultiplier;
          var delimiterFactor = 901;
          var delimiterExtend = 5 / options.fontMetrics().ptPerEm;
          var maxDistFromAxis = Math.max(height - axisHeight, depth + axisHeight);
          return makeCustomSizedDelim(delim, Math.max(maxDistFromAxis / 500 * delimiterFactor, 2 * maxDistFromAxis - delimiterExtend), true, options, mode, classes);
        };
        delimiterSizes = {
          "\\bigl": {
            mclass: "mopen",
            size: 1
          },
          "\\Bigl": {
            mclass: "mopen",
            size: 2
          },
          "\\biggl": {
            mclass: "mopen",
            size: 3
          },
          "\\Biggl": {
            mclass: "mopen",
            size: 4
          },
          "\\bigr": {
            mclass: "mclose",
            size: 1
          },
          "\\Bigr": {
            mclass: "mclose",
            size: 2
          },
          "\\biggr": {
            mclass: "mclose",
            size: 3
          },
          "\\Biggr": {
            mclass: "mclose",
            size: 4
          },
          "\\bigm": {
            mclass: "mrel",
            size: 1
          },
          "\\Bigm": {
            mclass: "mrel",
            size: 2
          },
          "\\biggm": {
            mclass: "mrel",
            size: 3
          },
          "\\Biggm": {
            mclass: "mrel",
            size: 4
          },
          "\\big": {
            mclass: "mord",
            size: 1
          },
          "\\Big": {
            mclass: "mord",
            size: 2
          },
          "\\bigg": {
            mclass: "mord",
            size: 3
          },
          "\\Bigg": {
            mclass: "mord",
            size: 4
          }
        };
        delimiters = /* @__PURE__ */new Set(["(", "\\lparen", ")", "\\rparen", "[", "\\lbrack", "]", "\\rbrack", "\\{", "\\lbrace", "\\}", "\\rbrace", "\\lfloor", "\\rfloor", "⌊", "⌋", "\\lceil", "\\rceil", "⌈", "⌉", "<", ">", "\\langle", "⟨", "\\rangle", "⟩", "\\lt", "\\gt", "\\lvert", "\\rvert", "\\lVert", "\\rVert", "\\lgroup", "\\rgroup", "⟮", "⟯", "\\lmoustache", "\\rmoustache", "⎰", "⎱", "/", "\\backslash", "|", "\\vert", "\\|", "\\Vert", "\\uparrow", "\\Uparrow", "\\downarrow", "\\Downarrow", "\\updownarrow", "\\Updownarrow", "."]);
        defineFunction({
          type: "delimsizing",
          names: ["\\bigl", "\\Bigl", "\\biggl", "\\Biggl", "\\bigr", "\\Bigr", "\\biggr", "\\Biggr", "\\bigm", "\\Bigm", "\\biggm", "\\Biggm", "\\big", "\\Big", "\\bigg", "\\Bigg"],
          numArgs: 1,
          argTypes: ["primitive"],
          handler: function handler(context, args) {
            var delim = checkDelimiter(normalizeArgument(args[0]), context);
            return {
              type: "delimsizing",
              mode: context.parser.mode,
              size: delimiterSizes[context.funcName].size,
              mclass: delimiterSizes[context.funcName].mclass,
              delim: delim.text
            };
          },
          htmlBuilder: function htmlBuilder(group, options) {
            if (group.delim === ".") return makeSpan([group.mclass]);
            return makeSizedDelim(group.delim, group.size, options, group.mode, [group.mclass]);
          },
          mathmlBuilder: function mathmlBuilder(group) {
            var children = [];
            if (group.delim !== ".") children.push(makeText(group.delim, group.mode));
            var node = new MathNode("mo", children);
            if (group.mclass === "mopen" || group.mclass === "mclose") node.setAttribute("fence", "true");else node.setAttribute("fence", "false");
            node.setAttribute("stretchy", "true");
            var size = makeEm(sizeToMaxHeight[group.size]);
            node.setAttribute("minsize", size);
            node.setAttribute("maxsize", size);
            return node;
          }
        });
        defineFunction({
          type: "leftright-right",
          names: ["\\right"],
          numArgs: 1,
          primitive: true,
          handler: function handler(context, args) {
            var color = context.parser.gullet.macros.get("\\current@color");
            if (color && typeof color !== "string") throw new ParseError("\\current@color set to non-string in \\right");
            return {
              type: "leftright-right",
              mode: context.parser.mode,
              delim: checkDelimiter(args[0], context).text,
              color: color
            };
          }
        });
        defineFunction({
          type: "leftright",
          names: ["\\left"],
          numArgs: 1,
          primitive: true,
          handler: function handler(context, args) {
            var delim = checkDelimiter(args[0], context);
            var parser = context.parser;
            ++parser.leftrightDepth;
            var body = parser.parseExpression(false);
            --parser.leftrightDepth;
            parser.expect("\\right", false);
            var right = assertNodeType(parser.parseFunction(), "leftright-right");
            return {
              type: "leftright",
              mode: parser.mode,
              body: body,
              left: delim.text,
              right: right.delim,
              rightColor: right.color
            };
          },
          htmlBuilder: function htmlBuilder(group, options) {
            assertParsed(group);
            var inner = buildExpression$1(group.body, options, true, ["mopen", "mclose"]);
            var innerHeight = 0;
            var innerDepth = 0;
            var hadMiddle = false;
            for (var i = 0; i < inner.length; i++) if (isMiddleDelimNode(inner[i])) hadMiddle = true;else {
              innerHeight = Math.max(inner[i].height, innerHeight);
              innerDepth = Math.max(inner[i].depth, innerDepth);
            }
            innerHeight *= options.sizeMultiplier;
            innerDepth *= options.sizeMultiplier;
            var leftDelim;
            if (group.left === ".") leftDelim = makeNullDelimiter(options, ["mopen"]);else leftDelim = makeLeftRightDelim(group.left, innerHeight, innerDepth, options, group.mode, ["mopen"]);
            inner.unshift(leftDelim);
            if (hadMiddle) for (var _i = 1; _i < inner.length; _i++) {
              var middleDelim = inner[_i];
              if (isMiddleDelimNode(middleDelim)) {
                var isMiddle = middleDelim.isMiddle;
                inner[_i] = makeLeftRightDelim(isMiddle.delim, innerHeight, innerDepth, isMiddle.options, group.mode, []);
              }
            }
            var rightDelim;
            if (group.right === ".") rightDelim = makeNullDelimiter(options, ["mclose"]);else {
              var colorOptions = group.rightColor ? options.withColor(group.rightColor) : options;
              rightDelim = makeLeftRightDelim(group.right, innerHeight, innerDepth, colorOptions, group.mode, ["mclose"]);
            }
            inner.push(rightDelim);
            return makeSpan(["minner"], inner, options);
          },
          mathmlBuilder: function mathmlBuilder(group, options) {
            assertParsed(group);
            var inner = buildExpression(group.body, options);
            if (group.left !== ".") {
              var leftNode = new MathNode("mo", [makeText(group.left, group.mode)]);
              leftNode.setAttribute("fence", "true");
              inner.unshift(leftNode);
            }
            if (group.right !== ".") {
              var rightNode = new MathNode("mo", [makeText(group.right, group.mode)]);
              rightNode.setAttribute("fence", "true");
              if (group.rightColor) rightNode.setAttribute("mathcolor", group.rightColor);
              inner.push(rightNode);
            }
            return makeRow(inner);
          }
        });
        defineFunction({
          type: "middle",
          names: ["\\middle"],
          numArgs: 1,
          primitive: true,
          handler: function handler(context, args) {
            var delim = checkDelimiter(args[0], context);
            if (!context.parser.leftrightDepth) throw new ParseError("\\middle without preceding \\left", delim);
            return {
              type: "middle",
              mode: context.parser.mode,
              delim: delim.text
            };
          },
          htmlBuilder: function htmlBuilder(group, options) {
            var middleDelim;
            if (group.delim === ".") middleDelim = makeNullDelimiter(options, []);else {
              middleDelim = makeSizedDelim(group.delim, 1, options, group.mode, []);
              middleDelim.isMiddle = {
                delim: group.delim,
                options: options
              };
            }
            return middleDelim;
          },
          mathmlBuilder: function mathmlBuilder(group, options) {
            var textNode = group.delim === "\\vert" || group.delim === "|" ? makeText("|", "text") : makeText(group.delim, group.mode);
            var middleNode = new MathNode("mo", [textNode]);
            middleNode.setAttribute("fence", "true");
            middleNode.setAttribute("lspace", "0.05em");
            middleNode.setAttribute("rspace", "0.05em");
            return middleNode;
          }
        });
        htmlBuilder$7 = function htmlBuilder$7(group, options) {
          var inner = wrapFragment(buildGroup$1(group.body, options), options);
          var label = group.label.slice(1);
          var scale = options.sizeMultiplier;
          var img;
          var imgShift;
          var isSingleChar = isCharacterBox(group.body);
          if (label === "sout") {
            img = makeSpan(["katex-stretchy", "katex-sout"]);
            img.height = options.fontMetrics().defaultRuleThickness / scale;
            imgShift = -.5 * options.fontMetrics().xHeight;
          } else if (label === "phase") {
            var lineWeight = calculateSize({
              number: .6,
              unit: "pt"
            }, options);
            var clearance = calculateSize({
              number: .35,
              unit: "ex"
            }, options);
            var newOptions = options.havingBaseSizing();
            scale = scale / newOptions.sizeMultiplier;
            var angleHeight = inner.height + inner.depth + lineWeight + clearance;
            inner.style.paddingLeft = makeEm(angleHeight / 2 + lineWeight);
            var viewBoxHeight = Math.floor(1e3 * angleHeight * scale);
            var path = phasePath(viewBoxHeight);
            img = makeSvgSpan(["hide-tail"], [new SvgNode([new PathNode("phase", path)], {
              "width": "400em",
              "height": makeEm(viewBoxHeight / 1e3),
              "viewBox": "0 0 400000 " + viewBoxHeight,
              "preserveAspectRatio": "xMinYMin slice"
            })], options);
            img.style.height = makeEm(angleHeight);
            imgShift = inner.depth + lineWeight + clearance;
          } else {
            if (/cancel/.test(label)) {
              if (!isSingleChar) inner.classes.push("cancel-pad");
            } else if (label === "angl") inner.classes.push("anglpad");else inner.classes.push("boxpad");
            var topPad;
            var bottomPad;
            var ruleThickness = 0;
            if (/box/.test(label)) {
              ruleThickness = Math.max(options.fontMetrics().fboxrule, options.minRuleThickness);
              topPad = options.fontMetrics().fboxsep + (label === "colorbox" ? 0 : ruleThickness);
              bottomPad = topPad;
            } else if (label === "angl") {
              ruleThickness = Math.max(options.fontMetrics().defaultRuleThickness, options.minRuleThickness);
              topPad = 4 * ruleThickness;
              bottomPad = Math.max(0, .25 - inner.depth);
            } else {
              topPad = isSingleChar ? .2 : 0;
              bottomPad = topPad;
            }
            img = stretchyEnclose(inner, label, topPad, bottomPad, options);
            if (/fbox|boxed|fcolorbox/.test(label)) {
              img.style.borderStyle = "solid";
              img.style.borderWidth = makeEm(ruleThickness);
            } else if (label === "angl" && ruleThickness !== .049) {
              img.style.borderTopWidth = makeEm(ruleThickness);
              img.style.borderRightWidth = makeEm(ruleThickness);
            }
            imgShift = inner.depth + bottomPad;
            if (group.backgroundColor) {
              img.style.backgroundColor = group.backgroundColor;
              if (group.borderColor) img.style.borderColor = group.borderColor;
            }
          }
          var vlist;
          if (group.backgroundColor) vlist = makeVList({
            positionType: "individualShift",
            children: [{
              type: "elem",
              elem: img,
              shift: imgShift
            }, {
              type: "elem",
              elem: inner,
              shift: 0
            }]
          });else {
            var classes = /cancel|phase/.test(label) ? ["svg-align"] : [];
            vlist = makeVList({
              positionType: "individualShift",
              children: [{
                type: "elem",
                elem: inner,
                shift: 0
              }, {
                type: "elem",
                elem: img,
                shift: imgShift,
                wrapperClasses: classes
              }]
            });
          }
          if (/cancel/.test(label)) {
            vlist.height = inner.height;
            vlist.depth = inner.depth;
          }
          if (/cancel/.test(label) && !isSingleChar) return makeSpan(["mord", "cancel-lap"], [vlist], options);else return makeSpan(["mord"], [vlist], options);
        };
        mathmlBuilder$6 = function mathmlBuilder$6(group, options) {
          var fboxsep;
          var node = new MathNode(group.label.includes("colorbox") ? "mpadded" : "menclose", [buildGroup(group.body, options)]);
          switch (group.label) {
            case "\\cancel":
              node.setAttribute("notation", "updiagonalstrike");
              break;
            case "\\bcancel":
              node.setAttribute("notation", "downdiagonalstrike");
              break;
            case "\\phase":
              node.setAttribute("notation", "phasorangle");
              break;
            case "\\sout":
              node.setAttribute("notation", "horizontalstrike");
              break;
            case "\\fbox":
              node.setAttribute("notation", "box");
              break;
            case "\\angl":
              node.setAttribute("notation", "actuarial");
              break;
            case "\\fcolorbox":
            case "\\colorbox":
              fboxsep = options.fontMetrics().fboxsep * options.fontMetrics().ptPerEm;
              node.setAttribute("width", "+" + 2 * fboxsep + "pt");
              node.setAttribute("height", "+" + 2 * fboxsep + "pt");
              node.setAttribute("lspace", fboxsep + "pt");
              node.setAttribute("voffset", fboxsep + "pt");
              if (group.label === "\\fcolorbox") {
                var thk = Math.max(options.fontMetrics().fboxrule, options.minRuleThickness);
                node.setAttribute("style", "border: " + makeEm(thk) + " solid " + group.borderColor);
              }
              break;
            case "\\xcancel":
              node.setAttribute("notation", "updiagonalstrike downdiagonalstrike");
          }
          if (group.backgroundColor) node.setAttribute("mathbackground", group.backgroundColor);
          return node;
        };
        defineFunction({
          type: "enclose",
          names: ["\\colorbox"],
          numArgs: 2,
          allowedInText: true,
          argTypes: ["color", "hbox"],
          handler: function handler(_ref, args, optArgs) {
            var parser = _ref.parser,
              funcName = _ref.funcName;
            var color = assertNodeType(args[0], "color-token").color;
            var body = args[1];
            return {
              type: "enclose",
              mode: parser.mode,
              label: funcName,
              backgroundColor: color,
              body: body
            };
          },
          htmlBuilder: htmlBuilder$7,
          mathmlBuilder: mathmlBuilder$6
        });
        defineFunction({
          type: "enclose",
          names: ["\\fcolorbox"],
          numArgs: 3,
          allowedInText: true,
          argTypes: ["color", "color", "hbox"],
          handler: function handler(_ref2, args, optArgs) {
            var parser = _ref2.parser,
              funcName = _ref2.funcName;
            var borderColor = assertNodeType(args[0], "color-token").color;
            var backgroundColor = assertNodeType(args[1], "color-token").color;
            var body = args[2];
            return {
              type: "enclose",
              mode: parser.mode,
              label: funcName,
              backgroundColor: backgroundColor,
              borderColor: borderColor,
              body: body
            };
          }
        });
        defineFunction({
          type: "enclose",
          names: ["\\fbox"],
          numArgs: 1,
          argTypes: ["hbox"],
          allowedInText: true,
          handler: function handler(_ref3, args) {
            return {
              type: "enclose",
              mode: _ref3.parser.mode,
              label: "\\fbox",
              body: args[0]
            };
          }
        });
        defineFunction({
          type: "enclose",
          names: ["\\cancel", "\\bcancel", "\\xcancel", "\\phase"],
          numArgs: 1,
          handler: function handler(_ref4, args) {
            var parser = _ref4.parser,
              funcName = _ref4.funcName;
            var body = args[0];
            return {
              type: "enclose",
              mode: parser.mode,
              label: funcName,
              body: body
            };
          }
        });
        defineFunction({
          type: "enclose",
          names: ["\\sout"],
          numArgs: 1,
          allowedInText: true,
          handler: function handler(_ref5, args) {
            var parser = _ref5.parser,
              funcName = _ref5.funcName;
            if (parser.mode === "math") handleStrict({
              strict: parser.settings.strict,
              errorCode: "mathVsSout",
              errorMsg: "LaTeX's \\sout works only in text mode",
              report: true
            });
            var body = args[0];
            return {
              type: "enclose",
              mode: parser.mode,
              label: funcName,
              body: body
            };
          }
        });
        defineFunction({
          type: "enclose",
          names: ["\\angl"],
          numArgs: 1,
          argTypes: ["hbox"],
          allowedInText: false,
          handler: function handler(_ref6, args) {
            return {
              type: "enclose",
              mode: _ref6.parser.mode,
              label: "\\angl",
              body: args[0]
            };
          }
        });
        /**
        * All registered environments.
        * `environments.js` exports this same dictionary again and makes it public.
        * `Parser.js` requires this dictionary via `environments.js`.
        */
        _environments = {};
        _macros = {};
        SourceLocation = /*#__PURE__*/function () {
          function SourceLocation(lexer, start, end) {
            _classCallCheck(this, SourceLocation);
            this.lexer = void 0;
            this.start = void 0;
            this.end = void 0;
            this.lexer = lexer;
            this.start = start;
            this.end = end;
          }
          /**
          * Merges two `SourceLocation`s from location providers, given they are
          * provided in order of appearance.
          * - Returns the first one's location if only the first is provided.
          * - Returns a merged range of the first and the last if both are provided
          *   and their lexers match.
          * - Otherwise, returns null.
          */
          return _createClass(SourceLocation, null, [{
            key: "range",
            value: function range(first, second) {
              if (!second) return first && first.loc;else if (!first || !first.loc || !second.loc || first.loc.lexer !== second.loc.lexer) return null;else return new SourceLocation(first.loc.lexer, first.loc.start, second.loc.end);
            }
          }]);
        }();
        /**
        * The resulting token returned from `lex`.
        *
        * It consists of the token text plus some position information.
        * The position information is essentially a range in an input string,
        * but instead of referencing the bare input string, we refer to the lexer.
        * That way it is possible to attach extra metadata to the input string,
        * like for example a file name or similar.
        *
        * The position information is optional, so it is OK to construct synthetic
        * tokens if appropriate. Not providing available position information may
        * lead to degraded error reporting, though.
        */
        Token = /*#__PURE__*/function () {
          function Token(text, loc) {
            _classCallCheck(this, Token);
            this.text = void 0;
            this.loc = void 0;
            this.noexpand = void 0;
            this.treatAsRelax = void 0;
            this.text = text;
            this.loc = loc;
          }
          /**
          * Given a pair of tokens (this and endToken), compute a `Token` encompassing
          * the whole input range enclosed by these two.
          */
          return _createClass(Token, [{
            key: "range",
            value: function range(endToken, text) {
              return new Token(text, SourceLocation.range(this, endToken));
            }
          }]);
        }();
        validateAmsEnvironmentContext = function validateAmsEnvironmentContext(context) {
          if (!context.parser.settings.displayMode) throw new ParseError("{" + context.envName + "} can be used only in display mode.");
        };
        gatherEnvironments = /* @__PURE__ */new Set(["gather", "gather*"]);
        htmlBuilder$6 = function htmlBuilder(group, options) {
          var r;
          var c;
          var nr = group.body.length;
          var hLinesBeforeRow = group.hLinesBeforeRow;
          var nc = 0;
          var body = new Array(nr);
          var hlines = [];
          var ruleThickness = Math.max(options.fontMetrics().arrayRuleWidth, options.minRuleThickness);
          var pt = 1 / options.fontMetrics().ptPerEm;
          var arraycolsep = 5 * pt;
          if (group.colSeparationType && group.colSeparationType === "small") arraycolsep = .2778 * (options.havingStyle(Style$1.SCRIPT).sizeMultiplier / options.sizeMultiplier);
          var baselineskip = group.colSeparationType === "CD" ? calculateSize({
            number: 3,
            unit: "ex"
          }, options) : 12 * pt;
          var jot = 3 * pt;
          var arrayskip = group.arraystretch * baselineskip;
          var arstrutHeight = .7 * arrayskip;
          var arstrutDepth = .3 * arrayskip;
          var totalHeight = 0;
          function setHLinePos(hlinesInGap) {
            for (var i = 0; i < hlinesInGap.length; ++i) {
              if (i > 0) totalHeight += .25;
              hlines.push({
                pos: totalHeight,
                isDashed: hlinesInGap[i]
              });
            }
          }
          setHLinePos(hLinesBeforeRow[0]);
          for (r = 0; r < group.body.length; ++r) {
            var inrow = group.body[r];
            var height = arstrutHeight;
            var depth = arstrutDepth;
            if (nc < inrow.length) nc = inrow.length;
            var outrow = {
              cells: new Array(inrow.length),
              height: 0,
              depth: 0,
              pos: 0
            };
            for (c = 0; c < inrow.length; ++c) {
              var elt = buildGroup$1(inrow[c], options);
              if (depth < elt.depth) depth = elt.depth;
              if (height < elt.height) height = elt.height;
              outrow.cells[c] = elt;
            }
            var rowGap = group.rowGaps[r];
            var gap = 0;
            if (rowGap) {
              gap = calculateSize(rowGap, options);
              if (gap > 0) {
                gap += arstrutDepth;
                if (depth < gap) depth = gap;
                gap = 0;
              }
            }
            if (group.addJot && r < group.body.length - 1) depth += jot;
            outrow.height = height;
            outrow.depth = depth;
            totalHeight += height;
            outrow.pos = totalHeight;
            totalHeight += depth + gap;
            body[r] = outrow;
            setHLinePos(hLinesBeforeRow[r + 1]);
          }
          var offset = totalHeight / 2 + options.fontMetrics().axisHeight;
          var colDescriptions = group.cols || [];
          var cols = [];
          var colSep;
          var colDescrNum;
          var tagSpans = [];
          if (group.tags && group.tags.some(function (tag) {
            return tag;
          })) for (r = 0; r < nr; ++r) {
            var rw = body[r];
            var shift = rw.pos - offset;
            var tag = group.tags[r];
            var tagSpan = void 0;
            if (tag === true) tagSpan = makeSpan(["eqn-num"], [], options);else if (tag === false) tagSpan = makeSpan([], [], options);else tagSpan = makeSpan([], buildExpression$1(tag, options, true), options);
            tagSpan.depth = rw.depth;
            tagSpan.height = rw.height;
            tagSpans.push({
              type: "elem",
              elem: tagSpan,
              shift: shift
            });
          }
          for (c = 0, colDescrNum = 0; c < nc || colDescrNum < colDescriptions.length; ++c, ++colDescrNum) {
            var _colDescr3;
            var colDescr = colDescriptions[colDescrNum];
            var firstSeparator = true;
            while (((_colDescr = colDescr) == null ? void 0 : _colDescr.type) === "separator") {
              var _colDescr;
              if (!firstSeparator) {
                colSep = makeSpan(["arraycolsep"], []);
                colSep.style.width = makeEm(options.fontMetrics().doubleRuleSep);
                cols.push(colSep);
              }
              if (colDescr.separator === "|" || colDescr.separator === ":") {
                var lineType = colDescr.separator === "|" ? "solid" : "dashed";
                var separator = makeSpan(["vertical-separator"], [], options);
                separator.style.height = makeEm(totalHeight);
                separator.style.borderRightWidth = makeEm(ruleThickness);
                separator.style.borderRightStyle = lineType;
                separator.style.margin = "0 " + makeEm(-ruleThickness / 2);
                var _shift = totalHeight - offset;
                if (_shift) separator.style.verticalAlign = makeEm(-_shift);
                cols.push(separator);
              } else throw new ParseError("Invalid separator type: " + colDescr.separator);
              colDescrNum++;
              colDescr = colDescriptions[colDescrNum];
              firstSeparator = false;
            }
            if (c >= nc) continue;
            var sepwidth = void 0;
            if (c > 0 || group.hskipBeforeAndAfter) {
              var _colDescr$pregap, _colDescr2;
              sepwidth = (_colDescr$pregap = (_colDescr2 = colDescr) == null ? void 0 : _colDescr2.pregap) != null ? _colDescr$pregap : arraycolsep;
              if (sepwidth !== 0) {
                colSep = makeSpan(["arraycolsep"], []);
                colSep.style.width = makeEm(sepwidth);
                cols.push(colSep);
              }
            }
            var colElems = [];
            for (r = 0; r < nr; ++r) {
              var row = body[r];
              var elem = row.cells[c];
              if (!elem) continue;
              var _shift2 = row.pos - offset;
              elem.depth = row.depth;
              elem.height = row.height;
              colElems.push({
                type: "elem",
                elem: elem,
                shift: _shift2
              });
            }
            var colVList = makeVList({
              positionType: "individualShift",
              children: colElems
            });
            var colSpan = makeSpan(["col-align-" + (((_colDescr3 = colDescr) == null ? void 0 : _colDescr3.align) || "c")], [colVList]);
            cols.push(colSpan);
            if (c < nc - 1 || group.hskipBeforeAndAfter) {
              var _colDescr$postgap, _colDescr4;
              sepwidth = (_colDescr$postgap = (_colDescr4 = colDescr) == null ? void 0 : _colDescr4.postgap) != null ? _colDescr$postgap : arraycolsep;
              if (sepwidth !== 0) {
                colSep = makeSpan(["arraycolsep"], []);
                colSep.style.width = makeEm(sepwidth);
                cols.push(colSep);
              }
            }
          }
          var tableBody = makeSpan(["mtable"], cols);
          if (hlines.length > 0) {
            var line = makeLineSpan("katex-hline", options, ruleThickness);
            var dashes = makeLineSpan("katex-hdashline", options, ruleThickness);
            var vListElems = [{
              type: "elem",
              elem: tableBody,
              shift: 0
            }];
            while (hlines.length > 0) {
              var hline = hlines.pop();
              var lineShift = hline.pos - offset;
              if (hline.isDashed) vListElems.push({
                type: "elem",
                elem: dashes,
                shift: lineShift
              });else vListElems.push({
                type: "elem",
                elem: line,
                shift: lineShift
              });
            }
            tableBody = makeVList({
              positionType: "individualShift",
              children: vListElems
            });
          }
          if (tagSpans.length === 0) return makeSpan(["mord"], [tableBody], options);else {
            var tagCol = makeSpan(["katex-tag"], [makeVList({
              positionType: "individualShift",
              children: tagSpans
            })], options);
            return makeFragment([tableBody, tagCol]);
          }
        };
        alignMap = {
          c: "center ",
          l: "left ",
          r: "right "
        };
        mathmlBuilder$5 = function mathmlBuilder(group, options) {
          var tbl = [];
          var glue = new MathNode("mtd", [], ["mtr-glue"]);
          var tag = new MathNode("mtd", [], ["mml-eqn-num"]);
          for (var i = 0; i < group.body.length; i++) {
            var rw = group.body[i];
            var row = [];
            for (var j = 0; j < rw.length; j++) row.push(new MathNode("mtd", [buildGroup(rw[j], options)]));
            if (group.tags && group.tags[i]) {
              row.unshift(glue);
              row.push(glue);
              if (group.leqno) row.unshift(tag);else row.push(tag);
            }
            tbl.push(new MathNode("mtr", row));
          }
          var table = new MathNode("mtable", tbl);
          var gap = group.arraystretch === .5 ? .1 : .16 + group.arraystretch - 1 + (group.addJot ? .09 : 0);
          table.setAttribute("rowspacing", makeEm(gap));
          var menclose = "";
          var align = "";
          if (group.cols && group.cols.length > 0) {
            var cols = group.cols;
            var columnLines = "";
            var prevTypeWasAlign = false;
            var iStart = 0;
            var iEnd = cols.length;
            if (cols[0].type === "separator") {
              menclose += "top ";
              iStart = 1;
            }
            if (cols[cols.length - 1].type === "separator") {
              menclose += "bottom ";
              iEnd -= 1;
            }
            for (var _i = iStart; _i < iEnd; _i++) {
              var col = cols[_i];
              if (col.type === "align") {
                align += alignMap[col.align];
                if (prevTypeWasAlign) columnLines += "none ";
                prevTypeWasAlign = true;
              } else if (col.type === "separator") {
                if (prevTypeWasAlign) {
                  columnLines += col.separator === "|" ? "solid " : "dashed ";
                  prevTypeWasAlign = false;
                }
              }
            }
            table.setAttribute("columnalign", align.trim());
            if (/[sd]/.test(columnLines)) table.setAttribute("columnlines", columnLines.trim());
          }
          if (group.colSeparationType === "align") {
            var _cols = group.cols || [];
            var spacing = "";
            for (var _i2 = 1; _i2 < _cols.length; _i2++) spacing += _i2 % 2 ? "0em " : "1em ";
            table.setAttribute("columnspacing", spacing.trim());
          } else if (group.colSeparationType === "alignat" || group.colSeparationType === "gather") table.setAttribute("columnspacing", "0em");else if (group.colSeparationType === "small") table.setAttribute("columnspacing", "0.2778em");else if (group.colSeparationType === "CD") table.setAttribute("columnspacing", "0.5em");else table.setAttribute("columnspacing", "1em");
          var rowLines = "";
          var hlines = group.hLinesBeforeRow;
          menclose += hlines[0].length > 0 ? "left " : "";
          menclose += hlines[hlines.length - 1].length > 0 ? "right " : "";
          for (var _i3 = 1; _i3 < hlines.length - 1; _i3++) rowLines += hlines[_i3].length === 0 ? "none " : hlines[_i3][0] ? "dashed " : "solid ";
          if (/[sd]/.test(rowLines)) table.setAttribute("rowlines", rowLines.trim());
          if (menclose !== "") {
            table = new MathNode("menclose", [table]);
            table.setAttribute("notation", menclose.trim());
          }
          if (group.arraystretch && group.arraystretch < 1) {
            table = new MathNode("mstyle", [table]);
            table.setAttribute("scriptlevel", "1");
          }
          return table;
        };
        alignedHandler = function alignedHandler(context, args) {
          if (!context.envName.includes("ed")) validateAmsEnvironmentContext(context);
          var cols = [];
          var isSplit = context.envName === "split";
          var res = parseArray(context.parser, {
            cols: cols,
            addJot: true,
            autoTag: isSplit ? void 0 : getAutoTag(context.envName),
            emptySingleRow: true,
            colSeparationType: context.envName.includes("at") ? "alignat" : "align",
            maxNumCols: isSplit ? 2 : void 0,
            leqno: context.parser.settings.leqno
          }, "display");
          var numMaths = 0;
          var numCols = 0;
          var emptyGroup = {
            type: "ordgroup",
            mode: context.mode,
            body: []
          };
          if (args[0] && args[0].type === "ordgroup") {
            var message = "Number of columns should be a positive integer";
            var numColumns = assertCharacterGroup(args[0], message);
            if (!/^[0-9]+$/.test(numColumns) || Number(numColumns) < 1) throw new ParseError(message, args[0]);
            numMaths = Number(numColumns);
            numCols = numMaths * 2;
          }
          var isAligned = !numCols;
          res.body.forEach(function (row) {
            for (var i = 1; i < row.length; i += 2) assertNodeType(assertNodeType(row[i], "styling").body[0], "ordgroup").body.unshift(emptyGroup);
            if (!isAligned) {
              var curMaths = row.length / 2;
              if (numMaths < curMaths) throw new ParseError("Too many math in a row: " + ("expected " + numMaths + ", but got " + curMaths), row[0]);
            } else if (numCols < row.length) numCols = row.length;
          });
          for (var i = 0; i < numCols; ++i) {
            var align = "r";
            var pregap = 0;
            if (i % 2 === 1) align = "l";else if (i > 0 && isAligned) pregap = 1;
            cols[i] = {
              type: "align",
              align: align,
              pregap: pregap,
              postgap: 0
            };
          }
          res.colSeparationType = isAligned ? "align" : "alignat";
          return res;
        };
        defineEnvironment({
          type: "array",
          names: ["array", "darray"],
          props: {
            numArgs: 1
          },
          handler: function handler(context, args) {
            var cols = (checkSymbolNodeType(args[0]) ? [args[0]] : assertNodeType(args[0], "ordgroup").body).map(function (nde) {
              var ca = assertSymbolNodeType(nde).text;
              if ("lcr".includes(ca)) return {
                type: "align",
                align: ca
              };else if (ca === "|") return {
                type: "separator",
                separator: "|"
              };else if (ca === ":") return {
                type: "separator",
                separator: ":"
              };
              throw new ParseError("Unknown column alignment: " + ca, nde);
            });
            var res = {
              cols: cols,
              hskipBeforeAndAfter: true,
              maxNumCols: cols.length
            };
            return parseArray(context.parser, res, dCellStyle(context.envName));
          },
          htmlBuilder: htmlBuilder$6,
          mathmlBuilder: mathmlBuilder$5
        });
        defineEnvironment({
          type: "array",
          names: ["matrix", "pmatrix", "bmatrix", "Bmatrix", "vmatrix", "Vmatrix", "matrix*", "pmatrix*", "bmatrix*", "Bmatrix*", "vmatrix*", "Vmatrix*"],
          props: {
            numArgs: 0
          },
          handler: function handler(context) {
            var delimiters = {
              "matrix": null,
              "pmatrix": ["(", ")"],
              "bmatrix": ["[", "]"],
              "Bmatrix": ["\\{", "\\}"],
              "vmatrix": ["|", "|"],
              "Vmatrix": ["\\Vert", "\\Vert"]
            }[context.envName.replace("*", "")];
            var colAlign = "c";
            var payload = {
              hskipBeforeAndAfter: false,
              cols: [{
                type: "align",
                align: colAlign
              }]
            };
            if (context.envName.charAt(context.envName.length - 1) === "*") {
              var parser = context.parser;
              parser.consumeSpaces();
              if (parser.fetch().text === "[") {
                parser.consume();
                parser.consumeSpaces();
                colAlign = parser.fetch().text;
                if (!"lcr".includes(colAlign)) throw new ParseError("Expected l or c or r", parser.nextToken);
                parser.consume();
                parser.consumeSpaces();
                parser.expect("]");
                parser.consume();
                payload.cols = [{
                  type: "align",
                  align: colAlign
                }];
              }
            }
            var res = parseArray(context.parser, payload, dCellStyle(context.envName));
            var numCols = _callSpread(Math.max, Math, [0].concat(_toConsumableArray(res.body.map(function (row) {
              return row.length;
            }))));
            res.cols = new Array(numCols).fill({
              type: "align",
              align: colAlign
            });
            return delimiters ? {
              type: "leftright",
              mode: context.mode,
              body: [res],
              left: delimiters[0],
              right: delimiters[1],
              rightColor: void 0
            } : res;
          },
          htmlBuilder: htmlBuilder$6,
          mathmlBuilder: mathmlBuilder$5
        });
        defineEnvironment({
          type: "array",
          names: ["smallmatrix"],
          props: {
            numArgs: 0
          },
          handler: function handler(context) {
            var res = parseArray(context.parser, {
              arraystretch: .5
            }, "script");
            res.colSeparationType = "small";
            return res;
          },
          htmlBuilder: htmlBuilder$6,
          mathmlBuilder: mathmlBuilder$5
        });
        defineEnvironment({
          type: "array",
          names: ["subarray"],
          props: {
            numArgs: 1
          },
          handler: function handler(context, args) {
            var cols = (checkSymbolNodeType(args[0]) ? [args[0]] : assertNodeType(args[0], "ordgroup").body).map(function (nde) {
              var ca = assertSymbolNodeType(nde).text;
              if ("lc".includes(ca)) return {
                type: "align",
                align: ca
              };
              throw new ParseError("Unknown column alignment: " + ca, nde);
            });
            if (cols.length > 1) throw new ParseError("{subarray} can contain only one column");
            var payload = {
              cols: cols,
              hskipBeforeAndAfter: false,
              arraystretch: .5
            };
            var res = parseArray(context.parser, payload, "script");
            if (res.body.length > 0 && res.body[0].length > 1) throw new ParseError("{subarray} can contain only one column");
            return res;
          },
          htmlBuilder: htmlBuilder$6,
          mathmlBuilder: mathmlBuilder$5
        });
        defineEnvironment({
          type: "array",
          names: ["cases", "dcases", "rcases", "drcases"],
          props: {
            numArgs: 0
          },
          handler: function handler(context) {
            var res = parseArray(context.parser, {
              arraystretch: 1.2,
              cols: [{
                type: "align",
                align: "l",
                pregap: 0,
                postgap: 1
              }, {
                type: "align",
                align: "l",
                pregap: 0,
                postgap: 0
              }]
            }, dCellStyle(context.envName));
            return {
              type: "leftright",
              mode: context.mode,
              body: [res],
              left: context.envName.includes("r") ? "." : "\\{",
              right: context.envName.includes("r") ? "\\}" : ".",
              rightColor: void 0
            };
          },
          htmlBuilder: htmlBuilder$6,
          mathmlBuilder: mathmlBuilder$5
        });
        defineEnvironment({
          type: "array",
          names: ["align", "align*", "aligned", "split"],
          props: {
            numArgs: 0
          },
          handler: alignedHandler,
          htmlBuilder: htmlBuilder$6,
          mathmlBuilder: mathmlBuilder$5
        });
        defineEnvironment({
          type: "array",
          names: ["gathered", "gather", "gather*"],
          props: {
            numArgs: 0
          },
          handler: function handler(context) {
            if (gatherEnvironments.has(context.envName)) validateAmsEnvironmentContext(context);
            var res = {
              cols: [{
                type: "align",
                align: "c"
              }],
              addJot: true,
              colSeparationType: "gather",
              autoTag: getAutoTag(context.envName),
              emptySingleRow: true,
              leqno: context.parser.settings.leqno
            };
            return parseArray(context.parser, res, "display");
          },
          htmlBuilder: htmlBuilder$6,
          mathmlBuilder: mathmlBuilder$5
        });
        defineEnvironment({
          type: "array",
          names: ["alignat", "alignat*", "alignedat"],
          props: {
            numArgs: 1
          },
          handler: alignedHandler,
          htmlBuilder: htmlBuilder$6,
          mathmlBuilder: mathmlBuilder$5
        });
        defineEnvironment({
          type: "array",
          names: ["equation", "equation*"],
          props: {
            numArgs: 0
          },
          handler: function handler(context) {
            validateAmsEnvironmentContext(context);
            var res = {
              autoTag: getAutoTag(context.envName),
              emptySingleRow: true,
              singleRow: true,
              maxNumCols: 1,
              leqno: context.parser.settings.leqno
            };
            return parseArray(context.parser, res, "display");
          },
          htmlBuilder: htmlBuilder$6,
          mathmlBuilder: mathmlBuilder$5
        });
        defineEnvironment({
          type: "array",
          names: ["CD"],
          props: {
            numArgs: 0
          },
          handler: function handler(context) {
            validateAmsEnvironmentContext(context);
            return parseCD(context.parser);
          },
          htmlBuilder: htmlBuilder$6,
          mathmlBuilder: mathmlBuilder$5
        });
        defineMacro("\\nonumber", "\\gdef\\@eqnsw{0}");
        defineMacro("\\notag", "\\nonumber");
        defineFunction({
          type: "text",
          names: ["\\hline", "\\hdashline"],
          numArgs: 0,
          allowedInText: true,
          allowedInMath: true,
          handler: function handler(context, args) {
            throw new ParseError(context.funcName + " valid only within array environment");
          }
        });
        environments = _environments;
        defineFunction({
          type: "environment",
          names: ["\\begin", "\\end"],
          numArgs: 1,
          argTypes: ["text"],
          handler: function handler(_ref, args) {
            var parser = _ref.parser,
              funcName = _ref.funcName;
            var nameGroup = args[0];
            if (nameGroup.type !== "ordgroup") throw new ParseError("Invalid environment name", nameGroup);
            var envName = assertCharacterGroup(nameGroup, "Environment name should contain only text characters and spaces", true);
            if (funcName === "\\begin") {
              if (!Object.prototype.hasOwnProperty.call(environments, envName)) throw new ParseError("No such environment: " + envName, nameGroup);
              var env = environments[envName];
              var _parser$parseArgument = parser.parseArguments("\\begin{" + envName + "}", env),
                _args = _parser$parseArgument.args,
                optArgs = _parser$parseArgument.optArgs;
              var context = {
                mode: parser.mode,
                envName: envName,
                parser: parser
              };
              var result = env.handler(context, _args, optArgs);
              parser.expect("\\end", false);
              var endNameToken = parser.nextToken;
              var end = assertNodeType(parser.parseFunction(), "environment");
              if (end.name !== envName) throw new ParseError("Mismatch: \\begin{" + envName + "} matched by \\end{" + end.name + "}", endNameToken);
              return result;
            }
            return {
              type: "environment",
              mode: parser.mode,
              name: envName,
              nameGroup: nameGroup
            };
          }
        });
        htmlBuilder$5 = function htmlBuilder$5(group, options) {
          var font = group.font;
          var newOptions = options.withFont(font);
          return buildGroup$1(group.body, newOptions);
        };
        mathmlBuilder$4 = function mathmlBuilder$4(group, options) {
          var font = group.font;
          var newOptions = options.withFont(font);
          return buildGroup(group.body, newOptions);
        };
        fontAliases = {
          "\\Bbb": "\\mathbb",
          "\\bold": "\\mathbf",
          "\\frak": "\\mathfrak"
        };
        defineFunction({
          type: "font",
          names: ["\\mathrm", "\\mathit", "\\mathbf", "\\mathnormal", "\\mathsfit", "\\mathbb", "\\mathcal", "\\mathfrak", "\\mathscr", "\\mathsf", "\\mathtt", "\\Bbb", "\\bold", "\\frak"],
          numArgs: 1,
          allowedInArgument: true,
          handler: function handler(_ref, args) {
            var parser = _ref.parser,
              funcName = _ref.funcName;
            var body = normalizeArgument(args[0]);
            var func = funcName in fontAliases ? fontAliases[funcName] : funcName;
            return {
              type: "font",
              mode: parser.mode,
              font: func.slice(1),
              body: body
            };
          },
          htmlBuilder: htmlBuilder$5,
          mathmlBuilder: mathmlBuilder$4
        });
        defineFunction({
          type: "mclass",
          names: ["\\boldsymbol", "\\bm"],
          numArgs: 1,
          handler: function handler(_ref2, args) {
            var parser = _ref2.parser;
            var body = args[0];
            return {
              type: "mclass",
              mode: parser.mode,
              mclass: binrelClass(body),
              body: [{
                type: "font",
                mode: parser.mode,
                font: "boldsymbol",
                body: body
              }],
              isCharacterBox: isCharacterBox(body)
            };
          }
        });
        defineFunction({
          type: "font",
          names: ["\\rm", "\\sf", "\\tt", "\\bf", "\\it", "\\cal"],
          numArgs: 0,
          allowedInText: true,
          handler: function handler(_ref3, args) {
            var parser = _ref3.parser,
              funcName = _ref3.funcName,
              breakOnTokenText = _ref3.breakOnTokenText;
            var mode = parser.mode;
            var body = parser.parseExpression(true, breakOnTokenText);
            return {
              type: "font",
              mode: mode,
              font: "math" + funcName.slice(1),
              body: {
                type: "ordgroup",
                mode: parser.mode,
                body: body
              }
            };
          }
        });
        htmlBuilder$4 = function htmlBuilder$4(group, options) {
          var style = options.style;
          var nstyle = style.fracNum();
          var dstyle = style.fracDen();
          var newOptions = options.havingStyle(nstyle);
          var numerm = buildGroup$1(group.numer, newOptions, options);
          if (group.continued) {
            var hStrut = 8.5 / options.fontMetrics().ptPerEm;
            var dStrut = 3.5 / options.fontMetrics().ptPerEm;
            numerm.height = numerm.height < hStrut ? hStrut : numerm.height;
            numerm.depth = numerm.depth < dStrut ? dStrut : numerm.depth;
          }
          newOptions = options.havingStyle(dstyle);
          var denomm = buildGroup$1(group.denom, newOptions, options);
          var rule;
          var ruleWidth;
          var ruleSpacing;
          if (group.hasBarLine) {
            if (group.barSize) {
              ruleWidth = calculateSize(group.barSize, options);
              rule = makeLineSpan("frac-line", options, ruleWidth);
            } else rule = makeLineSpan("frac-line", options);
            ruleWidth = rule.height;
            ruleSpacing = rule.height;
          } else {
            rule = null;
            ruleWidth = 0;
            ruleSpacing = options.fontMetrics().defaultRuleThickness;
          }
          var numShift;
          var clearance;
          var denomShift;
          if (style.size === Style$1.DISPLAY.size) {
            numShift = options.fontMetrics().num1;
            if (ruleWidth > 0) clearance = 3 * ruleSpacing;else clearance = 7 * ruleSpacing;
            denomShift = options.fontMetrics().denom1;
          } else {
            if (ruleWidth > 0) {
              numShift = options.fontMetrics().num2;
              clearance = ruleSpacing;
            } else {
              numShift = options.fontMetrics().num3;
              clearance = 3 * ruleSpacing;
            }
            denomShift = options.fontMetrics().denom2;
          }
          var frac;
          if (!rule) {
            var candidateClearance = numShift - numerm.depth - (denomm.height - denomShift);
            if (candidateClearance < clearance) {
              numShift += .5 * (clearance - candidateClearance);
              denomShift += .5 * (clearance - candidateClearance);
            }
            frac = makeVList({
              positionType: "individualShift",
              children: [{
                type: "elem",
                elem: denomm,
                shift: denomShift
              }, {
                type: "elem",
                elem: numerm,
                shift: -numShift
              }]
            });
          } else {
            var axisHeight = options.fontMetrics().axisHeight;
            if (numShift - numerm.depth - (axisHeight + .5 * ruleWidth) < clearance) numShift += clearance - (numShift - numerm.depth - (axisHeight + .5 * ruleWidth));
            if (axisHeight - .5 * ruleWidth - (denomm.height - denomShift) < clearance) denomShift += clearance - (axisHeight - .5 * ruleWidth - (denomm.height - denomShift));
            var midShift = -(axisHeight - .5 * ruleWidth);
            frac = makeVList({
              positionType: "individualShift",
              children: [{
                type: "elem",
                elem: denomm,
                shift: denomShift
              }, {
                type: "elem",
                elem: rule,
                shift: midShift
              }, {
                type: "elem",
                elem: numerm,
                shift: -numShift
              }]
            });
          }
          newOptions = options.havingStyle(style);
          frac.height *= newOptions.sizeMultiplier / options.sizeMultiplier;
          frac.depth *= newOptions.sizeMultiplier / options.sizeMultiplier;
          var delimSize;
          if (style.size === Style$1.DISPLAY.size) delimSize = options.fontMetrics().delim1;else if (style.size === Style$1.SCRIPTSCRIPT.size) delimSize = options.havingStyle(Style$1.SCRIPT).fontMetrics().delim2;else delimSize = options.fontMetrics().delim2;
          var leftDelim;
          var rightDelim;
          if (group.leftDelim == null) leftDelim = makeNullDelimiter(options, ["mopen"]);else leftDelim = makeCustomSizedDelim(group.leftDelim, delimSize, true, options.havingStyle(style), group.mode, ["mopen"]);
          if (group.continued) rightDelim = makeSpan([]);else if (group.rightDelim == null) rightDelim = makeNullDelimiter(options, ["mclose"]);else rightDelim = makeCustomSizedDelim(group.rightDelim, delimSize, true, options.havingStyle(style), group.mode, ["mclose"]);
          return makeSpan(["mord"].concat(newOptions.sizingClasses(options)), [leftDelim, makeSpan(["mfrac"], [frac]), rightDelim], options);
        };
        mathmlBuilder$3 = function mathmlBuilder$3(group, options) {
          var node = new MathNode("mfrac", [buildGroup(group.numer, options), buildGroup(group.denom, options)]);
          if (!group.hasBarLine) node.setAttribute("linethickness", "0px");else if (group.barSize) {
            var ruleWidth = calculateSize(group.barSize, options);
            node.setAttribute("linethickness", makeEm(ruleWidth));
          }
          if (group.leftDelim != null || group.rightDelim != null) {
            var withDelims = [];
            if (group.leftDelim != null) {
              var leftOp = new MathNode("mo", [new TextNode(group.leftDelim.replace("\\", ""))]);
              leftOp.setAttribute("fence", "true");
              withDelims.push(leftOp);
            }
            withDelims.push(node);
            if (group.rightDelim != null) {
              var rightOp = new MathNode("mo", [new TextNode(group.rightDelim.replace("\\", ""))]);
              rightOp.setAttribute("fence", "true");
              withDelims.push(rightOp);
            }
            return makeRow(withDelims);
          }
          return node;
        };
        wrapWithStyle = function wrapWithStyle(frac, style) {
          if (!style) return frac;
          return {
            type: "styling",
            mode: frac.mode,
            style: style,
            body: [frac]
          };
        };
        defineFunction({
          type: "genfrac",
          names: ["\\cfrac", "\\dfrac", "\\frac", "\\tfrac", "\\dbinom", "\\binom", "\\tbinom", "\\\\atopfrac", "\\\\bracefrac", "\\\\brackfrac"],
          numArgs: 2,
          allowedInArgument: true,
          handler: function handler(_ref, args) {
            var parser = _ref.parser,
              funcName = _ref.funcName;
            var numer = args[0];
            var denom = args[1];
            var hasBarLine;
            var leftDelim = null;
            var rightDelim = null;
            switch (funcName) {
              case "\\cfrac":
              case "\\dfrac":
              case "\\frac":
              case "\\tfrac":
                hasBarLine = true;
                break;
              case "\\\\atopfrac":
                hasBarLine = false;
                break;
              case "\\dbinom":
              case "\\binom":
              case "\\tbinom":
                hasBarLine = false;
                leftDelim = "(";
                rightDelim = ")";
                break;
              case "\\\\bracefrac":
                hasBarLine = false;
                leftDelim = "\\{";
                rightDelim = "\\}";
                break;
              case "\\\\brackfrac":
                hasBarLine = false;
                leftDelim = "[";
                rightDelim = "]";
                break;
              default:
                throw new Error("Unrecognized genfrac command");
            }
            var continued = funcName === "\\cfrac";
            var style = null;
            if (continued || funcName.startsWith("\\d")) style = "display";else if (funcName.startsWith("\\t")) style = "text";
            return wrapWithStyle({
              type: "genfrac",
              mode: parser.mode,
              numer: numer,
              denom: denom,
              continued: continued,
              hasBarLine: hasBarLine,
              leftDelim: leftDelim,
              rightDelim: rightDelim,
              barSize: null
            }, style);
          },
          htmlBuilder: htmlBuilder$4,
          mathmlBuilder: mathmlBuilder$3
        });
        defineFunction({
          type: "infix",
          names: ["\\over", "\\choose", "\\atop", "\\brace", "\\brack"],
          numArgs: 0,
          infix: true,
          handler: function handler(_ref2) {
            var parser = _ref2.parser,
              funcName = _ref2.funcName,
              token = _ref2.token;
            var replaceWith;
            switch (funcName) {
              case "\\over":
                replaceWith = "\\frac";
                break;
              case "\\choose":
                replaceWith = "\\binom";
                break;
              case "\\atop":
                replaceWith = "\\\\atopfrac";
                break;
              case "\\brace":
                replaceWith = "\\\\bracefrac";
                break;
              case "\\brack":
                replaceWith = "\\\\brackfrac";
                break;
              default:
                throw new Error("Unrecognized infix genfrac command");
            }
            return {
              type: "infix",
              mode: parser.mode,
              replaceWith: replaceWith,
              token: token
            };
          }
        });
        stylArray = ["display", "text", "script", "scriptscript"];
        delimFromValue = function delimFromValue(delimString) {
          var delim = null;
          if (delimString.length > 0) {
            delim = delimString;
            delim = delim === "." ? null : delim;
          }
          return delim;
        };
        defineFunction({
          type: "genfrac",
          names: ["\\genfrac"],
          numArgs: 6,
          allowedInArgument: true,
          argTypes: ["math", "math", "size", "text", "math", "math"],
          handler: function handler(_ref3, args) {
            var parser = _ref3.parser;
            var numer = args[4];
            var denom = args[5];
            var leftNode = normalizeArgument(args[0]);
            var leftDelim = leftNode.type === "atom" && leftNode.family === "open" ? delimFromValue(leftNode.text) : null;
            var rightNode = normalizeArgument(args[1]);
            var rightDelim = rightNode.type === "atom" && rightNode.family === "close" ? delimFromValue(rightNode.text) : null;
            var barNode = assertNodeType(args[2], "size");
            var hasBarLine;
            var barSize = null;
            if (barNode.isBlank) hasBarLine = true;else {
              barSize = barNode.value;
              hasBarLine = barSize.number > 0;
            }
            var size = null;
            var styl = args[3];
            if (styl.type === "ordgroup") {
              if (styl.body.length > 0) {
                var textOrd = assertNodeType(styl.body[0], "textord");
                size = stylArray[Number(textOrd.text)];
              }
            } else {
              styl = assertNodeType(styl, "textord");
              size = stylArray[Number(styl.text)];
            }
            return wrapWithStyle({
              type: "genfrac",
              mode: parser.mode,
              numer: numer,
              denom: denom,
              continued: false,
              hasBarLine: hasBarLine,
              barSize: barSize,
              leftDelim: leftDelim,
              rightDelim: rightDelim
            }, size);
          }
        });
        defineFunction({
          type: "infix",
          names: ["\\above"],
          numArgs: 1,
          argTypes: ["size"],
          infix: true,
          handler: function handler(_ref4, args) {
            var parser = _ref4.parser;
            _ref4.funcName;
            var token = _ref4.token;
            return {
              type: "infix",
              mode: parser.mode,
              replaceWith: "\\\\abovefrac",
              size: assertNodeType(args[0], "size").value,
              token: token
            };
          }
        });
        defineFunction({
          type: "genfrac",
          names: ["\\\\abovefrac"],
          numArgs: 3,
          argTypes: ["math", "size", "math"],
          handler: function handler(_ref5, args) {
            var parser = _ref5.parser;
            _ref5.funcName;
            var numer = args[0];
            var barSize = assertNodeType(args[1], "infix").size;
            if (!barSize) throw new Error("\\\\abovefrac expected size, but got " + String(barSize));
            var denom = args[2];
            var hasBarLine = barSize.number > 0;
            return {
              type: "genfrac",
              mode: parser.mode,
              numer: numer,
              denom: denom,
              continued: false,
              hasBarLine: hasBarLine,
              barSize: barSize,
              leftDelim: null,
              rightDelim: null
            };
          }
        });
        htmlBuilder$3 = function htmlBuilder$3(grp, options) {
          var style = options.style;
          var supSubGroup;
          var group;
          if (grp.type === "supsub") {
            supSubGroup = grp.sup ? buildGroup$1(grp.sup, options.havingStyle(style.sup()), options) : buildGroup$1(grp.sub, options.havingStyle(style.sub()), options);
            group = assertNodeType(grp.base, "horizBrace");
          } else group = assertNodeType(grp, "horizBrace");
          var body = buildGroup$1(group.base, options.havingBaseStyle(Style$1.DISPLAY));
          var braceBody = stretchySvg(group, options);
          var vlist;
          if (group.isOver) vlist = makeVList({
            positionType: "firstBaseline",
            children: [{
              type: "elem",
              elem: body
            }, {
              type: "kern",
              size: .1
            }, {
              type: "elem",
              elem: braceBody,
              wrapperClasses: ["svg-align"]
            }]
          });else vlist = makeVList({
            positionType: "bottom",
            positionData: body.depth + .1 + braceBody.height,
            children: [{
              type: "elem",
              elem: braceBody,
              wrapperClasses: ["svg-align"]
            }, {
              type: "kern",
              size: .1
            }, {
              type: "elem",
              elem: body
            }]
          });
          if (supSubGroup) {
            var vSpan = makeSpan(["minner", group.isOver ? "mover" : "munder"], [vlist], options);
            if (group.isOver) vlist = makeVList({
              positionType: "firstBaseline",
              children: [{
                type: "elem",
                elem: vSpan
              }, {
                type: "kern",
                size: .2
              }, {
                type: "elem",
                elem: supSubGroup
              }]
            });else vlist = makeVList({
              positionType: "bottom",
              positionData: vSpan.depth + .2 + supSubGroup.height + supSubGroup.depth,
              children: [{
                type: "elem",
                elem: supSubGroup
              }, {
                type: "kern",
                size: .2
              }, {
                type: "elem",
                elem: vSpan
              }]
            });
          }
          return makeSpan(["minner", group.isOver ? "mover" : "munder"], [vlist], options);
        };
        mathmlBuilder$2 = function mathmlBuilder$2(group, options) {
          var accentNode = stretchyMathML(group.label);
          return new MathNode(group.isOver ? "mover" : "munder", [buildGroup(group.base, options), accentNode]);
        };
        defineFunction({
          type: "horizBrace",
          names: ["\\overbrace", "\\underbrace", "\\overbracket", "\\underbracket"],
          numArgs: 1,
          handler: function handler(_ref, args) {
            var parser = _ref.parser,
              funcName = _ref.funcName;
            return {
              type: "horizBrace",
              mode: parser.mode,
              label: funcName,
              isOver: funcName.includes("\\over"),
              base: args[0]
            };
          },
          htmlBuilder: htmlBuilder$3,
          mathmlBuilder: mathmlBuilder$2
        });
        defineFunction({
          type: "href",
          names: ["\\href"],
          numArgs: 2,
          argTypes: ["url", "original"],
          allowedInText: true,
          handler: function handler(_ref, args) {
            var parser = _ref.parser;
            var body = args[1];
            var href = assertNodeType(args[0], "url").url;
            if (!parser.settings.isTrusted({
              command: "\\href",
              url: href
            })) return parser.formatUnsupportedCmd("\\href");
            return {
              type: "href",
              mode: parser.mode,
              href: href,
              body: ordargument(body)
            };
          },
          htmlBuilder: function htmlBuilder(group, options) {
            var elements = buildExpression$1(group.body, options, false);
            return makeAnchor(group.href, [], elements, options);
          },
          mathmlBuilder: function mathmlBuilder(group, options) {
            var math = buildExpressionRow(group.body, options);
            if (!(math instanceof MathNode)) math = new MathNode("mrow", [math]);
            math.setAttribute("href", group.href);
            return math;
          }
        });
        defineFunction({
          type: "href",
          names: ["\\url"],
          numArgs: 1,
          argTypes: ["url"],
          allowedInText: true,
          handler: function handler(_ref2, args) {
            var parser = _ref2.parser;
            var href = assertNodeType(args[0], "url").url;
            if (!parser.settings.isTrusted({
              command: "\\url",
              url: href
            })) return parser.formatUnsupportedCmd("\\url");
            var chars = [];
            for (var i = 0; i < href.length; i++) {
              var c = href[i];
              if (c === "~") c = "\\textasciitilde";
              chars.push({
                type: "textord",
                mode: "text",
                text: c
              });
            }
            var body = {
              type: "text",
              mode: parser.mode,
              font: "\\texttt",
              body: chars
            };
            return {
              type: "href",
              mode: parser.mode,
              href: href,
              body: ordargument(body)
            };
          }
        });
        defineFunction({
          type: "hbox",
          names: ["\\hbox"],
          numArgs: 1,
          argTypes: ["text"],
          allowedInText: true,
          primitive: true,
          handler: function handler(_ref, args) {
            return {
              type: "hbox",
              mode: _ref.parser.mode,
              body: ordargument(args[0])
            };
          },
          htmlBuilder: function htmlBuilder(group, options) {
            return makeFragment(buildExpression$1(group.body, options.withFont(""), false));
          },
          mathmlBuilder: function mathmlBuilder(group, options) {
            return new MathNode("mrow", buildExpression(group.body, options.withFont("")));
          }
        });
        defineFunction({
          type: "html",
          names: ["\\htmlClass", "\\htmlId", "\\htmlStyle", "\\htmlData"],
          numArgs: 2,
          argTypes: ["raw", "original"],
          allowedInText: true,
          handler: function handler(_ref, args) {
            var parser = _ref.parser,
              funcName = _ref.funcName;
            _ref.token;
            var value = assertNodeType(args[0], "raw").string;
            var body = args[1];
            if (parser.settings.strict) handleStrict({
              strict: parser.settings.strict,
              errorCode: "htmlExtension",
              errorMsg: "HTML extension is disabled on strict mode",
              report: true
            });
            var trustContext;
            var attributes = {};
            switch (funcName) {
              case "\\htmlClass":
                attributes.class = value;
                trustContext = {
                  command: "\\htmlClass",
                  class: value
                };
                break;
              case "\\htmlId":
                attributes.id = value;
                trustContext = {
                  command: "\\htmlId",
                  id: value
                };
                break;
              case "\\htmlStyle":
                attributes.style = value;
                trustContext = {
                  command: "\\htmlStyle",
                  style: value
                };
                break;
              case "\\htmlData":
                var ESCAPED_COMMA = "{,}";
                var data = [];
                var current = "";
                for (var i = 0; i < value.length; i++) if (value.startsWith(ESCAPED_COMMA, i)) {
                  current += ",";
                  i += ESCAPED_COMMA.length - 1;
                } else if (value[i] === ",") {
                  data.push(current);
                  current = "";
                } else current += value[i];
                data.push(current);
                for (var _i = 0; _i < data.length; _i++) {
                  var item = data[_i];
                  var firstEquals = item.indexOf("=");
                  if (firstEquals < 0) throw new ParseError("\\htmlData key/value '" + item + "' missing equals sign");
                  var key = item.slice(0, firstEquals);
                  var _value = item.slice(firstEquals + 1);
                  attributes["data-" + key.trim()] = _value;
                }
                trustContext = {
                  command: "\\htmlData",
                  attributes: attributes
                };
                break;
              default:
                throw new Error("Unrecognized html command");
            }
            if (!parser.settings.isTrusted(trustContext)) return parser.formatUnsupportedCmd(funcName);
            return {
              type: "html",
              mode: parser.mode,
              attributes: attributes,
              body: ordargument(body)
            };
          },
          htmlBuilder: function htmlBuilder(group, options) {
            var elements = buildExpression$1(group.body, options, false);
            var classes = ["enclosing"];
            if (group.attributes.class) _callSpread(classes.push, classes, _toConsumableArray(group.attributes.class.trim().split(/\s+/)));
            var span = makeSpan(classes, elements, options);
            for (var _i17 = 0, _Object$entries3 = Object.entries(group.attributes); _i17 < _Object$entries3.length; _i17++) {
              var _ref3 = _Object$entries3[_i17];
              var attr = _ref3[0];
              var value = _ref3[1];
              if (attr !== "class") span.setAttribute(attr, value);
            }
            return span;
          },
          mathmlBuilder: function mathmlBuilder(group, options) {
            return buildExpressionRow(group.body, options);
          }
        });
        defineFunction({
          type: "htmlmathml",
          names: ["\\html@mathml"],
          numArgs: 2,
          allowedInArgument: true,
          allowedInText: true,
          handler: function handler(_ref, args) {
            return {
              type: "htmlmathml",
              mode: _ref.parser.mode,
              html: ordargument(args[0]),
              mathml: ordargument(args[1])
            };
          },
          htmlBuilder: function htmlBuilder(group, options) {
            return makeFragment(buildExpression$1(group.html, options, false));
          },
          mathmlBuilder: function mathmlBuilder(group, options) {
            return buildExpressionRow(group.mathml, options);
          }
        });
        sizeData = function sizeData(str) {
          if (/^[-+]? *(\d+(\.\d*)?|\.\d+)$/.test(str)) return {
            number: +str,
            unit: "bp"
          };else {
            var match = /([-+]?) *(\d+(?:\.\d*)?|\.\d+) *([a-z]{2})/.exec(str);
            if (!match) throw new ParseError("Invalid size: '" + str + "' in \\includegraphics");
            var data = {
              number: +(match[1] + match[2]),
              unit: match[3]
            };
            if (!validUnit(data)) throw new ParseError("Invalid unit: '" + data.unit + "' in \\includegraphics.");
            return data;
          }
        };
        defineFunction({
          type: "includegraphics",
          names: ["\\includegraphics"],
          numArgs: 1,
          numOptionalArgs: 1,
          argTypes: ["raw", "url"],
          allowedInText: false,
          handler: function handler(_ref, args, optArgs) {
            var parser = _ref.parser;
            var width = {
              number: 0,
              unit: "em"
            };
            var height = {
              number: .9,
              unit: "em"
            };
            var totalheight = {
              number: 0,
              unit: "em"
            };
            var alt = "";
            if (optArgs[0]) {
              var attributes = assertNodeType(optArgs[0], "raw").string.split(",");
              for (var i = 0; i < attributes.length; i++) {
                var keyVal = attributes[i].split("=");
                if (keyVal.length === 2) {
                  var str = keyVal[1].trim();
                  switch (keyVal[0].trim()) {
                    case "alt":
                      alt = str;
                      break;
                    case "width":
                      width = sizeData(str);
                      break;
                    case "height":
                      height = sizeData(str);
                      break;
                    case "totalheight":
                      totalheight = sizeData(str);
                      break;
                    default:
                      throw new ParseError("Invalid key: '" + keyVal[0] + "' in \\includegraphics.");
                  }
                }
              }
            }
            var src = assertNodeType(args[0], "url").url;
            if (alt === "") {
              alt = src;
              alt = alt.replace(/^.*[\\/]/, "");
              alt = alt.substring(0, alt.lastIndexOf("."));
            }
            if (!parser.settings.isTrusted({
              command: "\\includegraphics",
              url: src
            })) return parser.formatUnsupportedCmd("\\includegraphics");
            return {
              type: "includegraphics",
              mode: parser.mode,
              alt: alt,
              width: width,
              height: height,
              totalheight: totalheight,
              src: src
            };
          },
          htmlBuilder: function htmlBuilder(group, options) {
            var height = calculateSize(group.height, options);
            var depth = 0;
            if (group.totalheight.number > 0) depth = calculateSize(group.totalheight, options) - height;
            var width = 0;
            if (group.width.number > 0) width = calculateSize(group.width, options);
            var style = {
              height: makeEm(height + depth)
            };
            if (width > 0) style.width = makeEm(width);
            if (depth > 0) style.verticalAlign = makeEm(-depth);
            var node = new Img(group.src, group.alt, style);
            node.height = height;
            node.depth = depth;
            return node;
          },
          mathmlBuilder: function mathmlBuilder(group, options) {
            var node = new MathNode("mglyph", []);
            node.setAttribute("alt", group.alt);
            var height = calculateSize(group.height, options);
            var depth = 0;
            if (group.totalheight.number > 0) {
              depth = calculateSize(group.totalheight, options) - height;
              node.setAttribute("valign", makeEm(-depth));
            }
            node.setAttribute("height", makeEm(height + depth));
            if (group.width.number > 0) {
              var width = calculateSize(group.width, options);
              node.setAttribute("width", makeEm(width));
            }
            node.setAttribute("src", group.src);
            return node;
          }
        });
        defineFunction({
          type: "kern",
          names: ["\\kern", "\\mkern", "\\hskip", "\\mskip"],
          numArgs: 1,
          argTypes: ["size"],
          primitive: true,
          allowedInText: true,
          handler: function handler(_ref, args) {
            var parser = _ref.parser,
              funcName = _ref.funcName;
            var size = assertNodeType(args[0], "size");
            if (parser.settings.strict) {
              var mathFunction = funcName[1] === "m";
              var muUnit = size.value.unit === "mu";
              if (mathFunction) {
                if (!muUnit) handleStrict({
                  strict: parser.settings.strict,
                  errorCode: "mathVsTextUnits",
                  errorMsg: "LaTeX's " + funcName + " supports only mu units, " + ("not " + size.value.unit + " units"),
                  report: true
                });
                if (parser.mode !== "math") handleStrict({
                  strict: parser.settings.strict,
                  errorCode: "mathVsTextUnits",
                  errorMsg: "LaTeX's " + funcName + " works only in math mode",
                  report: true
                });
              } else if (muUnit) handleStrict({
                strict: parser.settings.strict,
                errorCode: "mathVsTextUnits",
                errorMsg: "LaTeX's " + funcName + " doesn't support mu units",
                report: true
              });
            }
            return {
              type: "kern",
              mode: parser.mode,
              dimension: size.value
            };
          },
          htmlBuilder: function htmlBuilder(group, options) {
            return makeGlue(group.dimension, options);
          },
          mathmlBuilder: function mathmlBuilder(group, options) {
            var dimension = calculateSize(group.dimension, options);
            return new SpaceNode(dimension);
          }
        });
        defineFunction({
          type: "lap",
          names: ["\\mathllap", "\\mathrlap", "\\mathclap"],
          numArgs: 1,
          allowedInText: true,
          handler: function handler(_ref, args) {
            var parser = _ref.parser,
              funcName = _ref.funcName;
            var body = args[0];
            return {
              type: "lap",
              mode: parser.mode,
              alignment: funcName.slice(5),
              body: body
            };
          },
          htmlBuilder: function htmlBuilder(group, options) {
            var inner;
            if (group.alignment === "clap") {
              inner = makeSpan([], [buildGroup$1(group.body, options)]);
              inner = makeSpan(["katex-inner"], [inner], options);
            } else inner = makeSpan(["katex-inner"], [buildGroup$1(group.body, options)]);
            var fix = makeSpan(["katex-fix"], []);
            var node = makeSpan([group.alignment], [inner, fix], options);
            var strut = makeSpan(["katex-strut"]);
            strut.style.height = makeEm(node.height + node.depth);
            if (node.depth) strut.style.verticalAlign = makeEm(-node.depth);
            node.children.unshift(strut);
            node = makeSpan(["katex-thinbox"], [node], options);
            return makeSpan(["mord", "katex-vbox"], [node], options);
          },
          mathmlBuilder: function mathmlBuilder(group, options) {
            var node = new MathNode("mpadded", [buildGroup(group.body, options)]);
            if (group.alignment !== "rlap") {
              var offset = group.alignment === "llap" ? "-1" : "-0.5";
              node.setAttribute("lspace", offset + "width");
            }
            node.setAttribute("width", "0px");
            return node;
          }
        });
        defineFunction({
          type: "styling",
          names: ["\\(", "$"],
          numArgs: 0,
          allowedInText: true,
          allowedInMath: false,
          handler: function handler(_ref, args) {
            var funcName = _ref.funcName,
              parser = _ref.parser;
            var outerMode = parser.mode;
            parser.switchMode("math");
            var close = funcName === "\\(" ? "\\)" : "$";
            var body = parser.parseExpression(false, close);
            parser.expect(close);
            parser.switchMode(outerMode);
            return {
              type: "styling",
              mode: parser.mode,
              style: "text",
              resetFont: true,
              body: body
            };
          }
        });
        defineFunction({
          type: "text",
          names: ["\\)", "\\]"],
          numArgs: 0,
          allowedInText: true,
          allowedInMath: false,
          handler: function handler(context, args) {
            throw new ParseError("Mismatched " + context.funcName);
          }
        });
        chooseMathStyle = function chooseMathStyle(group, options) {
          switch (options.style.size) {
            case Style$1.DISPLAY.size:
              return group.display;
            case Style$1.TEXT.size:
              return group.text;
            case Style$1.SCRIPT.size:
              return group.script;
            case Style$1.SCRIPTSCRIPT.size:
              return group.scriptscript;
            default:
              return group.text;
          }
        };
        defineFunction({
          type: "mathchoice",
          names: ["\\mathchoice"],
          numArgs: 4,
          primitive: true,
          handler: function handler(_ref, args) {
            return {
              type: "mathchoice",
              mode: _ref.parser.mode,
              display: ordargument(args[0]),
              text: ordargument(args[1]),
              script: ordargument(args[2]),
              scriptscript: ordargument(args[3])
            };
          },
          htmlBuilder: function htmlBuilder(group, options) {
            return makeFragment(buildExpression$1(chooseMathStyle(group, options), options, false));
          },
          mathmlBuilder: function mathmlBuilder(group, options) {
            return buildExpressionRow(chooseMathStyle(group, options), options);
          }
        });
        assembleSupSub = function assembleSupSub(base, supGroup, subGroup, options, style, slant, baseShift) {
          base = makeSpan([], [base]);
          var subIsSingleCharacter = subGroup && isCharacterBox(subGroup);
          var sub;
          var sup;
          if (supGroup) {
            var elem = buildGroup$1(supGroup, options.havingStyle(style.sup()), options);
            sup = {
              elem: elem,
              kern: Math.max(options.fontMetrics().bigOpSpacing1, options.fontMetrics().bigOpSpacing3 - elem.depth)
            };
          }
          if (subGroup) {
            var _elem = buildGroup$1(subGroup, options.havingStyle(style.sub()), options);
            sub = {
              elem: _elem,
              kern: Math.max(options.fontMetrics().bigOpSpacing2, options.fontMetrics().bigOpSpacing4 - _elem.height)
            };
          }
          var finalGroup;
          if (sup && sub) finalGroup = makeVList({
            positionType: "bottom",
            positionData: options.fontMetrics().bigOpSpacing5 + sub.elem.height + sub.elem.depth + sub.kern + base.depth + baseShift,
            children: [{
              type: "kern",
              size: options.fontMetrics().bigOpSpacing5
            }, {
              type: "elem",
              elem: sub.elem,
              marginLeft: makeEm(-slant)
            }, {
              type: "kern",
              size: sub.kern
            }, {
              type: "elem",
              elem: base
            }, {
              type: "kern",
              size: sup.kern
            }, {
              type: "elem",
              elem: sup.elem,
              marginLeft: makeEm(slant)
            }, {
              type: "kern",
              size: options.fontMetrics().bigOpSpacing5
            }]
          });else if (sub) finalGroup = makeVList({
            positionType: "top",
            positionData: base.height - baseShift,
            children: [{
              type: "kern",
              size: options.fontMetrics().bigOpSpacing5
            }, {
              type: "elem",
              elem: sub.elem,
              marginLeft: makeEm(-slant)
            }, {
              type: "kern",
              size: sub.kern
            }, {
              type: "elem",
              elem: base
            }]
          });else if (sup) finalGroup = makeVList({
            positionType: "bottom",
            positionData: base.depth + baseShift,
            children: [{
              type: "elem",
              elem: base
            }, {
              type: "kern",
              size: sup.kern
            }, {
              type: "elem",
              elem: sup.elem,
              marginLeft: makeEm(slant)
            }, {
              type: "kern",
              size: options.fontMetrics().bigOpSpacing5
            }]
          });else return base;
          var parts = [finalGroup];
          if (sub && slant !== 0 && !subIsSingleCharacter) {
            var spacer = makeSpan(["mspace"], [], options);
            spacer.style.marginRight = makeEm(slant);
            parts.unshift(spacer);
          }
          return makeSpan(["mop", "op-limits"], parts, options);
        };
        noSuccessor = /* @__PURE__ */new Set(["\\smallint"]);
        htmlBuilder$2 = function htmlBuilder$2(grp, options) {
          var supGroup;
          var subGroup;
          var hasLimits = false;
          var group;
          if (grp.type === "supsub") {
            supGroup = grp.sup;
            subGroup = grp.sub;
            group = assertNodeType(grp.base, "op");
            hasLimits = true;
          } else group = assertNodeType(grp, "op");
          var style = options.style;
          var large = false;
          if (style.size === Style$1.DISPLAY.size && group.symbol && !noSuccessor.has(group.name)) large = true;
          var base;
          var symbolItalic;
          if (group.symbol) {
            var fontName = large ? "Size2-Regular" : "Size1-Regular";
            var stash = "";
            if (group.name === "\\oiint" || group.name === "\\oiiint") {
              stash = group.name.slice(1);
              group.name = stash === "oiint" ? "\\iint" : "\\iiint";
            }
            base = makeSymbol(group.name, fontName, "math", options, ["mop", "op-symbol", large ? "large-op" : "small-op"]);
            symbolItalic = base.italic;
            if (stash.length > 0) {
              var oval = staticSvg(stash + "Size" + (large ? "2" : "1"), options);
              base = makeVList({
                positionType: "individualShift",
                children: [{
                  type: "elem",
                  elem: base,
                  shift: 0
                }, {
                  type: "elem",
                  elem: oval,
                  shift: large ? .08 : 0
                }]
              });
              group.name = "\\" + stash;
              base.classes.unshift("mop");
              base.italic = symbolItalic;
            }
          } else if (group.body) {
            var inner = buildExpression$1(group.body, options, true);
            if (inner.length === 1 && inner[0] instanceof SymbolNode) {
              base = inner[0];
              base.classes[0] = "mop";
            } else base = makeSpan(["mop"], inner, options);
          } else {
            var output = [];
            for (var i = 1; i < group.name.length; i++) output.push(mathsym(group.name[i], group.mode, options));
            base = makeSpan(["mop"], output, options);
          }
          var baseShift = 0;
          var slant = 0;
          if ((base instanceof SymbolNode || group.name === "\\oiint" || group.name === "\\oiiint") && !group.suppressBaseShift) {
            var _base$italic;
            baseShift = (base.height - base.depth) / 2 - options.fontMetrics().axisHeight;
            slant = (_base$italic = base.italic) != null ? _base$italic : 0;
          }
          if (hasLimits) return assembleSupSub(base, supGroup, subGroup, options, style, slant, baseShift);else {
            if (baseShift) {
              base.style.position = "relative";
              base.style.top = makeEm(baseShift);
            }
            return base;
          }
        };
        mathmlBuilder$1 = function mathmlBuilder$1(group, options) {
          var node;
          if (group.symbol) {
            node = new MathNode("mo", [makeText(group.name, group.mode)]);
            if (noSuccessor.has(group.name)) node.setAttribute("largeop", "false");
          } else if (group.body) node = new MathNode("mo", buildExpression(group.body, options));else {
            node = new MathNode("mi", [new TextNode(group.name.slice(1))]);
            var operator = new MathNode("mo", [makeText("⁡", "text")]);
            if (group.parentIsSupSub) node = new MathNode("mrow", [node, operator]);else node = newDocumentFragment([node, operator]);
          }
          return node;
        };
        singleCharBigOps = {
          "∏": "\\prod",
          "∐": "\\coprod",
          "∑": "\\sum",
          "⋀": "\\bigwedge",
          "⋁": "\\bigvee",
          "⋂": "\\bigcap",
          "⋃": "\\bigcup",
          "⨀": "\\bigodot",
          "⨁": "\\bigoplus",
          "⨂": "\\bigotimes",
          "⨄": "\\biguplus",
          "⨆": "\\bigsqcup"
        };
        defineFunction({
          type: "op",
          names: ["\\coprod", "\\bigvee", "\\bigwedge", "\\biguplus", "\\bigcap", "\\bigcup", "\\intop", "\\prod", "\\sum", "\\bigotimes", "\\bigoplus", "\\bigodot", "\\bigsqcup", "\\smallint", "∏", "∐", "∑", "⋀", "⋁", "⋂", "⋃", "⨀", "⨁", "⨂", "⨄", "⨆"],
          numArgs: 0,
          handler: function handler(_ref, args) {
            var parser = _ref.parser;
            var fName = _ref.funcName;
            if (fName.length === 1) fName = singleCharBigOps[fName];
            return {
              type: "op",
              mode: parser.mode,
              limits: true,
              parentIsSupSub: false,
              symbol: true,
              name: fName
            };
          },
          htmlBuilder: htmlBuilder$2,
          mathmlBuilder: mathmlBuilder$1
        });
        defineFunction({
          type: "op",
          names: ["\\mathop"],
          numArgs: 1,
          primitive: true,
          handler: function handler(_ref2, args) {
            var parser = _ref2.parser;
            var body = args[0];
            return {
              type: "op",
              mode: parser.mode,
              limits: false,
              parentIsSupSub: false,
              symbol: false,
              body: ordargument(body)
            };
          }
        });
        singleCharIntegrals = {
          "∫": "\\int",
          "∬": "\\iint",
          "∭": "\\iiint",
          "∮": "\\oint",
          "∯": "\\oiint",
          "∰": "\\oiiint"
        };
        defineFunction({
          type: "op",
          names: ["\\arcsin", "\\arccos", "\\arctan", "\\arctg", "\\arcctg", "\\arg", "\\ch", "\\cos", "\\cosec", "\\cosh", "\\cot", "\\cotg", "\\coth", "\\csc", "\\ctg", "\\cth", "\\deg", "\\dim", "\\exp", "\\hom", "\\ker", "\\lg", "\\ln", "\\log", "\\sec", "\\sin", "\\sinh", "\\sh", "\\tan", "\\tanh", "\\tg", "\\th"],
          numArgs: 0,
          handler: function handler(_ref3) {
            var parser = _ref3.parser,
              funcName = _ref3.funcName;
            return {
              type: "op",
              mode: parser.mode,
              limits: false,
              parentIsSupSub: false,
              symbol: false,
              name: funcName
            };
          }
        });
        defineFunction({
          type: "op",
          names: ["\\det", "\\gcd", "\\inf", "\\lim", "\\max", "\\min", "\\Pr", "\\sup"],
          numArgs: 0,
          handler: function handler(_ref4) {
            var parser = _ref4.parser,
              funcName = _ref4.funcName;
            return {
              type: "op",
              mode: parser.mode,
              limits: true,
              parentIsSupSub: false,
              symbol: false,
              name: funcName
            };
          }
        });
        defineFunction({
          type: "op",
          names: ["\\int", "\\iint", "\\iiint", "\\oint", "\\oiint", "\\oiiint", "∫", "∬", "∭", "∮", "∯", "∰"],
          numArgs: 0,
          allowedInArgument: true,
          handler: function handler(_ref5) {
            var parser = _ref5.parser;
            var fName = _ref5.funcName;
            if (fName.length === 1) fName = singleCharIntegrals[fName];
            return {
              type: "op",
              mode: parser.mode,
              limits: false,
              parentIsSupSub: false,
              symbol: true,
              name: fName
            };
          }
        });
        htmlBuilder$1 = function htmlBuilder$1(grp, options) {
          var supGroup;
          var subGroup;
          var hasLimits = false;
          var group;
          if (grp.type === "supsub") {
            supGroup = grp.sup;
            subGroup = grp.sub;
            group = assertNodeType(grp.base, "operatorname");
            hasLimits = true;
          } else group = assertNodeType(grp, "operatorname");
          var base;
          if (group.body.length > 0) {
            var expression = buildExpression$1(group.body.map(function (child) {
              var childText = "text" in child ? child.text : void 0;
              if (typeof childText === "string") return {
                type: "textord",
                mode: child.mode,
                text: childText
              };else return child;
            }), options.withFont("mathrm"), true);
            for (var i = 0; i < expression.length; i++) {
              var child = expression[i];
              if (child instanceof SymbolNode) child.text = child.text.replace(/\u2212/, "-").replace(/\u2217/, "*");
            }
            base = makeSpan(["mop"], expression, options);
          } else base = makeSpan(["mop"], [], options);
          if (hasLimits) return assembleSupSub(base, supGroup, subGroup, options, options.style, 0, 0);else return base;
        };
        mathmlBuilder = function mathmlBuilder(group, options) {
          var expression = buildExpression(group.body, options.withFont("mathrm"));
          var isAllString = true;
          for (var i = 0; i < expression.length; i++) {
            var node = expression[i];
            if (node instanceof SpaceNode) ;else if (node instanceof MathNode) switch (node.type) {
              case "mi":
              case "mn":
              case "mspace":
              case "mtext":
                break;
              case "mo":
                var child = node.children[0];
                if (node.children.length === 1 && child instanceof TextNode) child.text = child.text.replace(/\u2212/, "-").replace(/\u2217/, "*");else isAllString = false;
                break;
              default:
                isAllString = false;
            } else isAllString = false;
          }
          if (isAllString) {
            var word = expression.map(function (node) {
              return node.toText();
            }).join("");
            expression = [new TextNode(word)];
          }
          var identifier = new MathNode("mi", expression);
          identifier.setAttribute("mathvariant", "normal");
          var operator = new MathNode("mo", [makeText("⁡", "text")]);
          if (group.parentIsSupSub) return new MathNode("mrow", [identifier, operator]);else return newDocumentFragment([identifier, operator]);
        };
        defineFunction({
          type: "operatorname",
          names: ["\\operatorname@", "\\operatornamewithlimits"],
          numArgs: 1,
          handler: function handler(_ref, args) {
            var parser = _ref.parser,
              funcName = _ref.funcName;
            var body = args[0];
            return {
              type: "operatorname",
              mode: parser.mode,
              body: ordargument(body),
              alwaysHandleSupSub: funcName === "\\operatornamewithlimits",
              limits: false,
              parentIsSupSub: false
            };
          },
          htmlBuilder: htmlBuilder$1,
          mathmlBuilder: mathmlBuilder
        });
        defineMacro("\\operatorname", "\\@ifstar\\operatornamewithlimits\\operatorname@");
        defineFunctionBuilders({
          type: "ordgroup",
          htmlBuilder: function htmlBuilder(group, options) {
            if (group.semisimple) return makeFragment(buildExpression$1(group.body, options, false));
            return makeSpan(["mord"], buildExpression$1(group.body, options, true), options);
          },
          mathmlBuilder: function mathmlBuilder(group, options) {
            return buildExpressionRow(group.body, options, true);
          }
        });
        defineFunction({
          type: "overline",
          names: ["\\overline"],
          numArgs: 1,
          handler: function handler(_ref, args) {
            var parser = _ref.parser;
            var body = args[0];
            return {
              type: "overline",
              mode: parser.mode,
              body: body
            };
          },
          htmlBuilder: function htmlBuilder(group, options) {
            var innerGroup = buildGroup$1(group.body, options.havingCrampedStyle());
            var line = makeLineSpan("overline-line", options);
            var defaultRuleThickness = options.fontMetrics().defaultRuleThickness;
            return makeSpan(["mord", "katex-overline"], [makeVList({
              positionType: "firstBaseline",
              children: [{
                type: "elem",
                elem: innerGroup
              }, {
                type: "kern",
                size: 3 * defaultRuleThickness
              }, {
                type: "elem",
                elem: line
              }, {
                type: "kern",
                size: defaultRuleThickness
              }]
            })], options);
          },
          mathmlBuilder: function mathmlBuilder(group, options) {
            var operator = new MathNode("mo", [new TextNode("‾")]);
            operator.setAttribute("stretchy", "true");
            var node = new MathNode("mover", [buildGroup(group.body, options), operator]);
            node.setAttribute("accent", "true");
            return node;
          }
        });
        defineFunction({
          type: "phantom",
          names: ["\\phantom"],
          numArgs: 1,
          allowedInText: true,
          handler: function handler(_ref, args) {
            var parser = _ref.parser;
            var body = args[0];
            return {
              type: "phantom",
              mode: parser.mode,
              body: ordargument(body)
            };
          },
          htmlBuilder: function htmlBuilder(group, options) {
            return makeFragment(buildExpression$1(group.body, options.withPhantom(), false));
          },
          mathmlBuilder: function mathmlBuilder(group, options) {
            var inner = buildExpression(group.body, options);
            return new MathNode("mphantom", inner);
          }
        });
        defineMacro("\\hphantom", "\\smash{\\phantom{#1}}");
        defineFunction({
          type: "vphantom",
          names: ["\\vphantom"],
          numArgs: 1,
          allowedInText: true,
          handler: function handler(_ref2, args) {
            var parser = _ref2.parser;
            var body = args[0];
            return {
              type: "vphantom",
              mode: parser.mode,
              body: body
            };
          },
          htmlBuilder: function htmlBuilder(group, options) {
            return makeSpan(["mord", "rlap"], [makeSpan(["katex-inner"], [buildGroup$1(group.body, options.withPhantom())]), makeSpan(["katex-fix"], [])], options);
          },
          mathmlBuilder: function mathmlBuilder(group, options) {
            var inner = buildExpression(ordargument(group.body), options);
            var phantom = new MathNode("mphantom", inner);
            var node = new MathNode("mpadded", [phantom]);
            node.setAttribute("width", "0px");
            return node;
          }
        });
        defineFunction({
          type: "raisebox",
          names: ["\\raisebox"],
          numArgs: 2,
          argTypes: ["size", "hbox"],
          allowedInText: true,
          handler: function handler(_ref, args) {
            var parser = _ref.parser;
            var amount = assertNodeType(args[0], "size").value;
            var body = args[1];
            return {
              type: "raisebox",
              mode: parser.mode,
              dy: amount,
              body: body
            };
          },
          htmlBuilder: function htmlBuilder(group, options) {
            var body = buildGroup$1(group.body, options);
            return makeVList({
              positionType: "shift",
              positionData: -calculateSize(group.dy, options),
              children: [{
                type: "elem",
                elem: body
              }]
            });
          },
          mathmlBuilder: function mathmlBuilder(group, options) {
            var node = new MathNode("mpadded", [buildGroup(group.body, options)]);
            var dy = group.dy.number + group.dy.unit;
            node.setAttribute("voffset", dy);
            return node;
          }
        });
        handler = function handler(_ref, args) {
          return {
            type: "reflectbox",
            mode: _ref.parser.mode,
            body: args[0]
          };
        };
        defineFunction({
          type: "reflectbox",
          names: ["\\reflectbox"],
          numArgs: 1,
          argTypes: ["hbox"],
          allowedInText: true,
          handler: handler,
          htmlBuilder: function htmlBuilder(group, options) {
            return makeSpan(["mord", "reflectbox"], [buildGroup$1(group.body, options)], options);
          },
          mathmlBuilder: function mathmlBuilder(group, options) {
            return buildGroup(group.body, options);
          }
        });
        defineFunction({
          type: "reflectbox",
          names: ["\\mathreflectbox"],
          numArgs: 1,
          argTypes: ["math"],
          handler: handler
        });
        defineFunction({
          type: "internal",
          names: ["\\relax"],
          numArgs: 0,
          allowedInText: true,
          allowedInArgument: true,
          handler: function handler(_ref) {
            return {
              type: "internal",
              mode: _ref.parser.mode
            };
          }
        });
        defineFunction({
          type: "rule",
          names: ["\\rule"],
          numArgs: 2,
          numOptionalArgs: 1,
          allowedInText: true,
          allowedInMath: true,
          argTypes: ["size", "size", "size"],
          handler: function handler(_ref, args, optArgs) {
            var parser = _ref.parser;
            var shift = optArgs[0];
            var width = assertNodeType(args[0], "size");
            var height = assertNodeType(args[1], "size");
            return {
              type: "rule",
              mode: parser.mode,
              shift: shift && assertNodeType(shift, "size").value,
              width: width.value,
              height: height.value
            };
          },
          htmlBuilder: function htmlBuilder(group, options) {
            var rule = makeSpan(["mord", "katex-rule"], [], options);
            var width = calculateSize(group.width, options);
            var height = calculateSize(group.height, options);
            var shift = group.shift ? calculateSize(group.shift, options) : 0;
            rule.style.borderRightWidth = makeEm(width);
            rule.style.borderTopWidth = makeEm(height);
            rule.style.bottom = makeEm(shift);
            rule.width = width;
            rule.height = height + shift;
            rule.depth = -shift;
            rule.maxFontSize = height * 1.125 * options.sizeMultiplier;
            return rule;
          },
          mathmlBuilder: function mathmlBuilder(group, options) {
            var width = calculateSize(group.width, options);
            var height = calculateSize(group.height, options);
            var shift = group.shift ? calculateSize(group.shift, options) : 0;
            var color = options.color && options.getColor() || "black";
            var rule = new MathNode("mspace");
            rule.setAttribute("mathbackground", color);
            rule.setAttribute("width", makeEm(width));
            rule.setAttribute("height", makeEm(height));
            var wrapper = new MathNode("mpadded", [rule]);
            if (shift >= 0) wrapper.setAttribute("height", makeEm(shift));else {
              wrapper.setAttribute("height", makeEm(shift));
              wrapper.setAttribute("depth", makeEm(-shift));
            }
            wrapper.setAttribute("voffset", makeEm(shift));
            return wrapper;
          }
        });
        sizeFuncs = ["\\tiny", "\\sixptsize", "\\scriptsize", "\\footnotesize", "\\small", "\\normalsize", "\\large", "\\Large", "\\LARGE", "\\huge", "\\Huge"];
        htmlBuilder = function htmlBuilder(group, options) {
          var newOptions = options.havingSize(group.size);
          return sizingGroup(group.body, newOptions, options);
        };
        defineFunction({
          type: "sizing",
          names: sizeFuncs,
          numArgs: 0,
          allowedInText: true,
          handler: function handler(_ref, args) {
            var breakOnTokenText = _ref.breakOnTokenText,
              funcName = _ref.funcName,
              parser = _ref.parser;
            var body = parser.parseExpression(false, breakOnTokenText);
            return {
              type: "sizing",
              mode: parser.mode,
              size: sizeFuncs.indexOf(funcName) + 1,
              body: body
            };
          },
          htmlBuilder: htmlBuilder,
          mathmlBuilder: function mathmlBuilder(group, options) {
            var newOptions = options.havingSize(group.size);
            var inner = buildExpression(group.body, newOptions);
            var node = new MathNode("mstyle", inner);
            node.setAttribute("mathsize", makeEm(newOptions.sizeMultiplier));
            return node;
          }
        });
        defineFunction({
          type: "smash",
          names: ["\\smash"],
          numArgs: 1,
          numOptionalArgs: 1,
          allowedInText: true,
          handler: function handler(_ref, args, optArgs) {
            var parser = _ref.parser;
            var smashHeight = false;
            var smashDepth = false;
            var tbArg = optArgs[0] && assertNodeType(optArgs[0], "ordgroup");
            if (tbArg) {
              var letter;
              for (var i = 0; i < tbArg.body.length; ++i) {
                letter = assertSymbolNodeType(tbArg.body[i]).text;
                if (letter === "t") smashHeight = true;else if (letter === "b") smashDepth = true;else {
                  smashHeight = false;
                  smashDepth = false;
                  break;
                }
              }
            } else {
              smashHeight = true;
              smashDepth = true;
            }
            var body = args[0];
            return {
              type: "smash",
              mode: parser.mode,
              body: body,
              smashHeight: smashHeight,
              smashDepth: smashDepth
            };
          },
          htmlBuilder: function htmlBuilder(group, options) {
            var node = makeSpan([], [buildGroup$1(group.body, options)]);
            if (!group.smashHeight && !group.smashDepth) return node;
            if (group.smashHeight) node.height = 0;
            if (group.smashDepth) node.depth = 0;
            if (group.smashHeight && group.smashDepth) return makeSpan(["mord", "katex-smash"], [node], options);
            if (node.children) for (var i = 0; i < node.children.length; i++) {
              if (group.smashHeight) node.children[i].height = 0;
              if (group.smashDepth) node.children[i].depth = 0;
            }
            return makeSpan(["mord"], [makeVList({
              positionType: "firstBaseline",
              children: [{
                type: "elem",
                elem: node
              }]
            })], options);
          },
          mathmlBuilder: function mathmlBuilder(group, options) {
            var node = new MathNode("mpadded", [buildGroup(group.body, options)]);
            if (group.smashHeight) node.setAttribute("height", "0px");
            if (group.smashDepth) node.setAttribute("depth", "0px");
            return node;
          }
        });
        defineFunction({
          type: "sqrt",
          names: ["\\sqrt"],
          numArgs: 1,
          numOptionalArgs: 1,
          handler: function handler(_ref, args, optArgs) {
            var parser = _ref.parser;
            var index = optArgs[0];
            var body = args[0];
            return {
              type: "sqrt",
              mode: parser.mode,
              body: body,
              index: index
            };
          },
          htmlBuilder: function htmlBuilder(group, options) {
            var inner = buildGroup$1(group.body, options.havingCrampedStyle());
            if (inner.height === 0) inner.height = options.fontMetrics().xHeight;
            inner = wrapFragment(inner, options);
            var theta = options.fontMetrics().defaultRuleThickness;
            var phi = theta;
            if (options.style.id < Style$1.TEXT.id) phi = options.fontMetrics().xHeight;
            var lineClearance = theta + phi / 4;
            var _makeSqrtImage = makeSqrtImage(inner.height + inner.depth + lineClearance + theta, options),
              img = _makeSqrtImage.span,
              ruleWidth = _makeSqrtImage.ruleWidth,
              advanceWidth = _makeSqrtImage.advanceWidth;
            var delimDepth = img.height - ruleWidth;
            if (delimDepth > inner.height + inner.depth + lineClearance) lineClearance = (lineClearance + delimDepth - inner.height - inner.depth) / 2;
            var imgShift = img.height - inner.height - lineClearance - ruleWidth;
            inner.style.paddingLeft = makeEm(advanceWidth);
            var body = makeVList({
              positionType: "firstBaseline",
              children: [{
                type: "elem",
                elem: inner,
                wrapperClasses: ["svg-align"]
              }, {
                type: "kern",
                size: -(inner.height + imgShift)
              }, {
                type: "elem",
                elem: img
              }, {
                type: "kern",
                size: ruleWidth
              }]
            });
            if (!group.index) return makeSpan(["mord", "sqrt"], [body], options);else {
              var newOptions = options.havingStyle(Style$1.SCRIPTSCRIPT);
              var rootm = buildGroup$1(group.index, newOptions, options);
              return makeSpan(["mord", "sqrt"], [makeSpan(["katex-root"], [makeVList({
                positionType: "shift",
                positionData: -(.6 * (body.height - body.depth)),
                children: [{
                  type: "elem",
                  elem: rootm
                }]
              })]), body], options);
            }
          },
          mathmlBuilder: function mathmlBuilder(group, options) {
            var body = group.body,
              index = group.index;
            return index ? new MathNode("mroot", [buildGroup(body, options), buildGroup(index, options)]) : new MathNode("msqrt", [buildGroup(body, options)]);
          }
        });
        styleMap = {
          "display": Style$1.DISPLAY,
          "text": Style$1.TEXT,
          "script": Style$1.SCRIPT,
          "scriptscript": Style$1.SCRIPTSCRIPT
        };
        defineFunction({
          type: "styling",
          names: ["\\displaystyle", "\\textstyle", "\\scriptstyle", "\\scriptscriptstyle"],
          numArgs: 0,
          allowedInText: true,
          primitive: true,
          handler: function handler(_ref, args) {
            var breakOnTokenText = _ref.breakOnTokenText,
              funcName = _ref.funcName,
              parser = _ref.parser;
            var body = parser.parseExpression(true, breakOnTokenText);
            var style = funcName.slice(1, funcName.length - 5);
            if (!isStyleStr(style)) throw new Error("Unknown style: " + style);
            return {
              type: "styling",
              mode: parser.mode,
              style: style,
              body: body
            };
          },
          htmlBuilder: function htmlBuilder(group, options) {
            var newStyle = styleMap[group.style];
            var newOptions = options.havingStyle(newStyle);
            if (group.resetFont) newOptions = newOptions.withFont("");
            return sizingGroup(group.body, newOptions, options);
          },
          mathmlBuilder: function mathmlBuilder(group, options) {
            var newStyle = styleMap[group.style];
            var newOptions = options.havingStyle(newStyle);
            if (group.resetFont) newOptions = newOptions.withFont("");
            var inner = buildExpression(group.body, newOptions);
            var node = new MathNode("mstyle", inner);
            var attr = {
              "display": ["0", "true"],
              "text": ["0", "false"],
              "script": ["1", "false"],
              "scriptscript": ["2", "false"]
            }[group.style];
            node.setAttribute("scriptlevel", attr[0]);
            node.setAttribute("displaystyle", attr[1]);
            return node;
          }
        });
        /**
        * Sometimes, groups perform special rules when they have superscripts or
        * subscripts attached to them. This function lets the `supsub` group know that
        * Sometimes, groups perform special rules when they have superscripts or
        * its inner element should handle the superscripts and subscripts instead of
        * handling them itself.
        */
        htmlBuilderDelegate = function htmlBuilderDelegate(group, options) {
          var base = group.base;
          if (!base) return null;else if (base.type === "op") return base.limits && (options.style.size === Style$1.DISPLAY.size || base.alwaysHandleSupSub) ? htmlBuilder$2 : null;else if (base.type === "operatorname") return base.alwaysHandleSupSub && (options.style.size === Style$1.DISPLAY.size || base.limits) ? htmlBuilder$1 : null;else if (base.type === "accent") return isCharacterBox(base.base) ? htmlBuilder$a : null;else if (base.type === "horizBrace") return !group.sub === base.isOver ? htmlBuilder$3 : null;else return null;
        };
        defineFunctionBuilders({
          type: "supsub",
          htmlBuilder: function htmlBuilder(group, options) {
            var builderDelegate = htmlBuilderDelegate(group, options);
            if (builderDelegate) return builderDelegate(group, options);
            var valueBase = group.base,
              valueSup = group.sup,
              valueSub = group.sub;
            var base = buildGroup$1(valueBase, options);
            var supm;
            var subm;
            var metrics = options.fontMetrics();
            var supShift = 0;
            var subShift = 0;
            var isCharBox = valueBase && isCharacterBox(valueBase);
            if (valueSup) {
              var newOptions = options.havingStyle(options.style.sup());
              supm = buildGroup$1(valueSup, newOptions, options);
              if (!isCharBox) supShift = base.height - newOptions.fontMetrics().supDrop * newOptions.sizeMultiplier / options.sizeMultiplier;
            }
            if (valueSub) {
              var _newOptions = options.havingStyle(options.style.sub());
              subm = buildGroup$1(valueSub, _newOptions, options);
              if (!isCharBox) subShift = base.depth + _newOptions.fontMetrics().subDrop * _newOptions.sizeMultiplier / options.sizeMultiplier;
            }
            var minSupShift;
            if (options.style === Style$1.DISPLAY) minSupShift = metrics.sup1;else if (options.style.cramped) minSupShift = metrics.sup3;else minSupShift = metrics.sup2;
            var multiplier = options.sizeMultiplier;
            var marginRight = makeEm(.5 / metrics.ptPerEm / multiplier);
            var marginLeft = null;
            if (subm) {
              var isOiint = group.base && group.base.type === "op" && group.base.name && (group.base.name === "\\oiint" || group.base.name === "\\oiiint");
              if (base instanceof SymbolNode || isOiint) {
                var _base$italic;
                marginLeft = makeEm(-((_base$italic = base.italic) != null ? _base$italic : 0));
              }
            }
            var supsub;
            if (supm && subm) {
              supShift = Math.max(supShift, minSupShift, supm.depth + .25 * metrics.xHeight);
              subShift = Math.max(subShift, metrics.sub2);
              var maxWidth = 4 * metrics.defaultRuleThickness;
              if (supShift - supm.depth - (subm.height - subShift) < maxWidth) {
                subShift = maxWidth - (supShift - supm.depth) + subm.height;
                var psi = .8 * metrics.xHeight - (supShift - supm.depth);
                if (psi > 0) {
                  supShift += psi;
                  subShift -= psi;
                }
              }
              supsub = makeVList({
                positionType: "individualShift",
                children: [{
                  type: "elem",
                  elem: subm,
                  shift: subShift,
                  marginRight: marginRight,
                  marginLeft: marginLeft
                }, {
                  type: "elem",
                  elem: supm,
                  shift: -supShift,
                  marginRight: marginRight
                }]
              });
            } else if (subm) {
              subShift = Math.max(subShift, metrics.sub1, subm.height - .8 * metrics.xHeight);
              supsub = makeVList({
                positionType: "shift",
                positionData: subShift,
                children: [{
                  type: "elem",
                  elem: subm,
                  marginLeft: marginLeft,
                  marginRight: marginRight
                }]
              });
            } else if (supm) {
              supShift = Math.max(supShift, minSupShift, supm.depth + .25 * metrics.xHeight);
              supsub = makeVList({
                positionType: "shift",
                positionData: -supShift,
                children: [{
                  type: "elem",
                  elem: supm,
                  marginRight: marginRight
                }]
              });
            } else throw new Error("supsub must have either sup or sub.");
            return makeSpan([getTypeOfDomTree(base, "right") || "mord"], [base, makeSpan(["msupsub"], [supsub])], options);
          },
          mathmlBuilder: function mathmlBuilder(group, options) {
            var isBrace = false;
            var isOver;
            var isSup;
            if (group.base && group.base.type === "horizBrace") {
              isSup = !!group.sup;
              if (isSup === group.base.isOver) {
                isBrace = true;
                isOver = group.base.isOver;
              }
            }
            if (group.base && (group.base.type === "op" || group.base.type === "operatorname")) group.base.parentIsSupSub = true;
            var children = [buildGroup(group.base, options)];
            if (group.sub) children.push(buildGroup(group.sub, options));
            if (group.sup) children.push(buildGroup(group.sup, options));
            var nodeType;
            if (isBrace) nodeType = isOver ? "mover" : "munder";else if (!group.sub) {
              var base = group.base;
              if (base && base.type === "op" && base.limits && (options.style === Style$1.DISPLAY || base.alwaysHandleSupSub)) nodeType = "mover";else if (base && base.type === "operatorname" && base.alwaysHandleSupSub && (base.limits || options.style === Style$1.DISPLAY)) nodeType = "mover";else nodeType = "msup";
            } else if (!group.sup) {
              var _base = group.base;
              if (_base && _base.type === "op" && _base.limits && (options.style === Style$1.DISPLAY || _base.alwaysHandleSupSub)) nodeType = "munder";else if (_base && _base.type === "operatorname" && _base.alwaysHandleSupSub && (_base.limits || options.style === Style$1.DISPLAY)) nodeType = "munder";else nodeType = "msub";
            } else {
              var _base2 = group.base;
              if (_base2 && _base2.type === "op" && _base2.limits && options.style === Style$1.DISPLAY) nodeType = "munderover";else if (_base2 && _base2.type === "operatorname" && _base2.alwaysHandleSupSub && (options.style === Style$1.DISPLAY || _base2.limits)) nodeType = "munderover";else nodeType = "msubsup";
            }
            return new MathNode(nodeType, children);
          }
        });
        defineFunctionBuilders({
          type: "atom",
          htmlBuilder: function htmlBuilder(group, options) {
            return mathsym(group.text, group.mode, options, ["m" + group.family]);
          },
          mathmlBuilder: function mathmlBuilder(group, options) {
            var node = new MathNode("mo", [makeText(group.text, group.mode)]);
            if (group.family === "bin") {
              var variant = getVariant(group, options);
              if (variant === "bold-italic") node.setAttribute("mathvariant", variant);
            } else if (group.family === "punct") node.setAttribute("separator", "true");else if (group.family === "open" || group.family === "close") node.setAttribute("stretchy", "false");
            return node;
          }
        });
        defaultVariant = {
          "mi": "italic",
          "mn": "normal",
          "mtext": "normal"
        };
        defineFunctionBuilders({
          type: "mathord",
          htmlBuilder: function htmlBuilder(group, options) {
            return makeOrd(group, options);
          },
          mathmlBuilder: function mathmlBuilder(group, options) {
            var node = new MathNode("mi", [makeText(group.text, group.mode, options)]);
            var variant = getVariant(group, options) || "italic";
            if (variant !== defaultVariant[node.type]) node.setAttribute("mathvariant", variant);
            return node;
          }
        });
        defineFunctionBuilders({
          type: "textord",
          htmlBuilder: function htmlBuilder(group, options) {
            return makeOrd(group, options);
          },
          mathmlBuilder: function mathmlBuilder(group, options) {
            var text = makeText(group.text, group.mode, options);
            var variant = getVariant(group, options) || "normal";
            var node;
            if (group.mode === "text") node = new MathNode("mtext", [text]);else if (/[0-9]/.test(group.text)) node = new MathNode("mn", [text]);else if (group.text === "\\prime") node = new MathNode("mo", [text]);else node = new MathNode("mi", [text]);
            if (variant !== defaultVariant[node.type]) node.setAttribute("mathvariant", variant);
            return node;
          }
        });
        cssSpace = /* @__PURE__ */new Map([["\\nobreak", "nobreak"], ["\\allowbreak", "allowbreak"]]);
        regularSpace = /* @__PURE__ */new Map([[" ", {}], ["\\ ", {}], ["~", {
          className: "nobreak"
        }], ["\\space", {}], ["\\nobreakspace", {
          className: "nobreak"
        }]]);
        defineFunctionBuilders({
          type: "spacing",
          htmlBuilder: function htmlBuilder(group, options) {
            var regularSpaceItem = regularSpace.get(group.text);
            var cssSpaceClass = cssSpace.get(group.text);
            if (regularSpaceItem) {
              var className = regularSpaceItem.className || "";
              if (group.mode === "text") {
                var ord = makeOrd(group, options);
                ord.classes.push(className);
                return ord;
              } else return makeSpan(["mspace", className], [mathsym(group.text, group.mode, options)], options);
            } else if (cssSpaceClass) return makeSpan(["mspace", cssSpaceClass], [], options);else throw new ParseError("Unknown type of space \"" + group.text + "\"");
          },
          mathmlBuilder: function mathmlBuilder(group, options) {
            var node;
            if (regularSpace.has(group.text)) node = new MathNode("mtext", [new TextNode("\xA0")]);else if (cssSpace.has(group.text)) return new MathNode("mspace");else throw new ParseError("Unknown type of space \"" + group.text + "\"");
            return node;
          }
        });
        pad = function pad() {
          var padNode = new MathNode("mtd", []);
          padNode.setAttribute("width", "50%");
          return padNode;
        };
        defineFunctionBuilders({
          type: "tag",
          mathmlBuilder: function mathmlBuilder(group, options) {
            var table = new MathNode("mtable", [new MathNode("mtr", [pad(), new MathNode("mtd", [buildExpressionRow(group.body, options)]), pad(), new MathNode("mtd", [buildExpressionRow(group.tag, options)])])]);
            table.setAttribute("width", "100%");
            return table;
          }
        });
        textFontFamilies = {
          "\\text": void 0,
          "\\textrm": "textrm",
          "\\textsf": "textsf",
          "\\texttt": "texttt",
          "\\textnormal": "textrm"
        };
        textFontWeights = {
          "\\textbf": "textbf",
          "\\textmd": "textmd"
        };
        textFontShapes = {
          "\\textit": "textit",
          "\\textup": "textup"
        };
        optionsWithFont = function optionsWithFont(group, options) {
          var font = group.font;
          if (!font) return options;else if (textFontFamilies[font]) return options.withTextFontFamily(textFontFamilies[font]);else if (textFontWeights[font]) return options.withTextFontWeight(textFontWeights[font]);else if (font === "\\emph") return options.fontShape === "textit" ? options.withTextFontShape("textup") : options.withTextFontShape("textit");
          return options.withTextFontShape(textFontShapes[font]);
        };
        defineFunction({
          type: "text",
          names: ["\\text", "\\textrm", "\\textsf", "\\texttt", "\\textnormal", "\\textbf", "\\textmd", "\\textit", "\\textup", "\\emph"],
          numArgs: 1,
          argTypes: ["text"],
          allowedInArgument: true,
          allowedInText: true,
          handler: function handler(_ref, args) {
            var parser = _ref.parser,
              funcName = _ref.funcName;
            var body = args[0];
            return {
              type: "text",
              mode: parser.mode,
              body: ordargument(body),
              font: funcName
            };
          },
          htmlBuilder: function htmlBuilder(group, options) {
            var newOptions = optionsWithFont(group, options);
            return makeSpan(["mord", "text"], buildExpression$1(group.body, newOptions, true), newOptions);
          },
          mathmlBuilder: function mathmlBuilder(group, options) {
            var newOptions = optionsWithFont(group, options);
            return buildExpressionRow(group.body, newOptions);
          }
        });
        defineFunction({
          type: "underline",
          names: ["\\underline"],
          numArgs: 1,
          allowedInText: true,
          handler: function handler(_ref, args) {
            return {
              type: "underline",
              mode: _ref.parser.mode,
              body: args[0]
            };
          },
          htmlBuilder: function htmlBuilder(group, options) {
            var innerGroup = buildGroup$1(group.body, options);
            var line = makeLineSpan("underline-line", options);
            var defaultRuleThickness = options.fontMetrics().defaultRuleThickness;
            return makeSpan(["mord", "katex-underline"], [makeVList({
              positionType: "top",
              positionData: innerGroup.height,
              children: [{
                type: "kern",
                size: defaultRuleThickness
              }, {
                type: "elem",
                elem: line
              }, {
                type: "kern",
                size: 3 * defaultRuleThickness
              }, {
                type: "elem",
                elem: innerGroup
              }]
            })], options);
          },
          mathmlBuilder: function mathmlBuilder(group, options) {
            var operator = new MathNode("mo", [new TextNode("‾")]);
            operator.setAttribute("stretchy", "true");
            var node = new MathNode("munder", [buildGroup(group.body, options), operator]);
            node.setAttribute("accentunder", "true");
            return node;
          }
        });
        defineFunction({
          type: "vcenter",
          names: ["\\vcenter"],
          numArgs: 1,
          argTypes: ["original"],
          allowedInText: false,
          handler: function handler(_ref, args) {
            return {
              type: "vcenter",
              mode: _ref.parser.mode,
              body: args[0]
            };
          },
          htmlBuilder: function htmlBuilder(group, options) {
            var body = buildGroup$1(group.body, options);
            var axisHeight = options.fontMetrics().axisHeight;
            return makeVList({
              positionType: "shift",
              positionData: .5 * (body.height - axisHeight - (body.depth + axisHeight)),
              children: [{
                type: "elem",
                elem: body
              }]
            });
          },
          mathmlBuilder: function mathmlBuilder(group, options) {
            var mpadded = new MathNode("mpadded", [buildGroup(group.body, options)], ["vcenter"]);
            return new MathNode("mrow", [mpadded]);
          }
        });
        defineFunction({
          type: "verb",
          names: ["\\verb"],
          numArgs: 0,
          allowedInText: true,
          handler: function handler(context, args, optArgs) {
            throw new ParseError("\\verb ended by end of line instead of matching delimiter");
          },
          htmlBuilder: function htmlBuilder(group, options) {
            var text = makeVerb(group);
            var body = [];
            var newOptions = options.havingStyle(options.style.text());
            for (var i = 0; i < text.length; i++) {
              var c = text[i];
              if (c === "~") c = "\\textasciitilde";
              body.push(makeSymbol(c, "Typewriter-Regular", group.mode, newOptions, ["mord", "texttt"]));
            }
            return makeSpan(["mord", "text"].concat(newOptions.sizingClasses(options)), tryCombineChars(body), newOptions);
          },
          mathmlBuilder: function mathmlBuilder(group, options) {
            var text = new TextNode(makeVerb(group));
            var node = new MathNode("mtext", [text]);
            node.setAttribute("mathvariant", "monospace");
            return node;
          }
        });
        /**
        * Converts verb group into body string.
        *
        * \verb* replaces each space with an open box \u2423
        * \verb replaces each space with a no-break space \xA0
        */
        makeVerb = function makeVerb(group) {
          return group.body.replace(/ /g, group.star ? "␣" : "\xA0");
        };
        /** Include this to ensure that all functions are defined. */
        functions = _functions;
        /**
        * The Lexer class handles tokenizing the input in various ways. Since our
        * parser expects us to be able to backtrack, the lexer allows lexing from any
        * given starting point.
        *
        * Its main exposed function is the `lex` function, which takes a position to
        * lex from and a type of token to lex. It defers to the appropriate `_innerLex`
        * function.
        *
        * The various `_innerLex` functions perform the actual lexing of different
        * kinds.
        */
        spaceRegexString = "[ \r\n	]";
        controlWordRegexString = "\\\\[a-zA-Z@]+";
        controlSymbolRegexString = "\\\\[^\uD800-\uDFFF]";
        controlWordWhitespaceRegexString = "(" + controlWordRegexString + ")" + spaceRegexString + "*";
        controlSpaceRegexString = "\\\\(\n|[ \r	]+\n?)[ \r	]*";
        combiningDiacriticalMarkString = "[̀-ͯ]";
        combiningDiacriticalMarksEndRegex = new RegExp(combiningDiacriticalMarkString + "+$");
        tokenRegexString = "(" + spaceRegexString + "+)|" + (controlSpaceRegexString + "|") + "([!-\\[\\]-‧‪-퟿豈-￿]" + (combiningDiacriticalMarkString + "*") + "|[\uD800-\uDBFF][\uDC00-\uDFFF]" + (combiningDiacriticalMarkString + "*") + "|\\\\verb\\*([^]).*?\\4|\\\\verb([^*a-zA-Z]).*?\\5" + ("|" + controlWordWhitespaceRegexString) + ("|" + controlSymbolRegexString + ")");
        /** Main Lexer class */
        Lexer = /*#__PURE__*/function () {
          function Lexer(input, settings) {
            _classCallCheck(this, Lexer);
            this.input = void 0;
            this.settings = void 0;
            this.tokenRegex = void 0;
            this.catcodes = void 0;
            this.input = input;
            this.settings = settings;
            this.tokenRegex = new RegExp(tokenRegexString, "g");
            this.catcodes = {
              "%": 14,
              "~": 13
            };
          }
          return _createClass(Lexer, [{
            key: "setCatcode",
            value: function setCatcode(char, code) {
              this.catcodes[char] = code;
            }
            /**
            * This function lexes a single token.
            */
          }, {
            key: "lex",
            value: function lex() {
              var input = this.input;
              var pos = this.tokenRegex.lastIndex;
              if (pos === input.length) return new Token("EOF", new SourceLocation(this, pos, pos));
              var match = this.tokenRegex.exec(input);
              if (match === null || match.index !== pos) throw new ParseError("Unexpected character: '" + input[pos] + "'", new Token(input[pos], new SourceLocation(this, pos, pos + 1)));
              var text = match[6] || match[3] || (match[2] ? "\\ " : " ");
              if (this.catcodes[text] === 14) {
                var nlIndex = input.indexOf("\n", this.tokenRegex.lastIndex);
                if (nlIndex === -1) {
                  this.tokenRegex.lastIndex = input.length;
                  handleStrict({
                    strict: this.settings.strict,
                    errorCode: "commentAtEnd",
                    errorMsg: "% comment has no terminating newline; LaTeX would fail because of commenting the end of math mode (e.g. $)",
                    report: true
                  });
                } else this.tokenRegex.lastIndex = nlIndex + 1;
                return this.lex();
              }
              return new Token(text, new SourceLocation(this, pos, this.tokenRegex.lastIndex));
            }
          }]);
        }();
        /**
        * A `Namespace` refers to a space of nameable things like macros or lengths,
        * which can be `set` either globally or local to a nested group, using an
        * undo stack similar to how TeX implements this functionality.
        * Performance-wise, `get` and local `set` take constant time, while global
        * `set` takes time proportional to the depth of group nesting.
        */
        Namespace = /*#__PURE__*/function () {
          /**
          * Both arguments are optional.  The first argument is an object of
          * built-in mappings which never change.  The second argument is an object
          * of initial (global-level) mappings, which will constantly change
          * according to any global/top-level `set`s done.
          */
          function Namespace(builtins, globalMacros) {
            _classCallCheck(this, Namespace);
            if (builtins === void 0) builtins = {};
            if (globalMacros === void 0) globalMacros = {};
            this.current = void 0;
            this.builtins = void 0;
            this.undefStack = void 0;
            this.current = globalMacros;
            this.builtins = builtins;
            this.undefStack = [];
          }
          /**
          * Start a new nested group, affecting future local `set`s.
          */
          return _createClass(Namespace, [{
            key: "beginGroup",
            value: function beginGroup() {
              this.undefStack.push({});
            }
            /**
            * End current nested group, restoring values before the group began.
            */
          }, {
            key: "endGroup",
            value: function endGroup() {
              if (this.undefStack.length === 0) throw new ParseError("Unbalanced namespace destruction: attempt to pop global namespace; please report this as a bug");
              var undefs = this.undefStack.pop();
              for (var _i18 = 0, _Object$keys10 = Object.keys(undefs); _i18 < _Object$keys10.length; _i18++) {
                var key = _Object$keys10[_i18];
                if (undefs[key] === void 0) delete this.current[key];else this.current[key] = undefs[key];
              }
            }
            /**
            * Ends all currently nested groups (if any), restoring values before the
            * groups began.  Useful in case of an error in the middle of parsing.
            */
          }, {
            key: "endGroups",
            value: function endGroups() {
              while (this.undefStack.length > 0) this.endGroup();
            }
            /**
            * Detect whether `name` has a definition.  Equivalent to
            * `get(name) != null`.
            */
          }, {
            key: "has",
            value: function has(name) {
              return Object.prototype.hasOwnProperty.call(this.current, name) || Object.prototype.hasOwnProperty.call(this.builtins, name);
            }
            /**
            * Get the current value of a name, or `undefined` if there is no value.
            *
            * Note: Do not use `if (namespace.get(...))` to detect whether a macro
            * is defined, as the definition may be the empty string which evaluates
            * to `false` in JavaScript.  Use `if (namespace.get(...) != null)` or
            * `if (namespace.has(...))`.
            */
          }, {
            key: "get",
            value: function get(name) {
              if (Object.prototype.hasOwnProperty.call(this.current, name)) return this.current[name];else if (Object.prototype.hasOwnProperty.call(this.builtins, name)) return this.builtins[name];else return;
            }
            /**
            * Set the current value of a name, and optionally set it globally too.
            * Local set() sets the current value and (when appropriate) adds an undo
            * operation to the undo stack.  Global set() may change the undo
            * operation at every level, so takes time linear in their number.
            * A value of undefined means to delete existing definitions.
            */
          }, {
            key: "set",
            value: function set(name, value, global) {
              if (global === void 0) global = false;
              if (global) {
                for (var i = 0; i < this.undefStack.length; i++) delete this.undefStack[i][name];
                if (this.undefStack.length > 0) this.undefStack[this.undefStack.length - 1][name] = value;
              } else {
                var top = this.undefStack[this.undefStack.length - 1];
                if (top && !Object.prototype.hasOwnProperty.call(top, name)) top[name] = Object.prototype.hasOwnProperty.call(this.current, name) ? this.current[name] : void 0;
              }
              if (value == null) delete this.current[name];else this.current[name] = value;
            }
          }]);
        }();
        /**
        * Predefined macros for KaTeX.
        * This can be used to define some commands in terms of others.
        */
        macros = _macros;
        defineMacro("\\noexpand", function (context) {
          var t = context.popToken();
          if (context.isExpandable(t.text)) {
            t.noexpand = true;
            t.treatAsRelax = true;
          }
          return {
            tokens: [t],
            numArgs: 0
          };
        });
        defineMacro("\\expandafter", function (context) {
          var t = context.popToken();
          context.expandOnce(true);
          return {
            tokens: [t],
            numArgs: 0
          };
        });
        defineMacro("\\@firstoftwo", function (context) {
          return {
            tokens: context.consumeArgs(2)[0],
            numArgs: 0
          };
        });
        defineMacro("\\@secondoftwo", function (context) {
          return {
            tokens: context.consumeArgs(2)[1],
            numArgs: 0
          };
        });
        defineMacro("\\@ifnextchar", function (context) {
          var args = context.consumeArgs(3);
          context.consumeSpaces();
          var nextToken = context.future();
          if (args[0].length === 1 && args[0][0].text === nextToken.text) return {
            tokens: args[1],
            numArgs: 0
          };else return {
            tokens: args[2],
            numArgs: 0
          };
        });
        defineMacro("\\@ifstar", "\\@ifnextchar *{\\@firstoftwo{#1}}");
        defineMacro("\\TextOrMath", function (context) {
          var args = context.consumeArgs(2);
          if (context.mode === "text") return {
            tokens: args[0],
            numArgs: 0
          };else return {
            tokens: args[1],
            numArgs: 0
          };
        });
        digitToNumber = {
          "0": 0,
          "1": 1,
          "2": 2,
          "3": 3,
          "4": 4,
          "5": 5,
          "6": 6,
          "7": 7,
          "8": 8,
          "9": 9,
          "a": 10,
          "A": 10,
          "b": 11,
          "B": 11,
          "c": 12,
          "C": 12,
          "d": 13,
          "D": 13,
          "e": 14,
          "E": 14,
          "f": 15,
          "F": 15
        };
        defineMacro("\\char", function (context) {
          var token = context.popToken();
          var base;
          var number = 0;
          if (token.text === "'") {
            base = 8;
            token = context.popToken();
          } else if (token.text === "\"") {
            base = 16;
            token = context.popToken();
          } else if (token.text === "`") {
            token = context.popToken();
            if (token.text[0] === "\\") number = token.text.charCodeAt(1);else if (token.text === "EOF") throw new ParseError("\\char` missing argument");else number = token.text.charCodeAt(0);
          } else base = 10;
          if (base) {
            number = digitToNumber[token.text];
            if (number == null || number >= base) throw new ParseError("Invalid base-" + base + " digit " + token.text);
            var digit;
            while ((digit = digitToNumber[context.future().text]) != null && digit < base) {
              number *= base;
              number += digit;
              context.popToken();
            }
          }
          return "\\@char{" + number + "}";
        });
        newcommand = function newcommand(context, existsOK, nonexistsOK, skipIfExists) {
          var arg = context.consumeArg().tokens;
          if (arg.length !== 1) throw new ParseError("\\newcommand's first argument must be a macro name");
          var name = arg[0].text;
          var exists = context.isDefined(name);
          if (exists && !existsOK) throw new ParseError("\\newcommand{" + name + "} attempting to redefine " + (name + "; use \\renewcommand"));
          if (!exists && !nonexistsOK) throw new ParseError("\\renewcommand{" + name + "} when command " + name + " does not yet exist; use \\newcommand");
          var numArgs = 0;
          arg = context.consumeArg().tokens;
          if (arg.length === 1 && arg[0].text === "[") {
            var argText = "";
            var token = context.expandNextToken();
            while (token.text !== "]" && token.text !== "EOF") {
              argText += token.text;
              token = context.expandNextToken();
            }
            if (!argText.match(/^\s*[0-9]+\s*$/)) throw new ParseError("Invalid number of arguments: " + argText);
            numArgs = parseInt(argText);
            arg = context.consumeArg().tokens;
          }
          if (!(exists && skipIfExists)) context.macros.set(name, {
            tokens: arg,
            numArgs: numArgs
          });
          return "";
        };
        defineMacro("\\newcommand", function (context) {
          return newcommand(context, false, true, false);
        });
        defineMacro("\\renewcommand", function (context) {
          return newcommand(context, true, false, false);
        });
        defineMacro("\\providecommand", function (context) {
          return newcommand(context, true, true, true);
        });
        defineMacro("\\message", function (context) {
          var arg = context.consumeArgs(1)[0];
          console.log(arg.reverse().map(function (token) {
            return token.text;
          }).join(""));
          return "";
        });
        defineMacro("\\errmessage", function (context) {
          var arg = context.consumeArgs(1)[0];
          console.error(arg.reverse().map(function (token) {
            return token.text;
          }).join(""));
          return "";
        });
        defineMacro("\\show", function (context) {
          var tok = context.popToken();
          var name = tok.text;
          console.log(tok, context.macros.get(name), functions[name], symbols.math[name], symbols.text[name]);
          return "";
        });
        defineMacro("\\bgroup", "{");
        defineMacro("\\egroup", "}");
        defineMacro("~", "\\nobreakspace");
        defineMacro("\\lq", "`");
        defineMacro("\\rq", "'");
        defineMacro("\\aa", "\\r a");
        defineMacro("\\AA", "\\r A");
        defineMacro("\\textcopyright", "\\html@mathml{\\textcircled{c}}{\\char`©}");
        defineMacro("\\copyright", "\\TextOrMath{\\textcopyright}{\\text{\\textcopyright}}");
        defineMacro("\\textregistered", "\\html@mathml{\\textcircled{\\scriptsize R}}{\\char`®}");
        defineMacro("ℬ", "\\mathscr{B}");
        defineMacro("ℰ", "\\mathscr{E}");
        defineMacro("ℱ", "\\mathscr{F}");
        defineMacro("ℋ", "\\mathscr{H}");
        defineMacro("ℐ", "\\mathscr{I}");
        defineMacro("ℒ", "\\mathscr{L}");
        defineMacro("ℳ", "\\mathscr{M}");
        defineMacro("ℛ", "\\mathscr{R}");
        defineMacro("ℭ", "\\mathfrak{C}");
        defineMacro("ℌ", "\\mathfrak{H}");
        defineMacro("ℨ", "\\mathfrak{Z}");
        defineMacro("\\Bbbk", "\\Bbb{k}");
        defineMacro("\\llap", "\\mathllap{\\textrm{#1}}");
        defineMacro("\\rlap", "\\mathrlap{\\textrm{#1}}");
        defineMacro("\\clap", "\\mathclap{\\textrm{#1}}");
        defineMacro("\\mathstrut", "\\vphantom{(}");
        defineMacro("\\underbar", "\\underline{\\text{#1}}");
        defineMacro("\\not", "\\html@mathml{\\mathrel{\\mathrlap\\@not}\\nobreak}{\\char\"338}");
        defineMacro("\\neq", "\\html@mathml{\\mathrel{\\not=}}{\\mathrel{\\char`≠}}");
        defineMacro("\\ne", "\\neq");
        defineMacro("≠", "\\neq");
        defineMacro("\\notin", "\\html@mathml{\\mathrel{{\\in}\\mathllap{/\\mskip1mu}}}{\\mathrel{\\char`∉}}");
        defineMacro("∉", "\\notin");
        defineMacro("≘", "\\html@mathml{\\mathrel{=\\kern{-1em}\\raisebox{0.4em}{$\\scriptsize\\frown$}}}{\\mathrel{\\char`≘}}");
        defineMacro("≙", "\\html@mathml{\\stackrel{\\tiny\\wedge}{=}}{\\mathrel{\\char`≘}}");
        defineMacro("≚", "\\html@mathml{\\stackrel{\\tiny\\vee}{=}}{\\mathrel{\\char`≚}}");
        defineMacro("≛", "\\html@mathml{\\stackrel{\\scriptsize\\star}{=}}{\\mathrel{\\char`≛}}");
        defineMacro("≝", "\\html@mathml{\\stackrel{\\tiny\\mathrm{def}}{=}}{\\mathrel{\\char`≝}}");
        defineMacro("≞", "\\html@mathml{\\stackrel{\\tiny\\mathrm{m}}{=}}{\\mathrel{\\char`≞}}");
        defineMacro("≟", "\\html@mathml{\\stackrel{\\tiny?}{=}}{\\mathrel{\\char`≟}}");
        defineMacro("⟂", "\\perp");
        defineMacro("‼", "\\mathclose{!\\mkern-0.8mu!}");
        defineMacro("∌", "\\notni");
        defineMacro("⌜", "\\ulcorner");
        defineMacro("⌝", "\\urcorner");
        defineMacro("⌞", "\\llcorner");
        defineMacro("⌟", "\\lrcorner");
        defineMacro("©", "\\copyright");
        defineMacro("®", "\\textregistered");
        defineMacro("\\ulcorner", "\\html@mathml{\\@ulcorner}{\\mathop{\\char\"231c}}");
        defineMacro("\\urcorner", "\\html@mathml{\\@urcorner}{\\mathop{\\char\"231d}}");
        defineMacro("\\llcorner", "\\html@mathml{\\@llcorner}{\\mathop{\\char\"231e}}");
        defineMacro("\\lrcorner", "\\html@mathml{\\@lrcorner}{\\mathop{\\char\"231f}}");
        defineMacro("\\vdots", "{\\varvdots\\rule{0pt}{15pt}}");
        defineMacro("⋮", "\\vdots");
        defineMacro("\\varGamma", "\\mathit{\\Gamma}");
        defineMacro("\\varDelta", "\\mathit{\\Delta}");
        defineMacro("\\varTheta", "\\mathit{\\Theta}");
        defineMacro("\\varLambda", "\\mathit{\\Lambda}");
        defineMacro("\\varXi", "\\mathit{\\Xi}");
        defineMacro("\\varPi", "\\mathit{\\Pi}");
        defineMacro("\\varSigma", "\\mathit{\\Sigma}");
        defineMacro("\\varUpsilon", "\\mathit{\\Upsilon}");
        defineMacro("\\varPhi", "\\mathit{\\Phi}");
        defineMacro("\\varPsi", "\\mathit{\\Psi}");
        defineMacro("\\varOmega", "\\mathit{\\Omega}");
        defineMacro("\\substack", "\\begin{subarray}{c}#1\\end{subarray}");
        defineMacro("\\colon", "\\nobreak\\mskip2mu\\mathpunct{}\\mathchoice{\\mkern-3mu}{\\mkern-3mu}{}{}{:}\\mskip6mu\\relax");
        defineMacro("\\boxed", "\\fbox{$\\displaystyle{#1}$}");
        defineMacro("\\iff", "\\DOTSB\\;\\Longleftrightarrow\\;");
        defineMacro("\\implies", "\\DOTSB\\;\\Longrightarrow\\;");
        defineMacro("\\impliedby", "\\DOTSB\\;\\Longleftarrow\\;");
        defineMacro("\\dddot", "{\\overset{\\raisebox{-0.1ex}{\\normalsize ...}}{#1}}");
        defineMacro("\\ddddot", "{\\overset{\\raisebox{-0.1ex}{\\normalsize ....}}{#1}}");
        dotsByToken = {
          ",": "\\dotsc",
          "\\not": "\\dotsb",
          "+": "\\dotsb",
          "=": "\\dotsb",
          "<": "\\dotsb",
          ">": "\\dotsb",
          "-": "\\dotsb",
          "*": "\\dotsb",
          ":": "\\dotsb",
          "\\DOTSB": "\\dotsb",
          "\\coprod": "\\dotsb",
          "\\bigvee": "\\dotsb",
          "\\bigwedge": "\\dotsb",
          "\\biguplus": "\\dotsb",
          "\\bigcap": "\\dotsb",
          "\\bigcup": "\\dotsb",
          "\\prod": "\\dotsb",
          "\\sum": "\\dotsb",
          "\\bigotimes": "\\dotsb",
          "\\bigoplus": "\\dotsb",
          "\\bigodot": "\\dotsb",
          "\\bigsqcup": "\\dotsb",
          "\\And": "\\dotsb",
          "\\longrightarrow": "\\dotsb",
          "\\Longrightarrow": "\\dotsb",
          "\\longleftarrow": "\\dotsb",
          "\\Longleftarrow": "\\dotsb",
          "\\longleftrightarrow": "\\dotsb",
          "\\Longleftrightarrow": "\\dotsb",
          "\\mapsto": "\\dotsb",
          "\\longmapsto": "\\dotsb",
          "\\hookrightarrow": "\\dotsb",
          "\\doteq": "\\dotsb",
          "\\mathbin": "\\dotsb",
          "\\mathrel": "\\dotsb",
          "\\relbar": "\\dotsb",
          "\\Relbar": "\\dotsb",
          "\\xrightarrow": "\\dotsb",
          "\\xleftarrow": "\\dotsb",
          "\\DOTSI": "\\dotsi",
          "\\int": "\\dotsi",
          "\\oint": "\\dotsi",
          "\\iint": "\\dotsi",
          "\\iiint": "\\dotsi",
          "\\iiiint": "\\dotsi",
          "\\idotsint": "\\dotsi",
          "\\DOTSX": "\\dotsx"
        };
        dotsbGroups = /* @__PURE__ */new Set(["bin", "rel"]);
        defineMacro("\\dots", function (context) {
          var thedots = "\\dotso";
          var next = context.expandAfterFuture().text;
          if (next in dotsByToken) thedots = dotsByToken[next];else if (next.slice(0, 4) === "\\not") thedots = "\\dotsb";else if (next in symbols.math) {
            if (dotsbGroups.has(symbols.math[next].group)) thedots = "\\dotsb";
          }
          return thedots;
        });
        spaceAfterDots = {
          ")": true,
          "]": true,
          "\\rbrack": true,
          "\\}": true,
          "\\rbrace": true,
          "\\rangle": true,
          "\\rceil": true,
          "\\rfloor": true,
          "\\rgroup": true,
          "\\rmoustache": true,
          "\\right": true,
          "\\bigr": true,
          "\\biggr": true,
          "\\Bigr": true,
          "\\Biggr": true,
          "$": true,
          ";": true,
          ".": true,
          ",": true
        };
        defineMacro("\\dotso", function (context) {
          if (context.future().text in spaceAfterDots) return "\\ldots\\,";else return "\\ldots";
        });
        defineMacro("\\dotsc", function (context) {
          var next = context.future().text;
          if (next in spaceAfterDots && next !== ",") return "\\ldots\\,";else return "\\ldots";
        });
        defineMacro("\\cdots", function (context) {
          if (context.future().text in spaceAfterDots) return "\\@cdots\\,";else return "\\@cdots";
        });
        defineMacro("\\dotsb", "\\cdots");
        defineMacro("\\dotsm", "\\cdots");
        defineMacro("\\dotsi", "\\!\\cdots");
        defineMacro("\\dotsx", "\\ldots\\,");
        defineMacro("\\DOTSI", "\\relax");
        defineMacro("\\DOTSB", "\\relax");
        defineMacro("\\DOTSX", "\\relax");
        defineMacro("\\tmspace", "\\TextOrMath{\\kern#1#3}{\\mskip#1#2}\\relax");
        defineMacro("\\,", "\\tmspace+{3mu}{.1667em}");
        defineMacro("\\thinspace", "\\,");
        defineMacro("\\>", "\\mskip{4mu}");
        defineMacro("\\:", "\\tmspace+{4mu}{.2222em}");
        defineMacro("\\medspace", "\\:");
        defineMacro("\\;", "\\tmspace+{5mu}{.2777em}");
        defineMacro("\\thickspace", "\\;");
        defineMacro("\\!", "\\tmspace-{3mu}{.1667em}");
        defineMacro("\\negthinspace", "\\!");
        defineMacro("\\negmedspace", "\\tmspace-{4mu}{.2222em}");
        defineMacro("\\negthickspace", "\\tmspace-{5mu}{.277em}");
        defineMacro("\\enspace", "\\kern.5em ");
        defineMacro("\\enskip", "\\hskip.5em\\relax");
        defineMacro("\\quad", "\\hskip1em\\relax");
        defineMacro("\\qquad", "\\hskip2em\\relax");
        defineMacro("\\tag", "\\@ifstar\\tag@literal\\tag@paren");
        defineMacro("\\tag@paren", "\\tag@literal{({#1})}");
        defineMacro("\\tag@literal", function (context) {
          if (context.macros.get("\\df@tag")) throw new ParseError("Multiple \\tag");
          return "\\gdef\\df@tag{\\text{#1}}";
        });
        defineMacro("\\bmod", "\\mathchoice{\\mskip1mu}{\\mskip1mu}{\\mskip5mu}{\\mskip5mu}\\mathbin{\\rm mod}\\mathchoice{\\mskip1mu}{\\mskip1mu}{\\mskip5mu}{\\mskip5mu}");
        defineMacro("\\pod", "\\allowbreak\\mathchoice{\\mkern18mu}{\\mkern8mu}{\\mkern8mu}{\\mkern8mu}(#1)");
        defineMacro("\\pmod", "\\pod{{\\rm mod}\\mkern6mu#1}");
        defineMacro("\\mod", "\\allowbreak\\mathchoice{\\mkern18mu}{\\mkern12mu}{\\mkern12mu}{\\mkern12mu}{\\rm mod}\\,\\,#1");
        defineMacro("\\newline", "\\\\\\relax");
        defineMacro("\\TeX", "\\textrm{\\html@mathml{T\\kern-.1667em\\raisebox{-.5ex}{E}\\kern-.125emX}{TeX}}");
        latexRaiseA = makeEm(fontMetricsData["Main-Regular"]["T".charCodeAt(0)][1] - .7 * fontMetricsData["Main-Regular"]["A".charCodeAt(0)][1]);
        defineMacro("\\LaTeX", "\\textrm{\\html@mathml{" + ("L\\kern-.36em\\raisebox{" + latexRaiseA + "}{\\scriptstyle A}") + "\\kern-.15em\\TeX}{LaTeX}}");
        defineMacro("\\KaTeX", "\\textrm{\\html@mathml{" + ("K\\kern-.17em\\raisebox{" + latexRaiseA + "}{\\scriptstyle A}") + "\\kern-.15em\\TeX}{KaTeX}}");
        defineMacro("\\hspace", "\\@ifstar\\@hspacer\\@hspace");
        defineMacro("\\@hspace", "\\hskip #1\\relax");
        defineMacro("\\@hspacer", "\\rule{0pt}{0pt}\\hskip #1\\relax");
        defineMacro("\\ordinarycolon", ":");
        defineMacro("\\vcentcolon", "\\mathrel{\\mathop\\ordinarycolon}");
        defineMacro("\\dblcolon", "\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-.9mu}\\vcentcolon}}{\\mathop{\\char\"2237}}");
        defineMacro("\\coloneqq", "\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-1.2mu}=}}{\\mathop{\\char\"2254}}");
        defineMacro("\\Coloneqq", "\\html@mathml{\\mathrel{\\dblcolon\\mathrel{\\mkern-1.2mu}=}}{\\mathop{\\char\"2237\\char\"3d}}");
        defineMacro("\\coloneq", "\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-1.2mu}\\mathrel{-}}}{\\mathop{\\char\"3a\\char\"2212}}");
        defineMacro("\\Coloneq", "\\html@mathml{\\mathrel{\\dblcolon\\mathrel{\\mkern-1.2mu}\\mathrel{-}}}{\\mathop{\\char\"2237\\char\"2212}}");
        defineMacro("\\eqqcolon", "\\html@mathml{\\mathrel{=\\mathrel{\\mkern-1.2mu}\\vcentcolon}}{\\mathop{\\char\"2255}}");
        defineMacro("\\Eqqcolon", "\\html@mathml{\\mathrel{=\\mathrel{\\mkern-1.2mu}\\dblcolon}}{\\mathop{\\char\"3d\\char\"2237}}");
        defineMacro("\\eqcolon", "\\html@mathml{\\mathrel{\\mathrel{-}\\mathrel{\\mkern-1.2mu}\\vcentcolon}}{\\mathop{\\char\"2239}}");
        defineMacro("\\Eqcolon", "\\html@mathml{\\mathrel{\\mathrel{-}\\mathrel{\\mkern-1.2mu}\\dblcolon}}{\\mathop{\\char\"2212\\char\"2237}}");
        defineMacro("\\colonapprox", "\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-1.2mu}\\approx}}{\\mathop{\\char\"3a\\char\"2248}}");
        defineMacro("\\Colonapprox", "\\html@mathml{\\mathrel{\\dblcolon\\mathrel{\\mkern-1.2mu}\\approx}}{\\mathop{\\char\"2237\\char\"2248}}");
        defineMacro("\\colonsim", "\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-1.2mu}\\sim}}{\\mathop{\\char\"3a\\char\"223c}}");
        defineMacro("\\Colonsim", "\\html@mathml{\\mathrel{\\dblcolon\\mathrel{\\mkern-1.2mu}\\sim}}{\\mathop{\\char\"2237\\char\"223c}}");
        defineMacro("∷", "\\dblcolon");
        defineMacro("∹", "\\eqcolon");
        defineMacro("≔", "\\coloneqq");
        defineMacro("≕", "\\eqqcolon");
        defineMacro("⩴", "\\Coloneqq");
        defineMacro("\\ratio", "\\vcentcolon");
        defineMacro("\\coloncolon", "\\dblcolon");
        defineMacro("\\colonequals", "\\coloneqq");
        defineMacro("\\coloncolonequals", "\\Coloneqq");
        defineMacro("\\equalscolon", "\\eqqcolon");
        defineMacro("\\equalscoloncolon", "\\Eqqcolon");
        defineMacro("\\colonminus", "\\coloneq");
        defineMacro("\\coloncolonminus", "\\Coloneq");
        defineMacro("\\minuscolon", "\\eqcolon");
        defineMacro("\\minuscoloncolon", "\\Eqcolon");
        defineMacro("\\coloncolonapprox", "\\Colonapprox");
        defineMacro("\\coloncolonsim", "\\Colonsim");
        defineMacro("\\simcolon", "\\mathrel{\\sim\\mathrel{\\mkern-1.2mu}\\vcentcolon}");
        defineMacro("\\simcoloncolon", "\\mathrel{\\sim\\mathrel{\\mkern-1.2mu}\\dblcolon}");
        defineMacro("\\approxcolon", "\\mathrel{\\approx\\mathrel{\\mkern-1.2mu}\\vcentcolon}");
        defineMacro("\\approxcoloncolon", "\\mathrel{\\approx\\mathrel{\\mkern-1.2mu}\\dblcolon}");
        defineMacro("\\notni", "\\html@mathml{\\not\\ni}{\\mathrel{\\char`∌}}");
        defineMacro("\\limsup", "\\DOTSB\\operatorname*{lim\\,sup}");
        defineMacro("\\liminf", "\\DOTSB\\operatorname*{lim\\,inf}");
        defineMacro("\\injlim", "\\DOTSB\\operatorname*{inj\\,lim}");
        defineMacro("\\projlim", "\\DOTSB\\operatorname*{proj\\,lim}");
        defineMacro("\\varlimsup", "\\DOTSB\\operatorname*{\\overline{lim}}");
        defineMacro("\\varliminf", "\\DOTSB\\operatorname*{\\underline{lim}}");
        defineMacro("\\varinjlim", "\\DOTSB\\operatorname*{\\underrightarrow{lim}}");
        defineMacro("\\varprojlim", "\\DOTSB\\operatorname*{\\underleftarrow{lim}}");
        defineMacro("\\gvertneqq", "\\html@mathml{\\@gvertneqq}{≩}");
        defineMacro("\\lvertneqq", "\\html@mathml{\\@lvertneqq}{≨}");
        defineMacro("\\ngeqq", "\\html@mathml{\\@ngeqq}{≱}");
        defineMacro("\\ngeqslant", "\\html@mathml{\\@ngeqslant}{≱}");
        defineMacro("\\nleqq", "\\html@mathml{\\@nleqq}{≰}");
        defineMacro("\\nleqslant", "\\html@mathml{\\@nleqslant}{≰}");
        defineMacro("\\nshortmid", "\\html@mathml{\\@nshortmid}{∤}");
        defineMacro("\\nshortparallel", "\\html@mathml{\\@nshortparallel}{∦}");
        defineMacro("\\nsubseteqq", "\\html@mathml{\\@nsubseteqq}{⊈}");
        defineMacro("\\nsupseteqq", "\\html@mathml{\\@nsupseteqq}{⊉}");
        defineMacro("\\varsubsetneq", "\\html@mathml{\\@varsubsetneq}{⊊}");
        defineMacro("\\varsubsetneqq", "\\html@mathml{\\@varsubsetneqq}{⫋}");
        defineMacro("\\varsupsetneq", "\\html@mathml{\\@varsupsetneq}{⊋}");
        defineMacro("\\varsupsetneqq", "\\html@mathml{\\@varsupsetneqq}{⫌}");
        defineMacro("\\imath", "\\html@mathml{\\@imath}{ı}");
        defineMacro("\\jmath", "\\html@mathml{\\@jmath}{ȷ}");
        defineMacro("\\llbracket", "\\html@mathml{\\mathopen{[\\mkern-3.2mu[}}{\\mathopen{\\char`⟦}}");
        defineMacro("\\rrbracket", "\\html@mathml{\\mathclose{]\\mkern-3.2mu]}}{\\mathclose{\\char`⟧}}");
        defineMacro("⟦", "\\llbracket");
        defineMacro("⟧", "\\rrbracket");
        defineMacro("\\lBrace", "\\html@mathml{\\mathopen{\\{\\mkern-3.2mu[}}{\\mathopen{\\char`⦃}}");
        defineMacro("\\rBrace", "\\html@mathml{\\mathclose{]\\mkern-3.2mu\\}}}{\\mathclose{\\char`⦄}}");
        defineMacro("↤", "\\mapsfrom");
        defineMacro("\\mapsfrom", "\\html@mathml{\\mathrel{\\mathreflectbox{\\mapsto}}}{\\mathrel{\\char`↤}}");
        defineMacro("⦃", "\\lBrace");
        defineMacro("⦄", "\\rBrace");
        defineMacro("\\minuso", "\\mathbin{\\html@mathml{{\\mathrlap{\\mathchoice{\\kern{0.145em}}{\\kern{0.145em}}{\\kern{0.1015em}}{\\kern{0.0725em}}\\circ}{-}}}{\\char`⦵}}");
        defineMacro("⦵", "\\minuso");
        defineMacro("\\darr", "\\downarrow");
        defineMacro("\\dArr", "\\Downarrow");
        defineMacro("\\Darr", "\\Downarrow");
        defineMacro("\\lang", "\\langle");
        defineMacro("\\rang", "\\rangle");
        defineMacro("\\uarr", "\\uparrow");
        defineMacro("\\uArr", "\\Uparrow");
        defineMacro("\\Uarr", "\\Uparrow");
        defineMacro("\\N", "\\mathbb{N}");
        defineMacro("\\R", "\\mathbb{R}");
        defineMacro("\\Z", "\\mathbb{Z}");
        defineMacro("\\alef", "\\aleph");
        defineMacro("\\alefsym", "\\aleph");
        defineMacro("\\Alpha", "\\mathrm{A}");
        defineMacro("\\Beta", "\\mathrm{B}");
        defineMacro("\\bull", "\\bullet");
        defineMacro("\\Chi", "\\mathrm{X}");
        defineMacro("\\clubs", "\\clubsuit");
        defineMacro("\\cnums", "\\mathbb{C}");
        defineMacro("\\Complex", "\\mathbb{C}");
        defineMacro("\\Dagger", "\\ddagger");
        defineMacro("\\diamonds", "\\diamondsuit");
        defineMacro("\\empty", "\\emptyset");
        defineMacro("\\Epsilon", "\\mathrm{E}");
        defineMacro("\\Eta", "\\mathrm{H}");
        defineMacro("\\exist", "\\exists");
        defineMacro("\\harr", "\\leftrightarrow");
        defineMacro("\\hArr", "\\Leftrightarrow");
        defineMacro("\\Harr", "\\Leftrightarrow");
        defineMacro("\\hearts", "\\heartsuit");
        defineMacro("\\image", "\\Im");
        defineMacro("\\infin", "\\infty");
        defineMacro("\\Iota", "\\mathrm{I}");
        defineMacro("\\isin", "\\in");
        defineMacro("\\Kappa", "\\mathrm{K}");
        defineMacro("\\larr", "\\leftarrow");
        defineMacro("\\lArr", "\\Leftarrow");
        defineMacro("\\Larr", "\\Leftarrow");
        defineMacro("\\lrarr", "\\leftrightarrow");
        defineMacro("\\lrArr", "\\Leftrightarrow");
        defineMacro("\\Lrarr", "\\Leftrightarrow");
        defineMacro("\\Mu", "\\mathrm{M}");
        defineMacro("\\natnums", "\\mathbb{N}");
        defineMacro("\\Nu", "\\mathrm{N}");
        defineMacro("\\Omicron", "\\mathrm{O}");
        defineMacro("\\plusmn", "\\pm");
        defineMacro("\\rarr", "\\rightarrow");
        defineMacro("\\rArr", "\\Rightarrow");
        defineMacro("\\Rarr", "\\Rightarrow");
        defineMacro("\\real", "\\Re");
        defineMacro("\\reals", "\\mathbb{R}");
        defineMacro("\\Reals", "\\mathbb{R}");
        defineMacro("\\Rho", "\\mathrm{P}");
        defineMacro("\\sdot", "\\cdot");
        defineMacro("\\sect", "\\S");
        defineMacro("\\spades", "\\spadesuit");
        defineMacro("\\sub", "\\subset");
        defineMacro("\\sube", "\\subseteq");
        defineMacro("\\supe", "\\supseteq");
        defineMacro("\\Tau", "\\mathrm{T}");
        defineMacro("\\thetasym", "\\vartheta");
        defineMacro("\\weierp", "\\wp");
        defineMacro("\\Zeta", "\\mathrm{Z}");
        defineMacro("\\argmin", "\\DOTSB\\operatorname*{arg\\,min}");
        defineMacro("\\argmax", "\\DOTSB\\operatorname*{arg\\,max}");
        defineMacro("\\plim", "\\DOTSB\\mathop{\\operatorname{plim}}\\limits");
        defineMacro("\\bra", "\\mathinner{\\langle{#1}|}");
        defineMacro("\\ket", "\\mathinner{|{#1}\\rangle}");
        defineMacro("\\braket", "\\mathinner{\\langle{#1}\\rangle}");
        defineMacro("\\Bra", "\\left\\langle#1\\right|");
        defineMacro("\\Ket", "\\left|#1\\right\\rangle");
        braketHelper = function braketHelper(one) {
          return function (context) {
            var left = context.consumeArg().tokens;
            var middle = context.consumeArg().tokens;
            var middleDouble = context.consumeArg().tokens;
            var right = context.consumeArg().tokens;
            var oldMiddle = context.macros.get("|");
            var oldMiddleDouble = context.macros.get("\\|");
            context.macros.beginGroup();
            var midMacro = function midMacro(double) {
              return function (context) {
                if (one) {
                  context.macros.set("|", oldMiddle);
                  if (middleDouble.length) context.macros.set("\\|", oldMiddleDouble);
                }
                var doubled = double;
                if (!double && middleDouble.length) {
                  if (context.future().text === "|") {
                    context.popToken();
                    doubled = true;
                  }
                }
                return {
                  tokens: doubled ? middleDouble : middle,
                  numArgs: 0
                };
              };
            };
            context.macros.set("|", midMacro(false));
            if (middleDouble.length) context.macros.set("\\|", midMacro(true));
            var arg = context.consumeArg().tokens;
            var expanded = context.expandTokens([].concat(_toConsumableArray(right), _toConsumableArray(arg), _toConsumableArray(left)));
            context.macros.endGroup();
            return {
              tokens: expanded.reverse(),
              numArgs: 0
            };
          };
        };
        defineMacro("\\bra@ket", braketHelper(false));
        defineMacro("\\bra@set", braketHelper(true));
        defineMacro("\\Braket", "\\bra@ket{\\left\\langle}{\\,\\middle\\vert\\,}{\\,\\middle\\vert\\,}{\\right\\rangle}");
        defineMacro("\\Set", "\\bra@set{\\left\\{\\:}{\\;\\middle\\vert\\;}{\\;\\middle\\Vert\\;}{\\:\\right\\}}");
        defineMacro("\\set", "\\bra@set{\\{\\,}{\\mid}{}{\\,\\}}");
        defineMacro("\\angln", "{\\angl n}");
        defineMacro("\\blue", "\\textcolor{##6495ed}{#1}");
        defineMacro("\\orange", "\\textcolor{##ffa500}{#1}");
        defineMacro("\\pink", "\\textcolor{##ff00af}{#1}");
        defineMacro("\\red", "\\textcolor{##df0030}{#1}");
        defineMacro("\\green", "\\textcolor{##28ae7b}{#1}");
        defineMacro("\\gray", "\\textcolor{gray}{#1}");
        defineMacro("\\purple", "\\textcolor{##9d38bd}{#1}");
        defineMacro("\\blueA", "\\textcolor{##ccfaff}{#1}");
        defineMacro("\\blueB", "\\textcolor{##80f6ff}{#1}");
        defineMacro("\\blueC", "\\textcolor{##63d9ea}{#1}");
        defineMacro("\\blueD", "\\textcolor{##11accd}{#1}");
        defineMacro("\\blueE", "\\textcolor{##0c7f99}{#1}");
        defineMacro("\\tealA", "\\textcolor{##94fff5}{#1}");
        defineMacro("\\tealB", "\\textcolor{##26edd5}{#1}");
        defineMacro("\\tealC", "\\textcolor{##01d1c1}{#1}");
        defineMacro("\\tealD", "\\textcolor{##01a995}{#1}");
        defineMacro("\\tealE", "\\textcolor{##208170}{#1}");
        defineMacro("\\greenA", "\\textcolor{##b6ffb0}{#1}");
        defineMacro("\\greenB", "\\textcolor{##8af281}{#1}");
        defineMacro("\\greenC", "\\textcolor{##74cf70}{#1}");
        defineMacro("\\greenD", "\\textcolor{##1fab54}{#1}");
        defineMacro("\\greenE", "\\textcolor{##0d923f}{#1}");
        defineMacro("\\goldA", "\\textcolor{##ffd0a9}{#1}");
        defineMacro("\\goldB", "\\textcolor{##ffbb71}{#1}");
        defineMacro("\\goldC", "\\textcolor{##ff9c39}{#1}");
        defineMacro("\\goldD", "\\textcolor{##e07d10}{#1}");
        defineMacro("\\goldE", "\\textcolor{##a75a05}{#1}");
        defineMacro("\\redA", "\\textcolor{##fca9a9}{#1}");
        defineMacro("\\redB", "\\textcolor{##ff8482}{#1}");
        defineMacro("\\redC", "\\textcolor{##f9685d}{#1}");
        defineMacro("\\redD", "\\textcolor{##e84d39}{#1}");
        defineMacro("\\redE", "\\textcolor{##bc2612}{#1}");
        defineMacro("\\maroonA", "\\textcolor{##ffbde0}{#1}");
        defineMacro("\\maroonB", "\\textcolor{##ff92c6}{#1}");
        defineMacro("\\maroonC", "\\textcolor{##ed5fa6}{#1}");
        defineMacro("\\maroonD", "\\textcolor{##ca337c}{#1}");
        defineMacro("\\maroonE", "\\textcolor{##9e034e}{#1}");
        defineMacro("\\purpleA", "\\textcolor{##ddd7ff}{#1}");
        defineMacro("\\purpleB", "\\textcolor{##c6b9fc}{#1}");
        defineMacro("\\purpleC", "\\textcolor{##aa87ff}{#1}");
        defineMacro("\\purpleD", "\\textcolor{##7854ab}{#1}");
        defineMacro("\\purpleE", "\\textcolor{##543b78}{#1}");
        defineMacro("\\mintA", "\\textcolor{##f5f9e8}{#1}");
        defineMacro("\\mintB", "\\textcolor{##edf2df}{#1}");
        defineMacro("\\mintC", "\\textcolor{##e0e5cc}{#1}");
        defineMacro("\\grayA", "\\textcolor{##f6f7f7}{#1}");
        defineMacro("\\grayB", "\\textcolor{##f0f1f2}{#1}");
        defineMacro("\\grayC", "\\textcolor{##e3e5e6}{#1}");
        defineMacro("\\grayD", "\\textcolor{##d6d8da}{#1}");
        defineMacro("\\grayE", "\\textcolor{##babec2}{#1}");
        defineMacro("\\grayF", "\\textcolor{##888d93}{#1}");
        defineMacro("\\grayG", "\\textcolor{##626569}{#1}");
        defineMacro("\\grayH", "\\textcolor{##3b3e40}{#1}");
        defineMacro("\\grayI", "\\textcolor{##21242c}{#1}");
        defineMacro("\\kaBlue", "\\textcolor{##314453}{#1}");
        defineMacro("\\kaGreen", "\\textcolor{##71B307}{#1}");
        /**
        * This file contains the “gullet” where macros are expanded
        * until only non-macro tokens remain.
        */
        implicitCommands = {
          "^": true,
          "_": true,
          "\\limits": true,
          "\\nolimits": true
        };
        MacroExpander = /*#__PURE__*/function () {
          function MacroExpander(input, settings, mode) {
            _classCallCheck(this, MacroExpander);
            this.settings = void 0;
            this.expansionCount = void 0;
            this.lexer = void 0;
            this.macros = void 0;
            this.stack = void 0;
            this.mode = void 0;
            this.settings = settings;
            this.expansionCount = 0;
            this.feed(input);
            this.macros = new Namespace(macros, settings.macros);
            this.mode = mode;
            this.stack = [];
          }
          /**
          * Feed a new input string to the same MacroExpander
          * (with existing macros etc.).
          */
          return _createClass(MacroExpander, [{
            key: "feed",
            value: function feed(input) {
              this.lexer = new Lexer(input, this.settings);
            }
            /**
            * Switches between "text" and "math" modes.
            */
          }, {
            key: "switchMode",
            value: function switchMode(newMode) {
              this.mode = newMode;
            }
            /**
            * Start a new group nesting within all namespaces.
            */
          }, {
            key: "beginGroup",
            value: function beginGroup() {
              this.macros.beginGroup();
            }
            /**
            * End current group nesting within all namespaces.
            */
          }, {
            key: "endGroup",
            value: function endGroup() {
              this.macros.endGroup();
            }
            /**
            * Ends all currently nested groups (if any), restoring values before the
            * groups began.  Useful in case of an error in the middle of parsing.
            */
          }, {
            key: "endGroups",
            value: function endGroups() {
              this.macros.endGroups();
            }
            /**
            * Returns the topmost token on the stack, without expanding it.
            * Similar in behavior to TeX's `\futurelet`.
            */
          }, {
            key: "future",
            value: function future() {
              if (this.stack.length === 0) this.pushToken(this.lexer.lex());
              return this.stack[this.stack.length - 1];
            }
            /**
            * Remove and return the next unexpanded token.
            */
          }, {
            key: "popToken",
            value: function popToken() {
              this.future();
              return this.stack.pop();
            }
            /**
            * Add a given token to the token stack.  In particular, this get be used
            * to put back a token returned from one of the other methods.
            */
          }, {
            key: "pushToken",
            value: function pushToken(token) {
              this.stack.push(token);
            }
            /**
            * Append an array of tokens to the token stack.
            */
          }, {
            key: "pushTokens",
            value: function pushTokens(tokens) {
              var _this$stack;
              (_this$stack = this.stack).push.apply(_this$stack, _toConsumableArray(tokens));
            }
            /**
            * Find an macro argument without expanding tokens and append the array of
            * tokens to the token stack. Uses Token as a container for the result.
            */
          }, {
            key: "scanArgument",
            value: function scanArgument(isOptional) {
              var start;
              var end;
              var tokens;
              if (isOptional) {
                this.consumeSpaces();
                if (this.future().text !== "[") return null;
                start = this.popToken();
                var _this$consumeArg = this.consumeArg(["]"]);
                tokens = _this$consumeArg.tokens;
                end = _this$consumeArg.end;
              } else {
                var _this$consumeArg2 = this.consumeArg();
                tokens = _this$consumeArg2.tokens;
                start = _this$consumeArg2.start;
                end = _this$consumeArg2.end;
              }
              this.pushToken(new Token("EOF", end.loc));
              this.pushTokens(tokens);
              return new Token("", SourceLocation.range(start, end));
            }
            /**
            * Consume all following space tokens, without expansion.
            */
          }, {
            key: "consumeSpaces",
            value: function consumeSpaces() {
              for (;;) if (this.future().text === " ") this.stack.pop();else break;
            }
            /**
            * Consume an argument from the token stream, and return the resulting array
            * of tokens and start/end token.
            */
          }, {
            key: "consumeArg",
            value: function consumeArg(delims) {
              var tokens = [];
              var isDelimited = delims && delims.length > 0;
              if (!isDelimited) this.consumeSpaces();
              var start = this.future();
              var tok;
              var depth = 0;
              var match = 0;
              do {
                tok = this.popToken();
                tokens.push(tok);
                if (tok.text === "{") ++depth;else if (tok.text === "}") {
                  --depth;
                  if (depth === -1) throw new ParseError("Extra }", tok);
                } else if (tok.text === "EOF") throw new ParseError("Unexpected end of input in a macro argument, expected '" + (delims && isDelimited ? delims[match] : "}") + "'", tok);
                if (delims && isDelimited) {
                  if ((depth === 0 || depth === 1 && delims[match] === "{") && tok.text === delims[match]) {
                    ++match;
                    if (match === delims.length) {
                      tokens.splice(-match, match);
                      break;
                    }
                  } else match = 0;
                }
              } while (depth !== 0 || isDelimited);
              if (start.text === "{" && tokens[tokens.length - 1].text === "}") {
                tokens.pop();
                tokens.shift();
              }
              tokens.reverse();
              return {
                tokens: tokens,
                start: start,
                end: tok
              };
            }
            /**
            * Consume the specified number of (delimited) arguments from the token
            * stream and return the resulting array of arguments.
            */
          }, {
            key: "consumeArgs",
            value: function consumeArgs(numArgs, delimiters) {
              if (delimiters) {
                if (delimiters.length !== numArgs + 1) throw new ParseError("The length of delimiters doesn't match the number of args!");
                var delims = delimiters[0];
                for (var i = 0; i < delims.length; i++) {
                  var tok = this.popToken();
                  if (delims[i] !== tok.text) throw new ParseError("Use of the macro doesn't match its definition", tok);
                }
              }
              var args = [];
              for (var _i = 0; _i < numArgs; _i++) args.push(this.consumeArg(delimiters && delimiters[_i + 1]).tokens);
              return args;
            }
            /**
            * Increment `expansionCount` by the specified amount.
            * Throw an error if it exceeds `maxExpand`.
            */
          }, {
            key: "countExpansion",
            value: function countExpansion(amount) {
              this.expansionCount += amount;
              if (this.expansionCount > this.settings.maxExpand) throw new ParseError("Too many expansions: infinite loop or need to increase maxExpand setting");
            }
            /**
            * Expand the next token only once if possible.
            *
            * If the token is expanded, the resulting tokens will be pushed onto
            * the stack in reverse order, and the number of such tokens will be
            * returned.  This number might be zero or positive.
            *
            * If not, the return value is `false`, and the next token remains at the
            * top of the stack.
            *
            * In either case, the next token will be on the top of the stack,
            * or the stack will be empty (in case of empty expansion
            * and no other tokens).
            *
            * Used to implement `expandAfterFuture` and `expandNextToken`.
            *
            * If expandableOnly, only expandable tokens are expanded and
            * an undefined control sequence results in an error.
            */
          }, {
            key: "expandOnce",
            value: function expandOnce(expandableOnly) {
              var topToken = this.popToken();
              var name = topToken.text;
              var expansion = !topToken.noexpand ? this._getExpansion(name) : null;
              if (expansion == null || expandableOnly && expansion.unexpandable) {
                if (expandableOnly && expansion == null && name[0] === "\\" && !this.isDefined(name)) throw new ParseError("Undefined control sequence: " + name);
                this.pushToken(topToken);
                return false;
              }
              this.countExpansion(1);
              var tokens = expansion.tokens;
              var args = this.consumeArgs(expansion.numArgs, expansion.delimiters);
              if (expansion.numArgs) {
                tokens = tokens.slice();
                for (var i = tokens.length - 1; i >= 0; --i) {
                  var tok = tokens[i];
                  if (tok.text === "#") {
                    var _tokens;
                    if (i === 0) throw new ParseError("Incomplete placeholder at end of macro body", tok);
                    tok = tokens[--i];
                    if (tok.text === "#") tokens.splice(i + 1, 1);else if (/^[1-9]$/.test(tok.text)) _callSpread((_tokens = tokens).splice, _tokens, [i, 2].concat(_toConsumableArray(args[+tok.text - 1])));else throw new ParseError("Not a valid argument number", tok);
                  }
                }
              }
              this.pushTokens(tokens);
              return tokens.length;
            }
            /**
            * Expand the next token only once (if possible), and return the resulting
            * top token on the stack (without removing anything from the stack).
            * Similar in behavior to TeX's `\expandafter\futurelet`.
            * Equivalent to expandOnce() followed by future().
            */
          }, {
            key: "expandAfterFuture",
            value: function expandAfterFuture() {
              this.expandOnce();
              return this.future();
            }
            /**
            * Recursively expand first token, then return first non-expandable token.
            */
          }, {
            key: "expandNextToken",
            value: function expandNextToken() {
              for (;;) if (this.expandOnce() === false) {
                var token = this.stack.pop();
                if (token.treatAsRelax) token.text = "\\relax";
                return token;
              }
            }
            /**
            * Fully expand the given macro name and return the resulting list of
            * tokens, or return `undefined` if no such macro is defined.
            */
          }, {
            key: "expandMacro",
            value: function expandMacro(name) {
              return this.macros.has(name) ? this.expandTokens([new Token(name)]) : void 0;
            }
            /**
            * Fully expand the given token stream and return the resulting list of
            * tokens.  Note that the input tokens are in reverse order, but the
            * output tokens are in forward order.
            */
          }, {
            key: "expandTokens",
            value: function expandTokens(tokens) {
              var output = [];
              var oldStackLength = this.stack.length;
              this.pushTokens(tokens);
              while (this.stack.length > oldStackLength) if (this.expandOnce(true) === false) {
                var token = this.stack.pop();
                if (token.treatAsRelax) {
                  token.noexpand = false;
                  token.treatAsRelax = false;
                }
                output.push(token);
              }
              this.countExpansion(output.length);
              return output;
            }
            /**
            * Fully expand the given macro name and return the result as a string,
            * or return `undefined` if no such macro is defined.
            */
          }, {
            key: "expandMacroAsText",
            value: function expandMacroAsText(name) {
              var tokens = this.expandMacro(name);
              if (tokens) return tokens.map(function (token) {
                return token.text;
              }).join("");else return tokens;
            }
            /**
            * Returns the expanded macro as a reversed array of tokens and a macro
            * argument count.  Or returns `null` if no such macro.
            */
          }, {
            key: "_getExpansion",
            value: function _getExpansion(name) {
              var definition = this.macros.get(name);
              if (definition == null) return definition;
              if (name.length === 1) {
                var catcode = this.lexer.catcodes[name];
                if (catcode != null && catcode !== 13) return;
              }
              var expansion = typeof definition === "function" ? definition(this) : definition;
              if (typeof expansion === "string") {
                var numArgs = 0;
                if (expansion.includes("#")) {
                  var stripped = expansion.replace(/##/g, "");
                  while (stripped.includes("#" + (numArgs + 1))) ++numArgs;
                }
                var bodyLexer = new Lexer(expansion, this.settings);
                var tokens = [];
                var tok = bodyLexer.lex();
                while (tok.text !== "EOF") {
                  tokens.push(tok);
                  tok = bodyLexer.lex();
                }
                tokens.reverse();
                return {
                  tokens: tokens,
                  numArgs: numArgs
                };
              }
              return expansion;
            }
            /**
            * Determine whether a command is currently "defined" (has some
            * functionality), meaning that it's a macro (in the current group),
            * a function, a symbol, or one of the special commands listed in
            * `implicitCommands`.
            */
          }, {
            key: "isDefined",
            value: function isDefined(name) {
              return this.macros.has(name) || Object.prototype.hasOwnProperty.call(functions, name) || Object.prototype.hasOwnProperty.call(symbols.math, name) || Object.prototype.hasOwnProperty.call(symbols.text, name) || Object.prototype.hasOwnProperty.call(implicitCommands, name);
            }
            /**
            * Determine whether a command is expandable.
            */
          }, {
            key: "isExpandable",
            value: function isExpandable(name) {
              var macro = this.macros.get(name);
              if (macro != null) return typeof macro === "string" || typeof macro === "function" || !macro.unexpandable;
              return Object.prototype.hasOwnProperty.call(functions, name) && !functions[name].primitive;
            }
          }]);
        }();
        unicodeSubRegEx = /^[₊₋₌₍₎₀₁₂₃₄₅₆₇₈₉ₐₑₕᵢⱼₖₗₘₙₒₚᵣₛₜᵤᵥₓᵦᵧᵨᵩᵪ]/;
        uSubsAndSups = Object.freeze({
          "₊": "+",
          "₋": "-",
          "₌": "=",
          "₍": "(",
          "₎": ")",
          "₀": "0",
          "₁": "1",
          "₂": "2",
          "₃": "3",
          "₄": "4",
          "₅": "5",
          "₆": "6",
          "₇": "7",
          "₈": "8",
          "₉": "9",
          "ₐ": "a",
          "ₑ": "e",
          "ₕ": "h",
          "ᵢ": "i",
          "ⱼ": "j",
          "ₖ": "k",
          "ₗ": "l",
          "ₘ": "m",
          "ₙ": "n",
          "ₒ": "o",
          "ₚ": "p",
          "ᵣ": "r",
          "ₛ": "s",
          "ₜ": "t",
          "ᵤ": "u",
          "ᵥ": "v",
          "ₓ": "x",
          "ᵦ": "β",
          "ᵧ": "γ",
          "ᵨ": "ρ",
          "ᵩ": "ϕ",
          "ᵪ": "χ",
          "⁺": "+",
          "⁻": "-",
          "⁼": "=",
          "⁽": "(",
          "⁾": ")",
          "⁰": "0",
          "¹": "1",
          "²": "2",
          "³": "3",
          "⁴": "4",
          "⁵": "5",
          "⁶": "6",
          "⁷": "7",
          "⁸": "8",
          "⁹": "9",
          "ᴬ": "A",
          "ᴮ": "B",
          "ᴰ": "D",
          "ᴱ": "E",
          "ᴳ": "G",
          "ᴴ": "H",
          "ᴵ": "I",
          "ᴶ": "J",
          "ᴷ": "K",
          "ᴸ": "L",
          "ᴹ": "M",
          "ᴺ": "N",
          "ᴼ": "O",
          "ᴾ": "P",
          "ᴿ": "R",
          "ᵀ": "T",
          "ᵁ": "U",
          "ⱽ": "V",
          "ᵂ": "W",
          "ᵃ": "a",
          "ᵇ": "b",
          "ᶜ": "c",
          "ᵈ": "d",
          "ᵉ": "e",
          "ᶠ": "f",
          "ᵍ": "g",
          "ʰ": "h",
          "ⁱ": "i",
          "ʲ": "j",
          "ᵏ": "k",
          "ˡ": "l",
          "ᵐ": "m",
          "ⁿ": "n",
          "ᵒ": "o",
          "ᵖ": "p",
          "ʳ": "r",
          "ˢ": "s",
          "ᵗ": "t",
          "ᵘ": "u",
          "ᵛ": "v",
          "ʷ": "w",
          "ˣ": "x",
          "ʸ": "y",
          "ᶻ": "z",
          "ᵝ": "β",
          "ᵞ": "γ",
          "ᵟ": "δ",
          "ᵠ": "ϕ",
          "ᵡ": "χ",
          "ᶿ": "θ"
        });
        unicodeAccents = {
          "́": {
            "text": "\\'",
            "math": "\\acute"
          },
          "̀": {
            "text": "\\`",
            "math": "\\grave"
          },
          "̈": {
            "text": "\\\"",
            "math": "\\ddot"
          },
          "̃": {
            "text": "\\~",
            "math": "\\tilde"
          },
          "̄": {
            "text": "\\=",
            "math": "\\bar"
          },
          "̆": {
            "text": "\\u",
            "math": "\\breve"
          },
          "̌": {
            "text": "\\v",
            "math": "\\check"
          },
          "̂": {
            "text": "\\^",
            "math": "\\hat"
          },
          "̇": {
            "text": "\\.",
            "math": "\\dot"
          },
          "̊": {
            "text": "\\r",
            "math": "\\mathring"
          },
          "̋": {
            "text": "\\H"
          },
          "̧": {
            "text": "\\c"
          }
        };
        unicodeSymbols = {
          "á": "á",
          "à": "à",
          "ä": "ä",
          "ǟ": "ǟ",
          "ã": "ã",
          "ā": "ā",
          "ă": "ă",
          "ắ": "ắ",
          "ằ": "ằ",
          "ẵ": "ẵ",
          "ǎ": "ǎ",
          "â": "â",
          "ấ": "ấ",
          "ầ": "ầ",
          "ẫ": "ẫ",
          "ȧ": "ȧ",
          "ǡ": "ǡ",
          "å": "å",
          "ǻ": "ǻ",
          "ḃ": "ḃ",
          "ć": "ć",
          "ḉ": "ḉ",
          "č": "č",
          "ĉ": "ĉ",
          "ċ": "ċ",
          "ç": "ç",
          "ď": "ď",
          "ḋ": "ḋ",
          "ḑ": "ḑ",
          "é": "é",
          "è": "è",
          "ë": "ë",
          "ẽ": "ẽ",
          "ē": "ē",
          "ḗ": "ḗ",
          "ḕ": "ḕ",
          "ĕ": "ĕ",
          "ḝ": "ḝ",
          "ě": "ě",
          "ê": "ê",
          "ế": "ế",
          "ề": "ề",
          "ễ": "ễ",
          "ė": "ė",
          "ȩ": "ȩ",
          "ḟ": "ḟ",
          "ǵ": "ǵ",
          "ḡ": "ḡ",
          "ğ": "ğ",
          "ǧ": "ǧ",
          "ĝ": "ĝ",
          "ġ": "ġ",
          "ģ": "ģ",
          "ḧ": "ḧ",
          "ȟ": "ȟ",
          "ĥ": "ĥ",
          "ḣ": "ḣ",
          "ḩ": "ḩ",
          "í": "í",
          "ì": "ì",
          "ï": "ï",
          "ḯ": "ḯ",
          "ĩ": "ĩ",
          "ī": "ī",
          "ĭ": "ĭ",
          "ǐ": "ǐ",
          "î": "î",
          "ǰ": "ǰ",
          "ĵ": "ĵ",
          "ḱ": "ḱ",
          "ǩ": "ǩ",
          "ķ": "ķ",
          "ĺ": "ĺ",
          "ľ": "ľ",
          "ļ": "ļ",
          "ḿ": "ḿ",
          "ṁ": "ṁ",
          "ń": "ń",
          "ǹ": "ǹ",
          "ñ": "ñ",
          "ň": "ň",
          "ṅ": "ṅ",
          "ņ": "ņ",
          "ó": "ó",
          "ò": "ò",
          "ö": "ö",
          "ȫ": "ȫ",
          "õ": "õ",
          "ṍ": "ṍ",
          "ṏ": "ṏ",
          "ȭ": "ȭ",
          "ō": "ō",
          "ṓ": "ṓ",
          "ṑ": "ṑ",
          "ŏ": "ŏ",
          "ǒ": "ǒ",
          "ô": "ô",
          "ố": "ố",
          "ồ": "ồ",
          "ỗ": "ỗ",
          "ȯ": "ȯ",
          "ȱ": "ȱ",
          "ő": "ő",
          "ṕ": "ṕ",
          "ṗ": "ṗ",
          "ŕ": "ŕ",
          "ř": "ř",
          "ṙ": "ṙ",
          "ŗ": "ŗ",
          "ś": "ś",
          "ṥ": "ṥ",
          "š": "š",
          "ṧ": "ṧ",
          "ŝ": "ŝ",
          "ṡ": "ṡ",
          "ş": "ş",
          "ẗ": "ẗ",
          "ť": "ť",
          "ṫ": "ṫ",
          "ţ": "ţ",
          "ú": "ú",
          "ù": "ù",
          "ü": "ü",
          "ǘ": "ǘ",
          "ǜ": "ǜ",
          "ǖ": "ǖ",
          "ǚ": "ǚ",
          "ũ": "ũ",
          "ṹ": "ṹ",
          "ū": "ū",
          "ṻ": "ṻ",
          "ŭ": "ŭ",
          "ǔ": "ǔ",
          "û": "û",
          "ů": "ů",
          "ű": "ű",
          "ṽ": "ṽ",
          "ẃ": "ẃ",
          "ẁ": "ẁ",
          "ẅ": "ẅ",
          "ŵ": "ŵ",
          "ẇ": "ẇ",
          "ẘ": "ẘ",
          "ẍ": "ẍ",
          "ẋ": "ẋ",
          "ý": "ý",
          "ỳ": "ỳ",
          "ÿ": "ÿ",
          "ỹ": "ỹ",
          "ȳ": "ȳ",
          "ŷ": "ŷ",
          "ẏ": "ẏ",
          "ẙ": "ẙ",
          "ź": "ź",
          "ž": "ž",
          "ẑ": "ẑ",
          "ż": "ż",
          "Á": "Á",
          "À": "À",
          "Ä": "Ä",
          "Ǟ": "Ǟ",
          "Ã": "Ã",
          "Ā": "Ā",
          "Ă": "Ă",
          "Ắ": "Ắ",
          "Ằ": "Ằ",
          "Ẵ": "Ẵ",
          "Ǎ": "Ǎ",
          "Â": "Â",
          "Ấ": "Ấ",
          "Ầ": "Ầ",
          "Ẫ": "Ẫ",
          "Ȧ": "Ȧ",
          "Ǡ": "Ǡ",
          "Å": "Å",
          "Ǻ": "Ǻ",
          "Ḃ": "Ḃ",
          "Ć": "Ć",
          "Ḉ": "Ḉ",
          "Č": "Č",
          "Ĉ": "Ĉ",
          "Ċ": "Ċ",
          "Ç": "Ç",
          "Ď": "Ď",
          "Ḋ": "Ḋ",
          "Ḑ": "Ḑ",
          "É": "É",
          "È": "È",
          "Ë": "Ë",
          "Ẽ": "Ẽ",
          "Ē": "Ē",
          "Ḗ": "Ḗ",
          "Ḕ": "Ḕ",
          "Ĕ": "Ĕ",
          "Ḝ": "Ḝ",
          "Ě": "Ě",
          "Ê": "Ê",
          "Ế": "Ế",
          "Ề": "Ề",
          "Ễ": "Ễ",
          "Ė": "Ė",
          "Ȩ": "Ȩ",
          "Ḟ": "Ḟ",
          "Ǵ": "Ǵ",
          "Ḡ": "Ḡ",
          "Ğ": "Ğ",
          "Ǧ": "Ǧ",
          "Ĝ": "Ĝ",
          "Ġ": "Ġ",
          "Ģ": "Ģ",
          "Ḧ": "Ḧ",
          "Ȟ": "Ȟ",
          "Ĥ": "Ĥ",
          "Ḣ": "Ḣ",
          "Ḩ": "Ḩ",
          "Í": "Í",
          "Ì": "Ì",
          "Ï": "Ï",
          "Ḯ": "Ḯ",
          "Ĩ": "Ĩ",
          "Ī": "Ī",
          "Ĭ": "Ĭ",
          "Ǐ": "Ǐ",
          "Î": "Î",
          "İ": "İ",
          "Ĵ": "Ĵ",
          "Ḱ": "Ḱ",
          "Ǩ": "Ǩ",
          "Ķ": "Ķ",
          "Ĺ": "Ĺ",
          "Ľ": "Ľ",
          "Ļ": "Ļ",
          "Ḿ": "Ḿ",
          "Ṁ": "Ṁ",
          "Ń": "Ń",
          "Ǹ": "Ǹ",
          "Ñ": "Ñ",
          "Ň": "Ň",
          "Ṅ": "Ṅ",
          "Ņ": "Ņ",
          "Ó": "Ó",
          "Ò": "Ò",
          "Ö": "Ö",
          "Ȫ": "Ȫ",
          "Õ": "Õ",
          "Ṍ": "Ṍ",
          "Ṏ": "Ṏ",
          "Ȭ": "Ȭ",
          "Ō": "Ō",
          "Ṓ": "Ṓ",
          "Ṑ": "Ṑ",
          "Ŏ": "Ŏ",
          "Ǒ": "Ǒ",
          "Ô": "Ô",
          "Ố": "Ố",
          "Ồ": "Ồ",
          "Ỗ": "Ỗ",
          "Ȯ": "Ȯ",
          "Ȱ": "Ȱ",
          "Ő": "Ő",
          "Ṕ": "Ṕ",
          "Ṗ": "Ṗ",
          "Ŕ": "Ŕ",
          "Ř": "Ř",
          "Ṙ": "Ṙ",
          "Ŗ": "Ŗ",
          "Ś": "Ś",
          "Ṥ": "Ṥ",
          "Š": "Š",
          "Ṧ": "Ṧ",
          "Ŝ": "Ŝ",
          "Ṡ": "Ṡ",
          "Ş": "Ş",
          "Ť": "Ť",
          "Ṫ": "Ṫ",
          "Ţ": "Ţ",
          "Ú": "Ú",
          "Ù": "Ù",
          "Ü": "Ü",
          "Ǘ": "Ǘ",
          "Ǜ": "Ǜ",
          "Ǖ": "Ǖ",
          "Ǚ": "Ǚ",
          "Ũ": "Ũ",
          "Ṹ": "Ṹ",
          "Ū": "Ū",
          "Ṻ": "Ṻ",
          "Ŭ": "Ŭ",
          "Ǔ": "Ǔ",
          "Û": "Û",
          "Ů": "Ů",
          "Ű": "Ű",
          "Ṽ": "Ṽ",
          "Ẃ": "Ẃ",
          "Ẁ": "Ẁ",
          "Ẅ": "Ẅ",
          "Ŵ": "Ŵ",
          "Ẇ": "Ẇ",
          "Ẍ": "Ẍ",
          "Ẋ": "Ẋ",
          "Ý": "Ý",
          "Ỳ": "Ỳ",
          "Ÿ": "Ÿ",
          "Ỹ": "Ỹ",
          "Ȳ": "Ȳ",
          "Ŷ": "Ŷ",
          "Ẏ": "Ẏ",
          "Ź": "Ź",
          "Ž": "Ž",
          "Ẑ": "Ẑ",
          "Ż": "Ż",
          "ά": "ά",
          "ὰ": "ὰ",
          "ᾱ": "ᾱ",
          "ᾰ": "ᾰ",
          "έ": "έ",
          "ὲ": "ὲ",
          "ή": "ή",
          "ὴ": "ὴ",
          "ί": "ί",
          "ὶ": "ὶ",
          "ϊ": "ϊ",
          "ΐ": "ΐ",
          "ῒ": "ῒ",
          "ῑ": "ῑ",
          "ῐ": "ῐ",
          "ό": "ό",
          "ὸ": "ὸ",
          "ύ": "ύ",
          "ὺ": "ὺ",
          "ϋ": "ϋ",
          "ΰ": "ΰ",
          "ῢ": "ῢ",
          "ῡ": "ῡ",
          "ῠ": "ῠ",
          "ώ": "ώ",
          "ὼ": "ὼ",
          "Ύ": "Ύ",
          "Ὺ": "Ὺ",
          "Ϋ": "Ϋ",
          "Ῡ": "Ῡ",
          "Ῠ": "Ῠ",
          "Ώ": "Ώ",
          "Ὼ": "Ὼ"
        };
        /**
        * This file contains the parser used to parse out a TeX expression from the
        * input. Since TeX isn't context-free, standard parsers don't work particularly
        * well.
        *
        * The strategy of this parser is as such:
        *
        * The main functions (the `.parse...` ones) take a position in the current
        * parse string to parse tokens from. The lexer (found in Lexer.js, stored at
        * this.gullet.lexer) also supports pulling out tokens at arbitrary places. When
        * individual tokens are needed at a position, the lexer is called to pull out a
        * token, which is then used.
        *
        * The parser has a property called "mode" indicating the mode that
        * the parser is currently in. Currently it has to be one of "math" or
        * "text", which denotes whether the current environment is a math-y
        * one or a text-y one (e.g. inside \text). Currently, this serves to
        * limit the functions which can be used in text mode.
        *
        * The main functions then return an object which contains the useful data that
        * was parsed at its given point, and a new position at the end of the parsed
        * data. The main functions can call each other and continue the parsing by
        * using the returned position as a new starting point.
        *
        * There are also extra `.handle...` functions, which pull out some reused
        * functionality into self-contained functions.
        *
        * The functions return ParseNodes.
        */
        Parser = /*#__PURE__*/function () {
          function Parser(input, settings) {
            _classCallCheck(this, Parser);
            this.mode = void 0;
            this.gullet = void 0;
            this.settings = void 0;
            this.leftrightDepth = void 0;
            this.nextToken = void 0;
            this.mode = "math";
            this.gullet = new MacroExpander(input, settings, this.mode);
            this.settings = settings;
            this.leftrightDepth = 0;
            this.nextToken = null;
          }
          /**
          * Checks a result to make sure it has the right type, and throws an
          * appropriate error otherwise.
          */
          return _createClass(Parser, [{
            key: "expect",
            value: function expect(text, consume) {
              if (consume === void 0) consume = true;
              if (this.fetch().text !== text) throw new ParseError("Expected '" + text + "', got '" + this.fetch().text + "'", this.fetch());
              if (consume) this.consume();
            }
            /**
            * Discards the current lookahead token, considering it consumed.
            */
          }, {
            key: "consume",
            value: function consume() {
              this.nextToken = null;
            }
            /**
            * Return the current lookahead token, or if there isn't one (at the
            * beginning, or if the previous lookahead token was consume()d),
            * fetch the next token as the new lookahead token and return it.
            */
          }, {
            key: "fetch",
            value: function fetch() {
              if (this.nextToken == null) this.nextToken = this.gullet.expandNextToken();
              return this.nextToken;
            }
            /**
            * Switches between "text" and "math" modes.
            */
          }, {
            key: "switchMode",
            value: function switchMode(newMode) {
              this.mode = newMode;
              this.gullet.switchMode(newMode);
            }
            /**
            * Main parsing function, which parses an entire input.
            */
          }, {
            key: "parse",
            value: function parse() {
              if (!this.settings.globalGroup) this.gullet.beginGroup();
              if (this.settings.colorIsTextColor) this.gullet.macros.set("\\color", "\\textcolor");
              try {
                var parse = this.parseExpression(false);
                this.expect("EOF");
                if (!this.settings.globalGroup) this.gullet.endGroup();
                return parse;
              } finally {
                this.gullet.endGroups();
              }
            }
            /**
            * Fully parse a separate sequence of tokens as a separate job.
            * Tokens should be specified in reverse order, as in a MacroDefinition.
            */
          }, {
            key: "subparse",
            value: function subparse(tokens) {
              var oldToken = this.nextToken;
              this.consume();
              this.gullet.pushToken(new Token("}"));
              this.gullet.pushTokens(tokens);
              var parse = this.parseExpression(false);
              this.expect("}");
              this.nextToken = oldToken;
              return parse;
            }
            /**
            * Parses an "expression", which is a list of atoms.
            *
            * `breakOnInfix`: Should the parsing stop when we hit infix nodes? This
            *                 happens when functions have higher precedence than infix
            *                 nodes in implicit parses.
            *
            * `breakOnTokenText`: The text of the token that the expression should end
            *                     with, or `null` if something else should end the
            *                     expression.
            */
          }, {
            key: "parseExpression",
            value: function parseExpression(breakOnInfix, breakOnTokenText) {
              var body = [];
              while (true) {
                if (this.mode === "math") this.consumeSpaces();
                var lex = this.fetch();
                if (Parser.endOfExpression.has(lex.text)) break;
                if (breakOnTokenText && lex.text === breakOnTokenText) break;
                if (breakOnInfix && functions[lex.text] && functions[lex.text].infix) break;
                var atom = this.parseAtom(breakOnTokenText);
                if (!atom) break;else if (atom.type === "internal") continue;
                body.push(atom);
              }
              if (this.mode === "text") this.formLigatures(body);
              return this.handleInfixNodes(body);
            }
            /**
            * Rewrites infix operators such as \over with corresponding commands such
            * as \frac.
            *
            * There can only be one infix operator per group.  If there's more than one
            * then the expression is ambiguous.  This can be resolved by adding {}.
            */
          }, {
            key: "handleInfixNodes",
            value: function handleInfixNodes(body) {
              var overIndex = -1;
              var funcName;
              for (var i = 0; i < body.length; i++) {
                var node = body[i];
                if (node.type === "infix") {
                  if (overIndex !== -1) throw new ParseError("only one infix operator per group", node.token);
                  overIndex = i;
                  funcName = node.replaceWith;
                }
              }
              if (overIndex !== -1 && funcName) {
                var numerNode;
                var denomNode;
                var numerBody = body.slice(0, overIndex);
                var denomBody = body.slice(overIndex + 1);
                if (numerBody.length === 1 && numerBody[0].type === "ordgroup") numerNode = numerBody[0];else numerNode = {
                  type: "ordgroup",
                  mode: this.mode,
                  body: numerBody
                };
                if (denomBody.length === 1 && denomBody[0].type === "ordgroup") denomNode = denomBody[0];else denomNode = {
                  type: "ordgroup",
                  mode: this.mode,
                  body: denomBody
                };
                var _node;
                if (funcName === "\\\\abovefrac") _node = this.callFunction(funcName, [numerNode, body[overIndex], denomNode], []);else _node = this.callFunction(funcName, [numerNode, denomNode], []);
                return [_node];
              } else return body;
            }
            /**
            * Handle a subscript or superscript with nice errors.
            */
          }, {
            key: "handleSupSubscript",
            value: function handleSupSubscript(name) {
              var symbolToken = this.fetch();
              var symbol = symbolToken.text;
              this.consume();
              this.consumeSpaces();
              var group;
              do {
                var _group;
                group = this.parseGroup(name);
              } while (((_group = group) == null ? void 0 : _group.type) === "internal");
              if (!group) throw new ParseError("Expected group after '" + symbol + "'", symbolToken);
              return group;
            }
            /**
            * Converts the textual input of an unsupported command into a text node
            * contained within a color node whose color is determined by errorColor
            */
          }, {
            key: "formatUnsupportedCmd",
            value: function formatUnsupportedCmd(text) {
              var textordArray = [];
              for (var i = 0; i < text.length; i++) textordArray.push({
                type: "textord",
                mode: "text",
                text: text[i]
              });
              var textNode = {
                type: "text",
                mode: this.mode,
                body: textordArray
              };
              return {
                type: "color",
                mode: this.mode,
                color: this.settings.errorColor,
                body: [textNode]
              };
            }
            /**
            * Parses a group with optional super/subscripts.
            */
          }, {
            key: "parseAtom",
            value: function parseAtom(breakOnTokenText) {
              var base = this.parseGroup("atom", breakOnTokenText);
              if ((base == null ? void 0 : base.type) === "internal") return base;
              if (this.mode === "text") return base;
              var superscript;
              var subscript;
              while (true) {
                this.consumeSpaces();
                var lex = this.fetch();
                if (lex.text === "\\limits" || lex.text === "\\nolimits") {
                  if (base && base.type === "op") {
                    base.limits = lex.text === "\\limits";
                    base.alwaysHandleSupSub = true;
                  } else if (base && base.type === "operatorname") {
                    if (base.alwaysHandleSupSub) base.limits = lex.text === "\\limits";
                  } else throw new ParseError("Limit controls must follow a math operator", lex);
                  this.consume();
                } else if (lex.text === "^") {
                  if (superscript) throw new ParseError("Double superscript", lex);
                  superscript = this.handleSupSubscript("superscript");
                } else if (lex.text === "_") {
                  if (subscript) throw new ParseError("Double subscript", lex);
                  subscript = this.handleSupSubscript("subscript");
                } else if (lex.text === "'") {
                  if (superscript) throw new ParseError("Double superscript", lex);
                  var prime = {
                    type: "textord",
                    mode: this.mode,
                    text: "\\prime"
                  };
                  var primes = [prime];
                  this.consume();
                  while (this.fetch().text === "'") {
                    primes.push(prime);
                    this.consume();
                  }
                  if (this.fetch().text === "^") primes.push(this.handleSupSubscript("superscript"));
                  superscript = {
                    type: "ordgroup",
                    mode: this.mode,
                    body: primes
                  };
                } else if (uSubsAndSups[lex.text]) {
                  var isSub = unicodeSubRegEx.test(lex.text);
                  var subsupTokens = [];
                  subsupTokens.push(new Token(uSubsAndSups[lex.text]));
                  this.consume();
                  while (true) {
                    var token = this.fetch().text;
                    if (!uSubsAndSups[token]) break;
                    if (unicodeSubRegEx.test(token) !== isSub) break;
                    subsupTokens.unshift(new Token(uSubsAndSups[token]));
                    this.consume();
                  }
                  var body = this.subparse(subsupTokens);
                  if (isSub) subscript = {
                    type: "ordgroup",
                    mode: "math",
                    body: body
                  };else superscript = {
                    type: "ordgroup",
                    mode: "math",
                    body: body
                  };
                } else break;
              }
              if (superscript && subscript) return {
                type: "supsub",
                mode: this.mode,
                base: base,
                sup: superscript,
                sub: subscript
              };else if (superscript) return {
                type: "supsub",
                mode: this.mode,
                base: base,
                sup: superscript
              };else if (subscript) return {
                type: "supsub",
                mode: this.mode,
                base: base,
                sub: subscript
              };else return base;
            }
            /**
            * Parses an entire function, including its base and all of its arguments.
            */
          }, {
            key: "parseFunction",
            value: function parseFunction(breakOnTokenText, name) {
              var token = this.fetch();
              var func = token.text;
              var funcData = functions[func];
              if (!funcData) return null;
              this.consume();
              if (name && name !== "atom" && !funcData.allowedInArgument) throw new ParseError("Got function '" + func + "' with no arguments" + (name ? " as " + name : ""), token);else if (this.mode === "text" && !funcData.allowedInText) throw new ParseError("Can't use function '" + func + "' in text mode", token);else if (this.mode === "math" && funcData.allowedInMath === false) throw new ParseError("Can't use function '" + func + "' in math mode", token);
              var _this$parseArguments = this.parseArguments(func, funcData),
                args = _this$parseArguments.args,
                optArgs = _this$parseArguments.optArgs;
              return this.callFunction(func, args, optArgs, token, breakOnTokenText);
            }
            /**
            * Call a function handler with a suitable context and arguments.
            */
          }, {
            key: "callFunction",
            value: function callFunction(name, args, optArgs, token, breakOnTokenText) {
              var context = {
                funcName: name,
                parser: this,
                token: token,
                breakOnTokenText: breakOnTokenText
              };
              var func = functions[name];
              if (func && func.handler) return func.handler(context, args, optArgs);else throw new ParseError("No function handler for " + name);
            }
            /**
            * Parses the arguments of a function or environment
            */
          }, {
            key: "parseArguments",
            value: function parseArguments(func, funcData) {
              var _funcData$numOptional;
              var numOptionalArgs = (_funcData$numOptional = funcData.numOptionalArgs) != null ? _funcData$numOptional : 0;
              var totalArgs = funcData.numArgs + numOptionalArgs;
              if (totalArgs === 0) return {
                args: [],
                optArgs: []
              };
              var args = [];
              var optArgs = [];
              for (var i = 0; i < totalArgs; i++) {
                var _funcData$argTypes;
                var argType = (_funcData$argTypes = funcData.argTypes) == null ? void 0 : _funcData$argTypes[i];
                var isOptional = i < numOptionalArgs;
                if ("primitive" in funcData && funcData.primitive && argType == null || funcData.type === "sqrt" && i === 1 && optArgs[0] == null) argType = "primitive";
                var arg = this.parseGroupOfType("argument to '" + func + "'", argType, isOptional);
                if (isOptional) optArgs.push(arg);else if (arg != null) args.push(arg);else throw new ParseError("Null argument, please report this as a bug");
              }
              return {
                args: args,
                optArgs: optArgs
              };
            }
            /**
            * Parses a group when the mode is changing.
            */
          }, {
            key: "parseGroupOfType",
            value: function parseGroupOfType(name, type, optional) {
              switch (type) {
                case "color":
                  return this.parseColorGroup(optional);
                case "size":
                  return this.parseSizeGroup(optional);
                case "url":
                  return this.parseUrlGroup(optional);
                case "math":
                case "text":
                  return this.parseArgumentGroup(optional, type);
                case "hbox":
                  var group = this.parseArgumentGroup(optional, "text");
                  return group != null ? {
                    type: "styling",
                    mode: group.mode,
                    body: [group],
                    style: "text",
                    resetFont: true
                  } : null;
                case "raw":
                  this.gullet.consumeSpaces();
                  var percentCatcode = this.gullet.lexer.catcodes["%"];
                  this.gullet.lexer.setCatcode("%", 12);
                  var token = this.parseStringGroup(optional);
                  this.gullet.lexer.setCatcode("%", percentCatcode);
                  return token != null ? {
                    type: "raw",
                    mode: "text",
                    string: token.text
                  } : null;
                case "primitive":
                  if (optional) throw new ParseError("A primitive argument cannot be optional");
                  var _group2 = this.parseGroup(name);
                  if (_group2 == null) throw new ParseError("Expected group as " + name, this.fetch());
                  return _group2;
                case "original":
                case void 0:
                  return this.parseArgumentGroup(optional);
                default:
                  throw new ParseError("Unknown group type as " + name, this.fetch());
              }
            }
            /**
            * Discard any space tokens, fetching the next non-space token.
            */
          }, {
            key: "consumeSpaces",
            value: function consumeSpaces() {
              while (this.fetch().text === " ") this.consume();
            }
            /**
            * Parses a group, essentially returning the string formed by the
            * brace-enclosed tokens plus some position information.
            */
          }, {
            key: "parseStringGroup",
            value: function parseStringGroup(optional) {
              var argToken = this.gullet.scanArgument(optional);
              if (argToken == null) return null;
              var str = "";
              var nextToken;
              while ((nextToken = this.fetch()).text !== "EOF") {
                str += nextToken.text;
                this.consume();
              }
              this.consume();
              argToken.text = str;
              return argToken;
            }
            /**
            * Parses a regex-delimited group: the largest sequence of tokens
            * whose concatenated strings match `regex`. Returns the string
            * formed by the tokens plus some position information.
            */
          }, {
            key: "parseRegexGroup",
            value: function parseRegexGroup(regex, modeName) {
              var firstToken = this.fetch();
              var lastToken = firstToken;
              var str = "";
              var nextToken;
              while ((nextToken = this.fetch()).text !== "EOF" && regex.test(str + nextToken.text)) {
                lastToken = nextToken;
                str += lastToken.text;
                this.consume();
              }
              if (str === "") throw new ParseError("Invalid " + modeName + ": '" + firstToken.text + "'", firstToken);
              return firstToken.range(lastToken, str);
            }
            /**
            * Parses a color description.
            */
          }, {
            key: "parseColorGroup",
            value: function parseColorGroup(optional) {
              var res = this.parseStringGroup(optional);
              if (res == null) return null;
              var match = /^(#[a-f0-9]{3,4}|#[a-f0-9]{6}|#[a-f0-9]{8}|[a-f0-9]{6}|[a-z]+)$/i.exec(res.text);
              if (!match) throw new ParseError("Invalid color: '" + res.text + "'", res);
              var color = match[0];
              if (/^[0-9a-f]{6}$/i.test(color)) color = "#" + color;
              return {
                type: "color-token",
                mode: this.mode,
                color: color
              };
            }
            /**
            * Parses a size specification, consisting of magnitude and unit.
            */
          }, {
            key: "parseSizeGroup",
            value: function parseSizeGroup(optional) {
              var res;
              var isBlank = false;
              this.gullet.consumeSpaces();
              if (!optional && this.gullet.future().text !== "{") res = this.parseRegexGroup(/^[-+]? *(?:$|\d+|\d+\.\d*|\.\d*) *[a-z]{0,2} *$/, "size");else res = this.parseStringGroup(optional);
              if (!res) return null;
              if (!optional && res.text.length === 0) {
                res.text = "0pt";
                isBlank = true;
              }
              var match = /([-+]?) *(\d+(?:\.\d*)?|\.\d+) *([a-z]{2})/.exec(res.text);
              if (!match) throw new ParseError("Invalid size: '" + res.text + "'", res);
              var data = {
                number: +(match[1] + match[2]),
                unit: match[3]
              };
              if (!validUnit(data)) throw new ParseError("Invalid unit: '" + data.unit + "'", res);
              return {
                type: "size",
                mode: this.mode,
                value: data,
                isBlank: isBlank
              };
            }
            /**
            * Parses an URL, checking escaped letters and allowed protocols,
            * and setting the catcode of % as an active character (as in \hyperref).
            */
          }, {
            key: "parseUrlGroup",
            value: function parseUrlGroup(optional) {
              var percentCatcode = this.gullet.lexer.catcodes["%"];
              var tildeCatcode = this.gullet.lexer.catcodes["~"];
              this.gullet.lexer.setCatcode("%", 13);
              this.gullet.lexer.setCatcode("~", 12);
              var res = this.parseStringGroup(optional);
              this.gullet.lexer.setCatcode("%", percentCatcode);
              this.gullet.lexer.setCatcode("~", tildeCatcode);
              if (res == null) return null;
              var url = res.text.replace(/\\([#$%&~_^{}])/g, "$1");
              return {
                type: "url",
                mode: this.mode,
                url: url
              };
            }
            /**
            * Parses an argument with the mode specified.
            */
          }, {
            key: "parseArgumentGroup",
            value: function parseArgumentGroup(optional, mode) {
              var argToken = this.gullet.scanArgument(optional);
              if (argToken == null) return null;
              var outerMode = this.mode;
              if (mode) this.switchMode(mode);
              this.gullet.beginGroup();
              var expression = this.parseExpression(false, "EOF");
              this.expect("EOF");
              this.gullet.endGroup();
              var result = {
                type: "ordgroup",
                mode: this.mode,
                loc: argToken.loc,
                body: expression
              };
              if (mode) this.switchMode(outerMode);
              return result;
            }
            /**
            * Parses an ordinary group, which is either a single nucleus (like "x")
            * or an expression in braces (like "{x+y}") or an implicit group, a group
            * that starts at the current position, and ends right before a higher explicit
            * group ends, or at EOF.
            */
          }, {
            key: "parseGroup",
            value: function parseGroup(name, breakOnTokenText) {
              var firstToken = this.fetch();
              var text = firstToken.text;
              var result;
              if (text === "{" || text === "\\begingroup") {
                this.consume();
                var groupEnd = text === "{" ? "}" : "\\endgroup";
                this.gullet.beginGroup();
                var expression = this.parseExpression(false, groupEnd);
                var lastToken = this.fetch();
                this.expect(groupEnd);
                this.gullet.endGroup();
                result = {
                  type: "ordgroup",
                  mode: this.mode,
                  loc: SourceLocation.range(firstToken, lastToken),
                  body: expression,
                  semisimple: text === "\\begingroup" || void 0
                };
              } else {
                result = this.parseFunction(breakOnTokenText, name) || this.parseSymbol();
                if (result == null && text[0] === "\\" && !Object.prototype.hasOwnProperty.call(implicitCommands, text)) {
                  if (this.settings.throwOnError) throw new ParseError("Undefined control sequence: " + text, firstToken);
                  result = this.formatUnsupportedCmd(text);
                  this.consume();
                }
              }
              return result;
            }
            /**
            * Form ligature-like combinations of characters for text mode.
            * This includes inputs like "--", "---", "``" and "''".
            * The result will simply replace multiple textord nodes with a single
            * character in each value by a single textord node having multiple
            * characters in its value.  The representation is still ASCII source.
            * The group will be modified in place.
            */
          }, {
            key: "formLigatures",
            value: function formLigatures(group) {
              var n = group.length - 1;
              for (var i = 0; i < n; ++i) {
                var a = group[i];
                if (a.type !== "textord") continue;
                var v = a.text;
                var next = group[i + 1];
                if (!next || next.type !== "textord") continue;
                if (v === "-" && next.text === "-") {
                  var afterNext = group[i + 2];
                  if (i + 1 < n && afterNext && afterNext.type === "textord" && afterNext.text === "-") {
                    group.splice(i, 3, {
                      type: "textord",
                      mode: "text",
                      loc: SourceLocation.range(a, afterNext),
                      text: "---"
                    });
                    n -= 2;
                  } else {
                    group.splice(i, 2, {
                      type: "textord",
                      mode: "text",
                      loc: SourceLocation.range(a, next),
                      text: "--"
                    });
                    n -= 1;
                  }
                }
                if ((v === "'" || v === "`") && next.text === v) {
                  group.splice(i, 2, {
                    type: "textord",
                    mode: "text",
                    loc: SourceLocation.range(a, next),
                    text: v + v
                  });
                  n -= 1;
                }
              }
            }
            /**
            * Parse a single symbol out of the string. Here, we handle single character
            * symbols and special functions like \verb.
            */
          }, {
            key: "parseSymbol",
            value: function parseSymbol() {
              var nucleus = this.fetch();
              var text = nucleus.text;
              if (/^\\verb[^a-zA-Z]/.test(text)) {
                this.consume();
                var arg = text.slice(5);
                var star = arg.charAt(0) === "*";
                if (star) arg = arg.slice(1);
                if (arg.length < 2 || arg.charAt(0) !== arg.slice(-1)) throw new ParseError("\\verb assertion failed --\n                    please report what input caused this bug");
                arg = arg.slice(1, -1);
                return {
                  type: "verb",
                  mode: "text",
                  body: arg,
                  star: star
                };
              }
              if (Object.prototype.hasOwnProperty.call(unicodeSymbols, text[0]) && !symbols[this.mode][text[0]]) {
                if (this.settings.strict && this.mode === "math") handleStrict({
                  strict: this.settings.strict,
                  errorCode: "unicodeTextInMathMode",
                  errorMsg: "Accented Unicode text character \"" + text[0] + "\" used in math mode",
                  report: true,
                  token: nucleus
                });
                text = unicodeSymbols[text[0]] + text.slice(1);
              }
              var match = combiningDiacriticalMarksEndRegex.exec(text);
              if (match) {
                text = text.substring(0, match.index);
                if (text === "i") text = "ı";else if (text === "j") text = "ȷ";
              }
              var symbol;
              if (symbols[this.mode][text]) {
                if (this.settings.strict && this.mode === "math" && extraLatin.includes(text)) handleStrict({
                  strict: this.settings.strict,
                  errorCode: "unicodeTextInMathMode",
                  errorMsg: "Latin-1/Unicode text character \"" + text[0] + "\" used in math mode",
                  report: true,
                  token: nucleus
                });
                var group = symbols[this.mode][text].group;
                var loc = SourceLocation.range(nucleus);
                var s;
                if (isAtom(group)) s = {
                  type: "atom",
                  mode: this.mode,
                  family: group,
                  loc: loc,
                  text: text
                };else s = {
                  type: group,
                  mode: this.mode,
                  loc: loc,
                  text: text
                };
                symbol = s;
              } else if (text.charCodeAt(0) >= 128) {
                if (this.settings.strict) {
                  if (!supportedCodepoint(text.charCodeAt(0))) handleStrict({
                    strict: this.settings.strict,
                    errorCode: "unknownSymbol",
                    errorMsg: "Unrecognized Unicode character \"" + text[0] + "\"" + (" (" + text.charCodeAt(0) + ")"),
                    report: true,
                    token: nucleus
                  });else if (this.mode === "math") handleStrict({
                    strict: this.settings.strict,
                    errorCode: "unicodeTextInMathMode",
                    errorMsg: "Unicode text character \"" + text[0] + "\" used in math mode",
                    report: true,
                    token: nucleus
                  });
                }
                symbol = {
                  type: "textord",
                  mode: "text",
                  loc: SourceLocation.range(nucleus),
                  text: text
                };
              } else return null;
              this.consume();
              if (match) for (var i = 0; i < match[0].length; i++) {
                var accent = match[0][i];
                if (!unicodeAccents[accent]) throw new ParseError("Unknown accent ' " + accent + "'", nucleus);
                var command = unicodeAccents[accent][this.mode] || unicodeAccents[accent].text;
                if (!command) throw new ParseError("Accent " + accent + " unsupported in " + this.mode + " mode", nucleus);
                symbol = {
                  type: "accent",
                  mode: this.mode,
                  loc: SourceLocation.range(nucleus),
                  label: command,
                  isStretchy: false,
                  isShifty: true,
                  base: symbol
                };
              }
              return symbol;
            }
          }]);
        }();
        Parser.endOfExpression = /* @__PURE__ */new Set(["}", "\\endgroup", "\\end", "\\right", "&"]);
        /**
        * Parses an expression using a Parser, then returns the parsed result.
        */
        parseTree = function parseTree(toParse, settings) {
          if (!(typeof toParse === "string" || toParse instanceof String)) throw new TypeError("KaTeX can only parse string typed expression");
          var parser = new Parser(toParse, settings);
          delete parser.gullet.macros.current["\\df@tag"];
          var tree = parser.parse();
          delete parser.gullet.macros.current["\\current@color"];
          delete parser.gullet.macros.current["\\color"];
          if (parser.gullet.macros.get("\\df@tag")) {
            if (!settings.displayMode) throw new ParseError("\\tag works only in display equations");
            tree = [{
              type: "tag",
              mode: "text",
              body: tree,
              tag: parser.subparse([new Token("\\df@tag")])
            }];
          }
          return tree;
        };
        /**
        * Parse and build an expression, and place that expression in the DOM node
        * given.
        */
        render = function render(expression, baseNode, options) {
          baseNode.textContent = "";
          var node = renderToDomTree(expression, options).toNode();
          baseNode.appendChild(node);
        };
        if (typeof document !== "undefined") {
          if (document.compatMode !== "CSS1Compat") {
            typeof console !== "undefined" && console.warn("Warning: KaTeX doesn't work in quirks mode. Make sure your website has a suitable doctype.");
            render = function render() {
              throw new ParseError("KaTeX doesn't work in quirks mode.");
            };
          }
        }
        /**
        * Parse and build an expression, and return the markup for that.
        */
        renderToString = function renderToString(expression, options) {
          return renderToDomTree(expression, options).toMarkup();
        };
        /**
        * Parse an expression and return the parse tree.
        */
        generateParseTree = function generateParseTree(expression, options) {
          return parseTree(expression, new Settings(options));
        };
        /**
        * If the given error is a KaTeX ParseError and options.throwOnError is false,
        * renders the invalid LaTeX as a span with hover title giving the KaTeX
        * error message.  Otherwise, simply throws the error.
        */
        renderError = function renderError(error, expression, options) {
          if (options.throwOnError || !(error instanceof ParseError)) throw error;
          var node = makeSpan(["katex-error"], [new SymbolNode(expression)]);
          node.setAttribute("title", error.toString());
          node.setAttribute("style", "color:" + options.errorColor);
          return node;
        };
        /**
        * Generates and returns the katex build tree. This is used for advanced
        * use cases (like rendering to custom output).
        */
        renderToDomTree = function renderToDomTree(expression, options) {
          var settings = new Settings(options);
          try {
            return buildTree(parseTree(expression, settings), expression, settings);
          } catch (error) {
            return renderError(error, expression, settings);
          }
        };
        /**
        * Generates and returns the katex build tree, with just HTML (no MathML).
        * This is used for advanced use cases (like rendering to custom output).
        */
        renderToHTMLTree = function renderToHTMLTree(expression, options) {
          var settings = new Settings(options);
          try {
            return buildHTMLTree(parseTree(expression, settings), settings);
          } catch (error) {
            return renderError(error, expression, settings);
          }
        };
        version = "0.19.1";
        __domTree = {
          Span: Span,
          Anchor: Anchor,
          SymbolNode: SymbolNode,
          SvgNode: SvgNode,
          PathNode: PathNode,
          LineNode: LineNode
        };
        katex = {
          /**
          * Current KaTeX version
          */
          version: version,
          /**
          * Renders the given LaTeX into an HTML+MathML combination, and adds
          * it as a child to the specified DOM node.
          */
          render: render,
          /**
          * Renders the given LaTeX into an HTML+MathML combination string,
          * for sending to the client.
          */
          renderToString: renderToString,
          /**
          * KaTeX error, usually during parsing.
          */
          ParseError: ParseError,
          /**
          * The schema of Settings
          */
          SETTINGS_SCHEMA: SETTINGS_SCHEMA,
          /**
          * Parses the given LaTeX into KaTeX's internal parse tree structure,
          * without rendering to HTML or MathML.
          *
          * NOTE: This method is not currently recommended for public use.
          * The internal tree representation is unstable and is very likely
          * to change. Use at your own risk.
          */
          __parse: generateParseTree,
          /**
          * Renders the given LaTeX into an HTML+MathML internal DOM tree
          * representation, without flattening that representation to a string.
          *
          * NOTE: This method is not currently recommended for public use.
          * The internal tree representation is unstable and is very likely
          * to change. Use at your own risk.
          */
          __renderToDomTree: renderToDomTree,
          /**
          * Renders the given LaTeX into an HTML internal DOM tree representation,
          * without MathML and without flattening that representation to a string.
          *
          * NOTE: This method is not currently recommended for public use.
          * The internal tree representation is unstable and is very likely
          * to change. Use at your own risk.
          */
          __renderToHTMLTree: renderToHTMLTree,
          /**
          * extends internal font metrics object with a new object
          * each key in the new object represents a font name
          */
          __setFontMetrics: setFontMetrics,
          /**
          * adds a new symbol to builtin symbols table
          */
          __defineSymbol: defineSymbol,
          /**
          * adds a new function to builtin function list,
          * which directly produce parse tree elements
          * and have their own html/mathml builders
          */
          __defineFunction: defineFunction,
          /**
          * adds a new macro to builtin macro list
          */
          __defineMacro: defineMacro,
          /**
          * Expose the dom tree node types, which can be useful for type checking nodes.
          *
          * NOTE: These methods are not currently recommended for public use.
          * The internal tree representation is unstable and is very likely
          * to change. Use at your own risk.
          */
          __domTree: __domTree
        }; // src/components/geometry/GeometryTools.tsx
        import_jsx_runtime = require_jsx_runtime();
        GeometryRenderer = function GeometryRenderer(_ref7) {
          var el = _ref7.el,
            selected = _ref7.selected,
            onDragVertex = _ref7.onDragVertex;
          var w = Math.max(40, el.width);
          var h = Math.max(40, el.height);
          var pad = Math.max(10, el.strokeWidth + 6);
          var fillRgba = el.fillColor === "transparent" ? "none" : el.fillColor;
          var arrowId = "geo_arr_".concat(el.id);
          var arrowStartId = "geo_arr_st_".concat(el.id);
          var renderTriangle = function renderTriangle() {
            var _el$vertices, _el$vertexLabels;
            var pts = ((_el$vertices = el.vertices) !== null && _el$vertices !== void 0 ? _el$vertices : el.kind === "rightTriangle" ? [{
              x: .12,
              y: .12
            }, {
              x: .12,
              y: .88
            }, {
              x: .88,
              y: .88
            }] : [{
              x: .5,
              y: .1
            }, {
              x: .9,
              y: .88
            }, {
              x: .1,
              y: .88
            }]).map(function (v) {
              return {
                x: v.x * w,
                y: v.y * h
              };
            });
            var labels = (_el$vertexLabels = el.vertexLabels) !== null && _el$vertexLabels !== void 0 ? _el$vertexLabels : ["أ", "ب", "جـ"];
            var sides = [{
              a: pts[0],
              b: pts[1]
            }, {
              a: pts[1],
              b: pts[2]
            }, {
              a: pts[2],
              b: pts[0]
            }];
            var angles = [angleDeg(pts[2], pts[0], pts[1]), angleDeg(pts[0], pts[1], pts[2]), angleDeg(pts[1], pts[2], pts[0])];
            return /* @__PURE__ */(0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, {
              children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)("polygon", {
                points: pts.map(function (p) {
                  return "".concat(p.x, ",").concat(p.y);
                }).join(" "),
                fill: fillRgba,
                fillOpacity: el.fillOpacity,
                stroke: el.strokeColor,
                strokeWidth: el.strokeWidth,
                strokeLinejoin: "round"
              }), el.kind === "rightTriangle" && !el.vertices && /* @__PURE__ */(0, import_jsx_runtime.jsx)("polyline", {
                points: "".concat(pts[1].x, ",").concat(pts[1].y - 22, " ").concat(pts[1].x + 22, ",").concat(pts[1].y - 22, " ").concat(pts[1].x + 22, ",").concat(pts[1].y),
                fill: "none",
                stroke: el.strokeColor,
                strokeWidth: Math.max(2, el.strokeWidth - 1)
              }), el.showSides && sides.map(function (s, idx) {
                var mx = (s.a.x + s.b.x) / 2;
                var my = (s.a.y + s.b.y) / 2;
                var cm = (dist(s.a, s.b) / 36).toFixed(1);
                return /* @__PURE__ */(0, import_jsx_runtime.jsx)("text", {
                  x: mx,
                  y: my - 6,
                  textAnchor: "middle",
                  fill: el.strokeColor,
                  fontSize: "13",
                  fontWeight: "700",
                  children: cm
                }, idx);
              }), pts.map(function (p, idx) {
                return /* @__PURE__ */(0, import_jsx_runtime.jsxs)("g", {
                  children: [/* @__PURE__ */(0, import_jsx_runtime.jsxs)("text", {
                    x: p.x + (p.x < w / 2 ? -16 : 16),
                    y: p.y + (p.y < h / 2 ? -10 : 18),
                    textAnchor: "middle",
                    fill: el.strokeColor,
                    fontSize: "17",
                    fontWeight: "800",
                    children: [labels[idx], el.showAngles ? " (".concat(angles[idx], "\xB0)") : ""]
                  }), selected && onDragVertex && /* @__PURE__ */(0, import_jsx_runtime.jsx)("circle", {
                    cx: p.x,
                    cy: p.y,
                    r: 8,
                    fill: "#f59e0b",
                    stroke: "#ffffff",
                    strokeWidth: 2,
                    className: "pointer-events-auto cursor-grab",
                    onPointerDown: function onPointerDown(e) {
                      return onDragVertex(idx, e);
                    }
                  })]
                }, idx);
              })]
            });
          };
          var renderCircle = function renderCircle() {
            var _el$circleFeatures;
            var cx = w / 2;
            var cy = h / 2;
            var rx = (w - pad * 2) / 2;
            var ry = (h - pad * 2) / 2;
            var cf = (_el$circleFeatures = el.circleFeatures) !== null && _el$circleFeatures !== void 0 ? _el$circleFeatures : {
              center: true,
              radius: false
            };
            return /* @__PURE__ */(0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, {
              children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)("ellipse", {
                cx: cx,
                cy: cy,
                rx: rx,
                ry: ry,
                fill: fillRgba,
                fillOpacity: el.fillOpacity,
                stroke: el.strokeColor,
                strokeWidth: el.strokeWidth
              }), cf.center && /* @__PURE__ */(0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, {
                children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)("circle", {
                  cx: cx,
                  cy: cy,
                  r: 4.5,
                  fill: el.strokeColor
                }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("text", {
                  x: cx + 12,
                  y: cy - 8,
                  fill: el.strokeColor,
                  fontSize: "15",
                  fontWeight: "700",
                  children: "م"
                })]
              }), cf.radius && /* @__PURE__ */(0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, {
                children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)("line", {
                  x1: cx,
                  y1: cy,
                  x2: cx + rx,
                  y2: cy,
                  stroke: el.strokeColor,
                  strokeWidth: 2.5,
                  strokeDasharray: "6 4"
                }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("text", {
                  x: cx + rx / 2,
                  y: cy - 8,
                  textAnchor: "middle",
                  fill: el.strokeColor,
                  fontSize: "14",
                  fontWeight: "700",
                  children: "نق"
                })]
              }), cf.diameter && /* @__PURE__ */(0, import_jsx_runtime.jsx)("line", {
                x1: cx - rx,
                y1: cy,
                x2: cx + rx,
                y2: cy,
                stroke: el.strokeColor,
                strokeWidth: 2.5
              }), cf.chord && /* @__PURE__ */(0, import_jsx_runtime.jsx)("line", {
                x1: cx - rx * .7,
                y1: cy - ry * .65,
                x2: cx + rx * .7,
                y2: cy - ry * .65,
                stroke: el.strokeColor,
                strokeWidth: 2.5
              }), cf.tangent && /* @__PURE__ */(0, import_jsx_runtime.jsx)("line", {
                x1: pad,
                y1: cy + ry,
                x2: w - pad,
                y2: cy + ry,
                stroke: "#f59e0b",
                strokeWidth: 2.5
              })]
            });
          };
          var renderPolygon = function renderPolygon() {
            var n = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 5;
            var cx = w / 2;
            var cy = h / 2;
            var rx = (w - pad * 2) / 2;
            var ry = (h - pad * 2) / 2;
            var pts = [];
            for (var _i19 = 0; _i19 < n; _i19++) {
              var a = -Math.PI / 2 + _i19 * 2 * Math.PI / n;
              pts.push("".concat(cx + rx * Math.cos(a), ",").concat(cy + ry * Math.sin(a)));
            }
            return /* @__PURE__ */(0, import_jsx_runtime.jsx)("polygon", {
              points: pts.join(" "),
              fill: fillRgba,
              fillOpacity: el.fillOpacity,
              stroke: el.strokeColor,
              strokeWidth: el.strokeWidth,
              strokeLinejoin: "round"
            });
          };
          return /* @__PURE__ */(0, import_jsx_runtime.jsxs)("svg", {
            width: w,
            height: h,
            viewBox: "0 0 ".concat(w, " ").concat(h),
            className: "w-full h-full overflow-visible select-none pointer-events-none",
            children: [/* @__PURE__ */(0, import_jsx_runtime.jsxs)("defs", {
              children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)("marker", {
                id: arrowId,
                viewBox: "0 0 10 10",
                refX: "8",
                refY: "5",
                markerWidth: "6",
                markerHeight: "6",
                orient: "auto-start-reverse",
                children: /* @__PURE__ */(0, import_jsx_runtime.jsx)("path", {
                  d: "M 0 1.5 L 9 5 L 0 8.5 z",
                  fill: el.strokeColor
                })
              }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("marker", {
                id: arrowStartId,
                viewBox: "0 0 10 10",
                refX: "2",
                refY: "5",
                markerWidth: "6",
                markerHeight: "6",
                orient: "auto",
                children: /* @__PURE__ */(0, import_jsx_runtime.jsx)("path", {
                  d: "M 10 1.5 L 1 5 L 10 8.5 z",
                  fill: el.strokeColor
                })
              })]
            }), el.kind === "line" && /* @__PURE__ */(0, import_jsx_runtime.jsx)("line", {
              x1: pad,
              y1: h / 2,
              x2: w - pad,
              y2: h / 2,
              stroke: el.strokeColor,
              strokeWidth: el.strokeWidth,
              markerStart: "url(#".concat(arrowStartId, ")"),
              markerEnd: "url(#".concat(arrowId, ")")
            }), el.kind === "segment" && /* @__PURE__ */(0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, {
              children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)("line", {
                x1: pad,
                y1: h / 2,
                x2: w - pad,
                y2: h / 2,
                stroke: el.strokeColor,
                strokeWidth: el.strokeWidth,
                strokeLinecap: "round"
              }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("circle", {
                cx: pad,
                cy: h / 2,
                r: 5,
                fill: el.strokeColor
              }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("circle", {
                cx: w - pad,
                cy: h / 2,
                r: 5,
                fill: el.strokeColor
              })]
            }), (el.kind === "ray" || el.kind === "arrow") && /* @__PURE__ */(0, import_jsx_runtime.jsx)("line", {
              x1: pad,
              y1: h / 2,
              x2: w - pad,
              y2: h / 2,
              stroke: el.strokeColor,
              strokeWidth: el.strokeWidth,
              strokeLinecap: "round",
              markerEnd: "url(#".concat(arrowId, ")")
            }), el.kind === "doubleArrow" && /* @__PURE__ */(0, import_jsx_runtime.jsx)("line", {
              x1: pad,
              y1: h / 2,
              x2: w - pad,
              y2: h / 2,
              stroke: el.strokeColor,
              strokeWidth: el.strokeWidth,
              strokeLinecap: "round",
              markerStart: "url(#".concat(arrowStartId, ")"),
              markerEnd: "url(#".concat(arrowId, ")")
            }), el.kind === "arc" && /* @__PURE__ */(0, import_jsx_runtime.jsx)("path", {
              d: "M ".concat(pad, " ").concat(h - pad, " Q ").concat(w / 2, " ").concat(pad * .4, " ").concat(w - pad, " ").concat(h - pad),
              fill: "none",
              stroke: el.strokeColor,
              strokeWidth: el.strokeWidth,
              strokeLinecap: "round"
            }), (el.kind === "triangle" || el.kind === "rightTriangle") && renderTriangle(), el.kind === "circle" && renderCircle(), (el.kind === "square" || el.kind === "rect") && /* @__PURE__ */(0, import_jsx_runtime.jsx)("rect", {
              x: pad,
              y: pad,
              width: w - pad * 2,
              height: h - pad * 2,
              rx: 4,
              fill: fillRgba,
              fillOpacity: el.fillOpacity,
              stroke: el.strokeColor,
              strokeWidth: el.strokeWidth
            }), el.kind === "parallelogram" && /* @__PURE__ */(0, import_jsx_runtime.jsx)("polygon", {
              points: "".concat(pad + (w - pad * 2) * .22, ",").concat(pad, " ").concat(w - pad, ",").concat(pad, " ").concat(w - pad - (w - pad * 2) * .22, ",").concat(h - pad, " ").concat(pad, ",").concat(h - pad),
              fill: fillRgba,
              fillOpacity: el.fillOpacity,
              stroke: el.strokeColor,
              strokeWidth: el.strokeWidth,
              strokeLinejoin: "round"
            }), el.kind === "rhombus" && /* @__PURE__ */(0, import_jsx_runtime.jsx)("polygon", {
              points: "".concat(w / 2, ",").concat(pad, " ").concat(w - pad, ",").concat(h / 2, " ").concat(w / 2, ",").concat(h - pad, " ").concat(pad, ",").concat(h / 2),
              fill: fillRgba,
              fillOpacity: el.fillOpacity,
              stroke: el.strokeColor,
              strokeWidth: el.strokeWidth,
              strokeLinejoin: "round"
            }), el.kind === "trapezoid" && /* @__PURE__ */(0, import_jsx_runtime.jsx)("polygon", {
              points: "".concat(pad + (w - pad * 2) * .2, ",").concat(pad, " ").concat(w - pad - (w - pad * 2) * .2, ",").concat(pad, " ").concat(w - pad, ",").concat(h - pad, " ").concat(pad, ",").concat(h - pad),
              fill: fillRgba,
              fillOpacity: el.fillOpacity,
              stroke: el.strokeColor,
              strokeWidth: el.strokeWidth,
              strokeLinejoin: "round"
            }), el.kind === "polygon" && renderPolygon(el.sidesCount || 5), el.label && /* @__PURE__ */(0, import_jsx_runtime.jsx)("text", {
              x: w / 2,
              y: h / 2 + 5,
              textAnchor: "middle",
              fill: el.strokeColor,
              fontSize: "16",
              fontWeight: "700",
              children: el.label
            })]
          });
        };
        RulerWidget = function RulerWidget(_ref8) {
          var state = _ref8.state,
            onChange = _ref8.onChange,
            onClose = _ref8.onClose;
          if (!state.visible) return null;
          var width = 520 * state.scale;
          var height = 74;
          var startDrag = function startDrag(e, mode) {
            e.stopPropagation();
            e.preventDefault();
            var sx = e.clientX;
            var sy = e.clientY;
            var origX = state.x;
            var origY = state.y;
            var origRot = state.rotation;
            e.currentTarget.setPointerCapture(e.pointerId);
            var onMove = function onMove(ev) {
              if (mode === "move") onChange({
                x: origX + (ev.clientX - sx),
                y: origY + (ev.clientY - sy)
              });else {
                var delta = (ev.clientX - sx + (ev.clientY - sy)) * .35;
                onChange({
                  rotation: Math.round(origRot + delta)
                });
              }
            };
            var _onUp = function onUp() {
              window.removeEventListener("pointermove", onMove);
              window.removeEventListener("pointerup", _onUp);
            };
            window.addEventListener("pointermove", onMove);
            window.addEventListener("pointerup", _onUp);
          };
          return /* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
            style: {
              left: state.x,
              top: state.y,
              width: width,
              height: height,
              transform: "rotate(".concat(state.rotation, "deg)"),
              transformOrigin: "center center"
            },
            onPointerDown: function onPointerDown(e) {
              return startDrag(e, "move");
            },
            className: "fixed z-45 rounded-lg bg-amber-100/90 dark:bg-amber-200/85 border-2 border-amber-600 shadow-2xl select-none cursor-move text-slate-900 backdrop-blur-xs",
            children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)("svg", {
              width: "100%",
              height: "36",
              className: "pointer-events-none",
              children: Array.from({
                length: Math.floor(width / 10)
              }).map(function (_, i) {
                var isCm = i % 5 === 0;
                var x = i * 10 + 12;
                if (x > width - 12) return null;
                return /* @__PURE__ */(0, import_jsx_runtime.jsxs)("g", {
                  children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)("line", {
                    x1: x,
                    y1: 0,
                    x2: x,
                    y2: isCm ? 20 : 10,
                    stroke: "#1e293b",
                    strokeWidth: isCm ? 1.8 : 1
                  }), isCm && /* @__PURE__ */(0, import_jsx_runtime.jsx)("text", {
                    x: x,
                    y: 32,
                    textAnchor: "middle",
                    fontSize: "10",
                    fontWeight: "700",
                    fill: "#0f172a",
                    children: i / 5
                  })]
                }, i);
              })
            }), /* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
              className: "flex items-center justify-between px-3 py-1 text-[11px] font-bold",
              children: [/* @__PURE__ */(0, import_jsx_runtime.jsxs)("span", {
                className: "font-mono tabular-nums",
                children: ["مسطرة (", state.rotation, "°)"]
              }), /* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
                className: "flex items-center gap-1.5",
                children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)("button", {
                  type: "button",
                  onPointerDown: function onPointerDown(e) {
                    return e.stopPropagation();
                  },
                  onClick: function onClick() {
                    return onChange({
                      scale: Math.max(.7, state.scale - .15)
                    });
                  },
                  className: "px-1.5 py-0.5 rounded bg-amber-300/80 hover:bg-amber-400 cursor-pointer",
                  children: "-"
                }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("button", {
                  type: "button",
                  onPointerDown: function onPointerDown(e) {
                    return e.stopPropagation();
                  },
                  onClick: function onClick() {
                    return onChange({
                      scale: Math.min(1.8, state.scale + .15)
                    });
                  },
                  className: "px-1.5 py-0.5 rounded bg-amber-300/80 hover:bg-amber-400 cursor-pointer",
                  children: "+"
                }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("button", {
                  type: "button",
                  onPointerDown: function onPointerDown(e) {
                    return startDrag(e, "rotate");
                  },
                  className: "px-2 py-0.5 rounded bg-sky-600 text-white cursor-grab",
                  title: "اسحب لتدوير المسطرة",
                  children: "تدوير ⟳"
                }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("button", {
                  type: "button",
                  onPointerDown: function onPointerDown(e) {
                    return e.stopPropagation();
                  },
                  onClick: onClose,
                  className: "px-1.5 py-0.5 rounded bg-red-600 text-white cursor-pointer",
                  children: "×"
                })]
              })]
            })]
          });
        };
        ProtractorWidget = function ProtractorWidget(_ref9) {
          var state = _ref9.state,
            onChange = _ref9.onChange,
            onClose = _ref9.onClose;
          if (!state.visible) return null;
          var r = 160 * state.scale;
          var w = r * 2 + 24;
          var h = r + 48;
          var startDrag = function startDrag(e, mode) {
            e.stopPropagation();
            e.preventDefault();
            var sx = e.clientX;
            var sy = e.clientY;
            var origX = state.x;
            var origY = state.y;
            var origRot = state.rotation;
            e.currentTarget.setPointerCapture(e.pointerId);
            var onMove = function onMove(ev) {
              if (mode === "move") onChange({
                x: origX + (ev.clientX - sx),
                y: origY + (ev.clientY - sy)
              });else onChange({
                rotation: Math.round(origRot + (ev.clientX - sx) * .4)
              });
            };
            var _onUp2 = function onUp() {
              window.removeEventListener("pointermove", onMove);
              window.removeEventListener("pointerup", _onUp2);
            };
            window.addEventListener("pointermove", onMove);
            window.addEventListener("pointerup", _onUp2);
          };
          var cx = w / 2;
          var cy = r + 14;
          return /* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
            style: {
              left: state.x,
              top: state.y,
              width: w,
              height: h,
              transform: "rotate(".concat(state.rotation, "deg)"),
              transformOrigin: "".concat(cx, "px ").concat(cy, "px")
            },
            onPointerDown: function onPointerDown(e) {
              return startDrag(e, "move");
            },
            className: "fixed z-45 select-none cursor-move",
            children: [/* @__PURE__ */(0, import_jsx_runtime.jsxs)("svg", {
              width: w,
              height: h,
              className: "overflow-visible drop-shadow-xl",
              children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)("path", {
                d: "M ".concat(cx - r, " ").concat(cy, " A ").concat(r, " ").concat(r, " 0 0 1 ").concat(cx + r, " ").concat(cy, " Z"),
                fill: "rgba(56, 189, 248, 0.2)",
                stroke: "#0284c7",
                strokeWidth: "2.5"
              }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("circle", {
                cx: cx,
                cy: cy,
                r: 5,
                fill: "#f59e0b",
                stroke: "#0f172a",
                strokeWidth: 1.5
              }), Array.from({
                length: 19
              }).map(function (_, idx) {
                var deg = idx * 10;
                var rad = deg * Math.PI / 180;
                var x1 = cx + r * Math.cos(Math.PI - rad);
                var y1 = cy - r * Math.sin(Math.PI - rad);
                var x2 = cx + (r - (deg % 30 === 0 ? 18 : 10)) * Math.cos(Math.PI - rad);
                var y2 = cy - (r - (deg % 30 === 0 ? 18 : 10)) * Math.sin(Math.PI - rad);
                var tx = cx + (r - 28) * Math.cos(Math.PI - rad);
                var ty = cy - (r - 28) * Math.sin(Math.PI - rad);
                return /* @__PURE__ */(0, import_jsx_runtime.jsxs)("g", {
                  children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)("line", {
                    x1: x1,
                    y1: y1,
                    x2: x2,
                    y2: y2,
                    stroke: "#0f172a",
                    strokeWidth: "1.5"
                  }), deg % 30 === 0 && /* @__PURE__ */(0, import_jsx_runtime.jsxs)("text", {
                    x: tx,
                    y: ty + 4,
                    textAnchor: "middle",
                    fontSize: "11",
                    fontWeight: "700",
                    fill: "#0f172a",
                    children: [deg, "°"]
                  })]
                }, deg);
              })]
            }), /* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
              className: "flex items-center justify-center gap-1.5 -mt-6 text-[11px] font-bold",
              children: [/* @__PURE__ */(0, import_jsx_runtime.jsxs)("button", {
                type: "button",
                onPointerDown: function onPointerDown(e) {
                  return startDrag(e, "rotate");
                },
                className: "px-2 py-0.5 rounded bg-sky-600 text-white cursor-grab",
                children: ["تدوير (", state.rotation, "°)"]
              }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("button", {
                type: "button",
                onPointerDown: function onPointerDown(e) {
                  return e.stopPropagation();
                },
                onClick: function onClick() {
                  return onChange({
                    scale: Math.max(.7, state.scale - .15)
                  });
                },
                className: "px-1.5 py-0.5 rounded bg-slate-800 text-white cursor-pointer",
                children: "-"
              }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("button", {
                type: "button",
                onPointerDown: function onPointerDown(e) {
                  return e.stopPropagation();
                },
                onClick: function onClick() {
                  return onChange({
                    scale: Math.min(1.6, state.scale + .15)
                  });
                },
                className: "px-1.5 py-0.5 rounded bg-slate-800 text-white cursor-pointer",
                children: "+"
              }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("button", {
                type: "button",
                onPointerDown: function onPointerDown(e) {
                  return e.stopPropagation();
                },
                onClick: onClose,
                className: "px-1.5 py-0.5 rounded bg-red-600 text-white cursor-pointer",
                children: "×"
              })]
            })]
          });
        }; // src/components/math/EquationEditorModal.tsx
        TABS = [{
          id: "fractions",
          label: "الكسور والأسس",
          items: [{
            label: "كسر كبير",
            previewLatex: "\\dfrac{a}{b}",
            insert: "\\dfrac{}{}",
            cursorBack: 3
          }, {
            label: "كسر",
            previewLatex: "\\frac{a}{b}",
            insert: "\\frac{}{}",
            cursorBack: 3
          }, {
            label: "كسر متداخل",
            previewLatex: "\\frac{\\frac{a}{b}}{c}",
            insert: "\\frac{\\frac{}{}}{}",
            cursorBack: 6
          }, {
            label: "أس",
            previewLatex: "x^n",
            insert: "^{}",
            cursorBack: 1
          }, {
            label: "تربيع",
            previewLatex: "x^2",
            insert: "^{2}"
          }, {
            label: "تكعيب",
            previewLatex: "x^3",
            insert: "^{3}"
          }, {
            label: "مؤشر سفلي",
            previewLatex: "x_n",
            insert: "_{}",
            cursorBack: 1
          }, {
            label: "توافيق",
            previewLatex: "\\binom{n}{k}",
            insert: "\\binom{}{}",
            cursorBack: 3
          }, {
            label: "قوسان",
            previewLatex: "(x)",
            insert: "\\left(  \\right)",
            cursorBack: 8
          }]
        }, {
          id: "roots",
          label: "الجذور والعمليات",
          items: [{
            label: "جذر تربيعي",
            previewLatex: "\\sqrt{x}",
            insert: "\\sqrt{}",
            cursorBack: 1
          }, {
            label: "جذر تكعيبي",
            previewLatex: "\\sqrt[3]{x}",
            insert: "\\sqrt[3]{}",
            cursorBack: 1
          }, {
            label: "جذر نوني",
            previewLatex: "\\sqrt[n]{x}",
            insert: "\\sqrt[]{}",
            cursorBack: 3
          }, {
            label: "زائد/ناقص",
            previewLatex: "\\pm",
            insert: " \\pm "
          }, {
            label: "ضرب",
            previewLatex: "\\times",
            insert: " \\times "
          }, {
            label: "قسمة",
            previewLatex: "\\div",
            insert: " \\div "
          }, {
            label: "نقطة ضرب",
            previewLatex: "\\cdot",
            insert: " \\cdot "
          }, {
            label: "لا يساوي",
            previewLatex: "\\neq",
            insert: " \\neq "
          }, {
            label: "تقريباً",
            previewLatex: "\\approx",
            insert: " \\approx "
          }, {
            label: "أصغر أو يساوي",
            previewLatex: "\\le",
            insert: " \\le "
          }, {
            label: "أكبر أو يساوي",
            previewLatex: "\\ge",
            insert: " \\ge "
          }]
        }, {
          id: "equations",
          label: "المعادلات والأنظمة",
          items: [{
            label: "نظام معادلتين",
            previewLatex: "\\begin{cases} a \\\\ b \\end{cases}",
            insert: "\\begin{cases} x + y = 5 \\\\ x - y = 1 \\end{cases}"
          }, {
            label: "أسطر محاذاة",
            previewLatex: "\\begin{aligned} a&=b \\\\ c&=d \\end{aligned}",
            insert: "\\begin{aligned} 2x + 4 &= 10 \\\\ 2x &= 6 \\\\ x &= 3 \\end{aligned}"
          }, {
            label: "قانون عام",
            previewLatex: "\\frac{-b\\pm\\sqrt{\\Delta}}{2a}",
            insert: "x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}"
          }, {
            label: "مصفوفة ٢×٢",
            previewLatex: "\\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}",
            insert: "\\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}"
          }, {
            label: "يكافئ",
            previewLatex: "\\iff",
            insert: " \\iff "
          }, {
            label: "يؤدي إلى",
            previewLatex: "\\Rightarrow",
            insert: " \\Rightarrow "
          }, {
            label: "تناسب",
            previewLatex: "\\frac{a}{b}=\\frac{c}{d}",
            insert: "\\frac{a}{b} = \\frac{c}{d}"
          }, {
            label: "قيمة مطلقة",
            previewLatex: "|x|",
            insert: "| |",
            cursorBack: 1
          }, {
            label: "تلوين جزء",
            previewLatex: "\\color{#dc2626}{x}",
            insert: "\\color{#dc2626}{}",
            cursorBack: 1
          }, {
            label: "نص داخل كود",
            previewLatex: "\\text{cm}",
            insert: "\\text{}",
            cursorBack: 1
          }]
        }, {
          id: "trig",
          label: "المثلثات والهندسة",
          items: [{
            label: "sin",
            previewLatex: "\\sin(\\theta)",
            insert: "\\sin()",
            cursorBack: 1
          }, {
            label: "cos",
            previewLatex: "\\cos(\\theta)",
            insert: "\\cos()",
            cursorBack: 1
          }, {
            label: "tan",
            previewLatex: "\\tan(\\theta)",
            insert: "\\tan()",
            cursorBack: 1
          }, {
            label: "cot",
            previewLatex: "\\cot(\\theta)",
            insert: "\\cot()",
            cursorBack: 1
          }, {
            label: "زاوية",
            previewLatex: "\\widehat{ABC}",
            insert: "\\widehat{}",
            cursorBack: 1
          }, {
            label: "قطعة مستقيمة",
            previewLatex: "\\overline{AB}",
            insert: "\\overline{}",
            cursorBack: 1
          }, {
            label: "رمز زاوية",
            previewLatex: "\\angle ABC",
            insert: "\\angle "
          }, {
            label: "مثلث",
            previewLatex: "\\triangle ABC",
            insert: "\\triangle "
          }, {
            label: "تعامد",
            previewLatex: "\\perp",
            insert: " \\perp "
          }, {
            label: "توازي",
            previewLatex: "\\parallel",
            insert: " \\parallel "
          }, {
            label: "تطابق",
            previewLatex: "\\cong",
            insert: " \\cong "
          }, {
            label: "تشابه",
            previewLatex: "\\sim",
            insert: " \\sim "
          }, {
            label: "درجة",
            previewLatex: "^{\\circ}",
            insert: "^{\\circ}"
          }, {
            label: "متجه/شعاع",
            previewLatex: "\\overrightarrow{AB}",
            insert: "\\overrightarrow{}",
            cursorBack: 1
          }]
        }, {
          id: "calculus",
          label: "الرموز والمجاميع",
          items: [{
            label: "مجموع",
            previewLatex: "\\sum_{i=1}^{n}",
            insert: "\\sum_{i=1}^{n} ",
            cursorBack: 0
          }, {
            label: "جداء",
            previewLatex: "\\prod_{i=1}^{n}",
            insert: "\\prod_{i=1}^{n} ",
            cursorBack: 0
          }, {
            label: "تكامل",
            previewLatex: "\\int_{a}^{b}",
            insert: "\\int_{a}^{b}  dx",
            cursorBack: 3
          }, {
            label: "نهاية",
            previewLatex: "\\lim_{x\\to 0}",
            insert: "\\lim_{x \\to 0} "
          }, {
            label: "π",
            previewLatex: "\\pi",
            insert: "\\pi"
          }, {
            label: "∞",
            previewLatex: "\\infty",
            insert: "\\infty"
          }, {
            label: "α",
            previewLatex: "\\alpha",
            insert: "\\alpha"
          }, {
            label: "β",
            previewLatex: "\\beta",
            insert: "\\beta"
          }, {
            label: "θ",
            previewLatex: "\\theta",
            insert: "\\theta"
          }, {
            label: "λ",
            previewLatex: "\\lambda",
            insert: "\\lambda"
          }, {
            label: "Δ",
            previewLatex: "\\Delta",
            insert: "\\Delta"
          }]
        }];
        QUICK_KEYPAD = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "x", "y", "z", "a", "b", "c", "+", "-", "=", "(", ")", ",", ".", "\\", "{", "}", "^", "_"];
        EQ_COLORS = ["#0f172a", "#0284c7", "#dc2626", "#059669", "#d97706", "#7c3aed", "#ffffff"];
        EQ_BG_PRESETS = [{
          label: "شفاف",
          value: "transparent"
        }, {
          label: "بطاقة بيضاء",
          value: "#ffffff"
        }, {
          label: "بطاقة داكنة",
          value: "#0f172a"
        }, {
          label: "أصفر فاتح",
          value: "#fef3c7"
        }, {
          label: "أزرق فاتح",
          value: "#e0f2fe"
        }];
        EquationEditorModal = function EquationEditorModal(_ref0) {
          var _ref0$initialLatex = _ref0.initialLatex,
            initialLatex = _ref0$initialLatex === void 0 ? "\\dfrac{a}{b} = \\dfrac{c}{d}" : _ref0$initialLatex,
            _ref0$initialColor = _ref0.initialColor,
            initialColor = _ref0$initialColor === void 0 ? "#0284c7" : _ref0$initialColor,
            _ref0$initialSize = _ref0.initialSize,
            initialSize = _ref0$initialSize === void 0 ? 36 : _ref0$initialSize,
            _ref0$initialBgColor = _ref0.initialBgColor,
            initialBgColor = _ref0$initialBgColor === void 0 ? "transparent" : _ref0$initialBgColor,
            onSave = _ref0.onSave,
            onClose = _ref0.onClose;
          var _TABS$find;
          var _ref1 = (0, import_react.useState)(initialLatex),
            _ref10 = _slicedToArray(_ref1, 2),
            latex = _ref10[0],
            setLatex = _ref10[1];
          var _ref11 = (0, import_react.useState)(initialColor),
            _ref12 = _slicedToArray(_ref11, 2),
            color = _ref12[0],
            setColor = _ref12[1];
          var _ref13 = (0, import_react.useState)(initialSize),
            _ref14 = _slicedToArray(_ref13, 2),
            fontSize = _ref14[0],
            setFontSize = _ref14[1];
          var _ref15 = (0, import_react.useState)(initialBgColor),
            _ref16 = _slicedToArray(_ref15, 2),
            bgColor = _ref16[0],
            setBgColor = _ref16[1];
          var _ref17 = (0, import_react.useState)(TABS[0].id),
            _ref18 = _slicedToArray(_ref17, 2),
            activeTab = _ref18[0],
            setActiveTab = _ref18[1];
          var _ref19 = (0, import_react.useState)(false),
            _ref20 = _slicedToArray(_ref19, 2),
            copied = _ref20[0],
            setCopied = _ref20[1];
          var inputRef = (0, import_react.useRef)(null);
          var _ref21 = (0, import_react.useMemo)(function () {
              var expr = latex.trim() || "\\square";
              var errMsg = null;
              try {
                katex.renderToString(expr, {
                  throwOnError: true,
                  displayMode: true
                });
              } catch (err) {
                errMsg = err instanceof Error ? err.message.replace(/^KaTeX parse error:\s*/i, "") : "تحقق من صيغة KaTeX";
              }
              var html = "";
              try {
                html = katex.renderToString(expr, {
                  throwOnError: false,
                  displayMode: true
                });
              } catch (_unused) {
                html = "";
              }
              return {
                renderedHtml: html,
                syntaxError: errMsg
              };
            }, [latex]),
            renderedHtml = _ref21.renderedHtml,
            syntaxError = _ref21.syntaxError;
          var insertSnippet = function insertSnippet(snippet) {
            var cursorBack = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 0;
            var _el$selectionStart, _el$selectionEnd;
            var el = inputRef.current;
            if (!el) {
              setLatex(function (prev) {
                return prev + snippet;
              });
              return;
            }
            var start = (_el$selectionStart = el.selectionStart) !== null && _el$selectionStart !== void 0 ? _el$selectionStart : latex.length;
            var end = (_el$selectionEnd = el.selectionEnd) !== null && _el$selectionEnd !== void 0 ? _el$selectionEnd : latex.length;
            var next = latex.slice(0, start) + snippet + latex.slice(end);
            setLatex(next);
            var nextPos = start + snippet.length - cursorBack;
            requestAnimationFrame(function () {
              el.focus();
              el.setSelectionRange(nextPos, nextPos);
            });
          };
          var handleBackspace = function handleBackspace() {
            var _el$selectionStart2, _el$selectionEnd2;
            var el = inputRef.current;
            if (!el) return;
            var start = (_el$selectionStart2 = el.selectionStart) !== null && _el$selectionStart2 !== void 0 ? _el$selectionStart2 : latex.length;
            var end = (_el$selectionEnd2 = el.selectionEnd) !== null && _el$selectionEnd2 !== void 0 ? _el$selectionEnd2 : latex.length;
            if (start !== end) {
              var next = latex.slice(0, start) + latex.slice(end);
              setLatex(next);
              requestAnimationFrame(function () {
                el.focus();
                el.setSelectionRange(start, start);
              });
            } else if (start > 0) {
              var _next = latex.slice(0, start - 1) + latex.slice(end);
              setLatex(_next);
              requestAnimationFrame(function () {
                el.focus();
                el.setSelectionRange(start - 1, start - 1);
              });
            }
          };
          var handleCopyLatex = function handleCopyLatex() {
            var _navigator$clipboard;
            if (!latex.trim()) return;
            (_navigator$clipboard = navigator.clipboard) === null || _navigator$clipboard === void 0 || _navigator$clipboard.writeText(latex).catch(function () {});
            setCopied(true);
            setTimeout(function () {
              return setCopied(false);
            }, 1500);
          };
          var currentTab = (_TABS$find = TABS.find(function (t) {
            return t.id === activeTab;
          })) !== null && _TABS$find !== void 0 ? _TABS$find : TABS[0];
          return /* @__PURE__ */(0, import_jsx_runtime.jsx)("div", {
            dir: "rtl",
            className: "fixed inset-0 z-[60] bg-black/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6",
            onClick: onClose,
            children: /* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
              className: "w-full max-w-4xl max-h-[92vh] flex flex-col rounded-2xl bg-white dark:bg-[#111a2e] border border-slate-200 dark:border-slate-700 shadow-2xl overflow-hidden text-slate-900 dark:text-slate-100",
              onClick: function onClick(e) {
                return e.stopPropagation();
              },
              children: [/* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
                className: "flex items-center justify-between px-5 py-3.5 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0f172a]",
                children: [/* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
                  children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)("h2", {
                    className: "text-base font-bold font-display text-slate-900 dark:text-amber-400",
                    children: "محرر معادلات KaTeX الاحترافي"
                  }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("p", {
                    className: "text-xs text-slate-500 dark:text-slate-400",
                    children: "اكتب كود KaTeX بحرية كاملة أو اختر القوالب الجاهزة مع معاينة فورية دقيقة"
                  })]
                }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("button", {
                  type: "button",
                  onClick: onClose,
                  className: "p-2 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-800 cursor-pointer",
                  children: /* @__PURE__ */(0, import_jsx_runtime.jsx)(X, {
                    className: "w-5 h-5"
                  })
                })]
              }), /* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
                className: "flex-1 overflow-y-auto studio-scroll p-4 space-y-4",
                children: [/* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
                  className: "rounded-xl border border-slate-200 dark:border-slate-700 p-5 min-h-[116px] flex flex-col items-center justify-center overflow-x-auto relative",
                  style: {
                    backgroundColor: bgColor !== "transparent" ? bgColor : void 0
                  },
                  children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)("div", {
                    className: "katex-box",
                    style: {
                      color: color === "#ffffff" && bgColor === "transparent" ? "#f8fafc" : color,
                      fontSize: fontSize
                    },
                    dangerouslySetInnerHTML: {
                      __html: renderedHtml
                    }
                  }), syntaxError && /* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
                    className: "mt-2 flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-amber-500/15 border border-amber-500/40 text-amber-600 dark:text-amber-300 text-[11px]",
                    dir: "ltr",
                    children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)(TriangleAlert, {
                      className: "w-3.5 h-3.5 shrink-0"
                    }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("span", {
                      className: "truncate max-w-md",
                      children: syntaxError
                    })]
                  })]
                }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("div", {
                  className: "flex items-center gap-1.5 overflow-x-auto pb-1",
                  children: TABS.map(function (tab) {
                    return /* @__PURE__ */(0, import_jsx_runtime.jsx)("button", {
                      type: "button",
                      onClick: function onClick() {
                        return setActiveTab(tab.id);
                      },
                      className: "px-3.5 py-2 rounded-lg text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer transition-colors ".concat(activeTab === tab.id ? "bg-amber-500 text-slate-950" : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"),
                      children: tab.label
                    }, tab.id);
                  })
                }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("div", {
                  className: "grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2",
                  children: currentTab.items.map(function (item) {
                    var chipHtml = "";
                    try {
                      chipHtml = katex.renderToString(item.previewLatex, {
                        throwOnError: false
                      });
                    } catch (_unused2) {
                      chipHtml = item.label;
                    }
                    return /* @__PURE__ */(0, import_jsx_runtime.jsxs)("button", {
                      type: "button",
                      onClick: function onClick() {
                        return insertSnippet(item.insert, item.cursorBack || 0);
                      },
                      className: "flex flex-col items-center justify-center gap-1 p-2.5 rounded-xl border border-slate-200 dark:border-slate-700/80 bg-white dark:bg-[#17233d] hover:border-sky-500 hover:bg-sky-50 dark:hover:bg-sky-950/40 transition-colors cursor-pointer min-h-[72px]",
                      children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)("span", {
                        className: "katex-box text-base",
                        dangerouslySetInnerHTML: {
                          __html: chipHtml
                        }
                      }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("span", {
                        className: "text-[11px] text-slate-500 dark:text-slate-400",
                        children: item.label
                      })]
                    }, item.label);
                  })
                }), /* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
                  className: "flex flex-wrap items-center gap-1.5 bg-slate-100 dark:bg-[#0f172a] p-2.5 rounded-xl border border-slate-200 dark:border-slate-800",
                  children: [QUICK_KEYPAD.map(function (k) {
                    return /* @__PURE__ */(0, import_jsx_runtime.jsx)("button", {
                      type: "button",
                      onClick: function onClick() {
                        return insertSnippet(k);
                      },
                      className: "min-w-[36px] h-9 px-2 rounded-lg bg-white dark:bg-slate-800 hover:bg-sky-500 hover:text-white border border-slate-200 dark:border-slate-700 font-mono text-sm font-semibold cursor-pointer transition-colors",
                      children: k
                    }, k);
                  }), /* @__PURE__ */(0, import_jsx_runtime.jsxs)("button", {
                    type: "button",
                    onClick: handleBackspace,
                    className: "h-9 px-3 rounded-lg bg-red-100 dark:bg-red-950/60 hover:bg-red-600 hover:text-white text-red-700 dark:text-red-300 flex items-center gap-1 text-xs font-semibold cursor-pointer",
                    title: "حذف حرف",
                    children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)(Delete, {
                      className: "w-4 h-4"
                    }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("span", {
                      children: "مسح"
                    })]
                  }), /* @__PURE__ */(0, import_jsx_runtime.jsxs)("button", {
                    type: "button",
                    onClick: function onClick() {
                      return setLatex("");
                    },
                    className: "h-9 px-3 rounded-lg bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600 flex items-center gap-1 text-xs font-semibold cursor-pointer",
                    title: "إفراغ المعادلة",
                    children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)(RotateCcw, {
                      className: "w-3.5 h-3.5"
                    }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("span", {
                      children: "تصفير"
                    })]
                  })]
                }), /* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
                  className: "grid grid-cols-1 md:grid-cols-3 gap-3 items-start",
                  children: [/* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
                    className: "md:col-span-2",
                    children: [/* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
                      className: "flex items-center justify-between mb-1",
                      children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)("label", {
                        className: "text-xs font-medium text-slate-500 dark:text-slate-400",
                        children: "كود KaTeX / LaTeX الحر:"
                      }), /* @__PURE__ */(0, import_jsx_runtime.jsxs)("button", {
                        type: "button",
                        onClick: handleCopyLatex,
                        className: "flex items-center gap-1 px-2 py-0.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-[11px] font-semibold cursor-pointer",
                        children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)(Copy, {
                          className: "w-3 h-3"
                        }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("span", {
                          children: copied ? "تم النسخ" : "نسخ الكود"
                        })]
                      })]
                    }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("textarea", {
                      ref: inputRef,
                      dir: "ltr",
                      rows: 3,
                      value: latex,
                      onChange: function onChange(e) {
                        return setLatex(e.target.value);
                      },
                      placeholder: "مثال: \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}",
                      className: "w-full rounded-xl bg-slate-50 dark:bg-[#0b1220] border border-slate-300 dark:border-slate-700 px-3 py-2 font-mono text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:border-amber-500"
                    })]
                  }), /* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
                    className: "space-y-2.5",
                    children: [/* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
                      className: "flex items-center justify-between gap-2",
                      children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)("span", {
                        className: "text-xs text-slate-500 dark:text-slate-400",
                        children: "الحجم:"
                      }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("select", {
                        value: fontSize,
                        onChange: function onChange(e) {
                          return setFontSize(Number(e.target.value));
                        },
                        className: "rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 px-2.5 py-1.5 text-xs font-mono cursor-pointer",
                        children: [22, 26, 30, 34, 38, 44, 52, 60].map(function (sz) {
                          return /* @__PURE__ */(0, import_jsx_runtime.jsxs)("option", {
                            value: sz,
                            children: [sz, " px"]
                          }, sz);
                        })
                      })]
                    }), /* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
                      children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)("span", {
                        className: "block text-[11px] text-slate-500 dark:text-slate-400 mb-1",
                        children: "لون المعادلة:"
                      }), /* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
                        className: "flex items-center gap-1.5 flex-wrap",
                        children: [EQ_COLORS.map(function (c) {
                          return /* @__PURE__ */(0, import_jsx_runtime.jsx)("button", {
                            type: "button",
                            onClick: function onClick() {
                              return setColor(c);
                            },
                            className: "w-6 h-6 rounded-full border cursor-pointer ".concat(color.toLowerCase() === c.toLowerCase() ? "ring-2 ring-amber-400 border-white scale-110" : "border-slate-400"),
                            style: {
                              backgroundColor: c
                            }
                          }, c);
                        }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("input", {
                          type: "color",
                          value: color,
                          onChange: function onChange(e) {
                            return setColor(e.target.value);
                          },
                          className: "w-6 h-6 rounded bg-transparent border-0 p-0 cursor-pointer",
                          title: "تخصيص لون"
                        })]
                      })]
                    }), /* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
                      children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)("span", {
                        className: "block text-[11px] text-slate-500 dark:text-slate-400 mb-1",
                        children: "خلفية المعادلة:"
                      }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("div", {
                        className: "flex flex-wrap gap-1",
                        children: EQ_BG_PRESETS.map(function (bg) {
                          return /* @__PURE__ */(0, import_jsx_runtime.jsx)("button", {
                            type: "button",
                            onClick: function onClick() {
                              return setBgColor(bg.value);
                            },
                            className: "px-2 py-1 rounded-lg text-[10px] font-bold border cursor-pointer ".concat(bgColor === bg.value ? "border-amber-500 bg-amber-500/20 text-amber-600 dark:text-amber-300" : "border-slate-300 dark:border-slate-700 bg-slate-100 dark:bg-slate-800"),
                            children: bg.label
                          }, bg.value);
                        })
                      })]
                    })]
                  })]
                })]
              }), /* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
                className: "flex items-center justify-end gap-3 px-5 py-3.5 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0f172a]",
                children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)("button", {
                  type: "button",
                  onClick: onClose,
                  className: "px-4 py-2 rounded-xl bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 text-xs font-semibold cursor-pointer",
                  children: "إلغاء"
                }), /* @__PURE__ */(0, import_jsx_runtime.jsxs)("button", {
                  type: "button",
                  onClick: function onClick() {
                    if (!latex.trim()) return;
                    onSave(latex, color, fontSize, bgColor);
                    onClose();
                  },
                  className: "flex items-center gap-1.5 px-5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-extrabold cursor-pointer",
                  children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)(Check, {
                    className: "w-4 h-4"
                  }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("span", {
                    children: "إدراج معادلة KaTeX"
                  })]
                })]
              })]
            })
          });
        };
        RecordingStudioPanel = function RecordingStudioPanel(_ref22) {
          var open = _ref22.open,
            onClose = _ref22.onClose,
            recordSource = _ref22.recordSource,
            onChangeRecordSource = _ref22.onChangeRecordSource,
            quality = _ref22.quality,
            onChangeQuality = _ref22.onChangeQuality,
            countdownSec = _ref22.countdownSec,
            onChangeCountdownSec = _ref22.onChangeCountdownSec,
            isRecording = _ref22.isRecording,
            isPaused = _ref22.isPaused,
            elapsedSec = _ref22.elapsedSec,
            micMuted = _ref22.micMuted,
            onToggleMicMute = _ref22.onToggleMicMute,
            onStartRecord = _ref22.onStartRecord,
            onPauseResume = _ref22.onPauseResume,
            onStopRecord = _ref22.onStopRecord,
            cameraConfig = _ref22.cameraConfig,
            onToggleCamera = _ref22.onToggleCamera,
            onUpdateCameraConfig = _ref22.onUpdateCameraConfig,
            onSwitchCameraFacing = _ref22.onSwitchCameraFacing,
            onOpenVideosLibrary = _ref22.onOpenVideosLibrary,
            videosCount = _ref22.videosCount,
            cleanRecordMode = _ref22.cleanRecordMode,
            onToggleCleanRecordMode = _ref22.onToggleCleanRecordMode,
            onOpenPptxImport = _ref22.onOpenPptxImport;
          var _navigator$mediaDevic;
          if (!open) return null;
          var canDisplayMedia = typeof navigator !== "undefined" && Boolean((_navigator$mediaDevic = navigator.mediaDevices) === null || _navigator$mediaDevic === void 0 ? void 0 : _navigator$mediaDevic.getDisplayMedia);
          return /* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
            dir: "rtl",
            className: "fixed bottom-4 left-4 z-50 w-[348px] max-w-[94vw] max-h-[86vh] overflow-y-auto studio-scroll rounded-2xl bg-white/95 dark:bg-[#111a2e]/95 backdrop-blur-md border border-slate-200 dark:border-slate-700 shadow-2xl p-4 text-slate-900 dark:text-slate-100 space-y-3.5",
            children: [/* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
              className: "flex items-center justify-between",
              children: [/* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
                className: "flex items-center gap-2",
                children: [isRecording && /* @__PURE__ */(0, import_jsx_runtime.jsx)("span", {
                  className: "w-2.5 h-2.5 rounded-full ".concat(isPaused ? "bg-amber-500" : "bg-red-500 animate-pulse")
                }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("span", {
                  className: "text-sm font-extrabold font-display",
                  children: "استوديو تسجيل الدرس (16:9)"
                })]
              }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("button", {
                type: "button",
                onClick: onClose,
                className: "p-1 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-800 cursor-pointer",
                title: "تصغير لوحة التسجيل",
                children: /* @__PURE__ */(0, import_jsx_runtime.jsx)(X, {
                  className: "w-4 h-4"
                })
              })]
            }), /* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
              className: "flex items-center justify-between px-3 py-2 rounded-xl bg-slate-100 dark:bg-[#0b1220] border border-slate-200 dark:border-slate-800",
              children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)("span", {
                className: "text-xs font-semibold text-slate-500 dark:text-slate-400",
                children: isRecording ? isPaused ? "التسجيل متوقف مؤقتاً" : "جاري التسجيل الآن" : "جاهز للتسجيل"
              }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("span", {
                className: "font-mono tabular-nums text-lg font-bold text-amber-500",
                children: fmt(elapsedSec)
              })]
            }), /* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
              className: "flex items-center gap-2",
              children: [!isRecording ? /* @__PURE__ */(0, import_jsx_runtime.jsxs)("button", {
                type: "button",
                onClick: onStartRecord,
                className: "flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs font-extrabold cursor-pointer transition-colors",
                children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)(CircleDot, {
                  className: "w-4 h-4"
                }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("span", {
                  children: countdownSec === 0 ? "بدء التسجيل فوراً" : "\u0628\u062F\u0621 \u0627\u0644\u062A\u0633\u062C\u064A\u0644 (".concat(countdownSec, " \u062B)")
                })]
              }) : /* @__PURE__ */(0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, {
                children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)("button", {
                  type: "button",
                  onClick: onPauseResume,
                  className: "flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-extrabold cursor-pointer",
                  children: isPaused ? /* @__PURE__ */(0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, {
                    children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)(Play, {
                      className: "w-4 h-4"
                    }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("span", {
                      children: "استكمال"
                    })]
                  }) : /* @__PURE__ */(0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, {
                    children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)(Pause, {
                      className: "w-4 h-4"
                    }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("span", {
                      children: "إيقاف مؤقت"
                    })]
                  })
                }), /* @__PURE__ */(0, import_jsx_runtime.jsxs)("button", {
                  type: "button",
                  onClick: onStopRecord,
                  className: "flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-extrabold cursor-pointer",
                  children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)(Square, {
                    className: "w-4 h-4 fill-current text-red-400"
                  }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("span", {
                    children: "إنهاء وحفظ"
                  })]
                })]
              }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("button", {
                type: "button",
                onClick: onToggleMicMute,
                className: "p-2.5 rounded-xl border cursor-pointer ".concat(micMuted ? "bg-red-500/15 border-red-500/50 text-red-500" : "bg-slate-100 dark:bg-slate-800 border-slate-300 dark:border-slate-700 text-sky-500"),
                title: micMuted ? "إلغاء كتم الميكروفون" : "كتم الميكروفون",
                children: micMuted ? /* @__PURE__ */(0, import_jsx_runtime.jsx)(MicOff, {
                  className: "w-4 h-4"
                }) : /* @__PURE__ */(0, import_jsx_runtime.jsx)(Mic, {
                  className: "w-4 h-4"
                })
              })]
            }), /* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
              className: "flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-xs",
              children: [/* @__PURE__ */(0, import_jsx_runtime.jsxs)("span", {
                className: "flex items-center gap-1.5 font-semibold",
                children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)(Timer, {
                  className: "w-3.5 h-3.5 text-amber-500"
                }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("span", {
                  children: "مؤقت بدء التسجيل"
                })]
              }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("div", {
                className: "flex items-center gap-1",
                children: [0, 3, 5].map(function (sec) {
                  return /* @__PURE__ */(0, import_jsx_runtime.jsx)("button", {
                    type: "button",
                    disabled: isRecording,
                    onClick: function onClick() {
                      return onChangeCountdownSec(sec);
                    },
                    className: "px-2 py-1 rounded-lg text-[11px] font-bold cursor-pointer disabled:opacity-50 ".concat(countdownSec === sec ? "bg-amber-500 text-slate-950" : "bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300"),
                    children: sec === 0 ? "فوري" : "".concat(sec, "\u062B")
                  }, sec);
                })
              })]
            }), /* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
              className: "grid grid-cols-2 gap-2 text-xs",
              children: [/* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
                children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)("label", {
                  className: "block text-[11px] text-slate-500 dark:text-slate-400 mb-1",
                  children: "مصدر الفيديو"
                }), /* @__PURE__ */(0, import_jsx_runtime.jsxs)("select", {
                  disabled: isRecording,
                  value: recordSource,
                  onChange: function onChange(e) {
                    return onChangeRecordSource(e.target.value);
                  },
                  className: "w-full rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 px-2 py-1.5 text-xs disabled:opacity-50 cursor-pointer",
                  children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)("option", {
                    value: "board",
                    children: "السبورة + الكاميرا (للتّابلت)"
                  }), canDisplayMedia && /* @__PURE__ */(0, import_jsx_runtime.jsx)("option", {
                    value: "screen",
                    children: "تسجيل الشاشة الكاملة"
                  })]
                })]
              }), /* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
                children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)("label", {
                  className: "block text-[11px] text-slate-500 dark:text-slate-400 mb-1",
                  children: "جودة التصدير (16:9)"
                }), /* @__PURE__ */(0, import_jsx_runtime.jsxs)("select", {
                  disabled: isRecording,
                  value: quality,
                  onChange: function onChange(e) {
                    return onChangeQuality(e.target.value);
                  },
                  className: "w-full rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 px-2 py-1.5 text-xs font-mono disabled:opacity-50 cursor-pointer",
                  children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)("option", {
                    value: "720p",
                    children: "720p HD"
                  }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("option", {
                    value: "1080p",
                    children: "1080p Full HD"
                  })]
                })]
              })]
            }), /* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
              className: "space-y-1.5 text-xs",
              children: [/* @__PURE__ */(0, import_jsx_runtime.jsxs)("label", {
                className: "flex items-center justify-between px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer",
                children: [/* @__PURE__ */(0, import_jsx_runtime.jsxs)("span", {
                  className: "flex items-center gap-1.5 font-semibold",
                  children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)(EyeOff, {
                    className: "w-3.5 h-3.5 text-sky-500"
                  }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("span", {
                    children: "شريط القلم الحر (مخفي عن الفيديو)"
                  })]
                }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("input", {
                  type: "checkbox",
                  checked: cleanRecordMode,
                  onChange: onToggleCleanRecordMode,
                  className: "accent-amber-500 w-4 h-4"
                })]
              }), !isRecording && /* @__PURE__ */(0, import_jsx_runtime.jsxs)("button", {
                type: "button",
                onClick: onOpenPptxImport,
                className: "w-full flex items-center justify-center gap-2 py-2 rounded-xl bg-sky-600/15 hover:bg-sky-600 hover:text-white text-sky-600 dark:text-sky-400 font-bold cursor-pointer transition-colors",
                children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)(Presentation, {
                  className: "w-4 h-4"
                }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("span", {
                  children: "استيراد شرائح PowerPoint للتسجيل"
                })]
              })]
            }), /* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
              className: "pt-2 border-t border-slate-200 dark:border-slate-800 space-y-2",
              children: [/* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
                className: "flex items-center justify-between",
                children: [/* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
                  children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)("span", {
                    className: "text-xs font-bold block",
                    children: "كاميرا المعلم"
                  }), cameraConfig.active && /* @__PURE__ */(0, import_jsx_runtime.jsx)("span", {
                    className: "text-[10px] text-slate-500 dark:text-slate-400",
                    children: "اسحب إطار الكاميرا بالسبورة لوضعه في أي مكان"
                  })]
                }), /* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
                  className: "flex items-center gap-1.5",
                  children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)("button", {
                    type: "button",
                    onClick: onToggleCamera,
                    className: "flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer ".concat(cameraConfig.active ? "bg-sky-600 text-white" : "bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300"),
                    children: cameraConfig.active ? /* @__PURE__ */(0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, {
                      children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)(Video, {
                        className: "w-3.5 h-3.5"
                      }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("span", {
                        children: "مفعّلة"
                      })]
                    }) : /* @__PURE__ */(0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, {
                      children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)(VideoOff, {
                        className: "w-3.5 h-3.5"
                      }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("span", {
                        children: "تشغيل"
                      })]
                    })
                  }), cameraConfig.active && /* @__PURE__ */(0, import_jsx_runtime.jsx)("button", {
                    type: "button",
                    onClick: onSwitchCameraFacing,
                    className: "p-1.5 rounded-lg bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 cursor-pointer",
                    title: "تبديل الكاميرا الأمامية / الخلفية",
                    children: /* @__PURE__ */(0, import_jsx_runtime.jsx)(RefreshCw, {
                      className: "w-3.5 h-3.5"
                    })
                  })]
                })]
              }), cameraConfig.active && /* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
                className: "flex items-center justify-between gap-1.5 text-[11px]",
                children: [/* @__PURE__ */(0, import_jsx_runtime.jsxs)("button", {
                  type: "button",
                  onClick: function onClick() {
                    var order = ["bottom-left", "bottom-right", "top-left", "top-right"];
                    onUpdateCameraConfig({
                      corner: order[(order.indexOf(cameraConfig.corner) + 1) % order.length],
                      xPct: void 0,
                      yPct: void 0
                    });
                  },
                  className: "flex items-center gap-1 px-2 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 cursor-pointer",
                  children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)(Maximize2, {
                    className: "w-3 h-3"
                  }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("span", {
                    children: "تغيير الزاوية"
                  })]
                }), /* @__PURE__ */(0, import_jsx_runtime.jsxs)("button", {
                  type: "button",
                  onClick: function onClick() {
                    return onUpdateCameraConfig({
                      shape: cameraConfig.shape === "rect" ? "circle" : "rect"
                    });
                  },
                  className: "flex items-center gap-1 px-2 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 cursor-pointer",
                  children: [cameraConfig.shape === "rect" ? /* @__PURE__ */(0, import_jsx_runtime.jsx)(Circle, {
                    className: "w-3 h-3"
                  }) : /* @__PURE__ */(0, import_jsx_runtime.jsx)(RectangleHorizontal, {
                    className: "w-3 h-3"
                  }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("span", {
                    children: cameraConfig.shape === "rect" ? "دائري" : "مستطيل"
                  })]
                }), /* @__PURE__ */(0, import_jsx_runtime.jsxs)("button", {
                  type: "button",
                  onClick: function onClick() {
                    var sizes = ["sm", "md", "lg"];
                    onUpdateCameraConfig({
                      size: sizes[(sizes.indexOf(cameraConfig.size) + 1) % sizes.length]
                    });
                  },
                  className: "px-2 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 cursor-pointer",
                  children: ["الحجم: ", cameraConfig.size === "sm" ? "صغير" : cameraConfig.size === "md" ? "وسط" : "كبير"]
                })]
              })]
            }), /* @__PURE__ */(0, import_jsx_runtime.jsxs)("button", {
              type: "button",
              onClick: onOpenVideosLibrary,
              className: "w-full flex items-center justify-between px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800/90 hover:bg-slate-200 dark:hover:bg-slate-800 text-xs font-bold cursor-pointer transition-colors",
              children: [/* @__PURE__ */(0, import_jsx_runtime.jsxs)("span", {
                className: "flex items-center gap-2",
                children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)(Film, {
                  className: "w-4 h-4 text-amber-500"
                }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("span", {
                  children: "استوديو الفيديو والتصدير للنشر"
                })]
              }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("span", {
                className: "font-mono tabular-nums text-sky-500",
                children: videosCount
              })]
            })]
          });
        }; // src/components/tools/TeacherGadgets.tsx
        TeacherGadgets = function TeacherGadgets(_ref23) {
          var showTimer = _ref23.showTimer,
            onCloseTimer = _ref23.onCloseTimer,
            showCalc = _ref23.showCalc,
            onCloseCalc = _ref23.onCloseCalc;
          var _ref24 = (0, import_react.useState)("countdown"),
            _ref25 = _slicedToArray(_ref24, 2),
            mode = _ref25[0],
            setMode = _ref25[1];
          var _ref26 = (0, import_react.useState)(300),
            _ref27 = _slicedToArray(_ref26, 2),
            seconds = _ref27[0],
            setSeconds = _ref27[1];
          var _ref28 = (0, import_react.useState)(false),
            _ref29 = _slicedToArray(_ref28, 2),
            running = _ref29[0],
            setRunning = _ref29[1];
          (0, import_react.useEffect)(function () {
            if (!running) return;
            var id = setInterval(function () {
              setSeconds(function (s) {
                if (mode === "countdown") {
                  if (s <= 1) {
                    setRunning(false);
                    return 0;
                  }
                  return s - 1;
                }
                return s + 1;
              });
            }, 1e3);
            return function () {
              return clearInterval(id);
            };
          }, [running, mode]);
          var mins = Math.floor(seconds / 60).toString().padStart(2, "0");
          var secs = (seconds % 60).toString().padStart(2, "0");
          var _ref30 = (0, import_react.useState)("0"),
            _ref31 = _slicedToArray(_ref30, 2),
            expr = _ref31[0],
            setExpr = _ref31[1];
          var pressCalc = function pressCalc(val) {
            if (val === "C") {
              setExpr("0");
              return;
            }
            if (val === "⌫") {
              setExpr(function (prev) {
                return prev.length <= 1 ? "0" : prev.slice(0, -1);
              });
              return;
            }
            if (val === "=") {
              try {
                var sanitized = expr.replace(/×/g, "*").replace(/÷/g, "/").replace(/π/g, String(Math.PI)).replace(/√\(/g, "Math.sqrt(");
                if (/^[0-9+\-*/().\sMathsqrtPI]+$/.test(sanitized)) {
                  var res = new Function("return (".concat(sanitized, ");"))();
                  if (typeof res === "number" && Number.isFinite(res)) setExpr(String(Number(res.toFixed(6))));else setExpr("خطأ");
                }
              } catch (_unused) {
                setExpr("خطأ");
              }
              return;
            }
            setExpr(function (prev) {
              return prev === "0" || prev === "خطأ" ? val : prev + val;
            });
          };
          return /* @__PURE__ */(0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, {
            children: [showTimer && /* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
              dir: "rtl",
              className: "fixed top-20 left-4 z-45 w-64 rounded-2xl bg-white/95 dark:bg-[#111a2e]/95 backdrop-blur-md border border-slate-200 dark:border-slate-700 shadow-2xl p-3.5 text-slate-900 dark:text-slate-100",
              children: [/* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
                className: "flex items-center justify-between mb-2",
                children: [/* @__PURE__ */(0, import_jsx_runtime.jsxs)("span", {
                  className: "flex items-center gap-1.5 text-xs font-bold",
                  children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)(Clock, {
                    className: "w-4 h-4 text-amber-500"
                  }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("span", {
                    children: "مؤقت الحصة"
                  })]
                }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("button", {
                  type: "button",
                  onClick: onCloseTimer,
                  className: "p-1 rounded hover:bg-slate-200 dark:hover:bg-slate-800 cursor-pointer",
                  children: /* @__PURE__ */(0, import_jsx_runtime.jsx)(X, {
                    className: "w-3.5 h-3.5"
                  })
                })]
              }), /* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
                className: "flex gap-1 p-1 rounded-lg bg-slate-100 dark:bg-slate-800 mb-2 text-[11px] font-bold",
                children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)("button", {
                  type: "button",
                  onClick: function onClick() {
                    setRunning(false);
                    setMode("countdown");
                    setSeconds(300);
                  },
                  className: "flex-1 py-1 rounded-md cursor-pointer ".concat(mode === "countdown" ? "bg-white dark:bg-slate-700 shadow-xs" : "text-slate-500"),
                  children: "مؤقت تنازلي"
                }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("button", {
                  type: "button",
                  onClick: function onClick() {
                    setRunning(false);
                    setMode("stopwatch");
                    setSeconds(0);
                  },
                  className: "flex-1 py-1 rounded-md cursor-pointer ".concat(mode === "stopwatch" ? "bg-white dark:bg-slate-700 shadow-xs" : "text-slate-500"),
                  children: "ساعة إيقاف"
                })]
              }), /* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
                className: "text-center font-mono tabular-nums text-3xl font-extrabold py-2 text-amber-500",
                children: [mins, ":", secs]
              }), mode === "countdown" && !running && /* @__PURE__ */(0, import_jsx_runtime.jsx)("div", {
                className: "flex items-center justify-center gap-1.5 mb-2.5 text-[11px]",
                children: [1, 3, 5, 10].map(function (m) {
                  return /* @__PURE__ */(0, import_jsx_runtime.jsxs)("button", {
                    type: "button",
                    onClick: function onClick() {
                      return setSeconds(m * 60);
                    },
                    className: "px-2 py-0.5 rounded bg-slate-200 dark:bg-slate-800 hover:bg-sky-600 hover:text-white cursor-pointer",
                    children: [m, " د"]
                  }, m);
                })
              }), /* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
                className: "flex items-center gap-2",
                children: [/* @__PURE__ */(0, import_jsx_runtime.jsxs)("button", {
                  type: "button",
                  onClick: function onClick() {
                    return setRunning(function (r) {
                      return !r;
                    });
                  },
                  className: "flex-1 flex items-center justify-center gap-1 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-extrabold cursor-pointer",
                  children: [running ? /* @__PURE__ */(0, import_jsx_runtime.jsx)(Pause, {
                    className: "w-3.5 h-3.5"
                  }) : /* @__PURE__ */(0, import_jsx_runtime.jsx)(Play, {
                    className: "w-3.5 h-3.5"
                  }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("span", {
                    children: running ? "إيقاف" : "بدء"
                  })]
                }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("button", {
                  type: "button",
                  onClick: function onClick() {
                    setRunning(false);
                    setSeconds(mode === "countdown" ? 300 : 0);
                  },
                  className: "p-2 rounded-xl bg-slate-200 dark:bg-slate-800 cursor-pointer",
                  children: /* @__PURE__ */(0, import_jsx_runtime.jsx)(RotateCcw, {
                    className: "w-3.5 h-3.5"
                  })
                })]
              })]
            }), showCalc && /* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
              dir: "rtl",
              className: "fixed top-20 right-4 z-45 w-64 rounded-2xl bg-white/95 dark:bg-[#111a2e]/95 backdrop-blur-md border border-slate-200 dark:border-slate-700 shadow-2xl p-3.5 text-slate-900 dark:text-slate-100",
              children: [/* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
                className: "flex items-center justify-between mb-2",
                children: [/* @__PURE__ */(0, import_jsx_runtime.jsxs)("span", {
                  className: "flex items-center gap-1.5 text-xs font-bold",
                  children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)(Calculator, {
                    className: "w-4 h-4 text-sky-500"
                  }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("span", {
                    children: "آلة حاسبة سريعة"
                  })]
                }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("button", {
                  type: "button",
                  onClick: onCloseCalc,
                  className: "p-1 rounded hover:bg-slate-200 dark:hover:bg-slate-800 cursor-pointer",
                  children: /* @__PURE__ */(0, import_jsx_runtime.jsx)(X, {
                    className: "w-3.5 h-3.5"
                  })
                })]
              }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("div", {
                dir: "ltr",
                className: "rounded-xl bg-slate-100 dark:bg-[#0b1220] border border-slate-200 dark:border-slate-800 px-3 py-2 text-right font-mono tabular-nums text-lg font-bold mb-2.5 truncate",
                children: expr
              }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("div", {
                dir: "ltr",
                className: "grid grid-cols-4 gap-1.5 text-sm font-mono font-bold",
                children: ["C", "(", ")", "÷", "7", "8", "9", "×", "4", "5", "6", "-", "1", "2", "3", "+", "0", ".", "⌫", "="].map(function (k) {
                  return /* @__PURE__ */(0, import_jsx_runtime.jsx)("button", {
                    type: "button",
                    onClick: function onClick() {
                      return pressCalc(k);
                    },
                    className: "h-9 rounded-lg cursor-pointer transition-colors ".concat(k === "=" ? "bg-amber-500 hover:bg-amber-400 text-slate-950" : ["÷", "×", "-", "+"].includes(k) ? "bg-sky-600/15 text-sky-500 hover:bg-sky-600 hover:text-white" : k === "C" ? "bg-red-500/15 text-red-500 hover:bg-red-600 hover:text-white" : "bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700"),
                    children: k
                  }, k);
                })
              })]
            })]
          });
        }; // src/components/board/BoardWorkspace.tsx
        PdfImportModal = import_react.lazy(function () {
          return __vitePreload(function () {
            return _context.import("./PdfImportModal-legacy-CE7U6y3d.js").then(function (m) {
              return {
                default: m.PdfImportModal
              };
            });
          }, void 0);
        });
        PptxImportModal = import_react.lazy(function () {
          return __vitePreload(function () {
            return _context.import("./PptxImportModal-legacy-vd0CZMf_.js").then(function (m) {
              return {
                default: m.PptxImportModal
              };
            });
          }, void 0);
        });
        PEN_COLORS = ["#0f172a", "#0284c7", "#dc2626", "#059669", "#d97706", "#7c3aed", "#ffffff"];
        DOCK_COLORS = ["#dc2626", "#0284c7", "#d97706", "#059669", "#7c3aed", "#0f172a", "#ffffff"];
        DOCK_WIDTHS = [2, 5, 9, 14];
        MATH_PALETTE_SYMBOLS = ["÷", "×", "=", "≠", "≈", "±", "²", "³", "√", "π", "°", "∠", "△", "⊥", "∥", "≅", "∼", "½", "sin", "cos", "tan", "α", "θ", "(", ")", ":", "→"];
        GEOMETRY_CATALOG = [{
          kind: "line",
          label: "خط مستقيم"
        }, {
          kind: "segment",
          label: "قطعة مستقيمة"
        }, {
          kind: "ray",
          label: "نصف مستقيم (شعاع)"
        }, {
          kind: "arrow",
          label: "سهم"
        }, {
          kind: "doubleArrow",
          label: "سهمين"
        }, {
          kind: "triangle",
          label: "مثلث حر الرؤوس"
        }, {
          kind: "rightTriangle",
          label: "مثلث قائم"
        }, {
          kind: "square",
          label: "مربع"
        }, {
          kind: "rect",
          label: "مستطيل"
        }, {
          kind: "parallelogram",
          label: "متوازي أضلاع"
        }, {
          kind: "rhombus",
          label: "معين"
        }, {
          kind: "trapezoid",
          label: "شبه منحرف"
        }, {
          kind: "circle",
          label: "دائرة (مركز/قطر/مماس)"
        }, {
          kind: "arc",
          label: "قوس"
        }, {
          kind: "polygon",
          label: "مضلع منتظم"
        }];
        BACKGROUNDS = [{
          id: "white",
          label: "بيضاء"
        }, {
          id: "grid",
          label: "مربعات"
        }, {
          id: "lined",
          label: "خطوط"
        }, {
          id: "dots",
          label: "نقاط"
        }, {
          id: "geometry",
          label: "هندسية"
        }, {
          id: "dark",
          label: "سبورة داكنة"
        }];
        _export("BoardWorkspace", BoardWorkspace = function BoardWorkspace(_ref32) {
          var project = _ref32.project,
            settings = _ref32.settings,
            media = _ref32.media,
            videosCount = _ref32.videosCount,
            onUpdateProject = _ref32.onUpdateProject,
            onBackHome = _ref32.onBackHome,
            onAddMedia = _ref32.onAddMedia,
            onDeleteMedia = _ref32.onDeleteMedia,
            onSaveVideo = _ref32.onSaveVideo,
            onOpenVideosLibrary = _ref32.onOpenVideosLibrary,
            onToggleTheme = _ref32.onToggleTheme,
            onCreateProjectFromPptx = _ref32.onCreateProjectFromPptx,
            onToast = _ref32.onToast;
          var _revealStepByPage$pag, _BACKGROUNDS$find, _equationModal$color, _equationModal$size, _equationModal$bgColo;
          var viewportRef = (0, import_react.useRef)(null);
          var inkCanvasRef = (0, import_react.useRef)(null);
          var laserCanvasRef = (0, import_react.useRef)(null);
          var imageUploadRef = (0, import_react.useRef)(null);
          var camVideoRef = (0, import_react.useRef)(null);
          var _ref33 = (0, import_react.useState)("pen"),
            _ref34 = _slicedToArray(_ref33, 2),
            tool = _ref34[0],
            setTool = _ref34[1];
          var _ref35 = (0, import_react.useState)(settings.defaultPenColor),
            _ref36 = _slicedToArray(_ref35, 2),
            color = _ref36[0],
            setColor = _ref36[1];
          var _ref37 = (0, import_react.useState)(settings.defaultPenWidth),
            _ref38 = _slicedToArray(_ref37, 2),
            penWidth = _ref38[0],
            setPenWidth = _ref38[1];
          var _ref39 = (0, import_react.useState)(22),
            _ref40 = _slicedToArray(_ref39, 2),
            eraserSize = _ref40[0],
            setEraserSize = _ref40[1];
          var _ref41 = (0, import_react.useState)(settings.highlighterOpacity),
            _ref42 = _slicedToArray(_ref41, 2),
            highlighterOpacity = _ref42[0],
            setHighlighterOpacity = _ref42[1];
          var _ref43 = (0, import_react.useState)([]),
            _ref44 = _slicedToArray(_ref43, 2),
            selectedIds = _ref44[0],
            setSelectedIds = _ref44[1];
          var _ref45 = (0, import_react.useState)(null),
            _ref46 = _slicedToArray(_ref45, 2),
            selectedStrokeId = _ref46[0],
            setSelectedStrokeId = _ref46[1];
          var _ref47 = (0, import_react.useState)([]),
            _ref48 = _slicedToArray(_ref47, 2),
            clipboardElements = _ref48[0],
            setClipboardElements = _ref48[1];
          var _ref49 = (0, import_react.useState)(null),
            _ref50 = _slicedToArray(_ref49, 2),
            editingTextId = _ref50[0],
            setEditingTextId = _ref50[1];
          var _ref51 = (0, import_react.useState)([]),
            _ref52 = _slicedToArray(_ref51, 2),
            undoStack = _ref52[0],
            setUndoStack = _ref52[1];
          var _ref53 = (0, import_react.useState)([]),
            _ref54 = _slicedToArray(_ref53, 2),
            redoStack = _ref54[0],
            setRedoStack = _ref54[1];
          var _ref55 = (0, import_react.useState)(false),
            _ref56 = _slicedToArray(_ref55, 2),
            pagesPanelOpen = _ref56[0],
            setPagesPanelOpen = _ref56[1];
          var _ref57 = (0, import_react.useState)(false),
            _ref58 = _slicedToArray(_ref57, 2),
            shapesMenuOpen = _ref58[0],
            setShapesMenuOpen = _ref58[1];
          var _ref59 = (0, import_react.useState)(false),
            _ref60 = _slicedToArray(_ref59, 2),
            bgMenuOpen = _ref60[0],
            setBgMenuOpen = _ref60[1];
          var _ref61 = (0, import_react.useState)(false),
            _ref62 = _slicedToArray(_ref61, 2),
            exportMenuOpen = _ref62[0],
            setExportMenuOpen = _ref62[1];
          var _ref63 = (0, import_react.useState)(false),
            _ref64 = _slicedToArray(_ref63, 2),
            clearConfirmOpen = _ref64[0],
            setClearConfirmOpen = _ref64[1];
          var _ref65 = (0, import_react.useState)({
              open: false
            }),
            _ref66 = _slicedToArray(_ref65, 2),
            equationModal = _ref66[0],
            setEquationModal = _ref66[1];
          var _ref67 = (0, import_react.useState)(false),
            _ref68 = _slicedToArray(_ref67, 2),
            pdfModalOpen = _ref68[0],
            setPdfModalOpen = _ref68[1];
          var _ref69 = (0, import_react.useState)(false),
            _ref70 = _slicedToArray(_ref69, 2),
            pptxModalOpen = _ref70[0],
            setPptxModalOpen = _ref70[1];
          var _ref71 = (0, import_react.useState)(false),
            _ref72 = _slicedToArray(_ref71, 2),
            mediaModalOpen = _ref72[0],
            setMediaModalOpen = _ref72[1];
          var _ref73 = (0, import_react.useState)(true),
            _ref74 = _slicedToArray(_ref73, 2),
            slideStripOpen = _ref74[0],
            setSlideStripOpen = _ref74[1];
          var _ref75 = (0, import_react.useState)(false),
            _ref76 = _slicedToArray(_ref75, 2),
            mathPaletteOpen = _ref76[0],
            setMathPaletteOpen = _ref76[1];
          var _ref77 = (0, import_react.useState)(true),
            _ref78 = _slicedToArray(_ref77, 2),
            stepRevealActive = _ref78[0],
            setStepRevealActive = _ref78[1];
          var _ref79 = (0, import_react.useState)({}),
            _ref80 = _slicedToArray(_ref79, 2),
            revealStepByPage = _ref80[0],
            setRevealStepByPage = _ref80[1];
          var _ref81 = (0, import_react.useState)(false),
            _ref82 = _slicedToArray(_ref81, 2),
            curtainActive = _ref82[0],
            setCurtainActive = _ref82[1];
          var _ref83 = (0, import_react.useState)(25),
            _ref84 = _slicedToArray(_ref83, 2),
            curtainPercent = _ref84[0],
            setCurtainPercent = _ref84[1];
          var curtainDragRef = (0, import_react.useRef)(false);
          var _ref85 = (0, import_react.useState)(false),
            _ref86 = _slicedToArray(_ref85, 2),
            presentationMode = _ref86[0],
            setPresentationMode = _ref86[1];
          var _ref87 = (0, import_react.useState)(false),
            _ref88 = _slicedToArray(_ref87, 2),
            hideControlsInPresent = _ref88[0],
            setHideControlsInPresent = _ref88[1];
          var _ref89 = (0, import_react.useState)(true),
            _ref90 = _slicedToArray(_ref89, 2),
            cleanRecordMode = _ref90[0],
            setCleanRecordMode = _ref90[1];
          var _ref91 = (0, import_react.useState)({
              visible: false,
              x: 240,
              y: 260,
              rotation: 0,
              scale: 1
            }),
            _ref92 = _slicedToArray(_ref91, 2),
            ruler = _ref92[0],
            setRuler = _ref92[1];
          var _ref93 = (0, import_react.useState)({
              visible: false,
              x: 420,
              y: 220,
              rotation: 0,
              scale: 1
            }),
            _ref94 = _slicedToArray(_ref93, 2),
            protractor = _ref94[0],
            setProtractor = _ref94[1];
          var _ref95 = (0, import_react.useState)(false),
            _ref96 = _slicedToArray(_ref95, 2),
            showTimer = _ref96[0],
            setShowTimer = _ref96[1];
          var _ref97 = (0, import_react.useState)(false),
            _ref98 = _slicedToArray(_ref97, 2),
            showCalc = _ref98[0],
            setShowCalc = _ref98[1];
          var _ref99 = (0, import_react.useState)(false),
            _ref100 = _slicedToArray(_ref99, 2),
            recPanelOpen = _ref100[0],
            setRecPanelOpen = _ref100[1];
          var _ref101 = (0, import_react.useState)("board"),
            _ref102 = _slicedToArray(_ref101, 2),
            recordSource = _ref102[0],
            setRecordSource = _ref102[1];
          var _ref103 = (0, import_react.useState)("720p"),
            _ref104 = _slicedToArray(_ref103, 2),
            recQuality = _ref104[0],
            setRecQuality = _ref104[1];
          var _ref105 = (0, import_react.useState)(false),
            _ref106 = _slicedToArray(_ref105, 2),
            isRecording = _ref106[0],
            setIsRecording = _ref106[1];
          var _ref107 = (0, import_react.useState)(false),
            _ref108 = _slicedToArray(_ref107, 2),
            isPaused = _ref108[0],
            setIsPaused = _ref108[1];
          var _ref109 = (0, import_react.useState)(0),
            _ref110 = _slicedToArray(_ref109, 2),
            recSeconds = _ref110[0],
            setRecSeconds = _ref110[1];
          var _ref111 = (0, import_react.useState)(null),
            _ref112 = _slicedToArray(_ref111, 2),
            recCountdown = _ref112[0],
            setRecCountdown = _ref112[1];
          var _ref113 = (0, import_react.useState)(0),
            _ref114 = _slicedToArray(_ref113, 2),
            recCountdownSec = _ref114[0],
            setRecCountdownSec = _ref114[1];
          var _ref115 = (0, import_react.useState)(false),
            _ref116 = _slicedToArray(_ref115, 2),
            micMuted = _ref116[0],
            setMicMuted = _ref116[1];
          var _ref117 = (0, import_react.useState)(null),
            _ref118 = _slicedToArray(_ref117, 2),
            cameraStream = _ref118[0],
            setCameraStream = _ref118[1];
          var _ref119 = (0, import_react.useState)({
              active: false,
              facing: "user",
              corner: "bottom-left",
              shape: "rect",
              size: "md",
              mirrored: true
            }),
            _ref120 = _slicedToArray(_ref119, 2),
            cameraConfig = _ref120[0],
            setCameraConfig = _ref120[1];
          var _ref121 = (0, import_react.useState)(null),
            _ref122 = _slicedToArray(_ref121, 2),
            dockPos = _ref122[0],
            setDockPos = _ref122[1];
          var dockRef = (0, import_react.useRef)(null);
          var camPipRef = (0, import_react.useRef)(null);
          var activeStrokeRef = (0, import_react.useRef)(null);
          var inkRafRef = (0, import_react.useRef)(0);
          var isPanningRef = (0, import_react.useRef)(false);
          var panStartRef = (0, import_react.useRef)({
            clientX: 0,
            clientY: 0,
            vx: 0,
            vy: 0
          });
          var activePointersRef = (0, import_react.useRef)(/* @__PURE__ */new Map());
          var pinchStartRef = (0, import_react.useRef)(null);
          var spaceDownRef = (0, import_react.useRef)(false);
          var laserPointsRef = (0, import_react.useRef)([]);
          var isLaserDownRef = (0, import_react.useRef)(false);
          var startLaserLoopRef = (0, import_react.useRef)(function () {});
          var focusedTextElRef = (0, import_react.useRef)(null);
          var mediaRecorderRef = (0, import_react.useRef)(null);
          var recChunksRef = (0, import_react.useRef)([]);
          var recTracksRef = (0, import_react.useRef)([]);
          var recTimerRef = (0, import_react.useRef)(null);
          var recRafRef = (0, import_react.useRef)(0);
          var recElapsedRef = (0, import_react.useRef)(0);
          var micTrackRef = (0, import_react.useRef)(null);
          var recCountdownCancelRef = (0, import_react.useRef)(false);
          var wakeLockRef = (0, import_react.useRef)(null);
          var _ref123 = (0, import_react.useState)(false),
            _ref124 = _slicedToArray(_ref123, 2),
            pdfExportOpen = _ref124[0],
            setPdfExportOpen = _ref124[1];
          var _ref125 = (0, import_react.useState)("all"),
            _ref126 = _slicedToArray(_ref125, 2),
            pdfScope = _ref126[0],
            setPdfScope = _ref126[1];
          var _ref127 = (0, import_react.useState)("landscape"),
            _ref128 = _slicedToArray(_ref127, 2),
            pdfOrientation = _ref128[0],
            setPdfOrientation = _ref128[1];
          var _ref129 = (0, import_react.useState)("16x9"),
            _ref130 = _slicedToArray(_ref129, 2),
            pdfFormat = _ref130[0],
            setPdfFormat = _ref130[1];
          var _ref131 = (0, import_react.useState)(false),
            _ref132 = _slicedToArray(_ref131, 2),
            pptxExportOpen = _ref132[0],
            setPptxExportOpen = _ref132[1];
          var _ref133 = (0, import_react.useState)("all"),
            _ref134 = _slicedToArray(_ref133, 2),
            pptxScope = _ref134[0],
            setPptxScope = _ref134[1];
          var activePageIdx = Math.min(project.activePageIndex, Math.max(0, project.pages.length - 1));
          var page = project.pages[activePageIdx];
          var projectRef = (0, import_react.useRef)(project);
          projectRef.current = project;
          var stepRevealActiveRef = (0, import_react.useRef)(stepRevealActive);
          stepRevealActiveRef.current = stepRevealActive;
          var revealStepByPageRef = (0, import_react.useRef)(revealStepByPage);
          revealStepByPageRef.current = revealStepByPage;
          var curtainActiveRef = (0, import_react.useRef)(curtainActive);
          curtainActiveRef.current = curtainActive;
          var curtainPercentRef = (0, import_react.useRef)(curtainPercent);
          curtainPercentRef.current = curtainPercent;
          var isPausedRef = (0, import_react.useRef)(isPaused);
          isPausedRef.current = isPaused;
          var cameraConfigRef = (0, import_react.useRef)(cameraConfig);
          cameraConfigRef.current = cameraConfig;
          var imgCacheRef = (0, import_react.useRef)(/* @__PURE__ */new Map());
          var pageMaxStep = (0, import_react.useMemo)(function () {
            return page.elements.reduce(function (m, el) {
              return Math.max(m, el.step || 0);
            }, 0);
          }, [page.elements]);
          var currentRevealStep = (_revealStepByPage$pag = revealStepByPage[page.id]) !== null && _revealStepByPage$pag !== void 0 ? _revealStepByPage$pag : 0;
          var setCurrentPageRevealStep = (0, import_react.useCallback)(function (nextStep) {
            var clamped = Math.max(0, Math.min(pageMaxStep, nextStep));
            setRevealStepByPage(function (prev) {
              return _objectSpread2(_objectSpread2({}, prev), {}, _defineProperty({}, page.id, clamped));
            });
          }, [page.id, pageMaxStep]);
          (0, import_react.useEffect)(function () {
            var t = setTimeout(/*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee() {
              var thumb;
              return _regenerator().w(function (_context2) {
                while (1) switch (_context2.n) {
                  case 0:
                    if (page) {
                      _context2.n = 1;
                      break;
                    }
                    return _context2.a(2);
                  case 1:
                    _context2.n = 2;
                    return renderPageToDataUrl(page, 480, 270);
                  case 2:
                    thumb = _context2.v;
                    if (thumb && thumb !== projectRef.current.thumbnailDataUrl) onUpdateProject(_objectSpread2(_objectSpread2({}, projectRef.current), {}, {
                      thumbnailDataUrl: thumb
                    }));
                  case 3:
                    return _context2.a(2);
                }
              }, _callee);
            })), 1200);
            return function () {
              return clearTimeout(t);
            };
          }, [page === null || page === void 0 ? void 0 : page.strokes.length, page === null || page === void 0 ? void 0 : page.elements.length, activePageIdx]);
          var commitPages = (0, import_react.useCallback)(function (updater) {
            var recordHistory = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : true;
            var _res$activePageIndex;
            if (recordHistory) {
              setUndoStack(function (prev) {
                return [].concat(_toConsumableArray(prev.slice(-39)), [{
                  pages: structuredClone(projectRef.current.pages),
                  activePageIndex: projectRef.current.activePageIndex
                }]);
              });
              setRedoStack([]);
            }
            var res = updater(projectRef.current.pages, projectRef.current.activePageIndex);
            onUpdateProject(_objectSpread2(_objectSpread2({}, projectRef.current), {}, {
              pages: res.pages,
              activePageIndex: (_res$activePageIndex = res.activePageIndex) !== null && _res$activePageIndex !== void 0 ? _res$activePageIndex : projectRef.current.activePageIndex,
              updatedAt: Date.now()
            }));
          }, [onUpdateProject]);
          var handleUndo = (0, import_react.useCallback)(function () {
            if (undoStack.length === 0) return;
            var prevSnap = undoStack[undoStack.length - 1];
            setUndoStack(function (s) {
              return s.slice(0, -1);
            });
            setRedoStack(function (r) {
              return [].concat(_toConsumableArray(r), [{
                pages: structuredClone(projectRef.current.pages),
                activePageIndex: projectRef.current.activePageIndex
              }]);
            });
            onUpdateProject(_objectSpread2(_objectSpread2({}, projectRef.current), {}, {
              pages: prevSnap.pages,
              activePageIndex: prevSnap.activePageIndex,
              updatedAt: Date.now()
            }));
            setSelectedIds([]);
            setSelectedStrokeId(null);
          }, [onUpdateProject, undoStack]);
          var handleRedo = (0, import_react.useCallback)(function () {
            if (redoStack.length === 0) return;
            var nextSnap = redoStack[redoStack.length - 1];
            setRedoStack(function (r) {
              return r.slice(0, -1);
            });
            setUndoStack(function (u) {
              return [].concat(_toConsumableArray(u), [{
                pages: structuredClone(projectRef.current.pages),
                activePageIndex: projectRef.current.activePageIndex
              }]);
            });
            onUpdateProject(_objectSpread2(_objectSpread2({}, projectRef.current), {}, {
              pages: nextSnap.pages,
              activePageIndex: nextSnap.activePageIndex,
              updatedAt: Date.now()
            }));
          }, [onUpdateProject, redoStack]);
          var updateCurrentPage = (0, import_react.useCallback)(function (patch) {
            var recordHistory = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : true;
            commitPages(function (pages, idx) {
              return {
                pages: pages.map(function (pg, i) {
                  return i === idx ? _objectSpread2(_objectSpread2({}, pg), patch) : pg;
                })
              };
            }, recordHistory);
          }, [commitPages]);
          var redrawInkCanvas = (0, import_react.useCallback)(function () {
            var cv = inkCanvasRef.current;
            var wrap = viewportRef.current;
            if (!cv || !wrap || !page) return;
            var dpr = Math.min(window.devicePixelRatio || 1, 2);
            var w = wrap.clientWidth;
            var h = wrap.clientHeight;
            if (cv.width !== Math.floor(w * dpr) || cv.height !== Math.floor(h * dpr)) {
              cv.width = Math.floor(w * dpr);
              cv.height = Math.floor(h * dpr);
            }
            var ctx = cv.getContext("2d");
            if (!ctx) return;
            ctx.setTransform(1, 0, 0, 1, 0, 0);
            ctx.clearRect(0, 0, cv.width, cv.height);
            var _project$viewport = project.viewport,
              x = _project$viewport.x,
              y = _project$viewport.y,
              zoom = _project$viewport.zoom;
            ctx.setTransform(dpr * zoom, 0, 0, dpr * zoom, dpr * x, dpr * y);
            var _iterator2 = _createForOfIteratorHelper(page.strokes),
              _step2;
            try {
              for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
                var s = _step2.value;
                drawStrokeOnContext(ctx, s);
                if (selectedStrokeId === s.id && s.points.length > 0) {
                  var minX = 1e400,
                    minY = 1e400,
                    maxX = -1e400,
                    maxY = -1e400;
                  var _iterator3 = _createForOfIteratorHelper(s.points),
                    _step3;
                  try {
                    for (_iterator3.s(); !(_step3 = _iterator3.n()).done;) {
                      var p = _step3.value;
                      if (p.x < minX) minX = p.x;
                      if (p.y < minY) minY = p.y;
                      if (p.x > maxX) maxX = p.x;
                      if (p.y > maxY) maxY = p.y;
                    }
                  } catch (err) {
                    _iterator3.e(err);
                  } finally {
                    _iterator3.f();
                  }
                  ctx.save();
                  ctx.strokeStyle = "#0ea5e9";
                  ctx.lineWidth = 2 / zoom;
                  ctx.setLineDash([6 / zoom, 4 / zoom]);
                  ctx.strokeRect(minX - 10, minY - 10, Math.max(20, maxX - minX + 20), Math.max(20, maxY - minY + 20));
                  ctx.restore();
                }
              }
            } catch (err) {
              _iterator2.e(err);
            } finally {
              _iterator2.f();
            }
            if (activeStrokeRef.current) drawStrokeOnContext(ctx, activeStrokeRef.current);
          }, [page, project.viewport, selectedStrokeId]);
          var drawIncrementalStrokeSegment = (0, import_react.useCallback)(function (s) {
            var cv = inkCanvasRef.current;
            var wrap = viewportRef.current;
            if (!cv || !wrap || s.points.length === 0) return;
            var dpr = Math.min(window.devicePixelRatio || 1, 2);
            var w = wrap.clientWidth;
            var h = wrap.clientHeight;
            if (cv.width !== Math.floor(w * dpr) || cv.height !== Math.floor(h * dpr)) {
              redrawInkCanvas();
              return;
            }
            var ctx = cv.getContext("2d");
            if (!ctx) return;
            var _projectRef$current$v = projectRef.current.viewport,
              x = _projectRef$current$v.x,
              y = _projectRef$current$v.y,
              zoom = _projectRef$current$v.zoom;
            ctx.save();
            ctx.setTransform(dpr * zoom, 0, 0, dpr * zoom, dpr * x, dpr * y);
            ctx.lineCap = "round";
            ctx.lineJoin = "round";
            ctx.globalAlpha = s.opacity;
            ctx.strokeStyle = s.color;
            ctx.fillStyle = s.color;
            var len = s.points.length;
            if (len === 1) {
              var pt = s.points[0];
              ctx.beginPath();
              ctx.arc(pt.x, pt.y, s.width * pt.p / 2, 0, Math.PI * 2);
              ctx.fill();
            } else {
              var _i20 = len - 1;
              var prev = s.points[_i20 - 1];
              var curr = s.points[_i20];
              var pressure = s.tool === "highlighter" ? 1 : .45 + curr.p * .85;
              ctx.lineWidth = s.width * pressure;
              ctx.beginPath();
              if (_i20 === 1) {
                ctx.moveTo(prev.x, prev.y);
                ctx.lineTo((prev.x + curr.x) / 2, (prev.y + curr.y) / 2);
              } else {
                var p0 = s.points[_i20 - 2];
                var m1x = (p0.x + prev.x) / 2;
                var m1y = (p0.y + prev.y) / 2;
                var m2x = (prev.x + curr.x) / 2;
                var m2y = (prev.y + curr.y) / 2;
                ctx.moveTo(m1x, m1y);
                ctx.quadraticCurveTo(prev.x, prev.y, m2x, m2y);
              }
              ctx.stroke();
            }
            ctx.restore();
          }, [redrawInkCanvas]);
          (0, import_react.useLayoutEffect)(function () {
            redrawInkCanvas();
          }, [redrawInkCanvas]);
          (0, import_react.useEffect)(function () {
            var wrap = viewportRef.current;
            if (!wrap) return;
            var ro = new ResizeObserver(function () {
              return redrawInkCanvas();
            });
            ro.observe(wrap);
            return function () {
              return ro.disconnect();
            };
          }, [redrawInkCanvas]);
          (0, import_react.useEffect)(function () {
            var raf = 0;
            var _tick = function tick() {
              raf = 0;
              var cv = laserCanvasRef.current;
              var wrap = viewportRef.current;
              if (cv && wrap) {
                if (cv.width !== wrap.clientWidth || cv.height !== wrap.clientHeight) {
                  cv.width = wrap.clientWidth;
                  cv.height = wrap.clientHeight;
                }
                var ctx = cv.getContext("2d");
                if (ctx) {
                  ctx.clearRect(0, 0, cv.width, cv.height);
                  var now = performance.now();
                  var pts = laserPointsRef.current.filter(function (p) {
                    return now - p.t < 650;
                  });
                  laserPointsRef.current = pts;
                  if (pts.length > 1) {
                    ctx.lineCap = "round";
                    ctx.lineJoin = "round";
                    for (var _i21 = 1; _i21 < pts.length; _i21++) {
                      var alpha = Math.max(0, 1 - (now - pts[_i21].t) / 650);
                      ctx.strokeStyle = "rgba(239, 68, 68, ".concat(alpha, ")");
                      ctx.lineWidth = 6 * alpha + 2;
                      ctx.shadowColor = "#f59e0b";
                      ctx.shadowBlur = 12;
                      ctx.beginPath();
                      ctx.moveTo(pts[_i21 - 1].x, pts[_i21 - 1].y);
                      ctx.lineTo(pts[_i21].x, pts[_i21].y);
                      ctx.stroke();
                    }
                  }
                }
              }
              if (laserPointsRef.current.length > 0 || isLaserDownRef.current) raf = requestAnimationFrame(_tick);
            };
            startLaserLoopRef.current = function () {
              if (!raf) raf = requestAnimationFrame(_tick);
            };
            return function () {
              if (raf) cancelAnimationFrame(raf);
              if (inkRafRef.current) cancelAnimationFrame(inkRafRef.current);
            };
          }, []);
          var clientToBoard = function clientToBoard(clientX, clientY) {
            var wrap = viewportRef.current;
            if (!wrap) return {
              x: 0,
              y: 0
            };
            var rect = wrap.getBoundingClientRect();
            var _project$viewport2 = project.viewport,
              vx = _project$viewport2.x,
              vy = _project$viewport2.y,
              zoom = _project$viewport2.zoom;
            return {
              x: (clientX - rect.left - vx) / zoom,
              y: (clientY - rect.top - vy) / zoom
            };
          };
          var hitTestStroke = function hitTestStroke(bx, by) {
            var radius = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : 14;
            for (var _i22 = page.strokes.length - 1; _i22 >= 0; _i22--) {
              var s = page.strokes[_i22];
              if (s.hidden || s.locked) continue;
              var _iterator4 = _createForOfIteratorHelper(s.points),
                _step4;
              try {
                for (_iterator4.s(); !(_step4 = _iterator4.n()).done;) {
                  var p = _step4.value;
                  if (Math.hypot(p.x - bx, p.y - by) <= Math.max(radius, s.width)) return s;
                }
              } catch (err) {
                _iterator4.e(err);
              } finally {
                _iterator4.f();
              }
            }
            return null;
          };
          var eraseAtPoint = function eraseAtPoint(bx, by) {
            var r = eraserSize / project.viewport.zoom;
            var changed = false;
            var nextStrokes = [];
            var _iterator5 = _createForOfIteratorHelper(page.strokes),
              _step5;
            try {
              for (_iterator5.s(); !(_step5 = _iterator5.n()).done;) {
                var s = _step5.value;
                if (s.locked || s.hidden) {
                  nextStrokes.push(s);
                  continue;
                }
                var anyHit = false;
                var segment = [];
                var _iterator6 = _createForOfIteratorHelper(s.points),
                  _step6;
                try {
                  for (_iterator6.s(); !(_step6 = _iterator6.n()).done;) {
                    var p = _step6.value;
                    if (Math.hypot(p.x - bx, p.y - by) <= r) {
                      anyHit = true;
                      changed = true;
                      if (segment.length >= 2) nextStrokes.push(_objectSpread2(_objectSpread2({}, s), {}, {
                        id: makeId("st"),
                        points: segment
                      }));
                      segment = [];
                    } else segment.push(p);
                  }
                } catch (err) {
                  _iterator6.e(err);
                } finally {
                  _iterator6.f();
                }
                if (!anyHit) nextStrokes.push(s);else if (segment.length >= 2) nextStrokes.push(_objectSpread2(_objectSpread2({}, s), {}, {
                  id: makeId("st"),
                  points: segment
                }));
              }
            } catch (err) {
              _iterator5.e(err);
            } finally {
              _iterator5.f();
            }
            if (changed) updateCurrentPage({
              strokes: nextStrokes
            }, false);
          };
          var isInkMode = tool === "pen" || tool === "finePen" || tool === "thickPen" || tool === "highlighter" || tool === "eraser" || tool === "eraserObject" || tool === "laser";
          var safeSetPointerCapture = function safeSetPointerCapture(el, pointerId) {
            try {
              el.setPointerCapture(pointerId);
            } catch (_unused) {}
          };
          var handleBoardPointerDown = function handleBoardPointerDown(e) {
            if (shapesMenuOpen) setShapesMenuOpen(false);
            if (bgMenuOpen) setBgMenuOpen(false);
            if (exportMenuOpen) setExportMenuOpen(false);
            activePointersRef.current.set(e.pointerId, {
              clientX: e.clientX,
              clientY: e.clientY
            });
            if (activePointersRef.current.size === 2) {
              var pts = Array.from(activePointersRef.current.values());
              var midX = (pts[0].clientX + pts[1].clientX) / 2;
              var midY = (pts[0].clientY + pts[1].clientY) / 2;
              var _dist = Math.max(10, Math.hypot(pts[1].clientX - pts[0].clientX, pts[1].clientY - pts[0].clientY));
              activeStrokeRef.current = null;
              isLaserDownRef.current = false;
              isPanningRef.current = false;
              redrawInkCanvas();
              pinchStartRef.current = {
                midX: midX,
                midY: midY,
                dist: _dist,
                vx: projectRef.current.viewport.x,
                vy: projectRef.current.viewport.y,
                zoom: projectRef.current.viewport.zoom
              };
              return;
            }
            if (tool === "pan" || spaceDownRef.current || e.button === 1) {
              isPanningRef.current = true;
              panStartRef.current = {
                clientX: e.clientX,
                clientY: e.clientY,
                vx: projectRef.current.viewport.x,
                vy: projectRef.current.viewport.y
              };
              safeSetPointerCapture(e.currentTarget, e.pointerId);
              return;
            }
            if (settings.palmRejection && e.pointerType === "touch" && isInkMode) {
              isPanningRef.current = true;
              panStartRef.current = {
                clientX: e.clientX,
                clientY: e.clientY,
                vx: projectRef.current.viewport.x,
                vy: projectRef.current.viewport.y
              };
              safeSetPointerCapture(e.currentTarget, e.pointerId);
              return;
            }
            if (tool === "laser") {
              isLaserDownRef.current = true;
              var rect = e.currentTarget.getBoundingClientRect();
              laserPointsRef.current.push({
                x: e.clientX - rect.left,
                y: e.clientY - rect.top,
                t: performance.now()
              });
              startLaserLoopRef.current();
              safeSetPointerCapture(e.currentTarget, e.pointerId);
              return;
            }
            var pt = clientToBoard(e.clientX, e.clientY);
            if (tool === "select") {
              var hitS = hitTestStroke(pt.x, pt.y);
              if (hitS) {
                setSelectedStrokeId(hitS.id);
                setSelectedIds([]);
              } else {
                setSelectedStrokeId(null);
                setSelectedIds([]);
                setEditingTextId(null);
                isPanningRef.current = true;
                panStartRef.current = {
                  clientX: e.clientX,
                  clientY: e.clientY,
                  vx: projectRef.current.viewport.x,
                  vy: projectRef.current.viewport.y
                };
                safeSetPointerCapture(e.currentTarget, e.pointerId);
              }
              return;
            }
            if (tool === "eraserObject") {
              var _hitS = hitTestStroke(pt.x, pt.y, 18);
              if (_hitS) commitPages(function (pages, idx) {
                return {
                  pages: pages.map(function (pg, i) {
                    return i === idx ? _objectSpread2(_objectSpread2({}, pg), {}, {
                      strokes: pg.strokes.filter(function (s) {
                        return s.id !== _hitS.id;
                      })
                    }) : pg;
                  })
                };
              });
              return;
            }
            if (tool === "eraser") {
              setUndoStack(function (prev) {
                return [].concat(_toConsumableArray(prev.slice(-39)), [{
                  pages: structuredClone(projectRef.current.pages),
                  activePageIndex: projectRef.current.activePageIndex
                }]);
              });
              setRedoStack([]);
              eraseAtPoint(pt.x, pt.y);
              activeStrokeRef.current = {
                id: "erasing",
                tool: "pen",
                color: "#000",
                width: 1,
                opacity: 0,
                points: []
              };
              safeSetPointerCapture(e.currentTarget, e.pointerId);
              return;
            }
            if (tool === "pen" || tool === "finePen" || tool === "thickPen" || tool === "highlighter") {
              var width = tool === "finePen" ? 2 : tool === "thickPen" ? 10 : tool === "highlighter" ? Math.max(18, penWidth * 3.5) : penWidth;
              var p = e.pointerType === "pen" && e.pressure > 0 ? e.pressure : .7;
              activeStrokeRef.current = {
                id: makeId("st"),
                tool: tool === "highlighter" ? "highlighter" : "pen",
                color: color,
                width: width,
                opacity: tool === "highlighter" ? highlighterOpacity : 1,
                points: [{
                  x: pt.x,
                  y: pt.y,
                  p: p
                }]
              };
              if (activeStrokeRef.current.opacity >= .99) drawIncrementalStrokeSegment(activeStrokeRef.current);else redrawInkCanvas();
              safeSetPointerCapture(e.currentTarget, e.pointerId);
            }
          };
          var handleBoardPointerMove = function handleBoardPointerMove(e) {
            if (activePointersRef.current.has(e.pointerId)) activePointersRef.current.set(e.pointerId, {
              clientX: e.clientX,
              clientY: e.clientY
            });
            if (activePointersRef.current.size >= 2 && pinchStartRef.current) {
              var _pts = Array.from(activePointersRef.current.values());
              var midX = (_pts[0].clientX + _pts[1].clientX) / 2;
              var midY = (_pts[0].clientY + _pts[1].clientY) / 2;
              var _dist2 = Math.max(10, Math.hypot(_pts[1].clientX - _pts[0].clientX, _pts[1].clientY - _pts[0].clientY));
              var ps = pinchStartRef.current;
              var wrap = viewportRef.current;
              var rect = wrap === null || wrap === void 0 ? void 0 : wrap.getBoundingClientRect();
              var originX = rect ? ps.midX - rect.left : ps.midX;
              var originY = rect ? ps.midY - rect.top : ps.midY;
              var nextZoom = Math.max(.25, Math.min(4, ps.zoom * (_dist2 / ps.dist)));
              var zoomRatio = nextZoom / ps.zoom;
              var nx = originX - (originX - ps.vx) * zoomRatio + (midX - ps.midX);
              var ny = originY - (originY - ps.vy) * zoomRatio + (midY - ps.midY);
              onUpdateProject(_objectSpread2(_objectSpread2({}, projectRef.current), {}, {
                viewport: {
                  x: nx,
                  y: ny,
                  zoom: nextZoom
                }
              }));
              return;
            }
            if (isPanningRef.current) {
              var dx = e.clientX - panStartRef.current.clientX;
              var dy = e.clientY - panStartRef.current.clientY;
              onUpdateProject(_objectSpread2(_objectSpread2({}, projectRef.current), {}, {
                viewport: _objectSpread2(_objectSpread2({}, projectRef.current.viewport), {}, {
                  x: panStartRef.current.vx + dx,
                  y: panStartRef.current.vy + dy
                })
              }));
              return;
            }
            if (tool === "laser" && isLaserDownRef.current) {
              var _rect = e.currentTarget.getBoundingClientRect();
              laserPointsRef.current.push({
                x: e.clientX - _rect.left,
                y: e.clientY - _rect.top,
                t: performance.now()
              });
              startLaserLoopRef.current();
              return;
            }
            if (!activeStrokeRef.current) return;
            var pt = clientToBoard(e.clientX, e.clientY);
            if (tool === "eraser") {
              eraseAtPoint(pt.x, pt.y);
              return;
            }
            var pts = activeStrokeRef.current.points;
            var last = pts[pts.length - 1];
            if (last && Math.hypot(pt.x - last.x, pt.y - last.y) < 1.5) return;
            var p = e.pointerType === "pen" && e.pressure > 0 ? e.pressure : .7;
            pts.push({
              x: pt.x,
              y: pt.y,
              p: p
            });
            if (activeStrokeRef.current.opacity >= .99) drawIncrementalStrokeSegment(activeStrokeRef.current);else if (!inkRafRef.current) inkRafRef.current = requestAnimationFrame(function () {
              inkRafRef.current = 0;
              redrawInkCanvas();
            });
          };
          var handleBoardPointerUp = function handleBoardPointerUp(e) {
            activePointersRef.current.delete(e.pointerId);
            if (activePointersRef.current.size < 2) pinchStartRef.current = null;
            try {
              var _e$currentTarget$hasP, _e$currentTarget;
              if ((_e$currentTarget$hasP = (_e$currentTarget = e.currentTarget).hasPointerCapture) === null || _e$currentTarget$hasP === void 0 ? void 0 : _e$currentTarget$hasP.call(_e$currentTarget, e.pointerId)) e.currentTarget.releasePointerCapture(e.pointerId);
            } catch (_unused2) {}
            if (isPanningRef.current) {
              isPanningRef.current = false;
              return;
            }
            if (tool === "laser") {
              isLaserDownRef.current = false;
              return;
            }
            var finished = activeStrokeRef.current;
            activeStrokeRef.current = null;
            if (!finished || finished.id === "erasing") return;
            if (finished.points.length === 0) return;
            commitPages(function (pages, idx) {
              return {
                pages: pages.map(function (pg, i) {
                  return i === idx ? _objectSpread2(_objectSpread2({}, pg), {}, {
                    strokes: [].concat(_toConsumableArray(pg.strokes), [finished])
                  }) : pg;
                })
              };
            });
          };
          var handleWheel = function handleWheel(e) {
            if (e.ctrlKey || Math.abs(e.deltaY) > 0 || Math.abs(e.deltaX) > 0) {
              var wrap = viewportRef.current;
              if (!wrap) return;
              var rect = wrap.getBoundingClientRect();
              var px = e.clientX - rect.left;
              var py = e.clientY - rect.top;
              if (e.ctrlKey) {
                e.preventDefault();
                var factor = e.deltaY < 0 ? 1.1 : .9;
                var oldZoom = project.viewport.zoom;
                var nextZoom = Math.max(.25, Math.min(4, oldZoom * factor));
                var nx = px - (px - project.viewport.x) / oldZoom * nextZoom;
                var ny = py - (py - project.viewport.y) / oldZoom * nextZoom;
                onUpdateProject(_objectSpread2(_objectSpread2({}, project), {}, {
                  viewport: {
                    x: nx,
                    y: ny,
                    zoom: nextZoom
                  }
                }));
              } else onUpdateProject(_objectSpread2(_objectSpread2({}, project), {}, {
                viewport: _objectSpread2(_objectSpread2({}, project.viewport), {}, {
                  x: project.viewport.x - e.deltaX,
                  y: project.viewport.y - e.deltaY
                })
              }));
            }
          };
          var setZoomLevel = function setZoomLevel(nextZoom) {
            var clamped = Math.max(.25, Math.min(4, Number(nextZoom.toFixed(2))));
            var wrap = viewportRef.current;
            if (!wrap) return;
            var cx = wrap.clientWidth / 2;
            var cy = wrap.clientHeight / 2;
            var oldZ = project.viewport.zoom;
            onUpdateProject(_objectSpread2(_objectSpread2({}, project), {}, {
              viewport: {
                x: cx - (cx - project.viewport.x) / oldZ * clamped,
                y: cy - (cy - project.viewport.y) / oldZ * clamped,
                zoom: clamped
              }
            }));
          };
          var resetViewport = function resetViewport() {
            onUpdateProject(_objectSpread2(_objectSpread2({}, project), {}, {
              viewport: {
                x: 0,
                y: 0,
                zoom: 1
              }
            }));
          };
          var fitAllContent = function fitAllContent() {
            var wrap = viewportRef.current;
            if (!wrap) return;
            var minX = 1e400,
              minY = 1e400,
              maxX = -1e400,
              maxY = -1e400;
            var _iterator7 = _createForOfIteratorHelper(page.elements),
              _step7;
            try {
              for (_iterator7.s(); !(_step7 = _iterator7.n()).done;) {
                var el = _step7.value;
                minX = Math.min(minX, el.x);
                minY = Math.min(minY, el.y);
                maxX = Math.max(maxX, el.x + el.width);
                maxY = Math.max(maxY, el.y + el.height);
              }
            } catch (err) {
              _iterator7.e(err);
            } finally {
              _iterator7.f();
            }
            var _iterator8 = _createForOfIteratorHelper(page.strokes),
              _step8;
            try {
              for (_iterator8.s(); !(_step8 = _iterator8.n()).done;) {
                var s = _step8.value;
                var _iterator9 = _createForOfIteratorHelper(s.points),
                  _step9;
                try {
                  for (_iterator9.s(); !(_step9 = _iterator9.n()).done;) {
                    var p = _step9.value;
                    minX = Math.min(minX, p.x);
                    minY = Math.min(minY, p.y);
                    maxX = Math.max(maxX, p.x);
                    maxY = Math.max(maxY, p.y);
                  }
                } catch (err) {
                  _iterator9.e(err);
                } finally {
                  _iterator9.f();
                }
              }
            } catch (err) {
              _iterator8.e(err);
            } finally {
              _iterator8.f();
            }
            if (!Number.isFinite(minX)) {
              resetViewport();
              return;
            }
            var contentW = Math.max(200, maxX - minX + 120);
            var contentH = Math.max(200, maxY - minY + 120);
            var nextZ = Math.max(.3, Math.min(1.5, Math.min(wrap.clientWidth / contentW, wrap.clientHeight / contentH)));
            var cx = (minX + maxX) / 2;
            var cy = (minY + maxY) / 2;
            onUpdateProject(_objectSpread2(_objectSpread2({}, project), {}, {
              viewport: {
                x: wrap.clientWidth / 2 - cx * nextZ,
                y: wrap.clientHeight / 2 - cy * nextZ,
                zoom: nextZ
              }
            }));
          };
          var addTextElement = function addTextElement() {
            var initialHtml = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : "اكتب النص هنا (عربي / English / Türkçe)...";
            var _viewportRef$current, _viewportRef$current2;
            var center = clientToBoard((((_viewportRef$current = viewportRef.current) === null || _viewportRef$current === void 0 ? void 0 : _viewportRef$current.clientWidth) || 1e3) / 2, (((_viewportRef$current2 = viewportRef.current) === null || _viewportRef$current2 === void 0 ? void 0 : _viewportRef$current2.clientHeight) || 600) / 2);
            var isDarkBg = page.background === "dark";
            var el = {
              id: makeId("txt"),
              type: "text",
              x: Math.round(center.x - 180),
              y: Math.round(center.y - 45),
              width: 420,
              height: 85,
              rotation: 0,
              html: initialHtml,
              fontSize: 30,
              fontFamily: "sans",
              color: isDarkBg && color === "#0f172a" ? "#f8fafc" : color,
              bgColor: "transparent",
              borderColor: "transparent",
              align: "right",
              dir: "rtl",
              step: 0
            };
            commitPages(function (pages, idx) {
              return {
                pages: pages.map(function (pg, i) {
                  return i === idx ? _objectSpread2(_objectSpread2({}, pg), {}, {
                    elements: [].concat(_toConsumableArray(pg.elements), [el])
                  }) : pg;
                })
              };
            });
            setSelectedIds([el.id]);
            setTool("select");
            setEditingTextId(el.id);
          };
          var insertIntoTextBox = function insertIntoTextBox(content) {
            var isHtml = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : false;
            var focused = focusedTextElRef.current;
            if (focused && document.contains(focused.dom) && editingTextId === focused.id) {
              focused.dom.focus();
              try {
                document.execCommand(isHtml ? "insertHTML" : "insertText", false, content);
              } catch (_unused3) {
                if (isHtml) focused.dom.innerHTML += content;else focused.dom.textContent = (focused.dom.textContent || "") + content;
              }
              return;
            }
            if (singleSelectedEl && singleSelectedEl.type === "text") {
              var nextHtml = "".concat(singleSelectedEl.html).concat(isHtml ? content : " ".concat(content));
              updateElement(singleSelectedEl.id, {
                html: nextHtml
              });
              setEditingTextId(singleSelectedEl.id);
              return;
            }
            addTextElement(content);
          };
          var addGeometryElement = function addGeometryElement(kind) {
            var _viewportRef$current3, _viewportRef$current4;
            var center = clientToBoard((((_viewportRef$current3 = viewportRef.current) === null || _viewportRef$current3 === void 0 ? void 0 : _viewportRef$current3.clientWidth) || 1e3) / 2, (((_viewportRef$current4 = viewportRef.current) === null || _viewportRef$current4 === void 0 ? void 0 : _viewportRef$current4.clientHeight) || 600) / 2);
            var isLinear = kind === "line" || kind === "segment" || kind === "ray" || kind === "arrow" || kind === "doubleArrow";
            var el = _objectSpread2(_objectSpread2(_objectSpread2({
              id: makeId("geo"),
              type: "geometry",
              kind: kind,
              x: Math.round(center.x - 140),
              y: Math.round(center.y - (isLinear ? 35 : 110)),
              width: isLinear ? 300 : 260,
              height: isLinear ? 70 : 220,
              rotation: 0,
              strokeColor: color === "#ffffff" && page.background !== "dark" ? "#0284c7" : color,
              fillColor: isLinear ? "transparent" : "#0ea5e9",
              fillOpacity: .1,
              strokeWidth: 3.5
            }, kind === "triangle" || kind === "rightTriangle" ? {
              vertices: kind === "rightTriangle" ? [{
                x: .12,
                y: .12
              }, {
                x: .12,
                y: .88
              }, {
                x: .88,
                y: .88
              }] : [{
                x: .5,
                y: .1
              }, {
                x: .9,
                y: .88
              }, {
                x: .1,
                y: .88
              }],
              vertexLabels: ["أ", "ب", "جـ"],
              showAngles: true,
              showSides: false
            } : {}), kind === "circle" ? {
              circleFeatures: {
                center: true,
                radius: true,
                diameter: false,
                chord: false,
                tangent: false
              }
            } : {}), {}, {
              step: 0
            });
            commitPages(function (pages, idx) {
              return {
                pages: pages.map(function (pg, i) {
                  return i === idx ? _objectSpread2(_objectSpread2({}, pg), {}, {
                    elements: [].concat(_toConsumableArray(pg.elements), [el])
                  }) : pg;
                })
              };
            });
            setSelectedIds([el.id]);
            setTool("select");
            setShapesMenuOpen(false);
          };
          var insertImageData = function insertImageData(src) {
            var width = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 460;
            var height = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : 340;
            var name = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : "صورة";
            var offsetIdx = arguments.length > 4 && arguments[4] !== undefined ? arguments[4] : 0;
            var _viewportRef$current5, _viewportRef$current6;
            var center = clientToBoard((((_viewportRef$current5 = viewportRef.current) === null || _viewportRef$current5 === void 0 ? void 0 : _viewportRef$current5.clientWidth) || 1e3) / 2, (((_viewportRef$current6 = viewportRef.current) === null || _viewportRef$current6 === void 0 ? void 0 : _viewportRef$current6.clientHeight) || 600) / 2);
            var el = {
              id: makeId("img"),
              type: "image",
              src: src,
              x: Math.round(center.x - width / 2 + offsetIdx * 40),
              y: Math.round(center.y - height / 2 + offsetIdx * 40),
              width: width,
              height: height,
              rotation: 0,
              opacity: 1,
              borderRadius: 8,
              sourceName: name,
              step: 0
            };
            commitPages(function (pages, idx) {
              return {
                pages: pages.map(function (pg, i) {
                  return i === idx ? _objectSpread2(_objectSpread2({}, pg), {}, {
                    elements: [].concat(_toConsumableArray(pg.elements), [el])
                  }) : pg;
                })
              };
            });
            setSelectedIds([el.id]);
            setTool("select");
          };
          var handleImageFileUpload = function handleImageFileUpload(file) {
            var reader = new FileReader();
            reader.onload = function () {
              if (typeof reader.result !== "string") return;
              var dataUrl = reader.result;
              insertImageData(dataUrl, 480, 340, file.name);
              onAddMedia({
                id: makeId("med"),
                name: file.name,
                kind: "image",
                dataUrl: dataUrl,
                mimeType: file.type,
                createdAt: Date.now()
              });
            };
            reader.readAsDataURL(file);
          };
          var updateElement = function updateElement(id, patch) {
            var recordHistory = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : true;
            commitPages(function (pages, idx) {
              return {
                pages: pages.map(function (pg, i) {
                  return i === idx ? _objectSpread2(_objectSpread2({}, pg), {}, {
                    elements: pg.elements.map(function (el) {
                      return el.id === id ? _objectSpread2(_objectSpread2({}, el), patch) : el;
                    })
                  }) : pg;
                })
              };
            }, recordHistory);
          };
          var deleteSelected = (0, import_react.useCallback)(function () {
            if (selectedStrokeId) {
              commitPages(function (pages, idx) {
                return {
                  pages: pages.map(function (pg, i) {
                    return i === idx ? _objectSpread2(_objectSpread2({}, pg), {}, {
                      strokes: pg.strokes.filter(function (s) {
                        return s.id !== selectedStrokeId;
                      })
                    }) : pg;
                  })
                };
              });
              setSelectedStrokeId(null);
              return;
            }
            if (selectedIds.length === 0) return;
            commitPages(function (pages, idx) {
              return {
                pages: pages.map(function (pg, i) {
                  return i === idx ? _objectSpread2(_objectSpread2({}, pg), {}, {
                    elements: pg.elements.filter(function (el) {
                      return !selectedIds.includes(el.id);
                    })
                  }) : pg;
                })
              };
            });
            setSelectedIds([]);
          }, [commitPages, selectedIds, selectedStrokeId]);
          var copySelected = (0, import_react.useCallback)(function () {
            if (selectedIds.length === 0) return;
            var items = page.elements.filter(function (el) {
              return selectedIds.includes(el.id);
            });
            if (items.length > 0) {
              setClipboardElements(structuredClone(items));
              onToast("تم نسخ العناصر المحددة", "info");
            }
          }, [onToast, page.elements, selectedIds]);
          var pasteClipboard = (0, import_react.useCallback)(function () {
            if (clipboardElements.length === 0) return;
            var clones = clipboardElements.map(function (el) {
              return _objectSpread2(_objectSpread2({}, structuredClone(el)), {}, {
                id: makeId(el.type),
                x: el.x + 32,
                y: el.y + 32
              });
            });
            commitPages(function (pages, idx) {
              return {
                pages: pages.map(function (pg, i) {
                  return i === idx ? _objectSpread2(_objectSpread2({}, pg), {}, {
                    elements: [].concat(_toConsumableArray(pg.elements), _toConsumableArray(clones))
                  }) : pg;
                })
              };
            });
            setSelectedIds(clones.map(function (c) {
              return c.id;
            }));
          }, [clipboardElements, commitPages]);
          var startTransformElement = function startTransformElement(e, el, action) {
            if (el.locked) return;
            if (el.type === "text" && editingTextId === el.id && action === "move") return;
            e.stopPropagation();
            e.preventDefault();
            var multi = e.shiftKey ? selectedIds.includes(el.id) ? selectedIds : [].concat(_toConsumableArray(selectedIds), [el.id]) : selectedIds.includes(el.id) ? selectedIds : [el.id];
            setSelectedIds(multi);
            setSelectedStrokeId(null);
            var sx = e.clientX;
            var sy = e.clientY;
            var zoom = project.viewport.zoom;
            var origPositions = page.elements.filter(function (item) {
              return multi.includes(item.id);
            }).map(function (item) {
              return {
                id: item.id,
                x: item.x,
                y: item.y,
                w: item.width,
                h: item.height,
                rot: item.rotation
              };
            });
            setUndoStack(function (prev) {
              return [].concat(_toConsumableArray(prev.slice(-39)), [{
                pages: structuredClone(projectRef.current.pages),
                activePageIndex: projectRef.current.activePageIndex
              }]);
            });
            setRedoStack([]);
            var onMove = function onMove(ev) {
              var dx = (ev.clientX - sx) / zoom;
              var dy = (ev.clientY - sy) / zoom;
              commitPages(function (pages, idx) {
                return {
                  pages: pages.map(function (pg, i) {
                    return i === idx ? _objectSpread2(_objectSpread2({}, pg), {}, {
                      elements: pg.elements.map(function (item) {
                        var orig = origPositions.find(function (o) {
                          return o.id === item.id;
                        });
                        if (!orig) return item;
                        if (action === "move") return _objectSpread2(_objectSpread2({}, item), {}, {
                          x: Math.round(orig.x + dx),
                          y: Math.round(orig.y + dy)
                        });
                        if (action === "resize") return _objectSpread2(_objectSpread2({}, item), {}, {
                          width: Math.max(60, Math.round(orig.w + dx)),
                          height: Math.max(40, Math.round(orig.h + dy))
                        });
                        return _objectSpread2(_objectSpread2({}, item), {}, {
                          rotation: Math.round(orig.rot + dx * .5)
                        });
                      })
                    }) : pg;
                  })
                };
              }, false);
            };
            var _onUp3 = function onUp() {
              window.removeEventListener("pointermove", onMove);
              window.removeEventListener("pointerup", _onUp3);
            };
            window.addEventListener("pointermove", onMove);
            window.addEventListener("pointerup", _onUp3);
          };
          var startDragTriangleVertex = function startDragTriangleVertex(el, vIndex, e) {
            var _el$vertices;
            e.stopPropagation();
            e.preventDefault();
            var sx = e.clientX;
            var sy = e.clientY;
            var zoom = project.viewport.zoom;
            var baseVerts = (_el$vertices = el.vertices) !== null && _el$vertices !== void 0 ? _el$vertices : [{
              x: .5,
              y: .1
            }, {
              x: .9,
              y: .88
            }, {
              x: .1,
              y: .88
            }];
            var orig = baseVerts[vIndex];
            var onMove = function onMove(ev) {
              var dx = (ev.clientX - sx) / zoom / el.width;
              var dy = (ev.clientY - sy) / zoom / el.height;
              var nextVerts = _toConsumableArray(baseVerts);
              nextVerts[vIndex] = {
                x: Math.max(.02, Math.min(.98, orig.x + dx)),
                y: Math.max(.02, Math.min(.98, orig.y + dy))
              };
              updateElement(el.id, {
                vertices: nextVerts
              }, false);
            };
            var _onUp4 = function onUp() {
              window.removeEventListener("pointermove", onMove);
              window.removeEventListener("pointerup", _onUp4);
            };
            window.addEventListener("pointermove", onMove);
            window.addEventListener("pointerup", _onUp4);
          };
          (0, import_react.useEffect)(function () {
            var onKeyDown = function onKeyDown(e) {
              var target = e.target;
              var isTyping = (target === null || target === void 0 ? void 0 : target.isContentEditable) || (target === null || target === void 0 ? void 0 : target.tagName) === "INPUT" || (target === null || target === void 0 ? void 0 : target.tagName) === "TEXTAREA" || (target === null || target === void 0 ? void 0 : target.tagName) === "SELECT";
              if (e.code === "Space" && !isTyping) spaceDownRef.current = true;
              if (e.key === "Escape" && presentationMode) {
                setPresentationMode(false);
                setHideControlsInPresent(false);
                return;
              }
              if (isTyping) return;
              if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "z") {
                e.preventDefault();
                if (e.shiftKey) handleRedo();else handleUndo();
              } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "c") {
                e.preventDefault();
                copySelected();
              } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "v") {
                e.preventDefault();
                pasteClipboard();
              } else if (e.key === "Delete" || e.key === "Backspace") {
                e.preventDefault();
                deleteSelected();
              }
            };
            var onKeyUp = function onKeyUp(e) {
              if (e.code === "Space") spaceDownRef.current = false;
            };
            window.addEventListener("keydown", onKeyDown);
            window.addEventListener("keyup", onKeyUp);
            return function () {
              window.removeEventListener("keydown", onKeyDown);
              window.removeEventListener("keyup", onKeyUp);
            };
          }, [copySelected, deleteSelected, handleRedo, handleUndo, pasteClipboard, presentationMode]);
          var toggleCamera = /*#__PURE__*/function () {
            var _ref136 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2(facingOverride) {
              var targetFacing, stream, _t;
              return _regenerator().w(function (_context3) {
                while (1) switch (_context3.p = _context3.n) {
                  case 0:
                    targetFacing = facingOverride !== null && facingOverride !== void 0 ? facingOverride : cameraConfig.facing;
                    if (!(cameraStream && !facingOverride)) {
                      _context3.n = 1;
                      break;
                    }
                    cameraStream.getTracks().forEach(function (t) {
                      return t.stop();
                    });
                    setCameraStream(null);
                    setCameraConfig(function (c) {
                      return _objectSpread2(_objectSpread2({}, c), {}, {
                        active: false
                      });
                    });
                    return _context3.a(2);
                  case 1:
                    _context3.p = 1;
                    if (cameraStream) cameraStream.getTracks().forEach(function (t) {
                      return t.stop();
                    });
                    _context3.n = 2;
                    return navigator.mediaDevices.getUserMedia({
                      video: {
                        facingMode: targetFacing
                      }
                    });
                  case 2:
                    stream = _context3.v;
                    setCameraStream(stream);
                    setCameraConfig(function (c) {
                      return _objectSpread2(_objectSpread2({}, c), {}, {
                        active: true,
                        facing: targetFacing
                      });
                    });
                    onToast("تم تشغيل كاميرا المعلم", "success");
                    _context3.n = 4;
                    break;
                  case 3:
                    _context3.p = 3;
                    _t = _context3.v;
                    onToast("تعذر الوصول للكاميرا. تأكد من منح الإذن في المتصفح.", "error");
                  case 4:
                    return _context3.a(2);
                }
              }, _callee2, null, [[1, 3]]);
            }));
            return function toggleCamera(_x) {
              return _ref136.apply(this, arguments);
            };
          }();
          (0, import_react.useEffect)(function () {
            if (camVideoRef.current) camVideoRef.current.srcObject = cameraStream;
          }, [cameraStream, cameraConfig.active]);
          (0, import_react.useEffect)(function () {
            return function () {
              var _wakeLockRef$current, _wakeLockRef$current$;
              recCountdownCancelRef.current = true;
              cameraStream === null || cameraStream === void 0 || cameraStream.getTracks().forEach(function (t) {
                return t.stop();
              });
              recTracksRef.current.forEach(function (t) {
                return t.stop();
              });
              if (recRafRef.current) cancelAnimationFrame(recRafRef.current);
              if (recTimerRef.current) clearInterval(recTimerRef.current);
              (_wakeLockRef$current = wakeLockRef.current) === null || _wakeLockRef$current === void 0 || (_wakeLockRef$current$ = _wakeLockRef$current.release) === null || _wakeLockRef$current$ === void 0 || _wakeLockRef$current$.call(_wakeLockRef$current).catch(function () {});
            };
          }, []);
          (0, import_react.useEffect)(function () {
            if (!isRecording) return;
            var onBeforeUnload = function onBeforeUnload(e) {
              e.preventDefault();
              e.returnValue = "";
            };
            window.addEventListener("beforeunload", onBeforeUnload);
            return function () {
              return window.removeEventListener("beforeunload", onBeforeUnload);
            };
          }, [isRecording]);
          var playCountdownBeep = function playCountdownBeep() {
            var isFinal = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : false;
            try {
              var AC = window.AudioContext || window.webkitAudioContext;
              if (!AC) return;
              var ctx = new AC();
              var osc = ctx.createOscillator();
              var gain = ctx.createGain();
              osc.type = "sine";
              osc.frequency.value = isFinal ? 880 : 587;
              gain.gain.setValueAtTime(.08, ctx.currentTime);
              gain.gain.exponentialRampToValueAtTime(.001, ctx.currentTime + .16);
              osc.connect(gain);
              gain.connect(ctx.destination);
              osc.start();
              osc.stop(ctx.currentTime + .17);
              setTimeout(function () {
                return ctx.close().catch(function () {});
              }, 260);
            } catch (_unused5) {}
          };
          var cancelRecordingCountdown = function cancelRecordingCountdown() {
            recCountdownCancelRef.current = true;
            setRecCountdown(null);
          };
          var clearCurrentInkOnly = (0, import_react.useCallback)(function () {
            if (!page || page.strokes.length === 0) return;
            commitPages(function (pages, idx) {
              return {
                pages: pages.map(function (pg, i) {
                  return i === idx ? _objectSpread2(_objectSpread2({}, pg), {}, {
                    strokes: []
                  }) : pg;
                })
              };
            });
            onToast("تم مسح خطوط القلم مع الحفاظ على محتوى الشريحة", "info");
          }, [commitPages, onToast, page]);
          var startDragCameraPip = function startDragCameraPip(e) {
            e.stopPropagation();
            e.preventDefault();
            var wrap = viewportRef.current;
            var pip = camPipRef.current;
            if (!wrap || !pip) return;
            var wrapRect = wrap.getBoundingClientRect();
            var pipRect = pip.getBoundingClientRect();
            var offsetX = e.clientX - pipRect.left;
            var offsetY = e.clientY - pipRect.top;
            var onMove = function onMove(ev) {
              var maxLeft = Math.max(8, wrapRect.width - pipRect.width - 8);
              var maxTop = Math.max(8, wrapRect.height - pipRect.height - 8);
              var nextLeft = Math.max(8, Math.min(maxLeft, ev.clientX - wrapRect.left - offsetX));
              var nextTop = Math.max(8, Math.min(maxTop, ev.clientY - wrapRect.top - offsetY));
              setCameraConfig(function (prev) {
                return _objectSpread2(_objectSpread2({}, prev), {}, {
                  xPct: nextLeft / Math.max(1, wrapRect.width),
                  yPct: nextTop / Math.max(1, wrapRect.height)
                });
              });
            };
            var _onUp5 = function onUp() {
              window.removeEventListener("pointermove", onMove);
              window.removeEventListener("pointerup", _onUp5);
              window.removeEventListener("pointercancel", _onUp5);
            };
            window.addEventListener("pointermove", onMove);
            window.addEventListener("pointerup", _onUp5);
            window.addEventListener("pointercancel", _onUp5);
          };
          var startDragDock = function startDragDock(e) {
            e.stopPropagation();
            e.preventDefault();
            var dockEl = dockRef.current;
            if (!dockEl) return;
            var rect = dockEl.getBoundingClientRect();
            var offsetX = e.clientX - rect.left;
            var offsetY = e.clientY - rect.top;
            var onMove = function onMove(ev) {
              var maxLeft = Math.max(8, window.innerWidth - rect.width - 8);
              var maxTop = Math.max(8, window.innerHeight - Math.min(rect.height, 140) - 8);
              var nx = Math.max(8, Math.min(maxLeft, ev.clientX - offsetX));
              var ny = Math.max(8, Math.min(maxTop, ev.clientY - offsetY));
              setDockPos({
                x: nx,
                y: ny
              });
            };
            var _onUp6 = function onUp() {
              window.removeEventListener("pointermove", onMove);
              window.removeEventListener("pointerup", _onUp6);
              window.removeEventListener("pointercancel", _onUp6);
            };
            window.addEventListener("pointermove", onMove);
            window.addEventListener("pointerup", _onUp6);
            window.addEventListener("pointercancel", _onUp6);
          };
          var startRecording = /*#__PURE__*/function () {
            var _ref137 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3() {
              var preTracks, _navigator$mediaDevic, width, height, displayStream, micAudioTrack, _mic$getAudioTracks$, n, videoStream, compCanvas, cctx, staticCanvas, sctx, lastStaticKey, lastElementsRef, lastDrawTime, _drawFrame, tracks, mimeType, recorder, wl, _t2, _t3, _t4, _t5, _t6, _t7;
              return _regenerator().w(function (_context4) {
                while (1) switch (_context4.p = _context4.n) {
                  case 0:
                    if (!(isRecording || recCountdown !== null)) {
                      _context4.n = 1;
                      break;
                    }
                    return _context4.a(2);
                  case 1:
                    preTracks = [];
                    _context4.p = 2;
                    width = recQuality === "1080p" ? 1920 : 1280;
                    height = recQuality === "1080p" ? 1080 : 720;
                    displayStream = null;
                    if (!(recordSource === "screen" && ((_navigator$mediaDevic = navigator.mediaDevices) === null || _navigator$mediaDevic === void 0 ? void 0 : _navigator$mediaDevic.getDisplayMedia))) {
                      _context4.n = 4;
                      break;
                    }
                    _context4.n = 3;
                    return navigator.mediaDevices.getDisplayMedia({
                      video: {
                        width: width,
                        height: height
                      },
                      audio: true
                    });
                  case 3:
                    displayStream = _context4.v;
                    displayStream.getTracks().forEach(function (t) {
                      return preTracks.push(t);
                    });
                  case 4:
                    micAudioTrack = null;
                    _context4.p = 5;
                    _context4.n = 6;
                    return navigator.mediaDevices.getUserMedia({
                      audio: {
                        echoCancellation: true,
                        noiseSuppression: true,
                        autoGainControl: true
                      }
                    });
                  case 6:
                    _t3 = _mic$getAudioTracks$ = _context4.v.getAudioTracks()[0];
                    _t2 = _t3 !== null;
                    if (!_t2) {
                      _context4.n = 7;
                      break;
                    }
                    _t2 = _mic$getAudioTracks$ !== void 0;
                  case 7:
                    if (!_t2) {
                      _context4.n = 8;
                      break;
                    }
                    _t4 = _mic$getAudioTracks$;
                    _context4.n = 9;
                    break;
                  case 8:
                    _t4 = null;
                  case 9:
                    micAudioTrack = _t4;
                    if (micAudioTrack) {
                      micAudioTrack.enabled = !micMuted;
                      preTracks.push(micAudioTrack);
                    }
                    _context4.n = 11;
                    break;
                  case 10:
                    _context4.p = 10;
                    _t5 = _context4.v;
                    onToast("تنبيه: لم يتم تفعيل الميكروفون، سيتم تسجيل الصورة فقط.", "info");
                  case 11:
                    if (cleanRecordMode) {
                      setSelectedIds([]);
                      setSelectedStrokeId(null);
                      setEditingTextId(null);
                      setPresentationMode(true);
                      setRecPanelOpen(false);
                      setHideControlsInPresent(false);
                    }
                    recCountdownCancelRef.current = false;
                    if (!(recCountdownSec > 0)) {
                      _context4.n = 17;
                      break;
                    }
                    n = recCountdownSec;
                  case 12:
                    if (!(n >= 1)) {
                      _context4.n = 15;
                      break;
                    }
                    if (!recCountdownCancelRef.current) {
                      _context4.n = 13;
                      break;
                    }
                    preTracks.forEach(function (t) {
                      return t.stop();
                    });
                    return _context4.a(2);
                  case 13:
                    setRecCountdown(n);
                    playCountdownBeep(false);
                    _context4.n = 14;
                    return new Promise(function (resolve) {
                      return window.setTimeout(resolve, 820);
                    });
                  case 14:
                    n--;
                    _context4.n = 12;
                    break;
                  case 15:
                    setRecCountdown(null);
                    if (!recCountdownCancelRef.current) {
                      _context4.n = 16;
                      break;
                    }
                    preTracks.forEach(function (t) {
                      return t.stop();
                    });
                    return _context4.a(2);
                  case 16:
                    playCountdownBeep(true);
                  case 17:
                    if (displayStream) videoStream = displayStream;else {
                      compCanvas = document.createElement("canvas");
                      compCanvas.width = width;
                      compCanvas.height = height;
                      cctx = compCanvas.getContext("2d");
                      staticCanvas = document.createElement("canvas");
                      staticCanvas.width = width;
                      staticCanvas.height = height;
                      sctx = staticCanvas.getContext("2d");
                      projectRef.current.pages.forEach(function (pItem) {
                        pItem.elements.forEach(function (el) {
                          if (el.type === "image" && !imgCacheRef.current.has(el.src)) {
                            var img = new Image();
                            img.crossOrigin = "anonymous";
                            img.src = el.src;
                            imgCacheRef.current.set(el.src, img);
                          }
                        });
                      });
                      lastStaticKey = "";
                      lastElementsRef = null;
                      lastDrawTime = 0;
                      _drawFrame = function drawFrame() {
                        var now = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : performance.now();
                        var _curProj$pages$curPro, _revealStepByPageRef$;
                        recRafRef.current = requestAnimationFrame(_drawFrame);
                        if (!cctx || !sctx) return;
                        if (isPausedRef.current) return;
                        if (now - lastDrawTime < 41) return;
                        lastDrawTime = now;
                        var wrap = viewportRef.current;
                        var inkCv = inkCanvasRef.current;
                        var laserCv = laserCanvasRef.current;
                        var curProj = projectRef.current;
                        var pg = (_curProj$pages$curPro = curProj.pages[curProj.activePageIndex]) !== null && _curProj$pages$curPro !== void 0 ? _curProj$pages$curPro : curProj.pages[0];
                        var viewW = Math.max(320, (wrap === null || wrap === void 0 ? void 0 : wrap.clientWidth) || 1600);
                        var viewH = Math.max(240, (wrap === null || wrap === void 0 ? void 0 : wrap.clientHeight) || 900);
                        var fitScale = Math.min(width / viewW, height / viewH);
                        var padX = (width - viewW * fitScale) / 2;
                        var padY = (height - viewH * fitScale) / 2;
                        var activeReveal = stepRevealActiveRef.current;
                        var pageStep = (_revealStepByPageRef$ = revealStepByPageRef.current[pg.id]) !== null && _revealStepByPageRef$ !== void 0 ? _revealStepByPageRef$ : 0;
                        var readyImgs = 0;
                        var _iterator0 = _createForOfIteratorHelper(pg.elements),
                          _step0;
                        try {
                          for (_iterator0.s(); !(_step0 = _iterator0.n()).done;) {
                            var _el = _step0.value;
                            if (_el.type === "image") {
                              var _cached = imgCacheRef.current.get(_el.src);
                              if ((_cached === null || _cached === void 0 ? void 0 : _cached.complete) && _cached.naturalWidth > 0) readyImgs++;
                            }
                          }
                        } catch (err) {
                          _iterator0.e(err);
                        } finally {
                          _iterator0.f();
                        }
                        var staticKey = "".concat(pg.id, "|").concat(pg.background, "|").concat(pg.customBgColor || "", "|").concat(curProj.viewport.x, "|").concat(curProj.viewport.y, "|").concat(curProj.viewport.zoom, "|").concat(activeReveal, "|").concat(pageStep, "|").concat(viewW, "x").concat(viewH, "|").concat(readyImgs);
                        if (staticKey !== lastStaticKey || pg.elements !== lastElementsRef) {
                          lastStaticKey = staticKey;
                          lastElementsRef = pg.elements;
                          sctx.fillStyle = pg.customBgColor || (pg.background === "dark" ? "#0f172a" : "#ffffff");
                          sctx.fillRect(0, 0, width, height);
                          sctx.save();
                          sctx.translate(padX, padY);
                          sctx.scale(fitScale, fitScale);
                          drawGridOnCanvas(sctx, pg, viewW, viewH);
                          var maxStepOnPage = pg.elements.reduce(function (m, el) {
                            return Math.max(m, el.step || 0);
                          }, 0);
                          sctx.save();
                          sctx.translate(curProj.viewport.x, curProj.viewport.y);
                          sctx.scale(curProj.viewport.zoom, curProj.viewport.zoom);
                          var _iterator1 = _createForOfIteratorHelper(pg.elements),
                            _step1;
                          try {
                            for (_iterator1.s(); !(_step1 = _iterator1.n()).done;) {
                              var el = _step1.value;
                              if (el.hidden) continue;
                              if (activeReveal && maxStepOnPage > 0 && (el.step || 0) > pageStep) continue;
                              if (el.type === "image") {
                                var cached = imgCacheRef.current.get(el.src);
                                if (!cached) {
                                  cached = new Image();
                                  cached.crossOrigin = "anonymous";
                                  cached.src = el.src;
                                  imgCacheRef.current.set(el.src, cached);
                                }
                                if (cached.complete && cached.naturalWidth > 0) {
                                  sctx.save();
                                  sctx.globalAlpha = el.opacity;
                                  sctx.translate(el.x + el.width / 2, el.y + el.height / 2);
                                  sctx.rotate((el.rotation || 0) * Math.PI / 180);
                                  sctx.drawImage(cached, -el.width / 2, -el.height / 2, el.width, el.height);
                                  sctx.restore();
                                }
                              } else if (el.type === "text") drawTextElementOnContext(sctx, el);else if (el.type === "equation") drawEquationElementOnContext(sctx, el);else if (el.type === "geometry") drawGeometryElementOnContext(sctx, el);
                            }
                          } catch (err) {
                            _iterator1.e(err);
                          } finally {
                            _iterator1.f();
                          }
                          sctx.restore();
                          sctx.restore();
                        }
                        cctx.drawImage(staticCanvas, 0, 0);
                        cctx.save();
                        cctx.translate(padX, padY);
                        cctx.scale(fitScale, fitScale);
                        if (inkCv && wrap && inkCv.width > 0 && inkCv.height > 0) cctx.drawImage(inkCv, 0, 0, viewW, viewH);
                        if (laserCv && laserPointsRef.current.length > 0 && laserCv.width > 0 && laserCv.height > 0) cctx.drawImage(laserCv, 0, 0, viewW, viewH);
                        if (curtainActiveRef.current) {
                          var cy = curtainPercentRef.current / 100 * viewH;
                          cctx.save();
                          cctx.fillStyle = "rgba(15, 23, 42, 0.94)";
                          cctx.fillRect(0, cy, viewW, viewH - cy);
                          cctx.strokeStyle = "#f59e0b";
                          cctx.lineWidth = 3;
                          cctx.beginPath();
                          cctx.moveTo(0, cy);
                          cctx.lineTo(viewW, cy);
                          cctx.stroke();
                          cctx.restore();
                        }
                        cctx.restore();
                        var camVid = camVideoRef.current;
                        var camCfg = cameraConfigRef.current;
                        if (camCfg.active && camVid && camVid.readyState >= 2) {
                          var cw = camCfg.size === "sm" ? width * .16 : camCfg.size === "lg" ? width * .28 : width * .22;
                          var _ch6 = camCfg.shape === "circle" ? cw : cw * 9 / 16;
                          var margin = 28;
                          var cx = camCfg.xPct !== void 0 ? Math.max(8, Math.min(width - cw - 8, camCfg.xPct * width)) : camCfg.corner.includes("right") ? width - cw - margin : margin;
                          var _cy = camCfg.yPct !== void 0 ? Math.max(8, Math.min(height - _ch6 - 8, camCfg.yPct * height)) : camCfg.corner.includes("bottom") ? height - _ch6 - margin : margin;
                          cctx.save();
                          if (camCfg.shape === "circle") {
                            cctx.beginPath();
                            cctx.arc(cx + cw / 2, _cy + _ch6 / 2, cw / 2, 0, Math.PI * 2);
                          } else roundRectPath(cctx, cx, _cy, cw, _ch6, 14);
                          cctx.clip();
                          if (camCfg.mirrored) {
                            cctx.translate(cx + cw, _cy);
                            cctx.scale(-1, 1);
                            cctx.drawImage(camVid, 0, 0, cw, _ch6);
                          } else cctx.drawImage(camVid, cx, _cy, cw, _ch6);
                          cctx.restore();
                        }
                      };
                      _drawFrame(performance.now());
                      videoStream = compCanvas.captureStream(24);
                    }
                    tracks = _toConsumableArray(videoStream.getTracks());
                    if (micAudioTrack) {
                      micTrackRef.current = micAudioTrack;
                      tracks.push(micAudioTrack);
                    }
                    mimeType = (typeof MediaRecorder !== "undefined" && typeof MediaRecorder.isTypeSupported === "function" ? ["video/webm;codecs=vp9,opus", "video/webm;codecs=vp8,opus", "video/webm", "video/mp4"].find(function (t) {
                      return MediaRecorder.isTypeSupported(t);
                    }) : void 0) || "video/webm";
                    recorder = new MediaRecorder(new MediaStream(tracks), {
                      mimeType: mimeType
                    });
                    recChunksRef.current = [];
                    recTracksRef.current = tracks;
                    recElapsedRef.current = 0;
                    setRecSeconds(0);
                    _context4.p = 18;
                    wl = navigator.wakeLock;
                    if (!wl) {
                      _context4.n = 20;
                      break;
                    }
                    _context4.n = 19;
                    return wl.request("screen");
                  case 19:
                    wakeLockRef.current = _context4.v;
                  case 20:
                    _context4.n = 22;
                    break;
                  case 21:
                    _context4.p = 21;
                    _t6 = _context4.v;
                  case 22:
                    recorder.ondataavailable = function (ev) {
                      if (ev.data && ev.data.size > 0) recChunksRef.current.push(ev.data);
                    };
                    recorder.onstop = function () {
                      var _wakeLockRef$current2, _wakeLockRef$current3;
                      if (recRafRef.current) cancelAnimationFrame(recRafRef.current);
                      if (recTimerRef.current) clearInterval(recTimerRef.current);
                      (_wakeLockRef$current2 = wakeLockRef.current) === null || _wakeLockRef$current2 === void 0 || (_wakeLockRef$current3 = _wakeLockRef$current2.release) === null || _wakeLockRef$current3 === void 0 || _wakeLockRef$current3.call(_wakeLockRef$current2).catch(function () {});
                      wakeLockRef.current = null;
                      var blob = new Blob(recChunksRef.current, {
                        type: mimeType
                      });
                      recTracksRef.current.forEach(function (t) {
                        return t.stop();
                      });
                      recTracksRef.current = [];
                      micTrackRef.current = null;
                      mediaRecorderRef.current = null;
                      setIsRecording(false);
                      setIsPaused(false);
                      if (cleanRecordMode) {
                        setPresentationMode(false);
                        setHideControlsInPresent(false);
                      }
                      if (!blob || blob.size === 0) {
                        onToast("لم يتم التقاط بيانات فيديو صالحة. جرّب تسجيل السبورة بجودة 720p.", "error");
                        return;
                      }
                      onSaveVideo({
                        id: makeId("vid"),
                        title: "".concat(projectRef.current.title, " - ").concat((/* @__PURE__ */new Date()).toLocaleTimeString("ar-EG")),
                        mimeType: mimeType,
                        blob: blob,
                        durationSec: Math.max(1, recElapsedRef.current),
                        width: width,
                        height: height,
                        createdAt: Date.now()
                      });
                      onToast("تم تسجيل الدرس! اختر «تنزيل وحفظ» لحفظ الفيديو على جهازك.", "success");
                      setTimeout(function () {
                        return onOpenVideosLibrary();
                      }, 180);
                    };
                    mediaRecorderRef.current = recorder;
                    recorder.start(1e3);
                    setIsRecording(true);
                    setIsPaused(false);
                    recTimerRef.current = window.setInterval(function () {
                      recElapsedRef.current += 1;
                      setRecSeconds(recElapsedRef.current);
                    }, 1e3);
                    onToast("بدأ تسجيل الدرس الآن", "success");
                    _context4.n = 24;
                    break;
                  case 23:
                    _context4.p = 23;
                    _t7 = _context4.v;
                    preTracks.forEach(function (t) {
                      return t.stop();
                    });
                    setRecCountdown(null);
                    onToast("تعذر بدء التسجيل. تحقق من صلاحيات الكاميرا أو الشاشة.", "error");
                  case 24:
                    return _context4.a(2);
                }
              }, _callee3, null, [[18, 21], [5, 10], [2, 23]]);
            }));
            return function startRecording() {
              return _ref137.apply(this, arguments);
            };
          }();
          var togglePauseResume = function togglePauseResume() {
            var rec = mediaRecorderRef.current;
            if (!rec) return;
            if (rec.state === "recording") {
              rec.pause();
              setIsPaused(true);
              if (recTimerRef.current) clearInterval(recTimerRef.current);
            } else if (rec.state === "paused") {
              rec.resume();
              setIsPaused(false);
              recTimerRef.current = window.setInterval(function () {
                recElapsedRef.current += 1;
                setRecSeconds(recElapsedRef.current);
              }, 1e3);
            }
          };
          var stopRecording = function stopRecording() {
            var rec = mediaRecorderRef.current;
            if (rec && rec.state !== "inactive") rec.stop();
          };
          var toggleMicMute = function toggleMicMute() {
            setMicMuted(function (m) {
              var next = !m;
              if (micTrackRef.current) micTrackRef.current.enabled = !next;
              return next;
            });
          };
          var singleSelectedEl = (0, import_react.useMemo)(function () {
            var _page$elements$find;
            if (selectedIds.length !== 1) return null;
            return (_page$elements$find = page.elements.find(function (e) {
              return e.id === selectedIds[0];
            })) !== null && _page$elements$find !== void 0 ? _page$elements$find : null;
          }, [page.elements, selectedIds]);
          var bgStyle = (0, import_react.useMemo)(function () {
            var baseColor = page.customBgColor || (page.background === "dark" ? "#0f172a" : "#ffffff");
            var isDark = page.background === "dark";
            var _project$viewport3 = project.viewport,
              x = _project$viewport3.x,
              y = _project$viewport3.y,
              zoom = _project$viewport3.zoom;
            var step = 40 * zoom;
            var dotStep = 32 * zoom;
            var lineStep = 44 * zoom;
            if (page.background === "grid" || page.background === "geometry") {
              var lineCol = isDark ? "rgba(148,163,184,0.14)" : "rgba(15,23,42,0.08)";
              return {
                backgroundColor: baseColor,
                backgroundImage: "linear-gradient(to right, ".concat(lineCol, " 1px, transparent 1px), linear-gradient(to bottom, ").concat(lineCol, " 1px, transparent 1px)"),
                backgroundSize: "".concat(step, "px ").concat(step, "px"),
                backgroundPosition: "".concat(x, "px ").concat(y, "px")
              };
            }
            if (page.background === "lined") return {
              backgroundColor: baseColor,
              backgroundImage: "linear-gradient(to bottom, ".concat(isDark ? "rgba(148,163,184,0.18)" : "rgba(2,132,199,0.16)", " 1px, transparent 1px)"),
              backgroundSize: "100% ".concat(lineStep, "px"),
              backgroundPosition: "0px ".concat(y, "px")
            };
            if (page.background === "dots") return {
              backgroundColor: baseColor,
              backgroundImage: "radial-gradient(".concat(isDark ? "rgba(148,163,184,0.3)" : "rgba(15,23,42,0.2)", " ").concat(Math.max(1.2, 1.8 * zoom), "px, transparent 1.8px)"),
              backgroundSize: "".concat(dotStep, "px ").concat(dotStep, "px"),
              backgroundPosition: "".concat(x, "px ").concat(y, "px")
            };
            return {
              backgroundColor: baseColor
            };
          }, [page.background, page.customBgColor, project.viewport]);
          var toolBtn = function toolBtn(active) {
            return "flex items-center gap-1.5 px-2.5 py-2 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ".concat(active ? "bg-amber-500 text-slate-950 font-extrabold shadow-xs" : "bg-slate-100 dark:bg-[#1b2742] hover:bg-slate-200 dark:hover:bg-[#243456] text-slate-700 dark:text-slate-200");
          };
          return /* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
            dir: "rtl",
            className: "h-screen w-screen flex flex-col bg-slate-100 dark:bg-[#090e1a] text-slate-900 dark:text-slate-100 overflow-hidden select-none",
            children: [!presentationMode && /* @__PURE__ */(0, import_jsx_runtime.jsxs)("header", {
              className: "px-3 py-2 bg-white dark:bg-[#111a2e] border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2 overflow-x-auto studio-scroll shrink-0 z-30",
              children: [/* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
                className: "flex items-center gap-2 shrink-0",
                children: [/* @__PURE__ */(0, import_jsx_runtime.jsxs)("button", {
                  type: "button",
                  onClick: onBackHome,
                  className: "flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-xs font-bold whitespace-nowrap cursor-pointer",
                  title: "العودة للصفحة الرئيسية",
                  children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)(ArrowRight, {
                    className: "w-4 h-4"
                  }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("span", {
                    children: "الرئيسية"
                  })]
                }), /* @__PURE__ */(0, import_jsx_runtime.jsxs)("button", {
                  type: "button",
                  onClick: function onClick() {
                    return setPagesPanelOpen(function (v) {
                      return !v;
                    });
                  },
                  className: toolBtn(pagesPanelOpen),
                  title: "صفحات الدرس",
                  children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)(PanelLeft, {
                    className: "w-4 h-4"
                  }), /* @__PURE__ */(0, import_jsx_runtime.jsxs)("span", {
                    className: "font-mono tabular-nums",
                    children: [activePageIdx + 1, "/", project.pages.length]
                  })]
                }), /* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
                  className: "hidden lg:flex flex-col px-2 max-w-[200px]",
                  children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)("span", {
                    className: "text-xs font-bold truncate",
                    children: project.title
                  }), /* @__PURE__ */(0, import_jsx_runtime.jsxs)("span", {
                    className: "text-[10px] text-slate-500 dark:text-slate-400 truncate",
                    children: [project.grade, " · ", project.subject]
                  })]
                })]
              }), /* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
                className: "flex items-center gap-1.5 shrink-0",
                children: [/* @__PURE__ */(0, import_jsx_runtime.jsxs)("button", {
                  type: "button",
                  onClick: function onClick() {
                    return setTool("select");
                  },
                  className: toolBtn(tool === "select"),
                  title: "تحديد وتحريك العناصر (يمكن أيضاً تحديد المسارات)",
                  children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)(MousePointer2, {
                    className: "w-4 h-4"
                  }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("span", {
                    children: "تحديد"
                  })]
                }), /* @__PURE__ */(0, import_jsx_runtime.jsxs)("button", {
                  type: "button",
                  onClick: function onClick() {
                    return setTool("pan");
                  },
                  className: toolBtn(tool === "pan"),
                  title: "تحريك مساحة العمل (أو اضغط مسافة)",
                  children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)(Hand, {
                    className: "w-4 h-4"
                  }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("span", {
                    children: "تحريك"
                  })]
                }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("span", {
                  className: "w-px h-6 bg-slate-300 dark:bg-slate-700 mx-0.5 shrink-0"
                }), /* @__PURE__ */(0, import_jsx_runtime.jsxs)("button", {
                  type: "button",
                  onClick: function onClick() {
                    return setTool("pen");
                  },
                  className: toolBtn(tool === "pen"),
                  title: "قلم عادي",
                  children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)(Pencil, {
                    className: "w-4 h-4"
                  }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("span", {
                    children: "قلم"
                  })]
                }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("button", {
                  type: "button",
                  onClick: function onClick() {
                    return setTool("finePen");
                  },
                  className: toolBtn(tool === "finePen"),
                  title: "قلم رفيع",
                  children: /* @__PURE__ */(0, import_jsx_runtime.jsx)("span", {
                    children: "رفيع"
                  })
                }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("button", {
                  type: "button",
                  onClick: function onClick() {
                    return setTool("thickPen");
                  },
                  className: toolBtn(tool === "thickPen"),
                  title: "قلم سميك",
                  children: /* @__PURE__ */(0, import_jsx_runtime.jsx)("span", {
                    children: "سميك"
                  })
                }), /* @__PURE__ */(0, import_jsx_runtime.jsxs)("button", {
                  type: "button",
                  onClick: function onClick() {
                    return setTool("highlighter");
                  },
                  className: toolBtn(tool === "highlighter"),
                  title: "قلم تمييز",
                  children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)(Highlighter, {
                    className: "w-4 h-4"
                  }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("span", {
                    children: "تمييز"
                  })]
                }), /* @__PURE__ */(0, import_jsx_runtime.jsxs)("button", {
                  type: "button",
                  onClick: function onClick() {
                    return setTool("laser");
                  },
                  className: toolBtn(tool === "laser"),
                  title: "مؤشر ليزر مؤقت",
                  children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)(Sparkles, {
                    className: "w-4 h-4"
                  }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("span", {
                    children: "ليزر"
                  })]
                }), /* @__PURE__ */(0, import_jsx_runtime.jsxs)("button", {
                  type: "button",
                  onClick: function onClick() {
                    return setTool("eraser");
                  },
                  className: toolBtn(tool === "eraser"),
                  title: "ممحاة حرة",
                  children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)(Eraser, {
                    className: "w-4 h-4"
                  }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("span", {
                    children: "ممحاة"
                  })]
                }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("button", {
                  type: "button",
                  onClick: function onClick() {
                    return setTool("eraserObject");
                  },
                  className: toolBtn(tool === "eraserObject"),
                  title: "مسح مسار كامل بنقرة واحدة",
                  children: /* @__PURE__ */(0, import_jsx_runtime.jsx)("span", {
                    children: "مسح عنصر"
                  })
                }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("span", {
                  className: "w-px h-6 bg-slate-300 dark:bg-slate-700 mx-0.5 shrink-0"
                }), /* @__PURE__ */(0, import_jsx_runtime.jsxs)("button", {
                  type: "button",
                  onClick: function onClick() {
                    return addTextElement();
                  },
                  className: toolBtn(false),
                  title: "إضافة نص (عربي / إنجليزي / تركي)",
                  children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)(Type, {
                    className: "w-4 h-4"
                  }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("span", {
                    children: "نص"
                  })]
                }), /* @__PURE__ */(0, import_jsx_runtime.jsxs)("button", {
                  type: "button",
                  onClick: function onClick() {
                    return setMathPaletteOpen(function (v) {
                      return !v;
                    });
                  },
                  onMouseDown: function onMouseDown(e) {
                    return e.preventDefault();
                  },
                  className: toolBtn(mathPaletteOpen),
                  title: "شريط الرموز والكسور السريع داخل النص",
                  children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)("span", {
                    className: "font-mono font-bold text-amber-500",
                    children: "∑"
                  }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("span", {
                    children: "رموز"
                  })]
                }), /* @__PURE__ */(0, import_jsx_runtime.jsxs)("button", {
                  type: "button",
                  onClick: function onClick() {
                    return setEquationModal({
                      open: true
                    });
                  },
                  className: "flex items-center gap-1.5 px-3 py-2 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer",
                  title: "إدراج معادلة KaTeX (كسور، جذور، أسس، أنظمة)",
                  children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)(Sigma, {
                    className: "w-4 h-4"
                  }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("span", {
                    children: "معادلة KaTeX"
                  })]
                }), /* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
                  className: "relative",
                  children: [/* @__PURE__ */(0, import_jsx_runtime.jsxs)("button", {
                    type: "button",
                    onClick: function onClick() {
                      setShapesMenuOpen(function (v) {
                        return !v;
                      });
                      setBgMenuOpen(false);
                      setExportMenuOpen(false);
                    },
                    className: toolBtn(shapesMenuOpen),
                    title: "أشكال هندسية",
                    children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)(Shapes, {
                      className: "w-4 h-4"
                    }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("span", {
                      children: "هندسة"
                    })]
                  }), shapesMenuOpen && /* @__PURE__ */(0, import_jsx_runtime.jsx)("div", {
                    className: "fixed mt-2 w-52 max-h-80 overflow-y-auto studio-scroll rounded-2xl bg-white dark:bg-[#18243d] border border-slate-200 dark:border-slate-700 shadow-2xl p-1.5 z-50 space-y-0.5",
                    children: GEOMETRY_CATALOG.map(function (g) {
                      return /* @__PURE__ */(0, import_jsx_runtime.jsx)("button", {
                        type: "button",
                        onClick: function onClick() {
                          return addGeometryElement(g.kind);
                        },
                        className: "w-full text-right px-3 py-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-700/70 text-xs font-semibold cursor-pointer",
                        children: g.label
                      }, g.kind);
                    })
                  })]
                }), /* @__PURE__ */(0, import_jsx_runtime.jsxs)("button", {
                  type: "button",
                  onClick: function onClick() {
                    var _imageUploadRef$curre;
                    return (_imageUploadRef$curre = imageUploadRef.current) === null || _imageUploadRef$curre === void 0 ? void 0 : _imageUploadRef$curre.click();
                  },
                  className: toolBtn(false),
                  title: "إدراج صورة",
                  children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)(Image$1, {
                    className: "w-4 h-4"
                  }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("span", {
                    children: "صورة"
                  })]
                }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("input", {
                  ref: imageUploadRef,
                  type: "file",
                  accept: "image/*",
                  hidden: true,
                  onChange: function onChange(e) {
                    var _e$target$files;
                    var f = (_e$target$files = e.target.files) === null || _e$target$files === void 0 ? void 0 : _e$target$files[0];
                    if (f) handleImageFileUpload(f);
                    e.target.value = "";
                  }
                }), /* @__PURE__ */(0, import_jsx_runtime.jsxs)("button", {
                  type: "button",
                  onClick: function onClick() {
                    return setPdfModalOpen(true);
                  },
                  className: toolBtn(false),
                  title: "استيراد ملف أو كتاب PDF",
                  children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)(FileText, {
                    className: "w-4 h-4 text-amber-500"
                  }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("span", {
                    children: "PDF"
                  })]
                }), /* @__PURE__ */(0, import_jsx_runtime.jsxs)("button", {
                  type: "button",
                  onClick: function onClick() {
                    return setPptxModalOpen(true);
                  },
                  className: toolBtn(false),
                  title: "استيراد عرض PowerPoint (.pptx) إلى الشرائح",
                  children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)(Presentation, {
                    className: "w-4 h-4 text-sky-500"
                  }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("span", {
                    children: "PPTX"
                  })]
                }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("span", {
                  className: "w-px h-6 bg-slate-300 dark:bg-slate-700 mx-0.5 shrink-0"
                }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("button", {
                  type: "button",
                  onClick: handleUndo,
                  disabled: undoStack.length === 0,
                  className: "p-2 rounded-xl bg-slate-100 dark:bg-[#1b2742] hover:bg-slate-200 dark:hover:bg-[#243456] disabled:opacity-35 cursor-pointer disabled:cursor-default",
                  title: "تراجع (Ctrl+Z)",
                  children: /* @__PURE__ */(0, import_jsx_runtime.jsx)(Undo2, {
                    className: "w-4 h-4"
                  })
                }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("button", {
                  type: "button",
                  onClick: handleRedo,
                  disabled: redoStack.length === 0,
                  className: "p-2 rounded-xl bg-slate-100 dark:bg-[#1b2742] hover:bg-slate-200 dark:hover:bg-[#243456] disabled:opacity-35 cursor-pointer disabled:cursor-default",
                  title: "إعادة (Ctrl+Shift+Z)",
                  children: /* @__PURE__ */(0, import_jsx_runtime.jsx)(Redo2, {
                    className: "w-4 h-4"
                  })
                })]
              }), /* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
                className: "flex items-center gap-1.5 shrink-0",
                children: [/* @__PURE__ */(0, import_jsx_runtime.jsxs)("button", {
                  type: "button",
                  onClick: function onClick() {
                    return setRecPanelOpen(function (v) {
                      return !v;
                    });
                  },
                  className: "flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold whitespace-nowrap cursor-pointer ".concat(isRecording ? "bg-red-600 text-white" : "bg-slate-100 dark:bg-[#1b2742] hover:bg-slate-200 dark:hover:bg-[#243456]"),
                  title: "استوديو تسجيل الدرس والكاميرا",
                  children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)(Video, {
                    className: "w-4 h-4 text-red-500"
                  }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("span", {
                    children: isRecording ? "جاري التسجيل" : "تسجيل"
                  })]
                }), /* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
                  className: "relative",
                  children: [/* @__PURE__ */(0, import_jsx_runtime.jsxs)("button", {
                    type: "button",
                    onClick: function onClick() {
                      setExportMenuOpen(function (v) {
                        return !v;
                      });
                      setShapesMenuOpen(false);
                      setBgMenuOpen(false);
                    },
                    className: toolBtn(exportMenuOpen),
                    title: "تصدير PDF / PNG / لقطة شاشة",
                    children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)(Download, {
                      className: "w-4 h-4"
                    }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("span", {
                      children: "تصدير"
                    })]
                  }), exportMenuOpen && /* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
                    className: "fixed left-16 mt-2 w-60 rounded-2xl bg-white dark:bg-[#18243d] border border-slate-200 dark:border-slate-700 shadow-2xl p-1.5 z-50 space-y-1",
                    children: [/* @__PURE__ */(0, import_jsx_runtime.jsxs)("button", {
                      type: "button",
                      onClick: function onClick() {
                        setExportMenuOpen(false);
                        setPptxExportOpen(true);
                      },
                      className: "w-full text-right px-3 py-2 rounded-xl hover:bg-amber-500/15 text-xs font-bold text-amber-600 dark:text-amber-400 cursor-pointer flex items-center justify-between",
                      children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)("span", {
                        children: "تصدير PowerPoint (.pptx)"
                      }), /* @__PURE__ */(0, import_jsx_runtime.jsx)(Presentation, {
                        className: "w-3.5 h-3.5"
                      })]
                    }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("button", {
                      type: "button",
                      onClick: function onClick() {
                        setExportMenuOpen(false);
                        setPdfExportOpen(true);
                      },
                      className: "w-full text-right px-3 py-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-700/70 text-xs font-semibold cursor-pointer",
                      children: "تصدير إلى ملف PDF"
                    }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("button", {
                      type: "button",
                      onClick: function () {
                        var _onClick = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee4() {
                          var res, _t8;
                          return _regenerator().w(function (_context5) {
                            while (1) switch (_context5.p = _context5.n) {
                              case 0:
                                setExportMenuOpen(false);
                                _context5.p = 1;
                                _context5.n = 2;
                                return downloadPagePng(page, "".concat(project.title, "_").concat(page.title));
                              case 2:
                                res = _context5.v;
                                onToast(res.native ? res.shared ? "تم فتح نافذة حفظ ومشاركة الصورة PNG" : "\u062A\u0645 \u062D\u0641\u0638 \u0627\u0644\u0635\u0648\u0631\u0629 PNG \u0641\u064A: ".concat(res.path) : "تم تنزيل صورة PNG عالية الجودة", "success");
                                _context5.n = 4;
                                break;
                              case 3:
                                _context5.p = 3;
                                _t8 = _context5.v;
                                onToast(_t8 instanceof Error ? _t8.message : "تعذر تصدير صورة PNG", "error");
                              case 4:
                                return _context5.a(2);
                            }
                          }, _callee4, null, [[1, 3]]);
                        }));
                        function onClick() {
                          return _onClick.apply(this, arguments);
                        }
                        return onClick;
                      }(),
                      className: "w-full text-right px-3 py-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-700/70 text-xs font-semibold cursor-pointer",
                      children: "تصدير الصفحة كصورة PNG"
                    }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("button", {
                      type: "button",
                      onClick: function onClick() {
                        setExportMenuOpen(false);
                        setMediaModalOpen(true);
                      },
                      className: "w-full text-right px-3 py-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-700/70 text-xs font-semibold cursor-pointer",
                      children: "فتح مكتبة الوسائط"
                    }), /* @__PURE__ */(0, import_jsx_runtime.jsxs)("button", {
                      type: "button",
                      onClick: function onClick() {
                        setExportMenuOpen(false);
                        onOpenVideosLibrary();
                      },
                      className: "w-full text-right px-3 py-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-700/70 text-xs font-semibold cursor-pointer",
                      children: ["استوديو الفيديو (", videosCount, ")"]
                    })]
                  })]
                }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("button", {
                  type: "button",
                  onClick: onToggleTheme,
                  className: "p-2 rounded-xl bg-slate-100 dark:bg-[#1b2742] hover:bg-slate-200 dark:hover:bg-[#243456] cursor-pointer",
                  title: "تبديل المظهر",
                  children: settings.theme === "dark" ? /* @__PURE__ */(0, import_jsx_runtime.jsx)(Sun, {
                    className: "w-4 h-4 text-amber-400"
                  }) : /* @__PURE__ */(0, import_jsx_runtime.jsx)(Moon, {
                    className: "w-4 h-4"
                  })
                }), /* @__PURE__ */(0, import_jsx_runtime.jsxs)("button", {
                  type: "button",
                  onClick: function onClick() {
                    setSelectedIds([]);
                    setSelectedStrokeId(null);
                    setPresentationMode(true);
                  },
                  className: "flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-extrabold whitespace-nowrap cursor-pointer",
                  children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)(Presentation, {
                    className: "w-4 h-4"
                  }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("span", {
                    children: "وضع الشرح"
                  })]
                })]
              })]
            }), !presentationMode && /* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
              className: "px-3 py-1.5 bg-slate-50 dark:bg-[#0d1526] border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3 overflow-x-auto studio-scroll shrink-0 z-25 text-xs",
              children: [/* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
                className: "flex items-center gap-2 shrink-0",
                children: [/* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
                  className: "flex items-center gap-1 bg-white dark:bg-slate-900 px-2 py-1 rounded-xl border border-slate-200 dark:border-slate-800",
                  children: [PEN_COLORS.map(function (c) {
                    return /* @__PURE__ */(0, import_jsx_runtime.jsx)("button", {
                      type: "button",
                      onClick: function onClick() {
                        setColor(c);
                        if (selectedStrokeId) commitPages(function (pages, idx) {
                          return {
                            pages: pages.map(function (pg, i) {
                              return i === idx ? _objectSpread2(_objectSpread2({}, pg), {}, {
                                strokes: pg.strokes.map(function (s) {
                                  return s.id === selectedStrokeId ? _objectSpread2(_objectSpread2({}, s), {}, {
                                    color: c
                                  }) : s;
                                })
                              }) : pg;
                            })
                          };
                        });
                        if (singleSelectedEl) {
                          if (singleSelectedEl.type === "text") updateElement(singleSelectedEl.id, {
                            color: c
                          });
                          if (singleSelectedEl.type === "equation") updateElement(singleSelectedEl.id, {
                            color: c
                          });
                          if (singleSelectedEl.type === "geometry") updateElement(singleSelectedEl.id, {
                            strokeColor: c
                          });
                        }
                      },
                      className: "w-5 h-5 rounded-full border cursor-pointer transition-transform ".concat(color.toLowerCase() === c.toLowerCase() ? "ring-2 ring-amber-400 scale-115 border-white" : "border-slate-400"),
                      style: {
                        backgroundColor: c
                      }
                    }, c);
                  }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("input", {
                    type: "color",
                    value: color,
                    onChange: function onChange(e) {
                      return setColor(e.target.value);
                    },
                    className: "w-5 h-5 rounded cursor-pointer bg-transparent border-0 p-0",
                    title: "تخصيص اللون"
                  })]
                }), tool === "eraser" ? /* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
                  className: "flex items-center gap-1.5",
                  children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)("span", {
                    className: "text-slate-500",
                    children: "حجم الممحاة:"
                  }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("input", {
                    type: "range",
                    min: 8,
                    max: 60,
                    value: eraserSize,
                    onChange: function onChange(e) {
                      return setEraserSize(Number(e.target.value));
                    },
                    className: "w-20 accent-amber-500 cursor-pointer"
                  })]
                }) : tool === "highlighter" ? /* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
                  className: "flex items-center gap-1.5",
                  children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)("span", {
                    className: "text-slate-500",
                    children: "الشفافية:"
                  }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("input", {
                    type: "range",
                    min: 15,
                    max: 70,
                    value: Math.round(highlighterOpacity * 100),
                    onChange: function onChange(e) {
                      return setHighlighterOpacity(Number(e.target.value) / 100);
                    },
                    className: "w-20 accent-amber-500 cursor-pointer"
                  })]
                }) : /* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
                  className: "flex items-center gap-1.5",
                  children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)("span", {
                    className: "text-slate-500",
                    children: "السماكة:"
                  }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("input", {
                    type: "range",
                    min: 1,
                    max: 18,
                    value: penWidth,
                    onChange: function onChange(e) {
                      return setPenWidth(Number(e.target.value));
                    },
                    className: "w-20 accent-amber-500 cursor-pointer"
                  }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("span", {
                    className: "font-mono tabular-nums w-5 text-center",
                    children: penWidth
                  })]
                })]
              }), singleSelectedEl || selectedStrokeId ? /* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
                className: "flex items-center gap-2 shrink-0",
                children: [(singleSelectedEl === null || singleSelectedEl === void 0 ? void 0 : singleSelectedEl.type) === "text" && /* @__PURE__ */(0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, {
                  children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)("select", {
                    value: singleSelectedEl.fontSize,
                    onChange: function onChange(e) {
                      return updateElement(singleSelectedEl.id, {
                        fontSize: Number(e.target.value)
                      });
                    },
                    className: "rounded-lg bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 px-2 py-1 font-mono cursor-pointer",
                    children: [18, 22, 26, 30, 36, 44, 54].map(function (sz) {
                      return /* @__PURE__ */(0, import_jsx_runtime.jsxs)("option", {
                        value: sz,
                        children: [sz, "px"]
                      }, sz);
                    })
                  }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("button", {
                    type: "button",
                    onClick: function onClick() {
                      return updateElement(singleSelectedEl.id, {
                        dir: singleSelectedEl.dir === "rtl" ? "ltr" : "rtl",
                        align: singleSelectedEl.dir === "rtl" ? "left" : "right"
                      });
                    },
                    className: "px-2 py-1 rounded-lg bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 font-bold cursor-pointer",
                    title: "تبديل اتجاه النص RTL / LTR",
                    children: singleSelectedEl.dir === "rtl" ? "عربي RTL" : "LTR"
                  }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("button", {
                    type: "button",
                    onClick: function onClick() {
                      return updateElement(singleSelectedEl.id, {
                        bgColor: singleSelectedEl.bgColor === "transparent" ? "#fef3c7" : "transparent",
                        borderColor: singleSelectedEl.borderColor === "transparent" ? "#f59e0b" : "transparent"
                      });
                    },
                    className: "px-2 py-1 rounded-lg bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 cursor-pointer",
                    children: "إطار وخلفية"
                  })]
                }), (singleSelectedEl === null || singleSelectedEl === void 0 ? void 0 : singleSelectedEl.type) === "equation" && /* @__PURE__ */(0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, {
                  children: [/* @__PURE__ */(0, import_jsx_runtime.jsxs)("button", {
                    type: "button",
                    onClick: function onClick() {
                      return setEquationModal({
                        open: true,
                        editId: singleSelectedEl.id,
                        latex: singleSelectedEl.latex,
                        color: singleSelectedEl.color,
                        size: singleSelectedEl.fontSize,
                        bgColor: singleSelectedEl.bgColor
                      });
                    },
                    className: "flex items-center gap-1 px-2.5 py-1 rounded-lg bg-sky-600 text-white font-bold cursor-pointer",
                    title: "تعديل كود KaTeX للمعادلة",
                    children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)(Sigma, {
                      className: "w-3.5 h-3.5"
                    }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("span", {
                      children: "تعديل KaTeX"
                    })]
                  }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("select", {
                    value: singleSelectedEl.fontSize,
                    onChange: function onChange(e) {
                      return updateElement(singleSelectedEl.id, {
                        fontSize: Number(e.target.value)
                      });
                    },
                    className: "rounded-lg bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 px-2 py-1 font-mono cursor-pointer",
                    children: [22, 26, 30, 34, 38, 44, 52, 60].map(function (sz) {
                      return /* @__PURE__ */(0, import_jsx_runtime.jsxs)("option", {
                        value: sz,
                        children: [sz, "px"]
                      }, sz);
                    })
                  }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("button", {
                    type: "button",
                    onClick: function onClick() {
                      return updateElement(singleSelectedEl.id, {
                        bgColor: singleSelectedEl.bgColor === "transparent" ? "#ffffff" : "transparent"
                      });
                    },
                    className: "px-2 py-1 rounded-lg bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 cursor-pointer",
                    children: singleSelectedEl.bgColor === "transparent" ? "إضافة خلفية" : "خلفية شفافة"
                  })]
                }), (singleSelectedEl === null || singleSelectedEl === void 0 ? void 0 : singleSelectedEl.type) === "geometry" && singleSelectedEl.kind === "circle" && /* @__PURE__ */(0, import_jsx_runtime.jsx)("div", {
                  className: "flex items-center gap-1",
                  children: [{
                    k: "radius",
                    label: "نصف قطر"
                  }, {
                    k: "diameter",
                    label: "قطر"
                  }, {
                    k: "chord",
                    label: "وتر"
                  }, {
                    k: "tangent",
                    label: "مماس"
                  }].map(function (feat) {
                    var _singleSelectedEl$cir;
                    var cf = (_singleSelectedEl$cir = singleSelectedEl.circleFeatures) !== null && _singleSelectedEl$cir !== void 0 ? _singleSelectedEl$cir : {};
                    var on = Boolean(cf[feat.k]);
                    return /* @__PURE__ */(0, import_jsx_runtime.jsx)("button", {
                      type: "button",
                      onClick: function onClick() {
                        return updateElement(singleSelectedEl.id, {
                          circleFeatures: _objectSpread2(_objectSpread2({}, cf), {}, _defineProperty({}, feat.k, !on))
                        });
                      },
                      className: "px-2 py-1 rounded-lg border cursor-pointer ".concat(on ? "bg-sky-600 text-white border-sky-500" : "bg-white dark:bg-slate-800 border-slate-300 dark:border-slate-700"),
                      children: feat.label
                    }, feat.k);
                  })
                }), singleSelectedEl && /* @__PURE__ */(0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, {
                  children: [/* @__PURE__ */(0, import_jsx_runtime.jsxs)("select", {
                    value: singleSelectedEl.step || 0,
                    onChange: function onChange(e) {
                      return updateElement(singleSelectedEl.id, {
                        step: Number(e.target.value)
                      });
                    },
                    className: "rounded-lg bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 px-2 py-1 font-mono cursor-pointer",
                    title: "خطوة الظهور التدريجي",
                    children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)("option", {
                      value: 0,
                      children: "دائم (0)"
                    }), [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(function (st) {
                      return /* @__PURE__ */(0, import_jsx_runtime.jsxs)("option", {
                        value: st,
                        children: ["خطوة ", st]
                      }, st);
                    })]
                  }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("button", {
                    type: "button",
                    onClick: function onClick() {
                      return updateElement(singleSelectedEl.id, {
                        locked: !singleSelectedEl.locked
                      });
                    },
                    className: "p-1.5 rounded-lg bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 cursor-pointer",
                    title: singleSelectedEl.locked ? "إلغاء التثبيت" : "تثبيت العنصر",
                    children: singleSelectedEl.locked ? /* @__PURE__ */(0, import_jsx_runtime.jsx)(Lock, {
                      className: "w-3.5 h-3.5 text-amber-500"
                    }) : /* @__PURE__ */(0, import_jsx_runtime.jsx)(LockOpen, {
                      className: "w-3.5 h-3.5"
                    })
                  }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("button", {
                    type: "button",
                    onClick: copySelected,
                    className: "p-1.5 rounded-lg bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 cursor-pointer",
                    title: "نسخ العنصر",
                    children: /* @__PURE__ */(0, import_jsx_runtime.jsx)(Copy, {
                      className: "w-3.5 h-3.5"
                    })
                  })]
                }), /* @__PURE__ */(0, import_jsx_runtime.jsxs)("button", {
                  type: "button",
                  onClick: deleteSelected,
                  className: "flex items-center gap-1 px-2.5 py-1 rounded-lg bg-red-600 hover:bg-red-500 text-white font-bold cursor-pointer",
                  children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)(Trash2, {
                    className: "w-3.5 h-3.5"
                  }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("span", {
                    children: "حذف"
                  })]
                })]
              }) : /* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
                className: "flex items-center gap-1.5 shrink-0",
                children: [clipboardElements.length > 0 && /* @__PURE__ */(0, import_jsx_runtime.jsxs)("button", {
                  type: "button",
                  onClick: pasteClipboard,
                  className: "flex items-center gap-1 px-2.5 py-1 rounded-lg bg-sky-600 text-white font-bold cursor-pointer",
                  children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)(ClipboardPaste, {
                    className: "w-3.5 h-3.5"
                  }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("span", {
                    children: "لصق"
                  })]
                }), /* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
                  className: "relative",
                  children: [/* @__PURE__ */(0, import_jsx_runtime.jsxs)("button", {
                    type: "button",
                    onClick: function onClick() {
                      return setBgMenuOpen(function (v) {
                        return !v;
                      });
                    },
                    className: "flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 cursor-pointer",
                    children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)(Grid3x3, {
                      className: "w-3.5 h-3.5 text-amber-500"
                    }), /* @__PURE__ */(0, import_jsx_runtime.jsxs)("span", {
                      children: ["الخلفية:", " ", (_BACKGROUNDS$find = BACKGROUNDS.find(function (b) {
                        return b.id === page.background;
                      })) === null || _BACKGROUNDS$find === void 0 ? void 0 : _BACKGROUNDS$find.label]
                    })]
                  }), bgMenuOpen && /* @__PURE__ */(0, import_jsx_runtime.jsx)("div", {
                    className: "fixed mt-2 w-44 rounded-xl bg-white dark:bg-[#18243d] border border-slate-200 dark:border-slate-700 shadow-2xl p-1.5 z-50 space-y-1",
                    children: BACKGROUNDS.map(function (bg) {
                      return /* @__PURE__ */(0, import_jsx_runtime.jsx)("button", {
                        type: "button",
                        onClick: function onClick() {
                          updateCurrentPage({
                            background: bg.id,
                            customBgColor: void 0
                          });
                          setBgMenuOpen(false);
                        },
                        className: "w-full text-right px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ".concat(page.background === bg.id ? "bg-amber-500 text-slate-950 font-bold" : "hover:bg-slate-100 dark:hover:bg-slate-700"),
                        children: bg.label
                      }, bg.id);
                    })
                  })]
                }), /* @__PURE__ */(0, import_jsx_runtime.jsxs)("button", {
                  type: "button",
                  onClick: function onClick() {
                    return setRuler(function (r) {
                      return _objectSpread2(_objectSpread2({}, r), {}, {
                        visible: !r.visible
                      });
                    });
                  },
                  className: "flex items-center gap-1 px-2.5 py-1 rounded-lg border cursor-pointer ".concat(ruler.visible ? "bg-amber-500 text-slate-950 border-amber-400 font-bold" : "bg-white dark:bg-slate-800 border-slate-300 dark:border-slate-700"),
                  children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)(Ruler, {
                    className: "w-3.5 h-3.5"
                  }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("span", {
                    children: "مسطرة"
                  })]
                }), /* @__PURE__ */(0, import_jsx_runtime.jsxs)("button", {
                  type: "button",
                  onClick: function onClick() {
                    return setProtractor(function (p) {
                      return _objectSpread2(_objectSpread2({}, p), {}, {
                        visible: !p.visible
                      });
                    });
                  },
                  className: "flex items-center gap-1 px-2.5 py-1 rounded-lg border cursor-pointer ".concat(protractor.visible ? "bg-amber-500 text-slate-950 border-amber-400 font-bold" : "bg-white dark:bg-slate-800 border-slate-300 dark:border-slate-700"),
                  children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)(Compass, {
                    className: "w-3.5 h-3.5"
                  }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("span", {
                    children: "منقلة"
                  })]
                }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("button", {
                  type: "button",
                  onClick: function onClick() {
                    return setShowTimer(function (v) {
                      return !v;
                    });
                  },
                  className: "p-1.5 rounded-lg border cursor-pointer ".concat(showTimer ? "bg-amber-500 text-slate-950 border-amber-400" : "bg-white dark:bg-slate-800 border-slate-300 dark:border-slate-700"),
                  title: "مؤقت وساعة الحصة",
                  children: /* @__PURE__ */(0, import_jsx_runtime.jsx)(Clock, {
                    className: "w-3.5 h-3.5"
                  })
                }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("button", {
                  type: "button",
                  onClick: function onClick() {
                    return setShowCalc(function (v) {
                      return !v;
                    });
                  },
                  className: "p-1.5 rounded-lg border cursor-pointer ".concat(showCalc ? "bg-sky-600 text-white border-sky-500" : "bg-white dark:bg-slate-800 border-slate-300 dark:border-slate-700"),
                  title: "آلة حاسبة",
                  children: /* @__PURE__ */(0, import_jsx_runtime.jsx)(Calculator, {
                    className: "w-3.5 h-3.5"
                  })
                }), /* @__PURE__ */(0, import_jsx_runtime.jsxs)("button", {
                  type: "button",
                  onClick: function onClick() {
                    return setCurtainActive(function (v) {
                      return !v;
                    });
                  },
                  className: "flex items-center gap-1 px-2.5 py-1 rounded-lg border cursor-pointer ".concat(curtainActive ? "bg-amber-500 text-slate-950 border-amber-400 font-bold" : "bg-white dark:bg-slate-800 border-slate-300 dark:border-slate-700"),
                  title: "ستارة الكشف التدريجي (اسحبها للأسفل أثناء الشرح والتسجيل)",
                  children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)(PanelTopClose, {
                    className: "w-3.5 h-3.5"
                  }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("span", {
                    children: "ستارة الشرح"
                  })]
                }), pageMaxStep > 0 && /* @__PURE__ */(0, import_jsx_runtime.jsxs)("button", {
                  type: "button",
                  onClick: function onClick() {
                    return setStepRevealActive(function (v) {
                      return !v;
                    });
                  },
                  className: "flex items-center gap-1 px-2.5 py-1 rounded-lg border cursor-pointer ".concat(stepRevealActive ? "bg-sky-600 text-white border-sky-500 font-bold" : "bg-white dark:bg-slate-800 border-slate-300 dark:border-slate-700"),
                  title: "تشغيل/إيقاف الظهور التدريجي شوي شوي",
                  children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)(ListOrdered, {
                    className: "w-3.5 h-3.5"
                  }), /* @__PURE__ */(0, import_jsx_runtime.jsxs)("span", {
                    children: ["شوي شوي (", currentRevealStep, "/", pageMaxStep, ")"]
                  })]
                }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("button", {
                  type: "button",
                  onClick: function () {
                    var _onClick2 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee5() {
                      var res, _t9;
                      return _regenerator().w(function (_context6) {
                        while (1) switch (_context6.p = _context6.n) {
                          case 0:
                            _context6.p = 0;
                            _context6.n = 1;
                            return downloadPagePng(page, "screenshot_".concat(project.title));
                          case 1:
                            res = _context6.v;
                            onToast(res.native ? res.shared ? "تم فتح نافذة حفظ ومشاركة لقطة الشاشة" : "\u062A\u0645 \u062D\u0641\u0638 \u0644\u0642\u0637\u0629 \u0627\u0644\u0634\u0627\u0634\u0629 \u0641\u064A: ".concat(res.path) : "تم التقاط لقطة شاشة للسبورة وحفظها", "success");
                            _context6.n = 3;
                            break;
                          case 2:
                            _context6.p = 2;
                            _t9 = _context6.v;
                            onToast(_t9 instanceof Error ? _t9.message : "تعذر حفظ لقطة الشاشة", "error");
                          case 3:
                            return _context6.a(2);
                        }
                      }, _callee5, null, [[0, 2]]);
                    }));
                    function onClick() {
                      return _onClick2.apply(this, arguments);
                    }
                    return onClick;
                  }(),
                  className: "p-1.5 rounded-lg bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 cursor-pointer",
                  title: "لقطة شاشة PNG",
                  children: /* @__PURE__ */(0, import_jsx_runtime.jsx)(Camera, {
                    className: "w-3.5 h-3.5"
                  })
                }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("button", {
                  type: "button",
                  onClick: function onClick() {
                    return setClearConfirmOpen(true);
                  },
                  className: "px-2.5 py-1 rounded-lg bg-red-500/10 hover:bg-red-600 hover:text-white text-red-500 font-bold cursor-pointer",
                  children: "مسح السبورة"
                })]
              })]
            }), !presentationMode && mathPaletteOpen && /* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
              className: "px-3 py-1.5 bg-[#18233b] text-white border-b border-amber-500/40 flex items-center gap-1.5 overflow-x-auto studio-scroll shrink-0 z-25",
              children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)("button", {
                type: "button",
                onMouseDown: function onMouseDown(e) {
                  return e.preventDefault();
                },
                onClick: function onClick() {
                  return insertIntoTextBox("<span class=\"fr\" contenteditable=\"true\"><span>أ</span><span>ب</span></span>&nbsp;", true);
                },
                className: "px-3 py-1 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-extrabold whitespace-nowrap shrink-0 cursor-pointer",
                title: "إدراج كسر بسط ومقام قابل للتعديل",
                children: "a/b كسر"
              }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("span", {
                className: "w-px h-5 bg-slate-600 mx-0.5 shrink-0"
              }), MATH_PALETTE_SYMBOLS.map(function (sym) {
                return /* @__PURE__ */(0, import_jsx_runtime.jsx)("button", {
                  type: "button",
                  onMouseDown: function onMouseDown(e) {
                    return e.preventDefault();
                  },
                  onClick: function onClick() {
                    return insertIntoTextBox(sym, false);
                  },
                  className: "px-2.5 py-1 rounded-lg bg-[#2b3b5e] hover:bg-sky-600 text-white text-base font-semibold whitespace-nowrap shrink-0 cursor-pointer",
                  children: sym
                }, sym);
              })]
            }), /* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
              className: "flex-1 flex min-h-0 overflow-hidden relative",
              children: [!presentationMode && pagesPanelOpen && /* @__PURE__ */(0, import_jsx_runtime.jsxs)("aside", {
                className: "w-52 shrink-0 bg-white dark:bg-[#0f172a] border-l border-slate-200 dark:border-slate-800 p-3 flex flex-col gap-3 overflow-y-auto studio-scroll z-20",
                children: [/* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
                  className: "flex items-center justify-between gap-1",
                  children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)("span", {
                    className: "text-xs font-bold whitespace-nowrap",
                    children: "صفحات الدرس"
                  }), /* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
                    className: "flex items-center gap-1",
                    children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)("button", {
                      type: "button",
                      onClick: function onClick() {
                        return onUpdateProject(_objectSpread2(_objectSpread2({}, project), {}, {
                          mode: project.mode === "infinite" ? "pages" : "infinite"
                        }));
                      },
                      className: "text-[10px] px-2 py-0.5 rounded bg-sky-600/15 text-sky-500 font-bold cursor-pointer whitespace-nowrap",
                      children: project.mode === "infinite" ? "سبورة ممتدة" : "وضع الصفحات"
                    }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("button", {
                      type: "button",
                      onClick: function onClick() {
                        return setPagesPanelOpen(false);
                      },
                      className: "p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 dark:text-slate-400 cursor-pointer",
                      title: "إغلاق قائمة الصفحات",
                      "aria-label": "إغلاق قائمة الصفحات",
                      children: /* @__PURE__ */(0, import_jsx_runtime.jsx)(X, {
                        className: "w-3.5 h-3.5"
                      })
                    })]
                  })]
                }), /* @__PURE__ */(0, import_jsx_runtime.jsxs)("button", {
                  type: "button",
                  onClick: function onClick() {
                    var nextPg = createPageFromTemplate(project.template, "\u0627\u0644\u0635\u0641\u062D\u0629 ".concat(project.pages.length + 1));
                    commitPages(function (pages) {
                      return {
                        pages: [].concat(_toConsumableArray(pages), [nextPg]),
                        activePageIndex: pages.length
                      };
                    });
                  },
                  className: "w-full flex items-center justify-center gap-1.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-extrabold cursor-pointer",
                  children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)(Plus, {
                    className: "w-4 h-4"
                  }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("span", {
                    children: "إضافة صفحة"
                  })]
                }), /* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
                  className: "grid grid-cols-2 gap-1.5",
                  children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)("button", {
                    type: "button",
                    onClick: function onClick() {
                      var cover = createProportionCoverPage({
                        subject: project.subject ? "".concat(project.grade, " - ").concat(project.subject) : void 0,
                        unit: project.unit,
                        title: project.title,
                        teacher: project.teacher
                      });
                      commitPages(function (pages) {
                        return {
                          pages: [].concat(_toConsumableArray(pages), [cover]),
                          activePageIndex: pages.length
                        };
                      });
                    },
                    className: "px-2 py-1.5 rounded-lg bg-[#0b1220] text-amber-400 border border-amber-500/50 text-[11px] font-bold cursor-pointer hover:bg-[#1e293b]",
                    title: "إضافة غلاف سبورة التناسب",
                    children: "+ غلاف التناسب"
                  }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("button", {
                    type: "button",
                    onClick: function onClick() {
                      var propPg = createPageFromTemplate("proportion", project.title || "\u0634\u0631\u064A\u062D\u0629 ".concat(project.pages.length + 1));
                      commitPages(function (pages) {
                        return {
                          pages: [].concat(_toConsumableArray(pages), [propPg]),
                          activePageIndex: pages.length
                        };
                      });
                    },
                    className: "px-2 py-1.5 rounded-lg bg-[#111a2e] text-white border border-sky-500/40 text-[11px] font-bold cursor-pointer hover:bg-[#1e293b]",
                    title: "إضافة شريحة بترويسة سبورة التناسب",
                    children: "+ شريحة التناسب"
                  })]
                }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("div", {
                  className: "space-y-2 flex-1",
                  children: project.pages.map(function (pg, idx) {
                    return /* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
                      onClick: function onClick() {
                        return onUpdateProject(_objectSpread2(_objectSpread2({}, project), {}, {
                          activePageIndex: idx
                        }));
                      },
                      className: "p-2.5 rounded-xl border cursor-pointer transition-colors ".concat(idx === activePageIdx ? "border-amber-500 bg-amber-500/10" : "border-slate-200 dark:border-slate-800 hover:border-slate-400"),
                      children: [/* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
                        className: "flex items-center justify-between text-xs font-bold",
                        children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)("span", {
                          className: "truncate",
                          children: pg.title
                        }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("span", {
                          className: "font-mono text-[11px] text-slate-400",
                          children: idx + 1
                        })]
                      }), /* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
                        className: "flex items-center justify-between mt-2 text-[11px] text-slate-400",
                        children: [/* @__PURE__ */(0, import_jsx_runtime.jsxs)("span", {
                          children: [pg.strokes.length + pg.elements.length, " عنصر"]
                        }), /* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
                          className: "flex items-center gap-1",
                          onClick: function onClick(e) {
                            return e.stopPropagation();
                          },
                          children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)("button", {
                            type: "button",
                            onClick: function onClick() {
                              var clone = _objectSpread2(_objectSpread2({}, structuredClone(pg)), {}, {
                                id: makeId("pg"),
                                title: "".concat(pg.title, " (\u0646\u0633\u062E\u0629)")
                              });
                              commitPages(function (pages) {
                                var next = _toConsumableArray(pages);
                                next.splice(idx + 1, 0, clone);
                                return {
                                  pages: next,
                                  activePageIndex: idx + 1
                                };
                              });
                            },
                            className: "p-1 rounded hover:bg-slate-200 dark:hover:bg-slate-700 cursor-pointer",
                            title: "نسخ الصفحة",
                            children: /* @__PURE__ */(0, import_jsx_runtime.jsx)(Copy, {
                              className: "w-3 h-3"
                            })
                          }), project.pages.length > 1 && /* @__PURE__ */(0, import_jsx_runtime.jsx)("button", {
                            type: "button",
                            onClick: function onClick() {
                              commitPages(function (pages) {
                                return {
                                  pages: pages.filter(function (_, i) {
                                    return i !== idx;
                                  }),
                                  activePageIndex: Math.max(0, idx - 1)
                                };
                              });
                            },
                            className: "p-1 rounded hover:bg-red-500/20 text-red-500 cursor-pointer",
                            title: "حذف الصفحة",
                            children: /* @__PURE__ */(0, import_jsx_runtime.jsx)(Trash2, {
                              className: "w-3 h-3"
                            })
                          })]
                        })]
                      })]
                    }, pg.id);
                  })
                })]
              }), /* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
                ref: viewportRef,
                style: _objectSpread2(_objectSpread2({}, bgStyle), {}, {
                  touchAction: "none"
                }),
                onPointerDown: handleBoardPointerDown,
                onPointerMove: handleBoardPointerMove,
                onPointerUp: handleBoardPointerUp,
                onPointerCancel: handleBoardPointerUp,
                onWheel: handleWheel,
                className: "flex-1 relative overflow-hidden touch-none select-none ".concat(tool === "pan" ? "cursor-grab active:cursor-grabbing" : tool === "pen" || tool === "finePen" || tool === "thickPen" || tool === "highlighter" ? "cursor-crosshair" : tool === "eraser" || tool === "eraserObject" ? "cursor-cell" : "cursor-default"),
                children: [page.background === "geometry" && /* @__PURE__ */(0, import_jsx_runtime.jsxs)("svg", {
                  className: "absolute inset-0 w-full h-full pointer-events-none",
                  style: {
                    transform: "translate(".concat(project.viewport.x, "px, ").concat(project.viewport.y, "px) scale(").concat(project.viewport.zoom, ")"),
                    transformOrigin: "0 0",
                    overflow: "visible"
                  },
                  children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)("line", {
                    x1: -4e3,
                    y1: 360,
                    x2: 4e3,
                    y2: 360,
                    stroke: "#0284c7",
                    strokeOpacity: .45,
                    strokeWidth: 2
                  }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("line", {
                    x1: 640,
                    y1: -4e3,
                    x2: 640,
                    y2: 4e3,
                    stroke: "#0284c7",
                    strokeOpacity: .45,
                    strokeWidth: 2
                  })]
                }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("div", {
                  style: {
                    transform: "translate(".concat(project.viewport.x, "px, ").concat(project.viewport.y, "px) scale(").concat(project.viewport.zoom, ")"),
                    transformOrigin: "0 0"
                  },
                  className: "absolute top-0 left-0 pointer-events-none",
                  children: page.elements.map(function (el) {
                    if (el.hidden) return null;
                    if (stepRevealActive && pageMaxStep > 0 && (el.step || 0) > currentRevealStep) return null;
                    var isSelected = selectedIds.includes(el.id);
                    var isEditing = editingTextId === el.id;
                    return /* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
                      style: {
                        position: "absolute",
                        left: el.x,
                        top: el.y,
                        width: el.width,
                        minHeight: el.height,
                        transform: "rotate(".concat(el.rotation, "deg)"),
                        pointerEvents: isInkMode ? "none" : "auto"
                      },
                      onPointerDown: function onPointerDown(e) {
                        return startTransformElement(e, el, "move");
                      },
                      onDoubleClick: function onDoubleClick(e) {
                        e.stopPropagation();
                        if (el.locked) return;
                        if (el.type === "text") setEditingTextId(el.id);
                        if (el.type === "equation") setEquationModal({
                          open: true,
                          editId: el.id,
                          latex: el.latex,
                          color: el.color,
                          size: el.fontSize,
                          bgColor: el.bgColor
                        });
                      },
                      className: "".concat(isSelected ? "ring-2 ring-sky-500 ring-offset-2 ring-offset-transparent" : "", " ").concat(el.locked ? "cursor-default" : "cursor-move"),
                      children: [el.type === "text" && /* @__PURE__ */(0, import_jsx_runtime.jsx)("div", {
                        ref: function ref(node) {
                          if (!node) return;
                          if (isEditing) {
                            focusedTextElRef.current = {
                              id: el.id,
                              dom: node
                            };
                            if (node.dataset.editingInit !== el.id) {
                              node.dataset.editingInit = el.id;
                              node.innerHTML = el.html;
                              requestAnimationFrame(function () {
                                try {
                                  node.focus();
                                } catch (_unused9) {}
                              });
                            }
                          } else if (node.dataset.editingInit) delete node.dataset.editingInit;
                        },
                        dir: el.dir,
                        contentEditable: isEditing,
                        suppressContentEditableWarning: true,
                        onFocus: function onFocus(e) {
                          focusedTextElRef.current = {
                            id: el.id,
                            dom: e.currentTarget
                          };
                        },
                        onBlur: function onBlur(e) {
                          updateElement(el.id, {
                            html: e.currentTarget.innerHTML
                          });
                          setEditingTextId(null);
                        },
                        style: {
                          fontSize: el.fontSize,
                          fontWeight: el.bold ? 700 : 400,
                          whiteSpace: "pre-wrap",
                          color: el.color,
                          backgroundColor: el.bgColor,
                          border: el.borderColor && el.borderColor !== "transparent" ? "2px solid ".concat(el.borderColor) : "none",
                          borderRadius: 12,
                          padding: "10px 14px",
                          textAlign: el.align,
                          fontFamily: el.fontFamily === "display" ? "var(--font-display)" : el.fontFamily === "mono" ? "var(--font-mono)" : "var(--font-sans)",
                          lineHeight: 1.55
                        },
                        className: "w-full h-full outline-none break-words ".concat(isEditing ? "cursor-text select-text ring-2 ring-sky-500" : "select-none"),
                        dangerouslySetInnerHTML: isEditing ? void 0 : {
                          __html: el.html
                        }
                      }), el.type === "equation" && /* @__PURE__ */(0, import_jsx_runtime.jsx)("div", {
                        style: {
                          color: el.color,
                          fontSize: el.fontSize,
                          backgroundColor: el.bgColor
                        },
                        className: "katex-box w-full h-full flex items-center justify-center p-2 rounded-xl",
                        dangerouslySetInnerHTML: {
                          __html: katex.renderToString(el.latex || "\\square", {
                            throwOnError: false,
                            displayMode: true
                          })
                        }
                      }), el.type === "geometry" && /* @__PURE__ */(0, import_jsx_runtime.jsx)("div", {
                        style: {
                          width: el.width,
                          height: el.height
                        },
                        children: /* @__PURE__ */(0, import_jsx_runtime.jsx)(GeometryRenderer, {
                          el: el,
                          selected: isSelected,
                          onDragVertex: function onDragVertex(vi, ev) {
                            return startDragTriangleVertex(el, vi, ev);
                          }
                        })
                      }), el.type === "image" && /* @__PURE__ */(0, import_jsx_runtime.jsx)("img", {
                        src: el.src,
                        alt: el.sourceName || "صورة",
                        draggable: false,
                        style: {
                          width: el.width,
                          height: el.height,
                          opacity: el.opacity,
                          borderRadius: el.borderRadius,
                          objectFit: "contain"
                        },
                        className: "block select-none pointer-events-none"
                      }), isSelected && !el.locked && !isEditing && /* @__PURE__ */(0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, {
                        children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)("div", {
                          onPointerDown: function onPointerDown(e) {
                            return startTransformElement(e, el, "resize");
                          },
                          className: "absolute -bottom-2 -left-2 w-4 h-4 rounded-full bg-sky-500 border-2 border-white shadow cursor-nwse-resize",
                          title: "تغيير الحجم"
                        }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("div", {
                          onPointerDown: function onPointerDown(e) {
                            return startTransformElement(e, el, "rotate");
                          },
                          className: "absolute -top-6 left-1/2 -translate-x-1/2 w-5 h-5 rounded-full bg-amber-500 text-slate-950 flex items-center justify-center shadow cursor-grab",
                          title: "تدوير",
                          children: /* @__PURE__ */(0, import_jsx_runtime.jsx)(RotateCw, {
                            className: "w-3 h-3"
                          })
                        })]
                      })]
                    }, el.id);
                  })
                }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("canvas", {
                  ref: inkCanvasRef,
                  style: {
                    touchAction: "none"
                  },
                  className: "absolute inset-0 w-full h-full pointer-events-none z-10"
                }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("canvas", {
                  ref: laserCanvasRef,
                  className: "absolute inset-0 w-full h-full pointer-events-none z-20"
                }), cameraConfig.active && /* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
                  ref: camPipRef,
                  onPointerDown: startDragCameraPip,
                  style: cameraConfig.xPct !== void 0 && cameraConfig.yPct !== void 0 ? {
                    left: "".concat(cameraConfig.xPct * 100, "%"),
                    top: "".concat(cameraConfig.yPct * 100, "%"),
                    touchAction: "none"
                  } : {
                    touchAction: "none"
                  },
                  title: "اسحب الكاميرا لوضعها في أي مكان على السبورة",
                  className: "group absolute z-30 overflow-hidden border-2 border-amber-400 shadow-2xl bg-slate-900 cursor-move touch-none ".concat(cameraConfig.xPct !== void 0 && cameraConfig.yPct !== void 0 ? "" : {
                    "bottom-left": "left-5 bottom-16",
                    "bottom-right": "right-5 bottom-16",
                    "top-left": "left-5 top-5",
                    "top-right": "right-5 top-5"
                  }[cameraConfig.corner], " ").concat(cameraConfig.shape === "circle" ? cameraConfig.size === "sm" ? "w-28 h-28 rounded-full" : cameraConfig.size === "lg" ? "w-48 h-48 rounded-full" : "w-36 h-36 rounded-full" : cameraConfig.size === "sm" ? "w-44 h-26 rounded-xl" : cameraConfig.size === "lg" ? "w-80 h-44 rounded-xl" : "w-60 h-34 rounded-xl"),
                  children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)("video", {
                    ref: camVideoRef,
                    autoPlay: true,
                    muted: true,
                    playsInline: true,
                    className: "w-full h-full object-cover pointer-events-none ".concat(cameraConfig.mirrored ? "-scale-x-100" : "")
                  }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("div", {
                    className: "absolute top-1 left-1/2 -translate-x-1/2 px-1.5 py-0.5 rounded-full bg-black/60 text-amber-300 opacity-75 group-hover:opacity-100 pointer-events-none",
                    children: /* @__PURE__ */(0, import_jsx_runtime.jsx)(GripHorizontal, {
                      className: "w-3.5 h-3.5"
                    })
                  })]
                }), (!presentationMode || !hideControlsInPresent) && /* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
                  className: "absolute bottom-3 right-3 z-35 flex items-center gap-1 px-2 py-1.5 rounded-xl bg-white/90 dark:bg-[#111a2e]/90 backdrop-blur-md border border-slate-200 dark:border-slate-700 shadow-lg text-xs",
                  children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)("button", {
                    type: "button",
                    onClick: function onClick() {
                      return onUpdateProject(_objectSpread2(_objectSpread2({}, project), {}, {
                        viewport: _objectSpread2(_objectSpread2({}, project.viewport), {}, {
                          x: project.viewport.x + 240
                        })
                      }));
                    },
                    className: "p-1.5 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-800 cursor-pointer",
                    title: "تحريك السبورة لليمين",
                    children: /* @__PURE__ */(0, import_jsx_runtime.jsx)(ChevronRight, {
                      className: "w-3.5 h-3.5"
                    })
                  }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("button", {
                    type: "button",
                    onClick: function onClick() {
                      return onUpdateProject(_objectSpread2(_objectSpread2({}, project), {}, {
                        viewport: _objectSpread2(_objectSpread2({}, project.viewport), {}, {
                          x: project.viewport.x - 240
                        })
                      }));
                    },
                    className: "p-1.5 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-800 cursor-pointer",
                    title: "تحريك السبورة لليسار",
                    children: /* @__PURE__ */(0, import_jsx_runtime.jsx)(ChevronLeft, {
                      className: "w-3.5 h-3.5"
                    })
                  }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("span", {
                    className: "w-px h-4 bg-slate-300 dark:bg-slate-700 mx-0.5"
                  }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("button", {
                    type: "button",
                    onClick: function onClick() {
                      return setZoomLevel(project.viewport.zoom - .15);
                    },
                    className: "p-1.5 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-800 cursor-pointer",
                    title: "تصغير",
                    children: /* @__PURE__ */(0, import_jsx_runtime.jsx)(ZoomOut, {
                      className: "w-3.5 h-3.5"
                    })
                  }), /* @__PURE__ */(0, import_jsx_runtime.jsxs)("button", {
                    type: "button",
                    onClick: resetViewport,
                    className: "px-2 py-1 rounded-lg font-mono tabular-nums font-bold hover:bg-slate-200 dark:hover:bg-slate-800 cursor-pointer",
                    title: "إعادة التكبير إلى 100%",
                    children: [Math.round(project.viewport.zoom * 100), "%"]
                  }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("button", {
                    type: "button",
                    onClick: function onClick() {
                      return setZoomLevel(project.viewport.zoom + .15);
                    },
                    className: "p-1.5 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-800 cursor-pointer",
                    title: "تكبير",
                    children: /* @__PURE__ */(0, import_jsx_runtime.jsx)(ZoomIn, {
                      className: "w-3.5 h-3.5"
                    })
                  }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("span", {
                    className: "w-px h-4 bg-slate-300 dark:bg-slate-700 mx-0.5"
                  }), /* @__PURE__ */(0, import_jsx_runtime.jsxs)("button", {
                    type: "button",
                    onClick: resetViewport,
                    className: "flex items-center gap-1 px-2 py-1 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-800 cursor-pointer",
                    title: "العودة إلى موضع الكتابة",
                    children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)(Focus, {
                      className: "w-3.5 h-3.5 text-amber-500"
                    }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("span", {
                      className: "hidden sm:inline",
                      children: "موضع البداية"
                    })]
                  }), /* @__PURE__ */(0, import_jsx_runtime.jsxs)("button", {
                    type: "button",
                    onClick: fitAllContent,
                    className: "flex items-center gap-1 px-2 py-1 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-800 cursor-pointer",
                    title: "عرض كامل محتوى السبورة",
                    children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)(Maximize, {
                      className: "w-3.5 h-3.5 text-sky-500"
                    }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("span", {
                      className: "hidden sm:inline",
                      children: "عرض الكل"
                    })]
                  })]
                }), curtainActive && /* @__PURE__ */(0, import_jsx_runtime.jsx)("div", {
                  style: {
                    top: "".concat(curtainPercent, "%")
                  },
                  onPointerMove: function onPointerMove(e) {
                    if (!curtainDragRef.current || !viewportRef.current) return;
                    var rect = viewportRef.current.getBoundingClientRect();
                    var pct = (e.clientY - rect.top) / Math.max(1, rect.height) * 100;
                    setCurtainPercent(Math.max(8, Math.min(96, Math.round(pct))));
                  },
                  onPointerUp: function onPointerUp(e) {
                    if (curtainDragRef.current) {
                      curtainDragRef.current = false;
                      try {
                        e.currentTarget.releasePointerCapture(e.pointerId);
                      } catch (_unused10) {}
                    }
                  },
                  onPointerDown: function onPointerDown(e) {
                    return e.stopPropagation();
                  },
                  className: "absolute inset-x-0 bottom-0 z-25 bg-slate-950/95 border-t-4 border-amber-500 flex flex-col items-center select-none",
                  children: /* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
                    onPointerDown: function onPointerDown(e) {
                      e.stopPropagation();
                      curtainDragRef.current = true;
                      e.currentTarget.setPointerCapture(e.pointerId);
                    },
                    onPointerMove: function onPointerMove(e) {
                      if (!curtainDragRef.current || !viewportRef.current) return;
                      var rect = viewportRef.current.getBoundingClientRect();
                      var pct = (e.clientY - rect.top) / Math.max(1, rect.height) * 100;
                      setCurtainPercent(Math.max(8, Math.min(96, Math.round(pct))));
                    },
                    onPointerUp: function onPointerUp(e) {
                      curtainDragRef.current = false;
                      try {
                        e.currentTarget.releasePointerCapture(e.pointerId);
                      } catch (_unused11) {}
                    },
                    className: "mt-2 px-5 py-1.5 rounded-full bg-amber-500 text-slate-950 text-xs font-extrabold cursor-ns-resize shadow-lg flex items-center gap-2 touch-none",
                    children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)(PanelTopClose, {
                      className: "w-3.5 h-3.5"
                    }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("span", {
                      children: "اسحب الستارة للأسفل للكشف تدريجياً"
                    })]
                  })
                }), presentationMode && (hideControlsInPresent ? /* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
                  ref: dockRef,
                  style: dockPos ? {
                    left: dockPos.x,
                    top: dockPos.y,
                    touchAction: "none"
                  } : void 0,
                  className: "fixed z-50 flex flex-col items-center gap-1.5 p-1.5 rounded-2xl bg-[#111a2e]/95 text-white border border-slate-700 shadow-2xl ".concat(dockPos ? "" : "left-2 top-1/2 -translate-y-1/2"),
                  children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)("div", {
                    onPointerDown: startDragDock,
                    className: "w-full flex items-center justify-center py-0.5 text-slate-400 hover:text-amber-400 cursor-move touch-none",
                    title: "اسحب الشريط لأي مكان",
                    children: /* @__PURE__ */(0, import_jsx_runtime.jsx)(GripHorizontal, {
                      className: "w-4 h-4"
                    })
                  }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("button", {
                    type: "button",
                    onClick: function onClick() {
                      return setHideControlsInPresent(false);
                    },
                    className: "p-2 rounded-xl bg-amber-500 text-slate-950 cursor-pointer",
                    title: "إظهار أدوات القلم والتسجيل",
                    children: /* @__PURE__ */(0, import_jsx_runtime.jsx)(Eye, {
                      className: "w-4 h-4"
                    })
                  }), isRecording && /* @__PURE__ */(0, import_jsx_runtime.jsxs)("button", {
                    type: "button",
                    onClick: stopRecording,
                    className: "flex flex-col items-center gap-0.5 px-1.5 py-1.5 rounded-xl bg-red-600 text-white text-[10px] font-mono tabular-nums font-bold cursor-pointer",
                    title: "إنهاء وحفظ التسجيل",
                    children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)(Square, {
                      className: "w-3 h-3 fill-current"
                    }), /* @__PURE__ */(0, import_jsx_runtime.jsxs)("span", {
                      children: [Math.floor(recSeconds / 60).toString().padStart(2, "0"), ":", (recSeconds % 60).toString().padStart(2, "0")]
                    })]
                  })]
                }) : /* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
                  ref: dockRef,
                  style: dockPos ? {
                    left: dockPos.x,
                    top: dockPos.y
                  } : void 0,
                  className: "fixed z-50 w-[224px] max-h-[92vh] overflow-y-auto studio-scroll flex flex-col gap-2 p-2.5 rounded-2xl bg-[#111a2e]/95 backdrop-blur-md text-white border border-slate-700/90 shadow-2xl text-xs ".concat(dockPos ? "" : "left-3 top-1/2 -translate-y-1/2"),
                  children: [/* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
                    className: "flex items-center justify-between gap-1 pb-1.5 border-b border-slate-700/80",
                    children: [/* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
                      onPointerDown: startDragDock,
                      className: "flex items-center gap-1 flex-1 min-w-0 cursor-move touch-none py-0.5 text-amber-400",
                      title: "اسحب الشريط لتحريكه لأي مكان في الشاشة",
                      children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)(GripHorizontal, {
                        className: "w-4 h-4 shrink-0"
                      }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("span", {
                        className: "text-[10px] font-bold truncate",
                        children: recordSource === "board" ? "اسحب للتحريك · مخفي بالفيديو" : "اسحب الشريط لأي مكان"
                      })]
                    }), /* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
                      className: "flex items-center gap-1 shrink-0",
                      children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)("button", {
                        type: "button",
                        onClick: function onClick() {
                          return setHideControlsInPresent(true);
                        },
                        className: "p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 cursor-pointer",
                        title: "طي الشريط",
                        children: /* @__PURE__ */(0, import_jsx_runtime.jsx)(EyeOff, {
                          className: "w-3.5 h-3.5"
                        })
                      }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("button", {
                        type: "button",
                        onClick: function onClick() {
                          setPresentationMode(false);
                          setHideControlsInPresent(false);
                        },
                        className: "p-1.5 rounded-lg bg-slate-800 hover:bg-red-600 text-slate-200 cursor-pointer",
                        title: "إنهاء وضع الشرح",
                        children: /* @__PURE__ */(0, import_jsx_runtime.jsx)(X, {
                          className: "w-3.5 h-3.5"
                        })
                      })]
                    })]
                  }), /* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
                    className: "space-y-1.5 p-2 rounded-xl bg-[#0b1220] border border-slate-800",
                    children: [isRecording ? /* @__PURE__ */(0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, {
                      children: [/* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
                        className: "flex items-center justify-between",
                        children: [/* @__PURE__ */(0, import_jsx_runtime.jsxs)("span", {
                          className: "flex items-center gap-1.5 text-[11px] font-bold",
                          children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)("span", {
                            className: "w-2 h-2 rounded-full ".concat(isPaused ? "bg-amber-400" : "bg-red-500 animate-pulse")
                          }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("span", {
                            children: isPaused ? "متوقف مؤقتاً" : "يسجل الآن"
                          })]
                        }), /* @__PURE__ */(0, import_jsx_runtime.jsxs)("span", {
                          className: "font-mono tabular-nums text-xs font-extrabold text-amber-400",
                          children: [Math.floor(recSeconds / 60).toString().padStart(2, "0"), ":", (recSeconds % 60).toString().padStart(2, "0")]
                        })]
                      }), /* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
                        className: "flex items-center gap-1",
                        children: [/* @__PURE__ */(0, import_jsx_runtime.jsxs)("button", {
                          type: "button",
                          onClick: togglePauseResume,
                          className: "flex-1 flex items-center justify-center gap-1 py-1.5 rounded-lg bg-amber-500 text-slate-950 font-extrabold cursor-pointer",
                          title: isPaused ? "استكمال" : "إيقاف مؤقت",
                          children: [isPaused ? /* @__PURE__ */(0, import_jsx_runtime.jsx)(Play, {
                            className: "w-3.5 h-3.5"
                          }) : /* @__PURE__ */(0, import_jsx_runtime.jsx)(Pause, {
                            className: "w-3.5 h-3.5"
                          }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("span", {
                            children: isPaused ? "استكمال" : "مؤقت"
                          })]
                        }), /* @__PURE__ */(0, import_jsx_runtime.jsxs)("button", {
                          type: "button",
                          onClick: stopRecording,
                          className: "flex-1 flex items-center justify-center gap-1 py-1.5 rounded-lg bg-red-600 hover:bg-red-500 text-white font-extrabold cursor-pointer",
                          title: "إنهاء وحفظ الفيديو",
                          children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)(Square, {
                            className: "w-3 h-3 fill-current"
                          }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("span", {
                            children: "حفظ"
                          })]
                        })]
                      })]
                    }) : /* @__PURE__ */(0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, {
                      children: [/* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
                        className: "flex items-center gap-1",
                        children: [/* @__PURE__ */(0, import_jsx_runtime.jsxs)("button", {
                          type: "button",
                          onClick: startRecording,
                          className: "flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-lg bg-red-600 hover:bg-red-500 text-white font-extrabold cursor-pointer",
                          title: "بدء التسجيل",
                          children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)(Video, {
                            className: "w-3.5 h-3.5"
                          }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("span", {
                            children: recCountdownSec === 0 ? "بدء فوري" : "\u062A\u0633\u062C\u064A\u0644 (".concat(recCountdownSec, "\u062B)")
                          })]
                        }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("button", {
                          type: "button",
                          onClick: function onClick() {
                            return setRecPanelOpen(function (v) {
                              return !v;
                            });
                          },
                          className: "px-2 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-[11px] font-bold cursor-pointer",
                          title: "إعدادات التسجيل",
                          children: "خيارات"
                        })]
                      }), /* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
                        className: "flex items-center justify-between gap-1 text-[10px] text-slate-400",
                        children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)("span", {
                          children: "العداد:"
                        }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("div", {
                          className: "flex items-center gap-1",
                          children: [0, 3, 5].map(function (sec) {
                            return /* @__PURE__ */(0, import_jsx_runtime.jsx)("button", {
                              type: "button",
                              onClick: function onClick() {
                                return setRecCountdownSec(sec);
                              },
                              className: "px-1.5 py-0.5 rounded font-bold cursor-pointer ".concat(recCountdownSec === sec ? "bg-amber-500 text-slate-950" : "bg-slate-800 text-slate-300"),
                              children: sec === 0 ? "فوري" : "".concat(sec, "\u062B")
                            }, sec);
                          })
                        })]
                      })]
                    }), /* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
                      className: "grid grid-cols-2 gap-1 pt-0.5",
                      children: [/* @__PURE__ */(0, import_jsx_runtime.jsxs)("button", {
                        type: "button",
                        onClick: toggleMicMute,
                        className: "flex items-center justify-center gap-1 py-1 rounded-lg text-[11px] font-bold cursor-pointer ".concat(micMuted ? "bg-red-500/20 text-red-400" : "bg-slate-800 text-sky-400"),
                        children: [micMuted ? /* @__PURE__ */(0, import_jsx_runtime.jsx)(MicOff, {
                          className: "w-3.5 h-3.5"
                        }) : /* @__PURE__ */(0, import_jsx_runtime.jsx)(Mic, {
                          className: "w-3.5 h-3.5"
                        }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("span", {
                          children: micMuted ? "مكتوم" : "صوت"
                        })]
                      }), /* @__PURE__ */(0, import_jsx_runtime.jsxs)("button", {
                        type: "button",
                        onClick: function onClick() {
                          return toggleCamera();
                        },
                        className: "flex items-center justify-center gap-1 py-1 rounded-lg text-[11px] font-bold cursor-pointer ".concat(cameraConfig.active ? "bg-sky-600 text-white" : "bg-slate-800 text-slate-300"),
                        children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)(Camera, {
                          className: "w-3.5 h-3.5"
                        }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("span", {
                          children: "كاميرا"
                        })]
                      })]
                    })]
                  }), /* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
                    className: "grid grid-cols-2 gap-1",
                    children: [/* @__PURE__ */(0, import_jsx_runtime.jsxs)("button", {
                      type: "button",
                      onClick: function onClick() {
                        return setEquationModal({
                          open: true
                        });
                      },
                      className: "flex items-center justify-center gap-1 px-2 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-500 text-white font-bold cursor-pointer",
                      title: "إدراج معادلة KaTeX جديدة",
                      children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)(Sigma, {
                        className: "w-3.5 h-3.5"
                      }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("span", {
                        children: "معادلة KaTeX"
                      })]
                    }), /* @__PURE__ */(0, import_jsx_runtime.jsxs)("button", {
                      type: "button",
                      onClick: function onClick() {
                        return addTextElement();
                      },
                      className: "flex items-center justify-center gap-1 px-2 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-100 font-bold cursor-pointer",
                      title: "إضافة مربع نص",
                      children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)(Type, {
                        className: "w-3.5 h-3.5"
                      }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("span", {
                        children: "نص"
                      })]
                    })]
                  }), /* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
                    className: "grid grid-cols-2 gap-1",
                    children: [/* @__PURE__ */(0, import_jsx_runtime.jsxs)("button", {
                      type: "button",
                      onClick: function onClick() {
                        return setTool("pen");
                      },
                      className: "flex items-center gap-1.5 px-2 py-1.5 rounded-lg font-bold cursor-pointer ".concat(tool === "pen" ? "bg-amber-500 text-slate-950" : "bg-slate-800 hover:bg-slate-700"),
                      children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)(Pencil, {
                        className: "w-3.5 h-3.5"
                      }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("span", {
                        children: "قلم"
                      })]
                    }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("button", {
                      type: "button",
                      onClick: function onClick() {
                        return setTool("finePen");
                      },
                      className: "flex items-center justify-center px-2 py-1.5 rounded-lg font-bold cursor-pointer ".concat(tool === "finePen" ? "bg-amber-500 text-slate-950" : "bg-slate-800 hover:bg-slate-700"),
                      children: /* @__PURE__ */(0, import_jsx_runtime.jsx)("span", {
                        children: "قلم رفيع"
                      })
                    }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("button", {
                      type: "button",
                      onClick: function onClick() {
                        return setTool("thickPen");
                      },
                      className: "flex items-center justify-center px-2 py-1.5 rounded-lg font-bold cursor-pointer ".concat(tool === "thickPen" ? "bg-amber-500 text-slate-950" : "bg-slate-800 hover:bg-slate-700"),
                      children: /* @__PURE__ */(0, import_jsx_runtime.jsx)("span", {
                        children: "قلم سميك"
                      })
                    }), /* @__PURE__ */(0, import_jsx_runtime.jsxs)("button", {
                      type: "button",
                      onClick: function onClick() {
                        return setTool("highlighter");
                      },
                      className: "flex items-center gap-1.5 px-2 py-1.5 rounded-lg font-bold cursor-pointer ".concat(tool === "highlighter" ? "bg-amber-500 text-slate-950" : "bg-slate-800 hover:bg-slate-700"),
                      children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)(Highlighter, {
                        className: "w-3.5 h-3.5"
                      }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("span", {
                        children: "تمييز"
                      })]
                    }), /* @__PURE__ */(0, import_jsx_runtime.jsxs)("button", {
                      type: "button",
                      onClick: function onClick() {
                        return setTool("laser");
                      },
                      className: "flex items-center gap-1.5 px-2 py-1.5 rounded-lg font-bold cursor-pointer ".concat(tool === "laser" ? "bg-amber-500 text-slate-950" : "bg-slate-800 hover:bg-slate-700"),
                      children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)(Sparkles, {
                        className: "w-3.5 h-3.5"
                      }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("span", {
                        children: "ليزر"
                      })]
                    }), /* @__PURE__ */(0, import_jsx_runtime.jsxs)("button", {
                      type: "button",
                      onClick: function onClick() {
                        return setTool("pan");
                      },
                      className: "flex items-center gap-1.5 px-2 py-1.5 rounded-lg font-bold cursor-pointer ".concat(tool === "pan" ? "bg-amber-500 text-slate-950" : "bg-slate-800 hover:bg-slate-700"),
                      children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)(Hand, {
                        className: "w-3.5 h-3.5"
                      }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("span", {
                        children: "تحريك"
                      })]
                    }), /* @__PURE__ */(0, import_jsx_runtime.jsxs)("button", {
                      type: "button",
                      onClick: function onClick() {
                        return setTool("eraser");
                      },
                      className: "flex items-center gap-1.5 px-2 py-1.5 rounded-lg font-bold cursor-pointer ".concat(tool === "eraser" ? "bg-amber-500 text-slate-950" : "bg-slate-800 hover:bg-slate-700"),
                      children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)(Eraser, {
                        className: "w-3.5 h-3.5"
                      }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("span", {
                        children: "ممحاة"
                      })]
                    }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("button", {
                      type: "button",
                      onClick: function onClick() {
                        return setTool("eraserObject");
                      },
                      className: "flex items-center justify-center px-2 py-1.5 rounded-lg font-bold cursor-pointer ".concat(tool === "eraserObject" ? "bg-amber-500 text-slate-950" : "bg-slate-800 hover:bg-slate-700"),
                      children: /* @__PURE__ */(0, import_jsx_runtime.jsx)("span", {
                        children: "مسح مسار"
                      })
                    })]
                  }), /* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
                    className: "flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-[#0b1220] border border-slate-800",
                    children: [DOCK_COLORS.map(function (c) {
                      return /* @__PURE__ */(0, import_jsx_runtime.jsx)("button", {
                        type: "button",
                        onClick: function onClick() {
                          return setColor(c);
                        },
                        className: "w-5 h-5 rounded-full border cursor-pointer transition-transform ".concat(color.toLowerCase() === c.toLowerCase() ? "ring-2 ring-amber-400 scale-115 border-white" : "border-slate-500"),
                        style: {
                          backgroundColor: c
                        }
                      }, c);
                    }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("input", {
                      type: "color",
                      value: color,
                      onChange: function onChange(e) {
                        return setColor(e.target.value);
                      },
                      className: "w-5 h-5 rounded bg-transparent border-0 p-0 cursor-pointer",
                      title: "تخصيص لون"
                    })]
                  }), tool === "eraser" ? /* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
                    className: "flex items-center justify-between gap-1 px-1.5 py-1 rounded-xl bg-[#0b1220] border border-slate-800",
                    children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)("span", {
                      className: "text-[10px] text-slate-400",
                      children: "ممحاة:"
                    }), [12, 22, 36, 52].map(function (sz) {
                      return /* @__PURE__ */(0, import_jsx_runtime.jsx)("button", {
                        type: "button",
                        onClick: function onClick() {
                          return setEraserSize(sz);
                        },
                        className: "px-1.5 py-0.5 rounded text-[10px] font-mono font-bold cursor-pointer ".concat(eraserSize === sz ? "bg-amber-500 text-slate-950" : "bg-slate-800 text-slate-300"),
                        children: sz
                      }, sz);
                    })]
                  }) : /* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
                    className: "flex items-center justify-between gap-1 px-1.5 py-1 rounded-xl bg-[#0b1220] border border-slate-800",
                    children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)("span", {
                      className: "text-[10px] text-slate-400",
                      children: "سماكة:"
                    }), DOCK_WIDTHS.map(function (w) {
                      return /* @__PURE__ */(0, import_jsx_runtime.jsx)("button", {
                        type: "button",
                        onClick: function onClick() {
                          setPenWidth(w);
                          if (tool === "finePen" || tool === "thickPen") setTool("pen");
                        },
                        className: "px-2 py-0.5 rounded text-[10px] font-mono font-bold cursor-pointer ".concat(penWidth === w ? "bg-amber-500 text-slate-950" : "bg-slate-800 text-slate-300"),
                        children: w
                      }, w);
                    })]
                  }), /* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
                    className: "grid grid-cols-3 gap-1",
                    children: [/* @__PURE__ */(0, import_jsx_runtime.jsxs)("button", {
                      type: "button",
                      disabled: undoStack.length === 0,
                      onClick: handleUndo,
                      className: "flex items-center justify-center gap-1 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-35 cursor-pointer",
                      title: "تراجع",
                      children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)(Undo2, {
                        className: "w-3.5 h-3.5"
                      }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("span", {
                        className: "text-[10px]",
                        children: "تراجع"
                      })]
                    }), /* @__PURE__ */(0, import_jsx_runtime.jsxs)("button", {
                      type: "button",
                      disabled: redoStack.length === 0,
                      onClick: handleRedo,
                      className: "flex items-center justify-center gap-1 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-35 cursor-pointer",
                      title: "إعادة",
                      children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)(Redo2, {
                        className: "w-3.5 h-3.5"
                      }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("span", {
                        className: "text-[10px]",
                        children: "إعادة"
                      })]
                    }), /* @__PURE__ */(0, import_jsx_runtime.jsxs)("button", {
                      type: "button",
                      onClick: clearCurrentInkOnly,
                      className: "flex items-center justify-center gap-1 py-1.5 rounded-lg bg-red-500/15 hover:bg-red-600 text-red-400 hover:text-white cursor-pointer",
                      title: "مسح خطوط القلم فقط",
                      children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)(Trash2, {
                        className: "w-3.5 h-3.5"
                      }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("span", {
                        className: "text-[10px]",
                        children: "حبر"
                      })]
                    })]
                  }), /* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
                    className: "pt-1.5 border-t border-slate-700/80 space-y-1.5",
                    children: [/* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
                      className: "flex items-center justify-between gap-1",
                      children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)("button", {
                        type: "button",
                        disabled: activePageIdx === 0,
                        onClick: function onClick() {
                          return onUpdateProject(_objectSpread2(_objectSpread2({}, project), {}, {
                            activePageIndex: activePageIdx - 1
                          }));
                        },
                        className: "p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-35 cursor-pointer",
                        title: "الشريحة السابقة",
                        children: /* @__PURE__ */(0, import_jsx_runtime.jsx)(ChevronRight, {
                          className: "w-3.5 h-3.5"
                        })
                      }), /* @__PURE__ */(0, import_jsx_runtime.jsxs)("span", {
                        className: "font-mono tabular-nums text-[11px] font-bold",
                        children: [activePageIdx + 1, "/", project.pages.length]
                      }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("button", {
                        type: "button",
                        disabled: activePageIdx === project.pages.length - 1,
                        onClick: function onClick() {
                          return onUpdateProject(_objectSpread2(_objectSpread2({}, project), {}, {
                            activePageIndex: activePageIdx + 1
                          }));
                        },
                        className: "p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-35 cursor-pointer",
                        title: "الشريحة التالية",
                        children: /* @__PURE__ */(0, import_jsx_runtime.jsx)(ChevronLeft, {
                          className: "w-3.5 h-3.5"
                        })
                      }), /* @__PURE__ */(0, import_jsx_runtime.jsxs)("button", {
                        type: "button",
                        onClick: function onClick() {
                          var nextPg = createPageFromTemplate(project.template, "\u0627\u0644\u0634\u0631\u064A\u062D\u0629 ".concat(project.pages.length + 1));
                          commitPages(function (pages) {
                            return {
                              pages: [].concat(_toConsumableArray(pages), [nextPg]),
                              activePageIndex: pages.length
                            };
                          });
                        },
                        className: "flex items-center gap-0.5 px-2 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-500 text-white text-[10px] font-bold cursor-pointer",
                        title: "إضافة شريحة جديدة",
                        children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)(Plus, {
                          className: "w-3 h-3"
                        }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("span", {
                          children: "شريحة"
                        })]
                      })]
                    }), stepRevealActive && pageMaxStep > 0 && /* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
                      className: "flex items-center gap-1",
                      children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)("button", {
                        type: "button",
                        disabled: currentRevealStep <= 0,
                        onClick: function onClick() {
                          return setCurrentPageRevealStep(currentRevealStep - 1);
                        },
                        className: "px-2 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-35 text-[11px] font-bold cursor-pointer",
                        children: "- رجوع"
                      }), /* @__PURE__ */(0, import_jsx_runtime.jsxs)("button", {
                        type: "button",
                        disabled: currentRevealStep >= pageMaxStep,
                        onClick: function onClick() {
                          return setCurrentPageRevealStep(currentRevealStep + 1);
                        },
                        className: "flex-1 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 disabled:opacity-35 text-[11px] font-extrabold cursor-pointer",
                        children: ["+ التالي (", currentRevealStep, "/", pageMaxStep, ")"]
                      })]
                    }), /* @__PURE__ */(0, import_jsx_runtime.jsxs)("button", {
                      type: "button",
                      onClick: function onClick() {
                        return setCurtainActive(function (v) {
                          return !v;
                        });
                      },
                      className: "w-full flex items-center justify-center gap-1.5 py-1.5 rounded-lg font-bold cursor-pointer ".concat(curtainActive ? "bg-amber-500 text-slate-950" : "bg-slate-800 hover:bg-slate-700"),
                      children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)(PanelTopClose, {
                        className: "w-3.5 h-3.5"
                      }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("span", {
                        children: "ستارة الشرح"
                      })]
                    })]
                  })]
                })), recCountdown !== null && /* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
                  className: "fixed inset-0 z-[70] bg-slate-950/70 backdrop-blur-xs flex flex-col items-center justify-center gap-5 text-white select-none",
                  children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)("div", {
                    className: "w-36 h-36 rounded-full bg-[#111a2e] border-4 border-amber-500 shadow-2xl flex items-center justify-center",
                    children: /* @__PURE__ */(0, import_jsx_runtime.jsx)("span", {
                      className: "font-mono tabular-nums text-7xl font-black text-amber-400 animate-pulse",
                      children: recCountdown
                    })
                  }), /* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
                    className: "text-center space-y-1",
                    children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)("p", {
                      className: "text-lg font-extrabold font-display",
                      children: "استعد للشرح... يبدأ التسجيل خلال لحظات"
                    }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("p", {
                      className: "text-xs text-slate-300",
                      children: "شريط الأدوات على اليسار مخفي عن الفيديو المسجل"
                    })]
                  }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("button", {
                    type: "button",
                    onClick: cancelRecordingCountdown,
                    className: "px-5 py-2 rounded-xl bg-slate-800 hover:bg-red-600 text-white text-xs font-bold border border-slate-600 cursor-pointer",
                    children: "إلغاء البدء"
                  })]
                }), !presentationMode && !slideStripOpen && /* @__PURE__ */(0, import_jsx_runtime.jsxs)("button", {
                  type: "button",
                  onClick: function onClick() {
                    return setSlideStripOpen(true);
                  },
                  className: "absolute bottom-3 left-3 z-35 flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/95 dark:bg-[#111a2e]/95 backdrop-blur-md border border-slate-200 dark:border-slate-700 shadow-lg text-xs font-bold cursor-pointer hover:border-amber-500",
                  title: "فتح شريط الشرائح",
                  children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)(Presentation, {
                    className: "w-3.5 h-3.5 text-amber-500"
                  }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("span", {
                    children: "الشرائح"
                  }), /* @__PURE__ */(0, import_jsx_runtime.jsxs)("span", {
                    className: "font-mono tabular-nums text-sky-500",
                    children: [activePageIdx + 1, "/", project.pages.length]
                  }), /* @__PURE__ */(0, import_jsx_runtime.jsx)(ChevronUp, {
                    className: "w-3.5 h-3.5 text-slate-400"
                  })]
                })]
              })]
            }), !presentationMode && slideStripOpen && /* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
              className: "shrink-0 bg-white dark:bg-[#111a2e] border-t border-slate-200 dark:border-slate-800 px-3 py-1.5 flex items-center gap-2 overflow-x-auto studio-scroll z-30",
              children: [/* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
                className: "flex items-center gap-1 shrink-0",
                children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)("button", {
                  type: "button",
                  disabled: activePageIdx === 0,
                  onClick: function onClick() {
                    return onUpdateProject(_objectSpread2(_objectSpread2({}, project), {}, {
                      activePageIndex: activePageIdx - 1
                    }));
                  },
                  className: "p-1.5 rounded-lg bg-slate-100 dark:bg-[#1b2742] hover:bg-slate-200 dark:hover:bg-[#243456] disabled:opacity-35 cursor-pointer disabled:cursor-default",
                  title: "الشريحة السابقة",
                  children: /* @__PURE__ */(0, import_jsx_runtime.jsx)(ChevronRight, {
                    className: "w-4 h-4"
                  })
                }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("button", {
                  type: "button",
                  disabled: activePageIdx >= project.pages.length - 1,
                  onClick: function onClick() {
                    return onUpdateProject(_objectSpread2(_objectSpread2({}, project), {}, {
                      activePageIndex: activePageIdx + 1
                    }));
                  },
                  className: "p-1.5 rounded-lg bg-slate-100 dark:bg-[#1b2742] hover:bg-slate-200 dark:hover:bg-[#243456] disabled:opacity-35 cursor-pointer disabled:cursor-default",
                  title: "الشريحة التالية",
                  children: /* @__PURE__ */(0, import_jsx_runtime.jsx)(ChevronLeft, {
                    className: "w-4 h-4"
                  })
                })]
              }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("div", {
                className: "flex items-center gap-1.5 overflow-x-auto studio-scroll flex-1 py-0.5",
                children: project.pages.map(function (pg, idx) {
                  return /* @__PURE__ */(0, import_jsx_runtime.jsxs)("button", {
                    type: "button",
                    onClick: function onClick() {
                      return onUpdateProject(_objectSpread2(_objectSpread2({}, project), {}, {
                        activePageIndex: idx
                      }));
                    },
                    className: "flex items-center gap-1.5 px-2.5 py-1 rounded-xl border text-xs font-bold whitespace-nowrap cursor-pointer transition-colors shrink-0 ".concat(idx === activePageIdx ? "bg-amber-500 text-slate-950 border-amber-400 shadow-xs" : "bg-slate-100 dark:bg-[#1b2742] border-slate-200 dark:border-slate-700 hover:border-sky-400"),
                    children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)("span", {
                      className: "font-mono tabular-nums text-[11px] opacity-80",
                      children: idx + 1
                    }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("span", {
                      className: "max-w-[110px] truncate",
                      children: pg.title
                    })]
                  }, pg.id);
                })
              }), /* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
                className: "flex items-center gap-1.5 shrink-0",
                children: [stepRevealActive && pageMaxStep > 0 && /* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
                  className: "flex items-center gap-1 bg-emerald-500/10 border border-emerald-500/35 rounded-xl px-1.5 py-1",
                  children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)("button", {
                    type: "button",
                    disabled: currentRevealStep <= 0,
                    onClick: function onClick() {
                      return setCurrentPageRevealStep(0);
                    },
                    className: "p-1 rounded-lg hover:bg-emerald-500/20 disabled:opacity-35 cursor-pointer",
                    title: "إخفاء الكل والبدء من الصفر",
                    children: /* @__PURE__ */(0, import_jsx_runtime.jsx)(RotateCcw, {
                      className: "w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400"
                    })
                  }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("button", {
                    type: "button",
                    disabled: currentRevealStep <= 0,
                    onClick: function onClick() {
                      return setCurrentPageRevealStep(currentRevealStep - 1);
                    },
                    className: "px-2 py-0.5 rounded-lg bg-white dark:bg-slate-800 text-xs font-bold disabled:opacity-35 cursor-pointer",
                    title: "إخفاء خطوة",
                    children: "-"
                  }), /* @__PURE__ */(0, import_jsx_runtime.jsxs)("button", {
                    type: "button",
                    disabled: currentRevealStep >= pageMaxStep,
                    onClick: function onClick() {
                      return setCurrentPageRevealStep(currentRevealStep + 1);
                    },
                    className: "px-2.5 py-0.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 disabled:opacity-35 text-white text-xs font-extrabold cursor-pointer whitespace-nowrap",
                    title: "إظهار العنصر التالي شوي شوي",
                    children: ["التالي (", currentRevealStep, "/", pageMaxStep, ")"]
                  }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("button", {
                    type: "button",
                    onClick: function onClick() {
                      return setCurrentPageRevealStep(currentRevealStep >= pageMaxStep ? 0 : pageMaxStep);
                    },
                    className: "px-2 py-0.5 rounded-lg bg-white dark:bg-slate-800 text-[11px] font-bold cursor-pointer whitespace-nowrap",
                    children: currentRevealStep >= pageMaxStep ? "إخفاء" : "إظهار الكل"
                  })]
                }), /* @__PURE__ */(0, import_jsx_runtime.jsxs)("button", {
                  type: "button",
                  onClick: function onClick() {
                    var nextPg = createPageFromTemplate(project.template, "\u0627\u0644\u0634\u0631\u064A\u062D\u0629 ".concat(project.pages.length + 1));
                    commitPages(function (pages) {
                      return {
                        pages: [].concat(_toConsumableArray(pages), [nextPg]),
                        activePageIndex: pages.length
                      };
                    });
                  },
                  className: "flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-extrabold whitespace-nowrap cursor-pointer",
                  title: "إضافة شريحة جديدة",
                  children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)(Plus, {
                    className: "w-3.5 h-3.5"
                  }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("span", {
                    children: "شريحة جديدة"
                  })]
                }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("button", {
                  type: "button",
                  onClick: function onClick() {
                    var propPg = createPageFromTemplate("proportion", project.title || "\u0627\u0644\u062A\u0646\u0627\u0633\u0628 ".concat(project.pages.length + 1));
                    commitPages(function (pages) {
                      return {
                        pages: [].concat(_toConsumableArray(pages), [propPg]),
                        activePageIndex: pages.length
                      };
                    });
                  },
                  className: "hidden sm:flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-[#111a2e] text-amber-400 border border-amber-500/40 hover:bg-[#1e293b] text-xs font-bold whitespace-nowrap cursor-pointer",
                  title: "إضافة شريحة بتصميم سبورة التناسب",
                  children: /* @__PURE__ */(0, import_jsx_runtime.jsx)("span", {
                    children: "+ شريحة التناسب"
                  })
                }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("button", {
                  type: "button",
                  onClick: function onClick() {
                    var titleSlide = _objectSpread2(_objectSpread2({}, createPageFromTemplate("white", "شريحة عنوان")), {}, {
                      elements: [{
                        id: makeId("txt"),
                        type: "text",
                        x: 240,
                        y: 220,
                        width: 1120,
                        height: 120,
                        rotation: 0,
                        html: "عنوان الشريحة أو الدرس",
                        fontSize: 44,
                        fontFamily: "display",
                        color: "#0f172a",
                        bgColor: "transparent",
                        borderColor: "transparent",
                        align: "center",
                        dir: "rtl",
                        bold: true,
                        step: 0
                      }, {
                        id: makeId("txt"),
                        type: "text",
                        x: 340,
                        y: 365,
                        width: 920,
                        height: 90,
                        rotation: 0,
                        html: "الأفكار الرئيسية / التمهيد والأهداف",
                        fontSize: 26,
                        fontFamily: "sans",
                        color: "#475569",
                        bgColor: "#f1f5f9",
                        borderColor: "#cbd5e1",
                        align: "center",
                        dir: "rtl",
                        step: 0
                      }]
                    });
                    commitPages(function (pages) {
                      return {
                        pages: [].concat(_toConsumableArray(pages), [titleSlide]),
                        activePageIndex: pages.length
                      };
                    });
                  },
                  className: "hidden sm:flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-slate-100 dark:bg-[#1b2742] hover:bg-slate-200 dark:hover:bg-[#243456] text-xs font-bold whitespace-nowrap cursor-pointer",
                  title: "إضافة شريحة عنوان جاهزة",
                  children: /* @__PURE__ */(0, import_jsx_runtime.jsx)("span", {
                    children: "+ شريحة عنوان"
                  })
                }), /* @__PURE__ */(0, import_jsx_runtime.jsxs)("button", {
                  type: "button",
                  onClick: function onClick() {
                    return setPptxModalOpen(true);
                  },
                  className: "hidden md:flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-sky-600/15 hover:bg-sky-600 hover:text-white text-sky-600 dark:text-sky-400 text-xs font-bold whitespace-nowrap cursor-pointer",
                  title: "استيراد شرائح من ملف PowerPoint",
                  children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)(Presentation, {
                    className: "w-3.5 h-3.5"
                  }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("span", {
                    children: "استيراد PPTX"
                  })]
                }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("button", {
                  type: "button",
                  onClick: function onClick() {
                    return setSlideStripOpen(false);
                  },
                  className: "p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 dark:text-slate-400 cursor-pointer",
                  title: "إغلاق شريط الشرائح",
                  "aria-label": "إغلاق شريط الشرائح",
                  children: /* @__PURE__ */(0, import_jsx_runtime.jsx)(X, {
                    className: "w-4 h-4"
                  })
                })]
              })]
            }), /* @__PURE__ */(0, import_jsx_runtime.jsx)(RulerWidget, {
              state: ruler,
              onChange: function onChange(p) {
                return setRuler(function (prev) {
                  return _objectSpread2(_objectSpread2({}, prev), p);
                });
              },
              onClose: function onClose() {
                return setRuler(function (prev) {
                  return _objectSpread2(_objectSpread2({}, prev), {}, {
                    visible: false
                  });
                });
              }
            }), /* @__PURE__ */(0, import_jsx_runtime.jsx)(ProtractorWidget, {
              state: protractor,
              onChange: function onChange(p) {
                return setProtractor(function (prev) {
                  return _objectSpread2(_objectSpread2({}, prev), p);
                });
              },
              onClose: function onClose() {
                return setProtractor(function (prev) {
                  return _objectSpread2(_objectSpread2({}, prev), {}, {
                    visible: false
                  });
                });
              }
            }), /* @__PURE__ */(0, import_jsx_runtime.jsx)(TeacherGadgets, {
              showTimer: showTimer,
              onCloseTimer: function onCloseTimer() {
                return setShowTimer(false);
              },
              showCalc: showCalc,
              onCloseCalc: function onCloseCalc() {
                return setShowCalc(false);
              }
            }), /* @__PURE__ */(0, import_jsx_runtime.jsx)(RecordingStudioPanel, {
              open: recPanelOpen,
              onClose: function onClose() {
                return setRecPanelOpen(false);
              },
              recordSource: recordSource,
              onChangeRecordSource: setRecordSource,
              quality: recQuality,
              onChangeQuality: setRecQuality,
              countdownSec: recCountdownSec,
              onChangeCountdownSec: setRecCountdownSec,
              isRecording: isRecording,
              isPaused: isPaused,
              elapsedSec: recSeconds,
              micMuted: micMuted,
              onToggleMicMute: toggleMicMute,
              onStartRecord: startRecording,
              onPauseResume: togglePauseResume,
              onStopRecord: stopRecording,
              cameraConfig: cameraConfig,
              onToggleCamera: function onToggleCamera() {
                return toggleCamera();
              },
              onUpdateCameraConfig: function onUpdateCameraConfig(p) {
                return setCameraConfig(function (c) {
                  return _objectSpread2(_objectSpread2({}, c), p);
                });
              },
              onSwitchCameraFacing: function onSwitchCameraFacing() {
                return toggleCamera(cameraConfig.facing === "user" ? "environment" : "user");
              },
              onOpenVideosLibrary: onOpenVideosLibrary,
              videosCount: videosCount,
              cleanRecordMode: cleanRecordMode,
              onToggleCleanRecordMode: function onToggleCleanRecordMode() {
                return setCleanRecordMode(function (v) {
                  return !v;
                });
              },
              onOpenPptxImport: function onOpenPptxImport() {
                setRecPanelOpen(false);
                setPptxModalOpen(true);
              }
            }), equationModal.open && /* @__PURE__ */(0, import_jsx_runtime.jsx)(EquationEditorModal, {
              initialLatex: equationModal.latex,
              initialColor: (_equationModal$color = equationModal.color) !== null && _equationModal$color !== void 0 ? _equationModal$color : page.background === "dark" && color === "#0f172a" ? "#38bdf8" : color,
              initialSize: (_equationModal$size = equationModal.size) !== null && _equationModal$size !== void 0 ? _equationModal$size : 36,
              initialBgColor: (_equationModal$bgColo = equationModal.bgColor) !== null && _equationModal$bgColo !== void 0 ? _equationModal$bgColo : "transparent",
              onSave: function onSave(latex, eqColor, eqSize, eqBg) {
                if (equationModal.editId) updateElement(equationModal.editId, {
                  latex: latex,
                  color: eqColor,
                  fontSize: eqSize,
                  bgColor: eqBg
                });else {
                  var _viewportRef$current7, _viewportRef$current8;
                  var center = clientToBoard((((_viewportRef$current7 = viewportRef.current) === null || _viewportRef$current7 === void 0 ? void 0 : _viewportRef$current7.clientWidth) || 1e3) / 2, (((_viewportRef$current8 = viewportRef.current) === null || _viewportRef$current8 === void 0 ? void 0 : _viewportRef$current8.clientHeight) || 600) / 2);
                  var el = {
                    id: makeId("eq"),
                    type: "equation",
                    x: Math.round(center.x - 210),
                    y: Math.round(center.y - 55),
                    width: 420,
                    height: 110,
                    rotation: 0,
                    latex: latex,
                    color: eqColor,
                    fontSize: eqSize,
                    bgColor: eqBg,
                    step: 0
                  };
                  commitPages(function (pages, idx) {
                    return {
                      pages: pages.map(function (pg, i) {
                        return i === idx ? _objectSpread2(_objectSpread2({}, pg), {}, {
                          elements: [].concat(_toConsumableArray(pg.elements), [el])
                        }) : pg;
                      })
                    };
                  });
                  setSelectedIds([el.id]);
                  setTool("select");
                }
              },
              onClose: function onClose() {
                return setEquationModal({
                  open: false
                });
              }
            }), pdfModalOpen && /* @__PURE__ */(0, import_jsx_runtime.jsx)(import_react.Suspense, {
              fallback: null,
              children: /* @__PURE__ */(0, import_jsx_runtime.jsx)(PdfImportModal, {
                existingPdfs: media.filter(function (m) {
                  return m.kind === "pdf";
                }),
                onInsertPages: function onInsertPages(pages) {
                  pages.forEach(function (p, idx) {
                    insertImageData(p.dataUrl, p.width, p.height, p.name, idx);
                  });
                  onToast("\u062A\u0645 \u0625\u062F\u0631\u0627\u062C ".concat(pages.length, " \u0635\u0641\u062D\u0629 \u0639\u0644\u0649 \u0627\u0644\u0633\u0628\u0648\u0631\u0629"), "success");
                },
                onSaveMediaAsset: onAddMedia,
                onClose: function onClose() {
                  return setPdfModalOpen(false);
                }
              })
            }), mediaModalOpen && /* @__PURE__ */(0, import_jsx_runtime.jsx)(MediaLibraryModal, {
              media: media,
              onAddAsset: onAddMedia,
              onDeleteAsset: onDeleteMedia,
              onInsertImage: function onInsertImage(asset) {
                return insertImageData(asset.dataUrl, 480, 340, asset.name);
              },
              onOpenPdf: function onOpenPdf() {
                return setPdfModalOpen(true);
              },
              onClose: function onClose() {
                return setMediaModalOpen(false);
              }
            }), clearConfirmOpen && /* @__PURE__ */(0, import_jsx_runtime.jsx)("div", {
              className: "fixed inset-0 z-50 bg-black/65 flex items-center justify-center p-4",
              onClick: function onClick() {
                return setClearConfirmOpen(false);
              },
              children: /* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
                className: "w-full max-w-sm rounded-2xl bg-white dark:bg-[#111a2e] border border-slate-200 dark:border-slate-700 p-5 space-y-4",
                onClick: function onClick(e) {
                  return e.stopPropagation();
                },
                children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)("h3", {
                  className: "text-sm font-bold text-red-500",
                  children: "مسح محتويات هذه الصفحة؟"
                }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("p", {
                  className: "text-xs text-slate-600 dark:text-slate-300",
                  children: "سيتم مسح جميع الخطوط والعناصر في الصفحة الحالية. يمكنك التراجع بزر Undo إذا رغبت."
                }), /* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
                  className: "flex justify-end gap-2",
                  children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)("button", {
                    type: "button",
                    onClick: function onClick() {
                      return setClearConfirmOpen(false);
                    },
                    className: "px-3.5 py-2 rounded-xl bg-slate-200 dark:bg-slate-800 text-xs font-semibold cursor-pointer",
                    children: "إلغاء"
                  }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("button", {
                    type: "button",
                    onClick: function onClick() {
                      updateCurrentPage({
                        elements: [],
                        strokes: []
                      });
                      setClearConfirmOpen(false);
                    },
                    className: "px-4 py-2 rounded-xl bg-red-600 text-white text-xs font-extrabold cursor-pointer",
                    children: "تأكيد المسح"
                  })]
                })]
              })
            }), pdfExportOpen && /* @__PURE__ */(0, import_jsx_runtime.jsx)("div", {
              className: "fixed inset-0 z-50 bg-black/65 flex items-center justify-center p-4",
              onClick: function onClick() {
                return setPdfExportOpen(false);
              },
              children: /* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
                className: "w-full max-w-md rounded-2xl bg-white dark:bg-[#111a2e] border border-slate-200 dark:border-slate-700 p-5 space-y-4",
                onClick: function onClick(e) {
                  return e.stopPropagation();
                },
                children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)("h3", {
                  className: "text-base font-bold font-display",
                  children: "تصدير الدرس إلى ملف PDF"
                }), /* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
                  className: "space-y-3 text-xs",
                  children: [/* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
                    children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)("label", {
                      className: "block font-semibold mb-1",
                      children: "نطاق التصدير"
                    }), /* @__PURE__ */(0, import_jsx_runtime.jsxs)("select", {
                      value: pdfScope,
                      onChange: function onChange(e) {
                        return setPdfScope(e.target.value);
                      },
                      className: "w-full rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 px-3 py-2 cursor-pointer",
                      children: [/* @__PURE__ */(0, import_jsx_runtime.jsxs)("option", {
                        value: "all",
                        children: ["جميع صفحات الدرس (", project.pages.length, ")"]
                      }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("option", {
                        value: "current",
                        children: "الصفحة الحالية فقط"
                      })]
                    })]
                  }), /* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
                    className: "grid grid-cols-2 gap-3",
                    children: [/* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
                      children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)("label", {
                        className: "block font-semibold mb-1",
                        children: "حجم الورقة"
                      }), /* @__PURE__ */(0, import_jsx_runtime.jsxs)("select", {
                        value: pdfFormat,
                        onChange: function onChange(e) {
                          return setPdfFormat(e.target.value);
                        },
                        className: "w-full rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 px-3 py-2 cursor-pointer",
                        children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)("option", {
                          value: "16x9",
                          children: "شاشة عريضة 16:9"
                        }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("option", {
                          value: "a4",
                          children: "ورق A4 للطباعة"
                        })]
                      })]
                    }), pdfFormat === "a4" && /* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
                      children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)("label", {
                        className: "block font-semibold mb-1",
                        children: "الاتجاه"
                      }), /* @__PURE__ */(0, import_jsx_runtime.jsxs)("select", {
                        value: pdfOrientation,
                        onChange: function onChange(e) {
                          return setPdfOrientation(e.target.value);
                        },
                        className: "w-full rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 px-3 py-2 cursor-pointer",
                        children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)("option", {
                          value: "landscape",
                          children: "أفقي"
                        }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("option", {
                          value: "portrait",
                          children: "عمودي"
                        })]
                      })]
                    })]
                  })]
                }), /* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
                  className: "flex justify-end gap-2 pt-2",
                  children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)("button", {
                    type: "button",
                    onClick: function onClick() {
                      return setPdfExportOpen(false);
                    },
                    className: "px-4 py-2 rounded-xl bg-slate-200 dark:bg-slate-800 text-xs font-semibold cursor-pointer",
                    children: "إلغاء"
                  }), /* @__PURE__ */(0, import_jsx_runtime.jsxs)("button", {
                    type: "button",
                    onClick: function () {
                      var _onClick3 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee6() {
                        var res, _t0;
                        return _regenerator().w(function (_context7) {
                          while (1) switch (_context7.p = _context7.n) {
                            case 0:
                              setPdfExportOpen(false);
                              _context7.p = 1;
                              _context7.n = 2;
                              return exportProjectPdf(project, {
                                scope: pdfScope,
                                orientation: pdfOrientation,
                                format: pdfFormat
                              });
                            case 2:
                              res = _context7.v;
                              onToast(res.native ? res.shared ? "تم فتح نافذة حفظ ومشاركة ملف PDF" : "\u062A\u0645 \u062D\u0641\u0638 \u0645\u0644\u0641 PDF \u0641\u064A: ".concat(res.path) : "تم تصدير وتنزيل ملف PDF بنجاح", "success");
                              _context7.n = 4;
                              break;
                            case 3:
                              _context7.p = 3;
                              _t0 = _context7.v;
                              onToast(_t0 instanceof Error ? _t0.message : "تعذر تصدير ملف PDF", "error");
                            case 4:
                              return _context7.a(2);
                          }
                        }, _callee6, null, [[1, 3]]);
                      }));
                      function onClick() {
                        return _onClick3.apply(this, arguments);
                      }
                      return onClick;
                    }(),
                    className: "flex items-center gap-1.5 px-5 py-2 rounded-xl bg-amber-500 text-slate-950 text-xs font-extrabold cursor-pointer",
                    children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)(Check, {
                      className: "w-4 h-4"
                    }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("span", {
                      children: "تصدير وحفظ PDF"
                    })]
                  })]
                })]
              })
            }), pptxModalOpen && /* @__PURE__ */(0, import_jsx_runtime.jsx)(import_react.Suspense, {
              fallback: null,
              children: /* @__PURE__ */(0, import_jsx_runtime.jsx)(PptxImportModal, {
                mode: "board",
                onAppendSlidesToLesson: function onAppendSlidesToLesson(slides) {
                  commitPages(function (pages) {
                    return {
                      pages: [].concat(_toConsumableArray(pages), _toConsumableArray(slides)),
                      activePageIndex: pages.length
                    };
                  });
                  onToast("\u062A\u0645\u062A \u0625\u0636\u0627\u0641\u0629 ".concat(slides.length, " \u0634\u0631\u064A\u062D\u0629 PowerPoint \u0625\u0644\u0649 \u0627\u0644\u062F\u0631\u0633"), "success");
                },
                onCreateProjectFromSlides: function onCreateProjectFromSlides(title, slides) {
                  onCreateProjectFromPptx(title, slides);
                },
                onClose: function onClose() {
                  return setPptxModalOpen(false);
                }
              })
            }), pptxExportOpen && /* @__PURE__ */(0, import_jsx_runtime.jsx)("div", {
              className: "fixed inset-0 z-50 bg-black/65 flex items-center justify-center p-4",
              onClick: function onClick() {
                return setPptxExportOpen(false);
              },
              children: /* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
                className: "w-full max-w-md rounded-2xl bg-white dark:bg-[#111a2e] border border-slate-200 dark:border-slate-700 p-5 space-y-4",
                onClick: function onClick(e) {
                  return e.stopPropagation();
                },
                children: [/* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
                  className: "flex items-center gap-2",
                  children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)(Presentation, {
                    className: "w-5 h-5 text-amber-500"
                  }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("h3", {
                    className: "text-base font-bold font-display",
                    children: "تصدير الدرس إلى PowerPoint (.pptx)"
                  })]
                }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("p", {
                  className: "text-xs text-slate-500 dark:text-slate-400",
                  children: "سيتم تصدير النصوص، الصور، الأشكال الهندسية، المعادلات، والكتابة اليدوية كشرائح عرض PowerPoint 16:9 جاهزة للتشغيل والتعديل."
                }), /* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
                  className: "text-xs",
                  children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)("label", {
                    className: "block font-semibold mb-1",
                    children: "نطاق التصدير"
                  }), /* @__PURE__ */(0, import_jsx_runtime.jsxs)("select", {
                    value: pptxScope,
                    onChange: function onChange(e) {
                      return setPptxScope(e.target.value);
                    },
                    className: "w-full rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 px-3 py-2 cursor-pointer",
                    children: [/* @__PURE__ */(0, import_jsx_runtime.jsxs)("option", {
                      value: "all",
                      children: ["جميع شرائح الدرس (", project.pages.length, ")"]
                    }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("option", {
                      value: "current",
                      children: "الشريحة الحالية فقط"
                    })]
                  })]
                }), /* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
                  className: "flex justify-end gap-2 pt-2",
                  children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)("button", {
                    type: "button",
                    onClick: function onClick() {
                      return setPptxExportOpen(false);
                    },
                    className: "px-4 py-2 rounded-xl bg-slate-200 dark:bg-slate-800 text-xs font-semibold cursor-pointer",
                    children: "إلغاء"
                  }), /* @__PURE__ */(0, import_jsx_runtime.jsxs)("button", {
                    type: "button",
                    onClick: function () {
                      var _onClick4 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee8() {
                        var _yield$__vitePreload, exportProjectPptx, res, _t1;
                        return _regenerator().w(function (_context9) {
                          while (1) switch (_context9.p = _context9.n) {
                            case 0:
                              setPptxExportOpen(false);
                              _context9.p = 1;
                              _context9.n = 2;
                              return __vitePreload(/*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee7() {
                                var _yield$_context$impor, exportProjectPptx;
                                return _regenerator().w(function (_context8) {
                                  while (1) switch (_context8.n) {
                                    case 0:
                                      _context8.n = 1;
                                      return _context.import("./pptxEngine-legacy-CAC-9IJs.js");
                                    case 1:
                                      _yield$_context$impor = _context8.v;
                                      exportProjectPptx = _yield$_context$impor.exportProjectPptx;
                                      return _context8.a(2, {
                                        exportProjectPptx: exportProjectPptx
                                      });
                                  }
                                }, _callee7);
                              })), void 0);
                            case 2:
                              _yield$__vitePreload = _context9.v;
                              exportProjectPptx = _yield$__vitePreload.exportProjectPptx;
                              _context9.n = 3;
                              return exportProjectPptx(project, {
                                scope: pptxScope
                              });
                            case 3:
                              res = _context9.v;
                              onToast(res.native ? res.shared ? "تم فتح نافذة حفظ ومشاركة PowerPoint" : "\u062A\u0645 \u062D\u0641\u0638 \u0639\u0631\u0636 PowerPoint \u0641\u064A: ".concat(res.path) : "تم تصدير وتنزيل عرض PowerPoint (.pptx) بنجاح", "success");
                              _context9.n = 5;
                              break;
                            case 4:
                              _context9.p = 4;
                              _t1 = _context9.v;
                              onToast(_t1 instanceof Error ? _t1.message : "تعذر تصدير ملف PowerPoint", "error");
                            case 5:
                              return _context9.a(2);
                          }
                        }, _callee8, null, [[1, 4]]);
                      }));
                      function onClick() {
                        return _onClick4.apply(this, arguments);
                      }
                      return onClick;
                    }(),
                    className: "flex items-center gap-1.5 px-5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-extrabold cursor-pointer",
                    children: [/* @__PURE__ */(0, import_jsx_runtime.jsx)(Check, {
                      className: "w-4 h-4"
                    }), /* @__PURE__ */(0, import_jsx_runtime.jsx)("span", {
                      children: "تصدير وحفظ PPTX"
                    })]
                  })]
                })]
              })
            })]
          });
        });
      }
    };
  });
})();