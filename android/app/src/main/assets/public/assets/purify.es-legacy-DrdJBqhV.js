;
(function () {
  function _construct(t, e, r) { if (_isNativeReflectConstruct()) return Reflect.construct.apply(null, arguments); var o = [null]; o.push.apply(o, e); var p = new (t.bind.apply(t, o))(); return r && _setPrototypeOf(p, r.prototype), p; }
  function _setPrototypeOf(t, e) { return _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function (t, e) { return t.__proto__ = e, t; }, _setPrototypeOf(t, e); }
  function _isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); } catch (t) {} return (_isNativeReflectConstruct = function _isNativeReflectConstruct() { return !!t; })(); }
  function _toConsumableArray(r) { var a = _iterableToArray(r); return a === r ? _arrayLikeToArray3(r) : a || _unsupportedIterableToArray3(r) || _nonIterableSpread(); }
  function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
  function _unsupportedIterableToArray3(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray3(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray3(r, a) : void 0; } }
  function _iterableToArray(r) { var e = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r; if (null != e) { for (var t, o = [], a = e.call(r); !(t = a.next()).done;) o.push(t.value); return o; } }
  function _arrayLikeToArray3(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
  function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
  function _createForOfIteratorHelper(r, e) { var t = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (!t) { if (Array.isArray(r) || (t = _unsupportedIterableToArray2(r)) || e && r && "number" == typeof r.length) { t && (r = t); var _n = 0, F = function F() {}; return { s: F, n: function n() { return _n >= r.length ? { done: !0 } : { done: !1, value: r[_n++] }; }, e: function e(r) { throw r; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var o, a = !0, u = !1; return { s: function s() { t = t.call(r); }, n: function n() { var r = t.next(); return a = r.done, r; }, e: function e(r) { u = !0, o = r; }, f: function f() { try { a || null == t.return || t.return(); } finally { if (u) throw o; } } }; }
  function _unsupportedIterableToArray2(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray2(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray2(r, a) : void 0; } }
  function _arrayLikeToArray2(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
  System.register([], function (_export, _context) {
    "use strict";

    var entries, objectKeys, setPrototypeOf, isFrozen, getPrototypeOf, getOwnPropertyDescriptor, freeze, seal, create, _ref, apply, construct, arrayForEach, arrayLastIndexOf, arrayPop, arrayPush, arraySlice, arraySplice, arrayIsArray, setCreate, setAdd, setHas, setDelete, mapCreate, mapGet, mapSet, stringToLowerCase, stringToString, stringMatch, stringReplace, stringIndexOf, stringTrim, numberToString, booleanToString, bigintToString, symbolToString, objectHasOwnProperty, objectToString, regExpTestRaw, regExpTest, typeErrorCreate, html$1, svg$1, svgFilters, svgDisallowed, mathMl$1, mathMlDisallowed, text, html, svg, mathMl, xml, MUSTACHE_EXPR, ERB_EXPR, TMPLIT_EXPR, TMPL_MARKER, NON_WHITESPACE, NUL, DATA_ATTR, ARIA_ATTR, IS_ALLOWED_URI, IS_SCRIPT_OR_DATA, ATTR_WHITESPACE, DOCTYPE_NAME, CUSTOM_ELEMENT, ELEMENT_MARKUP_PROBE, COMMENT_MARKUP_PROBE, COMMENT_UNSAFE, FALLBACK_TAG_CLOSE, SELF_CLOSING_TAG, ATTR_VALUE_BREAKOUT, LEADING_WHITESPACE, NODE_TYPE, LITERAL_TEXT_ELEMENTS, ESCAPABLE_TEXT_ELEMENTS, VOID_ELEMENTS, getGlobal, _createTrustedTypesPolicy, _createHooksMap, _resolveSetOption, _resolveObjectOption, purify_default;
    // node_modules/dompurify/dist/purify.es.mjs
    /*! @license DOMPurify 3.5.0 | (c) Cure53 and other contributors | Released under the Apache license 2.0 and Mozilla Public License 2.0 | github.com/cure53/DOMPurify/blob/3.5.0/LICENSE */
    function _OverloadYield(e, d) {
      this.v = e, this.k = d;
    }
    function _arrayLikeToArray(r, a) {
      (null == a || a > r.length) && (a = r.length);
      for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e];
      return n;
    }
    function _arrayWithHoles(r) {
      if (Array.isArray(r)) return r;
    }
    function _iterableToArrayLimit(r, l) {
      var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"];
      if (null != t) {
        var e,
          n,
          i,
          u,
          a = [],
          f = !0,
          o = !1;
        try {
          if (i = (t = t.call(r)).next, 0 === l) {
            if (Object(t) !== t) return;
            f = !1;
          } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0);
        } catch (r) {
          o = !0, n = r;
        } finally {
          try {
            if (!f && null != t.return && (u = t.return(), Object(u) !== u)) return;
          } finally {
            if (o) throw n;
          }
        }
        return a;
      }
    }
    function _nonIterableRest() {
      throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
    }
    /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */
    function _slicedToArray(r, e) {
      return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest();
    }
    function _unsupportedIterableToArray(r, a) {
      if (r) {
        if ("string" == typeof r) return _arrayLikeToArray(r, a);
        var t = {}.toString.call(r).slice(8, -1);
        return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0;
      }
    }
    function AsyncGenerator(e) {
      var t, n;
      function resume(t, n) {
        try {
          var r = e[t](n),
            o = r.value,
            u = o instanceof _OverloadYield;
          Promise.resolve(u ? o.v : o).then(function (n) {
            if (u) {
              var i = "return" === t && o.k ? t : "next";
              if (!o.k || n.done) return resume(i, n);
              n = e[i](n).value;
            }
            settle(!!r.done, n);
          }, function (e) {
            resume("throw", e);
          });
        } catch (e) {
          settle(2, e);
        }
      }
      function settle(e, r) {
        2 === e ? t.reject(r) : t.resolve({
          value: r,
          done: e
        }), (t = t.next) ? resume(t.key, t.arg) : n = null;
      }
      this._invoke = function (e, r) {
        return new Promise(function (o, u) {
          var i = {
            key: e,
            arg: r,
            resolve: o,
            reject: u,
            next: null
          };
          n ? n = n.next = i : (t = n = i, resume(e, r));
        });
      }, "function" != typeof e.return && (this.return = void 0);
    }
    /**
    * Creates a new function that calls the given function with a specified thisArg and arguments.
    *
    * @param func - The function to be wrapped and called.
    * @returns A new function that calls the given function with a specified thisArg and arguments.
    */
    function unapply(func) {
      return function (thisArg) {
        for (var _len3 = arguments.length, args = new Array(_len3 > 1 ? _len3 - 1 : 0), _key3 = 1; _key3 < _len3; _key3++) args[_key3 - 1] = arguments[_key3];
        return apply(func, thisArg, args);
      };
    }
    /**
    * Creates a new function that constructs an instance of the given constructor function with the provided arguments.
    *
    * @param func - The constructor function to be wrapped and called.
    * @returns A new function that constructs an instance of the given constructor function with the provided arguments.
    */
    function unconstruct(Func) {
      return function () {
        for (var _len4 = arguments.length, args = new Array(_len4), _key4 = 0; _key4 < _len4; _key4++) args[_key4] = arguments[_key4];
        return construct(Func, args);
      };
    }
    /**
    * Add properties to a lookup table
    *
    * @param set - The set to which elements will be added.
    * @param array - The array containing elements to be added to the set.
    * @param transformCaseFunc - An optional function to transform the case of each element before adding to the set.
    * @returns The modified set with added elements.
    */
    function addToSet(set, array) {
      var transformCaseFunc = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : stringToLowerCase;
      if (setPrototypeOf) setPrototypeOf(set, null);
      if (!arrayIsArray(array)) return set;
      var l = array.length;
      while (l--) {
        var element = array[l];
        if (typeof element === "string") {
          var lcElement = transformCaseFunc(element);
          if (lcElement !== element) {
            if (!isFrozen(array)) array[l] = lcElement;
            element = lcElement;
          }
        }
        set[element] = true;
      }
      return set;
    }
    /**
    * Clean up an array to harden against CSPP
    *
    * @param array - The array to be cleaned.
    * @returns The cleaned version of the array
    */
    function cleanArray(array) {
      for (var index = 0; index < array.length; index++) if (!objectHasOwnProperty(array, index)) array[index] = null;
      return array;
    }
    /**
    * Shallow clone an object
    *
    * @param object - The object to be cloned.
    * @returns A new object that copies the original.
    */
    function clone(object) {
      var newObject = create(null);
      var _iterator = _createForOfIteratorHelper(entries(object)),
        _step;
      try {
        for (_iterator.s(); !(_step = _iterator.n()).done;) {
          var _ref2 = _step.value;
          var _ref3 = _slicedToArray(_ref2, 2);
          var property = _ref3[0];
          var value = _ref3[1];
          if (objectHasOwnProperty(object, property)) {
            if (arrayIsArray(value)) newObject[property] = cleanArray(value);else if (value && _typeof(value) === "object" && value.constructor === Object) newObject[property] = clone(value);else newObject[property] = value;
          }
        }
      } catch (err) {
        _iterator.e(err);
      } finally {
        _iterator.f();
      }
      return newObject;
    }
    /**
    * Copy a flat lookup table
    *
    * @param set - The set to copy.
    * @returns A new prototype-free set with the same entries.
    */
    function cloneSet(set) {
      var newSet = create(null);
      var keys = objectKeys(set);
      var l = keys.length;
      while (l--) newSet[keys[l]] = set[keys[l]];
      return newSet;
    }
    /**
    * Convert non-node values into strings without depending on direct property access.
    *
    * @param value - The value to stringify.
    * @returns A string representation of the provided value.
    */
    function stringifyValue(value) {
      switch (_typeof(value)) {
        case "string":
          return value;
        case "number":
          return numberToString(value);
        case "boolean":
          return booleanToString(value);
        case "bigint":
          return bigintToString ? bigintToString(value) : "0";
        case "symbol":
          return symbolToString ? symbolToString(value) : "Symbol()";
        case "undefined":
          return objectToString(value);
        case "function":
        case "object":
          {
            if (value === null) return objectToString(value);
            var valueAsRecord = value;
            var valueToString = lookupGetter(valueAsRecord, "toString");
            if (typeof valueToString === "function") {
              var stringified = valueToString(valueAsRecord);
              return typeof stringified === "string" ? stringified : objectToString(stringified);
            }
            return objectToString(value);
          }
        default:
          return objectToString(value);
      }
    }
    /**
    * This method automatically checks if the prop is function or getter and behaves accordingly.
    *
    * @param object - The object to look up the getter function in its prototype chain.
    * @param prop - The property name for which to find the getter function.
    * @returns The getter function found in the prototype chain or a fallback function.
    */
    function lookupGetter(object, prop) {
      while (object !== null) {
        var desc = getOwnPropertyDescriptor(object, prop);
        if (desc) {
          if (desc.get) return unapply(desc.get);
          if (typeof desc.value === "function") return unapply(desc.value);
        }
        object = getPrototypeOf(object);
      }
      function fallbackValue() {
        return null;
      }
      return fallbackValue;
    }
    /**
    * Like lookupGetter, but for accessor properties only, and returns null
    * instead of a null-returning fallback when no getter exists on the chain.
    * Lets a caller fall back to a direct property read in environments that
    * lack the getter, where a fallback returning null would be indistinguishable
    * from a legitimate null value (e.g. namespaceURI of a no-namespace element).
    *
    * @param object - The object (usually a prototype) to start the lookup at.
    * @param prop - The accessor property name.
    * @returns The unapplied getter, or null if none was found.
    */
    function lookupAccessor(object, prop) {
      while (object !== null) {
        var desc = getOwnPropertyDescriptor(object, prop);
        if (desc) return desc.get ? unapply(desc.get) : null;
        object = getPrototypeOf(object);
      }
      return null;
    }
    function isRegex(value) {
      if (!value) return false;
      try {
        regExpTest(value, "");
        return true;
      } catch (_unused) {
        return false;
      }
    }
    function createDOMPurify() {
      var window = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : getGlobal();
      var DOMPurify = function DOMPurify(root) {
        return createDOMPurify(root);
      };
      DOMPurify.version = "3.5.0";
      DOMPurify.removed = [];
      if (!window || !window.document || window.document.nodeType !== NODE_TYPE.document || !window.Element) {
        DOMPurify.isSupported = false;
        return DOMPurify;
      }
      var document = window.document;
      var originalDocument = document;
      var currentScript = originalDocument.currentScript;
      var HTMLTemplateElement = window.HTMLTemplateElement,
        Node = window.Node,
        Element = window.Element,
        NodeFilter = window.NodeFilter,
        DOMParser = window.DOMParser,
        trustedTypes = window.trustedTypes;
      var ElementPrototype = Element.prototype;
      var cloneNode = lookupGetter(ElementPrototype, "cloneNode");
      var remove = lookupGetter(ElementPrototype, "remove");
      var removeChild = lookupGetter(ElementPrototype, "removeChild");
      var removeAttributeNode = lookupGetter(ElementPrototype, "removeAttributeNode");
      var getNextSibling = lookupGetter(ElementPrototype, "nextSibling");
      var getChildNodes = lookupGetter(ElementPrototype, "childNodes");
      var getParentNode = lookupGetter(ElementPrototype, "parentNode");
      var getShadowRoot = lookupGetter(ElementPrototype, "shadowRoot");
      var getAttributes = lookupGetter(ElementPrototype, "attributes");
      var getNodeType = Node && Node.prototype ? lookupGetter(Node.prototype, "nodeType") : null;
      var getNodeName = Node && Node.prototype ? lookupGetter(Node.prototype, "nodeName") : null;
      var getOwnerDocument = Node && Node.prototype ? lookupGetter(Node.prototype, "ownerDocument") : null;
      var _readNodeType = function _readNodeType(node) {
        return getNodeType ? getNodeType(node) : node.nodeType;
      };
      var _readNodeName = function _readNodeName(node) {
        return getNodeName ? getNodeName(node) : node.nodeName;
      };
      var getNamespaceURI = lookupAccessor(ElementPrototype, "namespaceURI");
      var _readNamespaceURI = function _readNamespaceURI(element) {
        return getNamespaceURI ? getNamespaceURI(element) : element.namespaceURI;
      };
      var _readAttributes = function _readAttributes(node) {
        return _readNodeType(node) === NODE_TYPE.element ? getAttributes(node) : null;
      };
      if (typeof HTMLTemplateElement === "function") {
        var template = document.createElement("template");
        if (template.content && template.content.ownerDocument) document = template.content.ownerDocument;
      }
      var trustedTypesPolicy;
      var emptyHTML = "";
      var defaultTrustedTypesPolicy;
      var defaultTrustedTypesPolicyResolved = false;
      var IN_TRUSTED_TYPES_POLICY = 0;
      var _assertNotInTrustedTypesPolicy = function _assertNotInTrustedTypesPolicy() {
        if (IN_TRUSTED_TYPES_POLICY > 0) throw typeErrorCreate("A configured TRUSTED_TYPES_POLICY callback (createHTML or createScriptURL) must not call DOMPurify.sanitize, as that causes infinite recursion. Do not pass a policy whose callbacks wrap DOMPurify as TRUSTED_TYPES_POLICY; see the \"DOMPurify and Trusted Types\" section of the README.");
      };
      var _createTrustedHTML = function _createTrustedHTML(html) {
        _assertNotInTrustedTypesPolicy();
        IN_TRUSTED_TYPES_POLICY++;
        try {
          return trustedTypesPolicy.createHTML(html);
        } finally {
          IN_TRUSTED_TYPES_POLICY--;
        }
      };
      var _signOutput = function _signOutput(html) {
        return trustedTypesPolicy && RETURN_TRUSTED_TYPE ? _createTrustedHTML(html) : html;
      };
      var _createTrustedScriptURL = function _createTrustedScriptURL(scriptUrl) {
        _assertNotInTrustedTypesPolicy();
        IN_TRUSTED_TYPES_POLICY++;
        try {
          return trustedTypesPolicy.createScriptURL(scriptUrl);
        } finally {
          IN_TRUSTED_TYPES_POLICY--;
        }
      };
      var _getDefaultTrustedTypesPolicy = function _getDefaultTrustedTypesPolicy() {
        if (!defaultTrustedTypesPolicyResolved) {
          defaultTrustedTypesPolicy = _createTrustedTypesPolicy(trustedTypes, currentScript);
          defaultTrustedTypesPolicyResolved = true;
        }
        return defaultTrustedTypesPolicy;
      };
      var _document = document,
        implementation = _document.implementation,
        createNodeIterator = _document.createNodeIterator,
        createDocumentFragment = _document.createDocumentFragment,
        getElementsByTagName = _document.getElementsByTagName;
      var importNode = originalDocument.importNode;
      var hooks = _createHooksMap();
      /**
      * Expose whether this browser supports running the full DOMPurify.
      */
      DOMPurify.isSupported = typeof entries === "function" && typeof getParentNode === "function" && implementation && implementation.createHTMLDocument !== void 0;
      var MUSTACHE_EXPR$1 = MUSTACHE_EXPR,
        ERB_EXPR$1 = ERB_EXPR,
        TMPLIT_EXPR$1 = TMPLIT_EXPR,
        DATA_ATTR$1 = DATA_ATTR,
        ARIA_ATTR$1 = ARIA_ATTR,
        IS_SCRIPT_OR_DATA$1 = IS_SCRIPT_OR_DATA,
        ATTR_WHITESPACE$1 = ATTR_WHITESPACE,
        CUSTOM_ELEMENT$1 = CUSTOM_ELEMENT;
      var IS_ALLOWED_URI$1 = IS_ALLOWED_URI;
      /**
      * We consider the elements and attributes below to be safe. Ideally
      * don't add any new ones but feel free to remove unwanted ones.
      */
      var ALLOWED_TAGS = null;
      var DEFAULT_ALLOWED_TAGS = addToSet({}, [].concat(_toConsumableArray(html$1), _toConsumableArray(svg$1), _toConsumableArray(svgFilters), _toConsumableArray(mathMl$1), _toConsumableArray(text)));
      var ALLOWED_ATTR = null;
      var DEFAULT_ALLOWED_ATTR = addToSet({}, [].concat(_toConsumableArray(html), _toConsumableArray(svg), _toConsumableArray(mathMl), _toConsumableArray(xml)));
      var CUSTOM_ELEMENT_HANDLING = null;
      var FORBID_TAGS = null;
      var FORBID_ATTR = null;
      var EXTRA_ELEMENT_HANDLING = Object.seal(create(null, {
        tagCheck: {
          writable: true,
          configurable: false,
          enumerable: true,
          value: null
        },
        attributeCheck: {
          writable: true,
          configurable: false,
          enumerable: true,
          value: null
        }
      }));
      var ALLOW_ARIA_ATTR = true;
      var ALLOW_DATA_ATTR = true;
      var ALLOW_UNKNOWN_PROTOCOLS = false;
      var ALLOW_SELF_CLOSE_IN_ATTR = true;
      var SAFE_FOR_TEMPLATES = false;
      var SAFE_FOR_XML = true;
      var WHOLE_DOCUMENT = false;
      var SET_CONFIG = false;
      var SET_CONFIG_ALLOWED_TAGS = null;
      var SET_CONFIG_ALLOWED_ATTR = null;
      var FORCE_BODY = false;
      var RETURN_DOM = false;
      var RETURN_DOM_FRAGMENT = false;
      var RETURN_TRUSTED_TYPE = false;
      var SANITIZE_DOM = true;
      var SANITIZE_NAMED_PROPS = false;
      var SANITIZE_NAMED_PROPS_PREFIX = "user-content-";
      var KEEP_CONTENT = true;
      var IN_PLACE = false;
      var IN_PLACE_VISITED = null;
      var IN_PLACE_RETURNS = null;
      var USE_PROFILES = false;
      var FORBID_CONTENTS = null;
      var DEFAULT_FORBID_CONTENTS = addToSet({}, ["annotation-xml", "audio", "colgroup", "desc", "foreignobject", "head", "iframe", "math", "mi", "mn", "mo", "ms", "mtext", "noembed", "noframes", "noscript", "plaintext", "script", "selectedcontent", "style", "svg", "template", "thead", "title", "video", "xmp"]);
      var DATA_URI_TAGS = null;
      var DEFAULT_DATA_URI_TAGS = addToSet({}, ["audio", "video", "img", "source", "image", "track"]);
      var URI_SAFE_ATTRIBUTES = null;
      var DEFAULT_URI_SAFE_ATTRIBUTES = addToSet({}, ["alt", "class", "for", "id", "label", "name", "pattern", "placeholder", "role", "summary", "title", "value", "style", "xmlns"]);
      var MATHML_NAMESPACE = "http://www.w3.org/1998/Math/MathML";
      var SVG_NAMESPACE = "http://www.w3.org/2000/svg";
      var HTML_NAMESPACE = "http://www.w3.org/1999/xhtml";
      var NAMESPACE = HTML_NAMESPACE;
      var IS_EMPTY_INPUT = false;
      var ALLOWED_NAMESPACES = null;
      var DEFAULT_ALLOWED_NAMESPACES = addToSet({}, [MATHML_NAMESPACE, SVG_NAMESPACE, HTML_NAMESPACE], stringToString);
      var DEFAULT_MATHML_TEXT_INTEGRATION_POINTS = freeze(addToSet({}, ["mi", "mo", "mn", "ms", "mtext"]));
      var MATHML_TEXT_INTEGRATION_POINTS = null;
      var DEFAULT_HTML_INTEGRATION_POINTS = freeze(addToSet({}, ["annotation-xml"]));
      var HTML_INTEGRATION_POINTS = null;
      var DEFAULT_CUSTOM_ELEMENT_HANDLING = freeze(create(null));
      var COMMON_SVG_AND_HTML_ELEMENTS = addToSet({}, ["title", "style", "font", "a", "script"]);
      var PARSER_MEDIA_TYPE = null;
      var SUPPORTED_PARSER_MEDIA_TYPES = ["application/xhtml+xml", "text/html"];
      var DEFAULT_PARSER_MEDIA_TYPE = "text/html";
      var transformCaseFunc = null;
      var CONFIG = null;
      var ACTIVE_CONFIG = null;
      var formElement = document.createElement("form");
      var isRegexOrFunction = function isRegexOrFunction(testValue) {
        return testValue instanceof RegExp || testValue instanceof Function;
      };
      /**
      * _parseConfig
      *
      * @param cfg optional config literal
      */
      var _parseConfig = function _parseConfig() {
        var cfg = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
        if (!cfg || _typeof(cfg) !== "object") cfg = {};
        cfg = clone(cfg);
        PARSER_MEDIA_TYPE = SUPPORTED_PARSER_MEDIA_TYPES.indexOf(cfg.PARSER_MEDIA_TYPE) === -1 ? DEFAULT_PARSER_MEDIA_TYPE : cfg.PARSER_MEDIA_TYPE;
        transformCaseFunc = PARSER_MEDIA_TYPE === "application/xhtml+xml" ? stringToString : stringToLowerCase;
        ALLOWED_TAGS = _resolveSetOption(cfg, "ALLOWED_TAGS", DEFAULT_ALLOWED_TAGS, {
          transform: transformCaseFunc
        });
        ALLOWED_ATTR = _resolveSetOption(cfg, "ALLOWED_ATTR", DEFAULT_ALLOWED_ATTR, {
          transform: transformCaseFunc
        });
        ALLOWED_NAMESPACES = _resolveSetOption(cfg, "ALLOWED_NAMESPACES", DEFAULT_ALLOWED_NAMESPACES, {
          transform: stringToString
        });
        URI_SAFE_ATTRIBUTES = _resolveSetOption(cfg, "ADD_URI_SAFE_ATTR", DEFAULT_URI_SAFE_ATTRIBUTES, {
          transform: transformCaseFunc,
          base: DEFAULT_URI_SAFE_ATTRIBUTES
        });
        DATA_URI_TAGS = _resolveSetOption(cfg, "ADD_DATA_URI_TAGS", DEFAULT_DATA_URI_TAGS, {
          transform: transformCaseFunc,
          base: DEFAULT_DATA_URI_TAGS
        });
        FORBID_CONTENTS = _resolveSetOption(cfg, "FORBID_CONTENTS", DEFAULT_FORBID_CONTENTS, {
          transform: transformCaseFunc
        });
        FORBID_TAGS = _resolveSetOption(cfg, "FORBID_TAGS", create(null), {
          transform: transformCaseFunc
        });
        FORBID_ATTR = _resolveSetOption(cfg, "FORBID_ATTR", create(null), {
          transform: transformCaseFunc
        });
        USE_PROFILES = objectHasOwnProperty(cfg, "USE_PROFILES") ? cfg.USE_PROFILES && _typeof(cfg.USE_PROFILES) === "object" ? clone(cfg.USE_PROFILES) : cfg.USE_PROFILES : false;
        ALLOW_ARIA_ATTR = cfg.ALLOW_ARIA_ATTR !== false;
        ALLOW_DATA_ATTR = cfg.ALLOW_DATA_ATTR !== false;
        ALLOW_UNKNOWN_PROTOCOLS = cfg.ALLOW_UNKNOWN_PROTOCOLS || false;
        ALLOW_SELF_CLOSE_IN_ATTR = cfg.ALLOW_SELF_CLOSE_IN_ATTR !== false;
        SAFE_FOR_TEMPLATES = cfg.SAFE_FOR_TEMPLATES || false;
        SAFE_FOR_XML = cfg.SAFE_FOR_XML !== false;
        WHOLE_DOCUMENT = cfg.WHOLE_DOCUMENT || false;
        RETURN_DOM = cfg.RETURN_DOM || false;
        RETURN_DOM_FRAGMENT = cfg.RETURN_DOM_FRAGMENT || false;
        RETURN_TRUSTED_TYPE = cfg.RETURN_TRUSTED_TYPE || false;
        FORCE_BODY = cfg.FORCE_BODY || false;
        SANITIZE_DOM = cfg.SANITIZE_DOM !== false;
        SANITIZE_NAMED_PROPS = cfg.SANITIZE_NAMED_PROPS || false;
        KEEP_CONTENT = cfg.KEEP_CONTENT !== false;
        IN_PLACE = cfg.IN_PLACE || false;
        IS_ALLOWED_URI$1 = isRegex(cfg.ALLOWED_URI_REGEXP) ? cfg.ALLOWED_URI_REGEXP : IS_ALLOWED_URI;
        NAMESPACE = typeof cfg.NAMESPACE === "string" ? cfg.NAMESPACE : HTML_NAMESPACE;
        MATHML_TEXT_INTEGRATION_POINTS = _resolveObjectOption(cfg, "MATHML_TEXT_INTEGRATION_POINTS", DEFAULT_MATHML_TEXT_INTEGRATION_POINTS);
        HTML_INTEGRATION_POINTS = _resolveObjectOption(cfg, "HTML_INTEGRATION_POINTS", DEFAULT_HTML_INTEGRATION_POINTS);
        var customElementHandling = _resolveObjectOption(cfg, "CUSTOM_ELEMENT_HANDLING", DEFAULT_CUSTOM_ELEMENT_HANDLING);
        CUSTOM_ELEMENT_HANDLING = create(null);
        if (objectHasOwnProperty(customElementHandling, "tagNameCheck") && isRegexOrFunction(customElementHandling.tagNameCheck)) CUSTOM_ELEMENT_HANDLING.tagNameCheck = customElementHandling.tagNameCheck;
        if (objectHasOwnProperty(customElementHandling, "attributeNameCheck") && isRegexOrFunction(customElementHandling.attributeNameCheck)) CUSTOM_ELEMENT_HANDLING.attributeNameCheck = customElementHandling.attributeNameCheck;
        if (objectHasOwnProperty(customElementHandling, "allowCustomizedBuiltInElements") && typeof customElementHandling.allowCustomizedBuiltInElements === "boolean") CUSTOM_ELEMENT_HANDLING.allowCustomizedBuiltInElements = customElementHandling.allowCustomizedBuiltInElements;
        seal(CUSTOM_ELEMENT_HANDLING);
        if (SAFE_FOR_TEMPLATES) ALLOW_DATA_ATTR = false;
        if (RETURN_DOM_FRAGMENT) RETURN_DOM = true;
        if (USE_PROFILES) {
          if ((objectHasOwnProperty(cfg, "ALLOWED_TAGS") || objectHasOwnProperty(cfg, "ALLOWED_ATTR")) && typeof console !== "undefined" && typeof console.warn === "function") console.warn("DOMPurify: USE_PROFILES overrides ALLOWED_TAGS and ALLOWED_ATTR. Do not use these options together.");
          ALLOWED_TAGS = addToSet({}, text);
          ALLOWED_ATTR = create(null);
          if (USE_PROFILES.html === true) {
            addToSet(ALLOWED_TAGS, html$1);
            addToSet(ALLOWED_ATTR, html);
          }
          if (USE_PROFILES.svg === true) {
            addToSet(ALLOWED_TAGS, svg$1);
            addToSet(ALLOWED_ATTR, svg);
            addToSet(ALLOWED_ATTR, xml);
          }
          if (USE_PROFILES.svgFilters === true) {
            addToSet(ALLOWED_TAGS, svgFilters);
            addToSet(ALLOWED_ATTR, svg);
            addToSet(ALLOWED_ATTR, xml);
          }
          if (USE_PROFILES.mathMl === true) {
            addToSet(ALLOWED_TAGS, mathMl$1);
            addToSet(ALLOWED_ATTR, mathMl);
            addToSet(ALLOWED_ATTR, xml);
          }
        }
        EXTRA_ELEMENT_HANDLING.tagCheck = null;
        EXTRA_ELEMENT_HANDLING.attributeCheck = null;
        if (objectHasOwnProperty(cfg, "ADD_TAGS")) {
          if (typeof cfg.ADD_TAGS === "function") EXTRA_ELEMENT_HANDLING.tagCheck = cfg.ADD_TAGS;else if (arrayIsArray(cfg.ADD_TAGS)) {
            if (ALLOWED_TAGS === DEFAULT_ALLOWED_TAGS) ALLOWED_TAGS = cloneSet(ALLOWED_TAGS);
            addToSet(ALLOWED_TAGS, cfg.ADD_TAGS, transformCaseFunc);
          }
        }
        if (objectHasOwnProperty(cfg, "ADD_ATTR")) {
          if (typeof cfg.ADD_ATTR === "function") EXTRA_ELEMENT_HANDLING.attributeCheck = cfg.ADD_ATTR;else if (arrayIsArray(cfg.ADD_ATTR)) {
            if (ALLOWED_ATTR === DEFAULT_ALLOWED_ATTR) ALLOWED_ATTR = cloneSet(ALLOWED_ATTR);
            addToSet(ALLOWED_ATTR, cfg.ADD_ATTR, transformCaseFunc);
          }
        }
        if (objectHasOwnProperty(cfg, "ADD_FORBID_CONTENTS") && arrayIsArray(cfg.ADD_FORBID_CONTENTS)) {
          if (FORBID_CONTENTS === DEFAULT_FORBID_CONTENTS) FORBID_CONTENTS = cloneSet(FORBID_CONTENTS);
          addToSet(FORBID_CONTENTS, cfg.ADD_FORBID_CONTENTS, transformCaseFunc);
        }
        if (KEEP_CONTENT) ALLOWED_TAGS["#text"] = true;
        if (WHOLE_DOCUMENT) addToSet(ALLOWED_TAGS, ["html", "head", "body"]);
        if (ALLOWED_TAGS.table) {
          ALLOWED_TAGS.tbody = true;
          delete FORBID_TAGS.tbody;
        }
        if (cfg.TRUSTED_TYPES_POLICY) {
          if (typeof cfg.TRUSTED_TYPES_POLICY.createHTML !== "function") throw typeErrorCreate("TRUSTED_TYPES_POLICY configuration option must provide a \"createHTML\" hook.");
          if (typeof cfg.TRUSTED_TYPES_POLICY.createScriptURL !== "function") throw typeErrorCreate("TRUSTED_TYPES_POLICY configuration option must provide a \"createScriptURL\" hook.");
          var previousTrustedTypesPolicy = trustedTypesPolicy;
          trustedTypesPolicy = cfg.TRUSTED_TYPES_POLICY;
          try {
            emptyHTML = _createTrustedHTML("");
          } catch (error) {
            trustedTypesPolicy = previousTrustedTypesPolicy;
            throw error;
          }
        } else if (cfg.TRUSTED_TYPES_POLICY === null) {
          trustedTypesPolicy = void 0;
          emptyHTML = "";
        } else {
          if (trustedTypesPolicy === void 0) trustedTypesPolicy = _getDefaultTrustedTypesPolicy();
          if (trustedTypesPolicy && typeof emptyHTML === "string") emptyHTML = _createTrustedHTML("");
        }
        CONFIG = freeze(cfg);
      };
      var ALL_SVG_TAGS = addToSet({}, [].concat(_toConsumableArray(svg$1), _toConsumableArray(svgFilters), _toConsumableArray(svgDisallowed)));
      var ALL_MATHML_TAGS = addToSet({}, [].concat(_toConsumableArray(mathMl$1), _toConsumableArray(mathMlDisallowed)));
      /**
      * Namespace rules for an element in the SVG namespace.
      *
      * @param tagName the element's lowercase tag name
      * @param parentNamespace the (possibly simulated) parent's namespace
      * @param parentTagName the parent's lowercase tag name
      * @returns true if a spec-compliant parser could produce this element
      */
      var _checkSvgNamespace = function _checkSvgNamespace(tagName, parentNamespace, parentTagName) {
        if (parentNamespace === HTML_NAMESPACE) return tagName === "svg";
        if (parentNamespace === MATHML_NAMESPACE) return tagName === "svg" && (parentTagName === "annotation-xml" || MATHML_TEXT_INTEGRATION_POINTS[parentTagName]);
        return Boolean(ALL_SVG_TAGS[tagName]);
      };
      /**
      * Namespace rules for an element in the MathML namespace.
      *
      * @param tagName the element's lowercase tag name
      * @param parentNamespace the (possibly simulated) parent's namespace
      * @param parentTagName the parent's lowercase tag name
      * @returns true if a spec-compliant parser could produce this element
      */
      var _checkMathMlNamespace = function _checkMathMlNamespace(tagName, parentNamespace, parentTagName) {
        if (parentNamespace === HTML_NAMESPACE) return tagName === "math";
        if (parentNamespace === SVG_NAMESPACE) return tagName === "math" && HTML_INTEGRATION_POINTS[parentTagName];
        return Boolean(ALL_MATHML_TAGS[tagName]);
      };
      /**
      * Namespace rules for an element in the HTML namespace.
      *
      * @param tagName the element's lowercase tag name
      * @param parentNamespace the (possibly simulated) parent's namespace
      * @param parentTagName the parent's lowercase tag name
      * @returns true if a spec-compliant parser could produce this element
      */
      var _checkHtmlNamespace = function _checkHtmlNamespace(tagName, parentNamespace, parentTagName) {
        if (parentNamespace === SVG_NAMESPACE && !HTML_INTEGRATION_POINTS[parentTagName]) return false;
        if (parentNamespace === MATHML_NAMESPACE && !MATHML_TEXT_INTEGRATION_POINTS[parentTagName]) return false;
        return !ALL_MATHML_TAGS[tagName] && (COMMON_SVG_AND_HTML_ELEMENTS[tagName] || !ALL_SVG_TAGS[tagName]);
      };
      /**
      * @param element a DOM element whose namespace is being checked
      * @returns Return false if the element has a
      *  namespace that a spec-compliant parser would never
      *  return. Return true otherwise.
      */
      var _checkValidNamespace = function _checkValidNamespace(element) {
        var elementNamespace = _readNamespaceURI(element);
        var tagName = stringToLowerCase(_readNodeName(element));
        var parentNode = getParentNode(element);
        var parentNamespace = NAMESPACE;
        var parentTagName = "template";
        if (parentNode && _readNodeType(parentNode) === NODE_TYPE.element) {
          parentNamespace = _readNamespaceURI(parentNode);
          parentTagName = stringToLowerCase(_readNodeName(parentNode));
        }
        if (!ALLOWED_NAMESPACES[elementNamespace]) return false;
        if (elementNamespace === SVG_NAMESPACE) return _checkSvgNamespace(tagName, parentNamespace, parentTagName);
        if (elementNamespace === MATHML_NAMESPACE) return _checkMathMlNamespace(tagName, parentNamespace, parentTagName);
        if (elementNamespace === HTML_NAMESPACE) return _checkHtmlNamespace(tagName, parentNamespace, parentTagName);
        return PARSER_MEDIA_TYPE === "application/xhtml+xml";
      };
      /**
      * _forceRemove
      *
      * @param node a DOM node
      */
      var _forceRemove = function _forceRemove(node) {
        arrayPush(DOMPurify.removed, {
          element: node
        });
        _unmarkVisited(node);
        try {
          getParentNode(node).removeChild(node);
        } catch (_) {
          remove(node);
          if (!getParentNode(node)) throw typeErrorCreate("a node selected for removal could not be detached from its tree and cannot be safely returned; refusing to sanitize in place");
        }
      };
      /**
      * Removes an Attr node as that exact node, without book-keeping. Name-based
      * removal lowercases the name in HTML documents and would miss a
      * case-preserved one such as `ONERROR`, so it is only the fallback for
      * clobbered or detached nodes.
      *
      * @param element the element to strip the attribute from
      * @param attribute the Attr node to remove
      * @param name the attribute's name, for the fallback path
      */
      var _stripAttributeNode = function _stripAttributeNode(element, attribute, name) {
        try {
          removeAttributeNode(element, attribute);
        } catch (_) {
          try {
            element.removeAttribute(name);
          } catch (_) {}
        }
      };
      /**
      * Fail-closed teardown of an in-place root: strip every disallowed attribute
      * in the subtree first, so nothing armed is left behind, then remove all
      * children and the root's own attributes.
      *
      * @param root the in-place root to empty
      */
      var _neutralizeRoot = function _neutralizeRoot(root) {
        _neutralizeSubtree(root);
        var childNodes = getChildNodes(root);
        if (childNodes) arrayForEach(arraySlice(childNodes), function (child) {
          try {
            removeChild(root, child);
          } catch (_) {}
        });
        if (_readNodeType(root) === NODE_TYPE.element) _stripAttributes(root, false);
      };
      /**
      * Removes an attribute, preferably as its exact Attr node: name-based
      * removal lowercases the name in HTML documents and misses case-preserved
      * names, e.g. from imported XHTML.
      *
      * @param name an Attribute name
      * @param element a DOM node
      * @param attr the exact Attr node to remove, when the caller has it
      */
      var _removeAttribute = function _removeAttribute(name, element, attr) {
        if (!attr) try {
          attr = element.getAttributeNode(name);
        } catch (_) {
          attr = null;
        }
        arrayPush(DOMPurify.removed, {
          attribute: attr || null,
          from: element
        });
        if (attr) _stripAttributeNode(element, attr, name);else try {
          element.removeAttribute(name);
        } catch (_) {}
        if (name === "is") {
          if (RETURN_DOM || RETURN_DOM_FRAGMENT) try {
            _forceRemove(element);
          } catch (_) {} else try {
            element.setAttribute(name, "");
          } catch (_) {}
        }
      };
      /**
      * Removes an element's attributes without book-keeping. Used to neutralize
      * nodes discarded from an in-place tree.
      *
      * @param element the element to strip
      * @param keepAllowed whether attributes on the allowlist stay
      */
      var _stripAttributes = function _stripAttributes(element, keepAllowed) {
        var attributes = getAttributes(element);
        if (!attributes) return;
        for (var i = attributes.length - 1; i >= 0; --i) {
          var attribute = attributes[i];
          var name = attribute && attribute.name;
          if (typeof name === "string" && !(keepAllowed && ALLOWED_ATTR[transformCaseFunc(name)])) _stripAttributeNode(element, attribute, name);
        }
      };
      /**
      * Iterative depth-first walk, so deep trees cannot overflow the call stack,
      * reading through the cached getters, so clobbering cannot hide children.
      * When `visit` returns false, the node's children are skipped. With
      * `intoShadow`, open shadow roots are walked after their host's children.
      *
      * @param root where to start
      * @param visit called for every node
      * @param intoShadow whether to enter open shadow roots
      */
      var _walkTree = function _walkTree(root, visit) {
        var intoShadow = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : false;
        var stack = [root];
        while (stack.length > 0) {
          var node = stack.pop();
          if (visit(node) === false) continue;
          if (intoShadow && _readNodeType(node) === NODE_TYPE.element) {
            var shadowRoot = getShadowRoot(node);
            if (_isDocumentFragment(shadowRoot)) stack.push(shadowRoot);
          }
          var childNodes = getChildNodes(node);
          if (childNodes) for (var i = childNodes.length - 1; i >= 0; --i) stack.push(childNodes[i]);
        }
      };
      /**
      * Strips disallowed attributes from every element of a discarded subtree,
      * so a handler that is already queued (a loading image) cannot fire.
      *
      * @param root the root of a removed subtree
      */
      var _neutralizeSubtree = function _neutralizeSubtree(root) {
        _walkTree(root, function (node) {
          if (_readNodeType(node) === NODE_TYPE.element) _stripAttributes(node, true);
        });
      };
      /**
      * All nodes under `root`, root first, including open shadow roots. Template
      * content is not entered, it is inert.
      *
      * @param root the in-place root
      * @return the nodes
      */
      var _collectLiveNodes = function _collectLiveNodes(root) {
        var nodes = [];
        _walkTree(root, function (node) {
          nodes.push(node);
        }, true);
        return nodes;
      };
      /**
      * Strips disallowed attributes from every element that was under the
      * in-place root when the call started and no longer is, whatever removed
      * or moved it.
      *
      * @param root the in-place root
      * @param before the root's nodes, collected before the walk
      */
      var _neutralizeEscapedElements = function _neutralizeEscapedElements(root, before) {
        var reachable = setCreate();
        arrayForEach(_collectLiveNodes(root), function (node) {
          if (_readNodeType(node) === NODE_TYPE.element) setAdd(reachable, node);
        });
        arrayForEach(before, function (node) {
          if (_readNodeType(node) === NODE_TYPE.element && !setHas(reachable, node)) _stripAttributes(node, true);
        });
      };
      /**
      * Neutralizes everything that left the in-place tree during the call: what
      * DOMPurify removed, and what hooks or custom elements removed or moved out.
      *
      * @param root the in-place root
      * @param before the root's nodes, collected before the walk
      * @return true if the root itself was removed
      */
      var _neutralizeDiscarded = function _neutralizeDiscarded(root, before) {
        var rootRemoved = false;
        arrayForEach(DOMPurify.removed, function (entry) {
          if (entry.element) {
            rootRemoved = rootRemoved || entry.element === root;
            _neutralizeSubtree(entry.element);
          }
        });
        _neutralizeEscapedElements(root, before);
        return rootRemoved;
      };
      /**
      * Fail-closed teardown of an in-place tree that cannot be returned: empties
      * the root and neutralizes everything that was under it, open shadow roots
      * included.
      *
      * @param root the in-place root
      * @param before the root's nodes, collected before the walk
      */
      var _failClosed = function _failClosed(root, before) {
        _neutralizeRoot(root);
        _neutralizeDiscarded(root, before);
      };
      var MAX_UNVISITED_ROUNDS = 8;
      /**
      * The walk only moves forward, so a node moved to a position it already
      * passed is never visited. Give every original node that is still in the
      * tree but unvisited the normal treatment, hooks included. Nodes created
      * during the call are left alone. Fails closed if the tree keeps changing.
      *
      * @param root the in-place root
      * @param before the root's nodes, collected before the walk
      */
      var _sanitizeUnvisitedNodes = function _sanitizeUnvisitedNodes(root, before) {
        var visited = IN_PLACE_VISITED;
        var original = null;
        var getOriginal = function getOriginal() {
          if (!original) {
            original = setCreate();
            arrayForEach(before, function (beforeNode) {
              setAdd(original, beforeNode);
            });
          }
          return original;
        };
        var _loop = function _loop() {
            var live = _collectLiveNodes(root);
            var containers = [root];
            var pending = false;
            arrayForEach(live, function (node) {
              if (_readNodeType(node) === NODE_TYPE.documentFragment) arrayPush(containers, node);else if (!pending && !setHas(visited, node)) pending = setHas(getOriginal(), node);
            });
            if (!pending) return {
              v: void 0
            };
            if (round >= MAX_UNVISITED_ROUNDS) throw typeErrorCreate("the tree kept changing during in-place sanitization; refusing to return it");
            arrayForEach(containers, function (container, index) {
              _sanitizeUnvisitedIn(container, index > 0, root, getOriginal());
            });
          },
          _ret;
        for (var round = 0;; round++) {
          _ret = _loop();
          if (_ret) return _ret.v;
        }
      };
      /**
      * One _sanitizeUnvisitedNodes pass over the root or an open shadow root.
      *
      * @param container the root or an open shadow root
      * @param inShadow whether container is a shadow root
      * @param root the in-place root
      * @param original the root's nodes collected before the walk, as a set
      */
      var _sanitizeUnvisitedIn = function _sanitizeUnvisitedIn(container, inShadow, root, original) {
        var iterator = _createNodeIterator(container);
        var node;
        while (node = iterator.nextNode()) {
          if (!setHas(original, node) || setHas(IN_PLACE_VISITED, node)) continue;
          if (inShadow) _executeHooks(hooks.uponSanitizeShadowNode, node, null);
          _sanitizeNode(node, root);
        }
      };
      /**
      * Records that _sanitizeElements processed `node`. No-op outside IN_PLACE.
      * Fails closed when a node that left the tree comes back too often.
      *
      * @param node the node being processed
      */
      var _markVisited = function _markVisited(node) {
        if (!IN_PLACE_VISITED) return;
        setAdd(IN_PLACE_VISITED, node);
        var returns = mapGet(IN_PLACE_RETURNS, node);
        if (returns === void 0) return;
        if (returns >= MAX_UNVISITED_ROUNDS) throw typeErrorCreate("the tree kept changing during in-place sanitization; refusing to return it");
        mapSet(IN_PLACE_RETURNS, node, returns + 1);
      };
      /**
      * Forgets that `node` was processed: it was removed or detached. If a hook
      * or custom element puts it back, _sanitizeUnvisitedNodes handles it again.
      *
      * @param node the node that left the tree
      */
      var _unmarkVisited = function _unmarkVisited(node) {
        if (!IN_PLACE_VISITED) return;
        setDelete(IN_PLACE_VISITED, node);
        if (mapGet(IN_PLACE_RETURNS, node) === void 0) mapSet(IN_PLACE_RETURNS, node, 0);
      };
      /**
      * Patch-linkage attributes (declarative partial updates): `patchsrc`
      * always, `for` everywhere except on <label> and <output>. Gated on
      * SAFE_FOR_XML. Shared by the IN_PLACE pre-pass and _isValidAttribute.
      *
      * @param lcName the transformCaseFunc'd attribute name
      * @param lcTag the transformCaseFunc'd tag name of the carrying element
      * @return true if the attribute is patch linkage and must be dropped
      */
      var _isPatchLinkageAttribute = function _isPatchLinkageAttribute(lcName, lcTag) {
        if (!SAFE_FOR_XML) return false;
        if (lcName === "patchsrc") return true;
        return lcName === "for" && lcTag !== "label" && lcTag !== "output";
      };
      /**
      * IN_PLACE pre-pass: sever all patch linkage before the walk, so no patch
      * can fire mid-walk into a part of the tree the walker already passed.
      * Removes range markers (processing instructions, comments with markup)
      * and strips linkage attributes. It cannot undo a patch that already fired.
      *
      * TODO: if the shipped feature can patch through `for` on <label>/<output>,
      * drop that pair here too.
      *
      * @param root the in-place root to sweep
      */
      var _neutralizePatchLinkage = function _neutralizePatchLinkage(root) {
        if (!SAFE_FOR_XML) return;
        _walkTree(root, function (node) {
          var nodeType = _readNodeType(node);
          if (nodeType === NODE_TYPE.processingInstruction || nodeType === NODE_TYPE.comment && regExpTest(COMMENT_MARKUP_PROBE, node.data)) {
            try {
              remove(node);
            } catch (_) {}
            return false;
          }
          if (nodeType === NODE_TYPE.element) {
            var element = node;
            var lcTag = transformCaseFunc(_readNodeName(node));
            try {
              if (element.hasAttribute && element.hasAttribute("patchsrc")) element.removeAttribute("patchsrc");
              if (element.hasAttribute && element.hasAttribute("for") && _isPatchLinkageAttribute("for", lcTag)) element.removeAttribute("for");
            } catch (_) {}
          }
          return true;
        });
      };
      /**
      * _initDocument
      *
      * @param dirty - a string of dirty markup
      * @return a DOM, filled with the dirty markup
      */
      var _initDocument = function _initDocument(dirty) {
        var doc = null;
        var leadingWhitespace = null;
        if (FORCE_BODY) dirty = "<remove></remove>" + dirty;else {
          var matches = stringMatch(dirty, LEADING_WHITESPACE);
          leadingWhitespace = matches && matches[0];
        }
        if (PARSER_MEDIA_TYPE === "application/xhtml+xml" && NAMESPACE === HTML_NAMESPACE) dirty = "<html xmlns=\"http://www.w3.org/1999/xhtml\"><head></head><body>" + dirty + "</body></html>";
        var dirtyPayload = trustedTypesPolicy ? _createTrustedHTML(dirty) : dirty;
        if (NAMESPACE === HTML_NAMESPACE) try {
          doc = new DOMParser().parseFromString(dirtyPayload, PARSER_MEDIA_TYPE);
        } catch (_) {}
        if (!doc || !doc.documentElement) {
          doc = implementation.createDocument(NAMESPACE, "template", null);
          try {
            doc.documentElement.innerHTML = IS_EMPTY_INPUT ? emptyHTML : dirtyPayload;
          } catch (_) {}
        }
        var body = doc.body || doc.documentElement;
        if (dirty && leadingWhitespace) body.insertBefore(document.createTextNode(leadingWhitespace), body.childNodes[0] || null);
        if (NAMESPACE === HTML_NAMESPACE) return getElementsByTagName.call(doc, WHOLE_DOCUMENT ? "html" : "body")[0];
        return WHOLE_DOCUMENT ? doc.documentElement : body;
      };
      /**
      * Creates a NodeIterator over `root`. ownerDocument is read through the
      * cached getter: a form child named "ownerDocument" shadows the direct
      * read and would make createNodeIterator throw.
      *
      * @param root The node to start traversing on.
      * @param characterDataOnly whether to skip elements
      * @return The created NodeIterator
      */
      var _createNodeIterator = function _createNodeIterator(root) {
        var characterDataOnly = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : false;
        var doc = getOwnerDocument ? getOwnerDocument(root) : root.ownerDocument;
        return createNodeIterator.call(doc || root, root, (characterDataOnly ? 0 : NodeFilter.SHOW_ELEMENT) | NodeFilter.SHOW_COMMENT | NodeFilter.SHOW_TEXT | NodeFilter.SHOW_PROCESSING_INSTRUCTION | NodeFilter.SHOW_CDATA_SECTION, null);
      };
      /**
      * Replace template expression syntax (mustache, ERB, template
      * literal) with a space; shared by all SAFE_FOR_TEMPLATES scrub
      * sites. Order matters: mustache, then ERB, then template literal.
      *
      * @param value the string to scrub
      * @returns the scrubbed string
      */
      var _stripTemplateExpressions = function _stripTemplateExpressions(value) {
        value = stringReplace(value, MUSTACHE_EXPR$1, " ");
        value = stringReplace(value, ERB_EXPR$1, " ");
        value = stringReplace(value, TMPLIT_EXPR$1, " ");
        return value;
      };
      /**
      * Strips template expressions from the character data under `node`,
      * template contents included. Runs after the walk, since an expression can
      * also form when a removed element leaves two text nodes adjacent. Works on
      * the nodes rather than on markup, which keeps node references intact and
      * sees `<%` unescaped. Attribute values are handled in _sanitizeAttributes.
      *
      * @param node The root element whose character data should be scrubbed.
      */
      var _scrubTemplateExpressions2 = function _scrubTemplateExpressions(node) {
        var _node$querySelectorAl;
        _scrubOwnCharacterData(node);
        var templates = (_node$querySelectorAl = node.querySelectorAll) === null || _node$querySelectorAl === void 0 ? void 0 : _node$querySelectorAl.call(node, "template");
        if (templates) arrayForEach(templates, function (tmpl) {
          if (_isDocumentFragment(tmpl.content)) _scrubTemplateExpressions2(tmpl.content);
        });
      };
      var TABLE_STRUCTURE = "table,tbody,thead,tfoot,tr,colgroup";
      var TABLE_CONTENT = addToSet({}, ["caption", "colgroup", "col", "thead", "tbody", "tfoot", "tr", "td", "th", "style", "script", "template"]);
      /**
      * Moves content the HTML parser would foster-parent to where it would put
      * it: in front of the table. Only a tree the parser did not build, or one
      * changed after the parse, holds such content. Without this, a reparse
      * reorders the text and can join fragments that were not neighbours.
      *
      * @param root The root whose tables should be checked.
      */
      var _fosterTableContent = function _fosterTableContent(root) {
        var _root$querySelectorAl;
        if (PARSER_MEDIA_TYPE === "application/xhtml+xml") return;
        var structures = (_root$querySelectorAl = root.querySelectorAll) === null || _root$querySelectorAl === void 0 ? void 0 : _root$querySelectorAl.call(root, TABLE_STRUCTURE);
        if (!structures || structures.length === 0) return;
        arrayForEach(structures, function (structure) {
          arrayForEach(arraySlice(getChildNodes(structure)), function (child) {
            var nodeType = _readNodeType(child);
            if (!(nodeType === NODE_TYPE.text ? regExpTest(NON_WHITESPACE, child.data) : nodeType === NODE_TYPE.element && !TABLE_CONTENT[stringToLowerCase(_readNodeName(child))])) return;
            var table = structure;
            while (table && stringToLowerCase(_readNodeName(table)) !== "table") table = table === root ? null : getParentNode(table);
            var tableParent = table && table !== root ? getParentNode(table) : null;
            if (tableParent) try {
              tableParent.insertBefore(child, table);
            } catch (_) {}
          });
        });
      };
      /**
      * Normalizes `node` and strips template expressions from its own character
      * data. Template contents and shadow roots are not entered, their own
      * _sanitizeShadowDOM call scrubs them.
      *
      * @param node The root whose own character data should be scrubbed.
      */
      var _scrubOwnCharacterData = function _scrubOwnCharacterData(node) {
        _fosterTableContent(node);
        node.normalize();
        var walker = _createNodeIterator(node, true);
        var previousText = null;
        var currentNode = walker.nextNode();
        while (currentNode) {
          var data = currentNode.data;
          if (regExpTest(NUL, data)) {
            data = stringReplace(data, NUL, "");
            currentNode.data = data;
          }
          if (regExpTest(TMPL_MARKER, data)) {
            data = _stripTemplateExpressions(data);
            currentNode.data = data;
          }
          if (data && _readNodeType(currentNode) === NODE_TYPE.text) {
            if (previousText) {
              var tail = previousText.data;
              var boundary = tail[tail.length - 1] + data[0];
              if (regExpTest(TMPL_MARKER, boundary)) previousText.data = _stripTemplateExpressions(tail + data[0]);
            }
            previousText = currentNode;
          }
          currentNode = walker.nextNode();
        }
      };
      /**
      * Detects DOM clobbering on a form, the only element whose named children
      * shadow its own properties. Each probe compares a direct read with what
      * the property has to be.
      *
      * @param element element to check for clobbering attacks
      * @return true if clobbered, false if safe
      */
      var _isClobbered = function _isClobbered(element) {
        var realTagName = getNodeName ? getNodeName(element) : null;
        if (typeof realTagName !== "string") return false;
        if (transformCaseFunc(realTagName) !== "form") return false;
        return typeof element.nodeName !== "string" || typeof element.textContent !== "string" || typeof element.removeChild !== "function" || element.attributes !== getAttributes(element) || typeof element.removeAttribute !== "function" || typeof element.removeAttributeNode !== "function" || typeof element.getAttributeNode !== "function" || typeof element.setAttribute !== "function" || typeof element.namespaceURI !== "string" || typeof element.insertBefore !== "function" || typeof element.hasChildNodes !== "function" || element.nodeType !== getNodeType(element) || element.childNodes !== getChildNodes(element);
      };
      /**
      * Reads nodeType through the cached getter, so the result holds for nodes
      * from any realm (GHSA-4w3q-35jp-p934) and cannot be clobbered.
      *
      * @param value anything
      * @return the node type, or null if value is not a DOM node
      */
      var _nodeTypeOf = function _nodeTypeOf(value) {
        if (!getNodeType || _typeof(value) !== "object" || value === null) return null;
        try {
          var nodeType = getNodeType(value);
          return typeof nodeType === "number" ? nodeType : null;
        } catch (_) {
          return null;
        }
      };
      var _isDocumentFragment = function _isDocumentFragment(value) {
        return _nodeTypeOf(value) === NODE_TYPE.documentFragment;
      };
      var _isNode = function _isNode(value) {
        return _nodeTypeOf(value) !== null;
      };
      function _executeHooks(hooks, currentNode, data) {
        if (hooks.length === 0) return;
        arrayForEach(hooks, function (hook) {
          hook.call(DOMPurify, currentNode, data, CONFIG);
        });
      }
      /**
      * Elements in a state the HTML parser never produces: a void element with
      * children, a text-only element with an element child or, for literal-text
      * elements, with markup-like text. See VOID_ELEMENTS, LITERAL_TEXT_ELEMENTS
      * and ESCAPABLE_TEXT_ELEMENTS. Reads textContent, as an XML document
      * escapes innerHTML. Elements only: a processing instruction's nodeName is
      * its target and can collide with these names.
      *
      * @param currentNode the element to inspect
      * @param tagName the element's transformCaseFunc'd tag name
      * @return true if the element must be removed
      */
      var _isMalformedElement = function _isMalformedElement(currentNode, tagName) {
        var isVoid = Boolean(VOID_ELEMENTS[tagName]);
        var literal = Boolean(LITERAL_TEXT_ELEMENTS[tagName]);
        if (!isVoid && !literal && !ESCAPABLE_TEXT_ELEMENTS[tagName]) return false;
        if (_readNamespaceURI(currentNode) !== HTML_NAMESPACE) return false;
        if (isVoid) return currentNode.hasChildNodes();
        if (_isNode(currentNode.firstElementChild)) return true;
        return literal && typeof currentNode.textContent === "string" && regExpTest(ELEMENT_MARKUP_PROBE, currentNode.textContent);
      };
      /**
      * Structural-threat checks that condemn a node regardless of the
      * allowlists: mXSS via namespace confusion, risky CSS construction,
      * processing instructions, markup-bearing comments. Pure predicate;
      * the caller removes. Check order is load-bearing.
      *
      * @param currentNode the node to inspect
      * @param tagName the node's transformCaseFunc'd tag name
      * @param nodeType the node's type, read through the cached getter
      * @return true if the node must be removed
      */
      var _isUnsafeNode = function _isUnsafeNode(currentNode, tagName, nodeType) {
        if (SAFE_FOR_XML && nodeType === NODE_TYPE.element && currentNode.hasChildNodes() && !_isNode(currentNode.firstElementChild) && regExpTest(ELEMENT_MARKUP_PROBE, currentNode.textContent) && regExpTest(ELEMENT_MARKUP_PROBE, currentNode.innerHTML)) return true;
        if (SAFE_FOR_XML && nodeType === NODE_TYPE.element && _isMalformedElement(currentNode, tagName)) return true;
        if (nodeType === NODE_TYPE.processingInstruction) return true;
        if (SAFE_FOR_XML && nodeType === NODE_TYPE.comment && regExpTest(COMMENT_UNSAFE, currentNode.data)) return true;
        return false;
      };
      /**
      * Evaluate a CUSTOM_ELEMENT_HANDLING check (a RegExp or a predicate
      * function, per the validation in _parseConfig) against a name.
      * Additional arguments are forwarded to predicate functions - the
      * attributeNameCheck predicate receives the tag name as its second
      * argument. A null/absent check never matches.
      *
      * @param check the configured tagNameCheck / attributeNameCheck value
      * @param name the name to test
      * @param args extra arguments forwarded to a predicate function
      * @return true if the check matches the name
      */
      var _matchesNameCheck = function _matchesNameCheck(check, name) {
        if (check instanceof RegExp) return regExpTest(check, name);
        if (check instanceof Function) {
          for (var _len = arguments.length, args = new Array(_len > 2 ? _len - 2 : 0), _key = 2; _key < _len; _key++) args[_key - 2] = arguments[_key];
          return Boolean(check.apply(void 0, [name].concat(args)));
        }
        return false;
      };
      /**
      * Handles a node whose tag is forbidden or not allowlisted: hoists its
      * content per KEEP_CONTENT and removes it. The one exception is a custom
      * element allowed via CUSTOM_ELEMENT_HANDLING, which is kept.
      *
      * @param currentNode the disallowed node
      * @param tagName the node's transformCaseFunc'd tag name
      * @return true if the node was removed, false if kept
      */
      var _sanitizeDisallowedNode = function _sanitizeDisallowedNode(currentNode, tagName, root) {
        if (!FORBID_TAGS[tagName] && _isBasicCustomElement(tagName) && _matchesNameCheck(CUSTOM_ELEMENT_HANDLING.tagNameCheck, tagName)) return false;
        if (KEEP_CONTENT && !FORBID_CONTENTS[tagName] && !FORBID_CONTENTS[stringToLowerCase(tagName)]) {
          var parentNode = getParentNode(currentNode);
          var childNodes = getChildNodes(currentNode);
          if (childNodes && parentNode) {
            var childCount = childNodes.length;
            for (var i = childCount - 1; i >= 0; --i) {
              var hoisted = currentNode === root ? cloneNode(childNodes[i], true) : childNodes[i];
              parentNode.insertBefore(hoisted, getNextSibling(currentNode));
            }
          }
        }
        _forceRemove(currentNode);
        return true;
      };
      /**
      * Forks an allowlist off its shared binding (the instance default or the
      * setConfig() capture) before a hook sees it, so a hook's widening stays
      * within the call. A set that is already call-local is returned as is.
      *
      * @param hookList the uponSanitize* hook array for this event
      * @param set the current ALLOWED_TAGS / ALLOWED_ATTR binding
      * @param defaultSet the per-instance DEFAULT_ALLOWED_* constant
      * @param setConfigSet the captured setConfig() binding, or null
      * @return a call-local clone if a hook is present and set is still shared,
      *   else set unchanged
      */
      var _forkSharedAllowlist = function _forkSharedAllowlist(hookList, set, defaultSet, setConfigSet) {
        if (hookList.length === 0) return set;
        return set === defaultSet || set === setConfigSet ? cloneSet(set) : set;
      };
      /**
      * A hook may have detached the node it was called for. If so, treat it as
      * removed and stop processing it; the walk root is exempt. On the IN_PLACE
      * path the detached subtree is neutralized right away.
      *
      * @param currentNode the node a hook may have detached
      * @param root the current walk root
      * @return true if the node was detached
      */
      var _handleHookDetachedNode = function _handleHookDetachedNode(currentNode, root) {
        if (currentNode === root || getParentNode(currentNode) !== null) return false;
        if (IN_PLACE) _neutralizeSubtree(currentNode);
        _unmarkVisited(currentNode);
        return true;
      };
      /**
      * _sanitizeElements
      *
      * @protect nodeName
      * @protect textContent
      * @protect removeChild
      * @param currentNode to check for permission to exist
      * @return true if node was killed, false if left alive
      */
      var _sanitizeElements = function _sanitizeElements(currentNode, root) {
        _markVisited(currentNode);
        _executeHooks(hooks.beforeSanitizeElements, currentNode, null);
        if (_handleHookDetachedNode(currentNode, root)) return true;
        if (_isClobbered(currentNode)) {
          _forceRemove(currentNode);
          return true;
        }
        var tagName = transformCaseFunc(_readNodeName(currentNode));
        var nodeType = _readNodeType(currentNode);
        ALLOWED_TAGS = _forkSharedAllowlist(hooks.uponSanitizeElement, ALLOWED_TAGS, DEFAULT_ALLOWED_TAGS, SET_CONFIG_ALLOWED_TAGS);
        _executeHooks(hooks.uponSanitizeElement, currentNode, {
          tagName: tagName,
          allowedTags: ALLOWED_TAGS
        });
        if (_handleHookDetachedNode(currentNode, root)) return true;
        if (_isUnsafeNode(currentNode, tagName, nodeType)) {
          _forceRemove(currentNode);
          return true;
        }
        if ((FORBID_TAGS[tagName] || !(EXTRA_ELEMENT_HANDLING.tagCheck instanceof Function && EXTRA_ELEMENT_HANDLING.tagCheck(tagName)) && !ALLOWED_TAGS[tagName]) && _sanitizeDisallowedNode(currentNode, tagName, root)) return true;
        if (nodeType === NODE_TYPE.element && !_checkValidNamespace(currentNode)) {
          _forceRemove(currentNode);
          return true;
        }
        if ((tagName === "noscript" || tagName === "noembed" || tagName === "noframes") && regExpTest(FALLBACK_TAG_CLOSE, currentNode.innerHTML)) {
          _forceRemove(currentNode);
          return true;
        }
        if (SAFE_FOR_TEMPLATES && nodeType === NODE_TYPE.text) {
          var _text = currentNode.textContent;
          var content = _stripTemplateExpressions(_text);
          if (_text !== content) {
            arrayPush(DOMPurify.removed, {
              element: currentNode.cloneNode()
            });
            currentNode.textContent = content;
          }
        }
        _executeHooks(hooks.afterSanitizeElements, currentNode, null);
        return _handleHookDetachedNode(currentNode, root);
      };
      /**
      * _isValidAttribute
      *
      * @param lcTag Lowercase tag name of containing element.
      * @param lcName Lowercase attribute name.
      * @param value Attribute value.
      * @return Returns true if `value` is valid, otherwise false.
      */
      var _isValidAttribute = function _isValidAttribute(lcTag, lcName, value) {
        if (FORBID_ATTR[lcName]) return false;
        if (_isPatchLinkageAttribute(lcName, lcTag)) return false;
        if (SANITIZE_DOM && (lcName === "id" || lcName === "name") && (value in document || value in formElement)) return false;
        var nameIsPermitted = ALLOWED_ATTR[lcName] || EXTRA_ELEMENT_HANDLING.attributeCheck instanceof Function && EXTRA_ELEMENT_HANDLING.attributeCheck(lcName, lcTag);
        if (ALLOW_DATA_ATTR && regExpTest(DATA_ATTR$1, lcName)) return true;
        if (ALLOW_ARIA_ATTR && regExpTest(ARIA_ATTR$1, lcName)) return true;
        if (!nameIsPermitted) return _isBasicCustomElement(lcTag) && _matchesNameCheck(CUSTOM_ELEMENT_HANDLING.tagNameCheck, lcTag) && _matchesNameCheck(CUSTOM_ELEMENT_HANDLING.attributeNameCheck, lcName, lcTag) || lcName === "is" && CUSTOM_ELEMENT_HANDLING.allowCustomizedBuiltInElements && _matchesNameCheck(CUSTOM_ELEMENT_HANDLING.tagNameCheck, value);
        if (URI_SAFE_ATTRIBUTES[lcName]) return true;
        var compactValue = stringReplace(value, ATTR_WHITESPACE$1, "");
        if (regExpTest(IS_ALLOWED_URI$1, compactValue)) return true;
        if ((lcName === "src" || lcName === "xlink:href" || lcName === "href") && lcTag !== "script" && stringIndexOf(value, "data:") === 0 && DATA_URI_TAGS[lcTag]) return true;
        if (ALLOW_UNKNOWN_PROTOCOLS && !regExpTest(IS_SCRIPT_OR_DATA$1, compactValue)) return true;
        return !value;
      };
      var RESERVED_CUSTOM_ELEMENT_NAMES = addToSet({}, ["annotation-xml", "color-profile", "font-face", "font-face-format", "font-face-name", "font-face-src", "font-face-uri", "missing-glyph"]);
      /**
      * _isBasicCustomElement
      * checks if at least one dash is included in tagName, and it's not the first char
      * for more sophisticated checking see https://github.com/sindresorhus/validate-element-name
      *
      * @param tagName name of the tag of the node to sanitize
      * @returns Returns true if the tag name meets the basic criteria for a custom element, otherwise false.
      */
      var _isBasicCustomElement = function _isBasicCustomElement(tagName) {
        return !RESERVED_CUSTOM_ELEMENT_NAMES[stringToLowerCase(tagName)] && regExpTest(CUSTOM_ELEMENT$1, tagName);
      };
      /**
      * Wrap an attribute value in the matching Trusted Types object when
      * the active policy requires it. Namespaced attributes pass through
      * unchanged (no TT support yet, see
      * https://bugs.chromium.org/p/chromium/issues/detail?id=1305293).
      *
      * @param lcTag lowercase tag name of the containing element
      * @param lcName lowercase attribute name
      * @param namespaceURI the attribute's namespace, if any
      * @param value the attribute value to wrap
      * @return the value, wrapped when Trusted Types demand it
      */
      var _applyTrustedTypesToAttribute = function _applyTrustedTypesToAttribute(lcTag, lcName, namespaceURI, value) {
        if (trustedTypesPolicy && _typeof(trustedTypes) === "object" && typeof trustedTypes.getAttributeType === "function" && !namespaceURI) switch (trustedTypes.getAttributeType(lcTag, lcName)) {
          case "TrustedHTML":
            return _createTrustedHTML(value);
          case "TrustedScriptURL":
            return _createTrustedScriptURL(value);
        }
        return value;
      };
      /**
      * Writes a changed attribute value back. If the new value clobbers, the
      * element is removed; if the write fails, the attribute is.
      *
      * @param currentNode the element carrying the attribute
      * @param name the attribute name as present on the element
      * @param namespaceURI the attribute's namespace, if any
      * @param value the new attribute value
      * @return true if the value was written without introducing clobbering
      */
      var _setAttributeValue = function _setAttributeValue(currentNode, name, namespaceURI, value) {
        try {
          if (namespaceURI) currentNode.setAttributeNS(namespaceURI, name, value);else currentNode.setAttribute(name, value);
          if (_isClobbered(currentNode)) {
            _forceRemove(currentNode);
            return false;
          }
          return true;
        } catch (_) {
          _removeAttribute(name, currentNode);
          return false;
        }
      };
      /**
      * Value checks that apply before a hook can force-keep an attribute. Also
      * used by isValidAttribute(), so it never approves a value that sanitize()
      * would strip.
      *
      * @param name the attribute name as found on the node (case preserved)
      * @param value the attribute value
      * @returns true if the attribute must be removed because of its value
      */
      var _isUnsafeAttributeValue = function _isUnsafeAttributeValue(name, value) {
        if (SAFE_FOR_XML && regExpTest(ATTR_VALUE_BREAKOUT, value)) return true;
        return stringToLowerCase(name) === "attributename" && stringIndexOf(value, "href") !== -1;
      };
      /**
      * _sanitizeAttributes
      *
      * @protect attributes
      * @protect nodeName
      * @protect removeAttribute
      * @protect setAttribute
      *
      * @param currentNode to sanitize
      * @param root the current walk root
      */
      var _sanitizeAttributes = function _sanitizeAttributes(currentNode, root) {
        _executeHooks(hooks.beforeSanitizeAttributes, currentNode, null);
        if (_handleHookDetachedNode(currentNode, root)) return;
        var attributes = _readAttributes(currentNode);
        if (!attributes || _isClobbered(currentNode)) return;
        ALLOWED_ATTR = _forkSharedAllowlist(hooks.uponSanitizeAttribute, ALLOWED_ATTR, DEFAULT_ALLOWED_ATTR, SET_CONFIG_ALLOWED_ATTR);
        var hookEvent = {
          attrName: "",
          attrValue: "",
          keepAttr: true,
          allowedAttributes: ALLOWED_ATTR,
          forceKeepAttr: void 0
        };
        var l = attributes.length;
        var lcTag = transformCaseFunc(_readNodeName(currentNode));
        while (l--) {
          var attr = attributes[l];
          if (!attr) continue;
          var name = attr.name,
            namespaceURI = attr.namespaceURI,
            attrValue = attr.value;
          var lcName = transformCaseFunc(name);
          var initValue = attrValue;
          var value = name === "value" ? initValue : stringTrim(initValue);
          var recreatedNamedProp = false;
          hookEvent.attrName = lcName;
          hookEvent.attrValue = value;
          hookEvent.keepAttr = true;
          hookEvent.forceKeepAttr = void 0;
          _executeHooks(hooks.uponSanitizeAttribute, currentNode, hookEvent);
          value = hookEvent.attrValue;
          if (SANITIZE_NAMED_PROPS && (lcName === "id" || lcName === "name") && stringIndexOf(value, SANITIZE_NAMED_PROPS_PREFIX) !== 0) {
            _removeAttribute(name, currentNode, attr);
            value = SANITIZE_NAMED_PROPS_PREFIX + value;
            recreatedNamedProp = true;
          }
          if (_isUnsafeAttributeValue(name, value)) {
            _removeAttribute(name, currentNode, attr);
            continue;
          }
          if (hookEvent.forceKeepAttr) continue;
          if (!hookEvent.keepAttr) {
            _removeAttribute(name, currentNode, attr);
            continue;
          }
          if (!ALLOW_SELF_CLOSE_IN_ATTR && regExpTest(SELF_CLOSING_TAG, value)) {
            _removeAttribute(name, currentNode, attr);
            continue;
          }
          if (SAFE_FOR_TEMPLATES) value = _stripTemplateExpressions(value);
          if (!_isValidAttribute(lcTag, lcName, value)) {
            _removeAttribute(name, currentNode, attr);
            continue;
          }
          value = _applyTrustedTypesToAttribute(lcTag, lcName, namespaceURI, value);
          if (value !== initValue) {
            if (_setAttributeValue(currentNode, name, namespaceURI, value) && recreatedNamedProp) arrayPop(DOMPurify.removed);
          }
        }
        _executeHooks(hooks.afterSanitizeAttributes, currentNode, null);
        _handleHookDetachedNode(currentNode, root);
      };
      /**
      * Sanitizes one node: the node itself, its attributes and, for a
      * template, its content.
      *
      * @param node the node to sanitize
      * @param root the current walk root
      */
      var _sanitizeNode = function _sanitizeNode(node, root) {
        _sanitizeElements(node, root);
        _sanitizeAttributes(node, root);
        if (_isDocumentFragment(node.content)) _sanitizeShadowDOM2(node.content);
      };
      /**
      * _sanitizeShadowDOM
      *
      * @param fragment to iterate over recursively
      */
      var _sanitizeShadowDOM2 = function _sanitizeShadowDOM(fragment) {
        var shadowNode = null;
        var shadowIterator = _createNodeIterator(fragment);
        _executeHooks(hooks.beforeSanitizeShadowDOM, fragment, null);
        while (shadowNode = shadowIterator.nextNode()) {
          _executeHooks(hooks.uponSanitizeShadowNode, shadowNode, null);
          _sanitizeNode(shadowNode, fragment);
          if (_readNodeType(shadowNode) === NODE_TYPE.element) {
            var innerSr = getShadowRoot(shadowNode);
            if (_isDocumentFragment(innerSr)) {
              _sanitizeAttachedShadowRoots(innerSr);
              _sanitizeShadowDOM2(innerSr);
            }
          }
        }
        if (SAFE_FOR_TEMPLATES) _scrubOwnCharacterData(fragment);
        _executeHooks(hooks.afterSanitizeShadowDOM, fragment, null);
      };
      /**
      * Sanitizes every attached shadow root under `root`, since the node
      * iterator does not enter shadow trees. Needed for IN_PLACE input and for
      * DOM input whose clonable shadow roots were copied by importNode().
      *
      * @param root the subtree root to walk for attached shadow roots
      */
      var _sanitizeAttachedShadowRoots = function _sanitizeAttachedShadowRoots(root) {
        var stack = [{
          node: root,
          shadow: null
        }];
        while (stack.length > 0) {
          var item = stack.pop();
          if (item.shadow) {
            _sanitizeShadowDOM2(item.shadow);
            continue;
          }
          var node = item.node;
          var isElement = _readNodeType(node) === NODE_TYPE.element;
          var childNodes = getChildNodes(node);
          if (childNodes) for (var i = childNodes.length - 1; i >= 0; --i) stack.push({
            node: childNodes[i],
            shadow: null
          });
          if (isElement) {
            var rootName = getNodeName ? getNodeName(node) : null;
            if (typeof rootName === "string" && transformCaseFunc(rootName) === "template") {
              var content = node.content;
              if (_isDocumentFragment(content)) stack.push({
                node: content,
                shadow: null
              });
            }
          }
          if (isElement) {
            var sr = getShadowRoot(node);
            if (_isDocumentFragment(sr)) stack.push({
              node: null,
              shadow: sr
            }, {
              node: sr,
              shadow: null
            });
          }
        }
      };
      var _sanitize = function _sanitize(dirty) {
        var cfg = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
        var body = null;
        var importedNode = null;
        var currentNode = null;
        var returnNode = null;
        IS_EMPTY_INPUT = !dirty;
        if (IS_EMPTY_INPUT) dirty = "<!-->";
        if (typeof dirty !== "string" && !_isNode(dirty)) {
          dirty = stringifyValue(dirty);
          if (typeof dirty !== "string") throw typeErrorCreate("dirty is not a string, aborting");
        }
        if (!DOMPurify.isSupported) return dirty;
        if (SET_CONFIG) {
          ALLOWED_TAGS = SET_CONFIG_ALLOWED_TAGS;
          ALLOWED_ATTR = SET_CONFIG_ALLOWED_ATTR;
        } else _parseConfig(cfg);
        ACTIVE_CONFIG = CONFIG;
        DOMPurify.removed = [];
        var inPlace = IN_PLACE && typeof dirty !== "string" && _isNode(dirty);
        var inPlaceNodes = [];
        var outerVisited = IN_PLACE_VISITED;
        var outerReturns = IN_PLACE_RETURNS;
        if (inPlace) {
          _neutralizePatchLinkage(dirty);
          inPlaceNodes = _collectLiveNodes(dirty);
          var nn = _readNodeName(dirty);
          if (typeof nn === "string") {
            var tagName = transformCaseFunc(nn);
            if (!ALLOWED_TAGS[tagName] || FORBID_TAGS[tagName]) {
              _failClosed(dirty, inPlaceNodes);
              throw typeErrorCreate("root node is forbidden and cannot be sanitized in-place");
            }
          }
          if (_isClobbered(dirty)) {
            _failClosed(dirty, inPlaceNodes);
            throw typeErrorCreate("root node is clobbered and cannot be sanitized in-place");
          }
          IN_PLACE_VISITED = setCreate();
          IN_PLACE_RETURNS = mapCreate();
        } else if (_isNode(dirty)) {
          body = _initDocument("<!---->");
          importedNode = body.ownerDocument.importNode(dirty, true);
          if (importedNode.nodeType === NODE_TYPE.element && importedNode.nodeName === "BODY") body = importedNode;else if (importedNode.nodeName === "HTML") body = importedNode;else body.appendChild(importedNode);
          _sanitizeAttachedShadowRoots(body);
        } else {
          if (!RETURN_DOM && !SAFE_FOR_TEMPLATES && !WHOLE_DOCUMENT && dirty.indexOf("<") === -1) return _signOutput(dirty);
          body = _initDocument(dirty);
          if (!body) return RETURN_DOM ? null : RETURN_TRUSTED_TYPE ? emptyHTML : "";
        }
        if (body && FORCE_BODY) _forceRemove(body.firstChild);
        var walkRoot = inPlace ? dirty : body;
        try {
          if (inPlace) _sanitizeAttachedShadowRoots(dirty);
          var nodeIterator = _createNodeIterator(walkRoot);
          while (currentNode = nodeIterator.nextNode()) _sanitizeNode(currentNode, walkRoot);
          if (inPlace) _sanitizeUnvisitedNodes(dirty, inPlaceNodes);
        } catch (error) {
          if (inPlace) _failClosed(dirty, inPlaceNodes);
          throw error;
        } finally {
          IN_PLACE_VISITED = outerVisited;
          IN_PLACE_RETURNS = outerReturns;
        }
        if (inPlace) {
          if (_neutralizeDiscarded(dirty, inPlaceNodes)) throw typeErrorCreate("a node selected for removal could not be safely returned; refusing to sanitize in place");
          if (SAFE_FOR_TEMPLATES) _scrubTemplateExpressions2(dirty);
          return dirty;
        }
        if (RETURN_DOM) {
          if (SAFE_FOR_TEMPLATES) _scrubTemplateExpressions2(body);
          if (RETURN_DOM_FRAGMENT) {
            returnNode = createDocumentFragment.call(body.ownerDocument);
            while (body.firstChild) returnNode.appendChild(body.firstChild);
          } else returnNode = body;
          if (ALLOWED_ATTR.shadowroot || ALLOWED_ATTR.shadowrootmode) returnNode = importNode.call(originalDocument, returnNode, true);
          return returnNode;
        }
        if (SAFE_FOR_TEMPLATES) _scrubOwnCharacterData(body);
        var serializedHTML = WHOLE_DOCUMENT ? body.outerHTML : body.innerHTML;
        if (WHOLE_DOCUMENT && ALLOWED_TAGS["!doctype"] && body.ownerDocument && body.ownerDocument.doctype && body.ownerDocument.doctype.name && regExpTest(DOCTYPE_NAME, body.ownerDocument.doctype.name)) serializedHTML = "<!DOCTYPE " + body.ownerDocument.doctype.name + ">\n" + serializedHTML;
        return _signOutput(serializedHTML);
      };
      DOMPurify.sanitize = function (dirty) {
        var cfg = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
        var outerConfig = ACTIVE_CONFIG;
        var outerTags = ALLOWED_TAGS;
        var outerAttr = ALLOWED_ATTR;
        var outerRemoved = DOMPurify.removed;
        ACTIVE_CONFIG = null;
        try {
          return _sanitize(dirty, cfg);
        } finally {
          ACTIVE_CONFIG = outerConfig;
          if (outerConfig) {
            if (!SET_CONFIG) _parseConfig(outerConfig);
            ALLOWED_TAGS = outerTags;
            ALLOWED_ATTR = outerAttr;
            DOMPurify.removed = outerRemoved;
          }
        }
      };
      DOMPurify.setConfig = function () {
        var cfg = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
        _parseConfig(cfg);
        SET_CONFIG = true;
        SET_CONFIG_ALLOWED_TAGS = ALLOWED_TAGS;
        SET_CONFIG_ALLOWED_ATTR = ALLOWED_ATTR;
      };
      DOMPurify.clearConfig = function () {
        CONFIG = null;
        SET_CONFIG = false;
        SET_CONFIG_ALLOWED_TAGS = null;
        SET_CONFIG_ALLOWED_ATTR = null;
        trustedTypesPolicy = defaultTrustedTypesPolicy;
        emptyHTML = "";
      };
      DOMPurify.isValidAttribute = function (tag, attr, value) {
        if (!CONFIG) _parseConfig({});
        var lcTag = transformCaseFunc(tag);
        var lcName = transformCaseFunc(attr);
        if (typeof value === "string" && (_isUnsafeAttributeValue(attr, value) || !ALLOW_SELF_CLOSE_IN_ATTR && regExpTest(SELF_CLOSING_TAG, value))) return false;
        return _isValidAttribute(lcTag, lcName, value);
      };
      DOMPurify.addHook = function (entryPoint, hookFunction) {
        if (typeof hookFunction !== "function") return;
        if (!objectHasOwnProperty(hooks, entryPoint)) return;
        arrayPush(hooks[entryPoint], hookFunction);
      };
      DOMPurify.removeHook = function (entryPoint, hookFunction) {
        if (!objectHasOwnProperty(hooks, entryPoint)) return;
        if (hookFunction !== void 0) {
          var index = arrayLastIndexOf(hooks[entryPoint], hookFunction);
          return index === -1 ? void 0 : arraySplice(hooks[entryPoint], index, 1)[0];
        }
        return arrayPop(hooks[entryPoint]);
      };
      DOMPurify.removeHooks = function (entryPoint) {
        if (!objectHasOwnProperty(hooks, entryPoint)) return;
        hooks[entryPoint] = [];
      };
      DOMPurify.removeAllHooks = function () {
        hooks = _createHooksMap();
      };
      return DOMPurify;
    }
    return {
      setters: [],
      execute: function execute() {
        AsyncGenerator.prototype["function" == typeof Symbol && Symbol.asyncIterator || "@@asyncIterator"] = function () {
          return this;
        }, AsyncGenerator.prototype.next = function (e) {
          return this._invoke("next", e);
        }, AsyncGenerator.prototype.throw = function (e) {
          return this._invoke("throw", e);
        }, AsyncGenerator.prototype.return = function (e) {
          return this._invoke("return", e);
        };
        entries = Object.entries;
        objectKeys = Object.keys;
        setPrototypeOf = Object.setPrototypeOf;
        isFrozen = Object.isFrozen;
        getPrototypeOf = Object.getPrototypeOf;
        getOwnPropertyDescriptor = Object.getOwnPropertyDescriptor;
        freeze = Object.freeze;
        seal = Object.seal;
        create = Object.create;
        _ref = typeof Reflect !== "undefined" && Reflect;
        apply = _ref.apply;
        construct = _ref.construct;
        if (!freeze) freeze = function freeze(x) {
          return x;
        };
        if (!seal) seal = function seal(x) {
          return x;
        };
        if (!apply) apply = function apply(func, thisArg) {
          for (var _len = arguments.length, args = new Array(_len > 2 ? _len - 2 : 0), _key = 2; _key < _len; _key++) args[_key - 2] = arguments[_key];
          return func.apply(thisArg, args);
        };
        if (!construct) construct = function construct(Func) {
          for (var _len2 = arguments.length, args = new Array(_len2 > 1 ? _len2 - 1 : 0), _key2 = 1; _key2 < _len2; _key2++) args[_key2 - 1] = arguments[_key2];
          return _construct(Func, args);
        };
        arrayForEach = unapply(Array.prototype.forEach);
        arrayLastIndexOf = unapply(Array.prototype.lastIndexOf);
        arrayPop = unapply(Array.prototype.pop);
        arrayPush = unapply(Array.prototype.push);
        arraySlice = unapply(Array.prototype.slice);
        arraySplice = unapply(Array.prototype.splice);
        arrayIsArray = Array.isArray;
        setCreate = unconstruct(Set);
        setAdd = unapply(Set.prototype.add);
        setHas = unapply(Set.prototype.has);
        setDelete = unapply(Set.prototype.delete);
        mapCreate = unconstruct(Map);
        mapGet = unapply(Map.prototype.get);
        mapSet = unapply(Map.prototype.set);
        stringToLowerCase = unapply(String.prototype.toLowerCase);
        stringToString = unapply(String.prototype.toString);
        stringMatch = unapply(String.prototype.match);
        stringReplace = unapply(String.prototype.replace);
        stringIndexOf = unapply(String.prototype.indexOf);
        stringTrim = unapply(String.prototype.trim);
        numberToString = unapply(Number.prototype.toString);
        booleanToString = unapply(Boolean.prototype.toString);
        bigintToString = typeof BigInt === "undefined" ? null : unapply(BigInt.prototype.toString);
        symbolToString = typeof Symbol === "undefined" ? null : unapply(Symbol.prototype.toString);
        objectHasOwnProperty = unapply(Object.prototype.hasOwnProperty);
        objectToString = unapply(Object.prototype.toString);
        regExpTestRaw = RegExp.prototype.test;
        regExpTest = function regExpTest(regExp, value) {
          if (regExp instanceof RegExp) regExp.lastIndex = 0;
          return apply(regExpTestRaw, regExp, [value]);
        };
        typeErrorCreate = unconstruct(TypeError);
        html$1 = freeze(["a", "abbr", "acronym", "address", "area", "article", "aside", "audio", "b", "bdi", "bdo", "big", "blink", "blockquote", "body", "br", "button", "canvas", "caption", "center", "cite", "code", "col", "colgroup", "content", "data", "datalist", "dd", "decorator", "del", "details", "dfn", "dialog", "dir", "div", "dl", "dt", "element", "em", "fieldset", "figcaption", "figure", "font", "footer", "form", "h1", "h2", "h3", "h4", "h5", "h6", "head", "header", "hgroup", "hr", "html", "i", "img", "input", "ins", "kbd", "label", "legend", "li", "main", "map", "mark", "marquee", "menu", "menuitem", "meter", "nav", "nobr", "ol", "optgroup", "option", "output", "p", "picture", "pre", "progress", "q", "rp", "rt", "ruby", "s", "samp", "search", "section", "select", "shadow", "slot", "small", "source", "spacer", "span", "strike", "strong", "style", "sub", "summary", "sup", "table", "tbody", "td", "template", "textarea", "tfoot", "th", "thead", "time", "tr", "track", "tt", "u", "ul", "var", "video", "wbr"]);
        svg$1 = freeze(["svg", "a", "altglyph", "altglyphdef", "altglyphitem", "animatecolor", "animatemotion", "animatetransform", "circle", "clippath", "defs", "desc", "ellipse", "filter", "font", "g", "glyph", "glyphref", "hkern", "image", "line", "lineargradient", "marker", "mask", "metadata", "mpath", "path", "pattern", "polygon", "polyline", "radialgradient", "rect", "stop", "style", "switch", "symbol", "text", "textpath", "title", "tref", "tspan", "view", "vkern"]);
        svgFilters = freeze(["feBlend", "feColorMatrix", "feComponentTransfer", "feComposite", "feConvolveMatrix", "feDiffuseLighting", "feDisplacementMap", "feDistantLight", "feDropShadow", "feFlood", "feFuncA", "feFuncB", "feFuncG", "feFuncR", "feGaussianBlur", "feImage", "feMerge", "feMergeNode", "feMorphology", "feOffset", "fePointLight", "feSpecularLighting", "feSpotLight", "feTile", "feTurbulence"]);
        svgDisallowed = freeze(["animate", "color-profile", "cursor", "discard", "font-face", "font-face-format", "font-face-name", "font-face-src", "font-face-uri", "foreignobject", "hatch", "hatchpath", "mesh", "meshgradient", "meshpatch", "meshrow", "missing-glyph", "script", "set", "solidcolor", "unknown", "use"]);
        mathMl$1 = freeze(["math", "menclose", "merror", "mfenced", "mfrac", "mglyph", "mi", "mlabeledtr", "mmultiscripts", "mn", "mo", "mover", "mpadded", "mphantom", "mroot", "mrow", "ms", "mspace", "msqrt", "mstyle", "msub", "msup", "msubsup", "mtable", "mtd", "mtext", "mtr", "munder", "munderover", "mprescripts"]);
        mathMlDisallowed = freeze(["maction", "maligngroup", "malignmark", "mlongdiv", "mscarries", "mscarry", "msgroup", "mstack", "msline", "msrow", "semantics", "annotation", "annotation-xml", "mprescripts", "none"]);
        text = freeze(["#text"]);
        html = freeze(["accept", "action", "align", "alt", "autocapitalize", "autocomplete", "autopictureinpicture", "autoplay", "background", "bgcolor", "border", "capture", "cellpadding", "cellspacing", "checked", "cite", "class", "clear", "color", "cols", "colspan", "command", "commandfor", "controls", "controlslist", "coords", "crossorigin", "datetime", "decoding", "default", "dir", "disabled", "disablepictureinpicture", "disableremoteplayback", "download", "draggable", "enctype", "enterkeyhint", "exportparts", "face", "for", "headers", "height", "hidden", "high", "href", "hreflang", "id", "inert", "inputmode", "integrity", "ismap", "kind", "label", "lang", "list", "loading", "loop", "low", "max", "maxlength", "media", "method", "min", "minlength", "multiple", "muted", "name", "nonce", "noshade", "novalidate", "nowrap", "open", "optimum", "part", "pattern", "placeholder", "playsinline", "popover", "popovertarget", "popovertargetaction", "poster", "preload", "pubdate", "radiogroup", "readonly", "rel", "required", "rev", "reversed", "role", "rows", "rowspan", "spellcheck", "scope", "selected", "shape", "size", "sizes", "slot", "span", "srclang", "start", "src", "srcset", "step", "style", "summary", "tabindex", "title", "translate", "type", "usemap", "valign", "value", "width", "wrap", "xmlns"]);
        svg = freeze(["accent-height", "accumulate", "additive", "alignment-baseline", "amplitude", "ascent", "attributename", "attributetype", "azimuth", "basefrequency", "baseline-shift", "begin", "bias", "by", "class", "clip", "clippathunits", "clip-path", "clip-rule", "color", "color-interpolation", "color-interpolation-filters", "color-profile", "color-rendering", "cx", "cy", "d", "dx", "dy", "diffuseconstant", "direction", "display", "divisor", "dominant-baseline", "dur", "edgemode", "elevation", "end", "exponent", "fill", "fill-opacity", "fill-rule", "filter", "filterunits", "flood-color", "flood-opacity", "font-family", "font-size", "font-size-adjust", "font-stretch", "font-style", "font-variant", "font-weight", "fx", "fy", "g1", "g2", "glyph-name", "glyphref", "gradientunits", "gradienttransform", "height", "href", "id", "image-rendering", "in", "in2", "intercept", "k", "k1", "k2", "k3", "k4", "kerning", "keypoints", "keysplines", "keytimes", "lang", "lengthadjust", "letter-spacing", "kernelmatrix", "kernelunitlength", "lighting-color", "local", "marker-end", "marker-mid", "marker-start", "markerheight", "markerunits", "markerwidth", "maskcontentunits", "maskunits", "max", "mask", "mask-type", "media", "method", "mode", "min", "name", "numoctaves", "offset", "operator", "opacity", "order", "orient", "orientation", "origin", "overflow", "paint-order", "path", "pathlength", "patterncontentunits", "patterntransform", "patternunits", "pointer-events", "points", "preservealpha", "preserveaspectratio", "primitiveunits", "r", "rx", "ry", "radius", "refx", "refy", "repeatcount", "repeatdur", "restart", "result", "rotate", "scale", "seed", "shape-rendering", "slope", "specularconstant", "specularexponent", "spreadmethod", "startoffset", "stddeviation", "stitchtiles", "stop-color", "stop-opacity", "stroke-dasharray", "stroke-dashoffset", "stroke-linecap", "stroke-linejoin", "stroke-miterlimit", "stroke-opacity", "stroke", "stroke-width", "style", "surfacescale", "systemlanguage", "tabindex", "tablevalues", "targetx", "targety", "transform", "transform-origin", "text-anchor", "text-decoration", "text-orientation", "text-rendering", "textlength", "type", "u1", "u2", "unicode", "values", "vector-effect", "viewbox", "visibility", "version", "vert-adv-y", "vert-origin-x", "vert-origin-y", "width", "word-spacing", "wrap", "writing-mode", "xchannelselector", "ychannelselector", "x", "x1", "x2", "xmlns", "y", "y1", "y2", "z", "zoomandpan"]);
        mathMl = freeze(["accent", "accentunder", "align", "bevelled", "close", "columnalign", "columnlines", "columnspacing", "columnspan", "denomalign", "depth", "dir", "display", "displaystyle", "encoding", "fence", "frame", "height", "href", "id", "largeop", "length", "linethickness", "lquote", "lspace", "mathbackground", "mathcolor", "mathsize", "mathvariant", "maxsize", "minsize", "movablelimits", "notation", "numalign", "open", "rowalign", "rowlines", "rowspacing", "rowspan", "rspace", "rquote", "scriptlevel", "scriptminsize", "scriptsizemultiplier", "selection", "separator", "separators", "stretchy", "subscriptshift", "supscriptshift", "symmetric", "voffset", "width", "xmlns"]);
        xml = freeze(["xlink:href", "xml:id", "xlink:title", "xml:space", "xmlns:xlink"]);
        MUSTACHE_EXPR = seal(/{{[\w\W]*|^[\w\W]*}}/g);
        ERB_EXPR = seal(/<%[\w\W]*|^[\w\W]*%>/g);
        TMPLIT_EXPR = seal(/\${[\w\W]*/g);
        TMPL_MARKER = seal(/{{|}}|\${|<%|%>/);
        NON_WHITESPACE = seal(/[^\t\n\f\r ]/);
        NUL = seal(/\u0000/g);
        DATA_ATTR = seal(/^data-[\-\w.\u00B7-\uFFFF]+$/);
        ARIA_ATTR = seal(/^aria-[\-\w]+$/);
        IS_ALLOWED_URI = seal(/^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp|matrix):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i);
        IS_SCRIPT_OR_DATA = seal(/^(?:\w+script|data):/i);
        ATTR_WHITESPACE = seal(/[\u0000-\u0020\u00A0\u1680\u180E\u2000-\u2029\u205F\u3000]/g);
        DOCTYPE_NAME = seal(/^html$/i);
        CUSTOM_ELEMENT = seal(/^[a-z][.\w]*(-[.\w]+)+$/i);
        ELEMENT_MARKUP_PROBE = seal(/<[/\w!]/g);
        COMMENT_MARKUP_PROBE = seal(/<[/\w]/g);
        COMMENT_UNSAFE = seal(/<[/\w]|^-?>|--!?>|<!-$/g);
        FALLBACK_TAG_CLOSE = seal(/<\/no(script|embed|frames)/i);
        SELF_CLOSING_TAG = seal(/\/>/i);
        ATTR_VALUE_BREAKOUT = seal(/((--!?|])>)|<\/(style|script|title|xmp|textarea|noscript|iframe|noembed|noframes)/i);
        LEADING_WHITESPACE = seal(/^[\r\n\t ]+/);
        NODE_TYPE = {
          element: 1,
          text: 3,
          processingInstruction: 7,
          comment: 8,
          document: 9,
          documentFragment: 11
        };
        LITERAL_TEXT_ELEMENTS = freeze(addToSet({}, ["style", "script", "xmp", "iframe", "noembed", "noframes", "plaintext", "noscript"]));
        ESCAPABLE_TEXT_ELEMENTS = freeze(addToSet({}, ["textarea", "title"]));
        VOID_ELEMENTS = freeze(addToSet({}, ["area", "base", "basefont", "bgsound", "br", "col", "embed", "frame", "hr", "img", "input", "keygen", "link", "meta", "param", "source", "track", "wbr"]));
        getGlobal = function getGlobal() {
          return typeof window === "undefined" ? null : window;
        };
        /**
        * Creates a no-op policy for internal use only.
        * Don't export this function outside this module!
        * @param trustedTypes The policy factory.
        * @param purifyHostElement The Script element used to load DOMPurify (to determine policy name suffix).
        * @return The policy created (or null, if Trusted Types
        * are not supported or creating the policy failed).
        */
        _createTrustedTypesPolicy = function _createTrustedTypesPolicy(trustedTypes, purifyHostElement) {
          if (_typeof(trustedTypes) !== "object" || typeof trustedTypes.createPolicy !== "function") return null;
          var suffix = null;
          var ATTR_NAME = "data-tt-policy-suffix";
          if (purifyHostElement && purifyHostElement.hasAttribute(ATTR_NAME)) suffix = purifyHostElement.getAttribute(ATTR_NAME);
          var policyName = "dompurify" + (suffix ? "#" + suffix : "");
          try {
            return trustedTypes.createPolicy(policyName, {
              createHTML: function createHTML(html) {
                return html;
              },
              createScriptURL: function createScriptURL(scriptUrl) {
                return scriptUrl;
              }
            });
          } catch (_) {
            console.warn("TrustedTypes policy " + policyName + " could not be created.");
            return null;
          }
        };
        _createHooksMap = function _createHooksMap() {
          return {
            afterSanitizeAttributes: [],
            afterSanitizeElements: [],
            afterSanitizeShadowDOM: [],
            beforeSanitizeAttributes: [],
            beforeSanitizeElements: [],
            beforeSanitizeShadowDOM: [],
            uponSanitizeAttribute: [],
            uponSanitizeElement: [],
            uponSanitizeShadowNode: []
          };
        };
        /**
        * Resolve a set-valued configuration option.
        *
        * @param cfg the cloned, prototype-free configuration object
        * @param key the configuration property to read
        * @param fallback the set to use when the option is absent or not an array
        * @param options case transform, and an optional base set to extend a copy of
        * @returns a fresh set built from cfg[key], or the fallback
        */
        _resolveSetOption = function _resolveSetOption(cfg, key, fallback, options) {
          return objectHasOwnProperty(cfg, key) && arrayIsArray(cfg[key]) ? addToSet(options.base ? cloneSet(options.base) : {}, cfg[key], options.transform) : fallback;
        };
        /**
        * Resolve an object-valued configuration option.
        *
        * @param cfg the cloned, prototype-free configuration object
        * @param key the configuration property to read
        * @param fallback the read-only value to use when the option is absent
        * @returns a prototype-free clone of cfg[key], or the fallback
        */
        _resolveObjectOption = function _resolveObjectOption(cfg, key, fallback) {
          var value = objectHasOwnProperty(cfg, key) ? cfg[key] : void 0;
          return value && _typeof(value) === "object" ? clone(value) : fallback;
        };
        _export("default", purify_default = createDOMPurify());
      }
    };
  });
})();