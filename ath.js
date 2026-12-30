function XS(r) {
  return r && r.__esModule && Object.prototype.hasOwnProperty.call(r, "default") ? r.default : r;
}
var gh = { exports: {} }, Xa = {}, vh = { exports: {} }, Mt = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var O1;
function GS() {
  if (O1) return Mt;
  O1 = 1;
  var r = Symbol.for("react.element"), e = Symbol.for("react.portal"), n = Symbol.for("react.fragment"), s = Symbol.for("react.strict_mode"), o = Symbol.for("react.profiler"), l = Symbol.for("react.provider"), u = Symbol.for("react.context"), f = Symbol.for("react.forward_ref"), h = Symbol.for("react.suspense"), p = Symbol.for("react.memo"), g = Symbol.for("react.lazy"), v = Symbol.iterator;
  function _(A) {
    return A === null || typeof A != "object" ? null : (A = v && A[v] || A["@@iterator"], typeof A == "function" ? A : null);
  }
  var y = { isMounted: function() {
    return !1;
  }, enqueueForceUpdate: function() {
  }, enqueueReplaceState: function() {
  }, enqueueSetState: function() {
  } }, E = Object.assign, w = {};
  function b(A, K, ge) {
    this.props = A, this.context = K, this.refs = w, this.updater = ge || y;
  }
  b.prototype.isReactComponent = {}, b.prototype.setState = function(A, K) {
    if (typeof A != "object" && typeof A != "function" && A != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
    this.updater.enqueueSetState(this, A, K, "setState");
  }, b.prototype.forceUpdate = function(A) {
    this.updater.enqueueForceUpdate(this, A, "forceUpdate");
  };
  function L() {
  }
  L.prototype = b.prototype;
  function j(A, K, ge) {
    this.props = A, this.context = K, this.refs = w, this.updater = ge || y;
  }
  var H = j.prototype = new L();
  H.constructor = j, E(H, b.prototype), H.isPureReactComponent = !0;
  var P = Array.isArray, R = Object.prototype.hasOwnProperty, C = { current: null }, M = { key: !0, ref: !0, __self: !0, __source: !0 };
  function F(A, K, ge) {
    var ce, ne = {}, Q = null, D = null;
    if (K != null) for (ce in K.ref !== void 0 && (D = K.ref), K.key !== void 0 && (Q = "" + K.key), K) R.call(K, ce) && !M.hasOwnProperty(ce) && (ne[ce] = K[ce]);
    var W = arguments.length - 2;
    if (W === 1) ne.children = ge;
    else if (1 < W) {
      for (var Y = Array(W), q = 0; q < W; q++) Y[q] = arguments[q + 2];
      ne.children = Y;
    }
    if (A && A.defaultProps) for (ce in W = A.defaultProps, W) ne[ce] === void 0 && (ne[ce] = W[ce]);
    return { $$typeof: r, type: A, key: Q, ref: D, props: ne, _owner: C.current };
  }
  function B(A, K) {
    return { $$typeof: r, type: A.type, key: K, ref: A.ref, props: A.props, _owner: A._owner };
  }
  function O(A) {
    return typeof A == "object" && A !== null && A.$$typeof === r;
  }
  function z(A) {
    var K = { "=": "=0", ":": "=2" };
    return "$" + A.replace(/[=:]/g, function(ge) {
      return K[ge];
    });
  }
  var U = /\/+/g;
  function N(A, K) {
    return typeof A == "object" && A !== null && A.key != null ? z("" + A.key) : K.toString(36);
  }
  function I(A, K, ge, ce, ne) {
    var Q = typeof A;
    (Q === "undefined" || Q === "boolean") && (A = null);
    var D = !1;
    if (A === null) D = !0;
    else switch (Q) {
      case "string":
      case "number":
        D = !0;
        break;
      case "object":
        switch (A.$$typeof) {
          case r:
          case e:
            D = !0;
        }
    }
    if (D) return D = A, ne = ne(D), A = ce === "" ? "." + N(D, 0) : ce, P(ne) ? (ge = "", A != null && (ge = A.replace(U, "$&/") + "/"), I(ne, K, ge, "", function(q) {
      return q;
    })) : ne != null && (O(ne) && (ne = B(ne, ge + (!ne.key || D && D.key === ne.key ? "" : ("" + ne.key).replace(U, "$&/") + "/") + A)), K.push(ne)), 1;
    if (D = 0, ce = ce === "" ? "." : ce + ":", P(A)) for (var W = 0; W < A.length; W++) {
      Q = A[W];
      var Y = ce + N(Q, W);
      D += I(Q, K, ge, Y, ne);
    }
    else if (Y = _(A), typeof Y == "function") for (A = Y.call(A), W = 0; !(Q = A.next()).done; ) Q = Q.value, Y = ce + N(Q, W++), D += I(Q, K, ge, Y, ne);
    else if (Q === "object") throw K = String(A), Error("Objects are not valid as a React child (found: " + (K === "[object Object]" ? "object with keys {" + Object.keys(A).join(", ") + "}" : K) + "). If you meant to render a collection of children, use an array instead.");
    return D;
  }
  function S(A, K, ge) {
    if (A == null) return A;
    var ce = [], ne = 0;
    return I(A, ce, "", "", function(Q) {
      return K.call(ge, Q, ne++);
    }), ce;
  }
  function oe(A) {
    if (A._status === -1) {
      var K = A._result;
      K = K(), K.then(function(ge) {
        (A._status === 0 || A._status === -1) && (A._status = 1, A._result = ge);
      }, function(ge) {
        (A._status === 0 || A._status === -1) && (A._status = 2, A._result = ge);
      }), A._status === -1 && (A._status = 0, A._result = K);
    }
    if (A._status === 1) return A._result.default;
    throw A._result;
  }
  var $ = { current: null }, te = { transition: null }, ie = { ReactCurrentDispatcher: $, ReactCurrentBatchConfig: te, ReactCurrentOwner: C };
  function k() {
    throw Error("act(...) is not supported in production builds of React.");
  }
  return Mt.Children = { map: S, forEach: function(A, K, ge) {
    S(A, function() {
      K.apply(this, arguments);
    }, ge);
  }, count: function(A) {
    var K = 0;
    return S(A, function() {
      K++;
    }), K;
  }, toArray: function(A) {
    return S(A, function(K) {
      return K;
    }) || [];
  }, only: function(A) {
    if (!O(A)) throw Error("React.Children.only expected to receive a single React element child.");
    return A;
  } }, Mt.Component = b, Mt.Fragment = n, Mt.Profiler = o, Mt.PureComponent = j, Mt.StrictMode = s, Mt.Suspense = h, Mt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = ie, Mt.act = k, Mt.cloneElement = function(A, K, ge) {
    if (A == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + A + ".");
    var ce = E({}, A.props), ne = A.key, Q = A.ref, D = A._owner;
    if (K != null) {
      if (K.ref !== void 0 && (Q = K.ref, D = C.current), K.key !== void 0 && (ne = "" + K.key), A.type && A.type.defaultProps) var W = A.type.defaultProps;
      for (Y in K) R.call(K, Y) && !M.hasOwnProperty(Y) && (ce[Y] = K[Y] === void 0 && W !== void 0 ? W[Y] : K[Y]);
    }
    var Y = arguments.length - 2;
    if (Y === 1) ce.children = ge;
    else if (1 < Y) {
      W = Array(Y);
      for (var q = 0; q < Y; q++) W[q] = arguments[q + 2];
      ce.children = W;
    }
    return { $$typeof: r, type: A.type, key: ne, ref: Q, props: ce, _owner: D };
  }, Mt.createContext = function(A) {
    return A = { $$typeof: u, _currentValue: A, _currentValue2: A, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, A.Provider = { $$typeof: l, _context: A }, A.Consumer = A;
  }, Mt.createElement = F, Mt.createFactory = function(A) {
    var K = F.bind(null, A);
    return K.type = A, K;
  }, Mt.createRef = function() {
    return { current: null };
  }, Mt.forwardRef = function(A) {
    return { $$typeof: f, render: A };
  }, Mt.isValidElement = O, Mt.lazy = function(A) {
    return { $$typeof: g, _payload: { _status: -1, _result: A }, _init: oe };
  }, Mt.memo = function(A, K) {
    return { $$typeof: p, type: A, compare: K === void 0 ? null : K };
  }, Mt.startTransition = function(A) {
    var K = te.transition;
    te.transition = {};
    try {
      A();
    } finally {
      te.transition = K;
    }
  }, Mt.unstable_act = k, Mt.useCallback = function(A, K) {
    return $.current.useCallback(A, K);
  }, Mt.useContext = function(A) {
    return $.current.useContext(A);
  }, Mt.useDebugValue = function() {
  }, Mt.useDeferredValue = function(A) {
    return $.current.useDeferredValue(A);
  }, Mt.useEffect = function(A, K) {
    return $.current.useEffect(A, K);
  }, Mt.useId = function() {
    return $.current.useId();
  }, Mt.useImperativeHandle = function(A, K, ge) {
    return $.current.useImperativeHandle(A, K, ge);
  }, Mt.useInsertionEffect = function(A, K) {
    return $.current.useInsertionEffect(A, K);
  }, Mt.useLayoutEffect = function(A, K) {
    return $.current.useLayoutEffect(A, K);
  }, Mt.useMemo = function(A, K) {
    return $.current.useMemo(A, K);
  }, Mt.useReducer = function(A, K, ge) {
    return $.current.useReducer(A, K, ge);
  }, Mt.useRef = function(A) {
    return $.current.useRef(A);
  }, Mt.useState = function(A) {
    return $.current.useState(A);
  }, Mt.useSyncExternalStore = function(A, K, ge) {
    return $.current.useSyncExternalStore(A, K, ge);
  }, Mt.useTransition = function() {
    return $.current.useTransition();
  }, Mt.version = "18.3.1", Mt;
}
var I1;
function s0() {
  return I1 || (I1 = 1, vh.exports = GS()), vh.exports;
}
/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var j1;
function qS() {
  if (j1) return Xa;
  j1 = 1;
  var r = s0(), e = Symbol.for("react.element"), n = Symbol.for("react.fragment"), s = Object.prototype.hasOwnProperty, o = r.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, l = { key: !0, ref: !0, __self: !0, __source: !0 };
  function u(f, h, p) {
    var g, v = {}, _ = null, y = null;
    p !== void 0 && (_ = "" + p), h.key !== void 0 && (_ = "" + h.key), h.ref !== void 0 && (y = h.ref);
    for (g in h) s.call(h, g) && !l.hasOwnProperty(g) && (v[g] = h[g]);
    if (f && f.defaultProps) for (g in h = f.defaultProps, h) v[g] === void 0 && (v[g] = h[g]);
    return { $$typeof: e, type: f, key: _, ref: y, props: v, _owner: o.current };
  }
  return Xa.Fragment = n, Xa.jsx = u, Xa.jsxs = u, Xa;
}
var z1;
function KS() {
  return z1 || (z1 = 1, gh.exports = qS()), gh.exports;
}
var T = KS(), ee = s0();
const $1 = /* @__PURE__ */ XS(ee);
var ic = {}, yh = { exports: {} }, Zn = {}, _h = { exports: {} }, xh = {};
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var B1;
function QS() {
  return B1 || (B1 = 1, (function(r) {
    function e(te, ie) {
      var k = te.length;
      te.push(ie);
      e: for (; 0 < k; ) {
        var A = k - 1 >>> 1, K = te[A];
        if (0 < o(K, ie)) te[A] = ie, te[k] = K, k = A;
        else break e;
      }
    }
    function n(te) {
      return te.length === 0 ? null : te[0];
    }
    function s(te) {
      if (te.length === 0) return null;
      var ie = te[0], k = te.pop();
      if (k !== ie) {
        te[0] = k;
        e: for (var A = 0, K = te.length, ge = K >>> 1; A < ge; ) {
          var ce = 2 * (A + 1) - 1, ne = te[ce], Q = ce + 1, D = te[Q];
          if (0 > o(ne, k)) Q < K && 0 > o(D, ne) ? (te[A] = D, te[Q] = k, A = Q) : (te[A] = ne, te[ce] = k, A = ce);
          else if (Q < K && 0 > o(D, k)) te[A] = D, te[Q] = k, A = Q;
          else break e;
        }
      }
      return ie;
    }
    function o(te, ie) {
      var k = te.sortIndex - ie.sortIndex;
      return k !== 0 ? k : te.id - ie.id;
    }
    if (typeof performance == "object" && typeof performance.now == "function") {
      var l = performance;
      r.unstable_now = function() {
        return l.now();
      };
    } else {
      var u = Date, f = u.now();
      r.unstable_now = function() {
        return u.now() - f;
      };
    }
    var h = [], p = [], g = 1, v = null, _ = 3, y = !1, E = !1, w = !1, b = typeof setTimeout == "function" ? setTimeout : null, L = typeof clearTimeout == "function" ? clearTimeout : null, j = typeof setImmediate < "u" ? setImmediate : null;
    typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
    function H(te) {
      for (var ie = n(p); ie !== null; ) {
        if (ie.callback === null) s(p);
        else if (ie.startTime <= te) s(p), ie.sortIndex = ie.expirationTime, e(h, ie);
        else break;
        ie = n(p);
      }
    }
    function P(te) {
      if (w = !1, H(te), !E) if (n(h) !== null) E = !0, oe(R);
      else {
        var ie = n(p);
        ie !== null && $(P, ie.startTime - te);
      }
    }
    function R(te, ie) {
      E = !1, w && (w = !1, L(F), F = -1), y = !0;
      var k = _;
      try {
        for (H(ie), v = n(h); v !== null && (!(v.expirationTime > ie) || te && !z()); ) {
          var A = v.callback;
          if (typeof A == "function") {
            v.callback = null, _ = v.priorityLevel;
            var K = A(v.expirationTime <= ie);
            ie = r.unstable_now(), typeof K == "function" ? v.callback = K : v === n(h) && s(h), H(ie);
          } else s(h);
          v = n(h);
        }
        if (v !== null) var ge = !0;
        else {
          var ce = n(p);
          ce !== null && $(P, ce.startTime - ie), ge = !1;
        }
        return ge;
      } finally {
        v = null, _ = k, y = !1;
      }
    }
    var C = !1, M = null, F = -1, B = 5, O = -1;
    function z() {
      return !(r.unstable_now() - O < B);
    }
    function U() {
      if (M !== null) {
        var te = r.unstable_now();
        O = te;
        var ie = !0;
        try {
          ie = M(!0, te);
        } finally {
          ie ? N() : (C = !1, M = null);
        }
      } else C = !1;
    }
    var N;
    if (typeof j == "function") N = function() {
      j(U);
    };
    else if (typeof MessageChannel < "u") {
      var I = new MessageChannel(), S = I.port2;
      I.port1.onmessage = U, N = function() {
        S.postMessage(null);
      };
    } else N = function() {
      b(U, 0);
    };
    function oe(te) {
      M = te, C || (C = !0, N());
    }
    function $(te, ie) {
      F = b(function() {
        te(r.unstable_now());
      }, ie);
    }
    r.unstable_IdlePriority = 5, r.unstable_ImmediatePriority = 1, r.unstable_LowPriority = 4, r.unstable_NormalPriority = 3, r.unstable_Profiling = null, r.unstable_UserBlockingPriority = 2, r.unstable_cancelCallback = function(te) {
      te.callback = null;
    }, r.unstable_continueExecution = function() {
      E || y || (E = !0, oe(R));
    }, r.unstable_forceFrameRate = function(te) {
      0 > te || 125 < te ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : B = 0 < te ? Math.floor(1e3 / te) : 5;
    }, r.unstable_getCurrentPriorityLevel = function() {
      return _;
    }, r.unstable_getFirstCallbackNode = function() {
      return n(h);
    }, r.unstable_next = function(te) {
      switch (_) {
        case 1:
        case 2:
        case 3:
          var ie = 3;
          break;
        default:
          ie = _;
      }
      var k = _;
      _ = ie;
      try {
        return te();
      } finally {
        _ = k;
      }
    }, r.unstable_pauseExecution = function() {
    }, r.unstable_requestPaint = function() {
    }, r.unstable_runWithPriority = function(te, ie) {
      switch (te) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          te = 3;
      }
      var k = _;
      _ = te;
      try {
        return ie();
      } finally {
        _ = k;
      }
    }, r.unstable_scheduleCallback = function(te, ie, k) {
      var A = r.unstable_now();
      switch (typeof k == "object" && k !== null ? (k = k.delay, k = typeof k == "number" && 0 < k ? A + k : A) : k = A, te) {
        case 1:
          var K = -1;
          break;
        case 2:
          K = 250;
          break;
        case 5:
          K = 1073741823;
          break;
        case 4:
          K = 1e4;
          break;
        default:
          K = 5e3;
      }
      return K = k + K, te = { id: g++, callback: ie, priorityLevel: te, startTime: k, expirationTime: K, sortIndex: -1 }, k > A ? (te.sortIndex = k, e(p, te), n(h) === null && te === n(p) && (w ? (L(F), F = -1) : w = !0, $(P, k - A))) : (te.sortIndex = K, e(h, te), E || y || (E = !0, oe(R))), te;
    }, r.unstable_shouldYield = z, r.unstable_wrapCallback = function(te) {
      var ie = _;
      return function() {
        var k = _;
        _ = ie;
        try {
          return te.apply(this, arguments);
        } finally {
          _ = k;
        }
      };
    };
  })(xh)), xh;
}
var V1;
function ZS() {
  return V1 || (V1 = 1, _h.exports = QS()), _h.exports;
}
/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var U1;
function JS() {
  if (U1) return Zn;
  U1 = 1;
  var r = s0(), e = ZS();
  function n(t) {
    for (var i = "https://reactjs.org/docs/error-decoder.html?invariant=" + t, a = 1; a < arguments.length; a++) i += "&args[]=" + encodeURIComponent(arguments[a]);
    return "Minified React error #" + t + "; visit " + i + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  var s = /* @__PURE__ */ new Set(), o = {};
  function l(t, i) {
    u(t, i), u(t + "Capture", i);
  }
  function u(t, i) {
    for (o[t] = i, t = 0; t < i.length; t++) s.add(i[t]);
  }
  var f = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), h = Object.prototype.hasOwnProperty, p = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, g = {}, v = {};
  function _(t) {
    return h.call(v, t) ? !0 : h.call(g, t) ? !1 : p.test(t) ? v[t] = !0 : (g[t] = !0, !1);
  }
  function y(t, i, a, c) {
    if (a !== null && a.type === 0) return !1;
    switch (typeof i) {
      case "function":
      case "symbol":
        return !0;
      case "boolean":
        return c ? !1 : a !== null ? !a.acceptsBooleans : (t = t.toLowerCase().slice(0, 5), t !== "data-" && t !== "aria-");
      default:
        return !1;
    }
  }
  function E(t, i, a, c) {
    if (i === null || typeof i > "u" || y(t, i, a, c)) return !0;
    if (c) return !1;
    if (a !== null) switch (a.type) {
      case 3:
        return !i;
      case 4:
        return i === !1;
      case 5:
        return isNaN(i);
      case 6:
        return isNaN(i) || 1 > i;
    }
    return !1;
  }
  function w(t, i, a, c, d, m, x) {
    this.acceptsBooleans = i === 2 || i === 3 || i === 4, this.attributeName = c, this.attributeNamespace = d, this.mustUseProperty = a, this.propertyName = t, this.type = i, this.sanitizeURL = m, this.removeEmptyString = x;
  }
  var b = {};
  "children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t) {
    b[t] = new w(t, 0, !1, t, null, !1, !1);
  }), [["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(t) {
    var i = t[0];
    b[i] = new w(i, 1, !1, t[1], null, !1, !1);
  }), ["contentEditable", "draggable", "spellCheck", "value"].forEach(function(t) {
    b[t] = new w(t, 2, !1, t.toLowerCase(), null, !1, !1);
  }), ["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(t) {
    b[t] = new w(t, 2, !1, t, null, !1, !1);
  }), "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t) {
    b[t] = new w(t, 3, !1, t.toLowerCase(), null, !1, !1);
  }), ["checked", "multiple", "muted", "selected"].forEach(function(t) {
    b[t] = new w(t, 3, !0, t, null, !1, !1);
  }), ["capture", "download"].forEach(function(t) {
    b[t] = new w(t, 4, !1, t, null, !1, !1);
  }), ["cols", "rows", "size", "span"].forEach(function(t) {
    b[t] = new w(t, 6, !1, t, null, !1, !1);
  }), ["rowSpan", "start"].forEach(function(t) {
    b[t] = new w(t, 5, !1, t.toLowerCase(), null, !1, !1);
  });
  var L = /[\-:]([a-z])/g;
  function j(t) {
    return t[1].toUpperCase();
  }
  "accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t) {
    var i = t.replace(
      L,
      j
    );
    b[i] = new w(i, 1, !1, t, null, !1, !1);
  }), "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t) {
    var i = t.replace(L, j);
    b[i] = new w(i, 1, !1, t, "http://www.w3.org/1999/xlink", !1, !1);
  }), ["xml:base", "xml:lang", "xml:space"].forEach(function(t) {
    var i = t.replace(L, j);
    b[i] = new w(i, 1, !1, t, "http://www.w3.org/XML/1998/namespace", !1, !1);
  }), ["tabIndex", "crossOrigin"].forEach(function(t) {
    b[t] = new w(t, 1, !1, t.toLowerCase(), null, !1, !1);
  }), b.xlinkHref = new w("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1), ["src", "href", "action", "formAction"].forEach(function(t) {
    b[t] = new w(t, 1, !1, t.toLowerCase(), null, !0, !0);
  });
  function H(t, i, a, c) {
    var d = b.hasOwnProperty(i) ? b[i] : null;
    (d !== null ? d.type !== 0 : c || !(2 < i.length) || i[0] !== "o" && i[0] !== "O" || i[1] !== "n" && i[1] !== "N") && (E(i, a, d, c) && (a = null), c || d === null ? _(i) && (a === null ? t.removeAttribute(i) : t.setAttribute(i, "" + a)) : d.mustUseProperty ? t[d.propertyName] = a === null ? d.type === 3 ? !1 : "" : a : (i = d.attributeName, c = d.attributeNamespace, a === null ? t.removeAttribute(i) : (d = d.type, a = d === 3 || d === 4 && a === !0 ? "" : "" + a, c ? t.setAttributeNS(c, i, a) : t.setAttribute(i, a))));
  }
  var P = r.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, R = Symbol.for("react.element"), C = Symbol.for("react.portal"), M = Symbol.for("react.fragment"), F = Symbol.for("react.strict_mode"), B = Symbol.for("react.profiler"), O = Symbol.for("react.provider"), z = Symbol.for("react.context"), U = Symbol.for("react.forward_ref"), N = Symbol.for("react.suspense"), I = Symbol.for("react.suspense_list"), S = Symbol.for("react.memo"), oe = Symbol.for("react.lazy"), $ = Symbol.for("react.offscreen"), te = Symbol.iterator;
  function ie(t) {
    return t === null || typeof t != "object" ? null : (t = te && t[te] || t["@@iterator"], typeof t == "function" ? t : null);
  }
  var k = Object.assign, A;
  function K(t) {
    if (A === void 0) try {
      throw Error();
    } catch (a) {
      var i = a.stack.trim().match(/\n( *(at )?)/);
      A = i && i[1] || "";
    }
    return `
` + A + t;
  }
  var ge = !1;
  function ce(t, i) {
    if (!t || ge) return "";
    ge = !0;
    var a = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      if (i) if (i = function() {
        throw Error();
      }, Object.defineProperty(i.prototype, "props", { set: function() {
        throw Error();
      } }), typeof Reflect == "object" && Reflect.construct) {
        try {
          Reflect.construct(i, []);
        } catch (xe) {
          var c = xe;
        }
        Reflect.construct(t, [], i);
      } else {
        try {
          i.call();
        } catch (xe) {
          c = xe;
        }
        t.call(i.prototype);
      }
      else {
        try {
          throw Error();
        } catch (xe) {
          c = xe;
        }
        t();
      }
    } catch (xe) {
      if (xe && c && typeof xe.stack == "string") {
        for (var d = xe.stack.split(`
`), m = c.stack.split(`
`), x = d.length - 1, V = m.length - 1; 1 <= x && 0 <= V && d[x] !== m[V]; ) V--;
        for (; 1 <= x && 0 <= V; x--, V--) if (d[x] !== m[V]) {
          if (x !== 1 || V !== 1)
            do
              if (x--, V--, 0 > V || d[x] !== m[V]) {
                var J = `
` + d[x].replace(" at new ", " at ");
                return t.displayName && J.includes("<anonymous>") && (J = J.replace("<anonymous>", t.displayName)), J;
              }
            while (1 <= x && 0 <= V);
          break;
        }
      }
    } finally {
      ge = !1, Error.prepareStackTrace = a;
    }
    return (t = t ? t.displayName || t.name : "") ? K(t) : "";
  }
  function ne(t) {
    switch (t.tag) {
      case 5:
        return K(t.type);
      case 16:
        return K("Lazy");
      case 13:
        return K("Suspense");
      case 19:
        return K("SuspenseList");
      case 0:
      case 2:
      case 15:
        return t = ce(t.type, !1), t;
      case 11:
        return t = ce(t.type.render, !1), t;
      case 1:
        return t = ce(t.type, !0), t;
      default:
        return "";
    }
  }
  function Q(t) {
    if (t == null) return null;
    if (typeof t == "function") return t.displayName || t.name || null;
    if (typeof t == "string") return t;
    switch (t) {
      case M:
        return "Fragment";
      case C:
        return "Portal";
      case B:
        return "Profiler";
      case F:
        return "StrictMode";
      case N:
        return "Suspense";
      case I:
        return "SuspenseList";
    }
    if (typeof t == "object") switch (t.$$typeof) {
      case z:
        return (t.displayName || "Context") + ".Consumer";
      case O:
        return (t._context.displayName || "Context") + ".Provider";
      case U:
        var i = t.render;
        return t = t.displayName, t || (t = i.displayName || i.name || "", t = t !== "" ? "ForwardRef(" + t + ")" : "ForwardRef"), t;
      case S:
        return i = t.displayName || null, i !== null ? i : Q(t.type) || "Memo";
      case oe:
        i = t._payload, t = t._init;
        try {
          return Q(t(i));
        } catch {
        }
    }
    return null;
  }
  function D(t) {
    var i = t.type;
    switch (t.tag) {
      case 24:
        return "Cache";
      case 9:
        return (i.displayName || "Context") + ".Consumer";
      case 10:
        return (i._context.displayName || "Context") + ".Provider";
      case 18:
        return "DehydratedFragment";
      case 11:
        return t = i.render, t = t.displayName || t.name || "", i.displayName || (t !== "" ? "ForwardRef(" + t + ")" : "ForwardRef");
      case 7:
        return "Fragment";
      case 5:
        return i;
      case 4:
        return "Portal";
      case 3:
        return "Root";
      case 6:
        return "Text";
      case 16:
        return Q(i);
      case 8:
        return i === F ? "StrictMode" : "Mode";
      case 22:
        return "Offscreen";
      case 12:
        return "Profiler";
      case 21:
        return "Scope";
      case 13:
        return "Suspense";
      case 19:
        return "SuspenseList";
      case 25:
        return "TracingMarker";
      case 1:
      case 0:
      case 17:
      case 2:
      case 14:
      case 15:
        if (typeof i == "function") return i.displayName || i.name || null;
        if (typeof i == "string") return i;
    }
    return null;
  }
  function W(t) {
    switch (typeof t) {
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return t;
      case "object":
        return t;
      default:
        return "";
    }
  }
  function Y(t) {
    var i = t.type;
    return (t = t.nodeName) && t.toLowerCase() === "input" && (i === "checkbox" || i === "radio");
  }
  function q(t) {
    var i = Y(t) ? "checked" : "value", a = Object.getOwnPropertyDescriptor(t.constructor.prototype, i), c = "" + t[i];
    if (!t.hasOwnProperty(i) && typeof a < "u" && typeof a.get == "function" && typeof a.set == "function") {
      var d = a.get, m = a.set;
      return Object.defineProperty(t, i, { configurable: !0, get: function() {
        return d.call(this);
      }, set: function(x) {
        c = "" + x, m.call(this, x);
      } }), Object.defineProperty(t, i, { enumerable: a.enumerable }), { getValue: function() {
        return c;
      }, setValue: function(x) {
        c = "" + x;
      }, stopTracking: function() {
        t._valueTracker = null, delete t[i];
      } };
    }
  }
  function re(t) {
    t._valueTracker || (t._valueTracker = q(t));
  }
  function me(t) {
    if (!t) return !1;
    var i = t._valueTracker;
    if (!i) return !0;
    var a = i.getValue(), c = "";
    return t && (c = Y(t) ? t.checked ? "true" : "false" : t.value), t = c, t !== a ? (i.setValue(t), !0) : !1;
  }
  function ve(t) {
    if (t = t || (typeof document < "u" ? document : void 0), typeof t > "u") return null;
    try {
      return t.activeElement || t.body;
    } catch {
      return t.body;
    }
  }
  function fe(t, i) {
    var a = i.checked;
    return k({}, i, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: a ?? t._wrapperState.initialChecked });
  }
  function de(t, i) {
    var a = i.defaultValue == null ? "" : i.defaultValue, c = i.checked != null ? i.checked : i.defaultChecked;
    a = W(i.value != null ? i.value : a), t._wrapperState = { initialChecked: c, initialValue: a, controlled: i.type === "checkbox" || i.type === "radio" ? i.checked != null : i.value != null };
  }
  function pe(t, i) {
    i = i.checked, i != null && H(t, "checked", i, !1);
  }
  function G(t, i) {
    pe(t, i);
    var a = W(i.value), c = i.type;
    if (a != null) c === "number" ? (a === 0 && t.value === "" || t.value != a) && (t.value = "" + a) : t.value !== "" + a && (t.value = "" + a);
    else if (c === "submit" || c === "reset") {
      t.removeAttribute("value");
      return;
    }
    i.hasOwnProperty("value") ? X(t, i.type, a) : i.hasOwnProperty("defaultValue") && X(t, i.type, W(i.defaultValue)), i.checked == null && i.defaultChecked != null && (t.defaultChecked = !!i.defaultChecked);
  }
  function Me(t, i, a) {
    if (i.hasOwnProperty("value") || i.hasOwnProperty("defaultValue")) {
      var c = i.type;
      if (!(c !== "submit" && c !== "reset" || i.value !== void 0 && i.value !== null)) return;
      i = "" + t._wrapperState.initialValue, a || i === t.value || (t.value = i), t.defaultValue = i;
    }
    a = t.name, a !== "" && (t.name = ""), t.defaultChecked = !!t._wrapperState.initialChecked, a !== "" && (t.name = a);
  }
  function X(t, i, a) {
    (i !== "number" || ve(t.ownerDocument) !== t) && (a == null ? t.defaultValue = "" + t._wrapperState.initialValue : t.defaultValue !== "" + a && (t.defaultValue = "" + a));
  }
  var Z = Array.isArray;
  function ue(t, i, a, c) {
    if (t = t.options, i) {
      i = {};
      for (var d = 0; d < a.length; d++) i["$" + a[d]] = !0;
      for (a = 0; a < t.length; a++) d = i.hasOwnProperty("$" + t[a].value), t[a].selected !== d && (t[a].selected = d), d && c && (t[a].defaultSelected = !0);
    } else {
      for (a = "" + W(a), i = null, d = 0; d < t.length; d++) {
        if (t[d].value === a) {
          t[d].selected = !0, c && (t[d].defaultSelected = !0);
          return;
        }
        i !== null || t[d].disabled || (i = t[d]);
      }
      i !== null && (i.selected = !0);
    }
  }
  function ae(t, i) {
    if (i.dangerouslySetInnerHTML != null) throw Error(n(91));
    return k({}, i, { value: void 0, defaultValue: void 0, children: "" + t._wrapperState.initialValue });
  }
  function le(t, i) {
    var a = i.value;
    if (a == null) {
      if (a = i.children, i = i.defaultValue, a != null) {
        if (i != null) throw Error(n(92));
        if (Z(a)) {
          if (1 < a.length) throw Error(n(93));
          a = a[0];
        }
        i = a;
      }
      i == null && (i = ""), a = i;
    }
    t._wrapperState = { initialValue: W(a) };
  }
  function _e(t, i) {
    var a = W(i.value), c = W(i.defaultValue);
    a != null && (a = "" + a, a !== t.value && (t.value = a), i.defaultValue == null && t.defaultValue !== a && (t.defaultValue = a)), c != null && (t.defaultValue = "" + c);
  }
  function be(t) {
    var i = t.textContent;
    i === t._wrapperState.initialValue && i !== "" && i !== null && (t.value = i);
  }
  function we(t) {
    switch (t) {
      case "svg":
        return "http://www.w3.org/2000/svg";
      case "math":
        return "http://www.w3.org/1998/Math/MathML";
      default:
        return "http://www.w3.org/1999/xhtml";
    }
  }
  function Se(t, i) {
    return t == null || t === "http://www.w3.org/1999/xhtml" ? we(i) : t === "http://www.w3.org/2000/svg" && i === "foreignObject" ? "http://www.w3.org/1999/xhtml" : t;
  }
  var Te, Ae = (function(t) {
    return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(i, a, c, d) {
      MSApp.execUnsafeLocalFunction(function() {
        return t(i, a, c, d);
      });
    } : t;
  })(function(t, i) {
    if (t.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in t) t.innerHTML = i;
    else {
      for (Te = Te || document.createElement("div"), Te.innerHTML = "<svg>" + i.valueOf().toString() + "</svg>", i = Te.firstChild; t.firstChild; ) t.removeChild(t.firstChild);
      for (; i.firstChild; ) t.appendChild(i.firstChild);
    }
  });
  function Oe(t, i) {
    if (i) {
      var a = t.firstChild;
      if (a && a === t.lastChild && a.nodeType === 3) {
        a.nodeValue = i;
        return;
      }
    }
    t.textContent = i;
  }
  var Ee = {
    animationIterationCount: !0,
    aspectRatio: !0,
    borderImageOutset: !0,
    borderImageSlice: !0,
    borderImageWidth: !0,
    boxFlex: !0,
    boxFlexGroup: !0,
    boxOrdinalGroup: !0,
    columnCount: !0,
    columns: !0,
    flex: !0,
    flexGrow: !0,
    flexPositive: !0,
    flexShrink: !0,
    flexNegative: !0,
    flexOrder: !0,
    gridArea: !0,
    gridRow: !0,
    gridRowEnd: !0,
    gridRowSpan: !0,
    gridRowStart: !0,
    gridColumn: !0,
    gridColumnEnd: !0,
    gridColumnSpan: !0,
    gridColumnStart: !0,
    fontWeight: !0,
    lineClamp: !0,
    lineHeight: !0,
    opacity: !0,
    order: !0,
    orphans: !0,
    tabSize: !0,
    widows: !0,
    zIndex: !0,
    zoom: !0,
    fillOpacity: !0,
    floodOpacity: !0,
    stopOpacity: !0,
    strokeDasharray: !0,
    strokeDashoffset: !0,
    strokeMiterlimit: !0,
    strokeOpacity: !0,
    strokeWidth: !0
  }, Re = ["Webkit", "ms", "Moz", "O"];
  Object.keys(Ee).forEach(function(t) {
    Re.forEach(function(i) {
      i = i + t.charAt(0).toUpperCase() + t.substring(1), Ee[i] = Ee[t];
    });
  });
  function ke(t, i, a) {
    return i == null || typeof i == "boolean" || i === "" ? "" : a || typeof i != "number" || i === 0 || Ee.hasOwnProperty(t) && Ee[t] ? ("" + i).trim() : i + "px";
  }
  function Ce(t, i) {
    t = t.style;
    for (var a in i) if (i.hasOwnProperty(a)) {
      var c = a.indexOf("--") === 0, d = ke(a, i[a], c);
      a === "float" && (a = "cssFloat"), c ? t.setProperty(a, d) : t[a] = d;
    }
  }
  var Ve = k({ menuitem: !0 }, { area: !0, base: !0, br: !0, col: !0, embed: !0, hr: !0, img: !0, input: !0, keygen: !0, link: !0, meta: !0, param: !0, source: !0, track: !0, wbr: !0 });
  function Ne(t, i) {
    if (i) {
      if (Ve[t] && (i.children != null || i.dangerouslySetInnerHTML != null)) throw Error(n(137, t));
      if (i.dangerouslySetInnerHTML != null) {
        if (i.children != null) throw Error(n(60));
        if (typeof i.dangerouslySetInnerHTML != "object" || !("__html" in i.dangerouslySetInnerHTML)) throw Error(n(61));
      }
      if (i.style != null && typeof i.style != "object") throw Error(n(62));
    }
  }
  function Ue(t, i) {
    if (t.indexOf("-") === -1) return typeof i.is == "string";
    switch (t) {
      case "annotation-xml":
      case "color-profile":
      case "font-face":
      case "font-face-src":
      case "font-face-uri":
      case "font-face-format":
      case "font-face-name":
      case "missing-glyph":
        return !1;
      default:
        return !0;
    }
  }
  var He = null;
  function Pe(t) {
    return t = t.target || t.srcElement || window, t.correspondingUseElement && (t = t.correspondingUseElement), t.nodeType === 3 ? t.parentNode : t;
  }
  var $e = null, Ie = null, We = null;
  function it(t) {
    if (t = Da(t)) {
      if (typeof $e != "function") throw Error(n(280));
      var i = t.stateNode;
      i && (i = _u(i), $e(t.stateNode, t.type, i));
    }
  }
  function wt(t) {
    Ie ? We ? We.push(t) : We = [t] : Ie = t;
  }
  function ot() {
    if (Ie) {
      var t = Ie, i = We;
      if (We = Ie = null, it(t), i) for (t = 0; t < i.length; t++) it(i[t]);
    }
  }
  function Ye(t, i) {
    return t(i);
  }
  function yt() {
  }
  var Be = !1;
  function Qe(t, i, a) {
    if (Be) return t(i, a);
    Be = !0;
    try {
      return Ye(t, i, a);
    } finally {
      Be = !1, (Ie !== null || We !== null) && (yt(), ot());
    }
  }
  function lt(t, i) {
    var a = t.stateNode;
    if (a === null) return null;
    var c = _u(a);
    if (c === null) return null;
    a = c[i];
    e: switch (i) {
      case "onClick":
      case "onClickCapture":
      case "onDoubleClick":
      case "onDoubleClickCapture":
      case "onMouseDown":
      case "onMouseDownCapture":
      case "onMouseMove":
      case "onMouseMoveCapture":
      case "onMouseUp":
      case "onMouseUpCapture":
      case "onMouseEnter":
        (c = !c.disabled) || (t = t.type, c = !(t === "button" || t === "input" || t === "select" || t === "textarea")), t = !c;
        break e;
      default:
        t = !1;
    }
    if (t) return null;
    if (a && typeof a != "function") throw Error(n(231, i, typeof a));
    return a;
  }
  var je = !1;
  if (f) try {
    var Je = {};
    Object.defineProperty(Je, "passive", { get: function() {
      je = !0;
    } }), window.addEventListener("test", Je, Je), window.removeEventListener("test", Je, Je);
  } catch {
    je = !1;
  }
  function qe(t, i, a, c, d, m, x, V, J) {
    var xe = Array.prototype.slice.call(arguments, 3);
    try {
      i.apply(a, xe);
    } catch (Le) {
      this.onError(Le);
    }
  }
  var rt = !1, Ct = null, vt = !1, pt = null, dt = { onError: function(t) {
    rt = !0, Ct = t;
  } };
  function at(t, i, a, c, d, m, x, V, J) {
    rt = !1, Ct = null, qe.apply(dt, arguments);
  }
  function Xe(t, i, a, c, d, m, x, V, J) {
    if (at.apply(this, arguments), rt) {
      if (rt) {
        var xe = Ct;
        rt = !1, Ct = null;
      } else throw Error(n(198));
      vt || (vt = !0, pt = xe);
    }
  }
  function ht(t) {
    var i = t, a = t;
    if (t.alternate) for (; i.return; ) i = i.return;
    else {
      t = i;
      do
        i = t, (i.flags & 4098) !== 0 && (a = i.return), t = i.return;
      while (t);
    }
    return i.tag === 3 ? a : null;
  }
  function ut(t) {
    if (t.tag === 13) {
      var i = t.memoizedState;
      if (i === null && (t = t.alternate, t !== null && (i = t.memoizedState)), i !== null) return i.dehydrated;
    }
    return null;
  }
  function Tt(t) {
    if (ht(t) !== t) throw Error(n(188));
  }
  function Ft(t) {
    var i = t.alternate;
    if (!i) {
      if (i = ht(t), i === null) throw Error(n(188));
      return i !== t ? null : t;
    }
    for (var a = t, c = i; ; ) {
      var d = a.return;
      if (d === null) break;
      var m = d.alternate;
      if (m === null) {
        if (c = d.return, c !== null) {
          a = c;
          continue;
        }
        break;
      }
      if (d.child === m.child) {
        for (m = d.child; m; ) {
          if (m === a) return Tt(d), t;
          if (m === c) return Tt(d), i;
          m = m.sibling;
        }
        throw Error(n(188));
      }
      if (a.return !== c.return) a = d, c = m;
      else {
        for (var x = !1, V = d.child; V; ) {
          if (V === a) {
            x = !0, a = d, c = m;
            break;
          }
          if (V === c) {
            x = !0, c = d, a = m;
            break;
          }
          V = V.sibling;
        }
        if (!x) {
          for (V = m.child; V; ) {
            if (V === a) {
              x = !0, a = m, c = d;
              break;
            }
            if (V === c) {
              x = !0, c = m, a = d;
              break;
            }
            V = V.sibling;
          }
          if (!x) throw Error(n(189));
        }
      }
      if (a.alternate !== c) throw Error(n(190));
    }
    if (a.tag !== 3) throw Error(n(188));
    return a.stateNode.current === a ? t : i;
  }
  function $t(t) {
    return t = Ft(t), t !== null ? At(t) : null;
  }
  function At(t) {
    if (t.tag === 5 || t.tag === 6) return t;
    for (t = t.child; t !== null; ) {
      var i = At(t);
      if (i !== null) return i;
      t = t.sibling;
    }
    return null;
  }
  var It = e.unstable_scheduleCallback, Pt = e.unstable_cancelCallback, pn = e.unstable_shouldYield, Mn = e.unstable_requestPaint, gt = e.unstable_now, jt = e.unstable_getCurrentPriorityLevel, rn = e.unstable_ImmediatePriority, Yr = e.unstable_UserBlockingPriority, Xr = e.unstable_NormalPriority, Sr = e.unstable_LowPriority, bn = e.unstable_IdlePriority, Gr = null, In = null;
  function qr(t) {
    if (In && typeof In.onCommitFiberRoot == "function") try {
      In.onCommitFiberRoot(Gr, t, void 0, (t.current.flags & 128) === 128);
    } catch {
    }
  }
  var Ir = Math.clz32 ? Math.clz32 : f2, u2 = Math.log, c2 = Math.LN2;
  function f2(t) {
    return t >>>= 0, t === 0 ? 32 : 31 - (u2(t) / c2 | 0) | 0;
  }
  var tu = 64, nu = 4194304;
  function pa(t) {
    switch (t & -t) {
      case 1:
        return 1;
      case 2:
        return 2;
      case 4:
        return 4;
      case 8:
        return 8;
      case 16:
        return 16;
      case 32:
        return 32;
      case 64:
      case 128:
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return t & 4194240;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
      case 67108864:
        return t & 130023424;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 1073741824;
      default:
        return t;
    }
  }
  function ru(t, i) {
    var a = t.pendingLanes;
    if (a === 0) return 0;
    var c = 0, d = t.suspendedLanes, m = t.pingedLanes, x = a & 268435455;
    if (x !== 0) {
      var V = x & ~d;
      V !== 0 ? c = pa(V) : (m &= x, m !== 0 && (c = pa(m)));
    } else x = a & ~d, x !== 0 ? c = pa(x) : m !== 0 && (c = pa(m));
    if (c === 0) return 0;
    if (i !== 0 && i !== c && (i & d) === 0 && (d = c & -c, m = i & -i, d >= m || d === 16 && (m & 4194240) !== 0)) return i;
    if ((c & 4) !== 0 && (c |= a & 16), i = t.entangledLanes, i !== 0) for (t = t.entanglements, i &= c; 0 < i; ) a = 31 - Ir(i), d = 1 << a, c |= t[a], i &= ~d;
    return c;
  }
  function d2(t, i) {
    switch (t) {
      case 1:
      case 2:
      case 4:
        return i + 250;
      case 8:
      case 16:
      case 32:
      case 64:
      case 128:
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return i + 5e3;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
      case 67108864:
        return -1;
      case 134217728:
      case 268435456:
      case 536870912:
      case 1073741824:
        return -1;
      default:
        return -1;
    }
  }
  function h2(t, i) {
    for (var a = t.suspendedLanes, c = t.pingedLanes, d = t.expirationTimes, m = t.pendingLanes; 0 < m; ) {
      var x = 31 - Ir(m), V = 1 << x, J = d[x];
      J === -1 ? ((V & a) === 0 || (V & c) !== 0) && (d[x] = d2(V, i)) : J <= i && (t.expiredLanes |= V), m &= ~V;
    }
  }
  function If(t) {
    return t = t.pendingLanes & -1073741825, t !== 0 ? t : t & 1073741824 ? 1073741824 : 0;
  }
  function hm() {
    var t = tu;
    return tu <<= 1, (tu & 4194240) === 0 && (tu = 64), t;
  }
  function jf(t) {
    for (var i = [], a = 0; 31 > a; a++) i.push(t);
    return i;
  }
  function ma(t, i, a) {
    t.pendingLanes |= i, i !== 536870912 && (t.suspendedLanes = 0, t.pingedLanes = 0), t = t.eventTimes, i = 31 - Ir(i), t[i] = a;
  }
  function p2(t, i) {
    var a = t.pendingLanes & ~i;
    t.pendingLanes = i, t.suspendedLanes = 0, t.pingedLanes = 0, t.expiredLanes &= i, t.mutableReadLanes &= i, t.entangledLanes &= i, i = t.entanglements;
    var c = t.eventTimes;
    for (t = t.expirationTimes; 0 < a; ) {
      var d = 31 - Ir(a), m = 1 << d;
      i[d] = 0, c[d] = -1, t[d] = -1, a &= ~m;
    }
  }
  function zf(t, i) {
    var a = t.entangledLanes |= i;
    for (t = t.entanglements; a; ) {
      var c = 31 - Ir(a), d = 1 << c;
      d & i | t[c] & i && (t[c] |= i), a &= ~d;
    }
  }
  var Nt = 0;
  function pm(t) {
    return t &= -t, 1 < t ? 4 < t ? (t & 268435455) !== 0 ? 16 : 536870912 : 4 : 1;
  }
  var mm, $f, gm, vm, ym, Bf = !1, iu = [], Fi = null, Ni = null, Oi = null, ga = /* @__PURE__ */ new Map(), va = /* @__PURE__ */ new Map(), Ii = [], m2 = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
  function _m(t, i) {
    switch (t) {
      case "focusin":
      case "focusout":
        Fi = null;
        break;
      case "dragenter":
      case "dragleave":
        Ni = null;
        break;
      case "mouseover":
      case "mouseout":
        Oi = null;
        break;
      case "pointerover":
      case "pointerout":
        ga.delete(i.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        va.delete(i.pointerId);
    }
  }
  function ya(t, i, a, c, d, m) {
    return t === null || t.nativeEvent !== m ? (t = { blockedOn: i, domEventName: a, eventSystemFlags: c, nativeEvent: m, targetContainers: [d] }, i !== null && (i = Da(i), i !== null && $f(i)), t) : (t.eventSystemFlags |= c, i = t.targetContainers, d !== null && i.indexOf(d) === -1 && i.push(d), t);
  }
  function g2(t, i, a, c, d) {
    switch (i) {
      case "focusin":
        return Fi = ya(Fi, t, i, a, c, d), !0;
      case "dragenter":
        return Ni = ya(Ni, t, i, a, c, d), !0;
      case "mouseover":
        return Oi = ya(Oi, t, i, a, c, d), !0;
      case "pointerover":
        var m = d.pointerId;
        return ga.set(m, ya(ga.get(m) || null, t, i, a, c, d)), !0;
      case "gotpointercapture":
        return m = d.pointerId, va.set(m, ya(va.get(m) || null, t, i, a, c, d)), !0;
    }
    return !1;
  }
  function xm(t) {
    var i = _s(t.target);
    if (i !== null) {
      var a = ht(i);
      if (a !== null) {
        if (i = a.tag, i === 13) {
          if (i = ut(a), i !== null) {
            t.blockedOn = i, ym(t.priority, function() {
              gm(a);
            });
            return;
          }
        } else if (i === 3 && a.stateNode.current.memoizedState.isDehydrated) {
          t.blockedOn = a.tag === 3 ? a.stateNode.containerInfo : null;
          return;
        }
      }
    }
    t.blockedOn = null;
  }
  function su(t) {
    if (t.blockedOn !== null) return !1;
    for (var i = t.targetContainers; 0 < i.length; ) {
      var a = Uf(t.domEventName, t.eventSystemFlags, i[0], t.nativeEvent);
      if (a === null) {
        a = t.nativeEvent;
        var c = new a.constructor(a.type, a);
        He = c, a.target.dispatchEvent(c), He = null;
      } else return i = Da(a), i !== null && $f(i), t.blockedOn = a, !1;
      i.shift();
    }
    return !0;
  }
  function wm(t, i, a) {
    su(t) && a.delete(i);
  }
  function v2() {
    Bf = !1, Fi !== null && su(Fi) && (Fi = null), Ni !== null && su(Ni) && (Ni = null), Oi !== null && su(Oi) && (Oi = null), ga.forEach(wm), va.forEach(wm);
  }
  function _a(t, i) {
    t.blockedOn === i && (t.blockedOn = null, Bf || (Bf = !0, e.unstable_scheduleCallback(e.unstable_NormalPriority, v2)));
  }
  function xa(t) {
    function i(d) {
      return _a(d, t);
    }
    if (0 < iu.length) {
      _a(iu[0], t);
      for (var a = 1; a < iu.length; a++) {
        var c = iu[a];
        c.blockedOn === t && (c.blockedOn = null);
      }
    }
    for (Fi !== null && _a(Fi, t), Ni !== null && _a(Ni, t), Oi !== null && _a(Oi, t), ga.forEach(i), va.forEach(i), a = 0; a < Ii.length; a++) c = Ii[a], c.blockedOn === t && (c.blockedOn = null);
    for (; 0 < Ii.length && (a = Ii[0], a.blockedOn === null); ) xm(a), a.blockedOn === null && Ii.shift();
  }
  var ro = P.ReactCurrentBatchConfig, ou = !0;
  function y2(t, i, a, c) {
    var d = Nt, m = ro.transition;
    ro.transition = null;
    try {
      Nt = 1, Vf(t, i, a, c);
    } finally {
      Nt = d, ro.transition = m;
    }
  }
  function _2(t, i, a, c) {
    var d = Nt, m = ro.transition;
    ro.transition = null;
    try {
      Nt = 4, Vf(t, i, a, c);
    } finally {
      Nt = d, ro.transition = m;
    }
  }
  function Vf(t, i, a, c) {
    if (ou) {
      var d = Uf(t, i, a, c);
      if (d === null) od(t, i, c, au, a), _m(t, c);
      else if (g2(d, t, i, a, c)) c.stopPropagation();
      else if (_m(t, c), i & 4 && -1 < m2.indexOf(t)) {
        for (; d !== null; ) {
          var m = Da(d);
          if (m !== null && mm(m), m = Uf(t, i, a, c), m === null && od(t, i, c, au, a), m === d) break;
          d = m;
        }
        d !== null && c.stopPropagation();
      } else od(t, i, c, null, a);
    }
  }
  var au = null;
  function Uf(t, i, a, c) {
    if (au = null, t = Pe(c), t = _s(t), t !== null) if (i = ht(t), i === null) t = null;
    else if (a = i.tag, a === 13) {
      if (t = ut(i), t !== null) return t;
      t = null;
    } else if (a === 3) {
      if (i.stateNode.current.memoizedState.isDehydrated) return i.tag === 3 ? i.stateNode.containerInfo : null;
      t = null;
    } else i !== t && (t = null);
    return au = t, null;
  }
  function Sm(t) {
    switch (t) {
      case "cancel":
      case "click":
      case "close":
      case "contextmenu":
      case "copy":
      case "cut":
      case "auxclick":
      case "dblclick":
      case "dragend":
      case "dragstart":
      case "drop":
      case "focusin":
      case "focusout":
      case "input":
      case "invalid":
      case "keydown":
      case "keypress":
      case "keyup":
      case "mousedown":
      case "mouseup":
      case "paste":
      case "pause":
      case "play":
      case "pointercancel":
      case "pointerdown":
      case "pointerup":
      case "ratechange":
      case "reset":
      case "resize":
      case "seeked":
      case "submit":
      case "touchcancel":
      case "touchend":
      case "touchstart":
      case "volumechange":
      case "change":
      case "selectionchange":
      case "textInput":
      case "compositionstart":
      case "compositionend":
      case "compositionupdate":
      case "beforeblur":
      case "afterblur":
      case "beforeinput":
      case "blur":
      case "fullscreenchange":
      case "focus":
      case "hashchange":
      case "popstate":
      case "select":
      case "selectstart":
        return 1;
      case "drag":
      case "dragenter":
      case "dragexit":
      case "dragleave":
      case "dragover":
      case "mousemove":
      case "mouseout":
      case "mouseover":
      case "pointermove":
      case "pointerout":
      case "pointerover":
      case "scroll":
      case "toggle":
      case "touchmove":
      case "wheel":
      case "mouseenter":
      case "mouseleave":
      case "pointerenter":
      case "pointerleave":
        return 4;
      case "message":
        switch (jt()) {
          case rn:
            return 1;
          case Yr:
            return 4;
          case Xr:
          case Sr:
            return 16;
          case bn:
            return 536870912;
          default:
            return 16;
        }
      default:
        return 16;
    }
  }
  var ji = null, Wf = null, lu = null;
  function km() {
    if (lu) return lu;
    var t, i = Wf, a = i.length, c, d = "value" in ji ? ji.value : ji.textContent, m = d.length;
    for (t = 0; t < a && i[t] === d[t]; t++) ;
    var x = a - t;
    for (c = 1; c <= x && i[a - c] === d[m - c]; c++) ;
    return lu = d.slice(t, 1 < c ? 1 - c : void 0);
  }
  function uu(t) {
    var i = t.keyCode;
    return "charCode" in t ? (t = t.charCode, t === 0 && i === 13 && (t = 13)) : t = i, t === 10 && (t = 13), 32 <= t || t === 13 ? t : 0;
  }
  function cu() {
    return !0;
  }
  function Em() {
    return !1;
  }
  function ar(t) {
    function i(a, c, d, m, x) {
      this._reactName = a, this._targetInst = d, this.type = c, this.nativeEvent = m, this.target = x, this.currentTarget = null;
      for (var V in t) t.hasOwnProperty(V) && (a = t[V], this[V] = a ? a(m) : m[V]);
      return this.isDefaultPrevented = (m.defaultPrevented != null ? m.defaultPrevented : m.returnValue === !1) ? cu : Em, this.isPropagationStopped = Em, this;
    }
    return k(i.prototype, { preventDefault: function() {
      this.defaultPrevented = !0;
      var a = this.nativeEvent;
      a && (a.preventDefault ? a.preventDefault() : typeof a.returnValue != "unknown" && (a.returnValue = !1), this.isDefaultPrevented = cu);
    }, stopPropagation: function() {
      var a = this.nativeEvent;
      a && (a.stopPropagation ? a.stopPropagation() : typeof a.cancelBubble != "unknown" && (a.cancelBubble = !0), this.isPropagationStopped = cu);
    }, persist: function() {
    }, isPersistent: cu }), i;
  }
  var io = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(t) {
    return t.timeStamp || Date.now();
  }, defaultPrevented: 0, isTrusted: 0 }, Hf = ar(io), wa = k({}, io, { view: 0, detail: 0 }), x2 = ar(wa), Yf, Xf, Sa, fu = k({}, wa, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: qf, button: 0, buttons: 0, relatedTarget: function(t) {
    return t.relatedTarget === void 0 ? t.fromElement === t.srcElement ? t.toElement : t.fromElement : t.relatedTarget;
  }, movementX: function(t) {
    return "movementX" in t ? t.movementX : (t !== Sa && (Sa && t.type === "mousemove" ? (Yf = t.screenX - Sa.screenX, Xf = t.screenY - Sa.screenY) : Xf = Yf = 0, Sa = t), Yf);
  }, movementY: function(t) {
    return "movementY" in t ? t.movementY : Xf;
  } }), Tm = ar(fu), w2 = k({}, fu, { dataTransfer: 0 }), S2 = ar(w2), k2 = k({}, wa, { relatedTarget: 0 }), Gf = ar(k2), E2 = k({}, io, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), T2 = ar(E2), M2 = k({}, io, { clipboardData: function(t) {
    return "clipboardData" in t ? t.clipboardData : window.clipboardData;
  } }), b2 = ar(M2), C2 = k({}, io, { data: 0 }), Mm = ar(C2), R2 = {
    Esc: "Escape",
    Spacebar: " ",
    Left: "ArrowLeft",
    Up: "ArrowUp",
    Right: "ArrowRight",
    Down: "ArrowDown",
    Del: "Delete",
    Win: "OS",
    Menu: "ContextMenu",
    Apps: "ContextMenu",
    Scroll: "ScrollLock",
    MozPrintableKey: "Unidentified"
  }, A2 = {
    8: "Backspace",
    9: "Tab",
    12: "Clear",
    13: "Enter",
    16: "Shift",
    17: "Control",
    18: "Alt",
    19: "Pause",
    20: "CapsLock",
    27: "Escape",
    32: " ",
    33: "PageUp",
    34: "PageDown",
    35: "End",
    36: "Home",
    37: "ArrowLeft",
    38: "ArrowUp",
    39: "ArrowRight",
    40: "ArrowDown",
    45: "Insert",
    46: "Delete",
    112: "F1",
    113: "F2",
    114: "F3",
    115: "F4",
    116: "F5",
    117: "F6",
    118: "F7",
    119: "F8",
    120: "F9",
    121: "F10",
    122: "F11",
    123: "F12",
    144: "NumLock",
    145: "ScrollLock",
    224: "Meta"
  }, P2 = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
  function D2(t) {
    var i = this.nativeEvent;
    return i.getModifierState ? i.getModifierState(t) : (t = P2[t]) ? !!i[t] : !1;
  }
  function qf() {
    return D2;
  }
  var L2 = k({}, wa, { key: function(t) {
    if (t.key) {
      var i = R2[t.key] || t.key;
      if (i !== "Unidentified") return i;
    }
    return t.type === "keypress" ? (t = uu(t), t === 13 ? "Enter" : String.fromCharCode(t)) : t.type === "keydown" || t.type === "keyup" ? A2[t.keyCode] || "Unidentified" : "";
  }, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: qf, charCode: function(t) {
    return t.type === "keypress" ? uu(t) : 0;
  }, keyCode: function(t) {
    return t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
  }, which: function(t) {
    return t.type === "keypress" ? uu(t) : t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
  } }), F2 = ar(L2), N2 = k({}, fu, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), bm = ar(N2), O2 = k({}, wa, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: qf }), I2 = ar(O2), j2 = k({}, io, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), z2 = ar(j2), $2 = k({}, fu, {
    deltaX: function(t) {
      return "deltaX" in t ? t.deltaX : "wheelDeltaX" in t ? -t.wheelDeltaX : 0;
    },
    deltaY: function(t) {
      return "deltaY" in t ? t.deltaY : "wheelDeltaY" in t ? -t.wheelDeltaY : "wheelDelta" in t ? -t.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), B2 = ar($2), V2 = [9, 13, 27, 32], Kf = f && "CompositionEvent" in window, ka = null;
  f && "documentMode" in document && (ka = document.documentMode);
  var U2 = f && "TextEvent" in window && !ka, Cm = f && (!Kf || ka && 8 < ka && 11 >= ka), Rm = " ", Am = !1;
  function Pm(t, i) {
    switch (t) {
      case "keyup":
        return V2.indexOf(i.keyCode) !== -1;
      case "keydown":
        return i.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function Dm(t) {
    return t = t.detail, typeof t == "object" && "data" in t ? t.data : null;
  }
  var so = !1;
  function W2(t, i) {
    switch (t) {
      case "compositionend":
        return Dm(i);
      case "keypress":
        return i.which !== 32 ? null : (Am = !0, Rm);
      case "textInput":
        return t = i.data, t === Rm && Am ? null : t;
      default:
        return null;
    }
  }
  function H2(t, i) {
    if (so) return t === "compositionend" || !Kf && Pm(t, i) ? (t = km(), lu = Wf = ji = null, so = !1, t) : null;
    switch (t) {
      case "paste":
        return null;
      case "keypress":
        if (!(i.ctrlKey || i.altKey || i.metaKey) || i.ctrlKey && i.altKey) {
          if (i.char && 1 < i.char.length) return i.char;
          if (i.which) return String.fromCharCode(i.which);
        }
        return null;
      case "compositionend":
        return Cm && i.locale !== "ko" ? null : i.data;
      default:
        return null;
    }
  }
  var Y2 = { color: !0, date: !0, datetime: !0, "datetime-local": !0, email: !0, month: !0, number: !0, password: !0, range: !0, search: !0, tel: !0, text: !0, time: !0, url: !0, week: !0 };
  function Lm(t) {
    var i = t && t.nodeName && t.nodeName.toLowerCase();
    return i === "input" ? !!Y2[t.type] : i === "textarea";
  }
  function Fm(t, i, a, c) {
    wt(c), i = gu(i, "onChange"), 0 < i.length && (a = new Hf("onChange", "change", null, a, c), t.push({ event: a, listeners: i }));
  }
  var Ea = null, Ta = null;
  function X2(t) {
    Zm(t, 0);
  }
  function du(t) {
    var i = co(t);
    if (me(i)) return t;
  }
  function G2(t, i) {
    if (t === "change") return i;
  }
  var Nm = !1;
  if (f) {
    var Qf;
    if (f) {
      var Zf = "oninput" in document;
      if (!Zf) {
        var Om = document.createElement("div");
        Om.setAttribute("oninput", "return;"), Zf = typeof Om.oninput == "function";
      }
      Qf = Zf;
    } else Qf = !1;
    Nm = Qf && (!document.documentMode || 9 < document.documentMode);
  }
  function Im() {
    Ea && (Ea.detachEvent("onpropertychange", jm), Ta = Ea = null);
  }
  function jm(t) {
    if (t.propertyName === "value" && du(Ta)) {
      var i = [];
      Fm(i, Ta, t, Pe(t)), Qe(X2, i);
    }
  }
  function q2(t, i, a) {
    t === "focusin" ? (Im(), Ea = i, Ta = a, Ea.attachEvent("onpropertychange", jm)) : t === "focusout" && Im();
  }
  function K2(t) {
    if (t === "selectionchange" || t === "keyup" || t === "keydown") return du(Ta);
  }
  function Q2(t, i) {
    if (t === "click") return du(i);
  }
  function Z2(t, i) {
    if (t === "input" || t === "change") return du(i);
  }
  function J2(t, i) {
    return t === i && (t !== 0 || 1 / t === 1 / i) || t !== t && i !== i;
  }
  var jr = typeof Object.is == "function" ? Object.is : J2;
  function Ma(t, i) {
    if (jr(t, i)) return !0;
    if (typeof t != "object" || t === null || typeof i != "object" || i === null) return !1;
    var a = Object.keys(t), c = Object.keys(i);
    if (a.length !== c.length) return !1;
    for (c = 0; c < a.length; c++) {
      var d = a[c];
      if (!h.call(i, d) || !jr(t[d], i[d])) return !1;
    }
    return !0;
  }
  function zm(t) {
    for (; t && t.firstChild; ) t = t.firstChild;
    return t;
  }
  function $m(t, i) {
    var a = zm(t);
    t = 0;
    for (var c; a; ) {
      if (a.nodeType === 3) {
        if (c = t + a.textContent.length, t <= i && c >= i) return { node: a, offset: i - t };
        t = c;
      }
      e: {
        for (; a; ) {
          if (a.nextSibling) {
            a = a.nextSibling;
            break e;
          }
          a = a.parentNode;
        }
        a = void 0;
      }
      a = zm(a);
    }
  }
  function Bm(t, i) {
    return t && i ? t === i ? !0 : t && t.nodeType === 3 ? !1 : i && i.nodeType === 3 ? Bm(t, i.parentNode) : "contains" in t ? t.contains(i) : t.compareDocumentPosition ? !!(t.compareDocumentPosition(i) & 16) : !1 : !1;
  }
  function Vm() {
    for (var t = window, i = ve(); i instanceof t.HTMLIFrameElement; ) {
      try {
        var a = typeof i.contentWindow.location.href == "string";
      } catch {
        a = !1;
      }
      if (a) t = i.contentWindow;
      else break;
      i = ve(t.document);
    }
    return i;
  }
  function Jf(t) {
    var i = t && t.nodeName && t.nodeName.toLowerCase();
    return i && (i === "input" && (t.type === "text" || t.type === "search" || t.type === "tel" || t.type === "url" || t.type === "password") || i === "textarea" || t.contentEditable === "true");
  }
  function eS(t) {
    var i = Vm(), a = t.focusedElem, c = t.selectionRange;
    if (i !== a && a && a.ownerDocument && Bm(a.ownerDocument.documentElement, a)) {
      if (c !== null && Jf(a)) {
        if (i = c.start, t = c.end, t === void 0 && (t = i), "selectionStart" in a) a.selectionStart = i, a.selectionEnd = Math.min(t, a.value.length);
        else if (t = (i = a.ownerDocument || document) && i.defaultView || window, t.getSelection) {
          t = t.getSelection();
          var d = a.textContent.length, m = Math.min(c.start, d);
          c = c.end === void 0 ? m : Math.min(c.end, d), !t.extend && m > c && (d = c, c = m, m = d), d = $m(a, m);
          var x = $m(
            a,
            c
          );
          d && x && (t.rangeCount !== 1 || t.anchorNode !== d.node || t.anchorOffset !== d.offset || t.focusNode !== x.node || t.focusOffset !== x.offset) && (i = i.createRange(), i.setStart(d.node, d.offset), t.removeAllRanges(), m > c ? (t.addRange(i), t.extend(x.node, x.offset)) : (i.setEnd(x.node, x.offset), t.addRange(i)));
        }
      }
      for (i = [], t = a; t = t.parentNode; ) t.nodeType === 1 && i.push({ element: t, left: t.scrollLeft, top: t.scrollTop });
      for (typeof a.focus == "function" && a.focus(), a = 0; a < i.length; a++) t = i[a], t.element.scrollLeft = t.left, t.element.scrollTop = t.top;
    }
  }
  var tS = f && "documentMode" in document && 11 >= document.documentMode, oo = null, ed = null, ba = null, td = !1;
  function Um(t, i, a) {
    var c = a.window === a ? a.document : a.nodeType === 9 ? a : a.ownerDocument;
    td || oo == null || oo !== ve(c) || (c = oo, "selectionStart" in c && Jf(c) ? c = { start: c.selectionStart, end: c.selectionEnd } : (c = (c.ownerDocument && c.ownerDocument.defaultView || window).getSelection(), c = { anchorNode: c.anchorNode, anchorOffset: c.anchorOffset, focusNode: c.focusNode, focusOffset: c.focusOffset }), ba && Ma(ba, c) || (ba = c, c = gu(ed, "onSelect"), 0 < c.length && (i = new Hf("onSelect", "select", null, i, a), t.push({ event: i, listeners: c }), i.target = oo)));
  }
  function hu(t, i) {
    var a = {};
    return a[t.toLowerCase()] = i.toLowerCase(), a["Webkit" + t] = "webkit" + i, a["Moz" + t] = "moz" + i, a;
  }
  var ao = { animationend: hu("Animation", "AnimationEnd"), animationiteration: hu("Animation", "AnimationIteration"), animationstart: hu("Animation", "AnimationStart"), transitionend: hu("Transition", "TransitionEnd") }, nd = {}, Wm = {};
  f && (Wm = document.createElement("div").style, "AnimationEvent" in window || (delete ao.animationend.animation, delete ao.animationiteration.animation, delete ao.animationstart.animation), "TransitionEvent" in window || delete ao.transitionend.transition);
  function pu(t) {
    if (nd[t]) return nd[t];
    if (!ao[t]) return t;
    var i = ao[t], a;
    for (a in i) if (i.hasOwnProperty(a) && a in Wm) return nd[t] = i[a];
    return t;
  }
  var Hm = pu("animationend"), Ym = pu("animationiteration"), Xm = pu("animationstart"), Gm = pu("transitionend"), qm = /* @__PURE__ */ new Map(), Km = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
  function zi(t, i) {
    qm.set(t, i), l(i, [t]);
  }
  for (var rd = 0; rd < Km.length; rd++) {
    var id = Km[rd], nS = id.toLowerCase(), rS = id[0].toUpperCase() + id.slice(1);
    zi(nS, "on" + rS);
  }
  zi(Hm, "onAnimationEnd"), zi(Ym, "onAnimationIteration"), zi(Xm, "onAnimationStart"), zi("dblclick", "onDoubleClick"), zi("focusin", "onFocus"), zi("focusout", "onBlur"), zi(Gm, "onTransitionEnd"), u("onMouseEnter", ["mouseout", "mouseover"]), u("onMouseLeave", ["mouseout", "mouseover"]), u("onPointerEnter", ["pointerout", "pointerover"]), u("onPointerLeave", ["pointerout", "pointerover"]), l("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), l("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), l("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]), l("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), l("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), l("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
  var Ca = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), iS = new Set("cancel close invalid load scroll toggle".split(" ").concat(Ca));
  function Qm(t, i, a) {
    var c = t.type || "unknown-event";
    t.currentTarget = a, Xe(c, i, void 0, t), t.currentTarget = null;
  }
  function Zm(t, i) {
    i = (i & 4) !== 0;
    for (var a = 0; a < t.length; a++) {
      var c = t[a], d = c.event;
      c = c.listeners;
      e: {
        var m = void 0;
        if (i) for (var x = c.length - 1; 0 <= x; x--) {
          var V = c[x], J = V.instance, xe = V.currentTarget;
          if (V = V.listener, J !== m && d.isPropagationStopped()) break e;
          Qm(d, V, xe), m = J;
        }
        else for (x = 0; x < c.length; x++) {
          if (V = c[x], J = V.instance, xe = V.currentTarget, V = V.listener, J !== m && d.isPropagationStopped()) break e;
          Qm(d, V, xe), m = J;
        }
      }
    }
    if (vt) throw t = pt, vt = !1, pt = null, t;
  }
  function Ut(t, i) {
    var a = i[dd];
    a === void 0 && (a = i[dd] = /* @__PURE__ */ new Set());
    var c = t + "__bubble";
    a.has(c) || (Jm(i, t, 2, !1), a.add(c));
  }
  function sd(t, i, a) {
    var c = 0;
    i && (c |= 4), Jm(a, t, c, i);
  }
  var mu = "_reactListening" + Math.random().toString(36).slice(2);
  function Ra(t) {
    if (!t[mu]) {
      t[mu] = !0, s.forEach(function(a) {
        a !== "selectionchange" && (iS.has(a) || sd(a, !1, t), sd(a, !0, t));
      });
      var i = t.nodeType === 9 ? t : t.ownerDocument;
      i === null || i[mu] || (i[mu] = !0, sd("selectionchange", !1, i));
    }
  }
  function Jm(t, i, a, c) {
    switch (Sm(i)) {
      case 1:
        var d = y2;
        break;
      case 4:
        d = _2;
        break;
      default:
        d = Vf;
    }
    a = d.bind(null, i, a, t), d = void 0, !je || i !== "touchstart" && i !== "touchmove" && i !== "wheel" || (d = !0), c ? d !== void 0 ? t.addEventListener(i, a, { capture: !0, passive: d }) : t.addEventListener(i, a, !0) : d !== void 0 ? t.addEventListener(i, a, { passive: d }) : t.addEventListener(i, a, !1);
  }
  function od(t, i, a, c, d) {
    var m = c;
    if ((i & 1) === 0 && (i & 2) === 0 && c !== null) e: for (; ; ) {
      if (c === null) return;
      var x = c.tag;
      if (x === 3 || x === 4) {
        var V = c.stateNode.containerInfo;
        if (V === d || V.nodeType === 8 && V.parentNode === d) break;
        if (x === 4) for (x = c.return; x !== null; ) {
          var J = x.tag;
          if ((J === 3 || J === 4) && (J = x.stateNode.containerInfo, J === d || J.nodeType === 8 && J.parentNode === d)) return;
          x = x.return;
        }
        for (; V !== null; ) {
          if (x = _s(V), x === null) return;
          if (J = x.tag, J === 5 || J === 6) {
            c = m = x;
            continue e;
          }
          V = V.parentNode;
        }
      }
      c = c.return;
    }
    Qe(function() {
      var xe = m, Le = Pe(a), Fe = [];
      e: {
        var De = qm.get(t);
        if (De !== void 0) {
          var Ge = Hf, et = t;
          switch (t) {
            case "keypress":
              if (uu(a) === 0) break e;
            case "keydown":
            case "keyup":
              Ge = F2;
              break;
            case "focusin":
              et = "focus", Ge = Gf;
              break;
            case "focusout":
              et = "blur", Ge = Gf;
              break;
            case "beforeblur":
            case "afterblur":
              Ge = Gf;
              break;
            case "click":
              if (a.button === 2) break e;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              Ge = Tm;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              Ge = S2;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              Ge = I2;
              break;
            case Hm:
            case Ym:
            case Xm:
              Ge = T2;
              break;
            case Gm:
              Ge = z2;
              break;
            case "scroll":
              Ge = x2;
              break;
            case "wheel":
              Ge = B2;
              break;
            case "copy":
            case "cut":
            case "paste":
              Ge = b2;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              Ge = bm;
          }
          var nt = (i & 4) !== 0, en = !nt && t === "scroll", he = nt ? De !== null ? De + "Capture" : null : De;
          nt = [];
          for (var se = xe, ye; se !== null; ) {
            ye = se;
            var ze = ye.stateNode;
            if (ye.tag === 5 && ze !== null && (ye = ze, he !== null && (ze = lt(se, he), ze != null && nt.push(Aa(se, ze, ye)))), en) break;
            se = se.return;
          }
          0 < nt.length && (De = new Ge(De, et, null, a, Le), Fe.push({ event: De, listeners: nt }));
        }
      }
      if ((i & 7) === 0) {
        e: {
          if (De = t === "mouseover" || t === "pointerover", Ge = t === "mouseout" || t === "pointerout", De && a !== He && (et = a.relatedTarget || a.fromElement) && (_s(et) || et[fi])) break e;
          if ((Ge || De) && (De = Le.window === Le ? Le : (De = Le.ownerDocument) ? De.defaultView || De.parentWindow : window, Ge ? (et = a.relatedTarget || a.toElement, Ge = xe, et = et ? _s(et) : null, et !== null && (en = ht(et), et !== en || et.tag !== 5 && et.tag !== 6) && (et = null)) : (Ge = null, et = xe), Ge !== et)) {
            if (nt = Tm, ze = "onMouseLeave", he = "onMouseEnter", se = "mouse", (t === "pointerout" || t === "pointerover") && (nt = bm, ze = "onPointerLeave", he = "onPointerEnter", se = "pointer"), en = Ge == null ? De : co(Ge), ye = et == null ? De : co(et), De = new nt(ze, se + "leave", Ge, a, Le), De.target = en, De.relatedTarget = ye, ze = null, _s(Le) === xe && (nt = new nt(he, se + "enter", et, a, Le), nt.target = ye, nt.relatedTarget = en, ze = nt), en = ze, Ge && et) t: {
              for (nt = Ge, he = et, se = 0, ye = nt; ye; ye = lo(ye)) se++;
              for (ye = 0, ze = he; ze; ze = lo(ze)) ye++;
              for (; 0 < se - ye; ) nt = lo(nt), se--;
              for (; 0 < ye - se; ) he = lo(he), ye--;
              for (; se--; ) {
                if (nt === he || he !== null && nt === he.alternate) break t;
                nt = lo(nt), he = lo(he);
              }
              nt = null;
            }
            else nt = null;
            Ge !== null && eg(Fe, De, Ge, nt, !1), et !== null && en !== null && eg(Fe, en, et, nt, !0);
          }
        }
        e: {
          if (De = xe ? co(xe) : window, Ge = De.nodeName && De.nodeName.toLowerCase(), Ge === "select" || Ge === "input" && De.type === "file") var st = G2;
          else if (Lm(De)) if (Nm) st = Z2;
          else {
            st = K2;
            var ct = q2;
          }
          else (Ge = De.nodeName) && Ge.toLowerCase() === "input" && (De.type === "checkbox" || De.type === "radio") && (st = Q2);
          if (st && (st = st(t, xe))) {
            Fm(Fe, st, a, Le);
            break e;
          }
          ct && ct(t, De, xe), t === "focusout" && (ct = De._wrapperState) && ct.controlled && De.type === "number" && X(De, "number", De.value);
        }
        switch (ct = xe ? co(xe) : window, t) {
          case "focusin":
            (Lm(ct) || ct.contentEditable === "true") && (oo = ct, ed = xe, ba = null);
            break;
          case "focusout":
            ba = ed = oo = null;
            break;
          case "mousedown":
            td = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            td = !1, Um(Fe, a, Le);
            break;
          case "selectionchange":
            if (tS) break;
          case "keydown":
          case "keyup":
            Um(Fe, a, Le);
        }
        var ft;
        if (Kf) e: {
          switch (t) {
            case "compositionstart":
              var mt = "onCompositionStart";
              break e;
            case "compositionend":
              mt = "onCompositionEnd";
              break e;
            case "compositionupdate":
              mt = "onCompositionUpdate";
              break e;
          }
          mt = void 0;
        }
        else so ? Pm(t, a) && (mt = "onCompositionEnd") : t === "keydown" && a.keyCode === 229 && (mt = "onCompositionStart");
        mt && (Cm && a.locale !== "ko" && (so || mt !== "onCompositionStart" ? mt === "onCompositionEnd" && so && (ft = km()) : (ji = Le, Wf = "value" in ji ? ji.value : ji.textContent, so = !0)), ct = gu(xe, mt), 0 < ct.length && (mt = new Mm(mt, t, null, a, Le), Fe.push({ event: mt, listeners: ct }), ft ? mt.data = ft : (ft = Dm(a), ft !== null && (mt.data = ft)))), (ft = U2 ? W2(t, a) : H2(t, a)) && (xe = gu(xe, "onBeforeInput"), 0 < xe.length && (Le = new Mm("onBeforeInput", "beforeinput", null, a, Le), Fe.push({ event: Le, listeners: xe }), Le.data = ft));
      }
      Zm(Fe, i);
    });
  }
  function Aa(t, i, a) {
    return { instance: t, listener: i, currentTarget: a };
  }
  function gu(t, i) {
    for (var a = i + "Capture", c = []; t !== null; ) {
      var d = t, m = d.stateNode;
      d.tag === 5 && m !== null && (d = m, m = lt(t, a), m != null && c.unshift(Aa(t, m, d)), m = lt(t, i), m != null && c.push(Aa(t, m, d))), t = t.return;
    }
    return c;
  }
  function lo(t) {
    if (t === null) return null;
    do
      t = t.return;
    while (t && t.tag !== 5);
    return t || null;
  }
  function eg(t, i, a, c, d) {
    for (var m = i._reactName, x = []; a !== null && a !== c; ) {
      var V = a, J = V.alternate, xe = V.stateNode;
      if (J !== null && J === c) break;
      V.tag === 5 && xe !== null && (V = xe, d ? (J = lt(a, m), J != null && x.unshift(Aa(a, J, V))) : d || (J = lt(a, m), J != null && x.push(Aa(a, J, V)))), a = a.return;
    }
    x.length !== 0 && t.push({ event: i, listeners: x });
  }
  var sS = /\r\n?/g, oS = /\u0000|\uFFFD/g;
  function tg(t) {
    return (typeof t == "string" ? t : "" + t).replace(sS, `
`).replace(oS, "");
  }
  function vu(t, i, a) {
    if (i = tg(i), tg(t) !== i && a) throw Error(n(425));
  }
  function yu() {
  }
  var ad = null, ld = null;
  function ud(t, i) {
    return t === "textarea" || t === "noscript" || typeof i.children == "string" || typeof i.children == "number" || typeof i.dangerouslySetInnerHTML == "object" && i.dangerouslySetInnerHTML !== null && i.dangerouslySetInnerHTML.__html != null;
  }
  var cd = typeof setTimeout == "function" ? setTimeout : void 0, aS = typeof clearTimeout == "function" ? clearTimeout : void 0, ng = typeof Promise == "function" ? Promise : void 0, lS = typeof queueMicrotask == "function" ? queueMicrotask : typeof ng < "u" ? function(t) {
    return ng.resolve(null).then(t).catch(uS);
  } : cd;
  function uS(t) {
    setTimeout(function() {
      throw t;
    });
  }
  function fd(t, i) {
    var a = i, c = 0;
    do {
      var d = a.nextSibling;
      if (t.removeChild(a), d && d.nodeType === 8) if (a = d.data, a === "/$") {
        if (c === 0) {
          t.removeChild(d), xa(i);
          return;
        }
        c--;
      } else a !== "$" && a !== "$?" && a !== "$!" || c++;
      a = d;
    } while (a);
    xa(i);
  }
  function $i(t) {
    for (; t != null; t = t.nextSibling) {
      var i = t.nodeType;
      if (i === 1 || i === 3) break;
      if (i === 8) {
        if (i = t.data, i === "$" || i === "$!" || i === "$?") break;
        if (i === "/$") return null;
      }
    }
    return t;
  }
  function rg(t) {
    t = t.previousSibling;
    for (var i = 0; t; ) {
      if (t.nodeType === 8) {
        var a = t.data;
        if (a === "$" || a === "$!" || a === "$?") {
          if (i === 0) return t;
          i--;
        } else a === "/$" && i++;
      }
      t = t.previousSibling;
    }
    return null;
  }
  var uo = Math.random().toString(36).slice(2), Kr = "__reactFiber$" + uo, Pa = "__reactProps$" + uo, fi = "__reactContainer$" + uo, dd = "__reactEvents$" + uo, cS = "__reactListeners$" + uo, fS = "__reactHandles$" + uo;
  function _s(t) {
    var i = t[Kr];
    if (i) return i;
    for (var a = t.parentNode; a; ) {
      if (i = a[fi] || a[Kr]) {
        if (a = i.alternate, i.child !== null || a !== null && a.child !== null) for (t = rg(t); t !== null; ) {
          if (a = t[Kr]) return a;
          t = rg(t);
        }
        return i;
      }
      t = a, a = t.parentNode;
    }
    return null;
  }
  function Da(t) {
    return t = t[Kr] || t[fi], !t || t.tag !== 5 && t.tag !== 6 && t.tag !== 13 && t.tag !== 3 ? null : t;
  }
  function co(t) {
    if (t.tag === 5 || t.tag === 6) return t.stateNode;
    throw Error(n(33));
  }
  function _u(t) {
    return t[Pa] || null;
  }
  var hd = [], fo = -1;
  function Bi(t) {
    return { current: t };
  }
  function Wt(t) {
    0 > fo || (t.current = hd[fo], hd[fo] = null, fo--);
  }
  function Vt(t, i) {
    fo++, hd[fo] = t.current, t.current = i;
  }
  var Vi = {}, Cn = Bi(Vi), Xn = Bi(!1), xs = Vi;
  function ho(t, i) {
    var a = t.type.contextTypes;
    if (!a) return Vi;
    var c = t.stateNode;
    if (c && c.__reactInternalMemoizedUnmaskedChildContext === i) return c.__reactInternalMemoizedMaskedChildContext;
    var d = {}, m;
    for (m in a) d[m] = i[m];
    return c && (t = t.stateNode, t.__reactInternalMemoizedUnmaskedChildContext = i, t.__reactInternalMemoizedMaskedChildContext = d), d;
  }
  function Gn(t) {
    return t = t.childContextTypes, t != null;
  }
  function xu() {
    Wt(Xn), Wt(Cn);
  }
  function ig(t, i, a) {
    if (Cn.current !== Vi) throw Error(n(168));
    Vt(Cn, i), Vt(Xn, a);
  }
  function sg(t, i, a) {
    var c = t.stateNode;
    if (i = i.childContextTypes, typeof c.getChildContext != "function") return a;
    c = c.getChildContext();
    for (var d in c) if (!(d in i)) throw Error(n(108, D(t) || "Unknown", d));
    return k({}, a, c);
  }
  function wu(t) {
    return t = (t = t.stateNode) && t.__reactInternalMemoizedMergedChildContext || Vi, xs = Cn.current, Vt(Cn, t), Vt(Xn, Xn.current), !0;
  }
  function og(t, i, a) {
    var c = t.stateNode;
    if (!c) throw Error(n(169));
    a ? (t = sg(t, i, xs), c.__reactInternalMemoizedMergedChildContext = t, Wt(Xn), Wt(Cn), Vt(Cn, t)) : Wt(Xn), Vt(Xn, a);
  }
  var di = null, Su = !1, pd = !1;
  function ag(t) {
    di === null ? di = [t] : di.push(t);
  }
  function dS(t) {
    Su = !0, ag(t);
  }
  function Ui() {
    if (!pd && di !== null) {
      pd = !0;
      var t = 0, i = Nt;
      try {
        var a = di;
        for (Nt = 1; t < a.length; t++) {
          var c = a[t];
          do
            c = c(!0);
          while (c !== null);
        }
        di = null, Su = !1;
      } catch (d) {
        throw di !== null && (di = di.slice(t + 1)), It(rn, Ui), d;
      } finally {
        Nt = i, pd = !1;
      }
    }
    return null;
  }
  var po = [], mo = 0, ku = null, Eu = 0, kr = [], Er = 0, ws = null, hi = 1, pi = "";
  function Ss(t, i) {
    po[mo++] = Eu, po[mo++] = ku, ku = t, Eu = i;
  }
  function lg(t, i, a) {
    kr[Er++] = hi, kr[Er++] = pi, kr[Er++] = ws, ws = t;
    var c = hi;
    t = pi;
    var d = 32 - Ir(c) - 1;
    c &= ~(1 << d), a += 1;
    var m = 32 - Ir(i) + d;
    if (30 < m) {
      var x = d - d % 5;
      m = (c & (1 << x) - 1).toString(32), c >>= x, d -= x, hi = 1 << 32 - Ir(i) + d | a << d | c, pi = m + t;
    } else hi = 1 << m | a << d | c, pi = t;
  }
  function md(t) {
    t.return !== null && (Ss(t, 1), lg(t, 1, 0));
  }
  function gd(t) {
    for (; t === ku; ) ku = po[--mo], po[mo] = null, Eu = po[--mo], po[mo] = null;
    for (; t === ws; ) ws = kr[--Er], kr[Er] = null, pi = kr[--Er], kr[Er] = null, hi = kr[--Er], kr[Er] = null;
  }
  var lr = null, ur = null, Ht = !1, zr = null;
  function ug(t, i) {
    var a = Cr(5, null, null, 0);
    a.elementType = "DELETED", a.stateNode = i, a.return = t, i = t.deletions, i === null ? (t.deletions = [a], t.flags |= 16) : i.push(a);
  }
  function cg(t, i) {
    switch (t.tag) {
      case 5:
        var a = t.type;
        return i = i.nodeType !== 1 || a.toLowerCase() !== i.nodeName.toLowerCase() ? null : i, i !== null ? (t.stateNode = i, lr = t, ur = $i(i.firstChild), !0) : !1;
      case 6:
        return i = t.pendingProps === "" || i.nodeType !== 3 ? null : i, i !== null ? (t.stateNode = i, lr = t, ur = null, !0) : !1;
      case 13:
        return i = i.nodeType !== 8 ? null : i, i !== null ? (a = ws !== null ? { id: hi, overflow: pi } : null, t.memoizedState = { dehydrated: i, treeContext: a, retryLane: 1073741824 }, a = Cr(18, null, null, 0), a.stateNode = i, a.return = t, t.child = a, lr = t, ur = null, !0) : !1;
      default:
        return !1;
    }
  }
  function vd(t) {
    return (t.mode & 1) !== 0 && (t.flags & 128) === 0;
  }
  function yd(t) {
    if (Ht) {
      var i = ur;
      if (i) {
        var a = i;
        if (!cg(t, i)) {
          if (vd(t)) throw Error(n(418));
          i = $i(a.nextSibling);
          var c = lr;
          i && cg(t, i) ? ug(c, a) : (t.flags = t.flags & -4097 | 2, Ht = !1, lr = t);
        }
      } else {
        if (vd(t)) throw Error(n(418));
        t.flags = t.flags & -4097 | 2, Ht = !1, lr = t;
      }
    }
  }
  function fg(t) {
    for (t = t.return; t !== null && t.tag !== 5 && t.tag !== 3 && t.tag !== 13; ) t = t.return;
    lr = t;
  }
  function Tu(t) {
    if (t !== lr) return !1;
    if (!Ht) return fg(t), Ht = !0, !1;
    var i;
    if ((i = t.tag !== 3) && !(i = t.tag !== 5) && (i = t.type, i = i !== "head" && i !== "body" && !ud(t.type, t.memoizedProps)), i && (i = ur)) {
      if (vd(t)) throw dg(), Error(n(418));
      for (; i; ) ug(t, i), i = $i(i.nextSibling);
    }
    if (fg(t), t.tag === 13) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(n(317));
      e: {
        for (t = t.nextSibling, i = 0; t; ) {
          if (t.nodeType === 8) {
            var a = t.data;
            if (a === "/$") {
              if (i === 0) {
                ur = $i(t.nextSibling);
                break e;
              }
              i--;
            } else a !== "$" && a !== "$!" && a !== "$?" || i++;
          }
          t = t.nextSibling;
        }
        ur = null;
      }
    } else ur = lr ? $i(t.stateNode.nextSibling) : null;
    return !0;
  }
  function dg() {
    for (var t = ur; t; ) t = $i(t.nextSibling);
  }
  function go() {
    ur = lr = null, Ht = !1;
  }
  function _d(t) {
    zr === null ? zr = [t] : zr.push(t);
  }
  var hS = P.ReactCurrentBatchConfig;
  function La(t, i, a) {
    if (t = a.ref, t !== null && typeof t != "function" && typeof t != "object") {
      if (a._owner) {
        if (a = a._owner, a) {
          if (a.tag !== 1) throw Error(n(309));
          var c = a.stateNode;
        }
        if (!c) throw Error(n(147, t));
        var d = c, m = "" + t;
        return i !== null && i.ref !== null && typeof i.ref == "function" && i.ref._stringRef === m ? i.ref : (i = function(x) {
          var V = d.refs;
          x === null ? delete V[m] : V[m] = x;
        }, i._stringRef = m, i);
      }
      if (typeof t != "string") throw Error(n(284));
      if (!a._owner) throw Error(n(290, t));
    }
    return t;
  }
  function Mu(t, i) {
    throw t = Object.prototype.toString.call(i), Error(n(31, t === "[object Object]" ? "object with keys {" + Object.keys(i).join(", ") + "}" : t));
  }
  function hg(t) {
    var i = t._init;
    return i(t._payload);
  }
  function pg(t) {
    function i(he, se) {
      if (t) {
        var ye = he.deletions;
        ye === null ? (he.deletions = [se], he.flags |= 16) : ye.push(se);
      }
    }
    function a(he, se) {
      if (!t) return null;
      for (; se !== null; ) i(he, se), se = se.sibling;
      return null;
    }
    function c(he, se) {
      for (he = /* @__PURE__ */ new Map(); se !== null; ) se.key !== null ? he.set(se.key, se) : he.set(se.index, se), se = se.sibling;
      return he;
    }
    function d(he, se) {
      return he = Qi(he, se), he.index = 0, he.sibling = null, he;
    }
    function m(he, se, ye) {
      return he.index = ye, t ? (ye = he.alternate, ye !== null ? (ye = ye.index, ye < se ? (he.flags |= 2, se) : ye) : (he.flags |= 2, se)) : (he.flags |= 1048576, se);
    }
    function x(he) {
      return t && he.alternate === null && (he.flags |= 2), he;
    }
    function V(he, se, ye, ze) {
      return se === null || se.tag !== 6 ? (se = ch(ye, he.mode, ze), se.return = he, se) : (se = d(se, ye), se.return = he, se);
    }
    function J(he, se, ye, ze) {
      var st = ye.type;
      return st === M ? Le(he, se, ye.props.children, ze, ye.key) : se !== null && (se.elementType === st || typeof st == "object" && st !== null && st.$$typeof === oe && hg(st) === se.type) ? (ze = d(se, ye.props), ze.ref = La(he, se, ye), ze.return = he, ze) : (ze = Ku(ye.type, ye.key, ye.props, null, he.mode, ze), ze.ref = La(he, se, ye), ze.return = he, ze);
    }
    function xe(he, se, ye, ze) {
      return se === null || se.tag !== 4 || se.stateNode.containerInfo !== ye.containerInfo || se.stateNode.implementation !== ye.implementation ? (se = fh(ye, he.mode, ze), se.return = he, se) : (se = d(se, ye.children || []), se.return = he, se);
    }
    function Le(he, se, ye, ze, st) {
      return se === null || se.tag !== 7 ? (se = As(ye, he.mode, ze, st), se.return = he, se) : (se = d(se, ye), se.return = he, se);
    }
    function Fe(he, se, ye) {
      if (typeof se == "string" && se !== "" || typeof se == "number") return se = ch("" + se, he.mode, ye), se.return = he, se;
      if (typeof se == "object" && se !== null) {
        switch (se.$$typeof) {
          case R:
            return ye = Ku(se.type, se.key, se.props, null, he.mode, ye), ye.ref = La(he, null, se), ye.return = he, ye;
          case C:
            return se = fh(se, he.mode, ye), se.return = he, se;
          case oe:
            var ze = se._init;
            return Fe(he, ze(se._payload), ye);
        }
        if (Z(se) || ie(se)) return se = As(se, he.mode, ye, null), se.return = he, se;
        Mu(he, se);
      }
      return null;
    }
    function De(he, se, ye, ze) {
      var st = se !== null ? se.key : null;
      if (typeof ye == "string" && ye !== "" || typeof ye == "number") return st !== null ? null : V(he, se, "" + ye, ze);
      if (typeof ye == "object" && ye !== null) {
        switch (ye.$$typeof) {
          case R:
            return ye.key === st ? J(he, se, ye, ze) : null;
          case C:
            return ye.key === st ? xe(he, se, ye, ze) : null;
          case oe:
            return st = ye._init, De(
              he,
              se,
              st(ye._payload),
              ze
            );
        }
        if (Z(ye) || ie(ye)) return st !== null ? null : Le(he, se, ye, ze, null);
        Mu(he, ye);
      }
      return null;
    }
    function Ge(he, se, ye, ze, st) {
      if (typeof ze == "string" && ze !== "" || typeof ze == "number") return he = he.get(ye) || null, V(se, he, "" + ze, st);
      if (typeof ze == "object" && ze !== null) {
        switch (ze.$$typeof) {
          case R:
            return he = he.get(ze.key === null ? ye : ze.key) || null, J(se, he, ze, st);
          case C:
            return he = he.get(ze.key === null ? ye : ze.key) || null, xe(se, he, ze, st);
          case oe:
            var ct = ze._init;
            return Ge(he, se, ye, ct(ze._payload), st);
        }
        if (Z(ze) || ie(ze)) return he = he.get(ye) || null, Le(se, he, ze, st, null);
        Mu(se, ze);
      }
      return null;
    }
    function et(he, se, ye, ze) {
      for (var st = null, ct = null, ft = se, mt = se = 0, vn = null; ft !== null && mt < ye.length; mt++) {
        ft.index > mt ? (vn = ft, ft = null) : vn = ft.sibling;
        var Dt = De(he, ft, ye[mt], ze);
        if (Dt === null) {
          ft === null && (ft = vn);
          break;
        }
        t && ft && Dt.alternate === null && i(he, ft), se = m(Dt, se, mt), ct === null ? st = Dt : ct.sibling = Dt, ct = Dt, ft = vn;
      }
      if (mt === ye.length) return a(he, ft), Ht && Ss(he, mt), st;
      if (ft === null) {
        for (; mt < ye.length; mt++) ft = Fe(he, ye[mt], ze), ft !== null && (se = m(ft, se, mt), ct === null ? st = ft : ct.sibling = ft, ct = ft);
        return Ht && Ss(he, mt), st;
      }
      for (ft = c(he, ft); mt < ye.length; mt++) vn = Ge(ft, he, mt, ye[mt], ze), vn !== null && (t && vn.alternate !== null && ft.delete(vn.key === null ? mt : vn.key), se = m(vn, se, mt), ct === null ? st = vn : ct.sibling = vn, ct = vn);
      return t && ft.forEach(function(Zi) {
        return i(he, Zi);
      }), Ht && Ss(he, mt), st;
    }
    function nt(he, se, ye, ze) {
      var st = ie(ye);
      if (typeof st != "function") throw Error(n(150));
      if (ye = st.call(ye), ye == null) throw Error(n(151));
      for (var ct = st = null, ft = se, mt = se = 0, vn = null, Dt = ye.next(); ft !== null && !Dt.done; mt++, Dt = ye.next()) {
        ft.index > mt ? (vn = ft, ft = null) : vn = ft.sibling;
        var Zi = De(he, ft, Dt.value, ze);
        if (Zi === null) {
          ft === null && (ft = vn);
          break;
        }
        t && ft && Zi.alternate === null && i(he, ft), se = m(Zi, se, mt), ct === null ? st = Zi : ct.sibling = Zi, ct = Zi, ft = vn;
      }
      if (Dt.done) return a(
        he,
        ft
      ), Ht && Ss(he, mt), st;
      if (ft === null) {
        for (; !Dt.done; mt++, Dt = ye.next()) Dt = Fe(he, Dt.value, ze), Dt !== null && (se = m(Dt, se, mt), ct === null ? st = Dt : ct.sibling = Dt, ct = Dt);
        return Ht && Ss(he, mt), st;
      }
      for (ft = c(he, ft); !Dt.done; mt++, Dt = ye.next()) Dt = Ge(ft, he, mt, Dt.value, ze), Dt !== null && (t && Dt.alternate !== null && ft.delete(Dt.key === null ? mt : Dt.key), se = m(Dt, se, mt), ct === null ? st = Dt : ct.sibling = Dt, ct = Dt);
      return t && ft.forEach(function(YS) {
        return i(he, YS);
      }), Ht && Ss(he, mt), st;
    }
    function en(he, se, ye, ze) {
      if (typeof ye == "object" && ye !== null && ye.type === M && ye.key === null && (ye = ye.props.children), typeof ye == "object" && ye !== null) {
        switch (ye.$$typeof) {
          case R:
            e: {
              for (var st = ye.key, ct = se; ct !== null; ) {
                if (ct.key === st) {
                  if (st = ye.type, st === M) {
                    if (ct.tag === 7) {
                      a(he, ct.sibling), se = d(ct, ye.props.children), se.return = he, he = se;
                      break e;
                    }
                  } else if (ct.elementType === st || typeof st == "object" && st !== null && st.$$typeof === oe && hg(st) === ct.type) {
                    a(he, ct.sibling), se = d(ct, ye.props), se.ref = La(he, ct, ye), se.return = he, he = se;
                    break e;
                  }
                  a(he, ct);
                  break;
                } else i(he, ct);
                ct = ct.sibling;
              }
              ye.type === M ? (se = As(ye.props.children, he.mode, ze, ye.key), se.return = he, he = se) : (ze = Ku(ye.type, ye.key, ye.props, null, he.mode, ze), ze.ref = La(he, se, ye), ze.return = he, he = ze);
            }
            return x(he);
          case C:
            e: {
              for (ct = ye.key; se !== null; ) {
                if (se.key === ct) if (se.tag === 4 && se.stateNode.containerInfo === ye.containerInfo && se.stateNode.implementation === ye.implementation) {
                  a(he, se.sibling), se = d(se, ye.children || []), se.return = he, he = se;
                  break e;
                } else {
                  a(he, se);
                  break;
                }
                else i(he, se);
                se = se.sibling;
              }
              se = fh(ye, he.mode, ze), se.return = he, he = se;
            }
            return x(he);
          case oe:
            return ct = ye._init, en(he, se, ct(ye._payload), ze);
        }
        if (Z(ye)) return et(he, se, ye, ze);
        if (ie(ye)) return nt(he, se, ye, ze);
        Mu(he, ye);
      }
      return typeof ye == "string" && ye !== "" || typeof ye == "number" ? (ye = "" + ye, se !== null && se.tag === 6 ? (a(he, se.sibling), se = d(se, ye), se.return = he, he = se) : (a(he, se), se = ch(ye, he.mode, ze), se.return = he, he = se), x(he)) : a(he, se);
    }
    return en;
  }
  var vo = pg(!0), mg = pg(!1), bu = Bi(null), Cu = null, yo = null, xd = null;
  function wd() {
    xd = yo = Cu = null;
  }
  function Sd(t) {
    var i = bu.current;
    Wt(bu), t._currentValue = i;
  }
  function kd(t, i, a) {
    for (; t !== null; ) {
      var c = t.alternate;
      if ((t.childLanes & i) !== i ? (t.childLanes |= i, c !== null && (c.childLanes |= i)) : c !== null && (c.childLanes & i) !== i && (c.childLanes |= i), t === a) break;
      t = t.return;
    }
  }
  function _o(t, i) {
    Cu = t, xd = yo = null, t = t.dependencies, t !== null && t.firstContext !== null && ((t.lanes & i) !== 0 && (qn = !0), t.firstContext = null);
  }
  function Tr(t) {
    var i = t._currentValue;
    if (xd !== t) if (t = { context: t, memoizedValue: i, next: null }, yo === null) {
      if (Cu === null) throw Error(n(308));
      yo = t, Cu.dependencies = { lanes: 0, firstContext: t };
    } else yo = yo.next = t;
    return i;
  }
  var ks = null;
  function Ed(t) {
    ks === null ? ks = [t] : ks.push(t);
  }
  function gg(t, i, a, c) {
    var d = i.interleaved;
    return d === null ? (a.next = a, Ed(i)) : (a.next = d.next, d.next = a), i.interleaved = a, mi(t, c);
  }
  function mi(t, i) {
    t.lanes |= i;
    var a = t.alternate;
    for (a !== null && (a.lanes |= i), a = t, t = t.return; t !== null; ) t.childLanes |= i, a = t.alternate, a !== null && (a.childLanes |= i), a = t, t = t.return;
    return a.tag === 3 ? a.stateNode : null;
  }
  var Wi = !1;
  function Td(t) {
    t.updateQueue = { baseState: t.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
  }
  function vg(t, i) {
    t = t.updateQueue, i.updateQueue === t && (i.updateQueue = { baseState: t.baseState, firstBaseUpdate: t.firstBaseUpdate, lastBaseUpdate: t.lastBaseUpdate, shared: t.shared, effects: t.effects });
  }
  function gi(t, i) {
    return { eventTime: t, lane: i, tag: 0, payload: null, callback: null, next: null };
  }
  function Hi(t, i, a) {
    var c = t.updateQueue;
    if (c === null) return null;
    if (c = c.shared, (Rt & 2) !== 0) {
      var d = c.pending;
      return d === null ? i.next = i : (i.next = d.next, d.next = i), c.pending = i, mi(t, a);
    }
    return d = c.interleaved, d === null ? (i.next = i, Ed(c)) : (i.next = d.next, d.next = i), c.interleaved = i, mi(t, a);
  }
  function Ru(t, i, a) {
    if (i = i.updateQueue, i !== null && (i = i.shared, (a & 4194240) !== 0)) {
      var c = i.lanes;
      c &= t.pendingLanes, a |= c, i.lanes = a, zf(t, a);
    }
  }
  function yg(t, i) {
    var a = t.updateQueue, c = t.alternate;
    if (c !== null && (c = c.updateQueue, a === c)) {
      var d = null, m = null;
      if (a = a.firstBaseUpdate, a !== null) {
        do {
          var x = { eventTime: a.eventTime, lane: a.lane, tag: a.tag, payload: a.payload, callback: a.callback, next: null };
          m === null ? d = m = x : m = m.next = x, a = a.next;
        } while (a !== null);
        m === null ? d = m = i : m = m.next = i;
      } else d = m = i;
      a = { baseState: c.baseState, firstBaseUpdate: d, lastBaseUpdate: m, shared: c.shared, effects: c.effects }, t.updateQueue = a;
      return;
    }
    t = a.lastBaseUpdate, t === null ? a.firstBaseUpdate = i : t.next = i, a.lastBaseUpdate = i;
  }
  function Au(t, i, a, c) {
    var d = t.updateQueue;
    Wi = !1;
    var m = d.firstBaseUpdate, x = d.lastBaseUpdate, V = d.shared.pending;
    if (V !== null) {
      d.shared.pending = null;
      var J = V, xe = J.next;
      J.next = null, x === null ? m = xe : x.next = xe, x = J;
      var Le = t.alternate;
      Le !== null && (Le = Le.updateQueue, V = Le.lastBaseUpdate, V !== x && (V === null ? Le.firstBaseUpdate = xe : V.next = xe, Le.lastBaseUpdate = J));
    }
    if (m !== null) {
      var Fe = d.baseState;
      x = 0, Le = xe = J = null, V = m;
      do {
        var De = V.lane, Ge = V.eventTime;
        if ((c & De) === De) {
          Le !== null && (Le = Le.next = {
            eventTime: Ge,
            lane: 0,
            tag: V.tag,
            payload: V.payload,
            callback: V.callback,
            next: null
          });
          e: {
            var et = t, nt = V;
            switch (De = i, Ge = a, nt.tag) {
              case 1:
                if (et = nt.payload, typeof et == "function") {
                  Fe = et.call(Ge, Fe, De);
                  break e;
                }
                Fe = et;
                break e;
              case 3:
                et.flags = et.flags & -65537 | 128;
              case 0:
                if (et = nt.payload, De = typeof et == "function" ? et.call(Ge, Fe, De) : et, De == null) break e;
                Fe = k({}, Fe, De);
                break e;
              case 2:
                Wi = !0;
            }
          }
          V.callback !== null && V.lane !== 0 && (t.flags |= 64, De = d.effects, De === null ? d.effects = [V] : De.push(V));
        } else Ge = { eventTime: Ge, lane: De, tag: V.tag, payload: V.payload, callback: V.callback, next: null }, Le === null ? (xe = Le = Ge, J = Fe) : Le = Le.next = Ge, x |= De;
        if (V = V.next, V === null) {
          if (V = d.shared.pending, V === null) break;
          De = V, V = De.next, De.next = null, d.lastBaseUpdate = De, d.shared.pending = null;
        }
      } while (!0);
      if (Le === null && (J = Fe), d.baseState = J, d.firstBaseUpdate = xe, d.lastBaseUpdate = Le, i = d.shared.interleaved, i !== null) {
        d = i;
        do
          x |= d.lane, d = d.next;
        while (d !== i);
      } else m === null && (d.shared.lanes = 0);
      Ms |= x, t.lanes = x, t.memoizedState = Fe;
    }
  }
  function _g(t, i, a) {
    if (t = i.effects, i.effects = null, t !== null) for (i = 0; i < t.length; i++) {
      var c = t[i], d = c.callback;
      if (d !== null) {
        if (c.callback = null, c = a, typeof d != "function") throw Error(n(191, d));
        d.call(c);
      }
    }
  }
  var Fa = {}, Qr = Bi(Fa), Na = Bi(Fa), Oa = Bi(Fa);
  function Es(t) {
    if (t === Fa) throw Error(n(174));
    return t;
  }
  function Md(t, i) {
    switch (Vt(Oa, i), Vt(Na, t), Vt(Qr, Fa), t = i.nodeType, t) {
      case 9:
      case 11:
        i = (i = i.documentElement) ? i.namespaceURI : Se(null, "");
        break;
      default:
        t = t === 8 ? i.parentNode : i, i = t.namespaceURI || null, t = t.tagName, i = Se(i, t);
    }
    Wt(Qr), Vt(Qr, i);
  }
  function xo() {
    Wt(Qr), Wt(Na), Wt(Oa);
  }
  function xg(t) {
    Es(Oa.current);
    var i = Es(Qr.current), a = Se(i, t.type);
    i !== a && (Vt(Na, t), Vt(Qr, a));
  }
  function bd(t) {
    Na.current === t && (Wt(Qr), Wt(Na));
  }
  var Xt = Bi(0);
  function Pu(t) {
    for (var i = t; i !== null; ) {
      if (i.tag === 13) {
        var a = i.memoizedState;
        if (a !== null && (a = a.dehydrated, a === null || a.data === "$?" || a.data === "$!")) return i;
      } else if (i.tag === 19 && i.memoizedProps.revealOrder !== void 0) {
        if ((i.flags & 128) !== 0) return i;
      } else if (i.child !== null) {
        i.child.return = i, i = i.child;
        continue;
      }
      if (i === t) break;
      for (; i.sibling === null; ) {
        if (i.return === null || i.return === t) return null;
        i = i.return;
      }
      i.sibling.return = i.return, i = i.sibling;
    }
    return null;
  }
  var Cd = [];
  function Rd() {
    for (var t = 0; t < Cd.length; t++) Cd[t]._workInProgressVersionPrimary = null;
    Cd.length = 0;
  }
  var Du = P.ReactCurrentDispatcher, Ad = P.ReactCurrentBatchConfig, Ts = 0, Gt = null, ln = null, mn = null, Lu = !1, Ia = !1, ja = 0, pS = 0;
  function Rn() {
    throw Error(n(321));
  }
  function Pd(t, i) {
    if (i === null) return !1;
    for (var a = 0; a < i.length && a < t.length; a++) if (!jr(t[a], i[a])) return !1;
    return !0;
  }
  function Dd(t, i, a, c, d, m) {
    if (Ts = m, Gt = i, i.memoizedState = null, i.updateQueue = null, i.lanes = 0, Du.current = t === null || t.memoizedState === null ? yS : _S, t = a(c, d), Ia) {
      m = 0;
      do {
        if (Ia = !1, ja = 0, 25 <= m) throw Error(n(301));
        m += 1, mn = ln = null, i.updateQueue = null, Du.current = xS, t = a(c, d);
      } while (Ia);
    }
    if (Du.current = Ou, i = ln !== null && ln.next !== null, Ts = 0, mn = ln = Gt = null, Lu = !1, i) throw Error(n(300));
    return t;
  }
  function Ld() {
    var t = ja !== 0;
    return ja = 0, t;
  }
  function Zr() {
    var t = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
    return mn === null ? Gt.memoizedState = mn = t : mn = mn.next = t, mn;
  }
  function Mr() {
    if (ln === null) {
      var t = Gt.alternate;
      t = t !== null ? t.memoizedState : null;
    } else t = ln.next;
    var i = mn === null ? Gt.memoizedState : mn.next;
    if (i !== null) mn = i, ln = t;
    else {
      if (t === null) throw Error(n(310));
      ln = t, t = { memoizedState: ln.memoizedState, baseState: ln.baseState, baseQueue: ln.baseQueue, queue: ln.queue, next: null }, mn === null ? Gt.memoizedState = mn = t : mn = mn.next = t;
    }
    return mn;
  }
  function za(t, i) {
    return typeof i == "function" ? i(t) : i;
  }
  function Fd(t) {
    var i = Mr(), a = i.queue;
    if (a === null) throw Error(n(311));
    a.lastRenderedReducer = t;
    var c = ln, d = c.baseQueue, m = a.pending;
    if (m !== null) {
      if (d !== null) {
        var x = d.next;
        d.next = m.next, m.next = x;
      }
      c.baseQueue = d = m, a.pending = null;
    }
    if (d !== null) {
      m = d.next, c = c.baseState;
      var V = x = null, J = null, xe = m;
      do {
        var Le = xe.lane;
        if ((Ts & Le) === Le) J !== null && (J = J.next = { lane: 0, action: xe.action, hasEagerState: xe.hasEagerState, eagerState: xe.eagerState, next: null }), c = xe.hasEagerState ? xe.eagerState : t(c, xe.action);
        else {
          var Fe = {
            lane: Le,
            action: xe.action,
            hasEagerState: xe.hasEagerState,
            eagerState: xe.eagerState,
            next: null
          };
          J === null ? (V = J = Fe, x = c) : J = J.next = Fe, Gt.lanes |= Le, Ms |= Le;
        }
        xe = xe.next;
      } while (xe !== null && xe !== m);
      J === null ? x = c : J.next = V, jr(c, i.memoizedState) || (qn = !0), i.memoizedState = c, i.baseState = x, i.baseQueue = J, a.lastRenderedState = c;
    }
    if (t = a.interleaved, t !== null) {
      d = t;
      do
        m = d.lane, Gt.lanes |= m, Ms |= m, d = d.next;
      while (d !== t);
    } else d === null && (a.lanes = 0);
    return [i.memoizedState, a.dispatch];
  }
  function Nd(t) {
    var i = Mr(), a = i.queue;
    if (a === null) throw Error(n(311));
    a.lastRenderedReducer = t;
    var c = a.dispatch, d = a.pending, m = i.memoizedState;
    if (d !== null) {
      a.pending = null;
      var x = d = d.next;
      do
        m = t(m, x.action), x = x.next;
      while (x !== d);
      jr(m, i.memoizedState) || (qn = !0), i.memoizedState = m, i.baseQueue === null && (i.baseState = m), a.lastRenderedState = m;
    }
    return [m, c];
  }
  function wg() {
  }
  function Sg(t, i) {
    var a = Gt, c = Mr(), d = i(), m = !jr(c.memoizedState, d);
    if (m && (c.memoizedState = d, qn = !0), c = c.queue, Od(Tg.bind(null, a, c, t), [t]), c.getSnapshot !== i || m || mn !== null && mn.memoizedState.tag & 1) {
      if (a.flags |= 2048, $a(9, Eg.bind(null, a, c, d, i), void 0, null), gn === null) throw Error(n(349));
      (Ts & 30) !== 0 || kg(a, i, d);
    }
    return d;
  }
  function kg(t, i, a) {
    t.flags |= 16384, t = { getSnapshot: i, value: a }, i = Gt.updateQueue, i === null ? (i = { lastEffect: null, stores: null }, Gt.updateQueue = i, i.stores = [t]) : (a = i.stores, a === null ? i.stores = [t] : a.push(t));
  }
  function Eg(t, i, a, c) {
    i.value = a, i.getSnapshot = c, Mg(i) && bg(t);
  }
  function Tg(t, i, a) {
    return a(function() {
      Mg(i) && bg(t);
    });
  }
  function Mg(t) {
    var i = t.getSnapshot;
    t = t.value;
    try {
      var a = i();
      return !jr(t, a);
    } catch {
      return !0;
    }
  }
  function bg(t) {
    var i = mi(t, 1);
    i !== null && Ur(i, t, 1, -1);
  }
  function Cg(t) {
    var i = Zr();
    return typeof t == "function" && (t = t()), i.memoizedState = i.baseState = t, t = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: za, lastRenderedState: t }, i.queue = t, t = t.dispatch = vS.bind(null, Gt, t), [i.memoizedState, t];
  }
  function $a(t, i, a, c) {
    return t = { tag: t, create: i, destroy: a, deps: c, next: null }, i = Gt.updateQueue, i === null ? (i = { lastEffect: null, stores: null }, Gt.updateQueue = i, i.lastEffect = t.next = t) : (a = i.lastEffect, a === null ? i.lastEffect = t.next = t : (c = a.next, a.next = t, t.next = c, i.lastEffect = t)), t;
  }
  function Rg() {
    return Mr().memoizedState;
  }
  function Fu(t, i, a, c) {
    var d = Zr();
    Gt.flags |= t, d.memoizedState = $a(1 | i, a, void 0, c === void 0 ? null : c);
  }
  function Nu(t, i, a, c) {
    var d = Mr();
    c = c === void 0 ? null : c;
    var m = void 0;
    if (ln !== null) {
      var x = ln.memoizedState;
      if (m = x.destroy, c !== null && Pd(c, x.deps)) {
        d.memoizedState = $a(i, a, m, c);
        return;
      }
    }
    Gt.flags |= t, d.memoizedState = $a(1 | i, a, m, c);
  }
  function Ag(t, i) {
    return Fu(8390656, 8, t, i);
  }
  function Od(t, i) {
    return Nu(2048, 8, t, i);
  }
  function Pg(t, i) {
    return Nu(4, 2, t, i);
  }
  function Dg(t, i) {
    return Nu(4, 4, t, i);
  }
  function Lg(t, i) {
    if (typeof i == "function") return t = t(), i(t), function() {
      i(null);
    };
    if (i != null) return t = t(), i.current = t, function() {
      i.current = null;
    };
  }
  function Fg(t, i, a) {
    return a = a != null ? a.concat([t]) : null, Nu(4, 4, Lg.bind(null, i, t), a);
  }
  function Id() {
  }
  function Ng(t, i) {
    var a = Mr();
    i = i === void 0 ? null : i;
    var c = a.memoizedState;
    return c !== null && i !== null && Pd(i, c[1]) ? c[0] : (a.memoizedState = [t, i], t);
  }
  function Og(t, i) {
    var a = Mr();
    i = i === void 0 ? null : i;
    var c = a.memoizedState;
    return c !== null && i !== null && Pd(i, c[1]) ? c[0] : (t = t(), a.memoizedState = [t, i], t);
  }
  function Ig(t, i, a) {
    return (Ts & 21) === 0 ? (t.baseState && (t.baseState = !1, qn = !0), t.memoizedState = a) : (jr(a, i) || (a = hm(), Gt.lanes |= a, Ms |= a, t.baseState = !0), i);
  }
  function mS(t, i) {
    var a = Nt;
    Nt = a !== 0 && 4 > a ? a : 4, t(!0);
    var c = Ad.transition;
    Ad.transition = {};
    try {
      t(!1), i();
    } finally {
      Nt = a, Ad.transition = c;
    }
  }
  function jg() {
    return Mr().memoizedState;
  }
  function gS(t, i, a) {
    var c = qi(t);
    if (a = { lane: c, action: a, hasEagerState: !1, eagerState: null, next: null }, zg(t)) $g(i, a);
    else if (a = gg(t, i, a, c), a !== null) {
      var d = zn();
      Ur(a, t, c, d), Bg(a, i, c);
    }
  }
  function vS(t, i, a) {
    var c = qi(t), d = { lane: c, action: a, hasEagerState: !1, eagerState: null, next: null };
    if (zg(t)) $g(i, d);
    else {
      var m = t.alternate;
      if (t.lanes === 0 && (m === null || m.lanes === 0) && (m = i.lastRenderedReducer, m !== null)) try {
        var x = i.lastRenderedState, V = m(x, a);
        if (d.hasEagerState = !0, d.eagerState = V, jr(V, x)) {
          var J = i.interleaved;
          J === null ? (d.next = d, Ed(i)) : (d.next = J.next, J.next = d), i.interleaved = d;
          return;
        }
      } catch {
      } finally {
      }
      a = gg(t, i, d, c), a !== null && (d = zn(), Ur(a, t, c, d), Bg(a, i, c));
    }
  }
  function zg(t) {
    var i = t.alternate;
    return t === Gt || i !== null && i === Gt;
  }
  function $g(t, i) {
    Ia = Lu = !0;
    var a = t.pending;
    a === null ? i.next = i : (i.next = a.next, a.next = i), t.pending = i;
  }
  function Bg(t, i, a) {
    if ((a & 4194240) !== 0) {
      var c = i.lanes;
      c &= t.pendingLanes, a |= c, i.lanes = a, zf(t, a);
    }
  }
  var Ou = { readContext: Tr, useCallback: Rn, useContext: Rn, useEffect: Rn, useImperativeHandle: Rn, useInsertionEffect: Rn, useLayoutEffect: Rn, useMemo: Rn, useReducer: Rn, useRef: Rn, useState: Rn, useDebugValue: Rn, useDeferredValue: Rn, useTransition: Rn, useMutableSource: Rn, useSyncExternalStore: Rn, useId: Rn, unstable_isNewReconciler: !1 }, yS = { readContext: Tr, useCallback: function(t, i) {
    return Zr().memoizedState = [t, i === void 0 ? null : i], t;
  }, useContext: Tr, useEffect: Ag, useImperativeHandle: function(t, i, a) {
    return a = a != null ? a.concat([t]) : null, Fu(
      4194308,
      4,
      Lg.bind(null, i, t),
      a
    );
  }, useLayoutEffect: function(t, i) {
    return Fu(4194308, 4, t, i);
  }, useInsertionEffect: function(t, i) {
    return Fu(4, 2, t, i);
  }, useMemo: function(t, i) {
    var a = Zr();
    return i = i === void 0 ? null : i, t = t(), a.memoizedState = [t, i], t;
  }, useReducer: function(t, i, a) {
    var c = Zr();
    return i = a !== void 0 ? a(i) : i, c.memoizedState = c.baseState = i, t = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: t, lastRenderedState: i }, c.queue = t, t = t.dispatch = gS.bind(null, Gt, t), [c.memoizedState, t];
  }, useRef: function(t) {
    var i = Zr();
    return t = { current: t }, i.memoizedState = t;
  }, useState: Cg, useDebugValue: Id, useDeferredValue: function(t) {
    return Zr().memoizedState = t;
  }, useTransition: function() {
    var t = Cg(!1), i = t[0];
    return t = mS.bind(null, t[1]), Zr().memoizedState = t, [i, t];
  }, useMutableSource: function() {
  }, useSyncExternalStore: function(t, i, a) {
    var c = Gt, d = Zr();
    if (Ht) {
      if (a === void 0) throw Error(n(407));
      a = a();
    } else {
      if (a = i(), gn === null) throw Error(n(349));
      (Ts & 30) !== 0 || kg(c, i, a);
    }
    d.memoizedState = a;
    var m = { value: a, getSnapshot: i };
    return d.queue = m, Ag(Tg.bind(
      null,
      c,
      m,
      t
    ), [t]), c.flags |= 2048, $a(9, Eg.bind(null, c, m, a, i), void 0, null), a;
  }, useId: function() {
    var t = Zr(), i = gn.identifierPrefix;
    if (Ht) {
      var a = pi, c = hi;
      a = (c & ~(1 << 32 - Ir(c) - 1)).toString(32) + a, i = ":" + i + "R" + a, a = ja++, 0 < a && (i += "H" + a.toString(32)), i += ":";
    } else a = pS++, i = ":" + i + "r" + a.toString(32) + ":";
    return t.memoizedState = i;
  }, unstable_isNewReconciler: !1 }, _S = {
    readContext: Tr,
    useCallback: Ng,
    useContext: Tr,
    useEffect: Od,
    useImperativeHandle: Fg,
    useInsertionEffect: Pg,
    useLayoutEffect: Dg,
    useMemo: Og,
    useReducer: Fd,
    useRef: Rg,
    useState: function() {
      return Fd(za);
    },
    useDebugValue: Id,
    useDeferredValue: function(t) {
      var i = Mr();
      return Ig(i, ln.memoizedState, t);
    },
    useTransition: function() {
      var t = Fd(za)[0], i = Mr().memoizedState;
      return [t, i];
    },
    useMutableSource: wg,
    useSyncExternalStore: Sg,
    useId: jg,
    unstable_isNewReconciler: !1
  }, xS = { readContext: Tr, useCallback: Ng, useContext: Tr, useEffect: Od, useImperativeHandle: Fg, useInsertionEffect: Pg, useLayoutEffect: Dg, useMemo: Og, useReducer: Nd, useRef: Rg, useState: function() {
    return Nd(za);
  }, useDebugValue: Id, useDeferredValue: function(t) {
    var i = Mr();
    return ln === null ? i.memoizedState = t : Ig(i, ln.memoizedState, t);
  }, useTransition: function() {
    var t = Nd(za)[0], i = Mr().memoizedState;
    return [t, i];
  }, useMutableSource: wg, useSyncExternalStore: Sg, useId: jg, unstable_isNewReconciler: !1 };
  function $r(t, i) {
    if (t && t.defaultProps) {
      i = k({}, i), t = t.defaultProps;
      for (var a in t) i[a] === void 0 && (i[a] = t[a]);
      return i;
    }
    return i;
  }
  function jd(t, i, a, c) {
    i = t.memoizedState, a = a(c, i), a = a == null ? i : k({}, i, a), t.memoizedState = a, t.lanes === 0 && (t.updateQueue.baseState = a);
  }
  var Iu = { isMounted: function(t) {
    return (t = t._reactInternals) ? ht(t) === t : !1;
  }, enqueueSetState: function(t, i, a) {
    t = t._reactInternals;
    var c = zn(), d = qi(t), m = gi(c, d);
    m.payload = i, a != null && (m.callback = a), i = Hi(t, m, d), i !== null && (Ur(i, t, d, c), Ru(i, t, d));
  }, enqueueReplaceState: function(t, i, a) {
    t = t._reactInternals;
    var c = zn(), d = qi(t), m = gi(c, d);
    m.tag = 1, m.payload = i, a != null && (m.callback = a), i = Hi(t, m, d), i !== null && (Ur(i, t, d, c), Ru(i, t, d));
  }, enqueueForceUpdate: function(t, i) {
    t = t._reactInternals;
    var a = zn(), c = qi(t), d = gi(a, c);
    d.tag = 2, i != null && (d.callback = i), i = Hi(t, d, c), i !== null && (Ur(i, t, c, a), Ru(i, t, c));
  } };
  function Vg(t, i, a, c, d, m, x) {
    return t = t.stateNode, typeof t.shouldComponentUpdate == "function" ? t.shouldComponentUpdate(c, m, x) : i.prototype && i.prototype.isPureReactComponent ? !Ma(a, c) || !Ma(d, m) : !0;
  }
  function Ug(t, i, a) {
    var c = !1, d = Vi, m = i.contextType;
    return typeof m == "object" && m !== null ? m = Tr(m) : (d = Gn(i) ? xs : Cn.current, c = i.contextTypes, m = (c = c != null) ? ho(t, d) : Vi), i = new i(a, m), t.memoizedState = i.state !== null && i.state !== void 0 ? i.state : null, i.updater = Iu, t.stateNode = i, i._reactInternals = t, c && (t = t.stateNode, t.__reactInternalMemoizedUnmaskedChildContext = d, t.__reactInternalMemoizedMaskedChildContext = m), i;
  }
  function Wg(t, i, a, c) {
    t = i.state, typeof i.componentWillReceiveProps == "function" && i.componentWillReceiveProps(a, c), typeof i.UNSAFE_componentWillReceiveProps == "function" && i.UNSAFE_componentWillReceiveProps(a, c), i.state !== t && Iu.enqueueReplaceState(i, i.state, null);
  }
  function zd(t, i, a, c) {
    var d = t.stateNode;
    d.props = a, d.state = t.memoizedState, d.refs = {}, Td(t);
    var m = i.contextType;
    typeof m == "object" && m !== null ? d.context = Tr(m) : (m = Gn(i) ? xs : Cn.current, d.context = ho(t, m)), d.state = t.memoizedState, m = i.getDerivedStateFromProps, typeof m == "function" && (jd(t, i, m, a), d.state = t.memoizedState), typeof i.getDerivedStateFromProps == "function" || typeof d.getSnapshotBeforeUpdate == "function" || typeof d.UNSAFE_componentWillMount != "function" && typeof d.componentWillMount != "function" || (i = d.state, typeof d.componentWillMount == "function" && d.componentWillMount(), typeof d.UNSAFE_componentWillMount == "function" && d.UNSAFE_componentWillMount(), i !== d.state && Iu.enqueueReplaceState(d, d.state, null), Au(t, a, d, c), d.state = t.memoizedState), typeof d.componentDidMount == "function" && (t.flags |= 4194308);
  }
  function wo(t, i) {
    try {
      var a = "", c = i;
      do
        a += ne(c), c = c.return;
      while (c);
      var d = a;
    } catch (m) {
      d = `
Error generating stack: ` + m.message + `
` + m.stack;
    }
    return { value: t, source: i, stack: d, digest: null };
  }
  function $d(t, i, a) {
    return { value: t, source: null, stack: a ?? null, digest: i ?? null };
  }
  function Bd(t, i) {
    try {
      console.error(i.value);
    } catch (a) {
      setTimeout(function() {
        throw a;
      });
    }
  }
  var wS = typeof WeakMap == "function" ? WeakMap : Map;
  function Hg(t, i, a) {
    a = gi(-1, a), a.tag = 3, a.payload = { element: null };
    var c = i.value;
    return a.callback = function() {
      Wu || (Wu = !0, nh = c), Bd(t, i);
    }, a;
  }
  function Yg(t, i, a) {
    a = gi(-1, a), a.tag = 3;
    var c = t.type.getDerivedStateFromError;
    if (typeof c == "function") {
      var d = i.value;
      a.payload = function() {
        return c(d);
      }, a.callback = function() {
        Bd(t, i);
      };
    }
    var m = t.stateNode;
    return m !== null && typeof m.componentDidCatch == "function" && (a.callback = function() {
      Bd(t, i), typeof c != "function" && (Xi === null ? Xi = /* @__PURE__ */ new Set([this]) : Xi.add(this));
      var x = i.stack;
      this.componentDidCatch(i.value, { componentStack: x !== null ? x : "" });
    }), a;
  }
  function Xg(t, i, a) {
    var c = t.pingCache;
    if (c === null) {
      c = t.pingCache = new wS();
      var d = /* @__PURE__ */ new Set();
      c.set(i, d);
    } else d = c.get(i), d === void 0 && (d = /* @__PURE__ */ new Set(), c.set(i, d));
    d.has(a) || (d.add(a), t = NS.bind(null, t, i, a), i.then(t, t));
  }
  function Gg(t) {
    do {
      var i;
      if ((i = t.tag === 13) && (i = t.memoizedState, i = i !== null ? i.dehydrated !== null : !0), i) return t;
      t = t.return;
    } while (t !== null);
    return null;
  }
  function qg(t, i, a, c, d) {
    return (t.mode & 1) === 0 ? (t === i ? t.flags |= 65536 : (t.flags |= 128, a.flags |= 131072, a.flags &= -52805, a.tag === 1 && (a.alternate === null ? a.tag = 17 : (i = gi(-1, 1), i.tag = 2, Hi(a, i, 1))), a.lanes |= 1), t) : (t.flags |= 65536, t.lanes = d, t);
  }
  var SS = P.ReactCurrentOwner, qn = !1;
  function jn(t, i, a, c) {
    i.child = t === null ? mg(i, null, a, c) : vo(i, t.child, a, c);
  }
  function Kg(t, i, a, c, d) {
    a = a.render;
    var m = i.ref;
    return _o(i, d), c = Dd(t, i, a, c, m, d), a = Ld(), t !== null && !qn ? (i.updateQueue = t.updateQueue, i.flags &= -2053, t.lanes &= ~d, vi(t, i, d)) : (Ht && a && md(i), i.flags |= 1, jn(t, i, c, d), i.child);
  }
  function Qg(t, i, a, c, d) {
    if (t === null) {
      var m = a.type;
      return typeof m == "function" && !uh(m) && m.defaultProps === void 0 && a.compare === null && a.defaultProps === void 0 ? (i.tag = 15, i.type = m, Zg(t, i, m, c, d)) : (t = Ku(a.type, null, c, i, i.mode, d), t.ref = i.ref, t.return = i, i.child = t);
    }
    if (m = t.child, (t.lanes & d) === 0) {
      var x = m.memoizedProps;
      if (a = a.compare, a = a !== null ? a : Ma, a(x, c) && t.ref === i.ref) return vi(t, i, d);
    }
    return i.flags |= 1, t = Qi(m, c), t.ref = i.ref, t.return = i, i.child = t;
  }
  function Zg(t, i, a, c, d) {
    if (t !== null) {
      var m = t.memoizedProps;
      if (Ma(m, c) && t.ref === i.ref) if (qn = !1, i.pendingProps = c = m, (t.lanes & d) !== 0) (t.flags & 131072) !== 0 && (qn = !0);
      else return i.lanes = t.lanes, vi(t, i, d);
    }
    return Vd(t, i, a, c, d);
  }
  function Jg(t, i, a) {
    var c = i.pendingProps, d = c.children, m = t !== null ? t.memoizedState : null;
    if (c.mode === "hidden") if ((i.mode & 1) === 0) i.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, Vt(ko, cr), cr |= a;
    else {
      if ((a & 1073741824) === 0) return t = m !== null ? m.baseLanes | a : a, i.lanes = i.childLanes = 1073741824, i.memoizedState = { baseLanes: t, cachePool: null, transitions: null }, i.updateQueue = null, Vt(ko, cr), cr |= t, null;
      i.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, c = m !== null ? m.baseLanes : a, Vt(ko, cr), cr |= c;
    }
    else m !== null ? (c = m.baseLanes | a, i.memoizedState = null) : c = a, Vt(ko, cr), cr |= c;
    return jn(t, i, d, a), i.child;
  }
  function e1(t, i) {
    var a = i.ref;
    (t === null && a !== null || t !== null && t.ref !== a) && (i.flags |= 512, i.flags |= 2097152);
  }
  function Vd(t, i, a, c, d) {
    var m = Gn(a) ? xs : Cn.current;
    return m = ho(i, m), _o(i, d), a = Dd(t, i, a, c, m, d), c = Ld(), t !== null && !qn ? (i.updateQueue = t.updateQueue, i.flags &= -2053, t.lanes &= ~d, vi(t, i, d)) : (Ht && c && md(i), i.flags |= 1, jn(t, i, a, d), i.child);
  }
  function t1(t, i, a, c, d) {
    if (Gn(a)) {
      var m = !0;
      wu(i);
    } else m = !1;
    if (_o(i, d), i.stateNode === null) zu(t, i), Ug(i, a, c), zd(i, a, c, d), c = !0;
    else if (t === null) {
      var x = i.stateNode, V = i.memoizedProps;
      x.props = V;
      var J = x.context, xe = a.contextType;
      typeof xe == "object" && xe !== null ? xe = Tr(xe) : (xe = Gn(a) ? xs : Cn.current, xe = ho(i, xe));
      var Le = a.getDerivedStateFromProps, Fe = typeof Le == "function" || typeof x.getSnapshotBeforeUpdate == "function";
      Fe || typeof x.UNSAFE_componentWillReceiveProps != "function" && typeof x.componentWillReceiveProps != "function" || (V !== c || J !== xe) && Wg(i, x, c, xe), Wi = !1;
      var De = i.memoizedState;
      x.state = De, Au(i, c, x, d), J = i.memoizedState, V !== c || De !== J || Xn.current || Wi ? (typeof Le == "function" && (jd(i, a, Le, c), J = i.memoizedState), (V = Wi || Vg(i, a, V, c, De, J, xe)) ? (Fe || typeof x.UNSAFE_componentWillMount != "function" && typeof x.componentWillMount != "function" || (typeof x.componentWillMount == "function" && x.componentWillMount(), typeof x.UNSAFE_componentWillMount == "function" && x.UNSAFE_componentWillMount()), typeof x.componentDidMount == "function" && (i.flags |= 4194308)) : (typeof x.componentDidMount == "function" && (i.flags |= 4194308), i.memoizedProps = c, i.memoizedState = J), x.props = c, x.state = J, x.context = xe, c = V) : (typeof x.componentDidMount == "function" && (i.flags |= 4194308), c = !1);
    } else {
      x = i.stateNode, vg(t, i), V = i.memoizedProps, xe = i.type === i.elementType ? V : $r(i.type, V), x.props = xe, Fe = i.pendingProps, De = x.context, J = a.contextType, typeof J == "object" && J !== null ? J = Tr(J) : (J = Gn(a) ? xs : Cn.current, J = ho(i, J));
      var Ge = a.getDerivedStateFromProps;
      (Le = typeof Ge == "function" || typeof x.getSnapshotBeforeUpdate == "function") || typeof x.UNSAFE_componentWillReceiveProps != "function" && typeof x.componentWillReceiveProps != "function" || (V !== Fe || De !== J) && Wg(i, x, c, J), Wi = !1, De = i.memoizedState, x.state = De, Au(i, c, x, d);
      var et = i.memoizedState;
      V !== Fe || De !== et || Xn.current || Wi ? (typeof Ge == "function" && (jd(i, a, Ge, c), et = i.memoizedState), (xe = Wi || Vg(i, a, xe, c, De, et, J) || !1) ? (Le || typeof x.UNSAFE_componentWillUpdate != "function" && typeof x.componentWillUpdate != "function" || (typeof x.componentWillUpdate == "function" && x.componentWillUpdate(c, et, J), typeof x.UNSAFE_componentWillUpdate == "function" && x.UNSAFE_componentWillUpdate(c, et, J)), typeof x.componentDidUpdate == "function" && (i.flags |= 4), typeof x.getSnapshotBeforeUpdate == "function" && (i.flags |= 1024)) : (typeof x.componentDidUpdate != "function" || V === t.memoizedProps && De === t.memoizedState || (i.flags |= 4), typeof x.getSnapshotBeforeUpdate != "function" || V === t.memoizedProps && De === t.memoizedState || (i.flags |= 1024), i.memoizedProps = c, i.memoizedState = et), x.props = c, x.state = et, x.context = J, c = xe) : (typeof x.componentDidUpdate != "function" || V === t.memoizedProps && De === t.memoizedState || (i.flags |= 4), typeof x.getSnapshotBeforeUpdate != "function" || V === t.memoizedProps && De === t.memoizedState || (i.flags |= 1024), c = !1);
    }
    return Ud(t, i, a, c, m, d);
  }
  function Ud(t, i, a, c, d, m) {
    e1(t, i);
    var x = (i.flags & 128) !== 0;
    if (!c && !x) return d && og(i, a, !1), vi(t, i, m);
    c = i.stateNode, SS.current = i;
    var V = x && typeof a.getDerivedStateFromError != "function" ? null : c.render();
    return i.flags |= 1, t !== null && x ? (i.child = vo(i, t.child, null, m), i.child = vo(i, null, V, m)) : jn(t, i, V, m), i.memoizedState = c.state, d && og(i, a, !0), i.child;
  }
  function n1(t) {
    var i = t.stateNode;
    i.pendingContext ? ig(t, i.pendingContext, i.pendingContext !== i.context) : i.context && ig(t, i.context, !1), Md(t, i.containerInfo);
  }
  function r1(t, i, a, c, d) {
    return go(), _d(d), i.flags |= 256, jn(t, i, a, c), i.child;
  }
  var Wd = { dehydrated: null, treeContext: null, retryLane: 0 };
  function Hd(t) {
    return { baseLanes: t, cachePool: null, transitions: null };
  }
  function i1(t, i, a) {
    var c = i.pendingProps, d = Xt.current, m = !1, x = (i.flags & 128) !== 0, V;
    if ((V = x) || (V = t !== null && t.memoizedState === null ? !1 : (d & 2) !== 0), V ? (m = !0, i.flags &= -129) : (t === null || t.memoizedState !== null) && (d |= 1), Vt(Xt, d & 1), t === null)
      return yd(i), t = i.memoizedState, t !== null && (t = t.dehydrated, t !== null) ? ((i.mode & 1) === 0 ? i.lanes = 1 : t.data === "$!" ? i.lanes = 8 : i.lanes = 1073741824, null) : (x = c.children, t = c.fallback, m ? (c = i.mode, m = i.child, x = { mode: "hidden", children: x }, (c & 1) === 0 && m !== null ? (m.childLanes = 0, m.pendingProps = x) : m = Qu(x, c, 0, null), t = As(t, c, a, null), m.return = i, t.return = i, m.sibling = t, i.child = m, i.child.memoizedState = Hd(a), i.memoizedState = Wd, t) : Yd(i, x));
    if (d = t.memoizedState, d !== null && (V = d.dehydrated, V !== null)) return kS(t, i, x, c, V, d, a);
    if (m) {
      m = c.fallback, x = i.mode, d = t.child, V = d.sibling;
      var J = { mode: "hidden", children: c.children };
      return (x & 1) === 0 && i.child !== d ? (c = i.child, c.childLanes = 0, c.pendingProps = J, i.deletions = null) : (c = Qi(d, J), c.subtreeFlags = d.subtreeFlags & 14680064), V !== null ? m = Qi(V, m) : (m = As(m, x, a, null), m.flags |= 2), m.return = i, c.return = i, c.sibling = m, i.child = c, c = m, m = i.child, x = t.child.memoizedState, x = x === null ? Hd(a) : { baseLanes: x.baseLanes | a, cachePool: null, transitions: x.transitions }, m.memoizedState = x, m.childLanes = t.childLanes & ~a, i.memoizedState = Wd, c;
    }
    return m = t.child, t = m.sibling, c = Qi(m, { mode: "visible", children: c.children }), (i.mode & 1) === 0 && (c.lanes = a), c.return = i, c.sibling = null, t !== null && (a = i.deletions, a === null ? (i.deletions = [t], i.flags |= 16) : a.push(t)), i.child = c, i.memoizedState = null, c;
  }
  function Yd(t, i) {
    return i = Qu({ mode: "visible", children: i }, t.mode, 0, null), i.return = t, t.child = i;
  }
  function ju(t, i, a, c) {
    return c !== null && _d(c), vo(i, t.child, null, a), t = Yd(i, i.pendingProps.children), t.flags |= 2, i.memoizedState = null, t;
  }
  function kS(t, i, a, c, d, m, x) {
    if (a)
      return i.flags & 256 ? (i.flags &= -257, c = $d(Error(n(422))), ju(t, i, x, c)) : i.memoizedState !== null ? (i.child = t.child, i.flags |= 128, null) : (m = c.fallback, d = i.mode, c = Qu({ mode: "visible", children: c.children }, d, 0, null), m = As(m, d, x, null), m.flags |= 2, c.return = i, m.return = i, c.sibling = m, i.child = c, (i.mode & 1) !== 0 && vo(i, t.child, null, x), i.child.memoizedState = Hd(x), i.memoizedState = Wd, m);
    if ((i.mode & 1) === 0) return ju(t, i, x, null);
    if (d.data === "$!") {
      if (c = d.nextSibling && d.nextSibling.dataset, c) var V = c.dgst;
      return c = V, m = Error(n(419)), c = $d(m, c, void 0), ju(t, i, x, c);
    }
    if (V = (x & t.childLanes) !== 0, qn || V) {
      if (c = gn, c !== null) {
        switch (x & -x) {
          case 4:
            d = 2;
            break;
          case 16:
            d = 8;
            break;
          case 64:
          case 128:
          case 256:
          case 512:
          case 1024:
          case 2048:
          case 4096:
          case 8192:
          case 16384:
          case 32768:
          case 65536:
          case 131072:
          case 262144:
          case 524288:
          case 1048576:
          case 2097152:
          case 4194304:
          case 8388608:
          case 16777216:
          case 33554432:
          case 67108864:
            d = 32;
            break;
          case 536870912:
            d = 268435456;
            break;
          default:
            d = 0;
        }
        d = (d & (c.suspendedLanes | x)) !== 0 ? 0 : d, d !== 0 && d !== m.retryLane && (m.retryLane = d, mi(t, d), Ur(c, t, d, -1));
      }
      return lh(), c = $d(Error(n(421))), ju(t, i, x, c);
    }
    return d.data === "$?" ? (i.flags |= 128, i.child = t.child, i = OS.bind(null, t), d._reactRetry = i, null) : (t = m.treeContext, ur = $i(d.nextSibling), lr = i, Ht = !0, zr = null, t !== null && (kr[Er++] = hi, kr[Er++] = pi, kr[Er++] = ws, hi = t.id, pi = t.overflow, ws = i), i = Yd(i, c.children), i.flags |= 4096, i);
  }
  function s1(t, i, a) {
    t.lanes |= i;
    var c = t.alternate;
    c !== null && (c.lanes |= i), kd(t.return, i, a);
  }
  function Xd(t, i, a, c, d) {
    var m = t.memoizedState;
    m === null ? t.memoizedState = { isBackwards: i, rendering: null, renderingStartTime: 0, last: c, tail: a, tailMode: d } : (m.isBackwards = i, m.rendering = null, m.renderingStartTime = 0, m.last = c, m.tail = a, m.tailMode = d);
  }
  function o1(t, i, a) {
    var c = i.pendingProps, d = c.revealOrder, m = c.tail;
    if (jn(t, i, c.children, a), c = Xt.current, (c & 2) !== 0) c = c & 1 | 2, i.flags |= 128;
    else {
      if (t !== null && (t.flags & 128) !== 0) e: for (t = i.child; t !== null; ) {
        if (t.tag === 13) t.memoizedState !== null && s1(t, a, i);
        else if (t.tag === 19) s1(t, a, i);
        else if (t.child !== null) {
          t.child.return = t, t = t.child;
          continue;
        }
        if (t === i) break e;
        for (; t.sibling === null; ) {
          if (t.return === null || t.return === i) break e;
          t = t.return;
        }
        t.sibling.return = t.return, t = t.sibling;
      }
      c &= 1;
    }
    if (Vt(Xt, c), (i.mode & 1) === 0) i.memoizedState = null;
    else switch (d) {
      case "forwards":
        for (a = i.child, d = null; a !== null; ) t = a.alternate, t !== null && Pu(t) === null && (d = a), a = a.sibling;
        a = d, a === null ? (d = i.child, i.child = null) : (d = a.sibling, a.sibling = null), Xd(i, !1, d, a, m);
        break;
      case "backwards":
        for (a = null, d = i.child, i.child = null; d !== null; ) {
          if (t = d.alternate, t !== null && Pu(t) === null) {
            i.child = d;
            break;
          }
          t = d.sibling, d.sibling = a, a = d, d = t;
        }
        Xd(i, !0, a, null, m);
        break;
      case "together":
        Xd(i, !1, null, null, void 0);
        break;
      default:
        i.memoizedState = null;
    }
    return i.child;
  }
  function zu(t, i) {
    (i.mode & 1) === 0 && t !== null && (t.alternate = null, i.alternate = null, i.flags |= 2);
  }
  function vi(t, i, a) {
    if (t !== null && (i.dependencies = t.dependencies), Ms |= i.lanes, (a & i.childLanes) === 0) return null;
    if (t !== null && i.child !== t.child) throw Error(n(153));
    if (i.child !== null) {
      for (t = i.child, a = Qi(t, t.pendingProps), i.child = a, a.return = i; t.sibling !== null; ) t = t.sibling, a = a.sibling = Qi(t, t.pendingProps), a.return = i;
      a.sibling = null;
    }
    return i.child;
  }
  function ES(t, i, a) {
    switch (i.tag) {
      case 3:
        n1(i), go();
        break;
      case 5:
        xg(i);
        break;
      case 1:
        Gn(i.type) && wu(i);
        break;
      case 4:
        Md(i, i.stateNode.containerInfo);
        break;
      case 10:
        var c = i.type._context, d = i.memoizedProps.value;
        Vt(bu, c._currentValue), c._currentValue = d;
        break;
      case 13:
        if (c = i.memoizedState, c !== null)
          return c.dehydrated !== null ? (Vt(Xt, Xt.current & 1), i.flags |= 128, null) : (a & i.child.childLanes) !== 0 ? i1(t, i, a) : (Vt(Xt, Xt.current & 1), t = vi(t, i, a), t !== null ? t.sibling : null);
        Vt(Xt, Xt.current & 1);
        break;
      case 19:
        if (c = (a & i.childLanes) !== 0, (t.flags & 128) !== 0) {
          if (c) return o1(t, i, a);
          i.flags |= 128;
        }
        if (d = i.memoizedState, d !== null && (d.rendering = null, d.tail = null, d.lastEffect = null), Vt(Xt, Xt.current), c) break;
        return null;
      case 22:
      case 23:
        return i.lanes = 0, Jg(t, i, a);
    }
    return vi(t, i, a);
  }
  var a1, Gd, l1, u1;
  a1 = function(t, i) {
    for (var a = i.child; a !== null; ) {
      if (a.tag === 5 || a.tag === 6) t.appendChild(a.stateNode);
      else if (a.tag !== 4 && a.child !== null) {
        a.child.return = a, a = a.child;
        continue;
      }
      if (a === i) break;
      for (; a.sibling === null; ) {
        if (a.return === null || a.return === i) return;
        a = a.return;
      }
      a.sibling.return = a.return, a = a.sibling;
    }
  }, Gd = function() {
  }, l1 = function(t, i, a, c) {
    var d = t.memoizedProps;
    if (d !== c) {
      t = i.stateNode, Es(Qr.current);
      var m = null;
      switch (a) {
        case "input":
          d = fe(t, d), c = fe(t, c), m = [];
          break;
        case "select":
          d = k({}, d, { value: void 0 }), c = k({}, c, { value: void 0 }), m = [];
          break;
        case "textarea":
          d = ae(t, d), c = ae(t, c), m = [];
          break;
        default:
          typeof d.onClick != "function" && typeof c.onClick == "function" && (t.onclick = yu);
      }
      Ne(a, c);
      var x;
      a = null;
      for (xe in d) if (!c.hasOwnProperty(xe) && d.hasOwnProperty(xe) && d[xe] != null) if (xe === "style") {
        var V = d[xe];
        for (x in V) V.hasOwnProperty(x) && (a || (a = {}), a[x] = "");
      } else xe !== "dangerouslySetInnerHTML" && xe !== "children" && xe !== "suppressContentEditableWarning" && xe !== "suppressHydrationWarning" && xe !== "autoFocus" && (o.hasOwnProperty(xe) ? m || (m = []) : (m = m || []).push(xe, null));
      for (xe in c) {
        var J = c[xe];
        if (V = d != null ? d[xe] : void 0, c.hasOwnProperty(xe) && J !== V && (J != null || V != null)) if (xe === "style") if (V) {
          for (x in V) !V.hasOwnProperty(x) || J && J.hasOwnProperty(x) || (a || (a = {}), a[x] = "");
          for (x in J) J.hasOwnProperty(x) && V[x] !== J[x] && (a || (a = {}), a[x] = J[x]);
        } else a || (m || (m = []), m.push(
          xe,
          a
        )), a = J;
        else xe === "dangerouslySetInnerHTML" ? (J = J ? J.__html : void 0, V = V ? V.__html : void 0, J != null && V !== J && (m = m || []).push(xe, J)) : xe === "children" ? typeof J != "string" && typeof J != "number" || (m = m || []).push(xe, "" + J) : xe !== "suppressContentEditableWarning" && xe !== "suppressHydrationWarning" && (o.hasOwnProperty(xe) ? (J != null && xe === "onScroll" && Ut("scroll", t), m || V === J || (m = [])) : (m = m || []).push(xe, J));
      }
      a && (m = m || []).push("style", a);
      var xe = m;
      (i.updateQueue = xe) && (i.flags |= 4);
    }
  }, u1 = function(t, i, a, c) {
    a !== c && (i.flags |= 4);
  };
  function Ba(t, i) {
    if (!Ht) switch (t.tailMode) {
      case "hidden":
        i = t.tail;
        for (var a = null; i !== null; ) i.alternate !== null && (a = i), i = i.sibling;
        a === null ? t.tail = null : a.sibling = null;
        break;
      case "collapsed":
        a = t.tail;
        for (var c = null; a !== null; ) a.alternate !== null && (c = a), a = a.sibling;
        c === null ? i || t.tail === null ? t.tail = null : t.tail.sibling = null : c.sibling = null;
    }
  }
  function An(t) {
    var i = t.alternate !== null && t.alternate.child === t.child, a = 0, c = 0;
    if (i) for (var d = t.child; d !== null; ) a |= d.lanes | d.childLanes, c |= d.subtreeFlags & 14680064, c |= d.flags & 14680064, d.return = t, d = d.sibling;
    else for (d = t.child; d !== null; ) a |= d.lanes | d.childLanes, c |= d.subtreeFlags, c |= d.flags, d.return = t, d = d.sibling;
    return t.subtreeFlags |= c, t.childLanes = a, i;
  }
  function TS(t, i, a) {
    var c = i.pendingProps;
    switch (gd(i), i.tag) {
      case 2:
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return An(i), null;
      case 1:
        return Gn(i.type) && xu(), An(i), null;
      case 3:
        return c = i.stateNode, xo(), Wt(Xn), Wt(Cn), Rd(), c.pendingContext && (c.context = c.pendingContext, c.pendingContext = null), (t === null || t.child === null) && (Tu(i) ? i.flags |= 4 : t === null || t.memoizedState.isDehydrated && (i.flags & 256) === 0 || (i.flags |= 1024, zr !== null && (sh(zr), zr = null))), Gd(t, i), An(i), null;
      case 5:
        bd(i);
        var d = Es(Oa.current);
        if (a = i.type, t !== null && i.stateNode != null) l1(t, i, a, c, d), t.ref !== i.ref && (i.flags |= 512, i.flags |= 2097152);
        else {
          if (!c) {
            if (i.stateNode === null) throw Error(n(166));
            return An(i), null;
          }
          if (t = Es(Qr.current), Tu(i)) {
            c = i.stateNode, a = i.type;
            var m = i.memoizedProps;
            switch (c[Kr] = i, c[Pa] = m, t = (i.mode & 1) !== 0, a) {
              case "dialog":
                Ut("cancel", c), Ut("close", c);
                break;
              case "iframe":
              case "object":
              case "embed":
                Ut("load", c);
                break;
              case "video":
              case "audio":
                for (d = 0; d < Ca.length; d++) Ut(Ca[d], c);
                break;
              case "source":
                Ut("error", c);
                break;
              case "img":
              case "image":
              case "link":
                Ut(
                  "error",
                  c
                ), Ut("load", c);
                break;
              case "details":
                Ut("toggle", c);
                break;
              case "input":
                de(c, m), Ut("invalid", c);
                break;
              case "select":
                c._wrapperState = { wasMultiple: !!m.multiple }, Ut("invalid", c);
                break;
              case "textarea":
                le(c, m), Ut("invalid", c);
            }
            Ne(a, m), d = null;
            for (var x in m) if (m.hasOwnProperty(x)) {
              var V = m[x];
              x === "children" ? typeof V == "string" ? c.textContent !== V && (m.suppressHydrationWarning !== !0 && vu(c.textContent, V, t), d = ["children", V]) : typeof V == "number" && c.textContent !== "" + V && (m.suppressHydrationWarning !== !0 && vu(
                c.textContent,
                V,
                t
              ), d = ["children", "" + V]) : o.hasOwnProperty(x) && V != null && x === "onScroll" && Ut("scroll", c);
            }
            switch (a) {
              case "input":
                re(c), Me(c, m, !0);
                break;
              case "textarea":
                re(c), be(c);
                break;
              case "select":
              case "option":
                break;
              default:
                typeof m.onClick == "function" && (c.onclick = yu);
            }
            c = d, i.updateQueue = c, c !== null && (i.flags |= 4);
          } else {
            x = d.nodeType === 9 ? d : d.ownerDocument, t === "http://www.w3.org/1999/xhtml" && (t = we(a)), t === "http://www.w3.org/1999/xhtml" ? a === "script" ? (t = x.createElement("div"), t.innerHTML = "<script><\/script>", t = t.removeChild(t.firstChild)) : typeof c.is == "string" ? t = x.createElement(a, { is: c.is }) : (t = x.createElement(a), a === "select" && (x = t, c.multiple ? x.multiple = !0 : c.size && (x.size = c.size))) : t = x.createElementNS(t, a), t[Kr] = i, t[Pa] = c, a1(t, i, !1, !1), i.stateNode = t;
            e: {
              switch (x = Ue(a, c), a) {
                case "dialog":
                  Ut("cancel", t), Ut("close", t), d = c;
                  break;
                case "iframe":
                case "object":
                case "embed":
                  Ut("load", t), d = c;
                  break;
                case "video":
                case "audio":
                  for (d = 0; d < Ca.length; d++) Ut(Ca[d], t);
                  d = c;
                  break;
                case "source":
                  Ut("error", t), d = c;
                  break;
                case "img":
                case "image":
                case "link":
                  Ut(
                    "error",
                    t
                  ), Ut("load", t), d = c;
                  break;
                case "details":
                  Ut("toggle", t), d = c;
                  break;
                case "input":
                  de(t, c), d = fe(t, c), Ut("invalid", t);
                  break;
                case "option":
                  d = c;
                  break;
                case "select":
                  t._wrapperState = { wasMultiple: !!c.multiple }, d = k({}, c, { value: void 0 }), Ut("invalid", t);
                  break;
                case "textarea":
                  le(t, c), d = ae(t, c), Ut("invalid", t);
                  break;
                default:
                  d = c;
              }
              Ne(a, d), V = d;
              for (m in V) if (V.hasOwnProperty(m)) {
                var J = V[m];
                m === "style" ? Ce(t, J) : m === "dangerouslySetInnerHTML" ? (J = J ? J.__html : void 0, J != null && Ae(t, J)) : m === "children" ? typeof J == "string" ? (a !== "textarea" || J !== "") && Oe(t, J) : typeof J == "number" && Oe(t, "" + J) : m !== "suppressContentEditableWarning" && m !== "suppressHydrationWarning" && m !== "autoFocus" && (o.hasOwnProperty(m) ? J != null && m === "onScroll" && Ut("scroll", t) : J != null && H(t, m, J, x));
              }
              switch (a) {
                case "input":
                  re(t), Me(t, c, !1);
                  break;
                case "textarea":
                  re(t), be(t);
                  break;
                case "option":
                  c.value != null && t.setAttribute("value", "" + W(c.value));
                  break;
                case "select":
                  t.multiple = !!c.multiple, m = c.value, m != null ? ue(t, !!c.multiple, m, !1) : c.defaultValue != null && ue(
                    t,
                    !!c.multiple,
                    c.defaultValue,
                    !0
                  );
                  break;
                default:
                  typeof d.onClick == "function" && (t.onclick = yu);
              }
              switch (a) {
                case "button":
                case "input":
                case "select":
                case "textarea":
                  c = !!c.autoFocus;
                  break e;
                case "img":
                  c = !0;
                  break e;
                default:
                  c = !1;
              }
            }
            c && (i.flags |= 4);
          }
          i.ref !== null && (i.flags |= 512, i.flags |= 2097152);
        }
        return An(i), null;
      case 6:
        if (t && i.stateNode != null) u1(t, i, t.memoizedProps, c);
        else {
          if (typeof c != "string" && i.stateNode === null) throw Error(n(166));
          if (a = Es(Oa.current), Es(Qr.current), Tu(i)) {
            if (c = i.stateNode, a = i.memoizedProps, c[Kr] = i, (m = c.nodeValue !== a) && (t = lr, t !== null)) switch (t.tag) {
              case 3:
                vu(c.nodeValue, a, (t.mode & 1) !== 0);
                break;
              case 5:
                t.memoizedProps.suppressHydrationWarning !== !0 && vu(c.nodeValue, a, (t.mode & 1) !== 0);
            }
            m && (i.flags |= 4);
          } else c = (a.nodeType === 9 ? a : a.ownerDocument).createTextNode(c), c[Kr] = i, i.stateNode = c;
        }
        return An(i), null;
      case 13:
        if (Wt(Xt), c = i.memoizedState, t === null || t.memoizedState !== null && t.memoizedState.dehydrated !== null) {
          if (Ht && ur !== null && (i.mode & 1) !== 0 && (i.flags & 128) === 0) dg(), go(), i.flags |= 98560, m = !1;
          else if (m = Tu(i), c !== null && c.dehydrated !== null) {
            if (t === null) {
              if (!m) throw Error(n(318));
              if (m = i.memoizedState, m = m !== null ? m.dehydrated : null, !m) throw Error(n(317));
              m[Kr] = i;
            } else go(), (i.flags & 128) === 0 && (i.memoizedState = null), i.flags |= 4;
            An(i), m = !1;
          } else zr !== null && (sh(zr), zr = null), m = !0;
          if (!m) return i.flags & 65536 ? i : null;
        }
        return (i.flags & 128) !== 0 ? (i.lanes = a, i) : (c = c !== null, c !== (t !== null && t.memoizedState !== null) && c && (i.child.flags |= 8192, (i.mode & 1) !== 0 && (t === null || (Xt.current & 1) !== 0 ? un === 0 && (un = 3) : lh())), i.updateQueue !== null && (i.flags |= 4), An(i), null);
      case 4:
        return xo(), Gd(t, i), t === null && Ra(i.stateNode.containerInfo), An(i), null;
      case 10:
        return Sd(i.type._context), An(i), null;
      case 17:
        return Gn(i.type) && xu(), An(i), null;
      case 19:
        if (Wt(Xt), m = i.memoizedState, m === null) return An(i), null;
        if (c = (i.flags & 128) !== 0, x = m.rendering, x === null) if (c) Ba(m, !1);
        else {
          if (un !== 0 || t !== null && (t.flags & 128) !== 0) for (t = i.child; t !== null; ) {
            if (x = Pu(t), x !== null) {
              for (i.flags |= 128, Ba(m, !1), c = x.updateQueue, c !== null && (i.updateQueue = c, i.flags |= 4), i.subtreeFlags = 0, c = a, a = i.child; a !== null; ) m = a, t = c, m.flags &= 14680066, x = m.alternate, x === null ? (m.childLanes = 0, m.lanes = t, m.child = null, m.subtreeFlags = 0, m.memoizedProps = null, m.memoizedState = null, m.updateQueue = null, m.dependencies = null, m.stateNode = null) : (m.childLanes = x.childLanes, m.lanes = x.lanes, m.child = x.child, m.subtreeFlags = 0, m.deletions = null, m.memoizedProps = x.memoizedProps, m.memoizedState = x.memoizedState, m.updateQueue = x.updateQueue, m.type = x.type, t = x.dependencies, m.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }), a = a.sibling;
              return Vt(Xt, Xt.current & 1 | 2), i.child;
            }
            t = t.sibling;
          }
          m.tail !== null && gt() > Eo && (i.flags |= 128, c = !0, Ba(m, !1), i.lanes = 4194304);
        }
        else {
          if (!c) if (t = Pu(x), t !== null) {
            if (i.flags |= 128, c = !0, a = t.updateQueue, a !== null && (i.updateQueue = a, i.flags |= 4), Ba(m, !0), m.tail === null && m.tailMode === "hidden" && !x.alternate && !Ht) return An(i), null;
          } else 2 * gt() - m.renderingStartTime > Eo && a !== 1073741824 && (i.flags |= 128, c = !0, Ba(m, !1), i.lanes = 4194304);
          m.isBackwards ? (x.sibling = i.child, i.child = x) : (a = m.last, a !== null ? a.sibling = x : i.child = x, m.last = x);
        }
        return m.tail !== null ? (i = m.tail, m.rendering = i, m.tail = i.sibling, m.renderingStartTime = gt(), i.sibling = null, a = Xt.current, Vt(Xt, c ? a & 1 | 2 : a & 1), i) : (An(i), null);
      case 22:
      case 23:
        return ah(), c = i.memoizedState !== null, t !== null && t.memoizedState !== null !== c && (i.flags |= 8192), c && (i.mode & 1) !== 0 ? (cr & 1073741824) !== 0 && (An(i), i.subtreeFlags & 6 && (i.flags |= 8192)) : An(i), null;
      case 24:
        return null;
      case 25:
        return null;
    }
    throw Error(n(156, i.tag));
  }
  function MS(t, i) {
    switch (gd(i), i.tag) {
      case 1:
        return Gn(i.type) && xu(), t = i.flags, t & 65536 ? (i.flags = t & -65537 | 128, i) : null;
      case 3:
        return xo(), Wt(Xn), Wt(Cn), Rd(), t = i.flags, (t & 65536) !== 0 && (t & 128) === 0 ? (i.flags = t & -65537 | 128, i) : null;
      case 5:
        return bd(i), null;
      case 13:
        if (Wt(Xt), t = i.memoizedState, t !== null && t.dehydrated !== null) {
          if (i.alternate === null) throw Error(n(340));
          go();
        }
        return t = i.flags, t & 65536 ? (i.flags = t & -65537 | 128, i) : null;
      case 19:
        return Wt(Xt), null;
      case 4:
        return xo(), null;
      case 10:
        return Sd(i.type._context), null;
      case 22:
      case 23:
        return ah(), null;
      case 24:
        return null;
      default:
        return null;
    }
  }
  var $u = !1, Pn = !1, bS = typeof WeakSet == "function" ? WeakSet : Set, Ke = null;
  function So(t, i) {
    var a = t.ref;
    if (a !== null) if (typeof a == "function") try {
      a(null);
    } catch (c) {
      Zt(t, i, c);
    }
    else a.current = null;
  }
  function qd(t, i, a) {
    try {
      a();
    } catch (c) {
      Zt(t, i, c);
    }
  }
  var c1 = !1;
  function CS(t, i) {
    if (ad = ou, t = Vm(), Jf(t)) {
      if ("selectionStart" in t) var a = { start: t.selectionStart, end: t.selectionEnd };
      else e: {
        a = (a = t.ownerDocument) && a.defaultView || window;
        var c = a.getSelection && a.getSelection();
        if (c && c.rangeCount !== 0) {
          a = c.anchorNode;
          var d = c.anchorOffset, m = c.focusNode;
          c = c.focusOffset;
          try {
            a.nodeType, m.nodeType;
          } catch {
            a = null;
            break e;
          }
          var x = 0, V = -1, J = -1, xe = 0, Le = 0, Fe = t, De = null;
          t: for (; ; ) {
            for (var Ge; Fe !== a || d !== 0 && Fe.nodeType !== 3 || (V = x + d), Fe !== m || c !== 0 && Fe.nodeType !== 3 || (J = x + c), Fe.nodeType === 3 && (x += Fe.nodeValue.length), (Ge = Fe.firstChild) !== null; )
              De = Fe, Fe = Ge;
            for (; ; ) {
              if (Fe === t) break t;
              if (De === a && ++xe === d && (V = x), De === m && ++Le === c && (J = x), (Ge = Fe.nextSibling) !== null) break;
              Fe = De, De = Fe.parentNode;
            }
            Fe = Ge;
          }
          a = V === -1 || J === -1 ? null : { start: V, end: J };
        } else a = null;
      }
      a = a || { start: 0, end: 0 };
    } else a = null;
    for (ld = { focusedElem: t, selectionRange: a }, ou = !1, Ke = i; Ke !== null; ) if (i = Ke, t = i.child, (i.subtreeFlags & 1028) !== 0 && t !== null) t.return = i, Ke = t;
    else for (; Ke !== null; ) {
      i = Ke;
      try {
        var et = i.alternate;
        if ((i.flags & 1024) !== 0) switch (i.tag) {
          case 0:
          case 11:
          case 15:
            break;
          case 1:
            if (et !== null) {
              var nt = et.memoizedProps, en = et.memoizedState, he = i.stateNode, se = he.getSnapshotBeforeUpdate(i.elementType === i.type ? nt : $r(i.type, nt), en);
              he.__reactInternalSnapshotBeforeUpdate = se;
            }
            break;
          case 3:
            var ye = i.stateNode.containerInfo;
            ye.nodeType === 1 ? ye.textContent = "" : ye.nodeType === 9 && ye.documentElement && ye.removeChild(ye.documentElement);
            break;
          case 5:
          case 6:
          case 4:
          case 17:
            break;
          default:
            throw Error(n(163));
        }
      } catch (ze) {
        Zt(i, i.return, ze);
      }
      if (t = i.sibling, t !== null) {
        t.return = i.return, Ke = t;
        break;
      }
      Ke = i.return;
    }
    return et = c1, c1 = !1, et;
  }
  function Va(t, i, a) {
    var c = i.updateQueue;
    if (c = c !== null ? c.lastEffect : null, c !== null) {
      var d = c = c.next;
      do {
        if ((d.tag & t) === t) {
          var m = d.destroy;
          d.destroy = void 0, m !== void 0 && qd(i, a, m);
        }
        d = d.next;
      } while (d !== c);
    }
  }
  function Bu(t, i) {
    if (i = i.updateQueue, i = i !== null ? i.lastEffect : null, i !== null) {
      var a = i = i.next;
      do {
        if ((a.tag & t) === t) {
          var c = a.create;
          a.destroy = c();
        }
        a = a.next;
      } while (a !== i);
    }
  }
  function Kd(t) {
    var i = t.ref;
    if (i !== null) {
      var a = t.stateNode;
      switch (t.tag) {
        case 5:
          t = a;
          break;
        default:
          t = a;
      }
      typeof i == "function" ? i(t) : i.current = t;
    }
  }
  function f1(t) {
    var i = t.alternate;
    i !== null && (t.alternate = null, f1(i)), t.child = null, t.deletions = null, t.sibling = null, t.tag === 5 && (i = t.stateNode, i !== null && (delete i[Kr], delete i[Pa], delete i[dd], delete i[cS], delete i[fS])), t.stateNode = null, t.return = null, t.dependencies = null, t.memoizedProps = null, t.memoizedState = null, t.pendingProps = null, t.stateNode = null, t.updateQueue = null;
  }
  function d1(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 4;
  }
  function h1(t) {
    e: for (; ; ) {
      for (; t.sibling === null; ) {
        if (t.return === null || d1(t.return)) return null;
        t = t.return;
      }
      for (t.sibling.return = t.return, t = t.sibling; t.tag !== 5 && t.tag !== 6 && t.tag !== 18; ) {
        if (t.flags & 2 || t.child === null || t.tag === 4) continue e;
        t.child.return = t, t = t.child;
      }
      if (!(t.flags & 2)) return t.stateNode;
    }
  }
  function Qd(t, i, a) {
    var c = t.tag;
    if (c === 5 || c === 6) t = t.stateNode, i ? a.nodeType === 8 ? a.parentNode.insertBefore(t, i) : a.insertBefore(t, i) : (a.nodeType === 8 ? (i = a.parentNode, i.insertBefore(t, a)) : (i = a, i.appendChild(t)), a = a._reactRootContainer, a != null || i.onclick !== null || (i.onclick = yu));
    else if (c !== 4 && (t = t.child, t !== null)) for (Qd(t, i, a), t = t.sibling; t !== null; ) Qd(t, i, a), t = t.sibling;
  }
  function Zd(t, i, a) {
    var c = t.tag;
    if (c === 5 || c === 6) t = t.stateNode, i ? a.insertBefore(t, i) : a.appendChild(t);
    else if (c !== 4 && (t = t.child, t !== null)) for (Zd(t, i, a), t = t.sibling; t !== null; ) Zd(t, i, a), t = t.sibling;
  }
  var Sn = null, Br = !1;
  function Yi(t, i, a) {
    for (a = a.child; a !== null; ) p1(t, i, a), a = a.sibling;
  }
  function p1(t, i, a) {
    if (In && typeof In.onCommitFiberUnmount == "function") try {
      In.onCommitFiberUnmount(Gr, a);
    } catch {
    }
    switch (a.tag) {
      case 5:
        Pn || So(a, i);
      case 6:
        var c = Sn, d = Br;
        Sn = null, Yi(t, i, a), Sn = c, Br = d, Sn !== null && (Br ? (t = Sn, a = a.stateNode, t.nodeType === 8 ? t.parentNode.removeChild(a) : t.removeChild(a)) : Sn.removeChild(a.stateNode));
        break;
      case 18:
        Sn !== null && (Br ? (t = Sn, a = a.stateNode, t.nodeType === 8 ? fd(t.parentNode, a) : t.nodeType === 1 && fd(t, a), xa(t)) : fd(Sn, a.stateNode));
        break;
      case 4:
        c = Sn, d = Br, Sn = a.stateNode.containerInfo, Br = !0, Yi(t, i, a), Sn = c, Br = d;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        if (!Pn && (c = a.updateQueue, c !== null && (c = c.lastEffect, c !== null))) {
          d = c = c.next;
          do {
            var m = d, x = m.destroy;
            m = m.tag, x !== void 0 && ((m & 2) !== 0 || (m & 4) !== 0) && qd(a, i, x), d = d.next;
          } while (d !== c);
        }
        Yi(t, i, a);
        break;
      case 1:
        if (!Pn && (So(a, i), c = a.stateNode, typeof c.componentWillUnmount == "function")) try {
          c.props = a.memoizedProps, c.state = a.memoizedState, c.componentWillUnmount();
        } catch (V) {
          Zt(a, i, V);
        }
        Yi(t, i, a);
        break;
      case 21:
        Yi(t, i, a);
        break;
      case 22:
        a.mode & 1 ? (Pn = (c = Pn) || a.memoizedState !== null, Yi(t, i, a), Pn = c) : Yi(t, i, a);
        break;
      default:
        Yi(t, i, a);
    }
  }
  function m1(t) {
    var i = t.updateQueue;
    if (i !== null) {
      t.updateQueue = null;
      var a = t.stateNode;
      a === null && (a = t.stateNode = new bS()), i.forEach(function(c) {
        var d = IS.bind(null, t, c);
        a.has(c) || (a.add(c), c.then(d, d));
      });
    }
  }
  function Vr(t, i) {
    var a = i.deletions;
    if (a !== null) for (var c = 0; c < a.length; c++) {
      var d = a[c];
      try {
        var m = t, x = i, V = x;
        e: for (; V !== null; ) {
          switch (V.tag) {
            case 5:
              Sn = V.stateNode, Br = !1;
              break e;
            case 3:
              Sn = V.stateNode.containerInfo, Br = !0;
              break e;
            case 4:
              Sn = V.stateNode.containerInfo, Br = !0;
              break e;
          }
          V = V.return;
        }
        if (Sn === null) throw Error(n(160));
        p1(m, x, d), Sn = null, Br = !1;
        var J = d.alternate;
        J !== null && (J.return = null), d.return = null;
      } catch (xe) {
        Zt(d, i, xe);
      }
    }
    if (i.subtreeFlags & 12854) for (i = i.child; i !== null; ) g1(i, t), i = i.sibling;
  }
  function g1(t, i) {
    var a = t.alternate, c = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (Vr(i, t), Jr(t), c & 4) {
          try {
            Va(3, t, t.return), Bu(3, t);
          } catch (nt) {
            Zt(t, t.return, nt);
          }
          try {
            Va(5, t, t.return);
          } catch (nt) {
            Zt(t, t.return, nt);
          }
        }
        break;
      case 1:
        Vr(i, t), Jr(t), c & 512 && a !== null && So(a, a.return);
        break;
      case 5:
        if (Vr(i, t), Jr(t), c & 512 && a !== null && So(a, a.return), t.flags & 32) {
          var d = t.stateNode;
          try {
            Oe(d, "");
          } catch (nt) {
            Zt(t, t.return, nt);
          }
        }
        if (c & 4 && (d = t.stateNode, d != null)) {
          var m = t.memoizedProps, x = a !== null ? a.memoizedProps : m, V = t.type, J = t.updateQueue;
          if (t.updateQueue = null, J !== null) try {
            V === "input" && m.type === "radio" && m.name != null && pe(d, m), Ue(V, x);
            var xe = Ue(V, m);
            for (x = 0; x < J.length; x += 2) {
              var Le = J[x], Fe = J[x + 1];
              Le === "style" ? Ce(d, Fe) : Le === "dangerouslySetInnerHTML" ? Ae(d, Fe) : Le === "children" ? Oe(d, Fe) : H(d, Le, Fe, xe);
            }
            switch (V) {
              case "input":
                G(d, m);
                break;
              case "textarea":
                _e(d, m);
                break;
              case "select":
                var De = d._wrapperState.wasMultiple;
                d._wrapperState.wasMultiple = !!m.multiple;
                var Ge = m.value;
                Ge != null ? ue(d, !!m.multiple, Ge, !1) : De !== !!m.multiple && (m.defaultValue != null ? ue(
                  d,
                  !!m.multiple,
                  m.defaultValue,
                  !0
                ) : ue(d, !!m.multiple, m.multiple ? [] : "", !1));
            }
            d[Pa] = m;
          } catch (nt) {
            Zt(t, t.return, nt);
          }
        }
        break;
      case 6:
        if (Vr(i, t), Jr(t), c & 4) {
          if (t.stateNode === null) throw Error(n(162));
          d = t.stateNode, m = t.memoizedProps;
          try {
            d.nodeValue = m;
          } catch (nt) {
            Zt(t, t.return, nt);
          }
        }
        break;
      case 3:
        if (Vr(i, t), Jr(t), c & 4 && a !== null && a.memoizedState.isDehydrated) try {
          xa(i.containerInfo);
        } catch (nt) {
          Zt(t, t.return, nt);
        }
        break;
      case 4:
        Vr(i, t), Jr(t);
        break;
      case 13:
        Vr(i, t), Jr(t), d = t.child, d.flags & 8192 && (m = d.memoizedState !== null, d.stateNode.isHidden = m, !m || d.alternate !== null && d.alternate.memoizedState !== null || (th = gt())), c & 4 && m1(t);
        break;
      case 22:
        if (Le = a !== null && a.memoizedState !== null, t.mode & 1 ? (Pn = (xe = Pn) || Le, Vr(i, t), Pn = xe) : Vr(i, t), Jr(t), c & 8192) {
          if (xe = t.memoizedState !== null, (t.stateNode.isHidden = xe) && !Le && (t.mode & 1) !== 0) for (Ke = t, Le = t.child; Le !== null; ) {
            for (Fe = Ke = Le; Ke !== null; ) {
              switch (De = Ke, Ge = De.child, De.tag) {
                case 0:
                case 11:
                case 14:
                case 15:
                  Va(4, De, De.return);
                  break;
                case 1:
                  So(De, De.return);
                  var et = De.stateNode;
                  if (typeof et.componentWillUnmount == "function") {
                    c = De, a = De.return;
                    try {
                      i = c, et.props = i.memoizedProps, et.state = i.memoizedState, et.componentWillUnmount();
                    } catch (nt) {
                      Zt(c, a, nt);
                    }
                  }
                  break;
                case 5:
                  So(De, De.return);
                  break;
                case 22:
                  if (De.memoizedState !== null) {
                    _1(Fe);
                    continue;
                  }
              }
              Ge !== null ? (Ge.return = De, Ke = Ge) : _1(Fe);
            }
            Le = Le.sibling;
          }
          e: for (Le = null, Fe = t; ; ) {
            if (Fe.tag === 5) {
              if (Le === null) {
                Le = Fe;
                try {
                  d = Fe.stateNode, xe ? (m = d.style, typeof m.setProperty == "function" ? m.setProperty("display", "none", "important") : m.display = "none") : (V = Fe.stateNode, J = Fe.memoizedProps.style, x = J != null && J.hasOwnProperty("display") ? J.display : null, V.style.display = ke("display", x));
                } catch (nt) {
                  Zt(t, t.return, nt);
                }
              }
            } else if (Fe.tag === 6) {
              if (Le === null) try {
                Fe.stateNode.nodeValue = xe ? "" : Fe.memoizedProps;
              } catch (nt) {
                Zt(t, t.return, nt);
              }
            } else if ((Fe.tag !== 22 && Fe.tag !== 23 || Fe.memoizedState === null || Fe === t) && Fe.child !== null) {
              Fe.child.return = Fe, Fe = Fe.child;
              continue;
            }
            if (Fe === t) break e;
            for (; Fe.sibling === null; ) {
              if (Fe.return === null || Fe.return === t) break e;
              Le === Fe && (Le = null), Fe = Fe.return;
            }
            Le === Fe && (Le = null), Fe.sibling.return = Fe.return, Fe = Fe.sibling;
          }
        }
        break;
      case 19:
        Vr(i, t), Jr(t), c & 4 && m1(t);
        break;
      case 21:
        break;
      default:
        Vr(
          i,
          t
        ), Jr(t);
    }
  }
  function Jr(t) {
    var i = t.flags;
    if (i & 2) {
      try {
        e: {
          for (var a = t.return; a !== null; ) {
            if (d1(a)) {
              var c = a;
              break e;
            }
            a = a.return;
          }
          throw Error(n(160));
        }
        switch (c.tag) {
          case 5:
            var d = c.stateNode;
            c.flags & 32 && (Oe(d, ""), c.flags &= -33);
            var m = h1(t);
            Zd(t, m, d);
            break;
          case 3:
          case 4:
            var x = c.stateNode.containerInfo, V = h1(t);
            Qd(t, V, x);
            break;
          default:
            throw Error(n(161));
        }
      } catch (J) {
        Zt(t, t.return, J);
      }
      t.flags &= -3;
    }
    i & 4096 && (t.flags &= -4097);
  }
  function RS(t, i, a) {
    Ke = t, v1(t);
  }
  function v1(t, i, a) {
    for (var c = (t.mode & 1) !== 0; Ke !== null; ) {
      var d = Ke, m = d.child;
      if (d.tag === 22 && c) {
        var x = d.memoizedState !== null || $u;
        if (!x) {
          var V = d.alternate, J = V !== null && V.memoizedState !== null || Pn;
          V = $u;
          var xe = Pn;
          if ($u = x, (Pn = J) && !xe) for (Ke = d; Ke !== null; ) x = Ke, J = x.child, x.tag === 22 && x.memoizedState !== null ? x1(d) : J !== null ? (J.return = x, Ke = J) : x1(d);
          for (; m !== null; ) Ke = m, v1(m), m = m.sibling;
          Ke = d, $u = V, Pn = xe;
        }
        y1(t);
      } else (d.subtreeFlags & 8772) !== 0 && m !== null ? (m.return = d, Ke = m) : y1(t);
    }
  }
  function y1(t) {
    for (; Ke !== null; ) {
      var i = Ke;
      if ((i.flags & 8772) !== 0) {
        var a = i.alternate;
        try {
          if ((i.flags & 8772) !== 0) switch (i.tag) {
            case 0:
            case 11:
            case 15:
              Pn || Bu(5, i);
              break;
            case 1:
              var c = i.stateNode;
              if (i.flags & 4 && !Pn) if (a === null) c.componentDidMount();
              else {
                var d = i.elementType === i.type ? a.memoizedProps : $r(i.type, a.memoizedProps);
                c.componentDidUpdate(d, a.memoizedState, c.__reactInternalSnapshotBeforeUpdate);
              }
              var m = i.updateQueue;
              m !== null && _g(i, m, c);
              break;
            case 3:
              var x = i.updateQueue;
              if (x !== null) {
                if (a = null, i.child !== null) switch (i.child.tag) {
                  case 5:
                    a = i.child.stateNode;
                    break;
                  case 1:
                    a = i.child.stateNode;
                }
                _g(i, x, a);
              }
              break;
            case 5:
              var V = i.stateNode;
              if (a === null && i.flags & 4) {
                a = V;
                var J = i.memoizedProps;
                switch (i.type) {
                  case "button":
                  case "input":
                  case "select":
                  case "textarea":
                    J.autoFocus && a.focus();
                    break;
                  case "img":
                    J.src && (a.src = J.src);
                }
              }
              break;
            case 6:
              break;
            case 4:
              break;
            case 12:
              break;
            case 13:
              if (i.memoizedState === null) {
                var xe = i.alternate;
                if (xe !== null) {
                  var Le = xe.memoizedState;
                  if (Le !== null) {
                    var Fe = Le.dehydrated;
                    Fe !== null && xa(Fe);
                  }
                }
              }
              break;
            case 19:
            case 17:
            case 21:
            case 22:
            case 23:
            case 25:
              break;
            default:
              throw Error(n(163));
          }
          Pn || i.flags & 512 && Kd(i);
        } catch (De) {
          Zt(i, i.return, De);
        }
      }
      if (i === t) {
        Ke = null;
        break;
      }
      if (a = i.sibling, a !== null) {
        a.return = i.return, Ke = a;
        break;
      }
      Ke = i.return;
    }
  }
  function _1(t) {
    for (; Ke !== null; ) {
      var i = Ke;
      if (i === t) {
        Ke = null;
        break;
      }
      var a = i.sibling;
      if (a !== null) {
        a.return = i.return, Ke = a;
        break;
      }
      Ke = i.return;
    }
  }
  function x1(t) {
    for (; Ke !== null; ) {
      var i = Ke;
      try {
        switch (i.tag) {
          case 0:
          case 11:
          case 15:
            var a = i.return;
            try {
              Bu(4, i);
            } catch (J) {
              Zt(i, a, J);
            }
            break;
          case 1:
            var c = i.stateNode;
            if (typeof c.componentDidMount == "function") {
              var d = i.return;
              try {
                c.componentDidMount();
              } catch (J) {
                Zt(i, d, J);
              }
            }
            var m = i.return;
            try {
              Kd(i);
            } catch (J) {
              Zt(i, m, J);
            }
            break;
          case 5:
            var x = i.return;
            try {
              Kd(i);
            } catch (J) {
              Zt(i, x, J);
            }
        }
      } catch (J) {
        Zt(i, i.return, J);
      }
      if (i === t) {
        Ke = null;
        break;
      }
      var V = i.sibling;
      if (V !== null) {
        V.return = i.return, Ke = V;
        break;
      }
      Ke = i.return;
    }
  }
  var AS = Math.ceil, Vu = P.ReactCurrentDispatcher, Jd = P.ReactCurrentOwner, br = P.ReactCurrentBatchConfig, Rt = 0, gn = null, sn = null, kn = 0, cr = 0, ko = Bi(0), un = 0, Ua = null, Ms = 0, Uu = 0, eh = 0, Wa = null, Kn = null, th = 0, Eo = 1 / 0, yi = null, Wu = !1, nh = null, Xi = null, Hu = !1, Gi = null, Yu = 0, Ha = 0, rh = null, Xu = -1, Gu = 0;
  function zn() {
    return (Rt & 6) !== 0 ? gt() : Xu !== -1 ? Xu : Xu = gt();
  }
  function qi(t) {
    return (t.mode & 1) === 0 ? 1 : (Rt & 2) !== 0 && kn !== 0 ? kn & -kn : hS.transition !== null ? (Gu === 0 && (Gu = hm()), Gu) : (t = Nt, t !== 0 || (t = window.event, t = t === void 0 ? 16 : Sm(t.type)), t);
  }
  function Ur(t, i, a, c) {
    if (50 < Ha) throw Ha = 0, rh = null, Error(n(185));
    ma(t, a, c), ((Rt & 2) === 0 || t !== gn) && (t === gn && ((Rt & 2) === 0 && (Uu |= a), un === 4 && Ki(t, kn)), Qn(t, c), a === 1 && Rt === 0 && (i.mode & 1) === 0 && (Eo = gt() + 500, Su && Ui()));
  }
  function Qn(t, i) {
    var a = t.callbackNode;
    h2(t, i);
    var c = ru(t, t === gn ? kn : 0);
    if (c === 0) a !== null && Pt(a), t.callbackNode = null, t.callbackPriority = 0;
    else if (i = c & -c, t.callbackPriority !== i) {
      if (a != null && Pt(a), i === 1) t.tag === 0 ? dS(S1.bind(null, t)) : ag(S1.bind(null, t)), lS(function() {
        (Rt & 6) === 0 && Ui();
      }), a = null;
      else {
        switch (pm(c)) {
          case 1:
            a = rn;
            break;
          case 4:
            a = Yr;
            break;
          case 16:
            a = Xr;
            break;
          case 536870912:
            a = bn;
            break;
          default:
            a = Xr;
        }
        a = A1(a, w1.bind(null, t));
      }
      t.callbackPriority = i, t.callbackNode = a;
    }
  }
  function w1(t, i) {
    if (Xu = -1, Gu = 0, (Rt & 6) !== 0) throw Error(n(327));
    var a = t.callbackNode;
    if (To() && t.callbackNode !== a) return null;
    var c = ru(t, t === gn ? kn : 0);
    if (c === 0) return null;
    if ((c & 30) !== 0 || (c & t.expiredLanes) !== 0 || i) i = qu(t, c);
    else {
      i = c;
      var d = Rt;
      Rt |= 2;
      var m = E1();
      (gn !== t || kn !== i) && (yi = null, Eo = gt() + 500, Cs(t, i));
      do
        try {
          LS();
          break;
        } catch (V) {
          k1(t, V);
        }
      while (!0);
      wd(), Vu.current = m, Rt = d, sn !== null ? i = 0 : (gn = null, kn = 0, i = un);
    }
    if (i !== 0) {
      if (i === 2 && (d = If(t), d !== 0 && (c = d, i = ih(t, d))), i === 1) throw a = Ua, Cs(t, 0), Ki(t, c), Qn(t, gt()), a;
      if (i === 6) Ki(t, c);
      else {
        if (d = t.current.alternate, (c & 30) === 0 && !PS(d) && (i = qu(t, c), i === 2 && (m = If(t), m !== 0 && (c = m, i = ih(t, m))), i === 1)) throw a = Ua, Cs(t, 0), Ki(t, c), Qn(t, gt()), a;
        switch (t.finishedWork = d, t.finishedLanes = c, i) {
          case 0:
          case 1:
            throw Error(n(345));
          case 2:
            Rs(t, Kn, yi);
            break;
          case 3:
            if (Ki(t, c), (c & 130023424) === c && (i = th + 500 - gt(), 10 < i)) {
              if (ru(t, 0) !== 0) break;
              if (d = t.suspendedLanes, (d & c) !== c) {
                zn(), t.pingedLanes |= t.suspendedLanes & d;
                break;
              }
              t.timeoutHandle = cd(Rs.bind(null, t, Kn, yi), i);
              break;
            }
            Rs(t, Kn, yi);
            break;
          case 4:
            if (Ki(t, c), (c & 4194240) === c) break;
            for (i = t.eventTimes, d = -1; 0 < c; ) {
              var x = 31 - Ir(c);
              m = 1 << x, x = i[x], x > d && (d = x), c &= ~m;
            }
            if (c = d, c = gt() - c, c = (120 > c ? 120 : 480 > c ? 480 : 1080 > c ? 1080 : 1920 > c ? 1920 : 3e3 > c ? 3e3 : 4320 > c ? 4320 : 1960 * AS(c / 1960)) - c, 10 < c) {
              t.timeoutHandle = cd(Rs.bind(null, t, Kn, yi), c);
              break;
            }
            Rs(t, Kn, yi);
            break;
          case 5:
            Rs(t, Kn, yi);
            break;
          default:
            throw Error(n(329));
        }
      }
    }
    return Qn(t, gt()), t.callbackNode === a ? w1.bind(null, t) : null;
  }
  function ih(t, i) {
    var a = Wa;
    return t.current.memoizedState.isDehydrated && (Cs(t, i).flags |= 256), t = qu(t, i), t !== 2 && (i = Kn, Kn = a, i !== null && sh(i)), t;
  }
  function sh(t) {
    Kn === null ? Kn = t : Kn.push.apply(Kn, t);
  }
  function PS(t) {
    for (var i = t; ; ) {
      if (i.flags & 16384) {
        var a = i.updateQueue;
        if (a !== null && (a = a.stores, a !== null)) for (var c = 0; c < a.length; c++) {
          var d = a[c], m = d.getSnapshot;
          d = d.value;
          try {
            if (!jr(m(), d)) return !1;
          } catch {
            return !1;
          }
        }
      }
      if (a = i.child, i.subtreeFlags & 16384 && a !== null) a.return = i, i = a;
      else {
        if (i === t) break;
        for (; i.sibling === null; ) {
          if (i.return === null || i.return === t) return !0;
          i = i.return;
        }
        i.sibling.return = i.return, i = i.sibling;
      }
    }
    return !0;
  }
  function Ki(t, i) {
    for (i &= ~eh, i &= ~Uu, t.suspendedLanes |= i, t.pingedLanes &= ~i, t = t.expirationTimes; 0 < i; ) {
      var a = 31 - Ir(i), c = 1 << a;
      t[a] = -1, i &= ~c;
    }
  }
  function S1(t) {
    if ((Rt & 6) !== 0) throw Error(n(327));
    To();
    var i = ru(t, 0);
    if ((i & 1) === 0) return Qn(t, gt()), null;
    var a = qu(t, i);
    if (t.tag !== 0 && a === 2) {
      var c = If(t);
      c !== 0 && (i = c, a = ih(t, c));
    }
    if (a === 1) throw a = Ua, Cs(t, 0), Ki(t, i), Qn(t, gt()), a;
    if (a === 6) throw Error(n(345));
    return t.finishedWork = t.current.alternate, t.finishedLanes = i, Rs(t, Kn, yi), Qn(t, gt()), null;
  }
  function oh(t, i) {
    var a = Rt;
    Rt |= 1;
    try {
      return t(i);
    } finally {
      Rt = a, Rt === 0 && (Eo = gt() + 500, Su && Ui());
    }
  }
  function bs(t) {
    Gi !== null && Gi.tag === 0 && (Rt & 6) === 0 && To();
    var i = Rt;
    Rt |= 1;
    var a = br.transition, c = Nt;
    try {
      if (br.transition = null, Nt = 1, t) return t();
    } finally {
      Nt = c, br.transition = a, Rt = i, (Rt & 6) === 0 && Ui();
    }
  }
  function ah() {
    cr = ko.current, Wt(ko);
  }
  function Cs(t, i) {
    t.finishedWork = null, t.finishedLanes = 0;
    var a = t.timeoutHandle;
    if (a !== -1 && (t.timeoutHandle = -1, aS(a)), sn !== null) for (a = sn.return; a !== null; ) {
      var c = a;
      switch (gd(c), c.tag) {
        case 1:
          c = c.type.childContextTypes, c != null && xu();
          break;
        case 3:
          xo(), Wt(Xn), Wt(Cn), Rd();
          break;
        case 5:
          bd(c);
          break;
        case 4:
          xo();
          break;
        case 13:
          Wt(Xt);
          break;
        case 19:
          Wt(Xt);
          break;
        case 10:
          Sd(c.type._context);
          break;
        case 22:
        case 23:
          ah();
      }
      a = a.return;
    }
    if (gn = t, sn = t = Qi(t.current, null), kn = cr = i, un = 0, Ua = null, eh = Uu = Ms = 0, Kn = Wa = null, ks !== null) {
      for (i = 0; i < ks.length; i++) if (a = ks[i], c = a.interleaved, c !== null) {
        a.interleaved = null;
        var d = c.next, m = a.pending;
        if (m !== null) {
          var x = m.next;
          m.next = d, c.next = x;
        }
        a.pending = c;
      }
      ks = null;
    }
    return t;
  }
  function k1(t, i) {
    do {
      var a = sn;
      try {
        if (wd(), Du.current = Ou, Lu) {
          for (var c = Gt.memoizedState; c !== null; ) {
            var d = c.queue;
            d !== null && (d.pending = null), c = c.next;
          }
          Lu = !1;
        }
        if (Ts = 0, mn = ln = Gt = null, Ia = !1, ja = 0, Jd.current = null, a === null || a.return === null) {
          un = 1, Ua = i, sn = null;
          break;
        }
        e: {
          var m = t, x = a.return, V = a, J = i;
          if (i = kn, V.flags |= 32768, J !== null && typeof J == "object" && typeof J.then == "function") {
            var xe = J, Le = V, Fe = Le.tag;
            if ((Le.mode & 1) === 0 && (Fe === 0 || Fe === 11 || Fe === 15)) {
              var De = Le.alternate;
              De ? (Le.updateQueue = De.updateQueue, Le.memoizedState = De.memoizedState, Le.lanes = De.lanes) : (Le.updateQueue = null, Le.memoizedState = null);
            }
            var Ge = Gg(x);
            if (Ge !== null) {
              Ge.flags &= -257, qg(Ge, x, V, m, i), Ge.mode & 1 && Xg(m, xe, i), i = Ge, J = xe;
              var et = i.updateQueue;
              if (et === null) {
                var nt = /* @__PURE__ */ new Set();
                nt.add(J), i.updateQueue = nt;
              } else et.add(J);
              break e;
            } else {
              if ((i & 1) === 0) {
                Xg(m, xe, i), lh();
                break e;
              }
              J = Error(n(426));
            }
          } else if (Ht && V.mode & 1) {
            var en = Gg(x);
            if (en !== null) {
              (en.flags & 65536) === 0 && (en.flags |= 256), qg(en, x, V, m, i), _d(wo(J, V));
              break e;
            }
          }
          m = J = wo(J, V), un !== 4 && (un = 2), Wa === null ? Wa = [m] : Wa.push(m), m = x;
          do {
            switch (m.tag) {
              case 3:
                m.flags |= 65536, i &= -i, m.lanes |= i;
                var he = Hg(m, J, i);
                yg(m, he);
                break e;
              case 1:
                V = J;
                var se = m.type, ye = m.stateNode;
                if ((m.flags & 128) === 0 && (typeof se.getDerivedStateFromError == "function" || ye !== null && typeof ye.componentDidCatch == "function" && (Xi === null || !Xi.has(ye)))) {
                  m.flags |= 65536, i &= -i, m.lanes |= i;
                  var ze = Yg(m, V, i);
                  yg(m, ze);
                  break e;
                }
            }
            m = m.return;
          } while (m !== null);
        }
        M1(a);
      } catch (st) {
        i = st, sn === a && a !== null && (sn = a = a.return);
        continue;
      }
      break;
    } while (!0);
  }
  function E1() {
    var t = Vu.current;
    return Vu.current = Ou, t === null ? Ou : t;
  }
  function lh() {
    (un === 0 || un === 3 || un === 2) && (un = 4), gn === null || (Ms & 268435455) === 0 && (Uu & 268435455) === 0 || Ki(gn, kn);
  }
  function qu(t, i) {
    var a = Rt;
    Rt |= 2;
    var c = E1();
    (gn !== t || kn !== i) && (yi = null, Cs(t, i));
    do
      try {
        DS();
        break;
      } catch (d) {
        k1(t, d);
      }
    while (!0);
    if (wd(), Rt = a, Vu.current = c, sn !== null) throw Error(n(261));
    return gn = null, kn = 0, un;
  }
  function DS() {
    for (; sn !== null; ) T1(sn);
  }
  function LS() {
    for (; sn !== null && !pn(); ) T1(sn);
  }
  function T1(t) {
    var i = R1(t.alternate, t, cr);
    t.memoizedProps = t.pendingProps, i === null ? M1(t) : sn = i, Jd.current = null;
  }
  function M1(t) {
    var i = t;
    do {
      var a = i.alternate;
      if (t = i.return, (i.flags & 32768) === 0) {
        if (a = TS(a, i, cr), a !== null) {
          sn = a;
          return;
        }
      } else {
        if (a = MS(a, i), a !== null) {
          a.flags &= 32767, sn = a;
          return;
        }
        if (t !== null) t.flags |= 32768, t.subtreeFlags = 0, t.deletions = null;
        else {
          un = 6, sn = null;
          return;
        }
      }
      if (i = i.sibling, i !== null) {
        sn = i;
        return;
      }
      sn = i = t;
    } while (i !== null);
    un === 0 && (un = 5);
  }
  function Rs(t, i, a) {
    var c = Nt, d = br.transition;
    try {
      br.transition = null, Nt = 1, FS(t, i, a, c);
    } finally {
      br.transition = d, Nt = c;
    }
    return null;
  }
  function FS(t, i, a, c) {
    do
      To();
    while (Gi !== null);
    if ((Rt & 6) !== 0) throw Error(n(327));
    a = t.finishedWork;
    var d = t.finishedLanes;
    if (a === null) return null;
    if (t.finishedWork = null, t.finishedLanes = 0, a === t.current) throw Error(n(177));
    t.callbackNode = null, t.callbackPriority = 0;
    var m = a.lanes | a.childLanes;
    if (p2(t, m), t === gn && (sn = gn = null, kn = 0), (a.subtreeFlags & 2064) === 0 && (a.flags & 2064) === 0 || Hu || (Hu = !0, A1(Xr, function() {
      return To(), null;
    })), m = (a.flags & 15990) !== 0, (a.subtreeFlags & 15990) !== 0 || m) {
      m = br.transition, br.transition = null;
      var x = Nt;
      Nt = 1;
      var V = Rt;
      Rt |= 4, Jd.current = null, CS(t, a), g1(a, t), eS(ld), ou = !!ad, ld = ad = null, t.current = a, RS(a), Mn(), Rt = V, Nt = x, br.transition = m;
    } else t.current = a;
    if (Hu && (Hu = !1, Gi = t, Yu = d), m = t.pendingLanes, m === 0 && (Xi = null), qr(a.stateNode), Qn(t, gt()), i !== null) for (c = t.onRecoverableError, a = 0; a < i.length; a++) d = i[a], c(d.value, { componentStack: d.stack, digest: d.digest });
    if (Wu) throw Wu = !1, t = nh, nh = null, t;
    return (Yu & 1) !== 0 && t.tag !== 0 && To(), m = t.pendingLanes, (m & 1) !== 0 ? t === rh ? Ha++ : (Ha = 0, rh = t) : Ha = 0, Ui(), null;
  }
  function To() {
    if (Gi !== null) {
      var t = pm(Yu), i = br.transition, a = Nt;
      try {
        if (br.transition = null, Nt = 16 > t ? 16 : t, Gi === null) var c = !1;
        else {
          if (t = Gi, Gi = null, Yu = 0, (Rt & 6) !== 0) throw Error(n(331));
          var d = Rt;
          for (Rt |= 4, Ke = t.current; Ke !== null; ) {
            var m = Ke, x = m.child;
            if ((Ke.flags & 16) !== 0) {
              var V = m.deletions;
              if (V !== null) {
                for (var J = 0; J < V.length; J++) {
                  var xe = V[J];
                  for (Ke = xe; Ke !== null; ) {
                    var Le = Ke;
                    switch (Le.tag) {
                      case 0:
                      case 11:
                      case 15:
                        Va(8, Le, m);
                    }
                    var Fe = Le.child;
                    if (Fe !== null) Fe.return = Le, Ke = Fe;
                    else for (; Ke !== null; ) {
                      Le = Ke;
                      var De = Le.sibling, Ge = Le.return;
                      if (f1(Le), Le === xe) {
                        Ke = null;
                        break;
                      }
                      if (De !== null) {
                        De.return = Ge, Ke = De;
                        break;
                      }
                      Ke = Ge;
                    }
                  }
                }
                var et = m.alternate;
                if (et !== null) {
                  var nt = et.child;
                  if (nt !== null) {
                    et.child = null;
                    do {
                      var en = nt.sibling;
                      nt.sibling = null, nt = en;
                    } while (nt !== null);
                  }
                }
                Ke = m;
              }
            }
            if ((m.subtreeFlags & 2064) !== 0 && x !== null) x.return = m, Ke = x;
            else e: for (; Ke !== null; ) {
              if (m = Ke, (m.flags & 2048) !== 0) switch (m.tag) {
                case 0:
                case 11:
                case 15:
                  Va(9, m, m.return);
              }
              var he = m.sibling;
              if (he !== null) {
                he.return = m.return, Ke = he;
                break e;
              }
              Ke = m.return;
            }
          }
          var se = t.current;
          for (Ke = se; Ke !== null; ) {
            x = Ke;
            var ye = x.child;
            if ((x.subtreeFlags & 2064) !== 0 && ye !== null) ye.return = x, Ke = ye;
            else e: for (x = se; Ke !== null; ) {
              if (V = Ke, (V.flags & 2048) !== 0) try {
                switch (V.tag) {
                  case 0:
                  case 11:
                  case 15:
                    Bu(9, V);
                }
              } catch (st) {
                Zt(V, V.return, st);
              }
              if (V === x) {
                Ke = null;
                break e;
              }
              var ze = V.sibling;
              if (ze !== null) {
                ze.return = V.return, Ke = ze;
                break e;
              }
              Ke = V.return;
            }
          }
          if (Rt = d, Ui(), In && typeof In.onPostCommitFiberRoot == "function") try {
            In.onPostCommitFiberRoot(Gr, t);
          } catch {
          }
          c = !0;
        }
        return c;
      } finally {
        Nt = a, br.transition = i;
      }
    }
    return !1;
  }
  function b1(t, i, a) {
    i = wo(a, i), i = Hg(t, i, 1), t = Hi(t, i, 1), i = zn(), t !== null && (ma(t, 1, i), Qn(t, i));
  }
  function Zt(t, i, a) {
    if (t.tag === 3) b1(t, t, a);
    else for (; i !== null; ) {
      if (i.tag === 3) {
        b1(i, t, a);
        break;
      } else if (i.tag === 1) {
        var c = i.stateNode;
        if (typeof i.type.getDerivedStateFromError == "function" || typeof c.componentDidCatch == "function" && (Xi === null || !Xi.has(c))) {
          t = wo(a, t), t = Yg(i, t, 1), i = Hi(i, t, 1), t = zn(), i !== null && (ma(i, 1, t), Qn(i, t));
          break;
        }
      }
      i = i.return;
    }
  }
  function NS(t, i, a) {
    var c = t.pingCache;
    c !== null && c.delete(i), i = zn(), t.pingedLanes |= t.suspendedLanes & a, gn === t && (kn & a) === a && (un === 4 || un === 3 && (kn & 130023424) === kn && 500 > gt() - th ? Cs(t, 0) : eh |= a), Qn(t, i);
  }
  function C1(t, i) {
    i === 0 && ((t.mode & 1) === 0 ? i = 1 : (i = nu, nu <<= 1, (nu & 130023424) === 0 && (nu = 4194304)));
    var a = zn();
    t = mi(t, i), t !== null && (ma(t, i, a), Qn(t, a));
  }
  function OS(t) {
    var i = t.memoizedState, a = 0;
    i !== null && (a = i.retryLane), C1(t, a);
  }
  function IS(t, i) {
    var a = 0;
    switch (t.tag) {
      case 13:
        var c = t.stateNode, d = t.memoizedState;
        d !== null && (a = d.retryLane);
        break;
      case 19:
        c = t.stateNode;
        break;
      default:
        throw Error(n(314));
    }
    c !== null && c.delete(i), C1(t, a);
  }
  var R1;
  R1 = function(t, i, a) {
    if (t !== null) if (t.memoizedProps !== i.pendingProps || Xn.current) qn = !0;
    else {
      if ((t.lanes & a) === 0 && (i.flags & 128) === 0) return qn = !1, ES(t, i, a);
      qn = (t.flags & 131072) !== 0;
    }
    else qn = !1, Ht && (i.flags & 1048576) !== 0 && lg(i, Eu, i.index);
    switch (i.lanes = 0, i.tag) {
      case 2:
        var c = i.type;
        zu(t, i), t = i.pendingProps;
        var d = ho(i, Cn.current);
        _o(i, a), d = Dd(null, i, c, t, d, a);
        var m = Ld();
        return i.flags |= 1, typeof d == "object" && d !== null && typeof d.render == "function" && d.$$typeof === void 0 ? (i.tag = 1, i.memoizedState = null, i.updateQueue = null, Gn(c) ? (m = !0, wu(i)) : m = !1, i.memoizedState = d.state !== null && d.state !== void 0 ? d.state : null, Td(i), d.updater = Iu, i.stateNode = d, d._reactInternals = i, zd(i, c, t, a), i = Ud(null, i, c, !0, m, a)) : (i.tag = 0, Ht && m && md(i), jn(null, i, d, a), i = i.child), i;
      case 16:
        c = i.elementType;
        e: {
          switch (zu(t, i), t = i.pendingProps, d = c._init, c = d(c._payload), i.type = c, d = i.tag = zS(c), t = $r(c, t), d) {
            case 0:
              i = Vd(null, i, c, t, a);
              break e;
            case 1:
              i = t1(null, i, c, t, a);
              break e;
            case 11:
              i = Kg(null, i, c, t, a);
              break e;
            case 14:
              i = Qg(null, i, c, $r(c.type, t), a);
              break e;
          }
          throw Error(n(
            306,
            c,
            ""
          ));
        }
        return i;
      case 0:
        return c = i.type, d = i.pendingProps, d = i.elementType === c ? d : $r(c, d), Vd(t, i, c, d, a);
      case 1:
        return c = i.type, d = i.pendingProps, d = i.elementType === c ? d : $r(c, d), t1(t, i, c, d, a);
      case 3:
        e: {
          if (n1(i), t === null) throw Error(n(387));
          c = i.pendingProps, m = i.memoizedState, d = m.element, vg(t, i), Au(i, c, null, a);
          var x = i.memoizedState;
          if (c = x.element, m.isDehydrated) if (m = { element: c, isDehydrated: !1, cache: x.cache, pendingSuspenseBoundaries: x.pendingSuspenseBoundaries, transitions: x.transitions }, i.updateQueue.baseState = m, i.memoizedState = m, i.flags & 256) {
            d = wo(Error(n(423)), i), i = r1(t, i, c, a, d);
            break e;
          } else if (c !== d) {
            d = wo(Error(n(424)), i), i = r1(t, i, c, a, d);
            break e;
          } else for (ur = $i(i.stateNode.containerInfo.firstChild), lr = i, Ht = !0, zr = null, a = mg(i, null, c, a), i.child = a; a; ) a.flags = a.flags & -3 | 4096, a = a.sibling;
          else {
            if (go(), c === d) {
              i = vi(t, i, a);
              break e;
            }
            jn(t, i, c, a);
          }
          i = i.child;
        }
        return i;
      case 5:
        return xg(i), t === null && yd(i), c = i.type, d = i.pendingProps, m = t !== null ? t.memoizedProps : null, x = d.children, ud(c, d) ? x = null : m !== null && ud(c, m) && (i.flags |= 32), e1(t, i), jn(t, i, x, a), i.child;
      case 6:
        return t === null && yd(i), null;
      case 13:
        return i1(t, i, a);
      case 4:
        return Md(i, i.stateNode.containerInfo), c = i.pendingProps, t === null ? i.child = vo(i, null, c, a) : jn(t, i, c, a), i.child;
      case 11:
        return c = i.type, d = i.pendingProps, d = i.elementType === c ? d : $r(c, d), Kg(t, i, c, d, a);
      case 7:
        return jn(t, i, i.pendingProps, a), i.child;
      case 8:
        return jn(t, i, i.pendingProps.children, a), i.child;
      case 12:
        return jn(t, i, i.pendingProps.children, a), i.child;
      case 10:
        e: {
          if (c = i.type._context, d = i.pendingProps, m = i.memoizedProps, x = d.value, Vt(bu, c._currentValue), c._currentValue = x, m !== null) if (jr(m.value, x)) {
            if (m.children === d.children && !Xn.current) {
              i = vi(t, i, a);
              break e;
            }
          } else for (m = i.child, m !== null && (m.return = i); m !== null; ) {
            var V = m.dependencies;
            if (V !== null) {
              x = m.child;
              for (var J = V.firstContext; J !== null; ) {
                if (J.context === c) {
                  if (m.tag === 1) {
                    J = gi(-1, a & -a), J.tag = 2;
                    var xe = m.updateQueue;
                    if (xe !== null) {
                      xe = xe.shared;
                      var Le = xe.pending;
                      Le === null ? J.next = J : (J.next = Le.next, Le.next = J), xe.pending = J;
                    }
                  }
                  m.lanes |= a, J = m.alternate, J !== null && (J.lanes |= a), kd(
                    m.return,
                    a,
                    i
                  ), V.lanes |= a;
                  break;
                }
                J = J.next;
              }
            } else if (m.tag === 10) x = m.type === i.type ? null : m.child;
            else if (m.tag === 18) {
              if (x = m.return, x === null) throw Error(n(341));
              x.lanes |= a, V = x.alternate, V !== null && (V.lanes |= a), kd(x, a, i), x = m.sibling;
            } else x = m.child;
            if (x !== null) x.return = m;
            else for (x = m; x !== null; ) {
              if (x === i) {
                x = null;
                break;
              }
              if (m = x.sibling, m !== null) {
                m.return = x.return, x = m;
                break;
              }
              x = x.return;
            }
            m = x;
          }
          jn(t, i, d.children, a), i = i.child;
        }
        return i;
      case 9:
        return d = i.type, c = i.pendingProps.children, _o(i, a), d = Tr(d), c = c(d), i.flags |= 1, jn(t, i, c, a), i.child;
      case 14:
        return c = i.type, d = $r(c, i.pendingProps), d = $r(c.type, d), Qg(t, i, c, d, a);
      case 15:
        return Zg(t, i, i.type, i.pendingProps, a);
      case 17:
        return c = i.type, d = i.pendingProps, d = i.elementType === c ? d : $r(c, d), zu(t, i), i.tag = 1, Gn(c) ? (t = !0, wu(i)) : t = !1, _o(i, a), Ug(i, c, d), zd(i, c, d, a), Ud(null, i, c, !0, t, a);
      case 19:
        return o1(t, i, a);
      case 22:
        return Jg(t, i, a);
    }
    throw Error(n(156, i.tag));
  };
  function A1(t, i) {
    return It(t, i);
  }
  function jS(t, i, a, c) {
    this.tag = t, this.key = a, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = i, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = c, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function Cr(t, i, a, c) {
    return new jS(t, i, a, c);
  }
  function uh(t) {
    return t = t.prototype, !(!t || !t.isReactComponent);
  }
  function zS(t) {
    if (typeof t == "function") return uh(t) ? 1 : 0;
    if (t != null) {
      if (t = t.$$typeof, t === U) return 11;
      if (t === S) return 14;
    }
    return 2;
  }
  function Qi(t, i) {
    var a = t.alternate;
    return a === null ? (a = Cr(t.tag, i, t.key, t.mode), a.elementType = t.elementType, a.type = t.type, a.stateNode = t.stateNode, a.alternate = t, t.alternate = a) : (a.pendingProps = i, a.type = t.type, a.flags = 0, a.subtreeFlags = 0, a.deletions = null), a.flags = t.flags & 14680064, a.childLanes = t.childLanes, a.lanes = t.lanes, a.child = t.child, a.memoizedProps = t.memoizedProps, a.memoizedState = t.memoizedState, a.updateQueue = t.updateQueue, i = t.dependencies, a.dependencies = i === null ? null : { lanes: i.lanes, firstContext: i.firstContext }, a.sibling = t.sibling, a.index = t.index, a.ref = t.ref, a;
  }
  function Ku(t, i, a, c, d, m) {
    var x = 2;
    if (c = t, typeof t == "function") uh(t) && (x = 1);
    else if (typeof t == "string") x = 5;
    else e: switch (t) {
      case M:
        return As(a.children, d, m, i);
      case F:
        x = 8, d |= 8;
        break;
      case B:
        return t = Cr(12, a, i, d | 2), t.elementType = B, t.lanes = m, t;
      case N:
        return t = Cr(13, a, i, d), t.elementType = N, t.lanes = m, t;
      case I:
        return t = Cr(19, a, i, d), t.elementType = I, t.lanes = m, t;
      case $:
        return Qu(a, d, m, i);
      default:
        if (typeof t == "object" && t !== null) switch (t.$$typeof) {
          case O:
            x = 10;
            break e;
          case z:
            x = 9;
            break e;
          case U:
            x = 11;
            break e;
          case S:
            x = 14;
            break e;
          case oe:
            x = 16, c = null;
            break e;
        }
        throw Error(n(130, t == null ? t : typeof t, ""));
    }
    return i = Cr(x, a, i, d), i.elementType = t, i.type = c, i.lanes = m, i;
  }
  function As(t, i, a, c) {
    return t = Cr(7, t, c, i), t.lanes = a, t;
  }
  function Qu(t, i, a, c) {
    return t = Cr(22, t, c, i), t.elementType = $, t.lanes = a, t.stateNode = { isHidden: !1 }, t;
  }
  function ch(t, i, a) {
    return t = Cr(6, t, null, i), t.lanes = a, t;
  }
  function fh(t, i, a) {
    return i = Cr(4, t.children !== null ? t.children : [], t.key, i), i.lanes = a, i.stateNode = { containerInfo: t.containerInfo, pendingChildren: null, implementation: t.implementation }, i;
  }
  function $S(t, i, a, c, d) {
    this.tag = i, this.containerInfo = t, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = jf(0), this.expirationTimes = jf(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = jf(0), this.identifierPrefix = c, this.onRecoverableError = d, this.mutableSourceEagerHydrationData = null;
  }
  function dh(t, i, a, c, d, m, x, V, J) {
    return t = new $S(t, i, a, V, J), i === 1 ? (i = 1, m === !0 && (i |= 8)) : i = 0, m = Cr(3, null, null, i), t.current = m, m.stateNode = t, m.memoizedState = { element: c, isDehydrated: a, cache: null, transitions: null, pendingSuspenseBoundaries: null }, Td(m), t;
  }
  function BS(t, i, a) {
    var c = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return { $$typeof: C, key: c == null ? null : "" + c, children: t, containerInfo: i, implementation: a };
  }
  function P1(t) {
    if (!t) return Vi;
    t = t._reactInternals;
    e: {
      if (ht(t) !== t || t.tag !== 1) throw Error(n(170));
      var i = t;
      do {
        switch (i.tag) {
          case 3:
            i = i.stateNode.context;
            break e;
          case 1:
            if (Gn(i.type)) {
              i = i.stateNode.__reactInternalMemoizedMergedChildContext;
              break e;
            }
        }
        i = i.return;
      } while (i !== null);
      throw Error(n(171));
    }
    if (t.tag === 1) {
      var a = t.type;
      if (Gn(a)) return sg(t, a, i);
    }
    return i;
  }
  function D1(t, i, a, c, d, m, x, V, J) {
    return t = dh(a, c, !0, t, d, m, x, V, J), t.context = P1(null), a = t.current, c = zn(), d = qi(a), m = gi(c, d), m.callback = i ?? null, Hi(a, m, d), t.current.lanes = d, ma(t, d, c), Qn(t, c), t;
  }
  function Zu(t, i, a, c) {
    var d = i.current, m = zn(), x = qi(d);
    return a = P1(a), i.context === null ? i.context = a : i.pendingContext = a, i = gi(m, x), i.payload = { element: t }, c = c === void 0 ? null : c, c !== null && (i.callback = c), t = Hi(d, i, x), t !== null && (Ur(t, d, x, m), Ru(t, d, x)), x;
  }
  function Ju(t) {
    if (t = t.current, !t.child) return null;
    switch (t.child.tag) {
      case 5:
        return t.child.stateNode;
      default:
        return t.child.stateNode;
    }
  }
  function L1(t, i) {
    if (t = t.memoizedState, t !== null && t.dehydrated !== null) {
      var a = t.retryLane;
      t.retryLane = a !== 0 && a < i ? a : i;
    }
  }
  function hh(t, i) {
    L1(t, i), (t = t.alternate) && L1(t, i);
  }
  function VS() {
    return null;
  }
  var F1 = typeof reportError == "function" ? reportError : function(t) {
    console.error(t);
  };
  function ph(t) {
    this._internalRoot = t;
  }
  ec.prototype.render = ph.prototype.render = function(t) {
    var i = this._internalRoot;
    if (i === null) throw Error(n(409));
    Zu(t, i, null, null);
  }, ec.prototype.unmount = ph.prototype.unmount = function() {
    var t = this._internalRoot;
    if (t !== null) {
      this._internalRoot = null;
      var i = t.containerInfo;
      bs(function() {
        Zu(null, t, null, null);
      }), i[fi] = null;
    }
  };
  function ec(t) {
    this._internalRoot = t;
  }
  ec.prototype.unstable_scheduleHydration = function(t) {
    if (t) {
      var i = vm();
      t = { blockedOn: null, target: t, priority: i };
      for (var a = 0; a < Ii.length && i !== 0 && i < Ii[a].priority; a++) ;
      Ii.splice(a, 0, t), a === 0 && xm(t);
    }
  };
  function mh(t) {
    return !(!t || t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11);
  }
  function tc(t) {
    return !(!t || t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11 && (t.nodeType !== 8 || t.nodeValue !== " react-mount-point-unstable "));
  }
  function N1() {
  }
  function US(t, i, a, c, d) {
    if (d) {
      if (typeof c == "function") {
        var m = c;
        c = function() {
          var xe = Ju(x);
          m.call(xe);
        };
      }
      var x = D1(i, c, t, 0, null, !1, !1, "", N1);
      return t._reactRootContainer = x, t[fi] = x.current, Ra(t.nodeType === 8 ? t.parentNode : t), bs(), x;
    }
    for (; d = t.lastChild; ) t.removeChild(d);
    if (typeof c == "function") {
      var V = c;
      c = function() {
        var xe = Ju(J);
        V.call(xe);
      };
    }
    var J = dh(t, 0, !1, null, null, !1, !1, "", N1);
    return t._reactRootContainer = J, t[fi] = J.current, Ra(t.nodeType === 8 ? t.parentNode : t), bs(function() {
      Zu(i, J, a, c);
    }), J;
  }
  function nc(t, i, a, c, d) {
    var m = a._reactRootContainer;
    if (m) {
      var x = m;
      if (typeof d == "function") {
        var V = d;
        d = function() {
          var J = Ju(x);
          V.call(J);
        };
      }
      Zu(i, x, t, d);
    } else x = US(a, i, t, d, c);
    return Ju(x);
  }
  mm = function(t) {
    switch (t.tag) {
      case 3:
        var i = t.stateNode;
        if (i.current.memoizedState.isDehydrated) {
          var a = pa(i.pendingLanes);
          a !== 0 && (zf(i, a | 1), Qn(i, gt()), (Rt & 6) === 0 && (Eo = gt() + 500, Ui()));
        }
        break;
      case 13:
        bs(function() {
          var c = mi(t, 1);
          if (c !== null) {
            var d = zn();
            Ur(c, t, 1, d);
          }
        }), hh(t, 1);
    }
  }, $f = function(t) {
    if (t.tag === 13) {
      var i = mi(t, 134217728);
      if (i !== null) {
        var a = zn();
        Ur(i, t, 134217728, a);
      }
      hh(t, 134217728);
    }
  }, gm = function(t) {
    if (t.tag === 13) {
      var i = qi(t), a = mi(t, i);
      if (a !== null) {
        var c = zn();
        Ur(a, t, i, c);
      }
      hh(t, i);
    }
  }, vm = function() {
    return Nt;
  }, ym = function(t, i) {
    var a = Nt;
    try {
      return Nt = t, i();
    } finally {
      Nt = a;
    }
  }, $e = function(t, i, a) {
    switch (i) {
      case "input":
        if (G(t, a), i = a.name, a.type === "radio" && i != null) {
          for (a = t; a.parentNode; ) a = a.parentNode;
          for (a = a.querySelectorAll("input[name=" + JSON.stringify("" + i) + '][type="radio"]'), i = 0; i < a.length; i++) {
            var c = a[i];
            if (c !== t && c.form === t.form) {
              var d = _u(c);
              if (!d) throw Error(n(90));
              me(c), G(c, d);
            }
          }
        }
        break;
      case "textarea":
        _e(t, a);
        break;
      case "select":
        i = a.value, i != null && ue(t, !!a.multiple, i, !1);
    }
  }, Ye = oh, yt = bs;
  var WS = { usingClientEntryPoint: !1, Events: [Da, co, _u, wt, ot, oh] }, Ya = { findFiberByHostInstance: _s, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }, HS = { bundleType: Ya.bundleType, version: Ya.version, rendererPackageName: Ya.rendererPackageName, rendererConfig: Ya.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: P.ReactCurrentDispatcher, findHostInstanceByFiber: function(t) {
    return t = $t(t), t === null ? null : t.stateNode;
  }, findFiberByHostInstance: Ya.findFiberByHostInstance || VS, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var rc = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!rc.isDisabled && rc.supportsFiber) try {
      Gr = rc.inject(HS), In = rc;
    } catch {
    }
  }
  return Zn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = WS, Zn.createPortal = function(t, i) {
    var a = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!mh(i)) throw Error(n(200));
    return BS(t, i, null, a);
  }, Zn.createRoot = function(t, i) {
    if (!mh(t)) throw Error(n(299));
    var a = !1, c = "", d = F1;
    return i != null && (i.unstable_strictMode === !0 && (a = !0), i.identifierPrefix !== void 0 && (c = i.identifierPrefix), i.onRecoverableError !== void 0 && (d = i.onRecoverableError)), i = dh(t, 1, !1, null, null, a, !1, c, d), t[fi] = i.current, Ra(t.nodeType === 8 ? t.parentNode : t), new ph(i);
  }, Zn.findDOMNode = function(t) {
    if (t == null) return null;
    if (t.nodeType === 1) return t;
    var i = t._reactInternals;
    if (i === void 0)
      throw typeof t.render == "function" ? Error(n(188)) : (t = Object.keys(t).join(","), Error(n(268, t)));
    return t = $t(i), t = t === null ? null : t.stateNode, t;
  }, Zn.flushSync = function(t) {
    return bs(t);
  }, Zn.hydrate = function(t, i, a) {
    if (!tc(i)) throw Error(n(200));
    return nc(null, t, i, !0, a);
  }, Zn.hydrateRoot = function(t, i, a) {
    if (!mh(t)) throw Error(n(405));
    var c = a != null && a.hydratedSources || null, d = !1, m = "", x = F1;
    if (a != null && (a.unstable_strictMode === !0 && (d = !0), a.identifierPrefix !== void 0 && (m = a.identifierPrefix), a.onRecoverableError !== void 0 && (x = a.onRecoverableError)), i = D1(i, null, t, 1, a ?? null, d, !1, m, x), t[fi] = i.current, Ra(t), c) for (t = 0; t < c.length; t++) a = c[t], d = a._getVersion, d = d(a._source), i.mutableSourceEagerHydrationData == null ? i.mutableSourceEagerHydrationData = [a, d] : i.mutableSourceEagerHydrationData.push(
      a,
      d
    );
    return new ec(i);
  }, Zn.render = function(t, i, a) {
    if (!tc(i)) throw Error(n(200));
    return nc(null, t, i, !1, a);
  }, Zn.unmountComponentAtNode = function(t) {
    if (!tc(t)) throw Error(n(40));
    return t._reactRootContainer ? (bs(function() {
      nc(null, null, t, !1, function() {
        t._reactRootContainer = null, t[fi] = null;
      });
    }), !0) : !1;
  }, Zn.unstable_batchedUpdates = oh, Zn.unstable_renderSubtreeIntoContainer = function(t, i, a, c) {
    if (!tc(a)) throw Error(n(200));
    if (t == null || t._reactInternals === void 0) throw Error(n(38));
    return nc(t, i, a, !1, c);
  }, Zn.version = "18.3.1-next-f1338f8080-20240426", Zn;
}
var W1;
function s_() {
  if (W1) return yh.exports;
  W1 = 1;
  function r() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r);
      } catch (e) {
        console.error(e);
      }
  }
  return r(), yh.exports = JS(), yh.exports;
}
var H1;
function ek() {
  if (H1) return ic;
  H1 = 1;
  var r = s_();
  return ic.createRoot = r.createRoot, ic.hydrateRoot = r.hydrateRoot, ic;
}
var tk = ek(), Rr = s_();
const Y1 = {
  dark: {
    "--cn-panel": "rgba(38, 35, 46, 0.72)",
    "--cn-solid": "#26232e",
    "--cn-edge": "rgba(255, 255, 255, 0.08)",
    "--cn-highlight": "rgba(255, 255, 255, 0.07)",
    "--cn-shadow": "0 24px 48px -20px rgba(0, 0, 0, 0.8), 0 6px 16px -8px rgba(0, 0, 0, 0.5)",
    "--cn-text": "#f4f4f5",
    "--cn-muted": "rgba(244, 244, 245, 0.56)",
    "--cn-hover": "rgba(255, 255, 255, 0.06)",
    "--cn-ring": "rgba(244, 244, 245, 0.55)",
    "--cn-tile": "linear-gradient(180deg, #34303d 0%, #27242f 100%)",
    "--cn-tile-rim": "inset 0 0 0 1px rgba(255, 255, 255, 0.06), inset 0 1px 0 rgba(255, 255, 255, 0.1), 0 4px 10px -4px rgba(0, 0, 0, 0.6)",
    "--cn-cta": "linear-gradient(180deg, #ffffff 0%, #ebebf0 100%)",
    "--cn-cta-ink": "#121016",
    "--cn-cta-shadow": "inset 0 1px 0 rgba(255, 255, 255, 0.9), 0 6px 16px -6px rgba(0, 0, 0, 0.6)",
    "--cn-cta-hover": "brightness(0.94)"
  },
  light: {
    "--cn-panel": "rgba(244, 244, 246, 0.84)",
    "--cn-solid": "#f4f4f6",
    "--cn-edge": "rgba(24, 24, 27, 0.07)",
    "--cn-highlight": "rgba(255, 255, 255, 0.95)",
    "--cn-shadow": "0 24px 48px -24px rgba(24, 24, 27, 0.3), 0 6px 16px -10px rgba(24, 24, 27, 0.16)",
    "--cn-text": "#18181b",
    "--cn-muted": "rgba(24, 24, 27, 0.56)",
    "--cn-hover": "rgba(24, 24, 27, 0.05)",
    "--cn-ring": "rgba(24, 24, 27, 0.45)",
    "--cn-tile": "linear-gradient(180deg, #ffffff 0%, #f8f8fa 100%)",
    "--cn-tile-rim": "inset 0 0 0 1px rgba(24, 24, 27, 0.07), inset 0 1px 0 rgba(255, 255, 255, 1), 0 4px 10px -5px rgba(24, 24, 27, 0.22)",
    "--cn-cta": "linear-gradient(180deg, #2c2c31 0%, #18181b 100%)",
    "--cn-cta-ink": "#ffffff",
    "--cn-cta-shadow": "inset 0 1px 0 rgba(255, 255, 255, 0.12), 0 6px 14px -6px rgba(24, 24, 27, 0.45)",
    "--cn-cta-hover": "brightness(1.25)"
  }
}, nk = "card-nav", rk = "card-nav__panel", ik = "card-nav__rim", sk = "card-nav__bar", ok = "card-nav__menu", ak = "card-nav__burger", lk = "card-nav__line card-nav__line--top", uk = "card-nav__line card-nav__line--bottom", ck = "card-nav__menu-label", fk = "card-nav__word card-nav__word--open", dk = "card-nav__word card-nav__word--close", hk = "card-nav__logo", pk = "card-nav__cta", mk = "card-nav__cta card-nav__cta--wide", gk = "card-nav__content", vk = "card-nav__cards", yk = "card-nav__card", _k = "card-nav__card-head", xk = "card-nav__label", wk = "card-nav__description", Sk = "card-nav__links", kk = "card-nav__link", Ek = "card-nav__arrow", Tk = "card-nav__arrow-icon card-nav__arrow-icon--out", Mk = "card-nav__arrow-icon card-nav__arrow-icon--in", bk = [
  {
    label: "About",
    description: "The people and the story behind the studio.",
    links: [
      { label: "Company", href: "#" },
      { label: "Careers", href: "#" }
    ]
  },
  {
    label: "Projects",
    description: "Selected work from the last few years.",
    links: [
      { label: "Featured", href: "#" },
      { label: "Case studies", href: "#" }
    ]
  },
  {
    label: "Contact",
    description: "Say hello, we read everything.",
    links: [
      { label: "Email", href: "#" },
      { label: "X", href: "#" },
      { label: "LinkedIn", href: "#" }
    ]
  }
], Ck = 560, X1 = "cubic-bezier(0.22, 1, 0.36, 1)", Ga = (r, e, n) => Math.min(n, Math.max(e, r)), Rk = (r) => 1 - (1 - r) ** 3, Ak = (r) => {
  const e = String(r || "").trim().replace("#", "");
  if (!/^([0-9a-f]{3}|[0-9a-f]{6})$/i.test(e)) return null;
  const n = e.length === 3 ? e.split("").map((l) => l + l).join("") : e, s = (l) => {
    const u = parseInt(n.slice(l, l + 2), 16) / 255;
    return u <= 0.04045 ? u / 12.92 : ((u + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * s(0) + 0.7152 * s(2) + 0.0722 * s(4) > 0.36 ? "#121016" : "#ffffff";
}, Pk = ({
  logo: r,
  logoAlt: e = "Logo",
  logoHref: n = "#",
  items: s = bk,
  cta: o,
  theme: l = "dark",
  surface: u = "glass",
  openOn: f = "click",
  cardEffect: h = "rise",
  stagger: p = 0.12,
  bounce: g = 0.2,
  speed: v = 1,
  cardHeight: _ = 176,
  maxWidth: y = 800,
  accentColor: E,
  lowMotion: w = !1,
  menuLabel: b = !0,
  intro: L = !0,
  defaultOpen: j = !1,
  open: H,
  onOpenChange: P,
  linkComponent: R = "a",
  onLinkClick: C,
  ariaLabel: M = "Main",
  className: F = "",
  style: B
}) => {
  const O = ee.useId(), z = ee.useRef(null), U = ee.useRef(null), N = ee.useRef(null), I = ee.useRef(null), S = ee.useRef([]), oe = ee.useRef(null), $ = ee.useRef(0), te = ee.useRef(null), ie = ee.useRef(L), [k, A] = ee.useState(j), [K, ge] = ee.useState(!1), [ce, ne] = ee.useState(j), Q = H !== void 0, D = !!o, W = Q ? H : k, Y = {
    open: W,
    cardEffect: h,
    stagger: Ga(p, 0, 0.3),
    bounce: Ga(g, 0, 1),
    speed: Ga(v, 0.2, 3)
  }, q = ee.useRef(Y);
  q.current = Y;
  const re = Y1[l] ?? Y1.dark, me = {
    ...re,
    "--cn-max": `${y}px`,
    "--cn-bar": "60px",
    "--cn-inset": "8px",
    "--cn-gap": "8px",
    "--cn-radius": "18px",
    "--cn-logo": "24px",
    "--cn-card": `${_}px`
  };
  u === "glass" && (me["--cn-blur"] = "blur(20px) saturate(1.6)"), u === "solid" && (me["--cn-panel"] = re["--cn-solid"], me["--cn-blur"] = "none"), E && (me["--cn-cta"] = E, me["--cn-cta-ink"] = Ak(E) || "#ffffff", me["--cn-cta-shadow"] = "inset 0 1px 0 rgba(255, 255, 255, 0.22), 0 6px 16px -6px rgba(0, 0, 0, 0.45)", me["--cn-cta-hover"] = "brightness(1.08)");
  const ve = (Z) => {
    Z !== W && (Q || A(Z), P == null || P(Z));
  }, fe = ee.useRef(ve);
  fe.current = ve, ee.useEffect(() => {
    var Oe;
    const Z = U.current, ue = N.current;
    if (!Z || !ue) return;
    const ae = w || ((Oe = window.matchMedia) == null ? void 0 : Oe.call(window, "(prefers-reduced-motion: reduce)").matches), le = { p: q.current.open ? 1 : 0, v: 0, height: ue.offsetHeight, bar: 60 };
    let _e = 0, be = 0;
    const we = () => {
      const Ee = q.current;
      le.bar = parseFloat(getComputedStyle(Z).getPropertyValue("--cn-bar")) || 60, Z.style.height = `${le.bar + Math.max(0, le.p) * le.height}px`;
      const Re = S.current.filter(Boolean), ke = Re.length, Ce = ke > 1 ? Math.min(Ee.stagger, 0.7 / (ke - 1)) : 0, Ve = 1 - Ce * (ke - 1);
      Re.forEach((Ne, Ue) => {
        const He = Ga((le.p - Ue * Ce) / Math.max(Ve, 0.05), 0, 1), Pe = Rk(He);
        Ee.cardEffect === "unfold" ? (Ne.style.transform = `translateY(${(1 - Pe) * -10}px) rotateX(${(1 - Pe) * -72}deg)`, Ne.style.opacity = `${Ga(He * 1.8, 0, 1)}`, Ne.style.filter = "") : Ee.cardEffect === "fade" ? (Ne.style.transform = `translateY(${(1 - Pe) * 6}px)`, Ne.style.opacity = `${Pe}`, Ne.style.filter = Pe < 0.999 ? `blur(${(1 - Pe) * 6}px)` : "") : (Ne.style.transform = `translateY(${(1 - Pe) * 26}px) scale(${0.97 + 0.03 * Pe})`, Ne.style.opacity = `${Pe}`, Ne.style.filter = "");
      });
    }, Se = (Ee) => {
      _e = 0;
      const Re = q.current, ke = be ? Math.min(0.05, (Ee - be) / 1e3) : 1 / 60;
      be = Ee;
      const Ce = Re.open ? 1 : 0;
      if (ae)
        le.p = Ce, le.v = 0;
      else {
        const Ne = 160 * Re.speed * Re.speed, Ue = Re.open ? 1 - 0.68 * Re.bounce : 1, He = Math.ceil(ke / (1 / 240)), Pe = ke / He;
        for (let $e = 0; $e < He; $e++)
          le.v += (-Ne * (le.p - Ce) - 2 * Ue * Math.sqrt(Ne) * le.v) * Pe, le.p += le.v * Pe;
      }
      const Ve = Math.abs(le.p - Ce) < 5e-4 && Math.abs(le.v) < 2e-3;
      Ve && (le.p = Ce, le.v = 0), we(), Ve && Ce === 0 && ne(!1), Ve || (_e = requestAnimationFrame(Se));
    }, Te = () => {
      _e || (be = 0, _e = requestAnimationFrame(Se));
    };
    oe.current = {
      wake: Te,
      refresh: () => {
        le.height = ue.offsetHeight, we();
      }
    }, we();
    const Ae = new ResizeObserver(() => {
      le.height = ue.offsetHeight, we();
    });
    return Ae.observe(ue), () => {
      cancelAnimationFrame(_e), Ae.disconnect(), oe.current = null;
    };
  }, [s.length, D, K]), ee.useLayoutEffect(() => {
    var Z, ue;
    W && ne(!0), (Z = oe.current) == null || Z.refresh(), (ue = oe.current) == null || ue.wake();
  }, [W]), ee.useEffect(() => {
    var Z;
    (Z = oe.current) == null || Z.refresh();
  }), ee.useLayoutEffect(() => {
    const Z = z.current;
    if (!Z) return;
    const ue = () => ge(Z.offsetWidth < Ck);
    ue();
    const ae = new ResizeObserver(ue);
    return ae.observe(Z), () => ae.disconnect();
  }, []), ee.useEffect(() => {
    if (!W) return;
    const Z = (ae) => {
      var _e;
      const le = ae.target;
      le instanceof Node && ((_e = z.current) != null && _e.contains(le)) || fe.current(!1);
    }, ue = (ae) => {
      var le;
      ae.key === "Escape" && (fe.current(!1), (le = I.current) == null || le.focus());
    };
    return document.addEventListener("pointerdown", Z), document.addEventListener("keydown", ue), () => {
      document.removeEventListener("pointerdown", Z), document.removeEventListener("keydown", ue);
    };
  }, [W]), ee.useEffect(() => () => window.clearTimeout($.current), []), ee.useLayoutEffect(() => {
    var be;
    const Z = U.current, ue = te.current;
    if (!Z || !ue || !ie.current || (ie.current = !1, (be = window.matchMedia) != null && be.call(window, "(prefers-reduced-motion: reduce)").matches)) return;
    const ae = Z.offsetWidth, le = Z.offsetHeight, _e = parseFloat(getComputedStyle(Z).borderTopLeftRadius) || 18;
    Z.animate(
      [
        { clipPath: `inset(0px ${Math.max(0, (ae - le) / 2)}px round ${le / 2}px)`, opacity: 0 },
        { clipPath: `inset(0px 0px round ${_e}px)`, opacity: 1 }
      ],
      { duration: 820, easing: X1, fill: "backwards" }
    ), Array.from(ue.children).forEach((we, Se) => {
      we.animate(
        [
          { opacity: 0, transform: "translateY(8px)" },
          { opacity: 1, transform: "translateY(0)" }
        ],
        { duration: 560, delay: 220 + Se * 70, easing: X1, fill: "backwards" }
      );
    });
  }, []);
  const de = f === "hover", pe = (Z) => {
    !de || Z.pointerType === "touch" || (window.clearTimeout($.current), ve(!0));
  }, G = (Z) => {
    !de || Z.pointerType === "touch" || (window.clearTimeout($.current), $.current = window.setTimeout(() => fe.current(!1), 160));
  }, Me = (Z, ue, ae) => Z.href ? /* @__PURE__ */ T.jsx(R, { href: Z.href, ...ue, children: ae }) : /* @__PURE__ */ T.jsx("button", { type: "button", ...ue, children: ae }), X = (Z, ue) => Me(
    Z,
    {
      className: ue ? mk : pk,
      tabIndex: ue && !W ? -1 : void 0,
      onClick: (ae) => {
        var le;
        (le = Z.onClick) == null || le.call(Z, ae), ue && ve(!1);
      }
    },
    Z.label
  );
  return /* @__PURE__ */ T.jsx(
    "div",
    {
      ref: z,
      className: [nk, F].filter(Boolean).join(" "),
      "data-open": W ? "" : void 0,
      "data-shown": ce || W ? "" : void 0,
      "data-narrow": K ? "" : void 0,
      style: { ...me, ...B },
      onPointerEnter: pe,
      onPointerLeave: G,
      children: /* @__PURE__ */ T.jsxs("nav", { ref: U, className: rk, "aria-label": M, children: [
        /* @__PURE__ */ T.jsxs("div", { ref: te, className: sk, children: [
          /* @__PURE__ */ T.jsxs(
            "button",
            {
              ref: I,
              type: "button",
              className: ok,
              "data-icon-only": b ? void 0 : "",
              "aria-expanded": W,
              "aria-controls": O,
              "aria-label": W ? "Close menu" : "Open menu",
              onClick: () => ve(!W),
              children: [
                /* @__PURE__ */ T.jsxs("span", { className: ak, "aria-hidden": "true", children: [
                  /* @__PURE__ */ T.jsx("span", { className: lk }),
                  /* @__PURE__ */ T.jsx("span", { className: uk })
                ] }),
                b && /* @__PURE__ */ T.jsxs("span", { className: ck, children: [
                  /* @__PURE__ */ T.jsx("span", { className: fk, "aria-hidden": W, children: "Menu" }),
                  /* @__PURE__ */ T.jsx("span", { className: dk, "aria-hidden": !W, children: "Close" })
                ] })
              ]
            }
          ),
          r && /* @__PURE__ */ T.jsx(R, { href: n, className: hk, "aria-label": e, children: typeof r == "string" ? /* @__PURE__ */ T.jsx("img", { src: r, alt: "", draggable: !1 }) : r }),
          o && !K && X(o, !1)
        ] }),
        /* @__PURE__ */ T.jsxs("div", { ref: N, id: O, className: gk, "aria-hidden": !W, children: [
          /* @__PURE__ */ T.jsx("div", { className: vk, children: s.map((Z, ue) => /* @__PURE__ */ T.jsxs(
            "div",
            {
              ref: (ae) => {
                S.current[ue] = ae;
              },
              className: yk,
              "data-tinted": Z.bgColor ? "" : void 0,
              style: Z.bgColor ? { background: Z.bgColor, color: Z.textColor } : void 0,
              children: [
                /* @__PURE__ */ T.jsxs("div", { className: _k, children: [
                  /* @__PURE__ */ T.jsx("span", { className: xk, children: Z.label }),
                  Z.description && /* @__PURE__ */ T.jsx("p", { className: wk, children: Z.description })
                ] }),
                /* @__PURE__ */ T.jsx("ul", { className: Sk, children: (Z.links ?? []).map((ae, le) => /* @__PURE__ */ T.jsx("li", { children: Me(
                  ae,
                  {
                    className: kk,
                    "aria-label": ae.ariaLabel,
                    tabIndex: W ? void 0 : -1,
                    onClick: (_e) => {
                      C == null || C(ae, Z, _e), ve(!1);
                    }
                  },
                  /* @__PURE__ */ T.jsxs(T.Fragment, { children: [
                    /* @__PURE__ */ T.jsxs("span", { className: Ek, "aria-hidden": "true", children: [
                      /* @__PURE__ */ T.jsx("svg", { className: Tk, width: "14", height: "14", viewBox: "0 0 16 16", fill: "none", stroke: "currentColor", children: /* @__PURE__ */ T.jsx("path", { d: "M2 8h12m-5-5 5 5-5 5" }) }),
                      /* @__PURE__ */ T.jsx("svg", { className: Mk, width: "14", height: "14", viewBox: "0 0 16 16", fill: "none", stroke: "currentColor", children: /* @__PURE__ */ T.jsx("path", { d: "M2 8h12m-5-5 5 5-5 5" }) })
                    ] }),
                    ae.label
                  ] })
                ) }, `${ae.label}-${le}`)) })
              ]
            },
            `${Z.label}-${ue}`
          )) }),
          o && K && /* @__PURE__ */ T.jsx(
            "div",
            {
              ref: (Z) => {
                S.current[s.length] = Z;
              },
              children: X(o, !0)
            }
          )
        ] }),
        /* @__PURE__ */ T.jsx("span", { className: ik })
      ] })
    }
  );
}, Dk = ["bottom", "top", "left", "right"], G1 = 12, Lk = 0.4, wh = 0.38, Fk = 450, dr = 9, ts = 9, al = 10, sc = 8, Ji = 8, Nk = "cubic-bezier(0.2, 1.25, 0.4, 1)", q1 = {
  dark: {
    "--dock-panel": "rgba(38, 35, 46, 0.66)",
    "--dock-panel-edge": "rgba(255, 255, 255, 0.08)",
    "--dock-panel-highlight": "rgba(255, 255, 255, 0.07)",
    "--dock-panel-shadow": "0 22px 44px -20px rgba(0, 0, 0, 0.8), 0 6px 16px -8px rgba(0, 0, 0, 0.5)",
    "--dock-tile": "linear-gradient(180deg, #3a3644 0%, #27242f 100%)",
    "--dock-tile-edge": "rgba(255, 255, 255, 0.07)",
    "--dock-tile-highlight": "rgba(255, 255, 255, 0.12)",
    "--dock-tile-shadow": "0 4px 10px -4px rgba(0, 0, 0, 0.7)",
    "--dock-ink": "#f4f4f5",
    "--dock-label": "#2a2731",
    "--dock-label-ink": "#f4f4f5",
    "--dock-dot": "rgba(255, 255, 255, 0.72)",
    "--dock-separator": "rgba(255, 255, 255, 0.12)",
    "--dock-press": "brightness(0.75)",
    "--dock-menu": "rgba(40, 37, 47, 0.8)",
    "--dock-menu-edge": "rgba(255, 255, 255, 0.13)",
    "--dock-menu-ink": "#f4f4f5",
    "--dock-menu-muted": "rgba(244, 244, 245, 0.42)",
    "--dock-menu-separator": "rgba(255, 255, 255, 0.1)",
    "--dock-menu-shadow": "0 18px 40px -12px rgba(0, 0, 0, 0.65), 0 3px 10px rgba(0, 0, 0, 0.3)"
  },
  light: {
    "--dock-panel": "rgba(240, 240, 243, 0.8)",
    "--dock-panel-edge": "rgba(24, 24, 27, 0.07)",
    "--dock-panel-highlight": "rgba(255, 255, 255, 0.95)",
    "--dock-panel-shadow": "0 22px 44px -22px rgba(24, 24, 27, 0.3), 0 6px 16px -10px rgba(24, 24, 27, 0.16)",
    "--dock-tile": "linear-gradient(180deg, #ffffff 0%, #f6f6f8 100%)",
    "--dock-tile-edge": "rgba(24, 24, 27, 0.08)",
    "--dock-tile-highlight": "rgba(255, 255, 255, 1)",
    "--dock-tile-shadow": "0 4px 10px -5px rgba(24, 24, 27, 0.25)",
    "--dock-ink": "#27272a",
    "--dock-label": "#ffffff",
    "--dock-label-ink": "#18181b",
    "--dock-dot": "rgba(24, 24, 27, 0.55)",
    "--dock-separator": "rgba(24, 24, 27, 0.12)",
    "--dock-press": "brightness(0.9)",
    "--dock-menu": "rgba(248, 248, 250, 0.86)",
    "--dock-menu-edge": "rgba(24, 24, 27, 0.1)",
    "--dock-menu-ink": "#18181b",
    "--dock-menu-muted": "rgba(24, 24, 27, 0.4)",
    "--dock-menu-separator": "rgba(24, 24, 27, 0.1)",
    "--dock-menu-shadow": "0 18px 40px -14px rgba(24, 24, 27, 0.3), 0 3px 10px rgba(24, 24, 27, 0.1)"
  }
}, Gc = typeof window > "u" ? ee.useEffect : ee.useLayoutEffect, Ok = (r) => r != null && r !== !1, qa = (r) => !!r && !r.separator && !r.disabled, Oo = (r, e, n) => Math.min(Math.max(r, e), Math.max(e, n)), Ik = (r, e, n, s) => {
  const o = al, l = (f, h) => `${(f + dr).toFixed(2)} ${(h + dr).toFixed(2)}`, u = (f, h, p, g, v, _) => {
    const y = (E, w) => l(f + p * E + v * w, h + g * E + _ * w);
    return `L ${y(-ts, 0)} L ${y(-ts * 0.18, dr * 0.82)} Q ${y(0, dr)} ${y(ts * 0.18, dr * 0.82)} L ${y(ts, 0)}`;
  };
  return [
    `M ${l(o, 0)}`,
    n === "top" ? u(s, 0, 1, 0, 0, -1) : "",
    `L ${l(r - o, 0)} A ${o} ${o} 0 0 1 ${l(r, o)}`,
    n === "right" ? u(r, s, 0, 1, 1, 0) : "",
    `L ${l(r, e - o)} A ${o} ${o} 0 0 1 ${l(r - o, e)}`,
    n === "bottom" ? u(s, e, -1, 0, 0, 1) : "",
    `L ${l(o, e)} A ${o} ${o} 0 0 1 ${l(0, e - o)}`,
    n === "left" ? u(0, s, 0, -1, -1, 0) : "",
    `L ${l(0, o)} A ${o} ${o} 0 0 1 ${l(o, 0)} Z`
  ].join(" ");
}, jk = () => /* @__PURE__ */ T.jsx("svg", { viewBox: "0 0 16 16", width: "12", height: "12", fill: "none", stroke: "currentColor", strokeWidth: "2", children: /* @__PURE__ */ T.jsx("path", { d: "M3.5 8.5l3 3 6-7", strokeLinecap: "round", strokeLinejoin: "round" }) }), zk = () => /* @__PURE__ */ T.jsx("svg", { viewBox: "0 0 16 16", width: "10", height: "10", fill: "none", stroke: "currentColor", strokeWidth: "2", children: /* @__PURE__ */ T.jsx("path", { d: "M6 3.5L10.5 8 6 12.5", strokeLinecap: "round", strokeLinejoin: "round" }) });
function o_({
  rows: r,
  label: e,
  side: n = null,
  point: s,
  edge: o,
  tokens: l,
  nested: u = !1,
  focusFirst: f = !1,
  closing: h = !1,
  pressingRef: p,
  onSelect: g,
  onDismiss: v,
  onBack: _,
  onEnter: y,
  onExited: E
}) {
  const w = ee.useRef(null), b = ee.useRef(null), L = ee.useRef(null), j = ee.useRef(null), H = ee.useRef(null), P = ee.useRef(null), R = ee.useRef([]), C = ee.useRef(null), M = ee.useRef(0), F = ee.useRef(!0), B = ee.useRef(!1), O = ee.useRef({}), [z, U] = ee.useState(-1), [N, I] = ee.useState(null), [S, oe] = ee.useState(!1), [$, te] = ee.useState(!1), ie = r.some((D) => D && !D.separator && D.checked !== void 0);
  O.current = { onSelect: g, onDismiss: v, onBack: _, onExited: E }, Gc(() => {
    var we, Se;
    const D = w.current, W = b.current, Y = L.current, q = H.current;
    if (!D || !W || !Y || !q) return;
    F.current = !0;
    const re = [D.firstElementChild, Y, j.current, W].filter(Boolean), { x: me, y: ve } = s ?? { x: 0, y: 0 }, fe = o ?? { left: 0, right: 0, top: 0 }, de = ((we = window.matchMedia) == null ? void 0 : we.call(window, "(prefers-reduced-motion: reduce)").matches) ?? !1;
    B.current = de;
    const pe = W.offsetWidth, G = W.offsetHeight, Me = document.documentElement.clientWidth, X = document.documentElement.clientHeight;
    let Z, ue, ae = 0, le;
    if (n === "bottom" || n === "top")
      Z = Oo(me - pe / 2, Ji, Me - Ji - pe), ue = n === "bottom" ? ve - dr - G : ve + dr, ae = Oo(me - Z, al + ts, pe - al - ts), le = `${ae}px ${n === "bottom" ? G + dr : -dr}px`;
    else if (n === "left" || n === "right")
      ue = Oo(ve - G / 2, Ji, X - Ji - G), Z = n === "right" ? me - dr - pe : me + dr, ae = Oo(ve - ue, al + ts, G - al - ts), le = `${n === "right" ? pe + dr : -dr}px ${ae}px`;
    else {
      const Te = fe.right - 4 + pe > Me - Ji && fe.left + 4 - pe >= Ji;
      Z = Te ? fe.left + 4 - pe : fe.right - 4, ue = Oo(fe.top - 5, Ji, X - Ji - G), le = Te ? "right top" : "left top";
    }
    const _e = Ik(pe, G, n, ae);
    C.current = { left: Z, top: ue, width: pe, height: G }, D.style.left = `${Z}px`, D.style.top = `${ue}px`, D.style.transformOrigin = le, D.style.visibility = "visible", Y.style.clipPath = `path('${_e}')`, q.setAttribute("d", _e), de ? re.forEach((Te) => Te.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 120, easing: "ease-out" })) : (D.animate([{ transform: `scale(${u ? 0.94 : 0.82})` }, { transform: "scale(1)" }], {
      duration: u ? 220 : 340,
      easing: Nk
    }), re.forEach(
      (Te) => Te.animate([{ opacity: 0 }, { opacity: 1 }], { duration: u ? 120 : 160, easing: "ease-out" })
    ));
    const be = r.findIndex(qa);
    return f && be >= 0 ? (U(be), (Se = R.current[be]) == null || Se.focus({ preventScroll: !0 })) : W.focus({ preventScroll: !0 }), () => {
      F.current = !1, window.clearTimeout(M.current);
    };
  }, []), ee.useEffect(() => {
    if (!h) return;
    const D = w.current, W = [D == null ? void 0 : D.firstElementChild, L.current, j.current, b.current].filter(Boolean), Y = B.current ? 100 : 150;
    let q = !1;
    const re = () => {
      var ve, fe;
      q || !F.current || (q = !0, (fe = (ve = O.current).onExited) == null || fe.call(ve));
    };
    D && !B.current && D.animate([{ transform: "scale(1)" }, { transform: "scale(0.96)" }], {
      duration: Y,
      easing: "ease-in",
      fill: "forwards"
    }), W.forEach(
      (ve) => ve.animate([{ opacity: 1 }, { opacity: 0 }], { duration: Y, easing: "ease-in", fill: "forwards" })
    );
    const me = window.setTimeout(re, Y);
    return () => window.clearTimeout(me);
  }, [h]), Gc(() => {
    const D = P.current;
    if (!D) return;
    const W = R.current[z];
    if (!W || S) {
      S && (D.style.transition = "none"), D.style.opacity = "0";
      return;
    }
    const Y = D.style.opacity !== "1" || B.current;
    Y && (D.style.transition = "none"), D.style.transform = `translateY(${W.offsetTop}px)`, D.style.height = `${W.offsetHeight}px`, D.style.opacity = "1", Y && (D.offsetHeight, D.style.transition = "");
  }, [z, S]);
  const k = (D) => {
    var W;
    U(D), (W = R.current[D]) == null || W.focus({ preventScroll: !0 });
  }, A = (D, W) => {
    window.clearTimeout(M.current);
    const Y = C.current, q = R.current[D];
    !Y || !q || I({
      index: D,
      keyboard: W,
      edge: { left: Y.left, right: Y.left + Y.width, top: Y.top + q.offsetTop }
    });
  }, K = () => {
    window.clearTimeout(M.current), I(null);
  }, ge = (D, W) => {
    var q, re;
    if ($) return;
    const Y = r[D];
    if (te(!0), U(D), window.clearTimeout(M.current), B.current) {
      (re = (q = O.current).onSelect) == null || re.call(q, Y, W);
      return;
    }
    oe(!0), window.setTimeout(() => F.current && oe(!1), 70), window.setTimeout(() => {
      var me, ve;
      return F.current && ((ve = (me = O.current).onSelect) == null ? void 0 : ve.call(me, Y, W));
    }, 150);
  }, ce = (D) => {
    var W;
    $ || z === D || !qa(r[D]) || (k(D), window.clearTimeout(M.current), (W = r[D].items) != null && W.length ? (N == null ? void 0 : N.index) !== D && (M.current = window.setTimeout(() => A(D, !1), 120)) : N && (M.current = window.setTimeout(K, 220)));
  }, ne = (D) => {
    var re, me, ve, fe, de, pe;
    if ($) return;
    const { key: W } = D, Y = r.flatMap((G, Me) => qa(G) ? [Me] : []);
    let q = !0;
    if (W === "ArrowDown" || W === "ArrowUp" || W === "Home" || W === "End") {
      if (Y.length) {
        const G = Y.indexOf(z);
        let Me = Y[0];
        W === "End" ? Me = Y[Y.length - 1] : W === "ArrowDown" ? Me = Y[(G + 1) % Y.length] : W === "ArrowUp" && (Me = Y[G <= 0 ? Y.length - 1 : G - 1]), N && K(), k(Me);
      }
    } else W === "ArrowRight" && ((me = (re = r[z]) == null ? void 0 : re.items) != null && me.length) ? A(z, !0) : (W === "ArrowLeft" || W === "Escape") && u ? (fe = (ve = O.current).onBack) == null || fe.call(ve) : W === "Escape" || W === "Tab" ? (pe = (de = O.current).onDismiss) == null || pe.call(de, !0) : q = !1;
    q && (D.preventDefault(), D.stopPropagation());
  }, Q = N ? r[N.index] : null;
  return /* @__PURE__ */ T.jsxs(T.Fragment, { children: [
    Rr.createPortal(
      /* @__PURE__ */ T.jsxs("div", { ref: w, className: "dock-menu", style: l, "data-dock-menu": "", children: [
        /* @__PURE__ */ T.jsx("span", { className: "dock-menu-shadow" }),
        /* @__PURE__ */ T.jsx("span", { ref: L, className: "dock-menu-glass" }),
        /* @__PURE__ */ T.jsx("svg", { ref: j, className: "dock-menu-shape", "aria-hidden": "true", children: /* @__PURE__ */ T.jsx("path", { ref: H }) }),
        /* @__PURE__ */ T.jsxs(
          "div",
          {
            ref: b,
            className: "dock-menu-list",
            role: "menu",
            "aria-label": e,
            tabIndex: -1,
            onKeyDown: ne,
            onPointerEnter: () => y == null ? void 0 : y(),
            onPointerLeave: () => {
              var D;
              N || $ || (U(-1), (D = b.current) == null || D.focus({ preventScroll: !0 }));
            },
            children: [
              /* @__PURE__ */ T.jsx("span", { ref: P, className: "dock-menu-highlight" }),
              r.map((D, W) => {
                var re;
                if (!D) return null;
                if (D.separator) return /* @__PURE__ */ T.jsx("span", { className: "dock-menu-separator", role: "separator" }, W);
                const Y = W === z && !S, q = !!((re = D.items) != null && re.length);
                return /* @__PURE__ */ T.jsxs(
                  "button",
                  {
                    ref: (me) => {
                      R.current[W] = me;
                    },
                    type: "button",
                    className: "dock-menu-row",
                    role: D.checked !== void 0 ? "menuitemcheckbox" : "menuitem",
                    "aria-checked": D.checked !== void 0 ? !!D.checked : void 0,
                    "aria-disabled": D.disabled ? !0 : void 0,
                    "aria-haspopup": q ? "menu" : void 0,
                    "aria-expanded": q ? (N == null ? void 0 : N.index) === W : void 0,
                    tabIndex: -1,
                    "data-dock-row": W,
                    "data-active": Y ? "" : void 0,
                    onPointerMove: () => ce(W),
                    onPointerUp: () => {
                      !(p != null && p.current) || !qa(D) || q || (p.current = !1, ge(W, !1));
                    },
                    onClick: (me) => {
                      $ || !qa(D) || (q ? A(W, me.detail === 0) : ge(W, me.detail === 0));
                    },
                    children: [
                      ie ? /* @__PURE__ */ T.jsx("span", { className: "dock-menu-check", children: D.checked ? /* @__PURE__ */ T.jsx(jk, {}) : null }) : null,
                      D.icon ? /* @__PURE__ */ T.jsx("span", { className: "dock-menu-icon", children: D.icon }) : null,
                      /* @__PURE__ */ T.jsx("span", { className: "dock-menu-text", children: D.label }),
                      D.shortcut ? /* @__PURE__ */ T.jsx("span", { className: "dock-menu-shortcut", children: D.shortcut }) : null,
                      q ? /* @__PURE__ */ T.jsx("span", { className: "dock-menu-chevron", children: /* @__PURE__ */ T.jsx(zk, {}) }) : null
                    ]
                  },
                  W
                );
              })
            ]
          }
        )
      ] }),
      document.body
    ),
    N ? /* @__PURE__ */ T.jsx(
      o_,
      {
        rows: (Q == null ? void 0 : Q.items) ?? [],
        label: typeof (Q == null ? void 0 : Q.label) == "string" ? Q.label : void 0,
        edge: N.edge,
        tokens: l,
        nested: !0,
        focusFirst: N.keyboard,
        closing: h,
        pressingRef: p,
        onSelect: (D, W) => {
          var Y, q;
          return (q = (Y = O.current).onSelect) == null ? void 0 : q.call(Y, D, W);
        },
        onDismiss: (D) => {
          var W, Y;
          return (Y = (W = O.current).onDismiss) == null ? void 0 : Y.call(W, D);
        },
        onBack: () => {
          const D = N.index;
          K(), k(D);
        },
        onEnter: () => {
          window.clearTimeout(M.current), U(N.index);
        }
      },
      N.index
    ) : null
  ] });
}
function $k({
  items: r = [],
  position: e = "bottom",
  theme: n = "dark",
  baseItemSize: s = 50,
  magnification: o = 70,
  distance: l = 200,
  panelHeight: u = 68,
  gap: f = 10,
  roundness: h = 0.5,
  spring: p = { mass: 0.1, stiffness: 150, damping: 12 },
  bounce: g = !0,
  autoHide: v = !1,
  tiles: _ = !0,
  showLabels: y = !0,
  showIndicators: E = !0,
  showBadges: w = !0,
  badgeColor: b = "#ff453a",
  accentColor: L = "#0a84ff",
  className: j = "",
  style: H
}) {
  var G, Me;
  const P = ee.useRef(null), R = ee.useRef([]), C = ee.useRef(null), M = ee.useRef(null), F = ee.useRef(null), B = ee.useRef(0), O = ee.useRef(null), z = ee.useRef(!1), U = ee.useRef(-1), [N, I] = ee.useState(1), [S, oe] = ee.useState(null), $ = Dk.includes(e) ? e : "bottom", te = $ === "left" || $ === "right", ie = Math.max(16, s), k = Math.max(ie, o), A = Math.max(ie, u), K = Math.max(0, f), ge = r.reduce((X, Z) => X + (Z != null && Z.separator ? 1 : ie), 0) + K * Math.max(0, r.length - 1) + A - ie, ce = ie * N, ne = k * N, Q = A * N, D = { ...q1[n] ?? q1.dark, "--dock-accent": L, "--dock-badge": b }, W = {
    items: r,
    side: $,
    vertical: te,
    length: ge + k - ie,
    base: ce,
    peak: ne,
    thickness: Q,
    gap: K * N,
    distance: Math.max(1, l) * N,
    mass: Math.max(0.01, (p == null ? void 0 : p.mass) ?? 0.1),
    stiffness: Math.max(1, (p == null ? void 0 : p.stiffness) ?? 150),
    damping: Math.max(0, (p == null ? void 0 : p.damping) ?? 12),
    bounce: g,
    autoHide: v
  }, Y = ee.useRef(W);
  Y.current = W, F.current = S, ee.useEffect(() => {
    var X;
    (X = C.current) == null || X.call(C);
  }), Gc(() => {
    var X;
    v && ((X = P.current) == null || X.setAttribute("data-hidden", ""));
  }, []), Gc(() => {
    const X = P.current;
    if (!X) return;
    const Z = X.offsetParent ?? document.documentElement, ue = () => {
      const le = Y.current, _e = (le.vertical ? Z.clientHeight : Z.clientWidth) - G1 * 2, be = le.length > 0 ? Math.min(1, Math.max(0.4, _e / le.length)) : 1;
      I(Math.round(be * 1e3) / 1e3);
    };
    ue();
    const ae = new ResizeObserver(ue);
    return ae.observe(Z), () => ae.disconnect();
  }, [ge, te, k, ie]), ee.useEffect(() => {
    var wt;
    const X = P.current;
    if (!X) return;
    const Z = ((wt = window.matchMedia) == null ? void 0 : wt.call(window, "(prefers-reduced-motion: reduce)").matches) ?? !1, ue = /* @__PURE__ */ new Map(), ae = { x: 0, y: 0, inside: !1 };
    let le = -1, _e = null, be = null, we = [], Se = Y.current.base, Te = X.hasAttribute("data-hidden"), Ae = Y.current.autoHide, Oe = 0, Ee = 0, Re = 0, ke = !0;
    const Ce = (ot) => {
      let Ye = ue.get(ot);
      return Ye || (Ye = {
        size: Y.current.base,
        velocity: 0,
        lift: 0,
        rise: 0,
        launch: 0,
        gravity: 0,
        hopping: !1,
        drawn: "",
        node: null
      }, ue.set(ot, Ye)), Ye;
    }, Ve = (ot) => {
      if (Ee = 0, !ke) return;
      const Ye = Y.current, yt = Math.min(1 / 30, Math.max(1e-3, (ot - Re) / 1e3));
      if (Re = ot, Ye.base !== Se) {
        const at = Ye.base / Se;
        ue.forEach((Xe) => {
          Xe.size *= at, Xe.velocity *= at;
        }), Se = Ye.base;
      }
      const Be = X.getBoundingClientRect(), Qe = Ye.vertical ? Be.top + Be.height / 2 : Be.left + Be.width / 2, lt = Ye.items.map((at) => at != null && at.separator ? 1 : Ye.base);
      let je = -(lt.reduce((at, Xe) => at + Xe, 0) + Ye.gap * Math.max(0, lt.length - 1)) / 2;
      const Je = lt.map((at) => {
        const Xe = je + at / 2;
        return je += at + Ye.gap, Xe;
      });
      let qe = null;
      _e !== null ? qe = _e : ae.inside ? qe = (Ye.vertical ? ae.y : ae.x) - Qe : Je[le] !== void 0 && (qe = Je[le]), be = qe, we = Je;
      const rt = Math.max(1, Math.ceil(yt * 240)), Ct = yt / rt, vt = Ye.stiffness / Ye.mass, pt = Ye.damping / Ye.mass;
      let dt = !1;
      Ye.items.forEach((at, Xe) => {
        const ht = R.current[Xe];
        if (!ht || at != null && at.separator) return;
        const ut = Ce(Xe), Tt = qe === null ? 1 : Math.abs(qe - Je[Xe]) / Ye.distance, Ft = Ye.base + (Ye.peak - Ye.base) * (Tt < 1 ? Math.cos(Tt * Math.PI / 2) ** 2 : 0);
        if (Z)
          ut.size = Ft, ut.velocity = 0;
        else
          for (let pn = 0; pn < rt; pn++)
            ut.velocity = (ut.velocity + Ct * vt * (Ft - ut.size)) / (1 + Ct * pt + Ct * Ct * vt), ut.size += ut.velocity * Ct, ut.hopping && (ut.rise -= ut.gravity * Ct, ut.lift += ut.rise * Ct, !(ut.lift > 0) && (ut.lift = 0, ut.rise *= -0.36, ut.rise < ut.launch * 0.2 && (ut.rise = 0, ut.hopping = !1, ht.removeAttribute("data-hop"))));
        Math.abs(ut.velocity) < 0.01 && Math.abs(Ft - ut.size) < 0.01 ? (ut.size = Ft, ut.velocity = 0) : dt = !0, ut.hopping && (dt = !0);
        const $t = Math.max(1, ut.size), At = `${$t.toFixed(2)} ${ut.lift.toFixed(2)} ${Ye.side}`;
        if (At === ut.drawn && ht === ut.node) return;
        ut.drawn = At, ut.node = ht;
        const It = Ye.side === "bottom" || Ye.side === "right" ? -ut.lift : ut.lift, Pt = ht.firstElementChild;
        ht.style.width = `${$t}px`, ht.style.height = `${$t}px`, Pt && (Pt.style.transform = `translate(${Ye.vertical ? `${It}px, 0` : `0, ${It}px`}) scale(${$t / Ye.base})`);
      }), dt && (Ee = requestAnimationFrame(Ve));
    }, Ne = () => {
      Ee || !ke || (Re = performance.now(), Ee = requestAnimationFrame(Ve));
    }, Ue = () => {
      window.clearTimeout(Oe), Oe = 0, Te && (Te = !1, X.removeAttribute("data-hidden"));
    }, He = () => {
      window.clearTimeout(Oe), Oe = 0;
      const ot = ae.inside || _e !== null || X.contains(document.activeElement);
      Te || !Y.current.autoHide || ot || (Te = !0, X.setAttribute("data-hidden", ""));
    }, Pe = () => {
      Te || Oe || !Y.current.autoHide || (Oe = window.setTimeout(He, 600));
    };
    C.current = () => {
      const ot = Y.current.autoHide;
      ot !== Ae && (Ae = ot, ot ? He() : Ue()), Ne();
    }, M.current = {
      hop: (ot) => {
        const Ye = R.current[ot];
        if (Z || !Y.current.bounce || !Ye) return;
        const yt = Ce(ot);
        if (yt.hopping) return;
        const Be = yt.size * Lk;
        yt.gravity = 8 * Be / (wh * wh), yt.launch = yt.gravity * wh / 2, yt.rise = yt.launch, yt.hopping = !0, Ye.setAttribute("data-hop", ""), Ne();
      },
      focus: (ot) => {
        le = ot, Ne();
      },
      hold: (ot) => {
        if (ot === null) {
          _e = null, Ne(), Pe();
          return;
        }
        _e = be ?? we[ot] ?? 0, Ue(), Ne();
      }
    };
    const $e = (ot) => {
      ae.x = ot.clientX, ae.y = ot.clientY, ae.inside = !0, Ue(), Ne();
    }, Ie = () => {
      ae.inside = !1, Ne(), Pe();
    }, We = (ot) => {
      X.contains(ot.relatedTarget) || Pe();
    }, it = (ot) => {
      const Ye = Y.current;
      if (!Ye.autoHide || ae.inside) return;
      const yt = X.offsetParent, Be = yt ? yt.getBoundingClientRect() : { left: 0, top: 0, right: window.innerWidth, bottom: window.innerHeight }, Qe = G1 + Ye.thickness * 0.6, lt = ot.clientX, je = ot.clientY, Je = lt >= Be.left && lt <= Be.right && je >= Be.top && je <= Be.bottom, qe = {
        bottom: je >= Be.bottom - Qe,
        top: je <= Be.top + Qe,
        left: lt <= Be.left + Qe,
        right: lt >= Be.right - Qe
      }[Ye.side];
      Je && qe ? Ue() : Pe();
    };
    return X.addEventListener("pointermove", $e), X.addEventListener("pointerdown", $e), X.addEventListener("pointerleave", Ie), X.addEventListener("pointercancel", Ie), X.addEventListener("focusin", Ue), X.addEventListener("focusout", We), window.addEventListener("pointermove", it), window.addEventListener("pointerdown", it), Ne(), () => {
      ke = !1, cancelAnimationFrame(Ee), window.clearTimeout(Oe), X.removeEventListener("pointermove", $e), X.removeEventListener("pointerdown", $e), X.removeEventListener("pointerleave", Ie), X.removeEventListener("pointercancel", Ie), X.removeEventListener("focusin", Ue), X.removeEventListener("focusout", We), window.removeEventListener("pointermove", it), window.removeEventListener("pointerdown", it), C.current = null, M.current = null;
      const ot = O.current;
      ot && (window.clearTimeout(ot.timer), ot.cleanup());
    };
  }, []);
  const q = ee.useCallback((X) => {
    var le;
    const Z = F.current;
    if (!Z || Z.closing) return;
    const ue = ((le = Y.current.items[Z.index]) == null ? void 0 : le.menu) ?? [], ae = { ...Z, closing: !0, restore: X, rows: ue };
    F.current = ae, oe(ae);
  }, []), re = ee.useCallback(() => {
    var Z, ue;
    const X = F.current;
    F.current = null, oe(null), (Z = M.current) == null || Z.hold(null), X != null && X.restore && ((ue = R.current[X.index]) == null || ue.focus({ preventScroll: !0 }));
  }, []);
  ee.useEffect(() => {
    if (!S || S.closing) return;
    const X = R.current[S.index], Z = (le) => {
      const _e = le.target;
      _e instanceof Element && (_e.closest("[data-dock-menu]") || X != null && X.contains(_e)) || q(!1);
    }, ue = (le) => {
      le.target instanceof Element && le.target.closest("[data-dock-menu]") || q(!1);
    }, ae = () => q(!1);
    return document.addEventListener("pointerdown", Z, !0), window.addEventListener("scroll", ue, !0), window.addEventListener("resize", ae), window.addEventListener("blur", ae), () => {
      document.removeEventListener("pointerdown", Z, !0), window.removeEventListener("scroll", ue, !0), window.removeEventListener("resize", ae), window.removeEventListener("blur", ae);
    };
  }, [S, q]);
  const me = (X, Z) => {
    var we, Se, Te;
    const ue = R.current[X];
    if (!ue || !((Se = (we = r[X]) == null ? void 0 : we.menu) != null && Se.length)) return !1;
    const ae = F.current;
    if (ae && ae.index === X && !ae.closing) return !0;
    (Te = M.current) == null || Te.hold(X);
    const le = ue.getBoundingClientRect(), _e = {
      bottom: { x: le.left + le.width / 2, y: le.top - sc },
      top: { x: le.left + le.width / 2, y: le.bottom + sc },
      left: { x: le.right + sc, y: le.top + le.height / 2 },
      right: { x: le.left - sc, y: le.top + le.height / 2 }
    }[$];
    B.current += 1;
    const be = {
      id: B.current,
      index: X,
      point: _e,
      keyboard: Z === "keyboard",
      closing: !1,
      restore: !1
    };
    return F.current = be, oe(be), !0;
  }, ve = () => {
    const X = O.current;
    X && (window.clearTimeout(X.timer), X.cleanup(), O.current = null);
  }, fe = (X, Z) => {
    var be;
    ve();
    const ue = X.currentTarget, ae = { id: X.pointerId, x: X.clientX, y: X.clientY, timer: 0, cleanup: () => {
    } };
    (be = ue.hasPointerCapture) != null && be.call(ue, X.pointerId) && ue.releasePointerCapture(X.pointerId);
    const le = (we) => {
      we.pointerId === ae.id && Math.hypot(we.clientX - ae.x, we.clientY - ae.y) > 8 && ve();
    }, _e = (we) => {
      we.pointerId === ae.id && ve();
    };
    ae.cleanup = () => {
      window.removeEventListener("pointermove", le), window.removeEventListener("pointerup", _e), window.removeEventListener("pointercancel", _e);
    }, ae.timer = window.setTimeout(() => {
      ae.cleanup(), O.current = null, me(Z, "press") && (U.current = Z, z.current = !0, window.addEventListener(
        "pointerup",
        () => {
          z.current = !1;
        },
        { once: !0 }
      ));
    }, Fk), window.addEventListener("pointermove", le), window.addEventListener("pointerup", _e), window.addEventListener("pointercancel", _e), O.current = ae;
  }, de = (X, Z) => {
    var we;
    const ue = { bottom: "ArrowUp", top: "ArrowDown", left: "ArrowRight", right: "ArrowLeft" }[$];
    if (X.key === "ContextMenu" || X.shiftKey && X.key === "F10" || X.key === ue) {
      me(Z, "keyboard") && X.preventDefault();
      return;
    }
    const ae = r.flatMap((Se, Te) => Se != null && Se.separator ? [] : [Te]), le = ae.indexOf(Z), _e = te ? ["ArrowUp", "ArrowDown"] : ["ArrowLeft", "ArrowRight"];
    let be;
    X.key === _e[0] ? be = ae[(le - 1 + ae.length) % ae.length] : X.key === _e[1] ? be = ae[(le + 1) % ae.length] : X.key === "Home" ? be = ae[0] : X.key === "End" && (be = ae[ae.length - 1]), be !== void 0 && (X.preventDefault(), (we = R.current[be]) == null || we.focus());
  }, pe = S && !S.closing ? S.index : -1;
  return /* @__PURE__ */ T.jsxs(
    "div",
    {
      ref: P,
      className: `dock dock--${$}${_ ? "" : " dock--bare"}${j ? ` ${j}` : ""}`,
      role: "toolbar",
      "aria-label": "Dock",
      "aria-orientation": te ? "vertical" : "horizontal",
      style: {
        ...D,
        "--dock-base": `${ce}px`,
        "--dock-thickness": `${Q}px`,
        "--dock-gap": `${K * N}px`,
        "--dock-pad": `${(Q - ce) / 2}px`,
        "--dock-reach": `${ne - ce}px`,
        "--dock-round": Oo(h, 0, 1),
        ...H
      },
      children: [
        r.map(
          (X, Z) => {
            var ue, ae;
            return X != null && X.separator ? /* @__PURE__ */ T.jsx("span", { className: "dock-separator", "aria-hidden": "true" }, Z) : /* @__PURE__ */ T.jsxs(
              "button",
              {
                ref: (le) => {
                  R.current[Z] = le;
                },
                type: "button",
                className: `dock-item${X.className ? ` ${X.className}` : ""}`,
                "aria-label": X.label,
                "aria-haspopup": (ue = X.menu) != null && ue.length ? "menu" : void 0,
                "aria-expanded": (ae = X.menu) != null && ae.length ? pe === Z : void 0,
                "data-open": pe === Z ? "" : void 0,
                onPointerDown: (le) => {
                  var be;
                  U.current = -1;
                  const _e = F.current;
                  if (_e && !_e.closing) {
                    if (le.button === 2 || le.ctrlKey) return;
                    U.current = Z, q(!1);
                    return;
                  }
                  (be = X.menu) != null && be.length && le.button === 0 && !le.ctrlKey && fe(le, Z);
                },
                onContextMenu: (le) => {
                  var _e;
                  (_e = X.menu) != null && _e.length && (le.preventDefault(), ve(), me(Z, "pointer"));
                },
                onClick: () => {
                  var le, _e;
                  if (U.current === Z) {
                    U.current = -1;
                    return;
                  }
                  (le = M.current) == null || le.hop(Z), (_e = X.onClick) == null || _e.call(X);
                },
                onFocus: (le) => {
                  var _e;
                  le.currentTarget.matches(":focus-visible") && ((_e = M.current) == null || _e.focus(Z));
                },
                onBlur: () => {
                  var le;
                  return (le = M.current) == null ? void 0 : le.focus(-1);
                },
                onKeyDown: (le) => de(le, Z),
                children: [
                  /* @__PURE__ */ T.jsxs("span", { className: "dock-tile", children: [
                    /* @__PURE__ */ T.jsx("span", { className: "dock-face", children: X.icon }),
                    w && Ok(X.badge) ? /* @__PURE__ */ T.jsx("span", { className: "dock-badge", children: X.badge === !0 ? null : X.badge }) : null
                  ] }),
                  E && X.active ? /* @__PURE__ */ T.jsx("span", { className: "dock-dot", "aria-hidden": "true" }) : null,
                  y && X.label && !S ? /* @__PURE__ */ T.jsx("span", { className: "dock-label", "aria-hidden": "true", children: X.label }) : null
                ]
              },
              Z
            );
          }
        ),
        S ? /* @__PURE__ */ T.jsx(
          o_,
          {
            rows: S.rows ?? ((G = r[S.index]) == null ? void 0 : G.menu) ?? [],
            label: (Me = r[S.index]) == null ? void 0 : Me.label,
            side: $,
            point: S.point,
            tokens: D,
            focusFirst: S.keyboard,
            closing: S.closing,
            pressingRef: z,
            onSelect: (X, Z) => {
              var ue, ae;
              q(Z || !!((ue = F.current) != null && ue.keyboard)), (ae = X.onClick) == null || ae.call(X);
            },
            onDismiss: q,
            onExited: re
          },
          S.id
        ) : null
      ]
    }
  );
}
const Bk = `#version 300 es
precision highp float;
in vec2 aPoint;
uniform float uTime;
uniform vec2 uResolution;
uniform vec2 uFrame;
uniform float uAmplitude;
uniform float uDistance;
uniform vec2 uMouse;
uniform float uCount;
uniform float uThickness;
uniform float uSoftness;
uniform float uWaves;
uniform float uSplit;
uniform float uFray;
uniform float uSeed;
uniform vec2 uTurn;
uniform vec4 uPart;
uniform float uTaper;
out float vEdge;
out float vBand;
out float vDraw;
out float vAlpha;
out float vIndex;

float Perlin2D(vec2 P) {
  vec2 Pi = floor(P);
  vec4 Pf_Pfmin1 = P.xyxy - vec4(Pi, Pi + 1.0);
  vec4 Pt = vec4(Pi.xy, Pi.xy + 1.0);
  Pt = Pt - floor(Pt * (1.0 / 71.0)) * 71.0;
  Pt += vec2(26.0, 161.0).xyxy;
  Pt *= Pt;
  Pt = Pt.xzxz * Pt.yyww;
  vec4 hash_x = fract(Pt * (1.0 / 951.135664));
  vec4 hash_y = fract(Pt * (1.0 / 642.949883));
  vec4 grad_x = hash_x - 0.49999;
  vec4 grad_y = hash_y - 0.49999;
  vec4 grad_results = inversesqrt(grad_x * grad_x + grad_y * grad_y) * (grad_x * Pf_Pfmin1.xzxz + grad_y * Pf_Pfmin1.yyww);
  grad_results *= 1.4142135623730950;
  vec2 blend = Pf_Pfmin1.xy * Pf_Pfmin1.xy * Pf_Pfmin1.xy * (Pf_Pfmin1.xy * (Pf_Pfmin1.xy * 6.0 - 15.0) + 10.0);
  vec4 blend2 = vec4(blend, vec2(1.0 - blend));
  return dot(grad_results, blend2.zxzx * blend2.wwyy);
}

void main() {
  float perc = float(gl_InstanceID) / uCount;
  float x = aPoint.x;
  float pixel = 1.0 / max(uResolution.x, uResolution.y);
  float splitPoint = uSplit + perc * uFray;
  float amplitudeNormal = smoothstep(splitPoint, max(0.7, splitPoint + 0.2), x);
  float finalAmplitude = amplitudeNormal * 0.5 * uAmplitude * (1.0 + (uMouse.y - 0.5) * 0.2);
  float timeScaled = uTime / 10.0 + (uMouse.x - 0.5);
  float blur = smoothstep(splitPoint, splitPoint + 0.05, x) * perc;
  float xnoise = mix(
    Perlin2D(vec2(timeScaled * 2.5 + uSeed, (x * uWaves + perc) * 2.5)),
    Perlin2D(vec2(timeScaled * 3.5 + uSeed, (x * uWaves + timeScaled) * 3.5)) / 1.5,
    x * 0.3
  );
  float y = 0.5 + (perc - 0.5) * uDistance + xnoise / 2.0 * finalAmplitude;
  vec2 local = vec2((x - 0.5) * uFrame.x, (y - 0.5) * uFrame.y);
  if (uPart.z > 0.0) {
    vec2 delta = local - uPart.xy;
    float reach = uPart.w;
    float pull = exp(-dot(delta, delta) / (reach * reach));
    local.y += delta.y * pull * uPart.z;
  }
  float width = 7.0 * uThickness * pixel * (1.0 - perc);
  float band = (width / 2.0 + 10.0 * uSoftness * pixel * blur) * uFrame.y;
  float draw = max(band, 1.0);
  local.y += aPoint.y * draw;
  vec2 turned = vec2(local.x * uTurn.x - local.y * uTurn.y, local.x * uTurn.y + local.y * uTurn.x);
  gl_Position = vec4(turned / (uResolution * 0.5), 0.0, 1.0);
  vEdge = aPoint.y * draw;
  vBand = band;
  vDraw = draw;
  vAlpha = 1.0 - smoothstep(0.0, 1.0, pow(perc, 0.3)) * uTaper;
  vIndex = perc;
}`, Vk = `#version 300 es
precision highp float;
in float vEdge;
in float vBand;
in float vDraw;
in float vAlpha;
in float vIndex;
uniform vec3 uColor;
uniform vec3 uAccent;
out vec4 outColor;
void main() {
  float coverage = (1.0 - smoothstep(0.0, vDraw, abs(vEdge))) * (vBand / vDraw) * vAlpha;
  outColor = vec4(mix(uColor, uAccent, vIndex) * coverage, coverage);
}`, Uk = `#version 300 es
in vec2 aPosition;
out vec2 vUv;
void main() {
  vUv = aPosition * 0.5 + 0.5;
  gl_Position = vec4(aPosition, 0.0, 1.0);
}`, Wk = `#version 300 es
precision highp float;
in vec2 vUv;
uniform sampler2D uLines;
uniform vec2 uResolution;
uniform float uFade;
uniform float uOpacity;
uniform float uCurve;
out vec4 outColor;

float smootherstep(float edge, float x) {
  float t = clamp(x / edge, 0.0, 1.0);
  return t * t * t * (t * (t * 6.0 - 15.0) + 10.0);
}

void main() {
  vec4 lines = texture(uLines, vUv);
  float alpha = lines.a;
  vec3 color = alpha > 0.0001 ? lines.rgb / alpha : vec3(0.0);
  float mask = uOpacity;
  if (uFade > 0.0) {
    vec2 px = vUv * uResolution;
    float edge = uFade * min(uResolution.x, uResolution.y) * 0.5;
    mask *= smootherstep(edge, px.x) * smootherstep(edge, uResolution.x - px.x);
    mask *= smootherstep(edge, px.y) * smootherstep(edge, uResolution.y - px.y);
  }
  outColor = vec4(color * pow(alpha, uCurve), alpha) * mask;
}`, K1 = 1920, ei = (r, e, n) => Math.min(n, Math.max(e, r)), Q1 = (r, e, n) => {
  const s = r.createShader(e);
  return s ? (r.shaderSource(s, n), r.compileShader(s), r.getShaderParameter(s, r.COMPILE_STATUS) ? s : (r.deleteShader(s), null)) : null;
}, Z1 = (r, e, n) => {
  const s = Q1(r, r.VERTEX_SHADER, e), o = Q1(r, r.FRAGMENT_SHADER, n), l = r.createProgram();
  return !s || !o || !l ? null : (r.attachShader(l, s), r.attachShader(l, o), r.linkProgram(l), r.deleteShader(s), r.deleteShader(o), r.getProgramParameter(l, r.LINK_STATUS) ? l : (r.deleteProgram(l), null));
}, J1 = (r, e, n) => {
  const s = {};
  for (const o of n) s[o] = r.getUniformLocation(e, o);
  return s;
}, Hk = ({
  color: r = [1, 1, 1],
  accentColor: e,
  amplitude: n = 1.7,
  distance: s = 0.4,
  enableMouseInteraction: o = !1,
  lineCount: l = 90,
  thickness: u = 0.6,
  softness: f = 1.3,
  speed: h = 0.6,
  waves: p = 1.05,
  split: g = 0.04,
  fray: v = 0.5,
  angle: _ = 25,
  seed: y = 0,
  parting: E = 0,
  taper: w = 0.85,
  brightness: b = 1.4,
  fade: L = 0,
  opacity: j = 1,
  paused: H = !1,
  ...P
}) => {
  const R = ee.useRef(null), C = ee.useRef(null), M = ee.useRef(null), F = `${Array.isArray(r) ? r.join(",") : String(r)}|${Array.isArray(e) ? e.join(",") : String(e ?? "")}`, B = {
    color: r,
    accentColor: e,
    colorKey: F,
    amplitude: n,
    distance: s,
    enableMouseInteraction: o,
    lineCount: ei(Math.round(l), 1, 400),
    thickness: Math.max(0, u),
    softness: Math.max(0, f),
    speed: h,
    waves: Math.max(0, p),
    split: ei(g, 0, 1),
    fray: ei(v, 0, 1),
    angle: _,
    seed: y,
    parting: ei(E, 0, 1),
    taper: ei(w, 0, 1),
    brightness: ei(b, 0.25, 2),
    fade: ei(L, 0, 1),
    opacity: ei(j, 0, 1),
    paused: H
  }, O = ee.useRef(B);
  O.current = B, ee.useEffect(() => {
    var Te;
    const N = R.current, I = C.current, S = I == null ? void 0 : I.getContext("webgl2", {
      alpha: !0,
      premultipliedAlpha: !0,
      antialias: !1,
      depth: !1,
      stencil: !1
    });
    if (!N || !I || !S) return;
    const oe = Z1(S, Bk, Vk), $ = Z1(S, Uk, Wk);
    if (!oe || !$) return;
    const te = J1(S, oe, [
      "uTime",
      "uResolution",
      "uFrame",
      "uAmplitude",
      "uDistance",
      "uMouse",
      "uCount",
      "uThickness",
      "uSoftness",
      "uWaves",
      "uSplit",
      "uFray",
      "uSeed",
      "uTurn",
      "uPart",
      "uTaper",
      "uColor",
      "uAccent"
    ]), ie = J1(S, $, ["uLines", "uResolution", "uFade", "uOpacity", "uCurve"]), k = S.createVertexArray(), A = S.createBuffer();
    S.bindVertexArray(k), S.bindBuffer(S.ARRAY_BUFFER, A);
    const K = S.getAttribLocation(oe, "aPoint");
    S.enableVertexAttribArray(K), S.vertexAttribPointer(K, 2, S.FLOAT, !1, 0, 0);
    const ge = S.createVertexArray(), ce = S.createBuffer();
    S.bindVertexArray(ge), S.bindBuffer(S.ARRAY_BUFFER, ce), S.bufferData(S.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), S.STATIC_DRAW);
    const ne = S.getAttribLocation($, "aPosition");
    S.enableVertexAttribArray(ne), S.vertexAttribPointer(ne, 2, S.FLOAT, !1, 0, 0), S.bindVertexArray(null);
    const Q = S.createTexture(), D = S.createFramebuffer();
    S.bindTexture(S.TEXTURE_2D, Q), S.texParameteri(S.TEXTURE_2D, S.TEXTURE_MIN_FILTER, S.NEAREST), S.texParameteri(S.TEXTURE_2D, S.TEXTURE_MAG_FILTER, S.NEAREST), S.texParameteri(S.TEXTURE_2D, S.TEXTURE_WRAP_S, S.CLAMP_TO_EDGE), S.texParameteri(S.TEXTURE_2D, S.TEXTURE_WRAP_T, S.CLAMP_TO_EDGE);
    const W = document.createElement("canvas");
    W.width = 1, W.height = 1;
    const Y = W.getContext("2d", { willReadFrequently: !0 }), q = ((Te = window.matchMedia) == null ? void 0 : Te.call(window, "(prefers-reduced-motion: reduce)").matches) ?? !1, re = {
      time: 0,
      width: 1,
      height: 1,
      segments: 0,
      colorKey: "",
      color: [1, 1, 1],
      accent: [1, 1, 1],
      mouse: [0.5, 0.5],
      targetMouse: [0.5, 0.5],
      pointer: [0, 0],
      targetPointer: [0, 0],
      presence: 0,
      inside: !1
    };
    let me = 0, ve = 0, fe = !0, de = !0;
    const pe = (Ae) => {
      if (Array.isArray(Ae)) return [0, 1, 2].map((ke) => ei(Number(Ae[ke] ?? 1), 0, 1));
      if (!Y) return [1, 1, 1];
      Y.clearRect(0, 0, 1, 1), Y.fillStyle = "#ffffff", Y.fillStyle = String(Ae), Y.fillRect(0, 0, 1, 1);
      const [Oe, Ee, Re] = Y.getImageData(0, 0, 1, 1).data;
      return [Oe / 255, Ee / 255, Re / 255];
    }, G = (Ae) => {
      Ae.colorKey !== re.colorKey && (re.colorKey = Ae.colorKey, re.color = pe(Ae.color), re.accent = Ae.accentColor === void 0 || Ae.accentColor === null ? re.color : pe(Ae.accentColor));
    }, Me = (Ae) => {
      if (Ae === re.segments) return;
      re.segments = Ae;
      const Oe = new Float32Array((Ae + 1) * 4);
      for (let Ee = 0; Ee <= Ae; Ee++) {
        const Re = Ee / Ae;
        Oe.set([Re, -1, Re, 1], Ee * 4);
      }
      S.bindBuffer(S.ARRAY_BUFFER, A), S.bufferData(S.ARRAY_BUFFER, Oe, S.STATIC_DRAW);
    }, X = () => {
      const Ae = Math.max(1, N.clientWidth), Oe = Math.max(1, N.clientHeight), Ee = Math.min(window.devicePixelRatio || 1, 2), Re = Math.max(Ae, Oe) * Ee, ke = Re > K1 ? Ee * K1 / Re : Ee;
      I.width = Math.max(1, Math.round(Ae * ke)), I.height = Math.max(1, Math.round(Oe * ke)), re.width = Ae, re.height = Oe, S.bindTexture(S.TEXTURE_2D, Q), S.texImage2D(S.TEXTURE_2D, 0, S.RGBA, I.width, I.height, 0, S.RGBA, S.UNSIGNED_BYTE, null), S.bindFramebuffer(S.FRAMEBUFFER, D), S.framebufferTexture2D(S.FRAMEBUFFER, S.COLOR_ATTACHMENT0, S.TEXTURE_2D, Q, 0), S.bindFramebuffer(S.FRAMEBUFFER, null), Me(ei(Math.round(Ae / 3), 96, 640)), Z();
    }, Z = () => {
      const Ae = O.current;
      G(Ae);
      const Oe = I.width, Ee = I.height, Re = Ae.angle * Math.PI / 180, ke = Math.cos(Re), Ce = Math.sin(Re), Ve = Math.abs(Oe * ke) + Math.abs(Ee * Ce), Ne = Math.abs(Oe * Ce) + Math.abs(Ee * ke), Ue = Oe / re.width, He = Ae.enableMouseInteraction ? re.mouse : [0.5, 0.5], Pe = Ae.parting * re.presence * 2, $e = re.pointer[0] * Ue, Ie = re.pointer[1] * Ue, We = [$e * ke + Ie * Ce, -$e * Ce + Ie * ke];
      S.bindFramebuffer(S.FRAMEBUFFER, D), S.viewport(0, 0, Oe, Ee), S.clearColor(0, 0, 0, 0), S.clear(S.COLOR_BUFFER_BIT), S.enable(S.BLEND), S.blendFunc(S.ONE, S.ONE_MINUS_SRC_ALPHA), S.useProgram(oe), S.uniform1f(te.uTime, re.time), S.uniform2f(te.uResolution, Oe, Ee), S.uniform2f(te.uFrame, Ve, Ne), S.uniform1f(te.uAmplitude, Ae.amplitude), S.uniform1f(te.uDistance, Ae.distance), S.uniform2f(te.uMouse, He[0], He[1]), S.uniform1f(te.uCount, Ae.lineCount), S.uniform1f(te.uThickness, Ae.thickness), S.uniform1f(te.uSoftness, Ae.softness), S.uniform1f(te.uWaves, Ae.waves), S.uniform1f(te.uSplit, Ae.split), S.uniform1f(te.uFray, Ae.fray), S.uniform1f(te.uSeed, Ae.seed * 13.37), S.uniform2f(te.uTurn, ke, Ce), S.uniform4f(te.uPart, We[0], We[1], Pe, Math.min(Oe, Ee) * 0.16), S.uniform1f(te.uTaper, Ae.taper), S.uniform3f(te.uColor, re.color[0], re.color[1], re.color[2]), S.uniform3f(te.uAccent, re.accent[0], re.accent[1], re.accent[2]), S.bindVertexArray(k), S.drawArraysInstanced(S.TRIANGLE_STRIP, 0, (re.segments + 1) * 2, Ae.lineCount), S.bindFramebuffer(S.FRAMEBUFFER, null), S.viewport(0, 0, Oe, Ee), S.disable(S.BLEND), S.clear(S.COLOR_BUFFER_BIT), S.useProgram($), S.activeTexture(S.TEXTURE0), S.bindTexture(S.TEXTURE_2D, Q), S.uniform1i(ie.uLines, 0), S.uniform2f(ie.uResolution, Oe, Ee), S.uniform1f(ie.uFade, Ae.fade), S.uniform1f(ie.uOpacity, Ae.opacity), S.uniform1f(ie.uCurve, 2 / Ae.brightness), S.bindVertexArray(ge), S.drawArrays(S.TRIANGLES, 0, 3), S.bindVertexArray(null);
    }, ue = (Ae) => {
      if (me = 0, !de || !fe || document.hidden) return;
      const Oe = O.current, Ee = ve ? Math.min(0.05, (Ae - ve) / 1e3) : 1 / 60;
      ve = Ae;
      const Re = !Oe.paused && !q;
      Re && (re.time += Ee * Oe.speed);
      const ke = 1 - Math.exp(-Ee * 3);
      re.mouse[0] += (re.targetMouse[0] - re.mouse[0]) * ke, re.mouse[1] += (re.targetMouse[1] - re.mouse[1]) * ke;
      const Ce = 1 - Math.exp(-Ee * 10);
      re.pointer[0] += (re.targetPointer[0] - re.pointer[0]) * Ce, re.pointer[1] += (re.targetPointer[1] - re.pointer[1]) * Ce, re.presence += ((re.inside && Oe.parting > 0 ? 1 : 0) - re.presence) * (1 - Math.exp(-Ee * 4)), Z();
      const Ve = Math.abs(re.targetMouse[0] - re.mouse[0]) > 5e-4 || Math.abs(re.targetMouse[1] - re.mouse[1]) > 5e-4 || Math.abs(re.targetPointer[0] - re.pointer[0]) > 0.05 || Math.abs(re.targetPointer[1] - re.pointer[1]) > 0.05 || Math.abs((re.inside && Oe.parting > 0 ? 1 : 0) - re.presence) > 2e-3;
      Re || Ve ? me = requestAnimationFrame(ue) : ve = 0;
    }, ae = () => {
      !me && de && fe && !document.hidden && (me = requestAnimationFrame(ue));
    }, le = (Ae) => {
      const Oe = N.getBoundingClientRect(), Ee = (Ae.clientX - Oe.left) / Math.max(1, Oe.width), Re = (Ae.clientY - Oe.top) / Math.max(1, Oe.height), ke = Ee >= 0 && Ee <= 1 && Re >= 0 && Re <= 1;
      ke ? (re.targetMouse = [Ee, 1 - Re], re.targetPointer = [
        Ae.clientX - Oe.left - Oe.width / 2,
        Oe.height / 2 - (Ae.clientY - Oe.top)
      ], !re.inside && re.presence < 0.01 && (re.pointer = [...re.targetPointer])) : re.inside && (re.targetMouse = [0.5, 0.5]), re.inside = ke, ae();
    }, _e = () => {
      re.inside = !1, re.targetMouse = [0.5, 0.5], ae();
    }, be = () => {
      ve = 0, ae();
    }, we = new ResizeObserver(X);
    we.observe(N);
    const Se = new IntersectionObserver((Ae) => {
      fe = Ae.some((Oe) => Oe.isIntersecting), fe && (ve = 0, ae());
    });
    return Se.observe(N), window.addEventListener("pointermove", le, { passive: !0 }), document.documentElement.addEventListener("pointerleave", _e), document.addEventListener("visibilitychange", be), X(), M.current = () => {
      me || Z(), ae();
    }, () => {
      de = !1, cancelAnimationFrame(me), M.current = null, we.disconnect(), Se.disconnect(), window.removeEventListener("pointermove", le), document.documentElement.removeEventListener("pointerleave", _e), document.removeEventListener("visibilitychange", be), S.deleteFramebuffer(D), S.deleteTexture(Q), S.deleteBuffer(A), S.deleteBuffer(ce), S.deleteVertexArray(k), S.deleteVertexArray(ge), S.deleteProgram(oe), S.deleteProgram($);
    };
  }, []), ee.useEffect(() => {
    var N;
    (N = M.current) == null || N.call(M);
  });
  const { className: z = "", ...U } = P;
  return /* @__PURE__ */ T.jsx("div", { ref: R, className: `threads-container${z ? ` ${z}` : ""}`, ...U, children: /* @__PURE__ */ T.jsx("canvas", { ref: C, className: "threads-canvas", "aria-hidden": "true" }) });
}, sp = 5, a_ = 3, Yk = 2.4, Xk = `#version 300 es
in vec2 aPosition;
void main() {
  gl_Position = vec4(aPosition, 0.0, 1.0);
}`, Gk = `#version 300 es
precision highp float;
precision highp int;
uniform vec2 uResolution;
uniform float uTime;
uniform vec3 uStops[${sp}];
uniform int uStopCount;
uniform float uAmplitude;
uniform float uBlend;
uniform float uHeight;
uniform float uScale;
uniform float uGlow;
uniform float uBrightness;
uniform int uLayers;
uniform float uFlip;
uniform vec3 uPointer;
uniform float uReveal;
uniform float uOpacity;
uniform float uLightMode;
out vec4 outColor;

vec3 permute(vec3 x) {
  return mod(((x * 34.0) + 1.0) * x, 289.0);
}

float snoise(vec2 v) {
  const vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);
  vec2 i = floor(v + dot(v, C.yy));
  vec2 x0 = v - i + dot(i, C.xx);
  vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  vec4 x12 = x0.xyxy + C.xxzz;
  x12.xy -= i1;
  i = mod(i, 289.0);
  vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
  vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy), dot(x12.zw, x12.zw)), 0.0);
  m = m * m;
  m = m * m;
  vec3 x = 2.0 * fract(p * C.www) - 1.0;
  vec3 h = abs(x) - 0.5;
  vec3 ox = floor(x + 0.5);
  vec3 a0 = x - ox;
  m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);
  vec3 g;
  g.x = a0.x * x0.x + h.x * x0.y;
  g.yz = a0.yz * x12.xz + h.yz * x12.yw;
  return 130.0 * dot(m, g);
}

float smootherstep(float edge0, float edge1, float x) {
  float t = clamp((x - edge0) / (edge1 - edge0), 0.0, 1.0);
  return t * t * t * (t * (t * 6.0 - 15.0) + 10.0);
}

vec3 oklabToLinear(vec3 c) {
  float l = c.x + 0.3963377774 * c.y + 0.2158037573 * c.z;
  float m = c.x - 0.1055613458 * c.y - 0.0638541728 * c.z;
  float s = c.x - 0.0894841775 * c.y - 1.2914855480 * c.z;
  l = l * l * l;
  m = m * m * m;
  s = s * s * s;
  return vec3(
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s
  );
}

vec3 toSrgb(vec3 c) {
  c = clamp(c, 0.0, 1.0);
  return mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c));
}

vec3 ramp(float t) {
  float x = clamp(t, 0.0, 1.0) * float(uStopCount - 1);
  int i = int(min(floor(x), float(uStopCount - 2)));
  float f = x - float(i);
  f = f * f * (3.0 - 2.0 * f);
  vec3 lch = mix(uStops[i], uStops[i + 1], f);
  lch.x = mix(lch.x, min(lch.x, 0.7), uLightMode);
  return toSrgb(oklabToLinear(vec3(lch.x, lch.y * cos(lch.z), lch.y * sin(lch.z))));
}

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

void main() {
  vec2 frag = gl_FragCoord.xy;
  float y = 1.0 - frag.y / uResolution.y;
  y = mix(y, 1.0 - y, uFlip);
  float u = frag.x / uResolution.x;
  float X = (frag.x - uResolution.x * 0.5) / uResolution.y;
  float t = uTime;
  float reach = uPointer.z * exp(-pow((X - uPointer.x) / 0.38, 2.0));

  vec3 glow = vec3(0.0);
  float cover = 0.0;
  for (int k = 0; k < ${a_}; k++) {
    if (k >= uLayers) break;
    float layer = float(k);
    float seed = layer * 13.7;
    float pace = t * (1.0 - layer * 0.18);
    float warp = snoise(vec2(X * 0.45 * uScale + pace * 0.02 + seed, pace * 0.05 + seed));
    float wave = snoise(vec2(X * 0.75 * uScale + warp * 0.35 - pace * 0.03 + seed, pace * 0.07 - seed)) * 0.72
      + snoise(vec2(X * 1.6 * uScale + warp * 0.5 + pace * 0.04 - seed, pace * 0.1 + seed * 0.5)) * 0.28;
    float hem = uHeight + layer * 0.07 + wave * 0.15 * uAmplitude;
    hem += reach * 0.08 * (layer < 0.5 ? 1.0 : 0.4);
    hem = mix(-0.25, hem, uReveal);

    float soft = (0.04 + uBlend * 0.16) * (1.0 + layer * 0.9);
    float rise = hem - y;
    float low = -soft - uGlow * 0.14;
    float high = 0.26 + soft * 0.6;
    float body = pow(smootherstep(low, high, rise), 1.5 + uGlow * 0.6);
    float lobes = 0.86 + 0.14 * snoise(vec2(X * 0.9 * uScale - pace * 0.025 + seed, y * 0.3 + pace * 0.04));
    float alpha = body * lobes * (layer < 0.5 ? 1.0 : 0.32 / layer);
    alpha = clamp(alpha * (1.0 + reach * 0.25 * smootherstep(0.9, 0.0, abs(y - hem))), 0.0, 1.0);

    vec3 tint = ramp(u + 0.05 * sin(pace * 0.08 + layer * 2.3) + layer * 0.1 + max(rise, 0.0) * 0.05);
    glow = 1.0 - (1.0 - glow) * (1.0 - tint * alpha);
    cover = 1.0 - (1.0 - cover) * (1.0 - alpha);
  }

  float fade = smootherstep(0.0, 0.7, uReveal) * uOpacity;
  float strength = clamp(uBrightness, 0.0, 2.0);
  glow *= fade * min(strength, 1.0);
  cover *= fade * min(strength, 1.0);
  glow = 1.0 - pow(1.0 - glow, vec3(max(strength, 1.0)));
  float dither = (hash(frag) - 0.5) / 255.0;

  if (uLightMode > 0.5) {
    vec3 tint = cover > 0.0001 ? glow / cover : vec3(0.0);
    cover *= smootherstep(0.0, 0.25, cover);
    float alpha = cover * 0.7;
    outColor = vec4(tint * alpha + dither, clamp(alpha + dither, 0.0, 1.0));
    return;
  }
  outColor = vec4(glow + dither, clamp(cover + dither, 0.0, 1.0));
}`, Ka = (r, e, n) => Math.min(n, Math.max(e, r)), qk = (r) => {
  const [e, n, s] = r.map((h) => h <= 0.04045 ? h / 12.92 : Math.pow((h + 0.055) / 1.055, 2.4)), o = Math.cbrt(0.4122214708 * e + 0.5363325363 * n + 0.0514459929 * s), l = Math.cbrt(0.2119034982 * e + 0.6806995451 * n + 0.1073969566 * s), u = Math.cbrt(0.0883024619 * e + 0.2817188376 * n + 0.6299787005 * s), f = [
    0.2104542553 * o + 0.793617785 * l - 0.0040720468 * u,
    1.9779984951 * o - 2.428592205 * l + 0.4505937099 * u,
    0.0259040371 * o + 0.7827717662 * l - 0.808675766 * u
  ];
  return [f[0], Math.hypot(f[1], f[2]), Math.atan2(f[2], f[1])];
}, Kk = (r) => {
  const e = r.findIndex((o) => o[1] > 0.02);
  let s = e === -1 ? 0 : r[e][2];
  return r.map((o) => {
    let l = o[1] > 0.02 ? o[2] : s;
    for (; l - s > Math.PI; ) l -= Math.PI * 2;
    for (; l - s < -Math.PI; ) l += Math.PI * 2;
    return s = l, [o[0], o[1], l];
  });
}, ev = (r, e, n) => {
  const s = r.createShader(e);
  return s ? (r.shaderSource(s, n), r.compileShader(s), r.getShaderParameter(s, r.COMPILE_STATUS) ? s : (r.deleteShader(s), null)) : null;
}, Qk = (r) => {
  const e = ev(r, r.VERTEX_SHADER, Xk), n = ev(r, r.FRAGMENT_SHADER, Gk), s = r.createProgram();
  if (!e || !n || !s) return null;
  if (r.attachShader(s, e), r.attachShader(s, n), r.bindAttribLocation(s, 0, "aPosition"), r.linkProgram(s), r.deleteShader(e), r.deleteShader(n), !r.getProgramParameter(s, r.LINK_STATUS))
    return r.deleteProgram(s), null;
  const o = {}, l = r.getProgramParameter(s, r.ACTIVE_UNIFORMS);
  for (let u = 0; u < l; u++) {
    const f = r.getActiveUniform(s, u);
    f && (o[f.name.replace("[0]", "")] = r.getUniformLocation(s, f.name));
  }
  return { program: s, uniforms: o };
}, Zk = ({
  colorStops: r = ["#5227FF", "#7cff67", "#5227FF"],
  amplitude: e = 1,
  blend: n = 0.5,
  speed: s = 1,
  time: o,
  height: l = 0.45,
  scale: u = 1,
  glow: f = 0.6,
  brightness: h = 1,
  layers: p = 1,
  direction: g = "top",
  mouseInteraction: v = !0,
  intro: _ = !0,
  opacity: y = 1,
  lightMode: E = !1,
  paused: w = !1,
  dpr: b,
  className: L = "",
  style: j
}) => {
  const H = ee.useRef(null), P = ee.useRef(null), R = ee.useRef(null), C = (Array.isArray(r) ? r : []).filter(Boolean).map(String).slice(0, sp), M = {
    stops: C.length >= 2 ? C : C.length === 1 ? [C[0], C[0]] : ["#5227FF", "#7cff67"],
    amplitude: Math.max(0, e),
    blend: Ka(n, 0, 1),
    speed: s,
    time: o,
    height: Ka(l, 0, 1),
    scale: Math.max(0.1, u),
    glow: Math.max(0, f),
    brightness: Math.max(0, h),
    layers: Ka(Math.round(p), 1, a_),
    flip: g === "bottom" ? 1 : 0,
    mouseInteraction: v,
    intro: _,
    opacity: Ka(y, 0, 1),
    lightMode: E,
    paused: w,
    dpr: b
  }, F = ee.useRef(M);
  return F.current = M, ee.useEffect(() => {
    var Me;
    const B = H.current, O = P.current, z = O == null ? void 0 : O.getContext("webgl2", {
      alpha: !0,
      premultipliedAlpha: !0,
      antialias: !1,
      depth: !1,
      stencil: !1
    });
    if (!B || !O || !z) return;
    const U = Qk(z);
    if (!U) return;
    const N = U.uniforms, I = z.createBuffer(), S = z.createVertexArray();
    z.bindVertexArray(S), z.bindBuffer(z.ARRAY_BUFFER, I), z.bufferData(z.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), z.STATIC_DRAW), z.enableVertexAttribArray(0), z.vertexAttribPointer(0, 2, z.FLOAT, !1, 0, 0);
    const oe = document.createElement("canvas").getContext("2d", { willReadFrequently: !0 }), $ = ((Me = window.matchMedia) == null ? void 0 : Me.call(window, "(prefers-reduced-motion: reduce)").matches) ?? !1, te = /* @__PURE__ */ new Map(), ie = (X) => {
      if (te.has(X)) return te.get(X);
      let Z = [1, 1, 1];
      if (oe) {
        oe.clearRect(0, 0, 1, 1), oe.fillStyle = "#ffffff", oe.fillStyle = X, oe.fillRect(0, 0, 1, 1);
        const [ue, ae, le] = oe.getImageData(0, 0, 1, 1).data;
        Z = [ue / 255, ae / 255, le / 255];
      }
      return te.set(X, Z), Z;
    }, k = new Float32Array(sp * 3), A = { width: 1, height: 1 }, K = { x: 0, y: 0, inside: !1 }, ge = {
      clock: 0,
      px: 0,
      py: 0.5,
      reach: 0,
      reveal: F.current.intro && !$ ? 0 : 1
    };
    let ce = 0, ne = 0, Q = !0;
    const D = () => {
      const X = F.current;
      Kk(X.stops.map((ue) => qk(ie(ue)))).forEach((ue, ae) => k.set(ue, ae * 3));
      const Z = ge.reveal;
      z.viewport(0, 0, O.width, O.height), z.useProgram(U.program), z.bindVertexArray(S), z.uniform2f(N.uResolution, O.width, O.height), z.uniform1f(N.uTime, X.time !== void 0 ? X.time * X.speed * 0.1 : ge.clock), z.uniform3fv(N.uStops, k), z.uniform1i(N.uStopCount, X.stops.length), z.uniform1f(N.uAmplitude, X.amplitude), z.uniform1f(N.uBlend, X.blend), z.uniform1f(N.uHeight, X.height), z.uniform1f(N.uScale, X.scale), z.uniform1f(N.uGlow, X.glow), z.uniform1f(N.uBrightness, X.brightness), z.uniform1i(N.uLayers, X.layers), z.uniform1f(N.uFlip, X.flip), z.uniform3f(N.uPointer, ge.px, ge.py, ge.reach), z.uniform1f(N.uReveal, 1 - Math.pow(1 - Z, 3)), z.uniform1f(N.uOpacity, X.opacity), z.uniform1f(N.uLightMode, X.lightMode ? 1 : 0), z.drawArrays(z.TRIANGLES, 0, 3);
    }, W = (X) => {
      if (ce = 0, !Q || document.hidden) return;
      const Z = F.current, ue = ne ? Ka((X - ne) / 1e3, 5e-4, 0.05) : 1 / 60;
      if (ne = X, Z.paused) {
        ge.reveal = 1, D(), ne = 0;
        return;
      }
      const ae = $ ? 0 : 1;
      ge.clock += ue * Z.speed * ae;
      const le = Z.mouseInteraction && K.inside && !$, _e = 1 - Math.exp(-ue / 0.6);
      if (le) {
        const be = (K.x - A.width / 2) / A.height, we = Z.flip ? 1 - K.y / A.height : K.y / A.height;
        ge.px += (be - ge.px) * _e, ge.py += (we - ge.py) * _e;
      }
      ge.reach += ((le ? 1 : 0) - ge.reach) * (1 - Math.exp(-ue / (le ? 0.9 : 1.4))), !Z.intro || $ ? ge.reveal = 1 : ge.reveal < 1 && (ge.reveal = Math.min(1, ge.reveal + ue / Yk)), D(), ce = requestAnimationFrame(W);
    }, Y = () => {
      !ce && Q && !document.hidden && (ce = requestAnimationFrame(W));
    }, q = () => {
      const X = F.current, Z = Math.max(1, B.clientWidth), ue = Math.max(1, B.clientHeight), ae = Math.min(X.dpr || window.devicePixelRatio || 1, 2);
      A.width = Z, A.height = ue, O.width = Math.max(1, Math.round(Z * ae)), O.height = Math.max(1, Math.round(ue * ae)), D(), Y();
    }, re = (X) => {
      const Z = B.getBoundingClientRect();
      K.x = X.clientX - Z.left, K.y = X.clientY - Z.top;
      const ue = K.inside;
      if (K.inside = K.x >= 0 && K.y >= 0 && K.x <= Z.width && K.y <= Z.height, K.inside && !ue) {
        const ae = F.current;
        ge.px = (K.x - Z.width / 2) / Math.max(1, Z.height), ge.py = ae.flip ? 1 - K.y / Math.max(1, Z.height) : K.y / Math.max(1, Z.height);
      }
      F.current.paused || Y();
    }, me = (X) => {
      X.pointerType !== "mouse" && (K.inside = !1);
    }, ve = () => {
      K.inside = !1;
    }, fe = () => {
      ne = 0, Y();
    }, de = new ResizeObserver(q);
    de.observe(B);
    const pe = new IntersectionObserver((X) => {
      Q = X.some((Z) => Z.isIntersecting), Q && (ne = 0, Y());
    });
    pe.observe(B), window.addEventListener("pointermove", re, { passive: !0 }), window.addEventListener("pointerdown", re, { passive: !0 }), window.addEventListener("pointerup", me, { passive: !0 }), window.addEventListener("pointercancel", me, { passive: !0 }), document.documentElement.addEventListener("pointerleave", ve), document.addEventListener("visibilitychange", fe), q();
    let G = F.current.dpr;
    return R.current = () => {
      const X = F.current;
      if (X.dpr !== G) {
        G = X.dpr, q();
        return;
      }
      ce || D(), Y();
    }, () => {
      var X;
      cancelAnimationFrame(ce), R.current = null, de.disconnect(), pe.disconnect(), window.removeEventListener("pointermove", re), window.removeEventListener("pointerdown", re), window.removeEventListener("pointerup", me), window.removeEventListener("pointercancel", me), document.documentElement.removeEventListener("pointerleave", ve), document.removeEventListener("visibilitychange", fe), z.deleteProgram(U.program), z.deleteBuffer(I), z.deleteVertexArray(S), O.isConnected || (X = z.getExtension("WEBGL_lose_context")) == null || X.loseContext();
    };
  }, []), ee.useEffect(() => {
    var B;
    (B = R.current) == null || B.call(R);
  }), /* @__PURE__ */ T.jsx("div", { ref: H, className: `aurora-container${L ? ` ${L}` : ""}`, style: j, children: /* @__PURE__ */ T.jsx("canvas", { ref: P, className: "aurora-canvas", "aria-hidden": "true" }) });
}, Jk = `#version 300 es
precision highp float;

layout(location = 0) in vec2 aCorner;
layout(location = 1) in vec4 aMotion;
layout(location = 2) in vec2 aState;

uniform vec2 uResolution;
uniform float uSize;
uniform float uSwell;
uniform float uStretch;
uniform float uGlow;

out vec2 vLocal;
out vec2 vPoint;
out float vLength;
out float vRadius;
out float vEnergy;

void main() {
  float energy = aState.x;
  float radius = 0.5 * uSize * aState.y * (1.0 + uSwell * energy);
  float speed = length(aMotion.zw);
  float angle = speed > 0.001 ? atan(aMotion.w, aMotion.z) : 0.0;
  float axis = floor(angle / 1.5707963 + 0.5) * 1.5707963;
  angle = axis + (angle - axis) * smoothstep(8.0, 70.0, speed);
  vec2 dir = vec2(cos(angle), sin(angle));
  float halfLength = min(uSize * 2.0, speed * uStretch * 0.02);
  float pad = radius * (1.0 + uGlow * energy * 2.5) + 2.0;
  vec2 local = aCorner * vec2(halfLength + pad, pad);
  vec2 point = aMotion.xy + dir * local.x + vec2(-dir.y, dir.x) * local.y;
  vLocal = local;
  vPoint = point;
  vLength = halfLength;
  vRadius = radius;
  vEnergy = energy;
  vec2 clip = point / uResolution * 2.0 - 1.0;
  gl_Position = vec4(clip.x, -clip.y, 0.0, 1.0);
}
`, eE = `#version 300 es
precision highp float;

in vec2 vLocal;
in vec2 vPoint;
in float vLength;
in float vRadius;
in float vEnergy;

uniform vec2 uResolution;
uniform vec3 uBase;
uniform vec3 uActive;
uniform float uGlow;
uniform float uOpacity;
uniform float uFade;
uniform int uShape;

out vec4 outColor;

float smootherstep01(float t) {
  t = clamp(t, 0.0, 1.0);
  return t * t * t * (t * (t * 6.0 - 15.0) + 10.0);
}

void main() {
  float d;
  if (uShape == 1) {
    float corner = vRadius * 0.3;
    vec2 q = abs(vLocal) - vec2(vLength + vRadius, vRadius) + corner;
    d = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - corner;
  } else {
    d = length(vec2(max(abs(vLocal.x) - vLength, 0.0), vLocal.y)) - vRadius;
  }
  float aa = max(fwidth(d), 0.0001);
  float body = clamp(0.5 - d / aa, 0.0, 1.0);
  float halo = uGlow * vEnergy * 0.5 * exp(-max(d, 0.0) / max(vRadius * 1.3, 0.6));
  float alpha = body + (1.0 - body) * halo;
  vec3 color = mix(uBase, uActive, clamp(vEnergy * 1.2, 0.0, 1.0));
  float fade = 1.0;
  if (uFade > 0.0) {
    vec2 edge = min(vPoint, uResolution - vPoint) / (uFade * 0.4 * min(uResolution.x, uResolution.y));
    fade = smootherstep01(edge.x) * smootherstep01(edge.y);
  }
  alpha *= uOpacity * fade;
  outColor = vec4(color * alpha, alpha);
}
`, tv = (r) => {
  const e = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(String(r).trim());
  if (!e) return [1, 1, 1];
  const n = e[1].length === 3 ? e[1].replace(/./g, (s) => s + s) : e[1];
  return [0, 2, 4].map((s) => parseInt(n.slice(s, s + 2), 16) / 255);
}, Sh = (r) => {
  const e = Math.min(1, Math.max(0, r));
  return e * e * e * (e * (e * 6 - 15) + 10);
}, tE = (r) => {
  const n = r - 1;
  return 1 + n * n * ((1.9 + 1) * n + 1.9);
}, nv = (r, e, n) => {
  const s = r.createShader(e);
  return r.shaderSource(s, n), r.compileShader(s), s;
}, nE = ({
  dotSize: r = 5,
  gap: e = 18,
  baseColor: n = "#3a3446",
  activeColor: s = "#ffffff",
  proximity: o = 140,
  strength: l = 1,
  bounce: u = 0.6,
  tension: f = 0.4,
  returnDuration: h = 0.8,
  shockRadius: p = 320,
  shockStrength: g = 5,
  swell: v = 0.8,
  stretch: _ = 0.5,
  glow: y = 0.5,
  shape: E = "circle",
  fade: w = 0,
  opacity: b = 1,
  intro: L = !0,
  mouseInteraction: j = !0,
  clickShock: H = !0,
  paused: P = !1,
  dpr: R,
  className: C = "",
  style: M
}) => {
  const F = ee.useRef(null), B = ee.useRef(null), O = {
    dotSize: r,
    gap: e,
    baseColor: n,
    activeColor: s,
    proximity: o,
    strength: l,
    bounce: u,
    tension: f,
    returnDuration: h,
    shockRadius: p,
    shockStrength: g,
    swell: v,
    stretch: _,
    glow: y,
    shape: E,
    fade: w,
    opacity: b,
    intro: L,
    mouseInteraction: j,
    clickShock: H,
    paused: P,
    dpr: R
  }, z = ee.useRef(O);
  return z.current = O, ee.useEffect(() => {
    const U = F.current;
    if (!U) return;
    const N = U.getContext("webgl2", { alpha: !0, premultipliedAlpha: !0, antialias: !1 });
    if (!N) return;
    const I = N.createProgram();
    if (N.attachShader(I, nv(N, N.VERTEX_SHADER, Jk)), N.attachShader(I, nv(N, N.FRAGMENT_SHADER, eE)), N.linkProgram(I), !N.getProgramParameter(I, N.LINK_STATUS)) return;
    const S = {};
    for (const Ee of [
      "uResolution",
      "uSize",
      "uSwell",
      "uStretch",
      "uGlow",
      "uBase",
      "uActive",
      "uOpacity",
      "uFade",
      "uShape"
    ])
      S[Ee] = N.getUniformLocation(I, Ee);
    const oe = N.createVertexArray();
    N.bindVertexArray(oe);
    const $ = N.createBuffer();
    N.bindBuffer(N.ARRAY_BUFFER, $), N.bufferData(N.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), N.STATIC_DRAW), N.enableVertexAttribArray(0), N.vertexAttribPointer(0, 2, N.FLOAT, !1, 0, 0);
    const te = N.createBuffer();
    N.bindBuffer(N.ARRAY_BUFFER, te), N.enableVertexAttribArray(1), N.vertexAttribPointer(1, 4, N.FLOAT, !1, 24, 0), N.vertexAttribDivisor(1, 1), N.enableVertexAttribArray(2), N.vertexAttribPointer(2, 2, N.FLOAT, !1, 24, 16), N.vertexAttribDivisor(2, 1), N.bindVertexArray(null);
    const ie = window.matchMedia("(prefers-reduced-motion: reduce)").matches, k = { width: 0, height: 0, left: 0, top: 0, ratio: 1 }, A = { count: 0, cols: 1, rows: 1, cell: 1, centerX: 0, centerY: 0, reach: 1 };
    let K = new Float32Array(0), ge = new Float32Array(0), ce = new Float32Array(0), ne = new Float32Array(0), Q = new Float32Array(0), D = new Float32Array(0), W = new Float32Array(0), Y = new Float32Array(0);
    const q = { x: 0, y: 0, vx: 0, vy: 0, time: 0, inside: !1, presence: 0 }, re = [];
    let me = z.current.intro && !ie ? -1 : null, ve = !0, fe = 0, de = 0;
    const pe = () => {
      const { dotSize: Ee, gap: Re } = z.current, ke = Math.max(2, Ee + Re), Ce = Math.max(1, Math.floor((k.width + Re) / ke)), Ve = Math.max(1, Math.floor((k.height + Re) / ke)), Ne = (k.width - (Ce * ke - Re)) / 2 + Ee / 2, Ue = (k.height - (Ve * ke - Re)) / 2 + Ee / 2, He = Ce * Ve;
      K = new Float32Array(He * 2), ge = new Float32Array(He * 2), ce = new Float32Array(He * 2), ne = new Float32Array(He * 2), Q = new Float32Array(He * 2), D = new Float32Array(He * 4), W = new Float32Array(He), Y = new Float32Array(He * 6);
      for (let Pe = 0; Pe < Ve; Pe++)
        for (let $e = 0; $e < Ce; $e++) {
          const Ie = (Pe * Ce + $e) * 2;
          K[Ie] = Ne + $e * ke, K[Ie + 1] = Ue + Pe * ke;
        }
      Object.assign(A, {
        count: He,
        cols: Ce,
        rows: Ve,
        cell: ke,
        centerX: k.width / 2,
        centerY: k.height / 2,
        reach: Math.hypot(k.width, k.height) / 2
      }), N.bindBuffer(N.ARRAY_BUFFER, te), N.bufferData(N.ARRAY_BUFFER, Y.byteLength, N.DYNAMIC_DRAW);
    }, G = () => {
      const Ee = U.getBoundingClientRect(), Re = Math.min(z.current.dpr ?? window.devicePixelRatio ?? 1, 2), ke = Math.max(1, Math.round(Ee.width)), Ce = Math.max(1, Math.round(Ee.height));
      Object.assign(k, { width: ke, height: Ce, left: Ee.left, top: Ee.top, ratio: Re }), U.width = Math.round(ke * Re), U.height = Math.round(Ce * Re), pe(), X(performance.now());
    }, Me = (Ee, Re) => {
      const ke = z.current, Ce = ie ? 0 : 1, Ve = 1 - 0.85 * Math.min(1, Math.max(0, ke.bounce)), Ne = 4 / (Ve * Math.max(0.2, ke.returnDuration)), Ue = Ne * Ne, He = 2 * Ve * Ne, Pe = Math.max(1, ke.proximity), $e = Math.hypot(q.vx, q.vy), Ie = ke.mouseInteraction && q.inside ? 6500 * Math.tanh($e / 900) * ke.strength * Ce : 0, We = $e > 1e-3 ? q.vx / $e : 0, it = $e > 1e-3 ? q.vy / $e : 0, wt = A.cell * 1.4, ot = 650, Ye = re.map((pt) => {
        const dt = (Re - pt.start) / 1e3 * ot, at = Sh(1 - dt / Math.max(1, ke.shockRadius));
        return { ...pt, front: dt, amplitude: at * ke.shockStrength * A.cell * 0.24 * Ce };
      }), yt = (Math.max(0, ke.tension) * 900) ** 2 / (A.cell * A.cell), Be = Math.sqrt(yt) * 0.06, Qe = Math.sqrt(Ue + 8 * yt) + He + 8 * Be, lt = Math.min(24, Math.max(1, Math.ceil(Ee / Math.min(1 / 120, 1.2 / Qe)))), je = Ee / lt;
      for (let pt = 0; pt < A.count; pt++) {
        const dt = pt * 2, at = K[dt], Xe = K[dt + 1];
        let ht = 0, ut = 0;
        if (Ie > 0) {
          const Pt = at + ge[dt] - q.x, pn = Xe + ge[dt + 1] - q.y, Mn = Math.hypot(Pt, pn);
          if (Mn < Pe) {
            const gt = Sh(1 - Mn / Pe) * Ie, jt = Mn > 1e-3 ? Pt / Mn : 0, rn = Mn > 1e-3 ? pn / Mn : 0;
            ht += gt * (We + jt * 0.6), ut += gt * (it + rn * 0.6);
          }
        }
        let Tt = 0, Ft = 0, $t = 0, At = 0;
        for (const Pt of Ye) {
          if (Pt.amplitude <= 0) continue;
          const pn = at - Pt.x, Mn = Xe - Pt.y, gt = Math.hypot(pn, Mn), jt = (gt - Pt.front) / wt;
          if (Math.abs(jt) < 3 && gt > 1e-3) {
            const rn = pn / gt, Yr = Mn / gt, Xr = Math.exp(-jt * jt), Sr = Pt.amplitude * Xr, bn = Pt.amplitude * 2 * jt * Xr / wt * ot;
            Tt += rn * Sr, Ft += Yr * Sr, $t += rn * bn, At += Yr * bn, ht += rn * Sr * Ue * 0.35, ut += Yr * Sr * Ue * 0.35;
          }
        }
        ne[dt] = ht, ne[dt + 1] = ut;
        const It = pt * 4;
        D[It] = Tt, D[It + 1] = Ft, D[It + 2] = $t, D[It + 3] = At;
      }
      const { cols: Je, rows: qe } = A, rt = Je * 2;
      for (let pt = 0; pt < lt; pt++) {
        for (let dt = 0; dt < qe; dt++)
          for (let at = 0; at < Je; at++) {
            const Xe = (dt * Je + at) * 2;
            let ht = ne[Xe] - Ue * ge[Xe] - He * ce[Xe], ut = ne[Xe + 1] - Ue * ge[Xe + 1] - He * ce[Xe + 1];
            if (yt > 0) {
              let Tt = -4 * ge[Xe], Ft = -4 * ge[Xe + 1], $t = -4 * ce[Xe], At = -4 * ce[Xe + 1];
              at > 0 && (Tt += ge[Xe - 2], Ft += ge[Xe - 1], $t += ce[Xe - 2], At += ce[Xe - 1]), at < Je - 1 && (Tt += ge[Xe + 2], Ft += ge[Xe + 3], $t += ce[Xe + 2], At += ce[Xe + 3]), dt > 0 && (Tt += ge[Xe - rt], Ft += ge[Xe - rt + 1], $t += ce[Xe - rt], At += ce[Xe - rt + 1]), dt < qe - 1 && (Tt += ge[Xe + rt], Ft += ge[Xe + rt + 1], $t += ce[Xe + rt], At += ce[Xe + rt + 1]), ht += yt * Tt + Be * $t, ut += yt * Ft + Be * At;
            }
            Q[Xe] = ce[Xe] + ht * je, Q[Xe + 1] = ce[Xe + 1] + ut * je;
          }
        for (let dt = 0; dt < ge.length; dt++)
          ce[dt] = Q[dt], ge[dt] += ce[dt] * je;
      }
      for (let pt = 0; pt < A.count; pt++) {
        const dt = pt * 2, at = pt * 4;
        W[pt] = Math.min(
          1,
          Math.hypot(ce[dt] + D[at + 2], ce[dt + 1] + D[at + 3]) / 380 * 0.85 + Math.hypot(ge[dt] + D[at], ge[dt + 1] + D[at + 1]) / (A.cell * 2.2) * 0.35
        );
      }
      for (let pt = re.length - 1; pt >= 0; pt--)
        Ye[pt].front > ke.shockRadius + wt * 3 && re.splice(pt, 1);
      const Ct = 1 - Math.exp(-Ee / 0.08);
      q.vx -= q.vx * Ct, q.vy -= q.vy * Ct;
      const vt = ke.mouseInteraction && q.inside ? 1 : 0;
      q.presence += (vt - q.presence) * (1 - Math.exp(-Ee / 0.2));
    }, X = (Ee) => {
      const Re = z.current, ke = Math.max(1, Re.proximity), Ve = (me === null ? 1 / 0 : me < 0 ? 0 : (Ee - me) / 1e3) * A.reach * 1.25, Ne = A.cell * 4;
      for (let Pe = 0; Pe < A.count; Pe++) {
        const $e = Pe * 2, Ie = Pe * 4, We = K[$e] + ge[$e] + D[Ie], it = K[$e + 1] + ge[$e + 1] + D[Ie + 1];
        let wt = W[Pe];
        if (q.presence > 1e-3) {
          const yt = Math.hypot(We - q.x, it - q.y);
          yt < ke && (wt = Math.max(wt, Sh(1 - yt / ke) * 0.4 * q.presence));
        }
        let ot = 1;
        if (me !== null) {
          const yt = Math.hypot(K[$e] - A.centerX, K[$e + 1] - A.centerY), Be = Math.min(1, Math.max(0, (Ve - yt) / Ne));
          ot = Be >= 1 ? 1 : Math.max(0, tE(Be)), wt = Math.max(wt, Math.sin(Be * Math.PI) * 0.6);
        }
        const Ye = Pe * 6;
        Y[Ye] = We, Y[Ye + 1] = it, Y[Ye + 2] = ce[$e] + D[Ie + 2], Y[Ye + 3] = ce[$e + 1] + D[Ie + 3], Y[Ye + 4] = wt, Y[Ye + 5] = ot;
      }
      const Ue = tv(Re.baseColor), He = tv(Re.activeColor);
      N.viewport(0, 0, U.width, U.height), N.clearColor(0, 0, 0, 0), N.clear(N.COLOR_BUFFER_BIT), N.enable(N.BLEND), N.blendFunc(N.ONE, N.ONE_MINUS_SRC_ALPHA), N.useProgram(I), N.uniform2f(S.uResolution, k.width, k.height), N.uniform1f(S.uSize, Math.max(0.5, Re.dotSize)), N.uniform1f(S.uSwell, ie ? 0 : Math.max(0, Re.swell)), N.uniform1f(S.uStretch, ie ? 0 : Math.max(0, Re.stretch)), N.uniform1f(S.uGlow, Math.max(0, Re.glow)), N.uniform3f(S.uBase, Ue[0], Ue[1], Ue[2]), N.uniform3f(S.uActive, He[0], He[1], He[2]), N.uniform1f(S.uOpacity, Math.min(1, Math.max(0, Re.opacity))), N.uniform1f(S.uFade, Math.min(1, Math.max(0, Re.fade))), N.uniform1i(S.uShape, Re.shape === "square" ? 1 : 0), N.bindVertexArray(oe), N.bindBuffer(N.ARRAY_BUFFER, te), N.bufferSubData(N.ARRAY_BUFFER, 0, Y), N.drawArraysInstanced(N.TRIANGLE_STRIP, 0, 4, A.count), N.bindVertexArray(null);
    }, Z = (Ee) => {
      if (re.length) return !1;
      if (me !== null) {
        if (me < 0 || (Ee - me) / 1e3 < 1.6) return !1;
        me = null;
      }
      if (Math.abs(q.vx) + Math.abs(q.vy) > 1) return !1;
      const Re = z.current.mouseInteraction && q.inside ? 1 : 0;
      if (Math.abs(Re - q.presence) > 2e-3) return !1;
      for (let ke = 0; ke < ge.length; ke++)
        if (Math.abs(ge[ke]) > 0.02 || Math.abs(ce[ke]) > 0.5) return !1;
      return !0;
    }, ue = (Ee) => {
      if (fe = 0, z.current.paused || !ve) return;
      me !== null && me < 0 && (me = Ee);
      const Re = Math.min(0.05, (Ee - de) / 1e3 || 0);
      de = Ee, Me(Re, Ee), X(Ee), Z(Ee) || (fe = requestAnimationFrame(ue));
    }, ae = () => {
      fe || z.current.paused || !ve || (de = performance.now(), fe = requestAnimationFrame(ue));
    }, le = (Ee) => {
      const Re = U.getBoundingClientRect();
      return k.left = Re.left, k.top = Re.top, [Ee.clientX - Re.left, Ee.clientY - Re.top];
    }, _e = (Ee) => {
      if (!z.current.mouseInteraction) return;
      const [Re, ke] = le(Ee), Ce = Re >= 0 && ke >= 0 && Re <= k.width && ke <= k.height, Ve = Ee.timeStamp || performance.now();
      if (Ce && q.inside && q.time) {
        const Ne = Math.max(4, Ve - q.time) / 1e3, Ue = (Re - q.x) / Ne, He = (ke - q.y) / Ne;
        q.vx += (Ue - q.vx) * 0.6, q.vy += (He - q.vy) * 0.6;
      } else
        q.vx = 0, q.vy = 0;
      q.x = Re, q.y = ke, q.time = Ve, (Ce !== q.inside || Ce) && (q.inside = Ce, ae());
    }, be = () => {
      q.inside = !1, q.time = 0, ae();
    }, we = (Ee) => {
      Ee.relatedTarget || be();
    }, Se = (Ee) => {
      if (!z.current.clickShock || ie) return;
      const [Re, ke] = le(Ee);
      Re < 0 || ke < 0 || Re > k.width || ke > k.height || (re.push({ x: Re, y: ke, start: performance.now() }), re.length > 6 && re.shift(), ae());
    };
    window.addEventListener("pointermove", _e, { passive: !0 }), window.addEventListener("pointerdown", Se, { passive: !0 }), window.addEventListener("pointerout", we), window.addEventListener("blur", be);
    const Te = new ResizeObserver(() => {
      G(), ae();
    });
    Te.observe(U);
    const Ae = new IntersectionObserver(([Ee]) => {
      ve = Ee.isIntersecting, ve && ae();
    });
    Ae.observe(U);
    const Oe = () => {
      document.hidden ? (cancelAnimationFrame(fe), fe = 0) : ae();
    };
    return document.addEventListener("visibilitychange", Oe), G(), ae(), B.current = {
      rebuild: () => {
        pe(), X(performance.now()), ae();
      },
      refresh: () => {
        X(performance.now()), ae();
      }
    }, () => {
      cancelAnimationFrame(fe), Te.disconnect(), Ae.disconnect(), window.removeEventListener("pointermove", _e), window.removeEventListener("pointerdown", Se), window.removeEventListener("pointerout", we), window.removeEventListener("blur", be), document.removeEventListener("visibilitychange", Oe), N.deleteBuffer($), N.deleteBuffer(te), N.deleteVertexArray(oe), N.deleteProgram(I), B.current = null;
    };
  }, []), ee.useEffect(() => {
    var U;
    (U = B.current) == null || U.rebuild();
  }, [r, e]), ee.useEffect(() => {
    var U;
    (U = B.current) == null || U.refresh();
  }, [n, s, v, _, y, E, w, b, P, o, j]), /* @__PURE__ */ T.jsx("div", { className: `dot-grid ${C}`.trim(), style: M, children: /* @__PURE__ */ T.jsx("canvas", { ref: F, className: "dot-grid__canvas" }) });
}, rv = {
  dark: {
    surface: "#0c0c0f",
    text: "#fafafa",
    track: "rgba(255, 255, 255, 0.1)",
    light: "#ffffff"
  },
  light: {
    surface: "#ffffff",
    text: "#18181b",
    track: "rgba(24, 24, 27, 0.12)",
    light: "#18181b"
  }
}, rE = ["lap", "brighten", "reveal", "none"], kh = 48, Eh = 0.9, Dc = Math.PI * 2, xi = [255, 255, 255], Os = (r, e, n) => Math.min(n, Math.max(e, r)), o0 = (r, e) => (r % e + e) % e, iv = (r) => r < 0.5 ? 4 * r * r * r : 1 - (2 - 2 * r) ** 3 / 2, oc = (r, e, n) => [r[0] + (e[0] - r[0]) * n, r[1] + (e[1] - r[1]) * n, r[2] + (e[2] - r[2]) * n], yn = (r, e) => `rgba(${Math.round(r[0])}, ${Math.round(r[1])}, ${Math.round(r[2])}, ${Os(e, 0, 1).toFixed(3)})`;
let Mo = null;
const sv = (r) => {
  var s;
  if (Mo = Mo ?? document.createElement("canvas").getContext("2d"), !Mo) return xi;
  Mo.fillStyle = "#000000", Mo.fillStyle = r;
  const e = String(Mo.fillStyle);
  if (e.startsWith("#")) {
    const o = parseInt(e.slice(1, 7), 16);
    return [o >> 16 & 255, o >> 8 & 255, o & 255];
  }
  const n = ((s = e.match(/[\d.]+/g)) == null ? void 0 : s.map(Number)) ?? xi;
  return [n[0], n[1], n[2]];
}, iE = (r, e, n) => {
  const s = Math.max(0, Math.min(n, r / 2, e / 2)), o = Math.PI * s / 2, l = Math.max(0, r - 2 * s), u = Math.max(0, e - 2 * s), f = [
    { length: l, x: s, y: 0, dx: 1, dy: 0, angle: null },
    { length: o, x: r - s, y: s, dx: 0, dy: 0, angle: -Math.PI / 2 },
    { length: u, x: r, y: s, dx: 0, dy: 1, angle: null },
    { length: o, x: r - s, y: e - s, dx: 0, dy: 0, angle: 0 },
    { length: l, x: r - s, y: e, dx: -1, dy: 0, angle: null },
    { length: o, x: s, y: e - s, dx: 0, dy: 0, angle: Math.PI / 2 },
    { length: u, x: 0, y: e - s, dx: 0, dy: -1, angle: null },
    { length: o, x: s, y: s, dx: 0, dy: 0, angle: Math.PI }
  ];
  return {
    r: s,
    segments: f,
    total: Math.max(
      1,
      f.reduce((h, p) => h + p.length, 0)
    )
  };
}, Qa = (r, e, n) => {
  let s = o0(e, r.total);
  for (const o of r.segments) {
    if (o.length > 0 && s <= o.length) {
      if (o.angle === null)
        n.x = o.x + o.dx * s, n.y = o.y + o.dy * s, n.nx = o.dy, n.ny = -o.dx;
      else {
        const l = o.angle + s / r.r;
        n.nx = Math.cos(l), n.ny = Math.sin(l), n.x = o.x + n.nx * r.r, n.y = o.y + n.ny * r.r;
      }
      return n;
    }
    s -= o.length;
  }
  return n;
}, ov = (r, e, n) => {
  let s = 1 / 0, o = 0, l = 0;
  return r.segments.forEach((u) => {
    if (u.length > 0) {
      let f = 0, h = 0, p = 0;
      if (u.angle === null)
        f = Os((e - u.x) * u.dx + (n - u.y) * u.dy, 0, u.length), h = u.x + u.dx * f, p = u.y + u.dy * f;
      else {
        let v = o0(Math.atan2(n - u.y, e - u.x) - u.angle, Dc);
        v > Math.PI / 2 && (v = v > Math.PI * 1.25 ? 0 : Math.PI / 2), f = v * r.r, h = u.x + Math.cos(u.angle + v) * r.r, p = u.y + Math.sin(u.angle + v) * r.r;
      }
      const g = (e - h) ** 2 + (n - p) ** 2;
      g < s && (s = g, o = l + f);
    }
    l += u.length;
  }), o;
}, sE = ({
  as: r = "button",
  children: e,
  className: n = "",
  style: s,
  color: o,
  trailColor: l,
  duration: u = 4,
  thickness: f = 1,
  radius: h = 12,
  trailLength: p = 0.3,
  stars: g = 1,
  glow: v = 0.6,
  sparkle: _ = !1,
  direction: y = "clockwise",
  hover: E = "lap",
  clickPulse: w = !0,
  theme: b = "dark",
  backgroundColor: L,
  textColor: j,
  borderColor: H,
  ...P
}) => {
  const R = ee.useRef(null), C = ee.useRef(null), M = ee.useRef(null), F = rv[b] ?? rv.dark, B = o ?? F.light, O = {
    light: b === "light",
    color: B,
    trailColor: l ?? B,
    duration: Math.max(0.3, u),
    thickness: Math.max(0.5, f),
    radius: Math.max(0, h),
    trailLength: Os(p, 0, 1),
    stars: Os(Math.round(g), 1, 6),
    glow: Os(v, 0, 1),
    sparkle: _,
    direction: y === "counterclockwise" ? -1 : 1,
    hover: rE.includes(E) ? E : "lap",
    clickPulse: w
  }, z = ee.useRef(O);
  return z.current = O, ee.useEffect(() => {
    var be;
    const U = R.current, N = C.current, I = N == null ? void 0 : N.getContext("2d");
    if (!U || !N || !I) return;
    const S = ((be = window.matchMedia) == null ? void 0 : be.call(window, "(prefers-reduced-motion: reduce)").matches) ?? !1, oe = { x: 0, y: 0, nx: 0, ny: -1 }, $ = {
      width: 0,
      height: 0,
      dpr: 1,
      phase: 0,
      velocity: 0,
      motion: 0,
      lap: -1,
      time: 0,
      reveal: 0,
      boost: 0,
      flash: 0,
      emit: 0,
      hovered: !1,
      focused: !1,
      pointerX: 0,
      pointerY: 0,
      visible: !0
    }, te = [], ie = [], k = { key: "", head: xi, tail: xi };
    let A = 0, K = performance.now(), ge = !0, ce = !1;
    const ne = () => {
      $.width = U.offsetWidth, $.height = U.offsetHeight, $.dpr = Math.min(window.devicePixelRatio || 1, 2), N.width = Math.max(1, Math.round(($.width + kh * 2) * $.dpr)), N.height = Math.max(1, Math.round(($.height + kh * 2) * $.dpr));
    }, Q = () => {
      ce = !0, de();
    }, D = (we) => {
      const Se = U.getBoundingClientRect(), Te = Se.width ? $.width / Se.width : 1, Ae = Se.height ? $.height / Se.height : 1;
      return [(we.clientX - Se.left) * Te, (we.clientY - Se.top) * Ae];
    }, W = (we) => iE(
      Math.max(1, $.width - we.thickness),
      Math.max(1, $.height - we.thickness),
      we.radius - we.thickness / 2
    ), Y = (we, Se, Te, Ae, Oe, Ee) => {
      I.lineWidth = Oe, I.strokeStyle = Ee, I.beginPath(), I.moveTo(we, Se), I.lineTo(Te, Ae), I.stroke();
    }, q = (we, Se, Te, Ae, Oe, Ee, Re = !0) => {
      if (Ae < 0.5 || Ee <= 0) return;
      const ke = Os(Math.ceil(Ae / 2), 2, 90);
      Qa(Se, Te, oe);
      let Ce = oe.x, Ve = oe.y;
      for (let Ne = 1; Ne <= ke; Ne++) {
        Qa(Se, Te - Oe * Ae * (Ne / ke), oe);
        const Ue = 1 - (Ne - 0.5) / ke, He = Ue * Ue * Ee;
        let Pe = oc(k.tail, k.head, Ue);
        we.light || (Pe = oc(Pe, xi, Ue ** 6 * 0.65)), I.lineCap = Re && Ne === 1 ? "round" : "butt", Y(Ce, Ve, oe.x, oe.y, 2 + 6 * we.glow, yn(Pe, He * (we.light ? 0.1 : 0.2) * we.glow)), Y(Ce, Ve, oe.x, oe.y, we.thickness, yn(Pe, He)), Ce = oe.x, Ve = oe.y;
      }
    }, re = (we, Se, Te, Ae, Oe) => {
      if (Ae <= 0) return;
      const Ee = k.head, Re = (12 + 40 * we.glow) * (we.light ? 0.6 : 1), ke = I.createRadialGradient(Se, Te, 0, Se, Te, Re), Ce = (we.light ? 0.08 : 0.4) * we.glow * Ae;
      if (ke.addColorStop(0, yn(Ee, Ce)), ke.addColorStop(0.2, yn(Ee, Ce * 0.4)), ke.addColorStop(0.5, yn(Ee, Ce * 0.1)), ke.addColorStop(1, yn(Ee, 0)), I.fillStyle = ke, I.fillRect(Se - Re, Te - Re, Re * 2, Re * 2), !we.sparkle) return;
      const Ve = (1 + we.thickness * 0.6) * (we.light ? 0.85 : 1), Ne = I.createRadialGradient(Se, Te, 0, Se, Te, Ve * 2.2);
      Ne.addColorStop(0, yn(we.light ? Ee : xi, Ae)), Ne.addColorStop(we.light ? 0.3 : 0.4, yn(we.light ? Ee : oc(Ee, xi, 0.5), Ae * 0.9)), Ne.addColorStop(we.light ? 0.55 : 1, yn(Ee, we.light ? Ae * 0.12 : 0)), Ne.addColorStop(1, yn(Ee, 0)), I.fillStyle = Ne, I.beginPath(), I.arc(Se, Te, Ve * 2.2, 0, Dc), I.fill();
      const Ue = (3 + 4 * we.glow + we.thickness * 1.5) * Oe, He = we.light ? Ee : xi, Pe = I.createLinearGradient(Se - Ue, Te, Se + Ue, Te);
      Pe.addColorStop(0, yn(Ee, 0)), Pe.addColorStop(0.5, yn(He, Ae * 0.95)), Pe.addColorStop(1, yn(Ee, 0)), Y(Se - Ue, Te, Se + Ue, Te, we.light ? 0.75 : 1, Pe);
      const $e = I.createLinearGradient(Se, Te - Ue, Se, Te + Ue);
      $e.addColorStop(0, yn(Ee, 0)), $e.addColorStop(0.5, yn(He, Ae * 0.95)), $e.addColorStop(1, yn(Ee, 0)), Y(Se, Te - Ue, Se, Te + Ue, we.light ? 0.75 : 1, $e);
    }, me = (we, Se, Te, Ae, Oe) => {
      if (ie.length > 48) return;
      const Ee = 3 + Math.random() * 10, Re = (Math.random() - 0.5) * 8;
      ie.push({
        x: we + Te * (Math.random() * 3 - 1),
        y: Se + Ae * (Math.random() * 3 - 1),
        vx: Te * Ee - Ae * Re - Oe * -Ae * 0.04,
        vy: Ae * Ee + Te * Re - Oe * Te * 0.04,
        age: 0,
        life: 0.35 + Math.random() * 0.5,
        size: 0.45 + Math.random() * 0.7,
        seed: Math.random() * Dc
      });
    }, ve = (we, Se) => {
      const Te = $.boost > 1e-3 ? { ...we, glow: Math.min(1.5, we.glow + 0.4 * $.boost) } : we;
      if (I.setTransform(1, 0, 0, 1, 0, 0), I.clearRect(0, 0, N.width, N.height), $.width < 2 || $.height < 2) return;
      const Ae = (kh + Te.thickness / 2) * $.dpr;
      I.setTransform($.dpr, 0, 0, $.dpr, Ae, Ae), I.globalCompositeOperation = Te.light ? "source-over" : "lighter", I.lineCap = "butt";
      const Oe = Se.total, Ee = Oe / Te.stars, Re = Math.abs($.motion), ke = $.motion >= 0 ? 1 : -1, Ce = Te.trailLength * Te.duration, Ve = Math.min(Re * Ce, Ee * 0.92, Oe * 0.6), Ne = $.reveal * (1 + 0.4 * $.boost + 0.6 * $.flash), Ue = $.flash * (Te.light ? 0.18 : 0.32) + $.boost * $.reveal * (Te.light ? 0.07 : 0.12);
      Ue > 5e-3 && (I.lineWidth = Te.thickness + 2 * Te.glow, I.strokeStyle = yn(k.head, Ue), I.beginPath(), I.roundRect(
        0,
        0,
        Math.max(1, $.width - Te.thickness),
        Math.max(1, $.height - Te.thickness),
        Math.max(0, Se.r)
      ), I.stroke());
      const He = Os(1 - Re / Math.max(1, Oe / Te.duration * 0.6), 0, 1) * Math.min(1, Ne), Pe = (10 + 14 * Te.glow + Te.thickness * 2) * He;
      for (let $e = 0; $e < Te.stars; $e++) {
        const Ie = $.phase + $e * Ee;
        q(Te, Se, Ie, Ve, ke, Math.min(1, Ne)), He > 0.01 && (q(Te, Se, Ie, Pe, 1, He, !1), q(Te, Se, Ie, Pe, -1, He, !1));
      }
      te.forEach(($e) => {
        const We = (1 - $e.age / 0.65) ** 2, it = Oe / 2 * (1 - (1 - Math.min(1, $e.age / 0.5)) ** 2), wt = Math.min(it, Oe * 0.16);
        [1, -1].forEach((ot) => {
          const Ye = $e.origin + ot * it;
          q(Te, Se, Ye, wt, ot, We), Qa(Se, Ye, oe), re(Te, oe.x, oe.y, We * 0.8, 0.8);
        });
      });
      for (let $e = 0; $e < Te.stars; $e++) {
        Qa(Se, $.phase + $e * Ee, oe);
        const Ie = 0.82 + 0.18 * Math.sin($.time * 6.1 + $e * 2.3) * Math.sin($.time * 2.7 + $e);
        re(Te, oe.x, oe.y, Math.min(1.3, Ne), Ie);
      }
      ie.forEach(($e) => {
        const Ie = 1 - $e.age / $e.life, We = 0.45 + 0.55 * Math.sin($.time * 20 + $e.seed), it = Ie * We * $.reveal * (Te.light ? 0.35 : 0.9);
        it <= 0.01 || (I.fillStyle = yn(Te.light ? k.head : oc(k.tail, xi, 0.6), it), I.beginPath(), I.arc($e.x, $e.y, $e.size * (0.6 + 0.4 * Ie), 0, Dc), I.fill());
      });
    }, fe = (we) => {
      if (A = 0, ce && (ce = !1, ne()), !ge) return;
      const Se = z.current, Te = Math.min(0.05, Math.max(1e-3, (we - K) / 1e3));
      K = we, $.time += Te;
      const Ae = `${Se.color}|${Se.trailColor}`;
      Ae !== k.key && (k.key = Ae, k.head = sv(Se.color), k.tail = sv(Se.trailColor));
      const Oe = W(Se), Ee = Oe.total, Re = Ee / Se.stars, ke = $.hovered || $.focused, Ce = S ? 0 : Se.direction * Ee / Se.duration, Ve = Se.hover === "reveal" && !ke ? 0 : 1;
      $.reveal += (Ve - $.reveal) * (1 - Math.exp(-Te / (Ve > $.reveal ? 0.16 : 0.45)));
      const Ne = Se.hover === "brighten" && ke ? 1 : 0;
      $.boost += (Ne - $.boost) * (1 - Math.exp(-Te / (Ne > $.boost ? 0.18 : 0.5))), $.flash *= Math.exp(-Te / 0.22), $.velocity += (Ce - $.velocity) * (1 - Math.exp(-Te / 0.45));
      let Ue = 0;
      if ($.lap >= 0) {
        const We = iv(Math.min(1, $.lap / Eh));
        $.lap += Te, Ue = (iv(Math.min(1, $.lap / Eh)) - We) * Ee * Se.direction, $.lap >= Eh && ($.lap = -1);
      }
      $.motion = $.velocity + Ue / Te, $.phase = o0($.phase + $.velocity * Te + Ue, Ee);
      const He = Math.abs($.motion) / Math.max(1, Math.abs(Ee / Se.duration));
      if (Se.sparkle && !S && $.reveal > 0.05)
        for ($.emit += Te * (2 + 6 * Math.min(2, He)) * Se.stars; $.emit > 1; )
          $.emit -= 1, Qa(Oe, $.phase + Math.floor(Math.random() * Se.stars) * Re, oe), me(oe.x, oe.y, oe.nx, oe.ny, $.motion);
      for (let We = ie.length - 1; We >= 0; We--) {
        const it = ie[We];
        it.age += Te, it.x += it.vx * Te, it.y += it.vy * Te, it.vx *= Math.exp(-Te * 2.2), it.vy *= Math.exp(-Te * 2.2), it.age >= it.life && ie.splice(We, 1);
      }
      for (let We = te.length - 1; We >= 0; We--)
        te[We].age += Te, te[We].age >= 0.65 && te.splice(We, 1);
      ve(Se, Oe);
      const Pe = Math.abs(Ve - $.reveal) > 2e-3 || Math.abs(Ne - $.boost) > 2e-3 || $.flash > 0.01 || te.length > 0 || ie.length > 0, $e = Math.abs($.motion) > 0.05 || Ce !== 0 || $.lap >= 0, Ie = $.reveal > 2e-3 || Ve > 0;
      $.visible && (Pe || $e && Ie || $.hovered) && (A = requestAnimationFrame(fe));
    }, de = () => {
      A || !ge || !$.visible || (K = performance.now(), A = requestAnimationFrame(fe));
    };
    M.current = de;
    const pe = (we) => {
      const Se = z.current;
      [$.pointerX, $.pointerY] = D(we), $.hovered = !0, Se.hover === "reveal" && $.reveal < 0.15 && ($.phase = ov(W(Se), $.pointerX - Se.thickness / 2, $.pointerY - Se.thickness / 2), $.velocity = 0), Se.hover === "lap" && $.lap < 0 && !S && ($.lap = 0), de();
    }, G = () => {
      $.hovered = !1, de();
    }, Me = (we) => {
      z.current.clickPulse && (te.push({ origin: we, age: 0 }), te.length > 4 && te.shift(), $.flash = 1, de());
    }, X = (we) => {
      if (we.button !== 0 && we.pointerType === "mouse") return;
      const Se = z.current, [Te, Ae] = D(we);
      Me(ov(W(Se), Te - Se.thickness / 2, Ae - Se.thickness / 2));
    }, Z = (we) => {
      we.detail === 0 && Me($.phase);
    }, ue = () => {
      $.focused = U.matches(":focus-visible"), $.focused && z.current.hover === "lap" && $.lap < 0 && !S && ($.lap = 0), de();
    }, ae = () => {
      $.focused = !1, de();
    }, le = new ResizeObserver(Q);
    le.observe(U);
    const _e = new IntersectionObserver((we) => {
      $.visible = we.some((Se) => Se.isIntersecting), $.visible && de();
    });
    return _e.observe(U), U.addEventListener("pointerenter", pe), U.addEventListener("pointerleave", G), U.addEventListener("pointerdown", X), U.addEventListener("click", Z), U.addEventListener("focus", ue), U.addEventListener("blur", ae), Q(), () => {
      ge = !1, M.current = null, cancelAnimationFrame(A), le.disconnect(), _e.disconnect(), U.removeEventListener("pointerenter", pe), U.removeEventListener("pointerleave", G), U.removeEventListener("pointerdown", X), U.removeEventListener("click", Z), U.removeEventListener("focus", ue), U.removeEventListener("blur", ae);
    };
  }, []), ee.useEffect(() => {
    var U;
    (U = M.current) == null || U.call(M);
  }), /* @__PURE__ */ T.jsxs(
    r,
    {
      ref: R,
      className: `star-border${n ? ` ${n}` : ""}`,
      style: {
        "--star-border-radius": `${O.radius}px`,
        "--star-border-thickness": `${O.thickness}px`,
        "--star-border-surface": L ?? F.surface,
        "--star-border-text": j ?? F.text,
        "--star-border-track": H ?? F.track,
        ...s
      },
      ...r === "button" && P.type === void 0 ? { type: "button" } : null,
      ...P,
      children: [
        /* @__PURE__ */ T.jsx("canvas", { ref: C, className: "star-border__light", "aria-hidden": "true" }),
        e
      ]
    }
  );
}, av = {
  linear: (r) => r,
  smooth: (r) => 0.5 - Math.cos(Math.PI * r) / 2,
  snappy: (r) => r < 0.5 ? 16 * Math.pow(r, 5) : 1 - Math.pow(-2 * r + 2, 5) / 2
}, oE = ["loop", "hover", "view"], aE = [0, 0.2, 0.4, 0.6, 0.8, 1], Za = (r, e, n) => Math.min(n, Math.max(e, r));
let bo = null;
const lv = (r) => {
  if (typeof document > "u" || (bo || (bo = document.createElement("canvas").getContext("2d")), !bo)) return null;
  bo.fillStyle = "#000000", bo.fillStyle = r;
  const e = String(bo.fillStyle);
  if (e.startsWith("#"))
    return [1, 3, 5].map((s) => parseInt(e.slice(s, s + 2), 16)).concat(1);
  const n = e.match(/[\d.]+/g);
  return !n || n.length < 3 ? null : [Number(n[0]), Number(n[1]), Number(n[2]), n.length > 3 ? Number(n[3]) : 1];
}, Th = (r, e, n) => {
  const s = (p, g) => Math.round(Math.pow(Math.pow(p / 255, 2.2) * (1 - n) + Math.pow(g / 255, 2.2) * n, 0.45454545454545453) * 255), o = r[3] * (1 - n) + e[3] * n;
  if (o <= 0) return "rgba(0, 0, 0, 0)";
  const l = (p, g) => (p * r[3] * (1 - n) + g * e[3] * n) / o, u = r[3] === e[3] ? s(r[0], e[0]) : Math.round(l(r[0], e[0])), f = r[3] === e[3] ? s(r[1], e[1]) : Math.round(l(r[1], e[1])), h = r[3] === e[3] ? s(r[2], e[2]) : Math.round(l(r[2], e[2]));
  return `rgba(${u}, ${f}, ${h}, ${Math.round(o * 1e3) / 1e3})`;
}, lE = ({
  text: r,
  children: e,
  color: n = "#b5b5b5",
  shineColor: s = "#ffffff",
  speed: o = 2,
  delay: l = 0,
  angle: u = 120,
  shineWidth: f = 40,
  softness: h = 0.8,
  bands: p = 1,
  glow: g = 0,
  direction: v = "left",
  easing: _ = "smooth",
  trigger: y = "loop",
  yoyo: E = !1,
  followPointer: w = !1,
  pauseOnHover: b = !1,
  disabled: L = !1,
  className: j = "",
  style: H
}) => {
  const P = ee.useRef(null), R = ee.useRef(null), C = ee.useRef(null), M = ee.useRef(null), F = e ?? r;
  return C.current = {
    color: n,
    shineColor: s,
    speed: Math.max(0.1, o),
    delay: Math.max(0, l),
    angle: u,
    shineWidth: Za(f, 2, 200),
    softness: Za(h, 0, 1),
    bands: Za(Math.round(p), 1, 3),
    glow: Za(g, 0, 1),
    sign: v === "right" ? 1 : -1,
    ease: av[_] ?? av.smooth,
    trigger: oE.includes(y) ? y : "loop",
    yoyo: E,
    followPointer: w,
    pauseOnHover: b,
    disabled: L
  }, ee.useEffect(() => {
    var B;
    (B = M.current) == null || B.call(M);
  }), ee.useEffect(() => {
    var ve;
    const B = P.current;
    if (!B) return;
    const O = ((ve = window.matchMedia) == null ? void 0 : ve.call(window, "(prefers-reduced-motion: reduce)").matches) ?? !1, z = {
      pos: null,
      vel: 0,
      phase: "idle",
      from: 0,
      to: 0,
      start: 0,
      duration: 1,
      resume: 0,
      flip: !1,
      inside: !1,
      target: 0,
      visible: !0,
      seen: !1,
      colors: ""
    };
    let U = null, N = null, I = null, S = 0, oe = 0, $ = 0, te = !0;
    const ie = () => {
      const fe = C.current;
      return fe.shineWidth / 2 + (fe.bands - 1) * fe.shineWidth * 1.3 + 2;
    }, k = () => C.current.sign > 0 ? -ie() : 100 + ie(), A = () => C.current.sign > 0 ? 100 + ie() : -ie(), K = () => z.target < 50 ? -ie() : 100 + ie(), ge = (fe, de) => {
      const pe = C.current, G = pe.shineWidth / 2, Me = G * (1 - pe.softness), X = G - Me, Z = [];
      for (let ae = 0; ae < pe.bands; ae++) {
        const le = fe - pe.sign * ae * pe.shineWidth * 1.3, _e = 1 - ae * 0.28;
        for (const be of [-1, 1])
          for (const we of aE) {
            const Se = le + be * (Me + X * (1 - we)), Te = we * we * (3 - 2 * we) * _e;
            Z.push([Se, Te]);
          }
      }
      Z.sort((ae, le) => ae[0] - le[0]);
      const ue = Z.map(([ae, le]) => `${Th(de, N, le)} ${ae.toFixed(2)}%`);
      return `linear-gradient(${pe.angle}deg, ${Th(de, N, 0)} 0%, ${ue.join(", ")}, ${Th(de, N, 0)} 100%)`;
    }, ce = () => {
      const fe = C.current, de = `${fe.color}|${fe.shineColor}`;
      if (de !== z.colors && (z.colors = de, U = lv(fe.color), N = lv(fe.shineColor), I = N ? [N[0], N[1], N[2], 0] : null), !U || !N) {
        B.style.backgroundImage = `linear-gradient(${fe.color}, ${fe.color})`;
        return;
      }
      if (z.pos === null || fe.disabled) {
        B.style.backgroundImage = `linear-gradient(${fe.color}, ${fe.color})`, R.current && (R.current.style.backgroundImage = "none");
        return;
      }
      B.style.backgroundImage = ge(z.pos, U), R.current && (R.current.style.backgroundImage = ge(z.pos, I), R.current.style.opacity = String(fe.glow));
    }, ne = (fe, de, pe) => {
      const G = C.current, Me = Math.abs(A() - k()) || 1;
      z.phase = "sweep", z.from = fe, z.to = de, z.start = pe, z.duration = G.speed * 1e3 * Math.max(0.15, Math.abs(de - fe) / Me);
    }, Q = () => {
      S || !te || (window.clearTimeout(oe), oe = 0, $ = performance.now(), S = requestAnimationFrame(D));
    }, D = (fe) => {
      if (S = 0, !te) return;
      const de = C.current, pe = Math.min(0.05, Math.max(0, (fe - $) / 1e3));
      if ($ = fe, de.disabled) {
        z.pos = null, z.phase = "idle", ce();
        return;
      }
      if (de.followPointer && z.inside) {
        z.pos === null && (z.pos = K());
        const Me = 220;
        z.vel += ((z.target - z.pos) * Me - z.vel * 2 * Math.sqrt(Me)) * pe, z.pos += z.vel * pe, z.phase = "follow", ce(), S = requestAnimationFrame(D);
        return;
      }
      if (z.phase === "follow" && (z.vel = 0, ne(z.pos ?? K(), K(), fe)), z.phase === "sweep") {
        if (de.pauseOnHover && z.inside) {
          z.start += pe * 1e3, S = requestAnimationFrame(D);
          return;
        }
        const Me = Za((fe - z.start) / z.duration, 0, 1);
        if (z.pos = z.from + (z.to - z.from) * de.ease(Me), ce(), Me < 1) {
          S = requestAnimationFrame(D);
          return;
        }
        if (de.trigger !== "loop" || O) {
          z.phase = "idle", z.pos = null, ce();
          return;
        }
        z.phase = "wait", z.resume = fe + de.delay * 1e3;
      }
      if (z.phase === "wait") {
        if (!z.visible) return;
        if (fe < z.resume) {
          window.clearTimeout(oe), oe = window.setTimeout(Q, z.resume - fe);
          return;
        }
        de.yoyo ? (z.flip = !z.flip, ne(z.flip ? A() : k(), z.flip ? k() : A(), fe)) : ne(k(), A(), fe), S = requestAnimationFrame(D);
        return;
      }
      z.phase === "idle" && de.trigger === "loop" && !O && z.visible && (z.flip = !1, ne(k(), A(), fe), S = requestAnimationFrame(D));
    }, W = (fe) => {
      const de = C.current, pe = B.getBoundingClientRect(), G = de.angle * Math.PI / 180, Me = Math.sin(G), X = -Math.cos(G), Z = Math.abs(pe.width * Me) + Math.abs(pe.height * X) || 1;
      return 50 + ((fe.clientX - pe.left - pe.width / 2) * Me + (fe.clientY - pe.top - pe.height / 2) * X) / Z * 100;
    }, Y = (fe) => {
      const de = C.current;
      z.inside = !0, z.target = W(fe), !de.disabled && (de.followPointer ? z.pos === null && (z.pos = K()) : de.trigger === "hover" && z.phase === "idle" && !O && ne(k(), A(), performance.now()), Q());
    }, q = (fe) => {
      z.target = W(fe), C.current.followPointer && Q();
    }, re = () => {
      z.inside = !1, Q();
    }, me = new IntersectionObserver((fe) => {
      const de = fe.some((G) => G.isIntersecting);
      z.visible = de;
      const pe = C.current;
      de && (pe.trigger === "view" && !z.seen && !O && !pe.disabled && (z.seen = !0, ne(k(), A(), performance.now())), Q());
    });
    return me.observe(B), B.addEventListener("pointerenter", Y), B.addEventListener("pointermove", q), B.addEventListener("pointerleave", re), M.current = () => {
      const fe = C.current;
      fe.disabled ? (z.pos = null, z.phase = "idle") : fe.trigger !== "loop" && z.phase === "wait" && (z.phase = "idle", z.pos = null), ce(), Q();
    }, ce(), Q(), () => {
      te = !1, cancelAnimationFrame(S), window.clearTimeout(oe), me.disconnect(), B.removeEventListener("pointerenter", Y), B.removeEventListener("pointermove", q), B.removeEventListener("pointerleave", re), M.current = null;
    };
  }, []), /* @__PURE__ */ T.jsxs(
    "span",
    {
      ref: P,
      className: `shiny-text${j ? ` ${j}` : ""}`,
      style: { backgroundImage: `linear-gradient(${n}, ${n})`, ...H },
      children: [
        F,
        g > 0 ? /* @__PURE__ */ T.jsx("span", { ref: R, className: "shiny-text__glow", "aria-hidden": "true", children: F }) : null
      ]
    }
  );
};
function wi(r) {
  if (r === void 0)
    throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
  return r;
}
function l_(r, e) {
  r.prototype = Object.create(e.prototype), r.prototype.constructor = r, r.__proto__ = e;
}
/*!
 * GSAP 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/
var _r = {
  autoSleep: 120,
  force3D: "auto",
  nullTargetWarn: 1,
  units: {
    lineHeight: ""
  }
}, Fl = {
  duration: 0.5,
  overwrite: !1,
  delay: 0
}, a0, Tn, Yt, Lr = 1e8, zt = 1 / Lr, op = Math.PI * 2, uE = op / 4, cE = 0, u_ = Math.sqrt, fE = Math.cos, dE = Math.sin, wn = function(e) {
  return typeof e == "string";
}, Jt = function(e) {
  return typeof e == "function";
}, Ai = function(e) {
  return typeof e == "number";
}, l0 = function(e) {
  return typeof e > "u";
}, li = function(e) {
  return typeof e == "object";
}, nr = function(e) {
  return e !== !1;
}, u0 = function() {
  return typeof window < "u";
}, ac = function(e) {
  return Jt(e) || wn(e);
}, c_ = typeof ArrayBuffer == "function" && ArrayBuffer.isView || function() {
}, On = Array.isArray, hE = /random\([^)]+\)/g, pE = /,\s*/g, uv = /(?:-?\.?\d|\.)+/gi, f_ = /[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g, $o = /[-+=.]*\d+[.e-]*\d*[a-z%]*/g, Mh = /[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi, d_ = /[+-]=-?[.\d]+/, mE = /[^,'"\[\]\s]+/gi, gE = /^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i, Kt, ni, ap, c0, xr = {}, qc = {}, h_, p_ = function(e) {
  return (qc = sa(e, xr)) && or;
}, f0 = function(e, n) {
  return console.warn("Invalid property", e, "set to", n, "Missing plugin? gsap.registerPlugin()");
}, Nl = function(e, n) {
  return !n && console.warn(e);
}, m_ = function(e, n) {
  return e && (xr[e] = n) && qc && (qc[e] = n) || xr;
}, Ol = function() {
  return 0;
}, vE = {
  suppressEvents: !0,
  isStart: !0,
  kill: !1
}, Lc = {
  suppressEvents: !0,
  kill: !1
}, yE = {
  suppressEvents: !0
}, d0 = {}, as = [], lp = {}, g_, pr = {}, bh = {}, cv = 30, Fc = [], h0 = "", p0 = function(e) {
  var n = e[0], s, o;
  if (li(n) || Jt(n) || (e = [e]), !(s = (n._gsap || {}).harness)) {
    for (o = Fc.length; o-- && !Fc[o].targetTest(n); )
      ;
    s = Fc[o];
  }
  for (o = e.length; o--; )
    e[o] && (e[o]._gsap || (e[o]._gsap = new j_(e[o], s))) || e.splice(o, 1);
  return e;
}, Ws = function(e) {
  return e._gsap || p0(Fr(e))[0]._gsap;
}, v_ = function(e, n, s) {
  return (s = e[n]) && Jt(s) ? e[n]() : l0(s) && e.getAttribute && e.getAttribute(n) || s;
}, rr = function(e, n) {
  return (e = e.split(",")).forEach(n) || e;
}, tn = function(e) {
  return Math.round(e * 1e5) / 1e5 || 0;
}, qt = function(e) {
  return Math.round(e * 1e7) / 1e7 || 0;
}, Xo = function(e, n) {
  var s = n.charAt(0), o = parseFloat(n.substr(2));
  return e = parseFloat(e), s === "+" ? e + o : s === "-" ? e - o : s === "*" ? e * o : e / o;
}, _E = function(e, n) {
  for (var s = n.length, o = 0; e.indexOf(n[o]) < 0 && ++o < s; )
    ;
  return o < s;
}, Kc = function() {
  var e = as.length, n = as.slice(0), s, o;
  for (lp = {}, as.length = 0, s = 0; s < e; s++)
    o = n[s], o && o._lazy && (o.render(o._lazy[0], o._lazy[1], !0)._lazy = 0);
}, m0 = function(e) {
  return !!(e._initted || e._startAt || e.add);
}, y_ = function(e, n, s, o) {
  as.length && !Tn && Kc(), e.render(n, s, !!(Tn && n < 0 && m0(e))), as.length && !Tn && Kc();
}, __ = function(e) {
  var n = parseFloat(e);
  return (n || n === 0) && (e + "").match(mE).length < 2 ? n : wn(e) ? e.trim() : e;
}, x_ = function(e) {
  return e;
}, wr = function(e, n) {
  for (var s in n)
    s in e || (e[s] = n[s]);
  return e;
}, xE = function(e) {
  return function(n, s) {
    for (var o in s)
      o in n || o === "duration" && e || o === "ease" || (n[o] = s[o]);
  };
}, sa = function(e, n) {
  for (var s in n)
    e[s] = n[s];
  return e;
}, fv = function r(e, n) {
  for (var s in n)
    s !== "__proto__" && s !== "constructor" && s !== "prototype" && (e[s] = li(n[s]) ? r(e[s] || (e[s] = {}), n[s]) : n[s]);
  return e;
}, Qc = function(e, n) {
  var s = {}, o;
  for (o in e)
    o in n || (s[o] = e[o]);
  return s;
}, gl = function(e) {
  var n = e.parent || Kt, s = e.keyframes ? xE(On(e.keyframes)) : wr;
  if (nr(e.inherit))
    for (; n; )
      s(e, n.vars.defaults), n = n.parent || n._dp;
  return e;
}, wE = function(e, n) {
  for (var s = e.length, o = s === n.length; o && s-- && e[s] === n[s]; )
    ;
  return s < 0;
}, w_ = function(e, n, s, o, l) {
  var u = e[o], f;
  if (l)
    for (f = n[l]; u && u[l] > f; )
      u = u._prev;
  return u ? (n._next = u._next, u._next = n) : (n._next = e[s], e[s] = n), n._next ? n._next._prev = n : e[o] = n, n._prev = u, n.parent = n._dp = e, n;
}, kf = function(e, n, s, o) {
  s === void 0 && (s = "_first"), o === void 0 && (o = "_last");
  var l = n._prev, u = n._next;
  l ? l._next = u : e[s] === n && (e[s] = u), u ? u._prev = l : e[o] === n && (e[o] = l), n._next = n._prev = n.parent = null;
}, ds = function(e, n) {
  e.parent && (!n || e.parent.autoRemoveChildren) && e.parent.remove && e.parent.remove(e), e._act = 0;
}, Hs = function(e, n) {
  if (e && (!n || n._end > e._dur || n._start < 0))
    for (var s = e; s; )
      s._dirty = 1, s = s.parent;
  return e;
}, SE = function(e) {
  for (var n = e.parent; n && n.parent; )
    n._dirty = 1, n.totalDuration(), n = n.parent;
  return e;
}, up = function(e, n, s, o) {
  return e._startAt && (Tn ? e._startAt.revert(Lc) : e.vars.immediateRender && !e.vars.autoRevert || e._startAt.render(n, !0, o));
}, kE = function r(e) {
  return !e || e._ts && r(e.parent);
}, dv = function(e) {
  return e._repeat ? oa(e._tTime, e = e.duration() + e._rDelay) * e : 0;
}, oa = function(e, n) {
  var s = Math.floor(e = qt(e / n));
  return e && s === e ? s - 1 : s;
}, Zc = function(e, n) {
  return (e - n._start) * n._ts + (n._ts >= 0 ? 0 : n._dirty ? n.totalDuration() : n._tDur);
}, Ef = function(e) {
  return e._end = qt(e._start + (e._tDur / Math.abs(e._ts || e._rts || zt) || 0));
}, Tf = function(e, n) {
  var s = e._dp;
  return s && s.smoothChildTiming && e._ts && (e._start = qt(s._time - (e._ts > 0 ? n / e._ts : ((e._dirty ? e.totalDuration() : e._tDur) - n) / -e._ts)), Ef(e), s._dirty || Hs(s, e)), e;
}, S_ = function(e, n) {
  var s;
  if ((n._time || !n._dur && n._initted || n._start < e._time && (n._dur || !n.add)) && (s = Zc(e.rawTime(), n), (!n._dur || Zl(0, n.totalDuration(), s) - n._tTime > zt) && n.render(s, !0)), Hs(e, n)._dp && e._initted && e._time >= e._dur && e._ts) {
    if (e._dur < e.duration())
      for (s = e; s._dp; )
        s.rawTime() >= 0 && s.totalTime(s._tTime), s = s._dp;
    e._zTime = -zt;
  }
}, ii = function(e, n, s, o) {
  return n.parent && ds(n), n._start = qt((Ai(s) ? s : !s && Jc(n) && (!e._last || e._last._start >= e._time) ? e._last ? e._last._start : e._time : s || e !== Kt ? Ar(e, s, n) : e._time) + n._delay), n._end = qt(n._start + (n.totalDuration() / Math.abs(n.timeScale()) || 0)), w_(e, n, "_first", "_last", e._sort ? "_start" : 0), Jc(n) || (e._recent = n), o || S_(e, n), e._ts < 0 && Tf(e, e._tTime), e;
}, k_ = function(e, n) {
  return (xr.ScrollTrigger || f0("scrollTrigger", n)) && xr.ScrollTrigger.create(n, e);
}, E_ = function(e, n, s, o, l) {
  if (v0(e, n, l), !e._initted)
    return 1;
  if (!s && e._pt && !Tn && (e._dur && e.vars.lazy !== !1 || !e._dur && e.vars.lazy) && g_ !== gr.frame)
    return as.push(e), e._lazy = [l, o], 1;
}, EE = function r(e) {
  var n = e.parent;
  return n && n._ts && n._initted && !n._lock && (n.rawTime() < 0 || r(n));
}, Jc = function(e) {
  var n = e.data;
  return n === "isFromStart" || n === "isStart";
}, TE = function(e, n, s, o) {
  var l = e.ratio, u = n < 0 || !n && (!e._start && EE(e) && !(!e._initted && Jc(e)) || (e._ts < 0 || e._dp._ts < 0) && !Jc(e)) ? 0 : 1, f = e._rDelay, h = 0, p, g, v;
  if (f && e._repeat && (h = Zl(0, e._tDur, n), g = oa(h, f), e._yoyo && g & 1 && (u = 1 - u), g !== oa(e._tTime, f) && (l = 1 - u, e.vars.repeatRefresh && e._initted && e.invalidate())), u !== l || Tn || o || e._zTime === zt || !n && e._zTime) {
    if (!e._initted && E_(e, n, o, s, h))
      return;
    for (v = e._zTime, e._zTime = n || (s ? zt : 0), s || (s = n && !v), e.ratio = u, e._from && (u = 1 - u), e._time = 0, e._tTime = h, p = e._pt; p; )
      p.r(u, p.d), p = p._next;
    n < 0 && up(e, n, s, !0), e._onUpdate && !s && vr(e, "onUpdate"), h && e._repeat && !s && e.parent && vr(e, "onRepeat"), (n >= e._tDur || n < 0) && e.ratio === u && (u && ds(e, 1), !s && !Tn && (vr(e, u ? "onComplete" : "onReverseComplete", !0), e._prom && e._prom()));
  } else e._zTime || (e._zTime = n);
}, ME = function(e, n, s) {
  var o;
  if (s > n)
    for (o = e._first; o && o._start <= s; ) {
      if (o.data === "isPause" && o._start > n)
        return o;
      o = o._next;
    }
  else
    for (o = e._last; o && o._start >= s; ) {
      if (o.data === "isPause" && o._start < n)
        return o;
      o = o._prev;
    }
}, aa = function(e, n, s, o) {
  var l = e._repeat, u = qt(n) || 0, f = e._tTime / e._tDur;
  return f && !o && (e._time *= u / e._dur), e._dur = u, e._tDur = l ? l < 0 ? 1e10 : qt(u * (l + 1) + e._rDelay * l) : u, f > 0 && !o && Tf(e, e._tTime = e._tDur * f), e.parent && Ef(e), s || Hs(e.parent, e), e;
}, hv = function(e) {
  return e instanceof er ? Hs(e) : aa(e, e._dur);
}, bE = {
  _start: 0,
  endTime: Ol,
  totalDuration: Ol
}, Ar = function r(e, n, s) {
  var o = e.labels, l = e._recent || bE, u = e.duration() >= Lr ? l.endTime(!1) : e._dur, f, h, p;
  return wn(n) && (isNaN(n) || n in o) ? (h = n.charAt(0), p = n.substr(-1) === "%", f = n.indexOf("="), h === "<" || h === ">" ? (f >= 0 && (n = n.replace(/=/, "")), (h === "<" ? l._start : l.endTime(l._repeat >= 0)) + (parseFloat(n.substr(1)) || 0) * (p ? (f < 0 ? l : s).totalDuration() / 100 : 1)) : f < 0 ? (n in o || (o[n] = u), o[n]) : (h = parseFloat(n.charAt(f - 1) + n.substr(f + 1)), p && s && (h = h / 100 * (On(s) ? s[0] : s).totalDuration()), f > 1 ? r(e, n.substr(0, f - 1), s) + h : u + h)) : n == null ? u : +n;
}, vl = function(e, n, s) {
  var o = Ai(n[1]), l = (o ? 2 : 1) + (e < 2 ? 0 : 1), u = n[l], f, h;
  if (o && (u.duration = n[1]), u.parent = s, e) {
    for (f = u, h = s; h && !("immediateRender" in f); )
      f = h.vars.defaults || {}, h = nr(h.vars.inherit) && h.parent;
    u.immediateRender = nr(f.immediateRender), e < 2 ? u.runBackwards = 1 : u.startAt = n[l - 1];
  }
  return new an(n[0], u, n[l + 1]);
}, ys = function(e, n) {
  return e || e === 0 ? n(e) : n;
}, Zl = function(e, n, s) {
  return s < e ? e : s > n ? n : s;
}, Fn = function(e, n) {
  return !wn(e) || !(n = gE.exec(e)) ? "" : n[1];
}, CE = function(e, n, s) {
  return ys(s, function(o) {
    return Zl(e, n, o);
  });
}, cp = [].slice, T_ = function(e, n) {
  return e && li(e) && "length" in e && (!n && !e.length || e.length - 1 in e && li(e[0])) && !e.nodeType && e !== ni;
}, RE = function(e, n, s) {
  return s === void 0 && (s = []), e.forEach(function(o) {
    var l;
    return wn(o) && !n || T_(o, 1) ? (l = s).push.apply(l, Fr(o)) : s.push(o);
  }) || s;
}, Fr = function(e, n, s) {
  return Yt && !n && Yt.selector ? Yt.selector(e) : wn(e) && !s && (ap || !la()) ? cp.call((n || c0).querySelectorAll(e), 0) : On(e) ? RE(e, s) : T_(e) ? cp.call(e, 0) : e ? [e] : [];
}, fp = function(e) {
  return e = Fr(e)[0] || Nl("Invalid scope") || {}, function(n) {
    var s = e.current || e.nativeElement || e;
    return Fr(n, s.querySelectorAll ? s : s === e ? Nl("Invalid scope") || c0.createElement("div") : e);
  };
}, M_ = function(e) {
  return e.sort(function() {
    return 0.5 - Math.random();
  });
}, b_ = function(e) {
  if (Jt(e))
    return e;
  var n = li(e) ? e : {
    each: e
  }, s = Ys(n.ease), o = n.from || 0, l = parseFloat(n.base) || 0, u = {}, f = o > 0 && o < 1, h = isNaN(o) || f, p = n.axis, g = o, v = o;
  return wn(o) ? g = v = {
    center: 0.5,
    edges: 0.5,
    end: 1
  }[o] || 0 : !f && h && (g = o[0], v = o[1]), function(_, y, E) {
    var w = (E || n).length, b = u[w], L, j, H, P, R, C, M, F, B;
    if (!b) {
      if (B = n.grid === "auto" ? 0 : (n.grid || [1, Lr])[1], !B) {
        for (M = -Lr; M < (M = E[B++].getBoundingClientRect().left) && B < w; )
          ;
        B < w && B--;
      }
      for (b = u[w] = [], L = h ? Math.min(B, w) * g - 0.5 : o % B, j = B === Lr ? 0 : h ? w * v / B - 0.5 : o / B | 0, M = 0, F = Lr, C = 0; C < w; C++)
        H = C % B - L, P = j - (C / B | 0), b[C] = R = p ? Math.abs(p === "y" ? P : H) : u_(H * H + P * P), R > M && (M = R), R < F && (F = R);
      o === "random" && M_(b), b.max = M - F, b.min = F, b.v = w = (parseFloat(n.amount) || parseFloat(n.each) * (B > w ? w - 1 : p ? p === "y" ? w / B : B : Math.max(B, w / B)) || 0) * (o === "edges" ? -1 : 1), b.b = w < 0 ? l - w : l, b.u = Fn(n.amount || n.each) || 0, s = s && w < 0 ? VE(s) : s;
    }
    return w = (b[_] - b.min) / b.max || 0, qt(b.b + (s ? s(w) : w) * b.v) + b.u;
  };
}, dp = function(e) {
  var n = Math.pow(10, ((e + "").split(".")[1] || "").length);
  return function(s) {
    var o = qt(Math.round(parseFloat(s) / e) * e * n);
    return (o - o % 1) / n + (Ai(s) ? 0 : Fn(s));
  };
}, C_ = function(e, n) {
  var s = On(e), o, l;
  return !s && li(e) && (o = s = e.radius || Lr, e.values ? (e = Fr(e.values), (l = !Ai(e[0])) && (o *= o)) : e = dp(e.increment)), ys(n, s ? Jt(e) ? function(u) {
    return l = e(u), Math.abs(l - u) <= o ? l : u;
  } : function(u) {
    for (var f = parseFloat(l ? u.x : u), h = parseFloat(l ? u.y : 0), p = Lr, g = 0, v = e.length, _, y; v--; )
      l ? (_ = e[v].x - f, y = e[v].y - h, _ = _ * _ + y * y) : _ = Math.abs(e[v] - f), _ < p && (p = _, g = v);
    return g = !o || p <= o ? e[g] : u, l || g === u || Ai(u) ? g : g + Fn(u);
  } : dp(e));
}, R_ = function(e, n, s, o) {
  return ys(On(e) ? !n : s === !0 ? !!(s = 0) : !o, function() {
    return On(e) ? e[~~(Math.random() * e.length)] : (s = s || 1e-5) && (o = s < 1 ? Math.pow(10, (s + "").length - 2) : 1) && Math.floor(Math.round((e - s / 2 + Math.random() * (n - e + s * 0.99)) / s) * s * o) / o;
  });
}, AE = function() {
  for (var e = arguments.length, n = new Array(e), s = 0; s < e; s++)
    n[s] = arguments[s];
  return function(o) {
    return n.reduce(function(l, u) {
      return u(l);
    }, o);
  };
}, PE = function(e, n) {
  return function(s) {
    return e(parseFloat(s)) + (n || Fn(s));
  };
}, DE = function(e, n, s) {
  return P_(e, n, 0, 1, s);
}, A_ = function(e, n, s) {
  return ys(s, function(o) {
    return e[~~n(o)];
  });
}, LE = function r(e, n, s) {
  var o = n - e;
  return On(e) ? A_(e, r(0, e.length), n) : ys(s, function(l) {
    return (o + (l - e) % o) % o + e;
  });
}, FE = function r(e, n, s) {
  var o = n - e, l = o * 2;
  return On(e) ? A_(e, r(0, e.length - 1), n) : ys(s, function(u) {
    return u = (l + (u - e) % l) % l || 0, e + (u > o ? l - u : u);
  });
}, Il = function(e) {
  return e.replace(hE, function(n) {
    var s = n.indexOf("[") + 1, o = n.substring(s || 7, s ? n.indexOf("]") : n.length - 1).split(pE);
    return R_(s ? o : +o[0], s ? 0 : +o[1], +o[2] || 1e-5);
  });
}, P_ = function(e, n, s, o, l) {
  var u = n - e, f = o - s;
  return ys(l, function(h) {
    return s + ((h - e) / u * f || 0);
  });
}, NE = function r(e, n, s, o) {
  var l = isNaN(e + n) ? 0 : function(y) {
    return (1 - y) * e + y * n;
  };
  if (!l) {
    var u = wn(e), f = {}, h, p, g, v, _;
    if (s === !0 && (o = 1) && (s = null), u)
      e = {
        p: e
      }, n = {
        p: n
      };
    else if (On(e) && !On(n)) {
      for (g = [], v = e.length, _ = v - 2, p = 1; p < v; p++)
        g.push(r(e[p - 1], e[p]));
      v--, l = function(E) {
        E *= v;
        var w = Math.min(_, ~~E);
        return g[w](E - w);
      }, s = n;
    } else o || (e = sa(On(e) ? [] : {}, e));
    if (!g) {
      for (h in n)
        g0.call(f, e, h, "get", n[h]);
      l = function(E) {
        return x0(E, f) || (u ? e.p : e);
      };
    }
  }
  return ys(s, l);
}, pv = function(e, n, s) {
  var o = e.labels, l = Lr, u, f, h;
  for (u in o)
    f = o[u] - n, f < 0 == !!s && f && l > (f = Math.abs(f)) && (h = u, l = f);
  return h;
}, vr = function(e, n, s) {
  var o = e.vars, l = o[n], u = Yt, f = e._ctx, h, p, g;
  if (l)
    return h = o[n + "Params"], p = o.callbackScope || e, s && as.length && Kc(), f && (Yt = f), g = h ? l.apply(p, h) : l.call(p), Yt = u, g;
}, ll = function(e) {
  return ds(e), e.scrollTrigger && e.scrollTrigger.kill(!!Tn), e.progress() < 1 && vr(e, "onInterrupt"), e;
}, Bo, D_ = [], L_ = function(e) {
  if (e)
    if (e = !e.name && e.default || e, u0() || e.headless) {
      var n = e.name, s = Jt(e), o = n && !s && e.init ? function() {
        this._props = [];
      } : e, l = {
        init: Ol,
        render: x0,
        add: g0,
        kill: ZE,
        modifier: QE,
        rawVars: 0
      }, u = {
        targetTest: 0,
        get: 0,
        getSetter: _0,
        aliases: {},
        register: 0
      };
      if (la(), e !== o) {
        if (pr[n])
          return;
        wr(o, wr(Qc(e, l), u)), sa(o.prototype, sa(l, Qc(e, u))), pr[o.prop = n] = o, e.targetTest && (Fc.push(o), d0[n] = 1), n = (n === "css" ? "CSS" : n.charAt(0).toUpperCase() + n.substr(1)) + "Plugin";
      }
      m_(n, o), e.register && e.register(or, o, ir);
    } else
      D_.push(e);
}, Bt = 255, ul = {
  aqua: [0, Bt, Bt],
  lime: [0, Bt, 0],
  silver: [192, 192, 192],
  black: [0, 0, 0],
  maroon: [128, 0, 0],
  teal: [0, 128, 128],
  blue: [0, 0, Bt],
  navy: [0, 0, 128],
  white: [Bt, Bt, Bt],
  olive: [128, 128, 0],
  yellow: [Bt, Bt, 0],
  orange: [Bt, 165, 0],
  gray: [128, 128, 128],
  purple: [128, 0, 128],
  green: [0, 128, 0],
  red: [Bt, 0, 0],
  pink: [Bt, 192, 203],
  cyan: [0, Bt, Bt],
  transparent: [Bt, Bt, Bt, 0]
}, Ch = function(e, n, s) {
  return e += e < 0 ? 1 : e > 1 ? -1 : 0, (e * 6 < 1 ? n + (s - n) * e * 6 : e < 0.5 ? s : e * 3 < 2 ? n + (s - n) * (2 / 3 - e) * 6 : n) * Bt + 0.5 | 0;
}, F_ = function(e, n, s) {
  var o = e ? Ai(e) ? [e >> 16, e >> 8 & Bt, e & Bt] : 0 : ul.black, l, u, f, h, p, g, v, _, y, E;
  if (!o) {
    if (e.substr(-1) === "," && (e = e.substr(0, e.length - 1)), ul[e])
      o = ul[e];
    else if (e.charAt(0) === "#") {
      if (e.length < 6 && (l = e.charAt(1), u = e.charAt(2), f = e.charAt(3), e = "#" + l + l + u + u + f + f + (e.length === 5 ? e.charAt(4) + e.charAt(4) : "")), e.length === 9)
        return o = parseInt(e.substr(1, 6), 16), [o >> 16, o >> 8 & Bt, o & Bt, parseInt(e.substr(7), 16) / 255];
      e = parseInt(e.substr(1), 16), o = [e >> 16, e >> 8 & Bt, e & Bt];
    } else if (e.substr(0, 3) === "hsl") {
      if (o = E = e.match(uv), !n)
        h = +o[0] % 360 / 360, p = +o[1] / 100, g = +o[2] / 100, u = g <= 0.5 ? g * (p + 1) : g + p - g * p, l = g * 2 - u, o.length > 3 && (o[3] *= 1), o[0] = Ch(h + 1 / 3, l, u), o[1] = Ch(h, l, u), o[2] = Ch(h - 1 / 3, l, u);
      else if (~e.indexOf("="))
        return o = e.match(f_), s && o.length < 4 && (o[3] = 1), o;
    } else
      o = e.match(uv) || ul.transparent;
    o = o.map(Number);
  }
  return n && !E && (l = o[0] / Bt, u = o[1] / Bt, f = o[2] / Bt, v = Math.max(l, u, f), _ = Math.min(l, u, f), g = (v + _) / 2, v === _ ? h = p = 0 : (y = v - _, p = g > 0.5 ? y / (2 - v - _) : y / (v + _), h = v === l ? (u - f) / y + (u < f ? 6 : 0) : v === u ? (f - l) / y + 2 : (l - u) / y + 4, h *= 60), o[0] = ~~(h + 0.5), o[1] = ~~(p * 100 + 0.5), o[2] = ~~(g * 100 + 0.5)), s && o.length < 4 && (o[3] = 1), o;
}, N_ = function(e) {
  var n = [], s = [], o = -1;
  return e.split(ls).forEach(function(l) {
    var u = l.match($o) || [];
    n.push.apply(n, u), s.push(o += u.length + 1);
  }), n.c = s, n;
}, mv = function(e, n, s) {
  var o = "", l = (e + o).match(ls), u = n ? "hsla(" : "rgba(", f = 0, h, p, g, v;
  if (!l)
    return e;
  if (l = l.map(function(_) {
    return (_ = F_(_, n, 1)) && u + (n ? _[0] + "," + _[1] + "%," + _[2] + "%," + _[3] : _.join(",")) + ")";
  }), s && (g = N_(e), h = s.c, h.join(o) !== g.c.join(o)))
    for (p = e.replace(ls, "1").split($o), v = p.length - 1; f < v; f++)
      o += p[f] + (~h.indexOf(f) ? l.shift() || u + "0,0,0,0)" : (g.length ? g : l.length ? l : s).shift());
  if (!p)
    for (p = e.split(ls), v = p.length - 1; f < v; f++)
      o += p[f] + l[f];
  return o + p[v];
}, ls = (function() {
  var r = "(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b", e;
  for (e in ul)
    r += "|" + e + "\\b";
  return new RegExp(r + ")", "gi");
})(), OE = /hsl[a]?\(/, O_ = function(e) {
  var n = e.join(" "), s;
  if (ls.lastIndex = 0, ls.test(n))
    return s = OE.test(n), e[1] = mv(e[1], s), e[0] = mv(e[0], s, N_(e[1])), !0;
}, jl, gr = (function() {
  var r = Date.now, e = 500, n = 33, s = r(), o = s, l = 1e3 / 240, u = l, f = [], h, p, g, v, _, y, E = function w(b) {
    var L = r() - o, j = b === !0, H, P, R, C;
    if ((L > e || L < 0) && (s += L - n), o += L, R = o - s, H = R - u, (H > 0 || j) && (C = ++v.frame, _ = R - v.time * 1e3, v.time = R = R / 1e3, u += H + (H >= l ? 0 : l - H), P = 1), j || (h = p(w)), P)
      for (y = 0; y < f.length; y++)
        f[y](R, _, C, b);
  };
  return v = {
    time: 0,
    frame: 0,
    tick: function() {
      E(!0);
    },
    deltaRatio: function(b) {
      return _ / (1e3 / (b || 60));
    },
    wake: function() {
      h_ && (!ap && u0() && (ni = ap = window, c0 = ni.document || {}, xr.gsap = or, (ni.gsapVersions || (ni.gsapVersions = [])).push(or.version), p_(qc || ni.GreenSockGlobals || !ni.gsap && ni || {}), D_.forEach(L_)), g = typeof requestAnimationFrame < "u" && requestAnimationFrame, h && v.sleep(), p = g || function(b) {
        return setTimeout(b, u - v.time * 1e3 + 1 | 0);
      }, jl = 1, E(2));
    },
    sleep: function() {
      (g ? cancelAnimationFrame : clearTimeout)(h), jl = 0, p = Ol;
    },
    lagSmoothing: function(b, L) {
      e = b || 1 / 0, n = Math.min(L || 33, e);
    },
    fps: function(b) {
      l = 1e3 / (b || 240), u = v.time * 1e3 + l;
    },
    add: function(b, L, j) {
      var H = L ? function(P, R, C, M) {
        b(P, R, C, M), v.remove(H);
      } : b;
      return v.remove(b), f[j ? "unshift" : "push"](H), la(), H;
    },
    remove: function(b, L) {
      ~(L = f.indexOf(b)) && f.splice(L, 1) && y >= L && y--;
    },
    _listeners: f
  }, v;
})(), la = function() {
  return !jl && gr.wake();
}, bt = {}, IE = /^[\d.\-M][\d.\-,\s]/, jE = /["']/g, zE = function(e) {
  for (var n = {}, s = e.substr(1, e.length - 3).split(":"), o = s[0], l = 1, u = s.length, f, h, p; l < u; l++)
    h = s[l], f = l !== u - 1 ? h.lastIndexOf(",") : h.length, p = h.substr(0, f), n[o] = isNaN(p) ? p.replace(jE, "").trim() : +p, o = h.substr(f + 1).trim();
  return n;
}, $E = function(e) {
  var n = e.indexOf("(") + 1, s = e.indexOf(")"), o = e.indexOf("(", n);
  return e.substring(n, ~o && o < s ? e.indexOf(")", s + 1) : s);
}, BE = function(e) {
  var n = (e + "").split("("), s = bt[n[0]];
  return s && n.length > 1 && s.config ? s.config.apply(null, ~e.indexOf("{") ? [zE(n[1])] : $E(e).split(",").map(__)) : bt._CE && IE.test(e) ? bt._CE("", e) : s;
}, VE = function(e) {
  return function(n) {
    return 1 - e(1 - n);
  };
}, Ys = function(e, n) {
  return e && (Jt(e) ? e : bt[e] || BE(e)) || n;
}, no = function(e, n, s, o) {
  s === void 0 && (s = function(h) {
    return 1 - n(1 - h);
  }), o === void 0 && (o = function(h) {
    return h < 0.5 ? n(h * 2) / 2 : 1 - n((1 - h) * 2) / 2;
  });
  var l = {
    easeIn: n,
    easeOut: s,
    easeInOut: o
  }, u;
  return rr(e, function(f) {
    bt[f] = xr[f] = l, bt[u = f.toLowerCase()] = s;
    for (var h in l)
      bt[u + (h === "easeIn" ? ".in" : h === "easeOut" ? ".out" : ".inOut")] = bt[f + "." + h] = l[h];
  }), l;
}, I_ = function(e) {
  return function(n) {
    return n < 0.5 ? (1 - e(1 - n * 2)) / 2 : 0.5 + e((n - 0.5) * 2) / 2;
  };
}, Rh = function r(e, n, s) {
  var o = n >= 1 ? n : 1, l = (s || (e ? 0.3 : 0.45)) / (n < 1 ? n : 1), u = l / op * (Math.asin(1 / o) || 0), f = function(g) {
    return g === 1 ? 1 : o * Math.pow(2, -10 * g) * dE((g - u) * l) + 1;
  }, h = e === "out" ? f : e === "in" ? function(p) {
    return 1 - f(1 - p);
  } : I_(f);
  return l = op / l, h.config = function(p, g) {
    return r(e, p, g);
  }, h;
}, Ah = function r(e, n) {
  n === void 0 && (n = 1.70158);
  var s = function(u) {
    return u ? --u * u * ((n + 1) * u + n) + 1 : 0;
  }, o = e === "out" ? s : e === "in" ? function(l) {
    return 1 - s(1 - l);
  } : I_(s);
  return o.config = function(l) {
    return r(e, l);
  }, o;
};
rr("Linear,Quad,Cubic,Quart,Quint,Strong", function(r, e) {
  var n = e < 5 ? e + 1 : e;
  no(r + ",Power" + (n - 1), e ? function(s) {
    return Math.pow(s, n);
  } : function(s) {
    return s;
  }, function(s) {
    return 1 - Math.pow(1 - s, n);
  }, function(s) {
    return s < 0.5 ? Math.pow(s * 2, n) / 2 : 1 - Math.pow((1 - s) * 2, n) / 2;
  });
});
bt.Linear.easeNone = bt.none = bt.Linear.easeIn;
no("Elastic", Rh("in"), Rh("out"), Rh());
(function(r, e) {
  var n = 1 / e, s = 2 * n, o = 2.5 * n, l = function(f) {
    return f < n ? r * f * f : f < s ? r * Math.pow(f - 1.5 / e, 2) + 0.75 : f < o ? r * (f -= 2.25 / e) * f + 0.9375 : r * Math.pow(f - 2.625 / e, 2) + 0.984375;
  };
  no("Bounce", function(u) {
    return 1 - l(1 - u);
  }, l);
})(7.5625, 2.75);
no("Expo", function(r) {
  return Math.pow(2, 10 * (r - 1)) * r + r * r * r * r * r * r * (1 - r);
});
no("Circ", function(r) {
  return -(u_(1 - r * r) - 1);
});
no("Sine", function(r) {
  return r === 1 ? 1 : -fE(r * uE) + 1;
});
no("Back", Ah("in"), Ah("out"), Ah());
bt.SteppedEase = bt.steps = xr.SteppedEase = {
  config: function(e, n) {
    e === void 0 && (e = 1);
    var s = 1 / e, o = e + (n ? 0 : 1), l = n ? 1 : 0, u = 1 - zt;
    return function(f) {
      return ((o * Zl(0, u, f) | 0) + l) * s;
    };
  }
};
Fl.ease = bt["quad.out"];
rr("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt", function(r) {
  return h0 += r + "," + r + "Params,";
});
var j_ = function(e, n) {
  this.id = cE++, e._gsap = this, this.target = e, this.harness = n, this.get = n ? n.get : v_, this.set = n ? n.getSetter : _0;
}, zl = /* @__PURE__ */ (function() {
  function r(n) {
    this.vars = n, this._delay = +n.delay || 0, (this._repeat = n.repeat === 1 / 0 ? -2 : n.repeat || 0) && (this._rDelay = n.repeatDelay || 0, this._yoyo = !!n.yoyo || !!n.yoyoEase), this._ts = 1, aa(this, +n.duration, 1, 1), this.data = n.data, Yt && (this._ctx = Yt, Yt.data.push(this)), jl || gr.wake();
  }
  var e = r.prototype;
  return e.delay = function(s) {
    return s || s === 0 ? (this.parent && this.parent.smoothChildTiming && this.startTime(this._start + s - this._delay), this._delay = s, this) : this._delay;
  }, e.duration = function(s) {
    return arguments.length ? this.totalDuration(this._repeat > 0 ? s + (s + this._rDelay) * this._repeat : s) : this.totalDuration() && this._dur;
  }, e.totalDuration = function(s) {
    return arguments.length ? (this._dirty = 0, aa(this, this._repeat < 0 ? s : (s - this._repeat * this._rDelay) / (this._repeat + 1))) : this._tDur;
  }, e.totalTime = function(s, o) {
    if (la(), !arguments.length)
      return this._tTime;
    var l = this._dp;
    if (l && l.smoothChildTiming && this._ts) {
      for (Tf(this, s), !l._dp || l.parent || S_(l, this); l && l.parent; )
        l.parent._time !== l._start + (l._ts >= 0 ? l._tTime / l._ts : (l.totalDuration() - l._tTime) / -l._ts) && l.totalTime(l._tTime, !0), l = l.parent;
      !this.parent && this._dp.autoRemoveChildren && (this._ts > 0 && s < this._tDur || this._ts < 0 && s > 0 || !this._tDur && !s) && ii(this._dp, this, this._start - this._delay);
    }
    return (this._tTime !== s || !this._dur && !o || this._initted && Math.abs(this._zTime) === zt || !this._initted && this._dur && s || !s && !this._initted && (this.add || this._ptLookup)) && (this._ts || (this._pTime = s), y_(this, s, o)), this;
  }, e.time = function(s, o) {
    return arguments.length ? this.totalTime(Math.min(this.totalDuration(), s + dv(this)) % (this._dur + this._rDelay) || (s ? this._dur : 0), o) : this._time;
  }, e.totalProgress = function(s, o) {
    return arguments.length ? this.totalTime(this.totalDuration() * s, o) : this.totalDuration() ? Math.min(1, this._tTime / this._tDur) : this.rawTime() >= 0 && this._initted ? 1 : 0;
  }, e.progress = function(s, o) {
    return arguments.length ? this.totalTime(this.duration() * (this._yoyo && !(this.iteration() & 1) ? 1 - s : s) + dv(this), o) : this.duration() ? Math.min(1, this._time / this._dur) : this.rawTime() > 0 ? 1 : 0;
  }, e.iteration = function(s, o) {
    var l = this.duration() + this._rDelay;
    return arguments.length ? this.totalTime(this._time + (s - 1) * l, o) : this._repeat ? oa(this._tTime, l) + 1 : 1;
  }, e.timeScale = function(s, o) {
    if (!arguments.length)
      return this._rts === -zt ? 0 : this._rts;
    if (this._rts === s)
      return this;
    var l = this.parent && this._ts ? Zc(this.parent._time, this) : this._tTime, u = this._rts < 0;
    this._rts = +s || 0, this._ts = this._ps || s === -zt ? 0 : this._rts;
    var f = this.totalDuration();
    return (u !== this._rts < 0 || l > 0 && l < f) && this.totalTime(Zl(-Math.abs(this._delay), f, l), o !== !1), Ef(this), SE(this);
  }, e.paused = function(s) {
    if (!arguments.length)
      return this._ps;
    if (this._ps !== s)
      if (this._ps = s, s)
        this._pTime = this._tTime || Math.max(-this._delay, this.rawTime()), this._ts = this._act = 0;
      else {
        la(), this._ts = this._rts;
        var o = this.parent && !this.parent.smoothChildTiming ? this.rawTime() : this._tTime || this._pTime, l = this.progress() === 1 && Math.abs(this._zTime) !== zt, u;
        if (l)
          for (this._tTime -= zt, u = this._first; u; ) {
            if (!u._dur && u._zTime < 0 && u._ts && u._start <= o + zt) {
              l = !1;
              break;
            }
            u = u._next;
          }
        this.totalTime(o, l);
      }
    return this;
  }, e.startTime = function(s) {
    if (arguments.length) {
      this._start = qt(s);
      var o = this.parent || this._dp;
      return o && (o._sort || !this.parent) && ii(o, this, this._start - this._delay), this;
    }
    return this._start;
  }, e.endTime = function(s) {
    return this._start + (nr(s) ? this.totalDuration() : this.duration()) / Math.abs(this._ts || 1);
  }, e.rawTime = function(s) {
    var o = this.parent || this._dp;
    return o ? s && (!this._ts || this._repeat && this._time && this.totalProgress() < 1) ? this._tTime % (this._dur + this._rDelay) : this._ts ? Zc(o.rawTime(s), this) : this._tTime : this._tTime;
  }, e.revert = function(s) {
    s === void 0 && (s = yE);
    var o = Tn;
    return Tn = s, m0(this) && (this.timeline && this.timeline.revert(s), this.totalTime(-0.01, s.suppressEvents)), this.data !== "nested" && s.kill !== !1 && this.kill(), Tn = o, this;
  }, e.globalTime = function(s) {
    for (var o = this, l = arguments.length ? s : o.rawTime(); o; )
      l = o._start + l / (Math.abs(o._ts) || 1), o = o._dp;
    return !this.parent && this._sat ? this._sat.globalTime(s) : l;
  }, e.repeat = function(s) {
    return arguments.length ? (this._repeat = s === 1 / 0 ? -2 : s, hv(this)) : this._repeat === -2 ? 1 / 0 : this._repeat;
  }, e.repeatDelay = function(s) {
    if (arguments.length) {
      var o = this._time;
      return this._rDelay = s, hv(this), o ? this.time(o) : this;
    }
    return this._rDelay;
  }, e.yoyo = function(s) {
    return arguments.length ? (this._yoyo = s, this) : this._yoyo;
  }, e.seek = function(s, o) {
    return this.totalTime(Ar(this, s), nr(o));
  }, e.restart = function(s, o) {
    return this.play().totalTime(s ? -this._delay : 0, nr(o)), this._dur || (this._zTime = -zt), this;
  }, e.play = function(s, o) {
    return s != null && this.seek(s, o), this.reversed(!1).paused(!1);
  }, e.reverse = function(s, o) {
    return s != null && this.seek(s || this.totalDuration(), o), this.reversed(!0).paused(!1);
  }, e.pause = function(s, o) {
    return s != null && this.seek(s, o), this.paused(!0);
  }, e.resume = function() {
    return this.paused(!1);
  }, e.reversed = function(s) {
    return arguments.length ? (!!s !== this.reversed() && this.timeScale(-this._rts || (s ? -zt : 0)), this) : this._rts < 0;
  }, e.invalidate = function() {
    return this._initted = this._act = 0, this._zTime = -zt, this;
  }, e.isActive = function() {
    var s = this.parent || this._dp, o = this._start, l;
    return !!(!s || this._ts && this._initted && s.isActive() && (l = s.rawTime(!0)) >= o && l < this.endTime(!0) - zt);
  }, e.eventCallback = function(s, o, l) {
    var u = this.vars;
    return arguments.length > 1 ? (o ? (u[s] = o, l && (u[s + "Params"] = l), s === "onUpdate" && (this._onUpdate = o)) : delete u[s], this) : u[s];
  }, e.then = function(s) {
    var o = this, l = o._prom;
    return new Promise(function(u) {
      var f = Jt(s) ? s : x_, h = function() {
        var g = o.then;
        o.then = null, l && l(), Jt(f) && (f = f(o)) && (f.then || f === o) && (o.then = g), u(f), o.then = g;
      };
      o._initted && o.totalProgress() === 1 && o._ts >= 0 || !o._tTime && o._ts < 0 ? h() : o._prom = h;
    });
  }, e.kill = function() {
    ll(this);
  }, r;
})();
wr(zl.prototype, {
  _time: 0,
  _start: 0,
  _end: 0,
  _tTime: 0,
  _tDur: 0,
  _dirty: 0,
  _repeat: 0,
  _yoyo: !1,
  parent: null,
  _initted: !1,
  _rDelay: 0,
  _ts: 1,
  _dp: 0,
  ratio: 0,
  _zTime: -zt,
  _prom: 0,
  _ps: !1,
  _rts: 1
});
var er = /* @__PURE__ */ (function(r) {
  l_(e, r);
  function e(s, o) {
    var l;
    return s === void 0 && (s = {}), l = r.call(this, s) || this, l.labels = {}, l.smoothChildTiming = !!s.smoothChildTiming, l.autoRemoveChildren = !!s.autoRemoveChildren, l._sort = nr(s.sortChildren), Kt && ii(s.parent || Kt, wi(l), o), s.reversed && l.reverse(), s.paused && l.paused(!0), s.scrollTrigger && k_(wi(l), s.scrollTrigger), l;
  }
  var n = e.prototype;
  return n.to = function(o, l, u) {
    return vl(0, arguments, this), this;
  }, n.from = function(o, l, u) {
    return vl(1, arguments, this), this;
  }, n.fromTo = function(o, l, u, f) {
    return vl(2, arguments, this), this;
  }, n.set = function(o, l, u) {
    return l.duration = 0, l.parent = this, gl(l).repeatDelay || (l.repeat = 0), l.immediateRender = !!l.immediateRender, new an(o, l, Ar(this, u), 1), this;
  }, n.call = function(o, l, u) {
    return ii(this, an.delayedCall(0, o, l), u);
  }, n.staggerTo = function(o, l, u, f, h, p, g) {
    return u.duration = l, u.stagger = u.stagger || f, u.onComplete = p, u.onCompleteParams = g, u.parent = this, new an(o, u, Ar(this, h)), this;
  }, n.staggerFrom = function(o, l, u, f, h, p, g) {
    return u.runBackwards = 1, gl(u).immediateRender = nr(u.immediateRender), this.staggerTo(o, l, u, f, h, p, g);
  }, n.staggerFromTo = function(o, l, u, f, h, p, g, v) {
    return f.startAt = u, gl(f).immediateRender = nr(f.immediateRender), this.staggerTo(o, l, f, h, p, g, v);
  }, n.render = function(o, l, u) {
    var f = this._time, h = this._dirty ? this.totalDuration() : this._tDur, p = this._dur, g = o <= 0 ? 0 : qt(o), v = this._zTime < 0 != o < 0 && (this._initted || !p), _, y, E, w, b, L, j, H, P, R, C, M;
    if (this !== Kt && g > h && o >= 0 && (g = h), g !== this._tTime || u || v) {
      if (f !== this._time && p && (g += this._time - f, o += this._time - f), _ = g, P = this._start, H = this._ts, L = !H, v && (p || (f = this._zTime), (o || !l) && (this._zTime = o)), this._repeat) {
        if (C = this._yoyo, b = p + this._rDelay, this._repeat < -1 && o < 0)
          return this.totalTime(b * 100 + o, l, u);
        if (_ = qt(g % b), g === h ? (w = this._repeat, _ = p) : (R = qt(g / b), w = ~~R, w && w === R && (_ = p, w--), _ > p && (_ = p)), R = oa(this._tTime, b), !f && this._tTime && R !== w && this._tTime - R * b - this._dur <= 0 && (R = w), C && w & 1 && (_ = p - _, M = 1), w !== R && !this._lock) {
          var F = C && R & 1, B = F === (C && w & 1);
          if (w < R && (F = !F), f = F ? 0 : g % p ? p : g, this._lock = 1, this.render(f || (M ? 0 : qt(w * b)), l, !p)._lock = 0, this._tTime = g, !l && this.parent && vr(this, "onRepeat"), this.vars.repeatRefresh && !M && (this.invalidate()._lock = 1, R = w), f && f !== this._time || L !== !this._ts || this.vars.onRepeat && !this.parent && !this._act)
            return this;
          if (p = this._dur, h = this._tDur, B && (this._lock = 2, f = F ? p : -1e-4, this.render(f, !0), this.vars.repeatRefresh && !M && this.invalidate()), this._lock = 0, !this._ts && !L)
            return this;
        }
      }
      if (this._hasPause && !this._forcing && this._lock < 2 && (j = ME(this, qt(f), qt(_)), j && (g -= _ - (_ = j._start))), this._tTime = g, this._time = _, this._act = !!H, this._initted || (this._onUpdate = this.vars.onUpdate, this._initted = 1, this._zTime = o, f = 0), !f && g && p && !l && !R && (vr(this, "onStart"), this._tTime !== g))
        return this;
      if (_ >= f && o >= 0)
        for (y = this._first; y; ) {
          if (E = y._next, (y._act || _ >= y._start) && y._ts && j !== y) {
            if (y.parent !== this)
              return this.render(o, l, u);
            if (y.render(y._ts > 0 ? (_ - y._start) * y._ts : (y._dirty ? y.totalDuration() : y._tDur) + (_ - y._start) * y._ts, l, u), _ !== this._time || !this._ts && !L) {
              j = 0, E && (g += this._zTime = -zt);
              break;
            }
          }
          y = E;
        }
      else {
        y = this._last;
        for (var O = o < 0 ? o : _; y; ) {
          if (E = y._prev, (y._act || O <= y._end) && y._ts && j !== y) {
            if (y.parent !== this)
              return this.render(o, l, u);
            if (y.render(y._ts > 0 ? (O - y._start) * y._ts : (y._dirty ? y.totalDuration() : y._tDur) + (O - y._start) * y._ts, l, u || Tn && m0(y)), _ !== this._time || !this._ts && !L) {
              j = 0, E && (g += this._zTime = O ? -zt : zt);
              break;
            }
          }
          y = E;
        }
      }
      if (j && !l && (this.pause(), j.render(_ >= f ? 0 : -zt)._zTime = _ >= f ? 1 : -1, this._ts))
        return this._start = P, Ef(this), this.render(o, l, u);
      this._onUpdate && !l && vr(this, "onUpdate", !0), (g === h && this._tTime >= this.totalDuration() || !g && f) && (P === this._start || Math.abs(H) !== Math.abs(this._ts)) && (this._lock || ((o || !p) && (g === h && this._ts > 0 || !g && this._ts < 0) && ds(this, 1), !l && !(o < 0 && !f) && (g || f || !h) && (vr(this, g === h && o >= 0 ? "onComplete" : "onReverseComplete", !0), this._prom && !(g < h && this.timeScale() > 0) && this._prom())));
    }
    return this;
  }, n.add = function(o, l) {
    var u = this;
    if (Ai(l) || (l = Ar(this, l, o)), !(o instanceof zl)) {
      if (On(o))
        return o.forEach(function(f) {
          return u.add(f, l);
        }), this;
      if (wn(o))
        return this.addLabel(o, l);
      if (Jt(o))
        o = an.delayedCall(0, o);
      else
        return this;
    }
    return this !== o ? ii(this, o, l) : this;
  }, n.getChildren = function(o, l, u, f) {
    o === void 0 && (o = !0), l === void 0 && (l = !0), u === void 0 && (u = !0), f === void 0 && (f = -Lr);
    for (var h = [], p = this._first; p; )
      p._start >= f && (p instanceof an ? l && h.push(p) : (u && h.push(p), o && h.push.apply(h, p.getChildren(!0, l, u)))), p = p._next;
    return h;
  }, n.getById = function(o) {
    for (var l = this.getChildren(1, 1, 1), u = l.length; u--; )
      if (l[u].vars.id === o)
        return l[u];
  }, n.remove = function(o) {
    return wn(o) ? this.removeLabel(o) : Jt(o) ? this.killTweensOf(o) : (o.parent === this && kf(this, o), o === this._recent && (this._recent = this._last), Hs(this));
  }, n.totalTime = function(o, l) {
    return arguments.length ? (this._forcing = 1, !this._dp && this._ts && (this._start = qt(gr.time - (this._ts > 0 ? o / this._ts : (this.totalDuration() - o) / -this._ts))), r.prototype.totalTime.call(this, o, l), this._forcing = 0, this) : this._tTime;
  }, n.addLabel = function(o, l) {
    return this.labels[o] = Ar(this, l), this;
  }, n.removeLabel = function(o) {
    return delete this.labels[o], this;
  }, n.addPause = function(o, l, u) {
    var f = an.delayedCall(0, l || Ol, u);
    return f.data = "isPause", this._hasPause = 1, ii(this, f, Ar(this, o));
  }, n.removePause = function(o) {
    var l = this._first;
    for (o = Ar(this, o); l; )
      l._start === o && l.data === "isPause" && ds(l), l = l._next;
  }, n.killTweensOf = function(o, l, u) {
    for (var f = this.getTweensOf(o, u), h = f.length; h--; )
      ns !== f[h] && f[h].kill(o, l);
    return this;
  }, n.getTweensOf = function(o, l) {
    for (var u = [], f = Fr(o), h = this._first, p = Ai(l), g; h; )
      h instanceof an ? _E(h._targets, f) && (p ? (!ns || h._initted && h._ts) && h.globalTime(0) <= l && h.globalTime(h.totalDuration()) > l : !l || h.isActive()) && u.push(h) : (g = h.getTweensOf(f, l)).length && u.push.apply(u, g), h = h._next;
    return u;
  }, n.tweenTo = function(o, l) {
    l = l || {};
    var u = this, f = Ar(u, o), h = l, p = h.startAt, g = h.onStart, v = h.onStartParams, _ = h.immediateRender, y, E = an.to(u, wr({
      ease: l.ease || "none",
      lazy: !1,
      immediateRender: !1,
      time: f,
      overwrite: "auto",
      duration: l.duration || Math.abs((f - (p && "time" in p ? p.time : u._time)) / u.timeScale()) || zt,
      onStart: function() {
        if (u.pause(), !y) {
          var b = l.duration || Math.abs((f - (p && "time" in p ? p.time : u._time)) / u.timeScale());
          E._dur !== b && aa(E, b, 0, 1).render(E._time, !0, !0), y = 1;
        }
        g && g.apply(E, v || []);
      }
    }, l));
    return _ ? E.render(0) : E;
  }, n.tweenFromTo = function(o, l, u) {
    return this.tweenTo(l, wr({
      startAt: {
        time: Ar(this, o)
      }
    }, u));
  }, n.recent = function() {
    return this._recent;
  }, n.nextLabel = function(o) {
    return o === void 0 && (o = this._time), pv(this, Ar(this, o));
  }, n.previousLabel = function(o) {
    return o === void 0 && (o = this._time), pv(this, Ar(this, o), 1);
  }, n.currentLabel = function(o) {
    return arguments.length ? this.seek(o, !0) : this.previousLabel(this._time + zt);
  }, n.shiftChildren = function(o, l, u) {
    u === void 0 && (u = 0);
    var f = this._first, h = this.labels, p;
    for (o = qt(o); f; )
      f._start >= u && (f._start += o, f._end += o), f = f._next;
    if (l)
      for (p in h)
        h[p] >= u && (h[p] += o);
    return Hs(this);
  }, n.invalidate = function(o) {
    var l = this._first;
    for (this._lock = 0; l; )
      l.invalidate(o), l = l._next;
    return r.prototype.invalidate.call(this, o);
  }, n.clear = function(o) {
    o === void 0 && (o = !0);
    for (var l = this._first, u; l; )
      u = l._next, this.remove(l), l = u;
    return this._dp && (this._time = this._tTime = this._pTime = 0), o && (this.labels = {}), Hs(this);
  }, n.totalDuration = function(o) {
    var l = 0, u = this, f = u._last, h = Lr, p, g, v;
    if (arguments.length)
      return u.timeScale((u._repeat < 0 ? u.duration() : u.totalDuration()) / (u.reversed() ? -o : o));
    if (u._dirty) {
      for (v = u.parent; f; )
        p = f._prev, f._dirty && f.totalDuration(), g = f._start, g > h && u._sort && f._ts && !u._lock ? (u._lock = 1, ii(u, f, g - f._delay, 1)._lock = 0) : h = g, g < 0 && f._ts && (l -= g, (!v && !u._dp || v && v.smoothChildTiming) && (u._start += qt(g / u._ts), u._time -= g, u._tTime -= g), u.shiftChildren(-g, !1, -1 / 0), h = 0), f._end > l && f._ts && (l = f._end), f = p;
      aa(u, u === Kt && u._time > l ? u._time : l, 1, 1), u._dirty = 0;
    }
    return u._tDur;
  }, e.updateRoot = function(o) {
    if (Kt._ts && (y_(Kt, Zc(o, Kt)), g_ = gr.frame), gr.frame >= cv) {
      cv += _r.autoSleep || 120;
      var l = Kt._first;
      if ((!l || !l._ts) && _r.autoSleep && gr._listeners.length < 2) {
        for (; l && !l._ts; )
          l = l._next;
        l || gr.sleep();
      }
    }
  }, e;
})(zl);
wr(er.prototype, {
  _lock: 0,
  _hasPause: 0,
  _forcing: 0
});
var UE = function(e, n, s, o, l, u, f) {
  var h = new ir(this._pt, e, n, 0, 1, U_, null, l), p = 0, g = 0, v, _, y, E, w, b, L, j;
  for (h.b = s, h.e = o, s += "", o += "", (L = ~o.indexOf("random(")) && (o = Il(o)), u && (j = [s, o], u(j, e, n), s = j[0], o = j[1]), _ = s.match(Mh) || []; v = Mh.exec(o); )
    E = v[0], w = o.substring(p, v.index), y ? y = (y + 1) % 5 : w.substr(-5) === "rgba(" && (y = 1), E !== _[g++] && (b = parseFloat(_[g - 1]) || 0, h._pt = {
      _next: h._pt,
      p: w || g === 1 ? w : ",",
      //note: SVG spec allows omission of comma/space when a negative sign is wedged between two numbers, like 2.5-5.3 instead of 2.5,-5.3 but when tweening, the negative value may switch to positive, so we insert the comma just in case.
      s: b,
      c: E.charAt(1) === "=" ? Xo(b, E) - b : parseFloat(E) - b,
      m: y && y < 4 ? Math.round : 0
    }, p = Mh.lastIndex);
  return h.c = p < o.length ? o.substring(p, o.length) : "", h.fp = f, (d_.test(o) || L) && (h.e = 0), this._pt = h, h;
}, g0 = function(e, n, s, o, l, u, f, h, p, g) {
  Jt(o) && (o = o(l || 0, e, u));
  var v = e[n], _ = s !== "get" ? s : Jt(v) ? p ? e[n.indexOf("set") || !Jt(e["get" + n.substr(3)]) ? n : "get" + n.substr(3)](p) : e[n]() : v, y = Jt(v) ? p ? GE : B_ : y0, E;
  if (wn(o) && (~o.indexOf("random(") && (o = Il(o)), o.charAt(1) === "=" && (E = Xo(_, o) + (Fn(_) || 0), (E || E === 0) && (o = E))), !g || _ !== o || hp)
    return !isNaN(_ * o) && o !== "" ? (E = new ir(this._pt, e, n, +_ || 0, o - (_ || 0), typeof v == "boolean" ? KE : V_, 0, y), p && (E.fp = p), f && E.modifier(f, this, e), this._pt = E) : (!v && !(n in e) && f0(n, o), UE.call(this, e, n, _, o, y, h || _r.stringFilter, p));
}, WE = function(e, n, s, o, l) {
  if (Jt(e) && (e = yl(e, l, n, s, o)), !li(e) || e.style && e.nodeType || On(e) || c_(e))
    return wn(e) ? yl(e, l, n, s, o) : e;
  var u = {}, f;
  for (f in e)
    u[f] = yl(e[f], l, n, s, o);
  return u;
}, z_ = function(e, n, s, o, l, u) {
  var f, h, p, g;
  if (pr[e] && (f = new pr[e]()).init(l, f.rawVars ? n[e] : WE(n[e], o, l, u, s), s, o, u) !== !1 && (s._pt = h = new ir(s._pt, l, e, 0, 1, f.render, f, 0, f.priority), s !== Bo))
    for (p = s._ptLookup[s._targets.indexOf(l)], g = f._props.length; g--; )
      p[f._props[g]] = h;
  return f;
}, ns, hp, v0 = function r(e, n, s) {
  var o = e.vars, l = o.ease, u = o.startAt, f = o.immediateRender, h = o.lazy, p = o.onUpdate, g = o.runBackwards, v = o.yoyoEase, _ = o.keyframes, y = o.autoRevert, E = e._dur, w = e._startAt, b = e._targets, L = e.parent, j = L && L.data === "nested" ? L.vars.targets : b, H = e._overwrite === "auto" && !a0, P = e.timeline, R = o.easeReverse || v, C, M, F, B, O, z, U, N, I, S, oe, $, te;
  if (P && (!_ || !l) && (l = "none"), e._ease = Ys(l, Fl.ease), e._rEase = R && (Ys(R) || e._ease), e._from = !P && !!o.runBackwards, e._from && (e.ratio = 1), !P || _ && !o.stagger) {
    if (N = b[0] ? Ws(b[0]).harness : 0, $ = N && o[N.prop], C = Qc(o, d0), w && (w._zTime < 0 && w.progress(1), n < 0 && g && f && !y ? w.render(-1, !0) : w.revert(g && E ? Lc : vE), w._lazy = 0), u) {
      if (ds(e._startAt = an.set(b, wr({
        data: "isStart",
        overwrite: !1,
        parent: L,
        immediateRender: !0,
        lazy: !w && nr(h),
        startAt: null,
        delay: 0,
        onUpdate: p && function() {
          return vr(e, "onUpdate");
        },
        stagger: 0
      }, u))), e._startAt._dp = 0, e._startAt._sat = e, n < 0 && (Tn || !f && !y) && e._startAt.revert(Lc), f && E && n <= 0 && s <= 0) {
        n && (e._zTime = n);
        return;
      }
    } else if (g && E && !w) {
      if (n && (f = !1), F = wr({
        overwrite: !1,
        data: "isFromStart",
        //we tag the tween with as "isFromStart" so that if [inside a plugin] we need to only do something at the very END of a tween, we have a way of identifying this tween as merely the one that's setting the beginning values for a "from()" tween. For example, clearProps in CSSPlugin should only get applied at the very END of a tween and without this tag, from(...{height:100, clearProps:"height", delay:1}) would wipe the height at the beginning of the tween and after 1 second, it'd kick back in.
        lazy: f && !w && nr(h),
        immediateRender: f,
        //zero-duration tweens render immediately by default, but if we're not specifically instructed to render this tween immediately, we should skip this and merely _init() to record the starting values (rendering them immediately would push them to completion which is wasteful in that case - we'd have to render(-1) immediately after)
        stagger: 0,
        parent: L
        //ensures that nested tweens that had a stagger are handled properly, like gsap.from(".class", {y: gsap.utils.wrap([-100,100]), stagger: 0.5})
      }, C), $ && (F[N.prop] = $), ds(e._startAt = an.set(b, F)), e._startAt._dp = 0, e._startAt._sat = e, n < 0 && (Tn ? e._startAt.revert(Lc) : e._startAt.render(-1, !0)), e._zTime = n, !f)
        r(e._startAt, zt, zt);
      else if (!n)
        return;
    }
    for (e._pt = e._ptCache = 0, h = E && nr(h) || h && !E, M = 0; M < b.length; M++) {
      if (O = b[M], U = O._gsap || p0(b)[M]._gsap, e._ptLookup[M] = S = {}, lp[U.id] && as.length && Kc(), oe = j === b ? M : j.indexOf(O), N && (I = new N()).init(O, $ || C, e, oe, j) !== !1 && (e._pt = B = new ir(e._pt, O, I.name, 0, 1, I.render, I, 0, I.priority), I._props.forEach(function(ie) {
        S[ie] = B;
      }), I.priority && (z = 1)), !N || $)
        for (F in C)
          pr[F] && (I = z_(F, C, e, oe, O, j)) ? I.priority && (z = 1) : S[F] = B = g0.call(e, O, F, "get", C[F], oe, j, 0, o.stringFilter);
      e._op && e._op[M] && e.kill(O, e._op[M]), H && e._pt && (ns = e, Kt.killTweensOf(O, S, e.globalTime(n)), te = !e.parent, ns = 0), e._pt && h && (lp[U.id] = 1);
    }
    z && W_(e), e._onInit && e._onInit(e);
  }
  e._onUpdate = p, e._initted = (!e._op || e._pt) && !te, _ && n <= 0 && P.render(Lr, !0, !0);
}, HE = function(e, n, s, o, l, u, f, h) {
  var p = (e._pt && e._ptCache || (e._ptCache = {}))[n], g, v, _, y;
  if (!p)
    for (p = e._ptCache[n] = [], _ = e._ptLookup, y = e._targets.length; y--; ) {
      if (g = _[y][n], g && g.d && g.d._pt)
        for (g = g.d._pt; g && g.p !== n && g.fp !== n; )
          g = g._next;
      if (!g)
        return hp = 1, e.vars[n] = "+=0", v0(e, f), hp = 0, h ? Nl(n + " not eligible for reset. Try splitting into individual properties") : 1;
      p.push(g);
    }
  for (y = p.length; y--; )
    v = p[y], g = v._pt || v, g.s = (o || o === 0) && !l ? o : g.s + (o || 0) + u * g.c, g.c = s - g.s, v.e && (v.e = tn(s) + Fn(v.e)), v.b && (v.b = g.s + Fn(v.b));
}, YE = function(e, n) {
  var s = e[0] ? Ws(e[0]).harness : 0, o = s && s.aliases, l, u, f, h;
  if (!o)
    return n;
  l = sa({}, n);
  for (u in o)
    if (u in l)
      for (h = o[u].split(","), f = h.length; f--; )
        l[h[f]] = l[u];
  return l;
}, XE = function(e, n, s, o) {
  var l = n.ease || o || "power1.inOut", u, f;
  if (On(n))
    f = s[e] || (s[e] = []), n.forEach(function(h, p) {
      return f.push({
        t: p / (n.length - 1) * 100,
        v: h,
        e: l
      });
    });
  else
    for (u in n)
      f = s[u] || (s[u] = []), u === "ease" || f.push({
        t: parseFloat(e),
        v: n[u],
        e: l
      });
}, yl = function(e, n, s, o, l) {
  return Jt(e) ? e.call(n, s, o, l) : wn(e) && ~e.indexOf("random(") ? Il(e) : e;
}, ef = h0 + "repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert", $_ = {};
rr(ef + ",id,stagger,delay,duration,paused,scrollTrigger", function(r) {
  return $_[r] = 1;
});
ef = ef.split(",");
var an = /* @__PURE__ */ (function(r) {
  l_(e, r);
  function e(s, o, l, u) {
    var f;
    typeof o == "number" && (l.duration = o, o = l, l = null), f = r.call(this, u ? o : gl(o)) || this;
    var h = f.vars, p = h.duration, g = h.delay, v = h.immediateRender, _ = h.stagger, y = h.overwrite, E = h.keyframes, w = h.defaults, b = h.scrollTrigger, L = o.parent || Kt, j = (On(s) || c_(s) ? Ai(s[0]) : "length" in o) ? [s] : Fr(s), H, P, R, C, M, F, B, O;
    if (f._targets = j.length ? p0(j) : Nl("GSAP target " + s + " not found. https://gsap.com", !_r.nullTargetWarn) || [], f._ptLookup = [], f._overwrite = y, E || _ || ac(p) || ac(g)) {
      o = f.vars;
      var z = o.easeReverse || o.yoyoEase;
      if (H = f.timeline = new er({
        data: "nested",
        defaults: w || {},
        targets: L && L.data === "nested" ? L.vars.targets : j
      }), H.kill(), H.parent = H._dp = wi(f), H._start = 0, _ || ac(p) || ac(g)) {
        if (C = j.length, B = _ && b_(_), li(_))
          for (M in _)
            ~ef.indexOf(M) && (O || (O = {}), O[M] = _[M]);
        for (P = 0; P < C; P++)
          R = Qc(o, $_), R.stagger = 0, z && (R.easeReverse = z), O && sa(R, O), F = j[P], R.duration = +yl(p, wi(f), P, F, j), R.delay = (+yl(g, wi(f), P, F, j) || 0) - f._delay, !_ && C === 1 && R.delay && (f._delay = g = R.delay, f._start += g, R.delay = 0), H.to(F, R, B ? B(P, F, j) : 0), H._ease = bt.none;
        H.duration() ? p = g = 0 : f.timeline = 0;
      } else if (E) {
        gl(wr(H.vars.defaults, {
          ease: "none"
        })), H._ease = Ys(E.ease || o.ease || "none");
        var U = 0, N, I, S;
        if (On(E))
          E.forEach(function(oe) {
            return H.to(j, oe, ">");
          }), H.duration();
        else {
          R = {};
          for (M in E)
            M === "ease" || M === "easeEach" || XE(M, E[M], R, E.easeEach);
          for (M in R)
            for (N = R[M].sort(function(oe, $) {
              return oe.t - $.t;
            }), U = 0, P = 0; P < N.length; P++)
              I = N[P], S = {
                ease: I.e,
                duration: (I.t - (P ? N[P - 1].t : 0)) / 100 * p
              }, S[M] = I.v, H.to(j, S, U), U += S.duration;
          H.duration() < p && H.to({}, {
            duration: p - H.duration()
          });
        }
      }
      p || f.duration(p = H.duration());
    } else
      f.timeline = 0;
    return y === !0 && !a0 && (ns = wi(f), Kt.killTweensOf(j), ns = 0), ii(L, wi(f), l), o.reversed && f.reverse(), o.paused && f.paused(!0), (v || !p && !E && f._start === qt(L._time) && nr(v) && kE(wi(f)) && L.data !== "nested") && (f._tTime = -zt, f.render(Math.max(0, -g) || 0)), b && k_(wi(f), b), f;
  }
  var n = e.prototype;
  return n.render = function(o, l, u) {
    var f = this._time, h = this._tDur, p = this._dur, g = o < 0, v = o > h - zt && !g ? h : o < zt ? 0 : o, _, y, E, w, b, L, j, H;
    if (!p)
      TE(this, o, l, u);
    else if (v !== this._tTime || !o || u || !this._initted && this._tTime || this._startAt && this._zTime < 0 !== g || this._lazy) {
      if (_ = v, H = this.timeline, this._repeat) {
        if (w = p + this._rDelay, this._repeat < -1 && g)
          return this.totalTime(w * 100 + o, l, u);
        if (_ = qt(v % w), v === h ? (E = this._repeat, _ = p) : (b = qt(v / w), E = ~~b, E && E === b ? (_ = p, E--) : _ > p && (_ = p)), L = this._yoyo && E & 1, L && (_ = p - _), b = oa(this._tTime, w), _ === f && !u && this._initted && E === b)
          return this._tTime = v, this;
        E !== b && this.vars.repeatRefresh && !L && !this._lock && _ !== w && this._initted && (this._lock = u = 1, this.render(qt(w * E), !0).invalidate()._lock = 0);
      }
      if (!this._initted) {
        if (E_(this, g ? o : _, u, l, v))
          return this._tTime = 0, this;
        if (f !== this._time && !(u && this.vars.repeatRefresh && E !== b))
          return this;
        if (p !== this._dur)
          return this.render(o, l, u);
      }
      if (this._rEase) {
        var P = _ < f;
        if (P !== this._inv) {
          var R = P ? f : p - f;
          this._inv = P, this._from && (this.ratio = 1 - this.ratio), this._invRatio = this.ratio, this._invTime = f, this._invRecip = R ? (P ? -1 : 1) / R : 0, this._invScale = P ? -this.ratio : 1 - this.ratio, this._invEase = P ? this._rEase : this._ease;
        }
        this.ratio = j = this._invRatio + this._invScale * this._invEase((_ - this._invTime) * this._invRecip);
      } else
        this.ratio = j = this._ease(_ / p);
      if (this._from && (this.ratio = j = 1 - j), this._tTime = v, this._time = _, !this._act && this._ts && (this._act = 1, this._lazy = 0), !f && v && !l && !b && (vr(this, "onStart"), this._tTime !== v))
        return this;
      for (y = this._pt; y; )
        y.r(j, y.d), y = y._next;
      H && H.render(o < 0 ? o : H._dur * H._ease(_ / this._dur), l, u) || this._startAt && (this._zTime = o), this._onUpdate && !l && (g && up(this, o, l, u), vr(this, "onUpdate")), this._repeat && E !== b && this.vars.onRepeat && !l && this.parent && vr(this, "onRepeat"), (v === this._tDur || !v) && this._tTime === v && (g && !this._onUpdate && up(this, o, !0, !0), (o || !p) && (v === this._tDur && this._ts > 0 || !v && this._ts < 0) && ds(this, 1), !l && !(g && !f) && (v || f || L) && (vr(this, v === h ? "onComplete" : "onReverseComplete", !0), this._prom && !(v < h && this.timeScale() > 0) && this._prom()));
    }
    return this;
  }, n.targets = function() {
    return this._targets;
  }, n.invalidate = function(o) {
    return (!o || !this.vars.runBackwards) && (this._startAt = 0), this._pt = this._op = this._onUpdate = this._lazy = this.ratio = 0, this._ptLookup = [], this.timeline && this.timeline.invalidate(o), r.prototype.invalidate.call(this, o);
  }, n.resetTo = function(o, l, u, f, h) {
    jl || gr.wake(), this._ts || this.play();
    var p = Math.min(this._dur, (this._dp._time - this._start) * this._ts), g;
    return this._initted || v0(this, p), g = this._ease(p / this._dur), HE(this, o, l, u, f, g, p, h) ? this.resetTo(o, l, u, f, 1) : (Tf(this, 0), this.parent || w_(this._dp, this, "_first", "_last", this._dp._sort ? "_start" : 0), this.render(0));
  }, n.kill = function(o, l) {
    if (l === void 0 && (l = "all"), !o && (!l || l === "all"))
      return this._lazy = this._pt = 0, this.parent ? ll(this) : this.scrollTrigger && this.scrollTrigger.kill(!!Tn), this;
    if (this.timeline) {
      var u = this.timeline.totalDuration();
      return this.timeline.killTweensOf(o, l, ns && ns.vars.overwrite !== !0)._first || ll(this), this.parent && u !== this.timeline.totalDuration() && aa(this, this._dur * this.timeline._tDur / u, 0, 1), this;
    }
    var f = this._targets, h = o ? Fr(o) : f, p = this._ptLookup, g = this._pt, v, _, y, E, w, b, L;
    if ((!l || l === "all") && wE(f, h))
      return l === "all" && (this._pt = 0), ll(this);
    for (v = this._op = this._op || [], l !== "all" && (wn(l) && (w = {}, rr(l, function(j) {
      return w[j] = 1;
    }), l = w), l = YE(f, l)), L = f.length; L--; )
      if (~h.indexOf(f[L])) {
        _ = p[L], l === "all" ? (v[L] = l, E = _, y = {}) : (y = v[L] = v[L] || {}, E = l);
        for (w in E)
          b = _ && _[w], b && ((!("kill" in b.d) || b.d.kill(w) === !0) && kf(this, b, "_pt"), delete _[w]), y !== "all" && (y[w] = 1);
      }
    return this._initted && !this._pt && g && ll(this), this;
  }, e.to = function(o, l) {
    return new e(o, l, arguments[2]);
  }, e.from = function(o, l) {
    return vl(1, arguments);
  }, e.delayedCall = function(o, l, u, f) {
    return new e(l, 0, {
      immediateRender: !1,
      lazy: !1,
      overwrite: !1,
      delay: o,
      onComplete: l,
      onReverseComplete: l,
      onCompleteParams: u,
      onReverseCompleteParams: u,
      callbackScope: f
    });
  }, e.fromTo = function(o, l, u) {
    return vl(2, arguments);
  }, e.set = function(o, l) {
    return l.duration = 0, l.repeatDelay || (l.repeat = 0), new e(o, l);
  }, e.killTweensOf = function(o, l, u) {
    return Kt.killTweensOf(o, l, u);
  }, e;
})(zl);
wr(an.prototype, {
  _targets: [],
  _lazy: 0,
  _startAt: 0,
  _op: 0,
  _onInit: 0
});
rr("staggerTo,staggerFrom,staggerFromTo", function(r) {
  an[r] = function() {
    var e = new er(), n = cp.call(arguments, 0);
    return n.splice(r === "staggerFromTo" ? 5 : 4, 0, 0), e[r].apply(e, n);
  };
});
var y0 = function(e, n, s) {
  return e[n] = s;
}, B_ = function(e, n, s) {
  return e[n](s);
}, GE = function(e, n, s, o) {
  return e[n](o.fp, s);
}, qE = function(e, n, s) {
  return e.setAttribute(n, s);
}, _0 = function(e, n) {
  return Jt(e[n]) ? B_ : l0(e[n]) && e.setAttribute ? qE : y0;
}, V_ = function(e, n) {
  return n.set(n.t, n.p, Math.round((n.s + n.c * e) * 1e6) / 1e6, n);
}, KE = function(e, n) {
  return n.set(n.t, n.p, !!(n.s + n.c * e), n);
}, U_ = function(e, n) {
  var s = n._pt, o = "";
  if (!e && n.b)
    o = n.b;
  else if (e === 1 && n.e)
    o = n.e;
  else {
    for (; s; )
      o = s.p + (s.m ? s.m(s.s + s.c * e) : Math.round((s.s + s.c * e) * 1e4) / 1e4) + o, s = s._next;
    o += n.c;
  }
  n.set(n.t, n.p, o, n);
}, x0 = function(e, n) {
  for (var s = n._pt; s; )
    s.r(e, s.d), s = s._next;
}, QE = function(e, n, s, o) {
  for (var l = this._pt, u; l; )
    u = l._next, l.p === o && l.modifier(e, n, s), l = u;
}, ZE = function(e) {
  for (var n = this._pt, s, o; n; )
    o = n._next, n.p === e && !n.op || n.op === e ? kf(this, n, "_pt") : n.dep || (s = 1), n = o;
  return !s;
}, JE = function(e, n, s, o) {
  o.mSet(e, n, o.m.call(o.tween, s, o.mt), o);
}, W_ = function(e) {
  for (var n = e._pt, s, o, l, u; n; ) {
    for (s = n._next, o = l; o && o.pr > n.pr; )
      o = o._next;
    (n._prev = o ? o._prev : u) ? n._prev._next = n : l = n, (n._next = o) ? o._prev = n : u = n, n = s;
  }
  e._pt = l;
}, ir = /* @__PURE__ */ (function() {
  function r(n, s, o, l, u, f, h, p, g) {
    this.t = s, this.s = l, this.c = u, this.p = o, this.r = f || V_, this.d = h || this, this.set = p || y0, this.pr = g || 0, this._next = n, n && (n._prev = this);
  }
  var e = r.prototype;
  return e.modifier = function(s, o, l) {
    this.mSet = this.mSet || this.set, this.set = JE, this.m = s, this.mt = l, this.tween = o;
  }, r;
})();
rr(h0 + "parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse", function(r) {
  return d0[r] = 1;
});
xr.TweenMax = xr.TweenLite = an;
xr.TimelineLite = xr.TimelineMax = er;
Kt = new er({
  sortChildren: !1,
  defaults: Fl,
  autoRemoveChildren: !0,
  id: "root",
  smoothChildTiming: !0
});
_r.stringFilter = O_;
var Xs = [], Nc = {}, eT = [], gv = 0, tT = 0, Ph = function(e) {
  return (Nc[e] || eT).map(function(n) {
    return n();
  });
}, $l = function() {
  var e = Date.now(), n = [];
  e - gv > 2 && (Ph("matchMediaInit"), Xs.forEach(function(s) {
    var o = s.queries, l = s.conditions, u, f, h, p;
    for (f in o)
      u = ni.matchMedia(o[f]).matches, u && (h = 1), u !== l[f] && (l[f] = u, p = 1);
    p && (s.revert(), h && n.push(s));
  }), Ph("matchMediaRevert"), n.forEach(function(s) {
    return s.onMatch(s, function(o) {
      return s.add(null, o);
    });
  }), gv = e, Ph("matchMedia"));
}, H_ = /* @__PURE__ */ (function() {
  function r(n, s) {
    this.selector = s && fp(s), this.data = [], this._r = [], this.isReverted = !1, this.id = tT++, n && this.add(n);
  }
  var e = r.prototype;
  return e.add = function(s, o, l) {
    Jt(s) && (l = o, o = s, s = Jt);
    var u = this, f = function() {
      var p = Yt, g = u.selector, v;
      return p && p !== u && p.data.push(u), l && (u.selector = fp(l)), Yt = u, v = o.apply(u, arguments), Jt(v) && u._r.push(v), Yt = p, u.selector = g, u.isReverted = !1, v;
    };
    return u.last = f, s === Jt ? f(u, function(h) {
      return u.add(null, h);
    }) : s ? u[s] = f : f;
  }, e.ignore = function(s) {
    var o = Yt;
    Yt = null, s(this), Yt = o;
  }, e.getTweens = function() {
    var s = [];
    return this.data.forEach(function(o) {
      return o instanceof r ? s.push.apply(s, o.getTweens()) : o instanceof an && !(o.parent && o.parent.data === "nested") && s.push(o);
    }), s;
  }, e.clear = function() {
    this._r.length = this.data.length = 0;
  }, e.kill = function(s, o) {
    var l = this;
    if (s ? (function() {
      for (var f = l.getTweens(), h = l.data.length, p; h--; )
        p = l.data[h], p.data === "isFlip" && (p.revert(), p.getChildren(!0, !0, !1).forEach(function(g) {
          return f.splice(f.indexOf(g), 1);
        }));
      for (f.map(function(g) {
        return {
          g: g._dur || g._delay || g._sat && !g._sat.vars.immediateRender ? g.globalTime(0) : -1 / 0,
          t: g
        };
      }).sort(function(g, v) {
        return v.g - g.g || -1 / 0;
      }).forEach(function(g) {
        return g.t.revert(s);
      }), h = l.data.length; h--; )
        p = l.data[h], p instanceof er ? p.data !== "nested" && (p.scrollTrigger && p.scrollTrigger.revert(), p.kill()) : !(p instanceof an) && p.revert && p.revert(s);
      l._r.forEach(function(g) {
        return g(s, l);
      }), l.isReverted = !0;
    })() : this.data.forEach(function(f) {
      return f.kill && f.kill();
    }), this.clear(), o) {
      for (var u = Xs.length; u--; )
        Xs[u].id === this.id && Xs.splice(u, 1);
      this._mqs && this._mqs.forEach(function(f) {
        return f.removeListener ? f.removeListener($l) : f.removeEventListener("change", $l);
      }), this._mqs = null;
    }
  }, e.revert = function(s) {
    this.kill(s || {});
  }, r;
})(), nT = /* @__PURE__ */ (function() {
  function r(n) {
    this.contexts = [], this.scope = n, Yt && Yt.data.push(this);
  }
  var e = r.prototype;
  return e.add = function(s, o, l) {
    li(s) || (s = {
      matches: s
    });
    var u = new H_(0, l || this.scope), f = u.conditions = {}, h, p, g;
    Yt && !u.selector && (u.selector = Yt.selector), this.contexts.push(u), o = u.add("onMatch", o), u.queries = s;
    for (p in s)
      p === "all" ? g = 1 : (h = ni.matchMedia(s[p]), h && (Xs.indexOf(u) < 0 && Xs.push(u), (f[p] = h.matches) && (g = 1), h.addListener ? h.addListener($l) : h.addEventListener("change", $l), (u._mqs || (u._mqs = [])).push(h)));
    return g && o(u, function(v) {
      return u.add(null, v);
    }), this;
  }, e.revert = function(s) {
    this.kill(s || {});
  }, e.kill = function(s) {
    this.contexts.forEach(function(o) {
      return o.kill(s, !0);
    });
  }, r;
})(), tf = {
  registerPlugin: function() {
    for (var e = arguments.length, n = new Array(e), s = 0; s < e; s++)
      n[s] = arguments[s];
    n.forEach(function(o) {
      return L_(o);
    });
  },
  timeline: function(e) {
    return new er(e);
  },
  getTweensOf: function(e, n) {
    return Kt.getTweensOf(e, n);
  },
  getProperty: function(e, n, s, o) {
    wn(e) && (e = Fr(e)[0]);
    var l = Ws(e || {}).get, u = s ? x_ : __;
    return s === "native" && (s = ""), e && (n ? u((pr[n] && pr[n].get || l)(e, n, s, o)) : function(f, h, p) {
      return u((pr[f] && pr[f].get || l)(e, f, h, p));
    });
  },
  quickSetter: function(e, n, s) {
    if (e = Fr(e), e.length > 1) {
      var o = e.map(function(g) {
        return or.quickSetter(g, n, s);
      }), l = o.length;
      return function(g) {
        for (var v = l; v--; )
          o[v](g);
      };
    }
    e = e[0] || {};
    var u = pr[n], f = Ws(e), h = f.harness && (f.harness.aliases || {})[n] || n, p = u ? function(g) {
      var v = new u();
      Bo._pt = 0, v.init(e, s ? g + s : g, Bo, 0, [e]), v.render(1, v), Bo._pt && x0(1, Bo);
    } : f.set(e, h);
    return u ? p : function(g) {
      return p(e, h, s ? g + s : g, f, 1);
    };
  },
  quickTo: function(e, n, s) {
    var o, l = or.to(e, wr((o = {}, o[n] = "+=0.1", o.paused = !0, o.stagger = 0, o), s || {})), u = function(h, p, g) {
      return l.resetTo(n, h, p, g);
    };
    return u.tween = l, u;
  },
  isTweening: function(e) {
    return Kt.getTweensOf(e, !0).length > 0;
  },
  defaults: function(e) {
    return e && e.ease && (e.ease = Ys(e.ease, Fl.ease)), fv(Fl, e || {});
  },
  config: function(e) {
    return fv(_r, e || {});
  },
  registerEffect: function(e) {
    var n = e.name, s = e.effect, o = e.plugins, l = e.defaults, u = e.extendTimeline;
    (o || "").split(",").forEach(function(f) {
      return f && !pr[f] && !xr[f] && Nl(n + " effect requires " + f + " plugin.");
    }), bh[n] = function(f, h, p) {
      return s(Fr(f), wr(h || {}, l), p);
    }, u && (er.prototype[n] = function(f, h, p) {
      return this.add(bh[n](f, li(h) ? h : (p = h) && {}, this), p);
    });
  },
  registerEase: function(e, n) {
    bt[e] = Ys(n);
  },
  parseEase: function(e, n) {
    return arguments.length ? Ys(e, n) : bt;
  },
  getById: function(e) {
    return Kt.getById(e);
  },
  exportRoot: function(e, n) {
    e === void 0 && (e = {});
    var s = new er(e), o, l;
    for (s.smoothChildTiming = nr(e.smoothChildTiming), Kt.remove(s), s._dp = 0, s._time = s._tTime = Kt._time, o = Kt._first; o; )
      l = o._next, (n || !(!o._dur && o instanceof an && o.vars.onComplete === o._targets[0])) && ii(s, o, o._start - o._delay), o = l;
    return ii(Kt, s, 0), s;
  },
  context: function(e, n) {
    return e ? new H_(e, n) : Yt;
  },
  matchMedia: function(e) {
    return new nT(e);
  },
  matchMediaRefresh: function() {
    return Xs.forEach(function(e) {
      var n = e.conditions, s, o;
      for (o in n)
        n[o] && (n[o] = !1, s = 1);
      s && e.revert();
    }) || $l();
  },
  addEventListener: function(e, n) {
    var s = Nc[e] || (Nc[e] = []);
    ~s.indexOf(n) || s.push(n);
  },
  removeEventListener: function(e, n) {
    var s = Nc[e], o = s && s.indexOf(n);
    o >= 0 && s.splice(o, 1);
  },
  utils: {
    wrap: LE,
    wrapYoyo: FE,
    distribute: b_,
    random: R_,
    snap: C_,
    normalize: DE,
    getUnit: Fn,
    clamp: CE,
    splitColor: F_,
    toArray: Fr,
    selector: fp,
    mapRange: P_,
    pipe: AE,
    unitize: PE,
    interpolate: NE,
    shuffle: M_
  },
  install: p_,
  effects: bh,
  ticker: gr,
  updateRoot: er.updateRoot,
  plugins: pr,
  globalTimeline: Kt,
  core: {
    PropTween: ir,
    globals: m_,
    Tween: an,
    Timeline: er,
    Animation: zl,
    getCache: Ws,
    _removeLinkedListItem: kf,
    reverting: function() {
      return Tn;
    },
    context: function(e) {
      return e && Yt && (Yt.data.push(e), e._ctx = Yt), Yt;
    },
    suppressOverwrites: function(e) {
      return a0 = e;
    }
  }
};
rr("to,from,fromTo,delayedCall,set,killTweensOf", function(r) {
  return tf[r] = an[r];
});
gr.add(er.updateRoot);
Bo = tf.to({}, {
  duration: 0
});
var rT = function(e, n) {
  for (var s = e._pt; s && s.p !== n && s.op !== n && s.fp !== n; )
    s = s._next;
  return s;
}, iT = function(e, n) {
  var s = e._targets, o, l, u;
  for (o in n)
    for (l = s.length; l--; )
      u = e._ptLookup[l][o], u && (u = u.d) && (u._pt && (u = rT(u, o)), u && u.modifier && u.modifier(n[o], e, s[l], o));
}, Dh = function(e, n) {
  return {
    name: e,
    headless: 1,
    rawVars: 1,
    //don't pre-process function-based values or "random()" strings.
    init: function(o, l, u) {
      u._onInit = function(f) {
        var h, p;
        if (wn(l) && (h = {}, rr(l, function(g) {
          return h[g] = 1;
        }), l = h), n) {
          h = {};
          for (p in l)
            h[p] = n(l[p]);
          l = h;
        }
        iT(f, l);
      };
    }
  };
}, or = tf.registerPlugin({
  name: "attr",
  init: function(e, n, s, o, l) {
    var u, f, h;
    this.tween = s;
    for (u in n)
      h = e.getAttribute(u) || "", f = this.add(e, "setAttribute", (h || 0) + "", n[u], o, l, 0, 0, u), f.op = u, f.b = h, this._props.push(u);
  },
  render: function(e, n) {
    for (var s = n._pt; s; )
      Tn ? s.set(s.t, s.p, s.b, s) : s.r(e, s.d), s = s._next;
  }
}, {
  name: "endArray",
  headless: 1,
  init: function(e, n) {
    for (var s = n.length; s--; )
      this.add(e, s, e[s] || 0, n[s], 0, 0, 0, 0, 0, 1);
  }
}, Dh("roundProps", dp), Dh("modifiers"), Dh("snap", C_)) || tf;
an.version = er.version = or.version = "3.15.1";
h_ = 1;
u0() && la();
bt.Power0;
bt.Power1;
bt.Power2;
bt.Power3;
bt.Power4;
bt.Linear;
bt.Quad;
bt.Cubic;
bt.Quart;
bt.Quint;
bt.Strong;
bt.Elastic;
bt.Back;
bt.SteppedEase;
bt.Bounce;
bt.Sine;
bt.Expo;
bt.Circ;
/*!
 * CSSPlugin 3.15.1
 * https://gsap.com
 *
 * Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/
var vv, rs, Go, w0, zs, yv, S0, sT = function() {
  return typeof window < "u";
}, Pi = {}, Ls = 180 / Math.PI, qo = Math.PI / 180, Co = Math.atan2, _v = 1e8, k0 = /([A-Z])/g, oT = /(left|right|width|margin|padding|x)/i, aT = /[\s,\(]\S/, si = {
  autoAlpha: "opacity,visibility",
  scale: "scaleX,scaleY",
  alpha: "opacity"
}, pp = function(e, n) {
  return n.set(n.t, n.p, Math.round((n.s + n.c * e) * 1e4) / 1e4 + n.u, n);
}, lT = function(e, n) {
  return n.set(n.t, n.p, e === 1 ? n.e : Math.round((n.s + n.c * e) * 1e4) / 1e4 + n.u, n);
}, uT = function(e, n) {
  return n.set(n.t, n.p, e ? Math.round((n.s + n.c * e) * 1e4) / 1e4 + n.u : n.b, n);
}, cT = function(e, n) {
  return n.set(n.t, n.p, e === 1 ? n.e : e ? Math.round((n.s + n.c * e) * 1e4) / 1e4 + n.u : n.b, n);
}, fT = function(e, n) {
  var s = n.s + n.c * e;
  n.set(n.t, n.p, ~~(s + (s < 0 ? -0.5 : 0.5)) + n.u, n);
}, Y_ = function(e, n) {
  return n.set(n.t, n.p, e ? n.e : n.b, n);
}, X_ = function(e, n) {
  return n.set(n.t, n.p, e !== 1 ? n.b : n.e, n);
}, dT = function(e, n, s) {
  return e.style[n] = s;
}, hT = function(e, n, s) {
  return e.style.setProperty(n, s);
}, pT = function(e, n, s) {
  return e._gsap[n] = s;
}, mT = function(e, n, s) {
  return e._gsap.scaleX = e._gsap.scaleY = s;
}, gT = function(e, n, s, o, l) {
  var u = e._gsap;
  u.scaleX = u.scaleY = s, u.renderTransform(l, u);
}, vT = function(e, n, s, o, l) {
  var u = e._gsap;
  u[n] = s, u.renderTransform(l, u);
}, Qt = "transform", sr = Qt + "Origin", yT = function r(e, n) {
  var s = this, o = this.target, l = o.style, u = o._gsap;
  if (e in Pi && l) {
    if (this.tfm = this.tfm || {}, e !== "transform")
      e = si[e] || e, ~e.indexOf(",") ? e.split(",").forEach(function(f) {
        return s.tfm[f] = ki(o, f);
      }) : this.tfm[e] = u.x ? u[e] : ki(o, e), e === sr && (this.tfm.zOrigin = u.zOrigin);
    else
      return si.transform.split(",").forEach(function(f) {
        return r.call(s, f, n);
      });
    if (this.props.indexOf(Qt) >= 0)
      return;
    u.svg && (this.svgo = o.getAttribute("data-svg-origin"), this.props.push(sr, n, "")), e = Qt;
  }
  (l || n) && this.props.push(e, n, l[e]);
}, G_ = function(e) {
  e.translate && (e.removeProperty("translate"), e.removeProperty("scale"), e.removeProperty("rotate"));
}, _T = function() {
  var e = this.props, n = this.target, s = n.style, o = n._gsap, l, u;
  for (l = 0; l < e.length; l += 3)
    e[l + 1] ? e[l + 1] === 2 ? n[e[l]](e[l + 2]) : n[e[l]] = e[l + 2] : e[l + 2] ? s[e[l]] = e[l + 2] : s.removeProperty(e[l].substr(0, 2) === "--" ? e[l] : e[l].replace(k0, "-$1").toLowerCase());
  if (this.tfm) {
    for (u in this.tfm)
      o[u] = this.tfm[u];
    o.svg && (o.renderTransform(), n.setAttribute("data-svg-origin", this.svgo || "")), l = S0(), (!l || !l.isStart) && !s[Qt] && (G_(s), o.zOrigin && s[sr] && (s[sr] += " " + o.zOrigin + "px", o.zOrigin = 0, o.renderTransform()), o.uncache = 1);
  }
}, q_ = function(e, n) {
  var s = {
    target: e,
    props: [],
    revert: _T,
    save: yT
  };
  return e._gsap || or.core.getCache(e), n && e.style && e.nodeType && n.split(",").forEach(function(o) {
    return s.save(o);
  }), s;
}, K_, mp = function(e, n) {
  var s = rs.createElementNS ? rs.createElementNS((n || "http://www.w3.org/1999/xhtml").replace(/^https/, "http"), e) : rs.createElement(e);
  return s && s.style ? s : rs.createElement(e);
}, yr = function r(e, n, s) {
  var o = getComputedStyle(e);
  return o[n] || o.getPropertyValue(n.replace(k0, "-$1").toLowerCase()) || o.getPropertyValue(n) || !s && r(e, ua(n) || n, 1) || "";
}, xv = "O,Moz,ms,Ms,Webkit".split(","), ua = function(e, n, s) {
  var o = n || zs, l = o.style, u = 5;
  if (e in l && !s)
    return e;
  for (e = e.charAt(0).toUpperCase() + e.substr(1); u-- && !(xv[u] + e in l); )
    ;
  return u < 0 ? null : (u === 3 ? "ms" : u >= 0 ? xv[u] : "") + e;
}, gp = function() {
  sT() && window.document && (vv = window, rs = vv.document, Go = rs.documentElement, zs = mp("div") || {
    style: {}
  }, mp("div"), Qt = ua(Qt), sr = Qt + "Origin", zs.style.cssText = "border-width:0;line-height:0;position:absolute;padding:0", K_ = !!ua("perspective"), S0 = or.core.reverting, w0 = 1);
}, wv = function(e) {
  var n = e.ownerSVGElement, s = mp("svg", n && n.getAttribute("xmlns") || "http://www.w3.org/2000/svg"), o = e.cloneNode(!0), l;
  o.style.display = "block", s.appendChild(o), Go.appendChild(s);
  try {
    l = o.getBBox();
  } catch {
  }
  return s.removeChild(o), Go.removeChild(s), l;
}, Sv = function(e, n) {
  for (var s = n.length; s--; )
    if (e.hasAttribute(n[s]))
      return e.getAttribute(n[s]);
}, Q_ = function(e) {
  var n, s;
  try {
    n = e.getBBox();
  } catch {
    n = wv(e), s = 1;
  }
  return n && (n.width || n.height) || s || (n = wv(e)), n && !n.width && !n.x && !n.y ? {
    x: +Sv(e, ["x", "cx", "x1"]) || 0,
    y: +Sv(e, ["y", "cy", "y1"]) || 0,
    width: 0,
    height: 0
  } : n;
}, Z_ = function(e) {
  return !!(e.getCTM && (!e.parentNode || e.ownerSVGElement) && Q_(e));
}, hs = function(e, n) {
  if (n) {
    var s = e.style, o;
    n in Pi && n !== sr && (n = Qt), s.removeProperty ? (o = n.substr(0, 2), (o === "ms" || n.substr(0, 6) === "webkit") && (n = "-" + n), s.removeProperty(o === "--" ? n : n.replace(k0, "-$1").toLowerCase())) : s.removeAttribute(n);
  }
}, is = function(e, n, s, o, l, u) {
  var f = new ir(e._pt, n, s, 0, 1, u ? X_ : Y_);
  return e._pt = f, f.b = o, f.e = l, e._props.push(s), f;
}, kv = {
  deg: 1,
  rad: 1,
  turn: 1
}, xT = {
  grid: 1,
  flex: 1
}, ps = function r(e, n, s, o) {
  var l = parseFloat(s) || 0, u = (s + "").trim().substr((l + "").length) || "px", f = zs.style, h = oT.test(n), p = e.tagName.toLowerCase() === "svg", g = (p ? "client" : "offset") + (h ? "Width" : "Height"), v = 100, _ = o === "px", y = o === "%", E, w, b, L;
  if (o === u || !l || kv[o] || kv[u])
    return l;
  if (u !== "px" && !_ && (l = r(e, n, s, "px")), L = e.getCTM && Z_(e), (y || u === "%") && (Pi[n] || ~n.indexOf("adius")))
    return E = L ? e.getBBox()[h ? "width" : "height"] : e[g], tn(y ? l / E * v : l / 100 * E);
  if (f[h ? "width" : "height"] = v + (_ ? u : o), w = o !== "rem" && ~n.indexOf("adius") || o === "em" && e.appendChild && !p ? e : e.parentNode, L && (w = (e.ownerSVGElement || {}).parentNode), (!w || w === rs || !w.appendChild) && (w = rs.body), b = w._gsap, b && y && b.width && h && b.time === gr.time && !b.uncache)
    return tn(l / b.width * v);
  if (y && (n === "height" || n === "width")) {
    var j = e.style[n];
    e.style[n] = v + o, E = e[g], j ? e.style[n] = j : hs(e, n);
  } else
    (y || u === "%") && !xT[yr(w, "display")] && (f.position = yr(e, "position")), w === e && (f.position = "static"), w.appendChild(zs), E = zs[g], w.removeChild(zs), f.position = "absolute";
  return h && y && (b = Ws(w), b.time = gr.time, b.width = w[g]), tn(_ ? E * l / v : E && l ? v / E * l : 0);
}, ki = function(e, n, s, o) {
  var l;
  return w0 || gp(), n in si && n !== "transform" && (n = si[n], ~n.indexOf(",") && (n = n.split(",")[0])), Pi[n] && n !== "transform" ? (l = Vl(e, o), l = n !== "transformOrigin" ? l[n] : l.svg ? l.origin : rf(yr(e, sr)) + " " + l.zOrigin + "px") : (l = e.style[n], (!l || l === "auto" || o || ~(l + "").indexOf("calc(")) && (l = nf[n] && nf[n](e, n, s) || yr(e, n) || v_(e, n) || (n === "opacity" ? 1 : 0))), s && !~(l + "").trim().indexOf(" ") ? ps(e, n, l, s) + s : l;
}, wT = function(e, n, s, o) {
  if (!s || s === "none") {
    var l = ua(n, e, 1), u = l && yr(e, l, 1);
    u && u !== s ? (n = l, s = u) : n === "borderColor" && (s = yr(e, "borderTopColor"));
  }
  var f = new ir(this._pt, e.style, n, 0, 1, U_), h = 0, p = 0, g, v, _, y, E, w, b, L, j, H, P, R;
  if (f.b = s, f.e = o, s += "", o += "", o.substring(0, 6) === "var(--" && (o = yr(e, o.substring(4, o.indexOf(")")))), o === "auto" && (w = e.style[n], e.style[n] = o, o = yr(e, n) || o, w ? e.style[n] = w : hs(e, n)), g = [s, o], O_(g), s = g[0], o = g[1], _ = s.match($o) || [], R = o.match($o) || [], R.length) {
    for (; v = $o.exec(o); )
      b = v[0], j = o.substring(h, v.index), E ? E = (E + 1) % 5 : (j.substr(-5) === "rgba(" || j.substr(-5) === "hsla(") && (E = 1), b !== (w = _[p++] || "") && (y = parseFloat(w) || 0, P = w.substr((y + "").length), b.charAt(1) === "=" && (b = Xo(y, b) + P), L = parseFloat(b), H = b.substr((L + "").length), h = $o.lastIndex - H.length, H || (H = H || _r.units[n] || P, h === o.length && (o += H, f.e += H)), P !== H && (y = ps(e, n, w, H) || 0), f._pt = {
        _next: f._pt,
        p: j || p === 1 ? j : ",",
        //note: SVG spec allows omission of comma/space when a negative sign is wedged between two numbers, like 2.5-5.3 instead of 2.5,-5.3 but when tweening, the negative value may switch to positive, so we insert the comma just in case.
        s: y,
        c: L - y,
        m: E && E < 4 || n === "zIndex" ? Math.round : 0
      });
    f.c = h < o.length ? o.substring(h, o.length) : "";
  } else
    f.r = n === "display" && o === "none" ? X_ : Y_;
  return d_.test(o) && (f.e = 0), this._pt = f, f;
}, Ev = {
  top: "0%",
  bottom: "100%",
  left: "0%",
  right: "100%",
  center: "50%"
}, ST = function(e) {
  var n = e.split(" "), s = n[0], o = n[1] || "50%";
  return (s === "top" || s === "bottom" || o === "left" || o === "right") && (e = s, s = o, o = e), n[0] = Ev[s] || s, n[1] = Ev[o] || o, n.join(" ");
}, kT = function(e, n) {
  if (n.tween && n.tween._time === n.tween._dur) {
    var s = n.t, o = s.style, l = n.u, u = s._gsap, f, h, p;
    if (l === "all" || l === !0)
      o.cssText = "", h = 1;
    else
      for (l = l.split(","), p = l.length; --p > -1; )
        f = l[p], Pi[f] && (h = 1, f = f === "transformOrigin" ? sr : Qt), hs(s, f);
    h && (hs(s, Qt), u && (u.svg && s.removeAttribute("transform"), o.scale = o.rotate = o.translate = "none", Vl(s, 1), u.uncache = 1, G_(o)));
  }
}, nf = {
  clearProps: function(e, n, s, o, l) {
    if (l.data !== "isFromStart") {
      var u = e._pt = new ir(e._pt, n, s, 0, 0, kT);
      return u.u = o, u.pr = -10, u.tween = l, e._props.push(s), 1;
    }
  }
  /* className feature (about 0.4kb gzipped).
  , className(plugin, target, property, endValue, tween) {
  	let _renderClassName = (ratio, data) => {
  			data.css.render(ratio, data.css);
  			if (!ratio || ratio === 1) {
  				let inline = data.rmv,
  					target = data.t,
  					p;
  				target.setAttribute("class", ratio ? data.e : data.b);
  				for (p in inline) {
  					_removeProperty(target, p);
  				}
  			}
  		},
  		_getAllStyles = (target) => {
  			let styles = {},
  				computed = getComputedStyle(target),
  				p;
  			for (p in computed) {
  				if (isNaN(p) && p !== "cssText" && p !== "length") {
  					styles[p] = computed[p];
  				}
  			}
  			_setDefaults(styles, _parseTransform(target, 1));
  			return styles;
  		},
  		startClassList = target.getAttribute("class"),
  		style = target.style,
  		cssText = style.cssText,
  		cache = target._gsap,
  		classPT = cache.classPT,
  		inlineToRemoveAtEnd = {},
  		data = {t:target, plugin:plugin, rmv:inlineToRemoveAtEnd, b:startClassList, e:(endValue.charAt(1) !== "=") ? endValue : startClassList.replace(new RegExp("(?:\\s|^)" + endValue.substr(2) + "(?![\\w-])"), "") + ((endValue.charAt(0) === "+") ? " " + endValue.substr(2) : "")},
  		changingVars = {},
  		startVars = _getAllStyles(target),
  		transformRelated = /(transform|perspective)/i,
  		endVars, p;
  	if (classPT) {
  		classPT.r(1, classPT.d);
  		_removeLinkedListItem(classPT.d.plugin, classPT, "_pt");
  	}
  	target.setAttribute("class", data.e);
  	endVars = _getAllStyles(target, true);
  	target.setAttribute("class", startClassList);
  	for (p in endVars) {
  		if (endVars[p] !== startVars[p] && !transformRelated.test(p)) {
  			changingVars[p] = endVars[p];
  			if (!style[p] && style[p] !== "0") {
  				inlineToRemoveAtEnd[p] = 1;
  			}
  		}
  	}
  	cache.classPT = plugin._pt = new PropTween(plugin._pt, target, "className", 0, 0, _renderClassName, data, 0, -11);
  	if (style.cssText !== cssText) { //only apply if things change. Otherwise, in cases like a background-image that's pulled dynamically, it could cause a refresh. See https://gsap.com/forums/topic/20368-possible-gsap-bug-switching-classnames-in-chrome/.
  		style.cssText = cssText; //we recorded cssText before we swapped classes and ran _getAllStyles() because in cases when a className tween is overwritten, we remove all the related tweening properties from that class change (otherwise class-specific stuff can't override properties we've directly set on the target's style object due to specificity).
  	}
  	_parseTransform(target, true); //to clear the caching of transforms
  	data.css = new gsap.plugins.css();
  	data.css.init(target, changingVars, tween);
  	plugin._props.push(...data.css._props);
  	return 1;
  }
  */
}, Bl = [1, 0, 0, 1, 0, 0], J_ = {}, ex = function(e) {
  return e === "matrix(1, 0, 0, 1, 0, 0)" || e === "none" || !e;
}, Tv = function(e) {
  var n = yr(e, Qt);
  return ex(n) ? Bl : n.substr(7).match(f_).map(tn);
}, E0 = function(e, n) {
  var s = e._gsap || Ws(e), o = e.style, l = Tv(e), u, f, h, p;
  return s.svg && e.getAttribute("transform") ? (h = e.transform.baseVal.consolidate().matrix, l = [h.a, h.b, h.c, h.d, h.e, h.f], l.join(",") === "1,0,0,1,0,0" ? Bl : l) : (l === Bl && !e.offsetParent && e !== Go && !s.svg && (h = o.display, o.display = "block", u = e.parentNode, (!u || !e.offsetParent && !e.getBoundingClientRect().width) && (p = 1, f = e.nextElementSibling, Go.appendChild(e)), l = Tv(e), h ? o.display = h : hs(e, "display"), p && (f ? u.insertBefore(e, f) : u ? u.appendChild(e) : Go.removeChild(e))), n && l.length > 6 ? [l[0], l[1], l[4], l[5], l[12], l[13]] : l);
}, vp = function(e, n, s, o, l, u) {
  var f = e._gsap, h = l || E0(e, !0), p = f.xOrigin || 0, g = f.yOrigin || 0, v = f.xOffset || 0, _ = f.yOffset || 0, y = h[0], E = h[1], w = h[2], b = h[3], L = h[4], j = h[5], H = n.split(" "), P = parseFloat(H[0]) || 0, R = parseFloat(H[1]) || 0, C, M, F, B;
  s ? h !== Bl && (M = y * b - E * w) && (F = P * (b / M) + R * (-w / M) + (w * j - b * L) / M, B = P * (-E / M) + R * (y / M) - (y * j - E * L) / M, P = F, R = B) : (C = Q_(e), P = C.x + (~H[0].indexOf("%") ? P / 100 * C.width : P), R = C.y + (~(H[1] || H[0]).indexOf("%") ? R / 100 * C.height : R)), o || o !== !1 && f.smooth ? (L = P - p, j = R - g, f.xOffset = v + (L * y + j * w) - L, f.yOffset = _ + (L * E + j * b) - j) : f.xOffset = f.yOffset = 0, f.xOrigin = P, f.yOrigin = R, f.smooth = !!o, f.origin = n, f.originIsAbsolute = !!s, e.style[sr] = "0px 0px", u && (is(u, f, "xOrigin", p, P), is(u, f, "yOrigin", g, R), is(u, f, "xOffset", v, f.xOffset), is(u, f, "yOffset", _, f.yOffset)), e.setAttribute("data-svg-origin", P + " " + R);
}, Vl = function(e, n) {
  var s = e._gsap || new j_(e);
  if ("x" in s && !n && !s.uncache)
    return s;
  var o = e.style, l = s.scaleX < 0, u = "px", f = "deg", h = getComputedStyle(e), p = yr(e, sr) || "0", g, v, _, y, E, w, b, L, j, H, P, R, C, M, F, B, O, z, U, N, I, S, oe, $, te, ie, k, A, K, ge, ce, ne;
  return g = v = _ = w = b = L = j = H = P = 0, y = E = 1, s.svg = !!(e.getCTM && Z_(e)), h.translate && ((h.translate !== "none" || h.scale !== "none" || h.rotate !== "none") && (o[Qt] = (h.translate !== "none" ? "translate3d(" + (h.translate + " 0 0").split(" ").slice(0, 3).join(", ") + ") " : "") + (h.rotate !== "none" ? "rotate(" + h.rotate + ") " : "") + (h.scale !== "none" ? "scale(" + h.scale.split(" ").join(",") + ") " : "") + (h[Qt] !== "none" ? h[Qt] : "")), o.scale = o.rotate = o.translate = "none"), M = E0(e, s.svg), s.svg && (s.uncache ? (te = e.getBBox(), p = s.xOrigin - te.x + "px " + (s.yOrigin - te.y) + "px", $ = "") : $ = !n && e.getAttribute("data-svg-origin"), vp(e, $ || p, !!$ || s.originIsAbsolute, s.smooth !== !1, M)), R = s.xOrigin || 0, C = s.yOrigin || 0, M !== Bl && (z = M[0], U = M[1], N = M[2], I = M[3], g = S = M[4], v = oe = M[5], M.length === 6 ? (y = Math.sqrt(z * z + U * U), E = Math.sqrt(I * I + N * N), w = z || U ? Co(U, z) * Ls : 0, j = N || I ? Co(N, I) * Ls + w : 0, j && (E *= Math.abs(Math.cos(j * qo))), s.svg && (g -= R - (R * z + C * N), v -= C - (R * U + C * I))) : (ne = M[6], ge = M[7], k = M[8], A = M[9], K = M[10], ce = M[11], g = M[12], v = M[13], _ = M[14], F = Co(ne, K), b = F * Ls, F && (B = Math.cos(-F), O = Math.sin(-F), $ = S * B + k * O, te = oe * B + A * O, ie = ne * B + K * O, k = S * -O + k * B, A = oe * -O + A * B, K = ne * -O + K * B, ce = ge * -O + ce * B, S = $, oe = te, ne = ie), F = Co(-N, K), L = F * Ls, F && (B = Math.cos(-F), O = Math.sin(-F), $ = z * B - k * O, te = U * B - A * O, ie = N * B - K * O, ce = I * O + ce * B, z = $, U = te, N = ie), F = Co(U, z), w = F * Ls, F && (B = Math.cos(F), O = Math.sin(F), $ = z * B + U * O, te = S * B + oe * O, U = U * B - z * O, oe = oe * B - S * O, z = $, S = te), b && Math.abs(b) + Math.abs(w) > 359.9 && (b = w = 0, L = 180 - L), y = tn(Math.sqrt(z * z + U * U + N * N)), E = tn(Math.sqrt(oe * oe + ne * ne)), F = Co(S, oe), j = Math.abs(F) > 2e-4 ? F * Ls : 0, P = ce ? 1 / (ce < 0 ? -ce : ce) : 0), s.svg && ($ = e.getAttribute("transform"), s.forceCSS = e.setAttribute("transform", "") || !ex(yr(e, Qt)), $ && e.setAttribute("transform", $))), Math.abs(j) > 90 && Math.abs(j) < 270 && (l ? (y *= -1, j += w <= 0 ? 180 : -180, w += w <= 0 ? 180 : -180) : (E *= -1, j += j <= 0 ? 180 : -180)), n = n || s.uncache, s.x = g - ((s.xPercent = g && (!n && s.xPercent || (Math.round(e.offsetWidth / 2) === Math.round(-g) ? -50 : 0))) ? e.offsetWidth * s.xPercent / 100 : 0) + u, s.y = v - ((s.yPercent = v && (!n && s.yPercent || (Math.round(e.offsetHeight / 2) === Math.round(-v) ? -50 : 0))) ? e.offsetHeight * s.yPercent / 100 : 0) + u, s.z = _ + u, s.scaleX = tn(y), s.scaleY = tn(E), s.rotation = tn(w) + f, s.rotationX = tn(b) + f, s.rotationY = tn(L) + f, s.skewX = j + f, s.skewY = H + f, s.transformPerspective = P + u, (s.zOrigin = parseFloat(p.split(" ")[2]) || !n && s.zOrigin || 0) && (o[sr] = rf(p)), s.xOffset = s.yOffset = 0, s.force3D = _r.force3D, s.renderTransform = s.svg ? TT : K_ ? tx : ET, s.uncache = 0, s;
}, rf = function(e) {
  return (e = e.split(" "))[0] + " " + e[1];
}, Lh = function(e, n, s) {
  var o = Fn(n);
  return tn(parseFloat(n) + parseFloat(ps(e, "x", s + "px", o))) + o;
}, ET = function(e, n) {
  n.z = "0px", n.rotationY = n.rotationX = "0deg", n.force3D = 0, tx(e, n);
}, Ps = "0deg", Ja = "0px", Ds = ") ", tx = function(e, n) {
  var s = n || this, o = s.xPercent, l = s.yPercent, u = s.x, f = s.y, h = s.z, p = s.rotation, g = s.rotationY, v = s.rotationX, _ = s.skewX, y = s.skewY, E = s.scaleX, w = s.scaleY, b = s.transformPerspective, L = s.force3D, j = s.target, H = s.zOrigin, P = "", R = L === "auto" && e && e !== 1 || L === !0;
  if (H && (v !== Ps || g !== Ps)) {
    var C = parseFloat(g) * qo, M = Math.sin(C), F = Math.cos(C), B;
    C = parseFloat(v) * qo, B = Math.cos(C), u = Lh(j, u, M * B * -H), f = Lh(j, f, -Math.sin(C) * -H), h = Lh(j, h, F * B * -H + H);
  }
  b !== Ja && (P += "perspective(" + b + Ds), (o || l) && (P += "translate(" + o + "%, " + l + "%) "), (R || u !== Ja || f !== Ja || h !== Ja) && (P += h !== Ja || R ? "translate3d(" + u + ", " + f + ", " + h + ") " : "translate(" + u + ", " + f + Ds), p !== Ps && (P += "rotate(" + p + Ds), g !== Ps && (P += "rotateY(" + g + Ds), v !== Ps && (P += "rotateX(" + v + Ds), (_ !== Ps || y !== Ps) && (P += "skew(" + _ + ", " + y + Ds), (E !== 1 || w !== 1) && (P += "scale(" + E + ", " + w + Ds), j.style[Qt] = P || "translate(0, 0)";
}, TT = function(e, n) {
  var s = n || this, o = s.xPercent, l = s.yPercent, u = s.x, f = s.y, h = s.rotation, p = s.skewX, g = s.skewY, v = s.scaleX, _ = s.scaleY, y = s.target, E = s.xOrigin, w = s.yOrigin, b = s.xOffset, L = s.yOffset, j = s.forceCSS, H = parseFloat(u), P = parseFloat(f), R, C, M, F, B;
  h = parseFloat(h), p = parseFloat(p), g = parseFloat(g), g && (g = parseFloat(g), p += g, h += g), h || p ? (h *= qo, p *= qo, R = Math.cos(h) * v, C = Math.sin(h) * v, M = Math.sin(h - p) * -_, F = Math.cos(h - p) * _, p && (g *= qo, B = Math.tan(p - g), B = Math.sqrt(1 + B * B), M *= B, F *= B, g && (B = Math.tan(g), B = Math.sqrt(1 + B * B), R *= B, C *= B)), R = tn(R), C = tn(C), M = tn(M), F = tn(F)) : (R = v, F = _, C = M = 0), (H && !~(u + "").indexOf("px") || P && !~(f + "").indexOf("px")) && (H = ps(y, "x", u, "px"), P = ps(y, "y", f, "px")), (E || w || b || L) && (H = tn(H + E - (E * R + w * M) + b), P = tn(P + w - (E * C + w * F) + L)), (o || l) && (B = y.getBBox(), H = tn(H + o / 100 * B.width), P = tn(P + l / 100 * B.height)), B = "matrix(" + R + "," + C + "," + M + "," + F + "," + H + "," + P + ")", y.setAttribute("transform", B), j && (y.style[Qt] = B);
}, MT = function(e, n, s, o, l) {
  var u = 360, f = wn(l), h = parseFloat(l) * (f && ~l.indexOf("rad") ? Ls : 1), p = h - o, g = o + p + "deg", v, _;
  return f && (v = l.split("_")[1], v === "short" && (p %= u, p !== p % (u / 2) && (p += p < 0 ? u : -u)), v === "cw" && p < 0 ? p = (p + u * _v) % u - ~~(p / u) * u : v === "ccw" && p > 0 && (p = (p - u * _v) % u - ~~(p / u) * u)), e._pt = _ = new ir(e._pt, n, s, o, p, lT), _.e = g, _.u = "deg", e._props.push(s), _;
}, Mv = function(e, n) {
  for (var s in n)
    e[s] = n[s];
  return e;
}, bT = function(e, n, s) {
  var o = Mv({}, s._gsap), l = "perspective,force3D,transformOrigin,svgOrigin", u = s.style, f, h, p, g, v, _, y, E;
  o.svg ? (p = s.getAttribute("transform"), s.setAttribute("transform", ""), u[Qt] = n, f = Vl(s, 1), hs(s, Qt), s.setAttribute("transform", p)) : (p = getComputedStyle(s)[Qt], u[Qt] = n, f = Vl(s, 1), u[Qt] = p);
  for (h in Pi)
    p = o[h], g = f[h], p !== g && l.indexOf(h) < 0 && (y = Fn(p), E = Fn(g), v = y !== E ? ps(s, h, p, E) : parseFloat(p), _ = parseFloat(g), e._pt = new ir(e._pt, f, h, v, _ - v, pp), e._pt.u = E || 0, e._props.push(h));
  Mv(f, o);
};
rr("padding,margin,Width,Radius", function(r, e) {
  var n = "Top", s = "Right", o = "Bottom", l = "Left", u = (e < 3 ? [n, s, o, l] : [n + l, n + s, o + s, o + l]).map(function(f) {
    return e < 2 ? r + f : "border" + f + r;
  });
  nf[e > 1 ? "border" + r : r] = function(f, h, p, g, v) {
    var _, y;
    if (arguments.length < 4)
      return _ = u.map(function(E) {
        return ki(f, E, p);
      }), y = _.join(" "), y.split(_[0]).length === 5 ? _[0] : y;
    _ = (g + "").split(" "), y = {}, u.forEach(function(E, w) {
      return y[E] = _[w] = _[w] || _[(w - 1) / 2 | 0];
    }), f.init(h, y, v);
  };
});
var nx = {
  name: "css",
  register: gp,
  targetTest: function(e) {
    return e.style && e.nodeType;
  },
  init: function(e, n, s, o, l) {
    var u = this._props, f = e.style, h = s.vars.startAt, p, g, v, _, y, E, w, b, L, j, H, P, R, C, M, F, B;
    w0 || gp(), this.styles = this.styles || q_(e), F = this.styles.props, this.tween = s;
    for (w in n)
      if (w !== "autoRound" && (g = n[w], !(pr[w] && z_(w, n, s, o, e, l)))) {
        if (y = typeof g, E = nf[w], y === "function" && (g = g.call(s, o, e, l), y = typeof g), y === "string" && ~g.indexOf("random(") && (g = Il(g)), E)
          E(this, e, w, g, s) && (M = 1);
        else if (w.substr(0, 2) === "--")
          p = (getComputedStyle(e).getPropertyValue(w) + "").trim(), g += "", ls.lastIndex = 0, ls.test(p) || (b = Fn(p), L = Fn(g), L ? b !== L && (p = ps(e, w, p, L) + L) : b && (g += b)), this.add(f, "setProperty", p, g, o, l, 0, 0, w), u.push(w), F.push(w, 0, f[w]);
        else if (y !== "undefined") {
          if (h && w in h ? (p = typeof h[w] == "function" ? h[w].call(s, o, e, l) : h[w], wn(p) && ~p.indexOf("random(") && (p = Il(p)), Fn(p + "") || p === "auto" || (p += _r.units[w] || Fn(ki(e, w)) || ""), (p + "").charAt(1) === "=" && (p = ki(e, w))) : p = ki(e, w), _ = parseFloat(p), j = y === "string" && g.charAt(1) === "=" && g.substr(0, 2), j && (g = g.substr(2)), v = parseFloat(g), w in si && (w === "autoAlpha" && (_ === 1 && ki(e, "visibility") === "hidden" && v && (_ = 0), F.push("visibility", 0, f.visibility), is(this, f, "visibility", _ ? "inherit" : "hidden", v ? "inherit" : "hidden", !v)), w !== "scale" && w !== "transform" && (w = si[w], ~w.indexOf(",") && (w = w.split(",")[0]))), H = w in Pi, H) {
            if (this.styles.save(w), B = g, y === "string" && g.substring(0, 6) === "var(--") {
              if (g = yr(e, g.substring(4, g.indexOf(")"))), g.substring(0, 5) === "calc(") {
                var O = e.style.perspective;
                e.style.perspective = g, g = yr(e, "perspective"), O ? e.style.perspective = O : hs(e, "perspective");
              }
              v = parseFloat(g);
            }
            if (P || (R = e._gsap, R.renderTransform && !n.parseTransform || Vl(e, n.parseTransform), C = n.smoothOrigin !== !1 && R.smooth, P = this._pt = new ir(this._pt, f, Qt, 0, 1, R.renderTransform, R, 0, -1), P.dep = 1), w === "scale")
              this._pt = new ir(this._pt, R, "scaleY", R.scaleY, (j ? Xo(R.scaleY, j + v) : v) - R.scaleY || 0, pp), this._pt.u = 0, u.push("scaleY", w), w += "X";
            else if (w === "transformOrigin") {
              F.push(sr, 0, f[sr]), g = ST(g), R.svg ? vp(e, g, 0, C, 0, this) : (L = parseFloat(g.split(" ")[2]) || 0, L !== R.zOrigin && is(this, R, "zOrigin", R.zOrigin, L), is(this, f, w, rf(p), rf(g)));
              continue;
            } else if (w === "svgOrigin") {
              vp(e, g, 1, C, 0, this);
              continue;
            } else if (w in J_) {
              MT(this, R, w, _, j ? Xo(_, j + g) : g);
              continue;
            } else if (w === "smoothOrigin") {
              is(this, R, "smooth", R.smooth, g);
              continue;
            } else if (w === "force3D") {
              R[w] = g;
              continue;
            } else if (w === "transform") {
              bT(this, g, e);
              continue;
            }
          } else w in f || (w = ua(w) || w);
          if (H || (v || v === 0) && (_ || _ === 0) && !aT.test(g) && w in f)
            b = (p + "").substr((_ + "").length), v || (v = 0), L = Fn(g) || (w in _r.units ? _r.units[w] : b), b !== L && (_ = ps(e, w, p, L)), this._pt = new ir(this._pt, H ? R : f, w, _, (j ? Xo(_, j + v) : v) - _, !H && (L === "px" || w === "zIndex") && n.autoRound !== !1 ? fT : pp), this._pt.u = L || 0, H && B !== g ? (this._pt.b = p, this._pt.e = B, this._pt.r = cT) : b !== L && L !== "%" && (this._pt.b = p, this._pt.r = uT);
          else if (w in f)
            wT.call(this, e, w, p, j ? j + g : g);
          else if (w in e)
            this.add(e, w, p || e[w], j ? j + g : g, o, l);
          else if (w !== "parseTransform") {
            f0(w, g);
            continue;
          }
          H || (w in f ? F.push(w, 0, f[w]) : typeof e[w] == "function" ? F.push(w, 2, e[w]()) : F.push(w, 1, p || e[w])), u.push(w);
        }
      }
    M && W_(this);
  },
  render: function(e, n) {
    if (n.tween._time || !S0())
      for (var s = n._pt; s; )
        s.r(e, s.d), s = s._next;
    else
      n.styles.revert();
  },
  get: ki,
  aliases: si,
  getSetter: function(e, n, s) {
    var o = si[n];
    return o && o.indexOf(",") < 0 && (n = o), n in Pi && n !== sr && (e._gsap.x || ki(e, "x")) ? s && yv === s ? n === "scale" ? mT : pT : (yv = s || {}) && (n === "scale" ? gT : vT) : e.style && !l0(e.style[n]) ? dT : ~n.indexOf("-") ? hT : _0(e, n);
  },
  core: {
    _removeProperty: hs,
    _getMatrix: E0
  }
};
or.utils.checkPrefix = ua;
or.core.getStyleSaver = q_;
(function(r, e, n, s) {
  var o = rr(r + "," + e + "," + n, function(l) {
    Pi[l] = 1;
  });
  rr(e, function(l) {
    _r.units[l] = "deg", J_[l] = 1;
  }), si[o[13]] = r + "," + e, rr(s, function(l) {
    var u = l.split(":");
    si[u[1]] = o[u[0]];
  });
})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent", "rotation,rotationX,rotationY,skewX,skewY", "transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective", "0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");
rr("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective", function(r) {
  _r.units[r] = "px";
});
or.registerPlugin(nx);
var _t = or.registerPlugin(nx) || or;
_t.core.Tween;
function CT(r, e) {
  for (var n = 0; n < e.length; n++) {
    var s = e[n];
    s.enumerable = s.enumerable || !1, s.configurable = !0, "value" in s && (s.writable = !0), Object.defineProperty(r, s.key, s);
  }
}
function RT(r, e, n) {
  return e && CT(r.prototype, e), r;
}
/*!
 * Observer 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/
var En, Oc, tr, ss, os, Ko, rx, Fs, Qo, ix, Ti, Wr, sx, ox = function() {
  return En || typeof window < "u" && (En = window.gsap) && En.registerPlugin && En;
}, ax = 1, Vo = [], Et = [], ai = [], _l = Date.now, yp = function(e, n) {
  return n;
}, AT = function() {
  var e = Qo.core, n = e.bridge || {}, s = e._scrollers, o = e._proxies;
  s.push.apply(s, Et), o.push.apply(o, ai), Et = s, ai = o, yp = function(u, f) {
    return n[u](f);
  };
}, us = function(e, n) {
  return ~ai.indexOf(e) && ai[ai.indexOf(e) + 1][n];
}, xl = function(e) {
  return !!~ix.indexOf(e);
}, Bn = function(e, n, s, o, l) {
  return e.addEventListener(n, s, {
    passive: o !== !1,
    capture: !!l
  });
}, $n = function(e, n, s, o) {
  return e.removeEventListener(n, s, !!o);
}, lc = "scrollLeft", uc = "scrollTop", _p = function() {
  return Ti && Ti.isPressed || Et.cache++;
}, sf = function(e, n) {
  var s = function o(l) {
    if (l || l === 0) {
      ax && tr.history.scrollRestoration !== "manual" && (tr.history.scrollRestoration = "manual");
      var u = Ti && Ti.isPressed;
      l = o.v = Math.round(l) || (Ti && Ti.iOS ? 1 : 0), e(l), o.cacheID = Et.cache, u && yp("ss", l);
    } else (n || Et.cache !== o.cacheID || yp("ref")) && (o.cacheID = Et.cache, o.v = e());
    return o.v + o.offset;
  };
  return s.offset = 0, e && s;
}, Yn = {
  s: lc,
  p: "left",
  p2: "Left",
  os: "right",
  os2: "Right",
  d: "width",
  d2: "Width",
  a: "x",
  sc: sf(function(r) {
    return arguments.length ? tr.scrollTo(r, dn.sc()) : tr.pageXOffset || ss[lc] || os[lc] || Ko[lc] || 0;
  })
}, dn = {
  s: uc,
  p: "top",
  p2: "Top",
  os: "bottom",
  os2: "Bottom",
  d: "height",
  d2: "Height",
  a: "y",
  op: Yn,
  sc: sf(function(r) {
    return arguments.length ? tr.scrollTo(Yn.sc(), r) : tr.pageYOffset || ss[uc] || os[uc] || Ko[uc] || 0;
  })
}, Jn = function(e, n) {
  return (n && n._ctx && n._ctx.selector || En.utils.toArray)(e)[0] || (typeof e == "string" && En.config().nullTargetWarn !== !1 ? console.warn("Element not found:", e) : null);
}, PT = function(e, n) {
  for (var s = n.length; s--; )
    if (n[s] === e || n[s].contains(e))
      return !0;
  return !1;
}, ms = function(e, n) {
  var s = n.s, o = n.sc;
  xl(e) && (e = ss.scrollingElement || os);
  var l = Et.indexOf(e), u = o === dn.sc ? 1 : 2;
  !~l && (l = Et.push(e) - 1), Et[l + u] || Bn(e, "scroll", _p);
  var f = Et[l + u], h = f || (Et[l + u] = sf(us(e, s), !0) || (xl(e) ? o : sf(function(p) {
    return arguments.length ? e[s] = p : e[s];
  })));
  return h.target = e, f || (h.smooth = En.getProperty(e, "scrollBehavior") === "smooth"), h;
}, xp = function(e, n, s) {
  var o = e, l = e, u = _l(), f = u, h = n || 50, p = Math.max(500, h * 3), g = function(E, w) {
    var b = _l();
    w || b - u > h ? (l = o, o = E, f = u, u = b) : s ? o += E : o = l + (E - l) / (b - f) * (u - f);
  }, v = function() {
    l = o = s ? 0 : o, f = u = 0;
  }, _ = function(E) {
    var w = f, b = l, L = _l();
    return (E || E === 0) && E !== o && g(E), u === f || L - f > p ? 0 : (o + (s ? b : -b)) / ((s ? L : u) - w) * 1e3;
  };
  return {
    update: g,
    reset: v,
    getVelocity: _
  };
}, el = function(e, n) {
  return n && !e._gsapAllow && e.cancelable !== !1 && e.preventDefault(), e.changedTouches ? e.changedTouches[0] : e;
}, bv = function(e) {
  var n = Math.max.apply(Math, e), s = Math.min.apply(Math, e);
  return Math.abs(n) >= Math.abs(s) ? n : s;
}, lx = function() {
  Qo = En.core.globals().ScrollTrigger, Qo && Qo.core && AT();
}, ux = function(e) {
  return En = e || ox(), !Oc && En && typeof document < "u" && document.body && (tr = window, ss = document, os = ss.documentElement, Ko = ss.body, ix = [tr, ss, os, Ko], En.utils.clamp, sx = En.core.context || function() {
  }, Fs = "onpointerenter" in Ko ? "pointer" : "mouse", rx = nn.isTouch = tr.matchMedia && tr.matchMedia("(hover: none), (pointer: coarse)").matches ? 1 : "ontouchstart" in tr || navigator.maxTouchPoints > 0 || navigator.msMaxTouchPoints > 0 ? 2 : 0, Wr = nn.eventTypes = ("ontouchstart" in os ? "touchstart,touchmove,touchcancel,touchend" : "onpointerdown" in os ? "pointerdown,pointermove,pointercancel,pointerup" : "mousedown,mousemove,mouseup,mouseup").split(","), setTimeout(function() {
    return ax = 0;
  }, 500), Oc = 1), Qo || lx(), Oc;
};
Yn.op = dn;
Et.cache = 0;
var nn = /* @__PURE__ */ (function() {
  function r(n) {
    this.init(n);
  }
  var e = r.prototype;
  return e.init = function(s) {
    Oc || ux(En) || console.warn("Please gsap.registerPlugin(Observer)"), Qo || lx();
    var o = s.tolerance, l = s.dragMinimum, u = s.type, f = s.target, h = s.lineHeight, p = s.debounce, g = s.preventDefault, v = s.onStop, _ = s.onStopDelay, y = s.ignore, E = s.wheelSpeed, w = s.event, b = s.onDragStart, L = s.onDragEnd, j = s.onDrag, H = s.onPress, P = s.onRelease, R = s.onRight, C = s.onLeft, M = s.onUp, F = s.onDown, B = s.onChangeX, O = s.onChangeY, z = s.onChange, U = s.onToggleX, N = s.onToggleY, I = s.onHover, S = s.onHoverEnd, oe = s.onMove, $ = s.ignoreCheck, te = s.isNormalizer, ie = s.onGestureStart, k = s.onGestureEnd, A = s.onWheel, K = s.onEnable, ge = s.onDisable, ce = s.onClick, ne = s.scrollSpeed, Q = s.capture, D = s.allowClicks, W = s.lockAxis, Y = s.onLockAxis;
    this.target = f = Jn(f) || os, this.vars = s, y && (y = En.utils.toArray(y)), o = o || 1e-9, l = l || 0, E = E || 1, ne = ne || 1, u = u || "wheel,touch,pointer", p = p !== !1, h || (h = parseFloat(tr.getComputedStyle(Ko).lineHeight) || 22);
    var q, re, me, ve, fe, de, pe, G = this, Me = 0, X = 0, Z = s.passive || !g && s.passive !== !1, ue = ms(f, Yn), ae = ms(f, dn), le = ue(), _e = ae(), be = ~u.indexOf("touch") && !~u.indexOf("pointer") && Wr[0] === "pointerdown", we = xl(f), Se = f.ownerDocument || ss, Te = [0, 0, 0], Ae = [0, 0, 0], Oe = 0, Ee = function() {
      return Oe = _l();
    }, Re = function(Qe, lt) {
      return (G.event = Qe) && y && PT(Qe.target, y) || lt && be && Qe.pointerType !== "touch" || $ && $(Qe, lt);
    }, ke = function() {
      G._vx.reset(), G._vy.reset(), re.pause(), v && v(G);
    }, Ce = function() {
      var Qe = G.deltaX = bv(Te), lt = G.deltaY = bv(Ae), je = Math.abs(Qe) >= o, Je = Math.abs(lt) >= o;
      z && (je || Je) && z(G, Qe, lt, Te, Ae), je && (R && G.deltaX > 0 && R(G), C && G.deltaX < 0 && C(G), B && B(G), U && G.deltaX < 0 != Me < 0 && U(G), Me = G.deltaX, Te[0] = Te[1] = Te[2] = 0), Je && (F && G.deltaY > 0 && F(G), M && G.deltaY < 0 && M(G), O && O(G), N && G.deltaY < 0 != X < 0 && N(G), X = G.deltaY, Ae[0] = Ae[1] = Ae[2] = 0), (ve || me) && (oe && oe(G), me && (b && me === 1 && b(G), j && j(G), me = 0), ve = !1), de && !(de = !1) && Y && Y(G), fe && (A(G), fe = !1), q = 0;
    }, Ve = function(Qe, lt, je) {
      Te[je] += Qe, Ae[je] += lt, G._vx.update(Qe), G._vy.update(lt), p ? q || (q = requestAnimationFrame(Ce)) : Ce();
    }, Ne = function(Qe, lt) {
      W && !pe && (G.axis = pe = Math.abs(Qe) > Math.abs(lt) ? "x" : "y", de = !0), pe !== "y" && (Te[2] += Qe, G._vx.update(Qe, !0)), pe !== "x" && (Ae[2] += lt, G._vy.update(lt, !0)), p ? q || (q = requestAnimationFrame(Ce)) : Ce();
    }, Ue = function(Qe) {
      if (!Re(Qe, 1)) {
        Qe = el(Qe, g);
        var lt = Qe.clientX, je = Qe.clientY, Je = lt - G.x, qe = je - G.y, rt = G.isDragging;
        G.x = lt, G.y = je, (rt || (Je || qe) && (Math.abs(G.startX - lt) >= l || Math.abs(G.startY - je) >= l)) && (me || (me = rt ? 2 : 1), rt || (G.isDragging = !0), Ne(Je, qe));
      }
    }, He = G.onPress = function(Be) {
      Re(Be, 1) || Be && Be.button || (G.axis = pe = null, re.pause(), G.isPressed = !0, Be = el(Be), Me = X = 0, G.startX = G.x = Be.clientX, G.startY = G.y = Be.clientY, G._vx.reset(), G._vy.reset(), Bn(te ? f : Se, Wr[1], Ue, Z, !0), G.deltaX = G.deltaY = 0, H && H(G));
    }, Pe = G.onRelease = function(Be) {
      if (!Re(Be, 1)) {
        $n(te ? f : Se, Wr[1], Ue, !0);
        var Qe = !isNaN(G.y - G.startY), lt = G.isDragging, je = lt && (Math.abs(G.x - G.startX) > 3 || Math.abs(G.y - G.startY) > 3), Je = el(Be);
        !je && Qe && (G._vx.reset(), G._vy.reset(), g && D && En.delayedCall(0.08, function() {
          if (_l() - Oe > 300 && !Be.defaultPrevented) {
            if (Be.target.click)
              Be.target.click();
            else if (Se.createEvent) {
              var qe = Se.createEvent("MouseEvents");
              qe.initMouseEvent("click", !0, !0, tr, 1, Je.screenX, Je.screenY, Je.clientX, Je.clientY, !1, !1, !1, !1, 0, null), Be.target.dispatchEvent(qe);
            }
          }
        })), G.isDragging = G.isGesturing = G.isPressed = !1, v && lt && !te && re.restart(!0), me && Ce(), L && lt && L(G), P && P(G, je);
      }
    }, $e = function(Qe) {
      return Qe.touches && Qe.touches.length > 1 && (G.isGesturing = !0) && ie(Qe, G.isDragging);
    }, Ie = function() {
      return (G.isGesturing = !1) || k(G);
    }, We = function(Qe) {
      if (!Re(Qe)) {
        var lt = ue(), je = ae();
        Ve((lt - le) * ne, (je - _e) * ne, 1), le = lt, _e = je, v && re.restart(!0);
      }
    }, it = function(Qe) {
      if (!Re(Qe)) {
        Qe = el(Qe, g), A && (fe = !0);
        var lt = (Qe.deltaMode === 1 ? h : Qe.deltaMode === 2 ? tr.innerHeight : 1) * E;
        Ve(Qe.deltaX * lt, Qe.deltaY * lt, 0), v && !te && re.restart(!0);
      }
    }, wt = function(Qe) {
      if (!Re(Qe)) {
        var lt = Qe.clientX, je = Qe.clientY, Je = lt - G.x, qe = je - G.y;
        G.x = lt, G.y = je, ve = !0, v && re.restart(!0), (Je || qe) && Ne(Je, qe);
      }
    }, ot = function(Qe) {
      G.event = Qe, I(G);
    }, Ye = function(Qe) {
      G.event = Qe, S(G);
    }, yt = function(Qe) {
      return Re(Qe) || el(Qe, g) && ce(G);
    };
    re = G._dc = En.delayedCall(_ || 0.25, ke).pause(), G.deltaX = G.deltaY = 0, G._vx = xp(0, 50, !0), G._vy = xp(0, 50, !0), G.scrollX = ue, G.scrollY = ae, G.isDragging = G.isGesturing = G.isPressed = !1, sx(this), G.enable = function(Be) {
      return G.isEnabled || (Bn(we ? Se : f, "scroll", _p), u.indexOf("scroll") >= 0 && Bn(we ? Se : f, "scroll", We, Z, Q), u.indexOf("wheel") >= 0 && Bn(f, "wheel", it, Z, Q), (u.indexOf("touch") >= 0 && rx || u.indexOf("pointer") >= 0) && (Bn(f, Wr[0], He, Z, Q), Bn(Se, Wr[2], Pe), Bn(Se, Wr[3], Pe), D && Bn(f, "click", Ee, !0, !0), ce && Bn(f, "click", yt), ie && Bn(Se, "gesturestart", $e), k && Bn(Se, "gestureend", Ie), I && Bn(f, Fs + "enter", ot), S && Bn(f, Fs + "leave", Ye), oe && Bn(f, Fs + "move", wt)), G.isEnabled = !0, G.isDragging = G.isGesturing = G.isPressed = ve = me = !1, G._vx.reset(), G._vy.reset(), le = ue(), _e = ae(), Be && Be.type && He(Be), K && K(G)), G;
    }, G.disable = function() {
      G.isEnabled && (Vo.filter(function(Be) {
        return Be !== G && xl(Be.target);
      }).length || $n(we ? Se : f, "scroll", _p), G.isPressed && (G._vx.reset(), G._vy.reset(), $n(te ? f : Se, Wr[1], Ue, !0)), $n(we ? Se : f, "scroll", We, Q), $n(f, "wheel", it, Q), $n(f, Wr[0], He, Q), $n(Se, Wr[2], Pe), $n(Se, Wr[3], Pe), $n(f, "click", Ee, !0), $n(f, "click", yt), $n(Se, "gesturestart", $e), $n(Se, "gestureend", Ie), $n(f, Fs + "enter", ot), $n(f, Fs + "leave", Ye), $n(f, Fs + "move", wt), G.isEnabled = G.isPressed = G.isDragging = !1, ge && ge(G));
    }, G.kill = G.revert = function() {
      G.disable();
      var Be = Vo.indexOf(G);
      Be >= 0 && Vo.splice(Be, 1), Ti === G && (Ti = 0);
    }, Vo.push(G), te && xl(f) && (Ti = G), G.enable(w);
  }, RT(r, [{
    key: "velocityX",
    get: function() {
      return this._vx.getVelocity();
    }
  }, {
    key: "velocityY",
    get: function() {
      return this._vy.getVelocity();
    }
  }]), r;
})();
nn.version = "3.15.1";
nn.create = function(r) {
  return new nn(r);
};
nn.register = ux;
nn.getAll = function() {
  return Vo.slice();
};
nn.getById = function(r) {
  return Vo.filter(function(e) {
    return e.vars.id === r;
  })[0];
};
ox() && En.registerPlugin(nn);
/*!
 * ScrollTrigger 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/
var Ze, Io, kt, Ot, mr, Lt, T0, of, Ul, wl, cl, cc, Dn, Mf, wp, Wn, Cv, Rv, jo, cx, Fh, fx, Un, Sp, dx, hx, es, kp, M0, Zo, b0, cs, Ep, Nh, fc = 1, Ln = Date.now, Oh = Ln(), Nr = 0, fl = 0, Av = function(e, n, s) {
  var o = hr(e) && (e.substr(0, 6) === "clamp(" || e.indexOf("max") > -1);
  return s["_" + n + "Clamp"] = o, o ? e.substr(6, e.length - 7) : e;
}, Pv = function(e, n) {
  return n && (!hr(e) || e.substr(0, 6) !== "clamp(") ? "clamp(" + e + ")" : e;
}, DT = function r() {
  return fl && requestAnimationFrame(r);
}, Dv = function() {
  return Mf = 1;
}, Lv = function() {
  return Mf = 0;
}, ri = function(e) {
  return e;
}, dl = function(e) {
  return Math.round(e * 1e5) / 1e5 || 0;
}, px = function() {
  return typeof window < "u";
}, mx = function() {
  return Ze || px() && (Ze = window.gsap) && Ze.registerPlugin && Ze;
}, Js = function(e) {
  return !!~T0.indexOf(e);
}, gx = function(e) {
  return (e === "Height" ? b0 : kt["inner" + e]) || mr["client" + e] || Lt["client" + e];
}, vx = function(e) {
  return us(e, "getBoundingClientRect") || (Js(e) ? function() {
    return Bc.width = kt.innerWidth, Bc.height = b0, Bc;
  } : function() {
    return Ei(e);
  });
}, LT = function(e, n, s) {
  var o = s.d, l = s.d2, u = s.a;
  return (u = us(e, "getBoundingClientRect")) ? function() {
    return u()[o];
  } : function() {
    return (n ? gx(l) : e["client" + l]) || 0;
  };
}, FT = function(e, n) {
  return !n || ~ai.indexOf(e) ? vx(e) : function() {
    return Bc;
  };
}, oi = function(e, n) {
  var s = n.s, o = n.d2, l = n.d, u = n.a;
  return Math.max(0, (s = "scroll" + o) && (u = us(e, s)) ? u() - vx(e)()[l] : Js(e) ? (mr[s] || Lt[s]) - gx(o) : e[s] - e["offset" + o]);
}, dc = function(e, n) {
  for (var s = 0; s < jo.length; s += 3)
    (!n || ~n.indexOf(jo[s + 1])) && e(jo[s], jo[s + 1], jo[s + 2]);
}, hr = function(e) {
  return typeof e == "string";
}, Nn = function(e) {
  return typeof e == "function";
}, hl = function(e) {
  return typeof e == "number";
}, Ns = function(e) {
  return typeof e == "object";
}, tl = function(e, n, s) {
  return e && e.progress(n ? 0 : 1) && s && e.pause();
}, Ro = function(e, n, s) {
  if (e.enabled) {
    var o = e._ctx ? e._ctx.add(function() {
      return n(e, s);
    }) : n(e, s);
    o && o.totalTime && (e.callbackAnimation = o);
  }
}, Ao = Math.abs, yx = "left", _x = "top", C0 = "right", R0 = "bottom", Gs = "width", qs = "height", Sl = "Right", kl = "Left", El = "Top", Tl = "Bottom", on = "padding", Pr = "margin", ca = "Width", A0 = "Height", cn = "px", Dr = function(e) {
  return kt.getComputedStyle(e.nodeType === Node.DOCUMENT_NODE ? e.scrollingElement : e);
}, NT = function(e) {
  var n = Dr(e).position;
  e.style.position = n === "absolute" || n === "fixed" ? n : "relative";
}, Fv = function(e, n) {
  for (var s in n)
    s in e || (e[s] = n[s]);
  return e;
}, Ei = function(e, n) {
  var s = n && Dr(e)[wp] !== "matrix(1, 0, 0, 1, 0, 0)" && Ze.to(e, {
    x: 0,
    y: 0,
    xPercent: 0,
    yPercent: 0,
    rotation: 0,
    rotationX: 0,
    rotationY: 0,
    scale: 1,
    skewX: 0,
    skewY: 0
  }).progress(1), o = e.getBoundingClientRect ? e.getBoundingClientRect() : e.scrollingElement.getBoundingClientRect();
  return s && s.progress(0).kill(), o;
}, af = function(e, n) {
  var s = n.d2;
  return e["offset" + s] || e["client" + s] || 0;
}, xx = function(e) {
  var n = [], s = e.labels, o = e.duration(), l;
  for (l in s)
    n.push(s[l] / o);
  return n;
}, OT = function(e) {
  return function(n) {
    return Ze.utils.snap(xx(e), n);
  };
}, P0 = function(e) {
  var n = Ze.utils.snap(e), s = Array.isArray(e) && e.slice(0).sort(function(o, l) {
    return o - l;
  });
  return s ? function(o, l, u) {
    u === void 0 && (u = 1e-3);
    var f;
    if (!l)
      return n(o);
    if (l > 0) {
      for (o -= u, f = 0; f < s.length; f++)
        if (s[f] >= o)
          return s[f];
      return s[f - 1];
    } else
      for (f = s.length, o += u; f--; )
        if (s[f] <= o)
          return s[f];
    return s[0];
  } : function(o, l, u) {
    u === void 0 && (u = 1e-3);
    var f = n(o);
    return !l || Math.abs(f - o) < u || f - o < 0 == l < 0 ? f : n(l < 0 ? o - e : o + e);
  };
}, IT = function(e) {
  return function(n, s) {
    return P0(xx(e))(n, s.direction);
  };
}, hc = function(e, n, s, o) {
  return s.split(",").forEach(function(l) {
    return e(n, l, o);
  });
}, xn = function(e, n, s, o, l) {
  return e.addEventListener(n, s, {
    passive: !o,
    capture: !!l
  });
}, _n = function(e, n, s, o) {
  return e.removeEventListener(n, s, !!o);
}, pc = function(e, n, s) {
  s = s && s.wheelHandler, s && (e(n, "wheel", s), e(n, "touchmove", s));
}, Nv = {
  startColor: "green",
  endColor: "red",
  indent: 0,
  fontSize: "16px",
  fontWeight: "normal"
}, mc = {
  toggleActions: "play",
  anticipatePin: 0
}, lf = {
  top: 0,
  left: 0,
  center: 0.5,
  bottom: 1,
  right: 1
}, Ic = function(e, n) {
  if (hr(e)) {
    var s = e.indexOf("="), o = ~s ? +(e.charAt(s - 1) + 1) * parseFloat(e.substr(s + 1)) : 0;
    ~s && (e.indexOf("%") > s && (o *= n / 100), e = e.substr(0, s - 1)), e = o + (e in lf ? lf[e] * n : ~e.indexOf("%") ? parseFloat(e) * n / 100 : parseFloat(e) || 0);
  }
  return e;
}, gc = function(e, n, s, o, l, u, f, h) {
  var p = l.startColor, g = l.endColor, v = l.fontSize, _ = l.indent, y = l.fontWeight, E = Ot.createElement("div"), w = Js(s) || us(s, "pinType") === "fixed", b = e.indexOf("scroller") !== -1, L = w ? Lt : s.tagName === "IFRAME" ? s.contentDocument.body : s, j = e.indexOf("start") !== -1, H = j ? p : g, P = "border-color:" + H + ";font-size:" + v + ";color:" + H + ";font-weight:" + y + ";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";
  return P += "position:" + ((b || h) && w ? "fixed;" : "absolute;"), (b || h || !w) && (P += (o === dn ? C0 : R0) + ":" + (u + parseFloat(_)) + "px;"), f && (P += "box-sizing:border-box;text-align:left;width:" + f.offsetWidth + "px;"), E._isStart = j, E.setAttribute("class", "gsap-marker-" + e + (n ? " marker-" + n : "")), E.style.cssText = P, E.innerText = n || n === 0 ? e + "-" + n : e, L.children[0] ? L.insertBefore(E, L.children[0]) : L.appendChild(E), E._offset = E["offset" + o.op.d2], jc(E, 0, o, j), E;
}, jc = function(e, n, s, o) {
  var l = {
    display: "block"
  }, u = s[o ? "os2" : "p2"], f = s[o ? "p2" : "os2"];
  e._isFlipped = o, l[s.a + "Percent"] = o ? -100 : 0, l[s.a] = o ? "1px" : 0, l["border" + u + ca] = 1, l["border" + f + ca] = 0, l[s.p] = n + "px", Ze.set(e, l);
}, St = [], Tp = {}, Wl, Ov = function() {
  return Ln() - Nr > 34 && (Wl || (Wl = requestAnimationFrame(Ci)));
}, Po = function() {
  (!Un || !Un.isPressed || Un.startX > Lt.clientWidth) && (Et.cache++, Un ? Wl || (Wl = requestAnimationFrame(Ci)) : Ci(), Nr || to("scrollStart"), Nr = Ln());
}, Ih = function() {
  hx = kt.innerWidth, dx = kt.innerHeight;
}, pl = function(e) {
  Et.cache++, (e === !0 || !Dn && !fx && !Ot.fullscreenElement && !Ot.webkitFullscreenElement && (!Sp || hx !== kt.innerWidth || Math.abs(kt.innerHeight - dx) > kt.innerHeight * 0.25)) && of.restart(!0);
}, eo = {}, jT = [], wx = function r() {
  return _n(xt, "scrollEnd", r) || $s(!0);
}, to = function(e) {
  return eo[e] && eo[e].map(function(n) {
    return n();
  }) || jT;
}, fr = [], Sx = function(e) {
  for (var n = 0; n < fr.length; n += 5)
    (!e || fr[n + 4] && fr[n + 4].query === e) && (fr[n].style.cssText = fr[n + 1], fr[n].getBBox && fr[n].setAttribute("transform", fr[n + 2] || ""), fr[n + 3].uncache = 1);
}, kx = function() {
  Et.cache++, Et.forEach(function(e) {
    return Nn(e) && (e.rec = e());
  });
}, D0 = function(e, n) {
  var s;
  for (Wn = 0; Wn < St.length; Wn++)
    s = St[Wn], s && (!n || s._ctx === n) && (e ? s.kill(1) : s.revert(!0, !0));
  cs = !0, n && Sx(n), n || to("revert");
}, Ex = function(e, n) {
  Et.cache++, (n || !Hn) && Et.forEach(function(s) {
    return Nn(s) && s.cacheID++ && (s.rec = 0);
  }), hr(e) && (M0 = e, kt.history.scrollRestoration !== e && (kt.history.scrollRestoration = e));
}, Hn, Ks = 0, Iv, zT = function() {
  if (Iv !== Ks) {
    var e = Iv = Ks;
    requestAnimationFrame(function() {
      return e === Ks && $s(!0);
    });
  }
}, Tx = function() {
  Lt.appendChild(Zo), b0 = !Un && Zo.offsetHeight || kt.innerHeight, Lt.removeChild(Zo);
}, jv = function(e) {
  return Ul(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(n) {
    return n.style.display = e ? "none" : "block";
  });
}, $s = function(e, n) {
  if (mr = Ot.documentElement, Lt = Ot.body, T0 = [kt, Ot, mr, Lt], Nr && !e && !cs) {
    xn(xt, "scrollEnd", wx);
    return;
  }
  Tx(), Hn = xt.isRefreshing = !0, cs || kx();
  var s = to("refreshInit");
  cx && xt.sort(), n || D0(), Et.forEach(function(o) {
    Nn(o) && (o.smooth && (o.target.style.scrollBehavior = "auto"), o(0));
  }), St.slice(0).forEach(function(o) {
    return o.refresh();
  }), cs = !1, St.forEach(function(o) {
    if (o._subPinOffset && o.pin) {
      var l = o.vars.horizontal ? "offsetWidth" : "offsetHeight", u = o.pin[l];
      o.revert(!0, 1), o.adjustPinSpacing(o.pin[l] - u), o.refresh();
    }
  }), Ep = 1, jv(!0), St.forEach(function(o) {
    var l = oi(o.scroller, o._dir), u = o.vars.end === "max" || o._endClamp && o.end > l, f = o._startClamp && o.start >= l;
    (u || f) && o.setPositions(f ? l - 1 : o.start, u ? Math.max(f ? l : o.start + 1, l) : o.end, !0);
  }), jv(!1), Ep = 0, s.forEach(function(o) {
    return o && o.render && o.render(-1);
  }), Et.forEach(function(o) {
    Nn(o) && (o.smooth && requestAnimationFrame(function() {
      return o.target.style.scrollBehavior = "smooth";
    }), o.rec && o(o.rec));
  }), Ex(M0, 1), of.pause(), Ks++, Hn = 2, Ci(2), St.forEach(function(o) {
    return Nn(o.vars.onRefresh) && o.vars.onRefresh(o);
  }), Hn = xt.isRefreshing = !1, to("refresh");
}, Mp = 0, zc = 1, Ml, Ci = function(e) {
  if (e === 2 || !Hn && !cs) {
    xt.isUpdating = !0, Ml && Ml.update(0);
    var n = St.length, s = Ln(), o = s - Oh >= 50, l = n && St[0].scroll();
    if (zc = Mp > l ? -1 : 1, Hn || (Mp = l), o && (Nr && !Mf && s - Nr > 200 && (Nr = 0, to("scrollEnd")), cl = Oh, Oh = s), zc < 0) {
      for (Wn = n; Wn-- > 0; )
        St[Wn] && St[Wn].update(0, o);
      zc = 1;
    } else
      for (Wn = 0; Wn < n; Wn++)
        St[Wn] && St[Wn].update(0, o);
    xt.isUpdating = !1;
  }
  Wl = 0;
}, bp = [yx, _x, R0, C0, Pr + Tl, Pr + Sl, Pr + El, Pr + kl, "display", "flexShrink", "float", "zIndex", "gridColumnStart", "gridColumnEnd", "gridRowStart", "gridRowEnd", "gridArea", "justifySelf", "alignSelf", "placeSelf", "order"], $c = bp.concat([Gs, qs, "boxSizing", "max" + ca, "max" + A0, "position", Pr, on, on + El, on + Sl, on + Tl, on + kl]), $T = function(e, n, s) {
  Jo(s);
  var o = e._gsap;
  if (o.spacerIsNative)
    Jo(o.spacerState);
  else if (e._gsap.swappedIn) {
    var l = n.parentNode;
    l && (l.insertBefore(e, n), l.removeChild(n));
  }
  e._gsap.swappedIn = !1;
}, jh = function(e, n, s, o) {
  if (!e._gsap.swappedIn) {
    for (var l = bp.length, u = n.style, f = e.style, h; l--; )
      h = bp[l], u[h] = s[h];
    u.position = s.position === "absolute" ? "absolute" : "relative", s.display === "inline" && (u.display = "inline-block"), f[R0] = f[C0] = "auto", u.flexBasis = s.flexBasis || "auto", u.overflow = "visible", u.boxSizing = "border-box", u[Gs] = af(e, Yn) + cn, u[qs] = af(e, dn) + cn, u[on] = f[Pr] = f[_x] = f[yx] = "0", Jo(o), f[Gs] = f["max" + ca] = s[Gs], f[qs] = f["max" + A0] = s[qs], f[on] = s[on], e.parentNode !== n && (e.parentNode.insertBefore(n, e), n.appendChild(e)), e._gsap.swappedIn = !0;
  }
}, BT = /([A-Z])/g, Jo = function(e) {
  if (e) {
    var n = e.t.style, s = e.length, o = 0, l, u;
    for ((e.t._gsap || Ze.core.getCache(e.t)).uncache = 1; o < s; o += 2)
      u = e[o + 1], l = e[o], u ? n[l] = u : n[l] && n.removeProperty(l.replace(BT, "-$1").toLowerCase());
  }
}, vc = function(e) {
  for (var n = $c.length, s = e.style, o = [], l = 0; l < n; l++)
    o.push($c[l], s[$c[l]]);
  return o.t = e, o;
}, VT = function(e, n, s) {
  for (var o = [], l = e.length, u = s ? 8 : 0, f; u < l; u += 2)
    f = e[u], o.push(f, f in n ? n[f] : e[u + 1]);
  return o.t = e.t, o;
}, Bc = {
  left: 0,
  top: 0
}, zv = function(e, n, s, o, l, u, f, h, p, g, v, _, y, E) {
  Nn(e) && (e = e(h)), hr(e) && e.substr(0, 3) === "max" && (e = _ + (e.charAt(4) === "=" ? Ic("0" + e.substr(3), s) : 0));
  var w = y ? y.time() : 0, b, L, j;
  if (y && y.seek(0), isNaN(e) || (e = +e), hl(e))
    y && (e = Ze.utils.mapRange(y.scrollTrigger.start, y.scrollTrigger.end, 0, _, e)), f && jc(f, s, o, !0);
  else {
    Nn(n) && (n = n(h));
    var H = (e || "0").split(" "), P, R, C, M;
    j = Jn(n, h) || Lt, P = Ei(j) || {}, (!P || !P.left && !P.top) && Dr(j).display === "none" && (M = j.style.display, j.style.display = "block", P = Ei(j), M ? j.style.display = M : j.style.removeProperty("display")), R = Ic(H[0], P[o.d]), C = Ic(H[1] || "0", s), e = P[o.p] - p[o.p] - g + R + l - C, f && jc(f, C, o, s - C < 20 || f._isStart && C > 20), s -= s - C;
  }
  if (E && (h[E] = e || -1e-3, e < 0 && (e = 0)), u) {
    var F = e + s, B = u._isStart;
    b = "scroll" + o.d2, jc(u, F, o, B && F > 20 || !B && (v ? Math.max(Lt[b], mr[b]) : u.parentNode[b]) <= F + 1), v && (p = Ei(f), v && (u.style[o.op.p] = p[o.op.p] - o.op.m - u._offset + cn));
  }
  return y && j && (b = Ei(j), y.seek(_), L = Ei(j), y._caScrollDist = b[o.p] - L[o.p], e = e / y._caScrollDist * _), y && y.seek(w), y ? e : Math.round(e);
}, UT = /(webkit|moz|length|cssText|inset)/i, $v = function(e, n, s, o) {
  if (e.parentNode !== n) {
    var l = e.style, u, f;
    if (n === Lt) {
      e._stOrig = l.cssText, f = Dr(e);
      for (u in f)
        !+u && !UT.test(u) && f[u] && typeof l[u] == "string" && u !== "0" && (l[u] = f[u]);
      l.top = s, l.left = o;
    } else
      l.cssText = e._stOrig;
    Ze.core.getCache(e).uncache = 1, n.appendChild(e);
  }
}, Mx = function(e, n, s) {
  var o = n, l = o;
  return function(u) {
    var f = Math.round(e());
    return f !== o && f !== l && Math.abs(f - o) > 3 && Math.abs(f - l) > 3 && (u = f, s && s()), l = o, o = Math.round(u), o;
  };
}, yc = function(e, n, s) {
  var o = {};
  o[n.p] = "+=" + s, Ze.set(e, o);
}, Bv = function(e, n) {
  var s = ms(e, n), o = "_scroll" + n.p2, l = function u(f, h, p, g, v) {
    var _ = u.tween, y = h.onComplete, E = {};
    p = p || s();
    var w = Mx(s, p, function() {
      _.kill(), u.tween = 0;
    });
    return v = g && v || 0, g = g || f - p, _ && _.kill(), h[o] = f, h.inherit = !1, h.modifiers = E, E[o] = function() {
      return w(p + g * _.ratio + v * _.ratio * _.ratio);
    }, h.onUpdate = function() {
      Et.cache++, u.tween && Ci();
    }, h.onComplete = function() {
      u.tween = 0, y && y.call(_);
    }, _ = u.tween = Ze.to(e, h), _;
  };
  return e[o] = s, s.wheelHandler = function() {
    return l.tween && l.tween.kill() && (l.tween = 0);
  }, xn(e, "wheel", s.wheelHandler), xt.isTouch && xn(e, "touchmove", s.wheelHandler), l;
}, xt = /* @__PURE__ */ (function() {
  function r(n, s) {
    Io || r.register(Ze) || console.warn("Please gsap.registerPlugin(ScrollTrigger)"), kp(this), this.init(n, s);
  }
  var e = r.prototype;
  return e.init = function(s, o) {
    if (this.progress = this.start = 0, this.vars && this.kill(!0, !0), !fl) {
      this.update = this.refresh = this.kill = ri;
      return;
    }
    s = Fv(hr(s) || hl(s) || s.nodeType ? {
      trigger: s
    } : s, mc);
    var l = s, u = l.onUpdate, f = l.toggleClass, h = l.id, p = l.onToggle, g = l.onRefresh, v = l.scrub, _ = l.trigger, y = l.pin, E = l.pinSpacing, w = l.invalidateOnRefresh, b = l.anticipatePin, L = l.onScrubComplete, j = l.onSnapComplete, H = l.once, P = l.snap, R = l.pinReparent, C = l.pinSpacer, M = l.containerAnimation, F = l.fastScrollEnd, B = l.preventOverlaps, O = s.horizontal || s.containerAnimation && s.horizontal !== !1 ? Yn : dn, z = !v && v !== 0, U = Jn(s.scroller || kt), N = Ze.core.getCache(U), I = Js(U), S = ("pinType" in s ? s.pinType : us(U, "pinType") || I && "fixed") === "fixed", oe = [s.onEnter, s.onLeave, s.onEnterBack, s.onLeaveBack], $ = z && s.toggleActions.split(" "), te = "markers" in s ? s.markers : mc.markers, ie = I ? 0 : parseFloat(Dr(U)["border" + O.p2 + ca]) || 0, k = this, A = s.onRefreshInit && function() {
      return s.onRefreshInit(k);
    }, K = LT(U, I, O), ge = FT(U, I), ce = 0, ne = 0, Q = 0, D = ms(U, O), W, Y, q, re, me, ve, fe, de, pe, G, Me, X, Z, ue, ae, le, _e, be, we, Se, Te, Ae, Oe, Ee, Re, ke, Ce, Ve, Ne, Ue, He, Pe, $e, Ie, We, it, wt, ot, Ye;
    if (k._startClamp = k._endClamp = !1, k._dir = O, b *= 45, k.scroller = U, k.scroll = M ? M.time.bind(M) : D, re = D(), cs && D.rec == null && (D.rec = re), k.vars = s, o = o || s.animation, "refreshPriority" in s && (cx = 1, s.refreshPriority === -9999 && (Ml = k)), N.tweenScroll = N.tweenScroll || {
      top: Bv(U, dn),
      left: Bv(U, Yn)
    }, k.tweenTo = W = N.tweenScroll[O.p], k.scrubDuration = function(je) {
      $e = hl(je) && je, $e ? Pe ? Pe.duration(je) : Pe = Ze.to(o, {
        ease: "expo",
        totalProgress: "+=0",
        inherit: !1,
        duration: $e,
        paused: !0,
        onComplete: function() {
          return L && L(k);
        }
      }) : (Pe && Pe.progress(1).kill(), Pe = 0);
    }, o && (o.vars.lazy = !1, o._initted && !k.isReverted || o.vars.immediateRender !== !1 && s.immediateRender !== !1 && o.duration() && o.render(0, !0, !0), k.animation = o.pause(), o.scrollTrigger = k, k.scrubDuration(v), Ue = 0, h || (h = o.vars.id)), P && ((!Ns(P) || P.push) && (P = {
      snapTo: P
    }), "scrollBehavior" in Lt.style && Ze.set(I ? [Lt, mr] : U, {
      scrollBehavior: "auto"
    }), Et.forEach(function(je) {
      return Nn(je) && je.target === (I ? Ot.scrollingElement || mr : U) && (je.smooth = !1);
    }), q = Nn(P.snapTo) ? P.snapTo : P.snapTo === "labels" ? OT(o) : P.snapTo === "labelsDirectional" ? IT(o) : P.directional !== !1 ? function(je, Je) {
      return P0(P.snapTo)(je, Ln() - ne < 500 ? 0 : Je.direction);
    } : Ze.utils.snap(P.snapTo), Ie = P.duration || {
      min: 0.1,
      max: 2
    }, Ie = Ns(Ie) ? wl(Ie.min, Ie.max) : wl(Ie, Ie), We = Ze.delayedCall(P.delay || $e / 2 || 0.1, function() {
      var je = D(), Je = Ln() - ne < 500, qe = W.tween;
      if ((Je || Math.abs(k.getVelocity()) < 10) && !qe && !Mf && ce !== je) {
        var rt = (je - ve) / ue, Ct = o && !z ? o.totalProgress() : rt, vt = Je ? 0 : (Ct - He) / (Ln() - cl) * 1e3 || 0, pt = Ze.utils.clamp(-rt, 1 - rt, Ao(vt / 2) * vt / 0.185), dt = rt + (P.inertia === !1 ? 0 : pt), at, Xe, ht = P, ut = ht.onStart, Tt = ht.onInterrupt, Ft = ht.onComplete;
        if (at = q(dt, k), hl(at) || (at = dt), Xe = Math.max(0, Math.round(ve + at * ue)), je <= fe && je >= ve && Xe !== je) {
          if (qe && !qe._initted && qe.data <= Ao(Xe - je))
            return;
          P.inertia === !1 && (pt = at - rt), W(Xe, {
            duration: Ie(Ao(Math.max(Ao(dt - Ct), Ao(at - Ct)) * 0.185 / vt / 0.05 || 0)),
            ease: P.ease || "power3",
            data: Ao(Xe - je),
            // record the distance so that if another snap tween occurs (conflict) we can prioritize the closest snap.
            onInterrupt: function() {
              return We.restart(!0) && Tt && Ro(k, Tt);
            },
            onComplete: function() {
              k.update(), ce = D(), o && !z && (Pe ? Pe.resetTo("totalProgress", at, o._tTime / o._tDur) : o.progress(at)), Ue = He = o && !z ? o.totalProgress() : k.progress, j && j(k), Ft && Ro(k, Ft);
            }
          }, je, pt * ue, Xe - je - pt * ue), ut && Ro(k, ut, W.tween);
        }
      } else k.isActive && ce !== je && We.restart(!0);
    }).pause()), h && (Tp[h] = k), _ = k.trigger = Jn(_ || y !== !0 && y), Ye = _ && _._gsap && _._gsap.stRevert, Ye && (Ye = Ye(k)), y = y === !0 ? _ : Jn(y), hr(f) && (f = {
      targets: _,
      className: f
    }), y && (E === !1 || E === Pr || (E = !E && y.parentNode && y.parentNode.style && Dr(y.parentNode).display === "flex" ? !1 : on), k.pin = y, Y = Ze.core.getCache(y), Y.spacer ? ae = Y.pinState : (C && (C = Jn(C), C && !C.nodeType && (C = C.current || C.nativeElement), Y.spacerIsNative = !!C, C && (Y.spacerState = vc(C))), Y.spacer = be = C || Ot.createElement("div"), be.classList.add("pin-spacer"), h && be.classList.add("pin-spacer-" + h), Y.pinState = ae = vc(y)), s.force3D !== !1 && Ze.set(y, {
      force3D: !0
    }), k.spacer = be = Y.spacer, Ne = Dr(y), Ee = Ne[E + O.os2], Se = Ze.getProperty(y), Te = Ze.quickSetter(y, O.a, cn), jh(y, be, Ne), _e = vc(y)), te) {
      X = Ns(te) ? Fv(te, Nv) : Nv, G = gc("scroller-start", h, U, O, X, 0), Me = gc("scroller-end", h, U, O, X, 0, G), we = G["offset" + O.op.d2];
      var yt = Jn(us(U, "content") || U);
      de = this.markerStart = gc("start", h, yt, O, X, we, 0, M), pe = this.markerEnd = gc("end", h, yt, O, X, we, 0, M), M && (ot = Ze.quickSetter([de, pe], O.a, cn)), !S && !(ai.length && us(U, "fixedMarkers") === !0) && (NT(I ? Lt : U), Ze.set([G, Me], {
        force3D: !0
      }), ke = Ze.quickSetter(G, O.a, cn), Ve = Ze.quickSetter(Me, O.a, cn));
    }
    if (M) {
      var Be = M.vars.onUpdate, Qe = M.vars.onUpdateParams;
      M.eventCallback("onUpdate", function() {
        k.update(0, 0, 1), Be && Be.apply(M, Qe || []);
      });
    }
    if (k.previous = function() {
      return St[St.indexOf(k) - 1];
    }, k.next = function() {
      return St[St.indexOf(k) + 1];
    }, k.revert = function(je, Je) {
      if (!Je)
        return k.kill(!0);
      var qe = je !== !1 || !k.enabled, rt = Dn;
      qe !== k.isReverted && (qe && (it = Math.max(D(), k.scroll.rec || 0), Q = k.progress, wt = o && o.progress()), de && [de, pe, G, Me].forEach(function(Ct) {
        return Ct.style.display = qe ? "none" : "block";
      }), qe && (Dn = k, k.update(qe)), y && (!R || !k.isActive) && (qe ? $T(y, be, ae) : jh(y, be, Dr(y), Re)), qe || k.update(qe), Dn = rt, k.isReverted = qe);
    }, k.refresh = function(je, Je, qe, rt) {
      if (!((Dn || !k.enabled) && !Je)) {
        if (y && je && Nr) {
          xn(r, "scrollEnd", wx);
          return;
        }
        !Hn && A && A(k), Dn = k, W.tween && !qe && (W.tween.kill(), W.tween = 0), Pe && Pe.pause(), w && o && (o.revert({
          kill: !1
        }).invalidate(), o.getChildren ? o.getChildren(!0, !0, !1).forEach(function(qr) {
          return qr.vars.immediateRender && qr.render(0, !0, !0);
        }) : o.vars.immediateRender && o.render(0, !0, !0)), k.isReverted || k.revert(!0, !0), k._subPinOffset = !1;
        var Ct = K(), vt = ge(), pt = M ? M.duration() : oi(U, O), dt = ue <= 0.01 || !ue, at = 0, Xe = rt || 0, ht = Ns(qe) ? qe.end : s.end, ut = s.endTrigger || _, Tt = Ns(qe) ? qe.start : s.start || (s.start === 0 || !_ ? 0 : y ? "0 0" : "0 100%"), Ft = k.pinnedContainer = s.pinnedContainer && Jn(s.pinnedContainer, k), $t = _ && Math.max(0, St.indexOf(k)) || 0, At = $t, It, Pt, pn, Mn, gt, jt, rn, Yr, Xr, Sr, bn, Gr, In;
        for (te && Ns(qe) && (Gr = Ze.getProperty(G, O.p), In = Ze.getProperty(Me, O.p)); At-- > 0; )
          jt = St[At], jt.end || jt.refresh(0, 1) || (Dn = k), rn = jt.pin, rn && (rn === _ || rn === y || rn === Ft) && !jt.isReverted && (Sr || (Sr = []), Sr.unshift(jt), jt.revert(!0, !0)), jt !== St[At] && ($t--, At--);
        for (Nn(Tt) && (Tt = Tt(k)), Tt = Av(Tt, "start", k), ve = zv(Tt, _, Ct, O, D(), de, G, k, vt, ie, S, pt, M, k._startClamp && "_startClamp") || (y ? -1e-3 : 0), Nn(ht) && (ht = ht(k)), hr(ht) && !ht.indexOf("+=") && (~ht.indexOf(" ") ? ht = (hr(Tt) ? Tt.split(" ")[0] : "") + ht : (at = Ic(ht.substr(2), Ct), ht = hr(Tt) ? Tt : (M ? Ze.utils.mapRange(0, M.duration(), M.scrollTrigger.start, M.scrollTrigger.end, ve) : ve) + at, ut = _)), ht = Av(ht, "end", k), fe = Math.max(ve, zv(ht || (ut ? "100% 0" : pt), ut, Ct, O, D() + at, pe, Me, k, vt, ie, S, pt, M, k._endClamp && "_endClamp")) || -1e-3, at = 0, At = $t; At--; )
          jt = St[At] || {}, rn = jt.pin, rn && jt.start - jt._pinPush <= ve && !M && jt.end > 0 && (It = jt.end - (k._startClamp ? Math.max(0, jt.start) : jt.start), (rn === _ && jt.start - jt._pinPush < ve || rn === Ft) && isNaN(Tt) && (at += It * (1 - jt.progress)), rn === y && (Xe += It));
        if (ve += at, fe += at, k._startClamp && (k._startClamp += at), k._endClamp && !Hn && (k._endClamp = fe || -1e-3, fe = Math.min(fe, oi(U, O))), ue = fe - ve || (ve -= 0.01) && 1e-3, dt && (Q = Ze.utils.clamp(0, 1, Ze.utils.normalize(ve, fe, it))), k._pinPush = Xe, de && at && (It = {}, It[O.a] = "+=" + at, Ft && (It[O.p] = "-=" + D()), Ze.set([de, pe], It)), y && !(Ep && k.end >= oi(U, O)))
          It = Dr(y), Mn = O === dn, pn = D(), Ae = parseFloat(Se(O.a)) + Xe, !pt && fe > 1 && (bn = (I ? Ot.scrollingElement || mr : U).style, bn = {
            style: bn,
            value: bn["overflow" + O.a.toUpperCase()]
          }, I && Dr(Lt)["overflow" + O.a.toUpperCase()] !== "scroll" && (bn.style["overflow" + O.a.toUpperCase()] = "scroll")), jh(y, be, It), _e = vc(y), Pt = Ei(y, !0), Yr = S && ms(U, Mn ? Yn : dn)(), E ? (Re = [E + O.os2, ue + Xe + cn], Re.t = be, At = E === on ? af(y, O) + ue + Xe : 0, At && (Re.push(O.d, At + cn), be.style.flexBasis !== "auto" && (be.style.flexBasis = At + cn)), Jo(Re), Ft && St.forEach(function(qr) {
            qr.pin === Ft && qr.vars.pinSpacing !== !1 && (qr._subPinOffset = !0);
          }), S && D(it)) : (At = af(y, O), At && be.style.flexBasis !== "auto" && (be.style.flexBasis = At + cn)), S && (gt = {
            top: Pt.top + (Mn ? pn - ve : Yr) + cn,
            left: Pt.left + (Mn ? Yr : pn - ve) + cn,
            boxSizing: "border-box",
            position: "fixed"
          }, gt[Gs] = gt["max" + ca] = Math.ceil(Pt.width) + cn, gt[qs] = gt["max" + A0] = Math.ceil(Pt.height) + cn, gt[Pr] = gt[Pr + El] = gt[Pr + Sl] = gt[Pr + Tl] = gt[Pr + kl] = "0", gt[on] = It[on], gt[on + El] = It[on + El], gt[on + Sl] = It[on + Sl], gt[on + Tl] = It[on + Tl], gt[on + kl] = It[on + kl], le = VT(ae, gt, R), Hn && D(0)), o ? (Xr = o._initted, Fh(1), o.render(o.duration(), !0, !0), Oe = Se(O.a) - Ae + ue + Xe, Ce = Math.abs(ue - Oe) > 1, S && Ce && le.splice(le.length - 2, 2), o.render(0, !0, !0), Xr || o.invalidate(!0), o.parent || o.totalTime(o.totalTime()), Fh(0)) : Oe = ue, bn && (bn.value ? bn.style["overflow" + O.a.toUpperCase()] = bn.value : bn.style.removeProperty("overflow-" + O.a));
        else if (_ && D() && !M)
          for (Pt = _.parentNode; Pt && Pt !== Lt; )
            Pt._pinOffset && (ve -= Pt._pinOffset, fe -= Pt._pinOffset), Pt = Pt.parentNode;
        Sr && Sr.forEach(function(qr) {
          return qr.revert(!1, !0);
        }), k.start = ve, k.end = fe, re = me = Hn ? it : D(), !M && !Hn && !cs && (re < it && D(it), k.scroll.rec = 0), k.revert(!1, !0), ne = Ln(), We && (ce = -1, We.restart(!0)), Dn = 0, o && z && (o._initted || wt) && o.progress() !== wt && o.progress(wt || 0, !0).render(o.time(), !0, !0), (dt || Q !== k.progress || M || w || o && !o._initted) && (o && !z && (o._initted || Q || o.vars.immediateRender !== !1) && o.totalProgress(M && ve < -1e-3 && !Q ? Ze.utils.normalize(ve, fe, 0) : Q, !0), k.progress = dt || (re - ve) / ue === Q ? 0 : Q), y && E && (be._pinOffset = Math.round(k.progress * Oe)), Pe && Pe.invalidate(), isNaN(Gr) || (Gr -= Ze.getProperty(G, O.p), In -= Ze.getProperty(Me, O.p), yc(G, O, Gr), yc(de, O, Gr - (rt || 0)), yc(Me, O, In), yc(pe, O, In - (rt || 0))), dt && !Hn && k.update(), g && !Hn && !Z && (Z = !0, g(k), Z = !1);
      }
    }, k.getVelocity = function() {
      return (D() - me) / (Ln() - cl) * 1e3 || 0;
    }, k.endAnimation = function() {
      tl(k.callbackAnimation), o && (Pe ? Pe.progress(1) : o.paused() ? z || tl(o, k.direction < 0, 1) : tl(o, o.reversed()));
    }, k.labelToScroll = function(je) {
      return o && o.labels && (ve || k.refresh() || ve) + o.labels[je] / o.duration() * ue || 0;
    }, k.getTrailing = function(je) {
      var Je = St.indexOf(k), qe = k.direction > 0 ? St.slice(0, Je).reverse() : St.slice(Je + 1);
      return (hr(je) ? qe.filter(function(rt) {
        return rt.vars.preventOverlaps === je;
      }) : qe).filter(function(rt) {
        return k.direction > 0 ? rt.end <= ve : rt.start >= fe;
      });
    }, k.update = function(je, Je, qe) {
      if (!(M && !qe && !je)) {
        var rt = Hn === !0 ? it : k.scroll(), Ct = je ? 0 : (rt - ve) / ue, vt = Ct < 0 ? 0 : Ct > 1 ? 1 : Ct || 0, pt = k.progress, dt, at, Xe, ht, ut, Tt, Ft, $t;
        if (Je && (me = re, re = M ? D() : rt, P && (He = Ue, Ue = o && !z ? o.totalProgress() : vt)), b && y && !Dn && !fc && Nr && (!vt && ve < rt + (rt - me) / (Ln() - cl) * b ? vt = 1e-4 : vt === 1 && fe > rt + (rt - me) / (Ln() - cl) * b && (vt = 0.9999)), vt !== pt && k.enabled) {
          if (dt = k.isActive = !!vt && vt < 1, at = !!pt && pt < 1, Tt = dt !== at, ut = Tt || !!vt != !!pt, k.direction = vt > pt ? 1 : -1, k.progress = vt, ut && !Dn && (Xe = vt && !pt ? 0 : vt === 1 ? 1 : pt === 1 ? 2 : 3, z && (ht = !Tt && $[Xe + 1] !== "none" && $[Xe + 1] || $[Xe], $t = o && (ht === "complete" || ht === "reset" || ht in o))), B && (Tt || $t) && ($t || v || !o) && (Nn(B) ? B(k) : k.getTrailing(B).forEach(function(pn) {
            return pn.endAnimation();
          })), z || (Pe && !Dn && !fc ? (Pe._dp._time - Pe._start !== Pe._time && Pe.render(Pe._dp._time - Pe._start), Pe.resetTo ? Pe.resetTo("totalProgress", vt, o._tTime / o._tDur) : (Pe.vars.totalProgress = vt, Pe.invalidate().restart())) : o && o.totalProgress(vt, !!(Dn && (ne || je)))), y) {
            if (je && E && (be.style[E + O.os2] = Ee), !S)
              Te(dl(Ae + Oe * vt));
            else if (ut) {
              if (Ft = !je && vt > pt && fe + 1 > rt && rt + 1 >= oi(U, O), R)
                if (!je && (dt || Ft)) {
                  var At = Ei(y, !0), It = rt - ve;
                  $v(y, Lt, At.top + (O === dn ? It : 0) + cn, At.left + (O === dn ? 0 : It) + cn);
                } else
                  $v(y, be);
              Jo(dt || Ft ? le : _e), Ce && vt < 1 && dt || Te(Ae + (vt === 1 && !Ft ? Oe : 0));
            }
          }
          P && !W.tween && !Dn && !fc && We.restart(!0), f && (Tt || H && vt && (vt < 1 || !Nh)) && Ul(f.targets).forEach(function(pn) {
            return pn.classList[dt || H ? "add" : "remove"](f.className);
          }), u && !z && !je && u(k), ut && !Dn ? (z && ($t && (ht === "complete" ? o.pause().totalProgress(1) : ht === "reset" ? o.restart(!0).pause() : ht === "restart" ? o.restart(!0) : o[ht]()), u && u(k)), (Tt || !Nh) && (p && Tt && Ro(k, p), oe[Xe] && Ro(k, oe[Xe]), H && (vt === 1 ? k.kill(!1, 1) : oe[Xe] = 0), Tt || (Xe = vt === 1 ? 1 : 3, oe[Xe] && Ro(k, oe[Xe]))), F && !dt && Math.abs(k.getVelocity()) > (hl(F) ? F : 2500) && (tl(k.callbackAnimation), Pe ? Pe.progress(1) : tl(o, ht === "reverse" ? 1 : !vt, 1))) : z && u && !Dn && u(k);
        }
        if (Ve) {
          var Pt = M ? rt / M.duration() * (M._caScrollDist || 0) : rt;
          ke(Pt + (G._isFlipped ? 1 : 0)), Ve(Pt);
        }
        ot && ot(-rt / M.duration() * (M._caScrollDist || 0));
      }
    }, k.enable = function(je, Je) {
      k.enabled || (k.enabled = !0, xn(U, "resize", pl), I || xn(U, "scroll", Po), A && xn(r, "refreshInit", A), je !== !1 && (k.progress = Q = 0, re = me = ce = D()), Je !== !1 && k.refresh());
    }, k.getTween = function(je) {
      return je && W ? W.tween : Pe;
    }, k.setPositions = function(je, Je, qe, rt) {
      if (M) {
        var Ct = M.scrollTrigger, vt = M.duration(), pt = Ct.end - Ct.start;
        je = Ct.start + pt * je / vt, Je = Ct.start + pt * Je / vt;
      }
      k.refresh(!1, !1, {
        start: Pv(je, qe && !!k._startClamp),
        end: Pv(Je, qe && !!k._endClamp)
      }, rt), k.update();
    }, k.adjustPinSpacing = function(je) {
      if (Re && je) {
        var Je = Re.indexOf(O.d) + 1;
        Re[Je] = parseFloat(Re[Je]) + je + cn, Re[1] = parseFloat(Re[1]) + je + cn, Jo(Re);
      }
    }, k.disable = function(je, Je) {
      if (je !== !1 && k.revert(!0, !0), k.enabled && (k.enabled = k.isActive = !1, Je || Pe && Pe.pause(), it = 0, Y && (Y.uncache = 1), A && _n(r, "refreshInit", A), We && (We.pause(), W.tween && W.tween.kill() && (W.tween = 0)), !I)) {
        for (var qe = St.length; qe--; )
          if (St[qe].scroller === U && St[qe] !== k)
            return;
        _n(U, "resize", pl), I || _n(U, "scroll", Po);
      }
    }, k.kill = function(je, Je) {
      k.disable(je, Je), Pe && !Je && Pe.kill(), h && delete Tp[h];
      var qe = St.indexOf(k);
      qe >= 0 && St.splice(qe, 1), qe === Wn && zc > 0 && Wn--, qe = 0, St.forEach(function(rt) {
        return rt.scroller === k.scroller && (qe = 1);
      }), qe || Hn || cs || (k.scroll.rec = 0), o && (o.scrollTrigger = null, je && o.revert({
        kill: !1
      }), Je || o.kill()), de && [de, pe, G, Me].forEach(function(rt) {
        return rt.parentNode && rt.parentNode.removeChild(rt);
      }), Ml === k && (Ml = 0), y && (Y && (Y.uncache = 1), qe = 0, St.forEach(function(rt) {
        return rt.pin === y && qe++;
      }), qe || (Y.spacer = 0)), s.onKill && s.onKill(k);
    }, St.push(k), k.enable(!1, !1), Ye && Ye(k), o && o.add && !ue) {
      var lt = k.update;
      k.update = function() {
        k.update = lt, Et.cache++, ve || fe || k.refresh();
      }, Ze.delayedCall(0.01, k.update), ue = 0.01, ve = fe = 0;
    } else
      k.refresh();
    y && zT();
  }, r.register = function(s) {
    return Io || (Ze = s || mx(), px() && window.document && r.enable(), Io = fl), Io;
  }, r.defaults = function(s) {
    if (s)
      for (var o in s)
        mc[o] = s[o];
    return mc;
  }, r.disable = function(s, o) {
    fl = 0, St.forEach(function(u) {
      return u[o ? "kill" : "disable"](s);
    }), _n(kt, "wheel", Po), _n(Ot, "scroll", Po), clearInterval(cc), _n(Ot, "touchcancel", ri), _n(Lt, "touchstart", ri), hc(_n, Ot, "pointerdown,touchstart,mousedown", Dv), hc(_n, Ot, "pointerup,touchend,mouseup", Lv), of.kill(), dc(_n);
    for (var l = 0; l < Et.length; l += 3)
      pc(_n, Et[l], Et[l + 1]), pc(_n, Et[l], Et[l + 2]);
  }, r.enable = function() {
    if (kt = window, Ot = document, mr = Ot.documentElement, Lt = Ot.body, Ze) {
      if (Ul = Ze.utils.toArray, wl = Ze.utils.clamp, kp = Ze.core.context || ri, Fh = Ze.core.suppressOverwrites || ri, M0 = kt.history.scrollRestoration || "auto", Mp = kt.pageYOffset || 0, Ze.core.globals("ScrollTrigger", r), Lt) {
        fl = 1, Zo = document.createElement("div"), Zo.style.height = "100vh", Zo.style.position = "absolute", Tx(), DT(), nn.register(Ze), r.isTouch = nn.isTouch, es = nn.isTouch && /(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent), Sp = nn.isTouch === 1, xn(kt, "wheel", Po), T0 = [kt, Ot, mr, Lt], Ze.matchMedia ? (r.matchMedia = function(g) {
          var v = Ze.matchMedia(), _;
          for (_ in g)
            v.add(_, g[_]);
          return v;
        }, Ze.addEventListener("matchMediaInit", function() {
          kx(), D0();
        }), Ze.addEventListener("matchMediaRevert", function() {
          return Sx();
        }), Ze.addEventListener("matchMedia", function() {
          $s(0, 1), to("matchMedia");
        }), Ze.matchMedia().add("(orientation: portrait)", function() {
          return Ih(), Ih;
        })) : console.warn("Requires GSAP 3.11.0 or later"), Ih(), xn(Ot, "scroll", Po);
        var s = Lt.hasAttribute("style"), o = Lt.style, l = o.borderTopStyle, u = Ze.core.Animation.prototype, f, h;
        for (u.revert || Object.defineProperty(u, "revert", {
          value: function() {
            return this.time(-0.01, !0);
          }
        }), o.borderTopStyle = "solid", f = Ei(Lt), dn.m = Math.round(f.top + dn.sc()) || 0, Yn.m = Math.round(f.left + Yn.sc()) || 0, l ? o.borderTopStyle = l : o.removeProperty("border-top-style"), s || (Lt.setAttribute("style", ""), Lt.removeAttribute("style")), cc = setInterval(Ov, 250), Ze.delayedCall(0.5, function() {
          return fc = 0;
        }), xn(Ot, "touchcancel", ri), xn(Lt, "touchstart", ri), hc(xn, Ot, "pointerdown,touchstart,mousedown", Dv), hc(xn, Ot, "pointerup,touchend,mouseup", Lv), wp = Ze.utils.checkPrefix("transform"), $c.push(wp), Io = Ln(), of = Ze.delayedCall(0.2, $s).pause(), jo = [Ot, "visibilitychange", function() {
          var g = kt.innerWidth, v = kt.innerHeight;
          Ot.hidden ? (Cv = g, Rv = v) : (Cv !== g || Rv !== v) && pl();
        }, Ot, "DOMContentLoaded", $s, kt, "load", $s, kt, "resize", pl], dc(xn), St.forEach(function(g) {
          return g.enable(0, 1);
        }), h = 0; h < Et.length; h += 3)
          pc(_n, Et[h], Et[h + 1]), pc(_n, Et[h], Et[h + 2]);
      } else if (Ot) {
        var p = function g() {
          r.enable(), Ot.removeEventListener("DOMContentLoaded", g);
        };
        Ot.addEventListener("DOMContentLoaded", p);
      }
    }
  }, r.config = function(s) {
    "limitCallbacks" in s && (Nh = !!s.limitCallbacks);
    var o = s.syncInterval;
    o && clearInterval(cc) || (cc = o) && setInterval(Ov, o), "ignoreMobileResize" in s && (Sp = r.isTouch === 1 && s.ignoreMobileResize), "autoRefreshEvents" in s && (dc(_n) || dc(xn, s.autoRefreshEvents || "none"), fx = (s.autoRefreshEvents + "").indexOf("resize") === -1);
  }, r.scrollerProxy = function(s, o) {
    var l = Jn(s), u = Et.indexOf(l), f = Js(l);
    ~u && Et.splice(u, f ? 6 : 2), o && (f ? ai.unshift(kt, o, Lt, o, mr, o) : ai.unshift(l, o));
  }, r.clearMatchMedia = function(s) {
    St.forEach(function(o) {
      return o._ctx && o._ctx.query === s && o._ctx.kill(!0, !0);
    });
  }, r.isInViewport = function(s, o, l) {
    var u = (hr(s) ? Jn(s) : s).getBoundingClientRect(), f = u[l ? Gs : qs] * o || 0;
    return l ? u.right - f > 0 && u.left + f < kt.innerWidth : u.bottom - f > 0 && u.top + f < kt.innerHeight;
  }, r.positionInViewport = function(s, o, l) {
    hr(s) && (s = Jn(s));
    var u = s.getBoundingClientRect(), f = u[l ? Gs : qs], h = o == null ? f / 2 : o in lf ? lf[o] * f : ~o.indexOf("%") ? parseFloat(o) * f / 100 : parseFloat(o) || 0;
    return l ? (u.left + h) / kt.innerWidth : (u.top + h) / kt.innerHeight;
  }, r.killAll = function(s) {
    if (St.slice(0).forEach(function(l) {
      return l.vars.id !== "ScrollSmoother" && l.kill();
    }), s !== !0) {
      var o = eo.killAll || [];
      eo = {}, o.forEach(function(l) {
        return l();
      });
    }
  }, r;
})();
xt.version = "3.15.1";
xt.saveStyles = function(r) {
  return r ? Ul(r).forEach(function(e) {
    if (e && e.style) {
      var n = fr.indexOf(e);
      n >= 0 && fr.splice(n, 5), fr.push(e, e.style.cssText, e.getBBox && e.getAttribute("transform"), Ze.core.getCache(e), kp());
    }
  }) : fr;
};
xt.revert = function(r, e) {
  return D0(!r, e);
};
xt.create = function(r, e) {
  return new xt(r, e);
};
xt.refresh = function(r) {
  return r ? pl(!0) : (Io || xt.register()) && $s(!0);
};
xt.update = function(r) {
  return ++Et.cache && Ci(r === !0 ? 2 : 0);
};
xt.clearScrollMemory = Ex;
xt.maxScroll = function(r, e) {
  return oi(r, e ? Yn : dn);
};
xt.getScrollFunc = function(r, e) {
  return ms(Jn(r), e ? Yn : dn);
};
xt.getById = function(r) {
  return Tp[r];
};
xt.getAll = function() {
  return St.filter(function(r) {
    return r.vars.id !== "ScrollSmoother";
  });
};
xt.isScrolling = function() {
  return !!Nr;
};
xt.snapDirectional = P0;
xt.addEventListener = function(r, e) {
  var n = eo[r] || (eo[r] = []);
  ~n.indexOf(e) || n.push(e);
};
xt.removeEventListener = function(r, e) {
  var n = eo[r], s = n && n.indexOf(e);
  s >= 0 && n.splice(s, 1);
};
xt.batch = function(r, e) {
  var n = [], s = {}, o = e.interval || 0.016, l = e.batchMax || 1e9, u = function(p, g) {
    var v = [], _ = [], y = Ze.delayedCall(o, function() {
      g(v, _), v = [], _ = [];
    }).pause();
    return function(E) {
      v.length || y.restart(!0), v.push(E.trigger), _.push(E), l <= v.length && y.progress(1);
    };
  }, f;
  for (f in e)
    s[f] = f.substr(0, 2) === "on" && Nn(e[f]) && f !== "onRefreshInit" ? u(f, e[f]) : e[f];
  return Nn(l) && (l = l(), xn(xt, "refresh", function() {
    return l = e.batchMax();
  })), Ul(r).forEach(function(h) {
    var p = {};
    for (f in s)
      p[f] = s[f];
    p.trigger = h, n.push(xt.create(p));
  }), n;
};
var Vv = function(e, n, s, o) {
  return n > o ? e(o) : n < 0 && e(0), s > o ? (o - n) / (s - n) : s < 0 ? n / (n - s) : 1;
}, zh = function r(e, n) {
  n === !0 ? e.style.removeProperty("touch-action") : e.style.touchAction = n === !0 ? "auto" : n ? "pan-" + n + (nn.isTouch ? " pinch-zoom" : "") : "none", e === mr && r(Lt, n);
}, _c = {
  auto: 1,
  scroll: 1
}, WT = function(e) {
  var n = e.event, s = e.target, o = e.axis, l = (n.changedTouches ? n.changedTouches[0] : n).target, u = l._gsap || Ze.core.getCache(l), f = Ln(), h;
  if (!u._isScrollT || f - u._isScrollT > 2e3) {
    for (; l && l !== Lt && (l.scrollHeight <= l.clientHeight && l.scrollWidth <= l.clientWidth || !(_c[(h = Dr(l)).overflowY] || _c[h.overflowX])); )
      l = l.parentNode;
    u._isScroll = l && l !== s && !Js(l) && (_c[(h = Dr(l)).overflowY] || _c[h.overflowX]), u._isScrollT = f;
  }
  (u._isScroll || o === "x") && (n.stopPropagation(), n._gsapAllow = !0);
}, bx = function(e, n, s, o) {
  return nn.create({
    target: e,
    capture: !0,
    debounce: !1,
    lockAxis: !0,
    type: n,
    onWheel: o = o && WT,
    onPress: o,
    onDrag: o,
    onScroll: o,
    onEnable: function() {
      return s && xn(Ot, nn.eventTypes[0], Wv, !1, !0);
    },
    onDisable: function() {
      return _n(Ot, nn.eventTypes[0], Wv, !0);
    }
  });
}, HT = /(input|label|select|textarea)/i, Uv, Wv = function(e) {
  var n = HT.test(e.target.tagName);
  (n || Uv) && (e._gsapAllow = !0, Uv = n);
}, YT = function(e) {
  Ns(e) || (e = {}), e.preventDefault = e.isNormalizer = e.allowClicks = !0, e.type || (e.type = "wheel,touch"), e.debounce = !!e.debounce, e.id = e.id || "normalizer";
  var n = e, s = n.normalizeScrollX, o = n.momentum, l = n.allowNestedScroll, u = n.onRelease, f, h, p = Jn(e.target) || mr, g = Ze.core.globals().ScrollSmoother, v = g && g.get(), _ = es && (e.content && Jn(e.content) || v && e.content !== !1 && !v.smooth() && v.content()), y = ms(p, dn), E = ms(p, Yn), w = 1, b = (nn.isTouch && kt.visualViewport ? kt.visualViewport.scale * kt.visualViewport.width : kt.outerWidth) / kt.innerWidth, L = 0, j = Nn(o) ? function() {
    return o(f);
  } : function() {
    return o || 2.8;
  }, H, P, R = bx(p, e.type, !0, l), C = function() {
    return P = !1;
  }, M = ri, F = ri, B = function() {
    h = oi(p, dn), F = wl(es ? 1 : 0, h), s && (M = wl(0, oi(p, Yn))), H = Ks;
  }, O = function() {
    _._gsap.y = dl(parseFloat(_._gsap.y) + y.offset) + "px", _.style.transform = "matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, " + parseFloat(_._gsap.y) + ", 0, 1)", y.offset = y.cacheID = 0;
  }, z = function() {
    if (P) {
      requestAnimationFrame(C);
      var te = dl(f.deltaY / 2), ie = F(y.v - te);
      if (_ && ie !== y.v + y.offset) {
        y.offset = ie - y.v;
        var k = dl((parseFloat(_ && _._gsap.y) || 0) - y.offset);
        _.style.transform = "matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, " + k + ", 0, 1)", _._gsap.y = k + "px", y.cacheID = Et.cache, Ci();
      }
      return !0;
    }
    y.offset && O(), P = !0;
  }, U, N, I, S, oe = function() {
    B(), U.isActive() && U.vars.scrollY > h && (y() > h ? U.progress(1) && y(h) : U.resetTo("scrollY", h));
  };
  return _ && Ze.set(_, {
    y: "+=0"
  }), e.ignoreCheck = function($) {
    return es && $.type === "touchmove" && z() || w > 1.05 && $.type !== "touchstart" || f.isGesturing || $.touches && $.touches.length > 1;
  }, e.onPress = function() {
    P = !1;
    var $ = w;
    w = dl((kt.visualViewport && kt.visualViewport.scale || 1) / b), U.pause(), $ !== w && zh(p, w > 1.01 ? !0 : s ? !1 : "x"), N = E(), I = y(), B(), H = Ks;
  }, e.onRelease = e.onGestureStart = function($, te) {
    if (y.offset && O(), !te)
      S.restart(!0);
    else {
      Et.cache++;
      var ie = j(), k, A;
      s && (k = E(), A = k + ie * 0.05 * -$.velocityX / 0.227, ie *= Vv(E, k, A, oi(p, Yn)), U.vars.scrollX = M(A)), k = y(), A = k + ie * 0.05 * -$.velocityY / 0.227, ie *= Vv(y, k, A, oi(p, dn)), U.vars.scrollY = F(A), U.invalidate().duration(ie).play(0.01), (es && U.vars.scrollY >= h || k >= h - 1) && Ze.to({}, {
        onUpdate: oe,
        duration: ie
      });
    }
    u && u($);
  }, e.onWheel = function() {
    U._ts && U.pause(), Ln() - L > 1e3 && (H = 0, L = Ln());
  }, e.onChange = function($, te, ie, k, A) {
    if (Ks !== H && B(), te && s && E(M(k[2] === te ? N + ($.startX - $.x) : E() + te - k[1])), ie) {
      y.offset && O();
      var K = A[2] === ie, ge = K ? I + $.startY - $.y : y() + ie - A[1], ce = F(ge);
      K && ge !== ce && (I += ce - ge), y(ce);
    }
    (ie || te) && Ci();
  }, e.onEnable = function() {
    zh(p, s ? !1 : "x"), xt.addEventListener("refresh", oe), xn(kt, "resize", oe), y.smooth && (y.target.style.scrollBehavior = "auto", y.smooth = E.smooth = !1), R.enable();
  }, e.onDisable = function() {
    zh(p, !0), _n(kt, "resize", oe), xt.removeEventListener("refresh", oe), R.kill();
  }, e.lockAxis = e.lockAxis !== !1, f = new nn(e), f.iOS = es, es && !y() && y(1), es && Ze.ticker.add(ri), S = f._dc, U = Ze.to(f, {
    ease: "power4",
    paused: !0,
    inherit: !1,
    scrollX: s ? "+=0.1" : "+=0",
    scrollY: "+=0.1",
    modifiers: {
      scrollY: Mx(y, y(), function() {
        return U.pause();
      })
    },
    onUpdate: Ci,
    onComplete: S.vars.onComplete
  }), f;
};
xt.sort = function(r) {
  if (Nn(r))
    return St.sort(r);
  var e = kt.pageYOffset || 0;
  return xt.getAll().forEach(function(n) {
    return n._sortY = n.trigger ? e + n.trigger.getBoundingClientRect().top : n.start + kt.innerHeight;
  }), St.sort(r || function(n, s) {
    return (n.vars.refreshPriority || 0) * -1e6 + (n.vars.containerAnimation ? 1e6 : n._sortY) - ((s.vars.containerAnimation ? 1e6 : s._sortY) + (s.vars.refreshPriority || 0) * -1e6);
  });
};
xt.observe = function(r) {
  return new nn(r);
};
xt.normalizeScroll = function(r) {
  if (typeof r > "u")
    return Un;
  if (r === !0 && Un)
    return Un.enable();
  if (r === !1) {
    Un && Un.kill(), Un = r;
    return;
  }
  var e = r instanceof nn ? r : YT(r);
  return Un && Un.target === e.target && Un.kill(), Js(e.target) && (Un = e), e;
};
xt.core = {
  // smaller file size way to leverage in ScrollSmoother and Observer
  _getVelocityProp: xp,
  _inputObserver: bx,
  _scrollers: Et,
  _proxies: ai,
  bridge: {
    // when normalizeScroll sets the scroll position (ss = setScroll)
    ss: function() {
      Nr || to("scrollStart"), Nr = Ln();
    },
    // a way to get the _refreshing value in Observer
    ref: function() {
      return Dn;
    }
  }
};
mx() && Ze.registerPlugin(xt);
/*!
 * SplitText 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle
*/
let nl, rl, Hv = typeof Symbol == "function" ? Symbol() : "_split", Cp, XT = () => Cp || L0.register(window.gsap), Yv = typeof Intl < "u" && "Segmenter" in Intl ? new Intl.Segmenter() : 0, Hl = (r) => r ? typeof r == "string" ? Hl(document.querySelectorAll(r)) : "length" in r ? Array.from(r).reduce((e, n) => (typeof n == "string" ? e.push(...Hl(n)) : e.push(n), e), []) : [r] : [], Xv = (r) => Hl(r).filter((e) => e && e.nodeType === 1), Vc = [], $h = function() {
}, GT = { add: (r) => r() }, qT = /\s+/g, Gv = new RegExp("\\p{RI}\\p{RI}|\\p{Emoji}(\\p{EMod}|\\u{FE0F}\\u{20E3}?|[\\u{E0020}-\\u{E007E}]+\\u{E007F})?(\\u{200D}\\p{Emoji}(\\p{EMod}|\\u{FE0F}\\u{20E3}?|[\\u{E0020}-\\u{E007E}]+\\u{E007F})?)*|.", "gu"), uf = { left: 0, top: 0, width: 0, height: 0 }, KT = (r, e) => {
  for (; ++e < r.length && r[e] === uf; )
    ;
  return r[e] || uf;
}, qv = ({ element: r, html: e, ariaL: n, ariaH: s }) => {
  r.innerHTML = e, n ? r.setAttribute("aria-label", n) : r.removeAttribute("aria-label"), s ? r.setAttribute("aria-hidden", s) : r.removeAttribute("aria-hidden");
}, Kv = (r, e) => {
  if (e) {
    let n = new Set(r.join("").match(e) || Vc), s = r.length, o, l, u, f;
    if (n.size)
      for (; --s > -1; ) {
        l = r[s];
        for (u of n)
          if (u.startsWith(l) && u.length > l.length) {
            for (o = 0, f = l; u.startsWith(f += r[s + ++o]) && f.length < u.length; )
              ;
            if (o && f.length === u.length) {
              r[s] = u, r.splice(s + 1, o);
              break;
            }
          }
      }
  }
  return r;
}, Qv = (r) => window.getComputedStyle(r).display === "inline" && (r.style.display = "inline-block"), Do = (r, e, n) => e.insertBefore(typeof r == "string" ? document.createTextNode(r) : r, n), Rp = (r, e, n) => {
  let s = e[r + "sClass"] || "", { tag: o = "div", aria: l = "auto", propIndex: u = !1 } = e, f = r === "line" ? "block" : "inline-block", h = s.indexOf("++") > -1, p = (g) => {
    let v = document.createElement(o), _ = n.length + 1;
    return s && (v.className = s + (h ? " " + s + _ : "")), u && v.style.setProperty("--" + r, _ + ""), l !== "none" && v.setAttribute("aria-hidden", "true"), o !== "span" && (v.style.position = "relative", v.style.display = f), v.textContent = g, n.push(v), v;
  };
  return h && (s = s.replace("++", "")), p.collection = n, p;
}, QT = (r, e, n, s) => {
  let o = Rp("line", n, s), l = window.getComputedStyle(r).textAlign || "left";
  return (u, f) => {
    let h = o("");
    for (h.style.textAlign = l, r.insertBefore(h, e[u]); u < f; u++)
      h.appendChild(e[u]);
    h.normalize();
  };
}, Cx = (r, e, n, s, o, l, u, f, h, p) => {
  var g;
  let v = Array.from(r.childNodes), _ = 0, { wordDelimiter: y, reduceWhiteSpace: E = !0, prepareText: w } = e, b = r.getBoundingClientRect(), L = b, j = !E && window.getComputedStyle(r).whiteSpace.substring(0, 3) === "pre", H = l && p && window.getComputedStyle(r).direction === "rtl", P = 0, R = n.collection, C, M, F, B, O, z, U, N, I, S, oe, $, te, ie, k, A, K, ge;
  for (typeof y == "object" ? (F = y.delimiter || y, M = y.replaceWith || "") : M = y === "" ? "" : y || " ", C = M !== " "; _ < v.length; _++)
    if (B = v[_], B.nodeType === 3) {
      for (k = B.textContent || "", E ? k = k.replace(qT, " ") : j && (k = k.replace(/\n/g, M + `
`)), w && (k = w(k, r)), B.textContent = k, O = M || F ? k.split(F || M) : k.match(f) || Vc, K = O[O.length - 1], N = C ? K.slice(-1) === " " : !K, K || O.pop(), L = b, U = C ? O[0].charAt(0) === " " : !O[0], U && Do(" ", r, B), O[0] || O.shift(), Kv(O, h), l && p || (B.textContent = ""), I = 1; I <= O.length; I++)
        if (A = O[I - 1], !E && j && A.charAt(0) === `
` && ((g = B.previousSibling) == null || g.remove(), Do(document.createElement("br"), r, B), A = A.slice(1)), !E && A === "")
          Do(M, r, B);
        else if (A === " ")
          r.insertBefore(document.createTextNode(" "), B);
        else {
          if (C && A.charAt(0) === " " && Do(" ", r, B), P && I === 1 && !U && R.indexOf(P.parentNode) > -1 ? (z = R[R.length - 1], z.appendChild(document.createTextNode(s ? "" : A))) : (z = n(s ? "" : A), Do(z, r, B), P && I === 1 && !U && z.insertBefore(P, z.firstChild)), s) {
            if (oe = Yv ? Kv([...Yv.segment(A)].map((ce) => ce.segment), h) : A.match(f) || Vc, h) {
              let ce = A.match(h);
              ce && ce.some((ne) => oe.indexOf(ne) < 0) && (oe = A.match(f) || Vc);
            }
            for (ge = 0; ge < oe.length; ge++)
              z.appendChild(oe[ge] === " " ? document.createTextNode(" ") : s(oe[ge]));
          }
          if (l && p) {
            if (k = B.textContent = k.substring(A.length + 1, k.length), S = z.getBoundingClientRect(), S.top > L.top && (H ? S.left >= L.left : S.left <= L.left)) {
              for ($ = r.cloneNode(), te = r.childNodes[0]; te && te !== z; )
                ie = te, te = te.nextSibling, $.appendChild(ie);
              r.parentNode.insertBefore($, r), o && Qv($);
            }
            L = S;
          }
          (I < O.length || N) && Do(I >= O.length ? " " : C && A.slice(-1) === " " ? " " + M : M, r, B);
        }
      r.removeChild(B), P = 0;
    } else B.nodeType === 1 && (u && u.indexOf(B) > -1 ? (R.indexOf(B.previousSibling) > -1 && R[R.length - 1].appendChild(B), P = B) : (Cx(B, e, n, s, o, l, u, f, h, !0), P = 0), o && Qv(B));
};
const Rx = class Ax {
  constructor(e, n) {
    this.isSplit = !1, XT(), this.elements = Xv(e), this.chars = [], this.words = [], this.lines = [], this.masks = [], this.vars = n, this.elements.forEach((l) => {
      var u;
      n.overwrite !== !1 && ((u = l[Hv]) == null || u._data.orig.filter(({ element: f }) => f === l).forEach(qv)), l[Hv] = this;
    }), this._split = () => this.isSplit && this.split(this.vars);
    let s = [], o = () => {
      let l = s.length, u;
      for (; l--; ) {
        u = s[l];
        let f = u.element.offsetWidth;
        if (f !== u.width) {
          u.width = f, this._split();
          return;
        }
      }
    };
    this._data = { orig: s, obs: typeof ResizeObserver < "u" && new ResizeObserver(() => {
      clearTimeout(this._data.t), this._data.t = setTimeout(o, 200);
    }) }, $h(this), this.split(n);
  }
  split(e) {
    return (this._ctx || GT).add(() => {
      this.isSplit && this.revert(), this.vars = e = e || this.vars || {};
      let { type: n = "chars,words,lines", aria: s = "auto", deepSlice: o = !0, smartWrap: l, onSplit: u, autoSplit: f = !1, specialChars: h, mask: p } = this.vars, g = n.indexOf("lines") > -1, v = n.indexOf("chars") > -1, _ = n.indexOf("words") > -1, y = v && !_ && !g, E = h && ("push" in h ? new RegExp("(?:" + h.join("|") + ")", "gu") : h), w = E ? new RegExp(E.source + "|" + Gv.source, "gu") : Gv, b = !!e.ignore && Xv(e.ignore), { orig: L, animTime: j, obs: H } = this._data, P;
      (v || _ || g) && (this.elements.forEach((R, C) => {
        L[C] = {
          element: R,
          html: R.innerHTML,
          ariaL: R.getAttribute("aria-label"),
          ariaH: R.getAttribute("aria-hidden")
        }, s === "auto" ? R.setAttribute("aria-label", (R.textContent || "").trim()) : s === "hidden" && R.setAttribute("aria-hidden", "true");
        let M = [], F = [], B = [], O = v ? Rp("char", e, M) : null, z = Rp("word", e, F), U, N, I, S;
        if (Cx(R, e, z, O, y, o && (g || y), b, w, E, !1), g) {
          let oe = Hl(R.childNodes), $ = QT(R, oe, e, B), te, ie = [], k = 0, A = window.getComputedStyle(R).direction === "rtl", K = oe.map((ne) => ne.nodeType === 1 ? ne.getBoundingClientRect() : uf), ge = uf, ce;
          for (U = 0; U < oe.length; U++)
            te = oe[U], te.nodeType === 1 && (te.nodeName === "BR" ? ((!U || oe[U - 1].nodeName !== "BR") && (ie.push(te), $(k, U + 1)), k = U + 1, ge = KT(K, U)) : (ce = K[U], U && ce.top > ge.top && (A ? ce.left + ce.width > ge.left + 1 : ce.left < ge.left + ge.width - 1) && ($(k, U), k = U), ge = ce));
          k < U && $(k, U), ie.forEach((ne) => {
            var Q;
            return (Q = ne.parentNode) == null ? void 0 : Q.removeChild(ne);
          });
        }
        if (!_) {
          for (U = 0; U < F.length; U++)
            if (N = F[U], v || !N.nextSibling || N.nextSibling.nodeType !== 3)
              if (l && !g) {
                for (I = document.createElement("span"), I.style.whiteSpace = "nowrap"; N.firstChild; )
                  I.appendChild(N.firstChild);
                N.replaceWith(I);
              } else
                N.replaceWith(...N.childNodes);
            else
              S = N.nextSibling, S && S.nodeType === 3 && (S.textContent = (N.textContent || "") + (S.textContent || ""), N.remove());
          F.length = 0, R.normalize();
        }
        this.lines.push(...B), this.words.push(...F), this.chars.push(...M);
      }), p && this[p] && this.masks.push(...this[p].map((R) => {
        let C = R.cloneNode();
        return R.replaceWith(C), C.appendChild(R), R.className && (C.className = R.className.trim().split(" ").map((M) => M + "-mask").join(" ")), C.style.overflow = "clip", C.style.verticalAlign = "top", C;
      }))), this.isSplit = !0, rl && g && f && rl.addEventListener("loadingdone", this._split), (P = u && u(this)) && P.totalTime && (this._data.anim = j ? P.totalTime(j) : P), g && f && this.elements.forEach((R, C) => {
        L[C].width = R.offsetWidth, H && H.observe(R);
      });
    }), this;
  }
  kill() {
    let { obs: e, t: n } = this._data;
    e && e.disconnect(), clearTimeout(n), rl == null || rl.removeEventListener("loadingdone", this._split);
  }
  revert() {
    var e, n;
    if (this.isSplit) {
      let { orig: s, anim: o } = this._data;
      this.kill(), s.forEach(qv), this.chars.length = this.words.length = this.lines.length = s.length = this.masks.length = 0, this.isSplit = !1, o && (this._data.animTime = o.totalTime(), o.revert()), (n = (e = this.vars).onRevert) == null || n.call(e, this);
    }
    return this;
  }
  static create(e, n) {
    return new Ax(e, n);
  }
  static register(e) {
    nl = nl || e || window.gsap, nl && (Hl = nl.utils.toArray, $h = nl.core.context || $h), !Cp && window.innerWidth > 0 && (rl = document.fonts, Cp = !0);
  }
};
Rx.version = "3.15.1";
let L0 = Rx;
/*!
 * @gsap/react 2.1.2
 * https://gsap.com
 *
 * Copyright 2008-2025, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license or for
 * Club GSAP members, the agreement issued with that membership.
 * @author: Jack Doyle, jack@greensock.com
*/
let Zv = typeof document < "u" ? ee.useLayoutEffect : ee.useEffect, Jv = (r) => r && !Array.isArray(r) && typeof r == "object", xc = [], ZT = {}, Px = _t;
const bf = (r, e = xc) => {
  let n = ZT;
  Jv(r) ? (n = r, r = null, e = "dependencies" in n ? n.dependencies : xc) : Jv(e) && (n = e, e = "dependencies" in n ? n.dependencies : xc), r && typeof r != "function" && console.warn("First parameter must be a function or config object");
  const { scope: s, revertOnUpdate: o } = n, l = ee.useRef(!1), u = ee.useRef(Px.context(() => {
  }, s)), f = ee.useRef((p) => u.current.add(null, p)), h = e && e.length && !o;
  return h && Zv(() => (l.current = !0, () => u.current.revert()), xc), Zv(() => {
    if (r && u.current.add(r, s), !h || !l.current)
      return () => u.current.revert();
  }, e), { context: u.current, contextSafe: f.current };
};
bf.register = (r) => {
  Px = r;
};
bf.headless = !0;
_t.registerPlugin(xt, L0, bf);
const Dx = { opacity: 0, y: 40 }, Lx = { opacity: 1, y: 0 }, JT = 180, eM = 19, tM = 0.024, nM = typeof window < "u" ? ee.useLayoutEffect : ee.useEffect, ey = () => typeof document < "u" && (!document.fonts || document.fonts.status === "loaded"), rM = (r) => 1 - Math.cos(r * Math.PI * 1.5) * Math.pow(1 - r, 1.2), iM = (r, e) => {
  switch (r) {
    case "fade":
      return { from: { opacity: 0 }, to: { opacity: 1 }, ease: "power2.inOut" };
    case "blur":
      return {
        from: { opacity: 0, filter: `blur(${Math.round(e * 1.4) / 10}px)` },
        to: { opacity: 1, filter: "blur(0px)" },
        ease: "power2.out"
      };
    case "flip": {
      const n = { transformPerspective: e * 6, transformOrigin: "50% 100%" };
      return {
        from: { ...n, opacity: 0, rotationX: -90 },
        to: { ...n, opacity: 1, rotationX: 0 },
        ease: "power3.out"
      };
    }
    case "pop":
      return { from: { opacity: 0, scale: 0 }, to: { opacity: 1, scale: 1 }, ease: "back.out(1.6)" };
    case "skew":
      return {
        from: { transformOrigin: "50% 100%", opacity: 0, x: -e * 0.4, skewX: -24 },
        to: { transformOrigin: "50% 100%", opacity: 1, x: 0, skewX: 0 },
        ease: "expo.out"
      };
    case "wave":
      return { from: { opacity: 0, y: e * 0.45 }, to: { opacity: 1, y: 0 }, ease: rM };
    default:
      return { from: { ...Dx }, to: { ...Lx }, ease: "power3.out" };
  }
}, sM = ({
  text: r,
  className: e = "",
  delay: n = 50,
  duration: s = 1.25,
  ease: o,
  splitType: l = "chars",
  from: u,
  to: f,
  threshold: h = 0.1,
  rootMargin: p = "-100px",
  textAlign: g = "center",
  tag: v = "p",
  staggerFrom: _ = "start",
  mask: y = !1,
  effect: E = "rise",
  trigger: w = "view",
  loop: b = !1,
  loopDelay: L = 1.5,
  hoverEffect: j = "none",
  color: H,
  accentColor: P,
  onLetterAnimationComplete: R
}) => {
  const C = ee.useRef(null), M = ee.useRef(null), F = ee.useRef(R), B = ee.useRef({ trigger: w, hoverEffect: j, accentColor: P }), [O, z] = ee.useState(ey), [U, N] = ee.useState(!1);
  nM(() => {
    F.current = R, B.current = { trigger: w, hoverEffect: j, accentColor: P };
  }), ee.useEffect(() => {
    if (O) return;
    let oe = !0;
    return document.fonts.ready.then(() => {
      oe && z(!0);
    }), () => {
      oe = !1;
    };
  }, [O]), bf(
    () => {
      var $e;
      const oe = C.current;
      if (!oe || !r || !O) return;
      if (oe.getBoundingClientRect(), !ey()) {
        z(!1);
        return;
      }
      const $ = () => {
        var Ie;
        M.current !== r && (M.current = r, (Ie = F.current) == null || Ie.call(F));
      };
      if (($e = window.matchMedia) != null && $e.call(window, "(prefers-reduced-motion: reduce)").matches) {
        N(!0), $();
        return;
      }
      const te = (1 - h) * 100, ie = /^(-?\d+(?:\.\d+)?)(px|em|rem|%)?$/.exec(p), k = ie ? parseFloat(ie[1]) : 0, A = ie && ie[2] || "px", K = k === 0 ? "" : k < 0 ? `-=${Math.abs(k)}${A}` : `+=${k}${A}`, ge = `top ${te}%${K}`, ce = l.includes("chars") ? "chars" : l.includes("words") ? "words" : "lines", ne = parseFloat(getComputedStyle(oe).fontSize) || 16, Q = u !== void 0 || f !== void 0, D = iM(E, ne), W = Q ? { ...u || Dx } : D.from, Y = Q ? { ...f || Lx } : D.to, q = o || (Q ? "power3.out" : D.ease), re = Q ? "willChange" : "transform,filter,willChange", me = Math.max(0.35, s * 0.55);
      let ve = [], fe = [], de = _t.utils.distribute({ each: n / 1e3, from: _ }), pe = M.current === r, G = null, Me = null, X = null, Z = 0, ue = 0, ae = null;
      const le = ne * 0.2, _e = [], be = [], we = { x: 0, y: 0, inside: !1 }, Se = (Ie, We) => {
        const it = B.current.accentColor, wt = _t.timeline(We);
        return wt.fromTo(
          ve,
          { ...W, willChange: "transform, opacity" },
          { ...Y, duration: s, ease: q, stagger: de, immediateRender: Ie },
          0
        ), it && wt.fromTo(
          ve,
          { color: it },
          {
            color: getComputedStyle(oe).color,
            duration: s * 0.7,
            ease: "power1.inOut",
            stagger: de,
            immediateRender: Ie
          },
          s * 0.3
        ), wt.set(ve, { clearProps: it ? `${re},color` : re }), wt;
      }, Te = () => {
        const Ie = B.current.accentColor, We = _t.timeline();
        return We.fromTo(
          ve,
          { ...Y, willChange: "transform, opacity" },
          { ...W, duration: me, ease: "power2.in", stagger: de, immediateRender: !1 },
          0
        ), Ie && We.to(ve, { color: Ie, duration: me, ease: "power1.in", stagger: de }, 0), We;
      }, Ae = () => {
        Me || !pe || !ve.length || (X == null || X.kill(), X = null, Me = _t.timeline({
          onComplete: () => {
            Me = null, Oe();
          }
        }).add(Te(), 0).add(Se(!1), me));
      }, Oe = () => {
        X == null || X.kill(), X = b ? _t.delayedCall(L, Ae) : null;
      }, Ee = () => {
        const Ie = oe.getBoundingClientRect();
        ae = fe.map((We, it) => {
          var ot;
          const wt = We.getBoundingClientRect();
          return {
            x: wt.left + wt.width / 2 - Ie.left,
            y: wt.top + wt.height / 2 - Ie.top - (((ot = _e[it]) == null ? void 0 : ot.y) || 0)
          };
        });
      }, Re = (Ie) => {
        Z = 0;
        const We = Math.min(0.032, Math.max(1e-3, (Ie - ue) / 1e3));
        ue = Ie;
        const it = B.current.hoverEffect === "lift" && we.inside && pe ? ae : null, wt = ne * 1.15;
        let ot = !1;
        for (let Ye = be.length - 1; Ye >= 0; Ye--) {
          if (Ie < be[Ye].at) continue;
          const yt = _e[be[Ye].index];
          yt && (yt.v -= be[Ye].velocity), be.splice(Ye, 1);
        }
        fe.forEach((Ye, yt) => {
          const Be = _e[yt] || (_e[yt] = { y: 0, v: 0 }), Qe = it == null ? void 0 : it[yt];
          let lt = 0;
          if (Qe) {
            const je = (Qe.x - we.x) / wt, Je = (Qe.y - we.y) / (wt * 1.4);
            lt = -le * Math.exp(-(je * je + Je * Je) * 0.5);
          }
          Be.v += (JT * (lt - Be.y) - eM * Be.v) * We, Be.y += Be.v * We, Math.abs(lt - Be.y) < 0.02 && Math.abs(Be.v) < 0.05 ? (Be.y = lt, Be.v = 0) : ot = !0, Ye.style.translate = Math.abs(Be.y) > 0.01 ? `0 ${Be.y.toFixed(2)}px` : "";
        }), (ot || be.length) && (Z = requestAnimationFrame(Re));
      }, ke = () => {
        Z || (ue = performance.now(), Z = requestAnimationFrame(Re));
      }, Ce = (Ie) => {
        const We = oe.getBoundingClientRect();
        we.x = Ie.clientX - We.left, we.y = Ie.clientY - We.top;
      }, Ve = (Ie) => {
        if (Ce(Ie), we.inside = !0, !pe) return;
        const We = B.current;
        if (We.trigger === "hover" && Ae(), We.hoverEffect !== "none") {
          if (Ee(), We.hoverEffect === "wave") {
            const it = performance.now(), wt = ne * 9, ot = ne * 0.16 / tM;
            ae.forEach((Ye, yt) => {
              be.push({ index: yt, velocity: ot, at: it + Math.abs(Ye.x - we.x) / wt * 1e3 });
            });
          }
          ke();
        }
      }, Ne = (Ie) => {
        Ce(Ie), we.inside = !0, !(!pe || B.current.hoverEffect !== "lift") && (ae || Ee(), ke());
      }, Ue = () => {
        we.inside = !1, ke();
      }, He = () => {
        B.current.trigger === "click" && Ae();
      }, Pe = new L0(oe, {
        type: l,
        smartWrap: !0,
        autoSplit: l === "lines",
        mask: y ? ce : void 0,
        linesClass: "split-line",
        wordsClass: "split-word",
        charsClass: "split-char",
        reduceWhiteSpace: !1,
        onSplit: (Ie) => {
          var We;
          if (ve = [Ie[ce], Ie.chars, Ie.words, Ie.lines].find((it) => it.length) || [], fe = y && ((We = Ie.masks) == null ? void 0 : We.length) === ve.length ? Ie.masks : ve, de = _t.utils.distribute({ each: n / 1e3, from: _ }), ae = null, _e.length = 0, be.length = 0, Me && Me !== G && (Me.kill(), Me = null), !pe)
            return G = Se(!0, {
              scrollTrigger: w === "load" ? void 0 : { trigger: oe, start: ge, once: !0, fastScrollEnd: !0, anticipatePin: 0.4 },
              onComplete: () => {
                pe = !0, G = null, Me = null, $(), Oe();
              }
            }), Me = G, G;
        }
      });
      return N(!0), pe && Oe(), oe.addEventListener("pointerenter", Ve), oe.addEventListener("pointermove", Ne), oe.addEventListener("pointerleave", Ue), oe.addEventListener("click", He), () => {
        cancelAnimationFrame(Z), X == null || X.kill(), Me == null || Me.kill(), oe.removeEventListener("pointerenter", Ve), oe.removeEventListener("pointermove", Ne), oe.removeEventListener("pointerleave", Ue), oe.removeEventListener("click", He), fe.forEach((Ie) => {
          Ie.style.translate = "";
        }), xt.getAll().forEach((Ie) => {
          Ie.trigger === oe && Ie.kill();
        }), Pe.revert();
      };
    },
    {
      dependencies: [
        r,
        n,
        s,
        o,
        l,
        JSON.stringify(u),
        JSON.stringify(f),
        h,
        p,
        _,
        y,
        E,
        w,
        b,
        L,
        O
      ],
      scope: C,
      revertOnUpdate: !0
    }
  );
  const I = v || "p", S = j === "none" && (u !== void 0 || f !== void 0 || E === "rise" || E === "fade");
  return /* @__PURE__ */ T.jsx(
    I,
    {
      ref: C,
      className: `split-parent ${e}`,
      style: {
        textAlign: g,
        overflow: S ? "hidden" : "visible",
        display: "inline-block",
        whiteSpace: "normal",
        wordWrap: "break-word",
        color: H,
        cursor: w === "click" ? "pointer" : void 0,
        visibility: U ? void 0 : "hidden"
      },
      children: r
    },
    r
  );
};
_t.registerPlugin(xt);
const oM = typeof window < "u" ? ee.useLayoutEffect : ee.useEffect, aM = 0.5, lM = "inset(-1em -1em -0.15em -1em)", ty = (r) => typeof r == "string" && !r.startsWith("clamp(") ? `clamp(${r})` : r, zo = (r) => Math.min(Math.max(r, 0), 1), ny = (r) => r * r * (3 - 2 * r), uM = (r) => 1 - Math.pow(1 - r, 3), ry = (r, e) => {
  const n = r - 1;
  return 1 + (e + 1) * n * n * n + e * n * n;
}, cM = (r) => r <= 0 || r >= 1 ? 0 : r < 0.35 ? ny(r / 0.35) : 1 - ny((r - 0.35) / 0.65), fM = (r, e, n) => {
  let s = e, o = e, l = "";
  n.effect === "rise" ? (s = uM(e), o = zo(s * 1.25), s < 1 && (l = n.masked ? `translateY(${((1 - s) * 100).toFixed(2)}%) translateY(${((1 - s) * 0.2).toFixed(3)}em)` : `translateY(${((1 - s) * 0.8).toFixed(3)}em)`)) : n.effect === "flip" ? (s = ry(e, 1.2), o = zo(e * 2), e < 1 && (l = `perspective(6em) rotateX(${((1 - s) * 90).toFixed(2)}deg)`)) : n.effect === "scale" && (s = ry(e, 1.6), o = zo(e * 1.6), e < 1 && (l = `scale(${(0.35 + 0.65 * s).toFixed(4)})`)), n.highlightColor && (o = Math.max(o, zo(e / 0.35)));
  const u = zo(s), f = n.offset * (1 - u);
  if (r.style.opacity = e >= 1 ? "" : (n.baseOpacity + (1 - n.baseOpacity) * o).toFixed(3), r.style.transform = [f ? `translateY(${f.toFixed(2)}px)` : "", l].filter(Boolean).join(" "), r.style.filter = n.blur && u < 1 ? `blur(${(n.blur * (1 - u)).toFixed(2)}px)` : "", n.highlightColor) {
    const h = cM(e);
    r.style.color = h > 2e-3 ? `color-mix(in srgb, ${n.highlightColor} ${(h * 100).toFixed(1)}%, currentColor)` : "";
  }
}, dM = ({
  children: r,
  scrollContainerRef: e,
  enableBlur: n = !0,
  baseOpacity: s = 0.1,
  baseRotation: o = 3,
  blurStrength: l = 4,
  baseOffset: u = 0,
  stagger: f = 0.05,
  smoothing: h = 0,
  splitBy: p = "words",
  effect: g = "fade",
  mode: v = "scrub",
  duration: _ = 0.8,
  highlightColor: y = "",
  containerClassName: E = "",
  textClassName: w = "",
  rotationEnd: b = "bottom bottom",
  wordAnimationEnd: L = "bottom bottom"
}) => {
  const j = ee.useRef(null), H = ee.useRef(null), P = ee.useMemo(() => {
    const F = ee.Children.toArray(r);
    return F.every((B) => typeof B == "string" || typeof B == "number") ? F.join("") : null;
  }, [r]), R = ee.useMemo(() => P === null ? null : P.split(/(\s+)/).map(
    (F, B) => F.trim() === "" ? F : /* @__PURE__ */ T.jsx("span", { className: "scroll-reveal-word", children: p === "chars" ? Array.from(F).map((O, z) => /* @__PURE__ */ T.jsx("span", { className: "scroll-reveal-piece", children: O }, z)) : /* @__PURE__ */ T.jsx("span", { className: "scroll-reveal-piece", children: F }) }, B)
  ), [P, p]), [C, M] = ee.useState(!1);
  return ee.useEffect(() => M(!0), []), oM(() => {
    const F = j.current, B = H.current;
    if (!F || !B || e && !e.current) return;
    const O = (e == null ? void 0 : e.current) || window, z = Array.from(F.querySelectorAll(".scroll-reveal-word")), U = z.length ? Array.from(F.querySelectorAll(".scroll-reveal-piece")) : [B], N = () => O instanceof HTMLElement ? O.clientHeight : window.innerHeight, I = h > 0 ? h : !0, S = v === "enter" ? Math.max(0.05, _) : aM, oe = Math.max(0, f), $ = {
      effect: g,
      masked: g === "rise" && z.length > 0,
      baseOpacity: s,
      blur: n ? l : 0,
      offset: u,
      highlightColor: y
    }, te = _t.matchMedia();
    return te.add("(prefers-reduced-motion: no-preference)", () => {
      const ie = U.map((D, W) => W), k = U.map(() => -1), A = { p: 0 };
      let K = U.length;
      const ge = () => {
        if (p !== "lines" || !z.length) return;
        let D = -1, W = -1 / 0;
        z.forEach((Y, q) => {
          const re = Y.offsetTop;
          Math.abs(re - W) > 2 && (D += 1, W = re), ie[q] = D;
        }), K = D + 1;
      }, ce = () => S + Math.max(0, K - 1) * oe, ne = () => {
        const D = A.p * ce();
        U.forEach((W, Y) => {
          const q = zo((D - ie[Y] * oe) / S);
          q !== k[Y] && (k[Y] = q, fM(W, q, $));
        });
      };
      if (ge(), U.forEach((D) => {
        D.style.willChange = U.length > 80 ? "" : g === "fade" && !u ? "opacity" : "opacity, transform", D.style.transformOrigin = g === "flip" ? "50% 100%" : "";
      }), $.masked && z.forEach((D) => {
        D.style.clipPath = lM;
      }), ne(), v === "enter") {
        let D = !1;
        const W = () => {
          D || (D = !0, _t.to(A, { p: 1, duration: ce(), ease: "none", onUpdate: ne }), o && _t.to(F, { rotate: 0, duration: Math.min(ce(), 1.4), ease: "power3.out" }));
        }, Y = () => {
          const q = N(), me = F.getBoundingClientRect().top - (O instanceof HTMLElement ? O.getBoundingClientRect().top + O.clientTop - O.scrollTop : -window.scrollY) - q + 0.2 * Math.min(F.offsetHeight, q);
          return Math.min(me, xt.maxScroll(O) - 1);
        };
        o && _t.set(F, { transformOrigin: "0% 50%", rotate: o }), xt.create({
          trigger: F,
          scroller: O,
          start: Y,
          onEnter: W,
          onLeave: W,
          onRefresh: (q) => {
            q.progress > 0 && W();
          }
        });
      } else
        o && _t.fromTo(
          F,
          { transformOrigin: "0% 50%", rotate: o },
          {
            ease: "none",
            rotate: 0,
            scrollTrigger: {
              trigger: F,
              scroller: O,
              start: "top bottom",
              end: ty(b),
              scrub: I
            }
          }
        ), _t.to(A, {
          p: 1,
          ease: "none",
          onUpdate: ne,
          scrollTrigger: {
            trigger: F,
            scroller: O,
            start: () => `top bottom-=${0.2 * Math.min(F.offsetHeight, N())}`,
            end: ty(L),
            scrub: I
          }
        });
      const Q = p === "lines" && typeof ResizeObserver < "u" ? new ResizeObserver(() => {
        ge(), k.fill(-1), ne();
      }) : null;
      return Q == null || Q.observe(B), () => {
        Q == null || Q.disconnect(), U.forEach((D) => {
          D.style.opacity = "", D.style.transform = "", D.style.transformOrigin = "", D.style.filter = "", D.style.color = "", D.style.willChange = "";
        }), z.forEach((D) => {
          D.style.clipPath = "";
        });
      };
    }), () => te.revert();
  }, [
    C,
    e,
    P,
    p,
    g,
    v,
    _,
    y,
    n,
    s,
    o,
    l,
    u,
    f,
    h,
    b,
    L
  ]), /* @__PURE__ */ T.jsx("h2", { ref: j, className: `scroll-reveal ${E}`, "aria-label": P ?? void 0, children: /* @__PURE__ */ T.jsx(
    "span",
    {
      ref: H,
      className: `scroll-reveal-text ${w}`,
      "aria-hidden": P === null ? void 0 : !0,
      children: R ?? r
    }
  ) });
};
class hM {
  constructor(e) {
    this.stop = () => {
      for (const s of this.animations)
        s.stop();
    };
    const n = /* @__PURE__ */ new Set();
    for (const s of e)
      s && n.add(s.grouped || s);
    this.animations = [...n];
  }
  get finished() {
    return Promise.all(this.animations.map((e) => e.finished));
  }
  /**
   * TODO: Filter out cancelled or stopped animations before returning
   */
  getAll(e) {
    return this.animations[0][e];
  }
  attachTimeline(e) {
    const n = this.animations.map((s) => s.attachTimeline(e));
    return () => {
      n.forEach((s, o) => {
        s && s(), this.animations[o].stop();
      });
    };
  }
  get time() {
    return this.getAll("time");
  }
  /**
   * Setters and methods name the property directly, rather than through
   * a shared helper, so each call site stays monomorphic. Sequences
   * call these on every animation, many times a second.
   */
  set time(e) {
    for (const n of this.animations)
      n.time = e;
  }
  get speed() {
    return this.getAll("speed");
  }
  set speed(e) {
    for (const n of this.animations)
      n.speed = e;
  }
  get state() {
    return this.getAll("state");
  }
  get startTime() {
    return this.getAll("startTime");
  }
  get duration() {
    return iy(this.animations, "duration");
  }
  get iterationDuration() {
    return iy(this.animations, "iterationDuration");
  }
  play() {
    for (const e of this.animations)
      e.play();
  }
  pause() {
    for (const e of this.animations)
      e.pause();
  }
  cancel() {
    for (const e of this.animations)
      e.cancel();
  }
  complete() {
    for (const e of this.animations)
      e.complete();
  }
}
function iy(r, e) {
  let n = 0;
  for (let s = 0; s < r.length; s++) {
    const o = r[s][e];
    o !== null && o > n && (n = o);
  }
  return n;
}
class sy extends hM {
  then(e, n) {
    return this.finished.finally(e).then(() => {
    });
  }
}
function pM(r, e) {
  r.indexOf(e) === -1 && r.push(e);
}
function Cf(r, e) {
  const n = r.indexOf(e);
  n > -1 && r.splice(n, 1);
}
const fa = (r, e, n) => n > e ? e : n < r ? r : n, Di = {}, Fx = (r) => /^-?(?:\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?$/iu.test(r), F0 = (r) => typeof r == "object" && r !== null, Nx = (r) => /^0[^.\s]+$/u.test(r);
// @__NO_SIDE_EFFECTS__
function mM(r) {
  let e;
  return () => (e === void 0 && (e = r()), e);
}
const Rf = /* @__NO_SIDE_EFFECTS__ */ (r) => r, Ox = (...r) => r.reduce((e, n) => (s) => n(e(s))), N0 = /* @__NO_SIDE_EFFECTS__ */ (r, e, n) => {
  const s = e - r;
  return s ? (n - r) / s : 1;
};
class oy {
  constructor() {
    this.subscriptions = [];
  }
  add(e) {
    return pM(this.subscriptions, e), () => this.remove(e);
  }
  remove(e) {
    Cf(this.subscriptions, e);
  }
  notify(e, n, s) {
    const o = this.subscriptions.length;
    if (o)
      if (o === 1)
        this.subscriptions[0](e, n, s);
      else
        for (let l = 0; l < o; l++) {
          const u = this.subscriptions[l];
          u && u(e, n, s);
        }
  }
  getSize() {
    return this.subscriptions.length;
  }
  clear() {
    this.subscriptions.length = 0;
  }
}
const Hr = /* @__NO_SIDE_EFFECTS__ */ (r) => r * 1e3, Ri = /* @__NO_SIDE_EFFECTS__ */ (r) => r / 1e3, gM = /* @__NO_SIDE_EFFECTS__ */ (r, e) => e ? r * (1e3 / e) : 0, vM = (r, e, n) => {
  const s = e - r;
  return ((n - r) % s + s) % s + r;
}, Bh = (r, e, n) => r * (3 * (1 - r) * ((1 - r) * e + r * n) + r * r);
// @__NO_SIDE_EFFECTS__
function da(r, e, n, s) {
  return r === e && n === s ? Rf : (o) => {
    let l = 0, u = 1, f = o;
    for (let h = 0; ; h++) {
      f >= l && f <= u || (f = (l + u) / 2);
      const p = Bh(f, r, n) - o;
      if (p * p < 1e-28 || h === 40)
        break;
      p > 0 ? u = f : l = f, f -= p * 1e-7 / (Bh(f + 1e-7, r, n) - o - p);
    }
    return Bh(f, e, s);
  };
}
const Ix = /* @__NO_SIDE_EFFECTS__ */ (r) => (e) => e <= 0.5 ? r(2 * e) / 2 : (2 - r(2 * (1 - e))) / 2, O0 = /* @__NO_SIDE_EFFECTS__ */ (r) => (e) => 1 - r(1 - e), jx = /* @__PURE__ */ da(0.33, 1.53, 0.69, 0.99), I0 = /* @__PURE__ */ O0(jx), yM = /* @__PURE__ */ Ix(I0), _M = (r) => r >= 1 ? 1 : (r *= 2) < 1 ? 0.5 * I0(r) : 0.5 * (2 - Math.pow(2, -10 * (r - 1))), j0 = (r) => 1 - Math.sin(Math.acos(r)), xM = /* @__PURE__ */ O0(j0), wM = /* @__PURE__ */ Ix(j0), SM = /* @__PURE__ */ da(0.42, 0, 1, 1), kM = /* @__PURE__ */ da(0, 0, 0.58, 1), z0 = /* @__PURE__ */ da(0.42, 0, 0.58, 1), Af = /* @__NO_SIDE_EFFECTS__ */ (r) => Array.isArray(r) && typeof r[0] != "number";
// @__NO_SIDE_EFFECTS__
function zx(r, e) {
  return /* @__PURE__ */ Af(r) ? r[vM(0, r.length, e)] : r;
}
const $0 = /* @__NO_SIDE_EFFECTS__ */ (r) => Array.isArray(r) && typeof r[0] == "number", EM = {
  linear: Rf,
  easeIn: SM,
  easeInOut: z0,
  easeOut: kM,
  circIn: j0,
  circInOut: wM,
  circOut: xM,
  backIn: I0,
  backInOut: yM,
  backOut: jx,
  anticipate: _M
}, TM = (r) => typeof r == "string", Yl = (r) => {
  if (/* @__PURE__ */ $0(r)) {
    const [e, n, s, o] = r;
    return /* @__PURE__ */ da(e, n, s, o);
  } else if (TM(r))
    return EM[r];
  return r;
}, ui = {
  delta: 0,
  timestamp: 0,
  isProcessing: !1
};
let Uc;
function MM() {
  Uc = void 0;
}
const hn = {
  now: () => (Uc === void 0 && hn.set(ui.isProcessing || Di.useManualTiming ? ui.timestamp : performance.now()), Uc),
  set: (r) => {
    Uc = r, queueMicrotask(MM);
  }
}, Pf = (r) => r.startsWith("--");
function cf(r, e, n) {
  Pf(e) ? r.style.setProperty(e, n) : r.style[e] = n;
}
const bM = (r, e, n) => r.animate(e, n), CM = (r, e, n) => new Animation(new KeyframeEffect(r, e, n)), Ap = 10;
function Df(r, { repeat: e, repeatType: n = "loop" }, s, o = 1) {
  let l, u, f = 0;
  for (let g = 0; g < r.length; g++) {
    const v = r[g];
    v !== null && (f++ || (l = v), u = v);
  }
  const p = o < 0 || e && n !== "loop" && e % 2 === 1 ? 0 : f - 1;
  return !p || s === void 0 ? p ? u : l : s;
}
const Lf = (r, e, n = 10) => {
  let s = "";
  const o = Math.max(Math.round(e / n), 2);
  for (let l = 0; l < o; l++)
    s += Math.round(r(l / (o - 1)) * 1e4) / 1e4 + ", ";
  return `linear(${s.substring(0, s.length - 2)})`;
}, B0 = 2e4;
function V0(r, e = 50, n = B0, s) {
  let o = 0, l = r.next(o);
  for (; !l.done && o < n; )
    o += e, l = r.next(o);
  return o >= n ? 1 / 0 : o;
}
function U0(r, e = 100, n) {
  const { keyframes: s, velocity: o } = r, l = s && s[s.length - 1] - s[0], u = n({
    ...r,
    velocity: o && l ? o * e / l : o,
    keyframes: [0, e]
  }), f = Math.min(V0(u), B0);
  return {
    type: "keyframes",
    ease: (h) => u.next(f * h).value / e,
    duration: /* @__PURE__ */ Ri(f)
  };
}
const ay = 100, ly = 10, RM = 1, AM = 800, $x = 0.3, PM = 0.3, DM = 0.01, LM = 2, FM = 5e-3, NM = 0.5, OM = 0.01, IM = 10, uy = 0.05, Bx = (r) => r < 0 ? 1 / Math.max(1 + r, uy) : Math.max(1 - r, uy);
function Vx(r, e) {
  if (!(r > 1))
    return 1;
  const n = Math.sqrt(r * r - 1), s = r - n, o = r + n, l = 2 * n * Math.exp(-e) * (1 + e);
  return Ux((u) => o * Math.exp(-s * u) - s * Math.exp(-o * u) - l, (u) => Math.exp(-o * u) - Math.exp(-s * u), e) / e;
}
function Pp(r, e) {
  return r * Math.sqrt(1 - e * e);
}
const jM = 12;
function Ux(r, e, n) {
  let s = n;
  for (let o = 1; o < jM; o++)
    s = s - r(s) / e(s);
  return s;
}
const Vh = 1e-3;
function zM({ duration: r = AM, bounce: e = $x }) {
  let n, s;
  const o = Bx(e);
  r = fa(OM, IM, /* @__PURE__ */ Ri(r)), o < 1 ? (n = (p) => {
    const g = p * o, v = g * r, _ = Pp(p, o), y = Math.exp(-v);
    return Vh - g / _ * y;
  }, s = (p) => {
    const v = p * o * r, _ = o * o * p * p * r, y = Math.exp(-v), E = Pp(p * p, o);
    return (-n(p) + Vh > 0 ? -1 : 1) * -_ * y / E;
  }) : (n = (p) => {
    const g = Math.exp(-p * r), v = p * r + 1;
    return -Vh + g * v;
  }, s = (p) => {
    const g = Math.exp(-p * r), v = -p * (r * r);
    return g * v;
  });
  const l = 5 / r, u = Ux(n, s, l), f = u * Vx(o, u * r), h = f * f;
  return {
    stiffness: h,
    damping: o * 2 * Math.sqrt(h),
    duration: /* @__PURE__ */ Hr(r)
  };
}
const Dp = (r, e) => (e ? r >= 0 : r > 0) && r < 1 / 0;
function Uh(r, e) {
  if (Dp(r, e))
    return r;
}
function $M(r) {
  const e = Uh(r.stiffness), n = Uh(r.damping, !0), s = Uh(r.mass), o = {
    ...r,
    stiffness: e ?? ay,
    damping: n ?? ly,
    mass: s ?? RM,
    isResolvedFromDuration: !1,
    // stiffness/damping/mass overrides duration/bounce
    isTimeDefined: (e ?? n ?? s) === void 0 && (r.duration !== void 0 || r.bounce !== void 0)
  };
  if (o.isTimeDefined) {
    if (r.visualDuration) {
      const l = Bx(r.bounce || 0), u = 2 * Math.PI / (r.visualDuration * 1.2) * Vx(l, 2 * Math.PI / 1.2);
      o.stiffness = u * u, o.damping = 2 * l * Math.sqrt(o.stiffness);
    } else
      Object.assign(o, zM(o)), o.isResolvedFromDuration = !0;
    (!Dp(o.stiffness) || !Dp(o.damping, !0)) && (o.stiffness = ay, o.damping = ly);
  }
  return o;
}
function cy(r = PM, e = $x) {
  const n = typeof r != "object" ? {
    visualDuration: r,
    keyframes: [0, 1],
    bounce: e
  } : r, s = n.keyframes[0], o = n.keyframes[n.keyframes.length - 1], l = { done: !1, value: s }, { stiffness: u, damping: f, mass: h, duration: p, isResolvedFromDuration: g, isTimeDefined: v } = $M(n), _ = (M) => g ? 0 : -/* @__PURE__ */ Ri(M), y = f / (2 * Math.sqrt(u * h)), E = /* @__PURE__ */ Ri(Math.sqrt(u / h)), w = y * E, b = {
    target: o,
    delta: o - s,
    velocity: _(n.velocity) || 0,
    restSpeed: 0,
    restDelta: 0
  }, L = () => {
    const M = Math.abs(b.delta) < 5;
    b.restSpeed = n.restSpeed || (M ? DM : LM), b.restDelta = n.restDelta || (M ? FM : NM);
  };
  L();
  let j, H, P;
  if (y < 1) {
    const M = Pp(E, y), F = { A: 0, sinC: 0, cosC: 0, t: -1, env: 0, sin: 0, cos: 0 };
    P = () => {
      F.A = (b.velocity + w * b.delta) / M, F.sinC = w * F.A + b.delta * M, F.cosC = w * b.delta - F.A * M;
    };
    const B = (O) => {
      O !== F.t && (F.t = O, F.env = Math.exp(-w * O), F.sin = Math.sin(M * O), F.cos = Math.cos(M * O));
    };
    j = (O) => (B(O), b.target - F.env * (F.A * F.sin + b.delta * F.cos)), H = (O) => (B(O), F.env * (F.sinC * F.sin + F.cosC * F.cos));
  } else if (y === 1) {
    const M = { C: 0 };
    P = () => {
      M.C = b.velocity + E * b.delta;
    }, j = (F) => b.target - Math.exp(-E * F) * (b.delta + M.C * F), H = (F) => Math.exp(-E * F) * (E * M.C * F - b.velocity);
  } else {
    const M = E * Math.sqrt(y * y - 1), F = w - M, B = w + M, O = M < 1 || v ? 1 / 0 : 300 / M, z = (N, I) => Math.exp(I > O ? (w - N) * O - w * I : -N * I), U = { S: 0, F: 0 };
    P = () => {
      const N = (b.velocity + w * b.delta) / M;
      U.S = (b.delta + N) / 2, U.F = (b.delta - N) / 2;
    }, j = (N) => b.target - U.S * z(F, N) - U.F * z(B, N), H = (N) => F * U.S * z(F, N) + B * U.F * z(B, N);
  }
  P();
  const R = g && p || null, C = {
    calculatedDuration: R,
    /**
     * Aim the spring at a new target from its current position and
     * velocity, reusing the resolved physics and closures.
     */
    retarget: (M, F) => {
      b.target = M[M.length - 1], b.delta = b.target - M[0], b.velocity = _(F), n.restSpeed && n.restDelta || L(), C.calculatedDuration = R, l.done = !1, P();
    },
    velocity: (M) => /* @__PURE__ */ Hr(H(M)),
    next: (M) => {
      const F = j(M);
      if (g)
        l.done = M >= p;
      else {
        const B = /* @__PURE__ */ Hr(H(M));
        l.done = Math.abs(B) <= b.restSpeed && Math.abs(b.target - F) <= b.restDelta;
      }
      return l.value = l.done ? b.target : F, l;
    },
    toString: () => {
      const M = Math.min(V0(C), B0), F = Lf((B) => C.next(M * B).value, M, 30);
      return M + "ms " + F;
    }
  };
  return C;
}
const Jl = /* @__PURE__ */ Object.assign(cy, {
  applyToOptions: (r) => {
    const e = U0(r, 100, cy);
    return r.ease = e.ease, r.duration = /* @__PURE__ */ Hr(e.duration), r.type = "keyframes", r;
  }
});
function Xl({ keyframes: r, velocity: e = 0, power: n = 0.8, timeConstant: s = 325, bounceDamping: o = 10, bounceStiffness: l = 500, modifyTarget: u, min: f, max: h, restDelta: p = 0.5, restSpeed: g }) {
  const v = r[0], _ = {
    done: !1,
    value: v
  }, y = (M) => M < f || M > h, E = (M) => f === void 0 ? h : h === void 0 || Math.abs(f - M) < Math.abs(h - M) ? f : h;
  let w = n * e;
  const b = v + w, L = u ? u(b) : b;
  L !== b && (w = L - v);
  const j = (M) => -w * Math.exp(-M / s), H = (M) => {
    const F = j(M);
    _.done = Math.abs(F) <= p, _.value = _.done ? L : M ? L + F : v;
  };
  let P, R;
  const C = (M) => {
    y(_.value) && (P = M, R = Jl({
      keyframes: [_.value, E(_.value)],
      /**
       * The friction curve is target + calcDelta(t), so its exact
       * derivative is -calcDelta(t) / timeConstant in units/ms,
       * converted here to the units/second expected by spring.
       */
      velocity: -j(M) / s * 1e3,
      damping: o,
      stiffness: l,
      restDelta: p,
      restSpeed: g
    }));
  };
  return C(0), {
    calculatedDuration: null,
    next: (M) => {
      let F = !1;
      return !R && P === void 0 && (F = !0, H(M), C(M)), P !== void 0 && M >= P ? R.next(M - P) : (!F && H(M), _);
    }
  };
}
const Wh = [
  "setup",
  // Compute
  "read",
  // Read
  "resolveKeyframes",
  // Write/Read/Write/Read
  "preUpdate",
  // Compute
  "update",
  // Compute
  "preRender",
  // Compute
  "render",
  // Write
  "postRender"
  // Compute
];
function BM(r) {
  let e = /* @__PURE__ */ new Set(), n = /* @__PURE__ */ new Set(), s = !1, o = !1, l;
  const u = /* @__PURE__ */ new Set();
  let f;
  function h(g) {
    u.has(g) && (n.add(g), r());
    try {
      (l = g)(f);
    } catch (v) {
      queueMicrotask(() => {
        throw v;
      });
    }
  }
  const p = {
    /**
     * Schedule a process to run on the next frame.
     */
    schedule: (g, v = !1, _ = !1) => {
      const y = _ && s, E = y ? e : n;
      return v && u.add(g), y && g !== l && E.delete(g), E.add(g), g;
    },
    /**
     * Cancel the provided callback from running on the next frame.
     */
    cancel: (g) => {
      n.delete(g), u.delete(g);
    },
    /**
     * Execute all schedule callbacks.
     */
    process: (g) => {
      if (f = g, s) {
        o = !0;
        return;
      }
      s = !0;
      const v = e;
      e = n, n = v, e.forEach(h), e.clear(), l = void 0, s = !1, o && (o = !1, p.process(g));
    }
  };
  return p;
}
const VM = 40;
function UM(r, e, n = {
  delta: 0,
  timestamp: 0,
  isProcessing: !1
}) {
  let s = !1, o = !0;
  const l = () => s = !0, u = {}, f = {};
  for (const H of Wh) {
    const P = u[H] = BM(l);
    f[H] = (R, C = !1, M = !1) => (s || L(), P.schedule(R, C, M));
  }
  const { setup: h, read: p, resolveKeyframes: g, preUpdate: v, update: _, preRender: y, render: E, postRender: w } = u, b = () => {
    const H = Di.useManualTiming, P = H ? n.timestamp : performance.now();
    s = !1, H || (n.delta = o ? 1e3 / 60 : Math.max(Math.min(P - n.timestamp, VM), 1)), n.timestamp = P, n.isProcessing = !0, h.process(n), p.process(n), g.process(n), v.process(n), _.process(n), y.process(n), E.process(n), w.process(n), n.isProcessing = !1, s && e && (o = !1, r(b));
  }, L = () => {
    s = !0, o = !0, n.isProcessing || r(b);
  };
  return { schedule: f, cancel: (H) => {
    for (let P = 0; P < Wh.length; P++)
      u[Wh[P]].cancel(H);
  }, state: n, steps: u };
}
const Wx = /* @__PURE__ */ UM(typeof requestAnimationFrame < "u" ? requestAnimationFrame : Rf, !0, ui), Or = Wx.schedule, WM = Wx.cancel, HM = (r) => {
  const e = ({ timestamp: n }) => r(n);
  return {
    start: (n = !0) => Or.update(e, n),
    stop: () => WM(e),
    /**
     * If we're processing this frame we can use the
     * framelocked timestamp to keep things in sync.
     */
    now: () => ui.isProcessing ? ui.timestamp : hn.now()
  };
}, ea = (r) => Math.round(r * 1e5) / 1e5, YM = (r) => (e) => typeof e == "string" && e.startsWith(r), XM = /* @__PURE__ */ YM("var(--"), W0 = (r) => XM(r) ? GM.test(r.split("/*")[0].trim()) : !1, GM = /var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu;
function Hh(r) {
  return typeof r != "string" ? !1 : r.split("/*")[0].includes("var(--");
}
const H0 = (r) => typeof r == "number", Hx = {
  test: H0,
  parse: parseFloat,
  transform: (r) => r
}, Gl = {
  test: H0,
  parse: parseFloat,
  transform: (r) => fa(0, 1, r)
}, wc = {
  test: H0,
  parse: parseFloat,
  transform: (r) => r,
  default: 1
}, Yx = /-?(?:\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?/giu, qM = /^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+(?:e[-+]?\d+)?%?[,\s]+){2}-?[\d.]+(?:e[-+]?\d+)?%?\s*(?:[,/]\s*)?(?:(?:\b\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?)?%?\))$/iu, Y0 = (r, e) => (n) => !!(typeof n == "string" && qM.test(n) && n.startsWith(r) || e && n != null && Object.prototype.hasOwnProperty.call(n, e)), Xx = (r, e, n) => (s) => {
  if (typeof s != "string")
    return s;
  const [o, l, u, f] = s.match(Yx);
  return {
    [r]: parseFloat(o),
    [e]: parseFloat(l),
    [n]: parseFloat(u),
    alpha: f !== void 0 ? parseFloat(f) : 1
  };
}, Yh = {
  test: (r) => typeof r == "number",
  parse: parseFloat,
  transform: (r) => Math.round(fa(0, 255, r))
}, Gx = ({ red: r, green: e, blue: n, alpha: s = 1 }) => "rgba(" + Yh.transform(r) + ", " + Yh.transform(e) + ", " + Yh.transform(n) + ", " + ea(Gl.transform(s)) + ")", Uo = {
  test: /* @__PURE__ */ Y0("rgb", "red"),
  parse: /* @__PURE__ */ Xx("red", "green", "blue"),
  transform: Gx
}, Sc = (r, e, n) => {
  const s = r.substring(1 + e * n, 1 + (e + 1) * n);
  return n > 1 ? s : s + s;
};
function KM(r) {
  const e = r.length > 5 ? 2 : 1, n = Sc(r, 3, e);
  return {
    red: parseInt(Sc(r, 0, e), 16),
    green: parseInt(Sc(r, 1, e), 16),
    blue: parseInt(Sc(r, 2, e), 16),
    alpha: n ? parseInt(n, 16) / 255 : 1
  };
}
const Lp = {
  test: /* @__PURE__ */ Y0("#"),
  parse: KM,
  transform: Gx
}, eu = /* @__NO_SIDE_EFFECTS__ */ (r) => ({
  test: (e) => typeof e == "string" && e.endsWith(r) && e.split(" ").length === 1,
  parse: parseFloat,
  transform: (e) => `${e}${r}`
}), _i = /* @__PURE__ */ eu("deg"), ta = /* @__PURE__ */ eu("%"), tt = /* @__PURE__ */ eu("px"), QM = /* @__PURE__ */ eu("vh"), ZM = /* @__PURE__ */ eu("vw"), fy = {
  ...ta,
  parse: (r) => ta.parse(r) / 100,
  transform: (r) => ta.transform(r * 100)
}, Wo = {
  test: /* @__PURE__ */ Y0("hsl", "hue"),
  parse: /* @__PURE__ */ Xx("hue", "saturation", "lightness"),
  transform: ({ hue: r, saturation: e, lightness: n, alpha: s = 1 }) => "hsla(" + Math.round(r) + ", " + ta.transform(ea(e)) + ", " + ta.transform(ea(n)) + ", " + ea(Gl.transform(s)) + ")"
}, Li = {
  test: (r) => Uo.test(r) || Lp.test(r) || Wo.test(r),
  parse: (r) => Uo.test(r) ? Uo.parse(r) : Wo.test(r) ? Wo.parse(r) : Lp.parse(r),
  transform: (r) => typeof r == "string" ? r : r.hasOwnProperty("red") ? Uo.transform(r) : Wo.transform(r),
  getAnimatableNone: (r) => {
    const e = Li.parse(r);
    return e.alpha = 0, Li.transform(e);
  }
}, JM = /-?(?:\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?/, eb = /(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+(?:e[-+]?\d+)?%?[,\s]+){2}-?[\d.]+(?:e[-+]?\d+)?%?\s*(?:[,/]\s*)?(?:(?:\b\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?)?%?\))/i;
function tb(r) {
  return isNaN(r) && typeof r == "string" && Qx(r);
}
const qx = "number", Kx = "color", nb = "var", rb = "var(", dy = "${}", ib = /var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+(?:e[-+]?\d+)?%?[,\s]+){2}-?[\d.]+(?:e[-+]?\d+)?%?\s*(?:[,/]\s*)?(?:(?:\b\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?(?![a-z]*\()/giu;
function Qx(r) {
  const e = r.toString();
  return JM.test(e) || eb.test(e);
}
function ql(r) {
  const e = r.toString(), n = [], s = {
    color: [],
    number: [],
    var: []
  }, o = [];
  let l = 0;
  const f = e.replace(ib, (h) => (Li.test(h) ? (s.color.push(l), o.push(Kx), n.push(Li.parse(h))) : h.startsWith(rb) ? (s.var.push(l), o.push(nb), n.push(h)) : (s.number.push(l), o.push(qx), n.push(parseFloat(h))), ++l, dy)).split(dy);
  return { values: n, split: f, indexes: s, types: o };
}
function sb(r) {
  return ql(r).values;
}
function X0({ split: r, types: e }) {
  const n = r.length;
  return (s) => {
    let o = "";
    for (let l = 0; l < n; l++)
      if (o += r[l], s[l] !== void 0) {
        const u = e[l];
        u === qx ? o += ea(s[l]) : u === Kx ? o += Li.transform(s[l]) : o += s[l];
      }
    return o;
  };
}
function ob(r) {
  return X0(ql(r));
}
const ab = (r, e) => typeof r == "number" ? e != null && e.trim().endsWith("/") ? r : 0 : Li.test(r) ? Li.getAnimatableNone(r) : r;
function lb(r) {
  const e = ql(r);
  return X0(e)(e.values.map((s, o) => ab(s, e.split[o])));
}
const fs = {
  test: tb,
  parse: sb,
  createTransformer: ob,
  getAnimatableNone: lb
};
function Xh(r, e, n) {
  return n < 0 && (n += 1), n > 1 && (n -= 1), n < 1 / 6 ? r + (e - r) * 6 * n : n < 1 / 2 ? e : n < 2 / 3 ? r + (e - r) * (2 / 3 - n) * 6 : r;
}
function ub({ hue: r, saturation: e, lightness: n, alpha: s }) {
  r /= 360, e /= 100, n /= 100;
  let o = 0, l = 0, u = 0;
  if (!e)
    o = l = u = n;
  else {
    const f = n < 0.5 ? n * (1 + e) : n + e - n * e, h = 2 * n - f;
    o = Xh(h, f, r + 1 / 3), l = Xh(h, f, r), u = Xh(h, f, r - 1 / 3);
  }
  return {
    red: Math.round(o * 255),
    green: Math.round(l * 255),
    blue: Math.round(u * 255),
    alpha: s
  };
}
function ff(r, e) {
  return (n) => n > 0 ? e : r;
}
const ha = (r, e, n) => r + (e - r) * n, cb = (r, e) => (n) => ha(r, e, n), Gh = (r, e, n) => {
  const s = r * r, o = n * (e * e - s) + s;
  return o < 0 ? 0 : Math.sqrt(o);
}, fb = [Lp, Uo, Wo], db = (r) => fb.find((e) => e.test(r));
function hy(r) {
  const e = db(r);
  if (!e)
    return !1;
  let n = e.parse(r);
  return e === Wo && (n = ub(n)), n;
}
const py = (r, e) => {
  const n = hy(r), s = hy(e);
  if (!n || !s)
    return ff(r, e);
  const o = { ...n };
  return (l) => (o.red = Gh(n.red, s.red, l), o.green = Gh(n.green, s.green, l), o.blue = Gh(n.blue, s.blue, l), o.alpha = ha(n.alpha, s.alpha, l), Uo.transform(o));
}, Fp = /* @__PURE__ */ new Set(["none", "hidden"]);
function hb(r, e) {
  return Fp.has(r) ? (n) => n <= 0 ? r : e : (n) => n >= 1 ? e : r;
}
function G0(r) {
  return typeof r == "number" ? cb : typeof r == "string" ? W0(r) ? ff : Li.test(r) ? py : gb : Array.isArray(r) ? Zx : typeof r == "object" ? Li.test(r) ? py : pb : ff;
}
function Zx(r, e) {
  const n = [...r], s = n.length, o = r.map((l, u) => G0(l)(l, e[u]));
  return (l) => {
    for (let u = 0; u < s; u++)
      n[u] = o[u](l);
    return n;
  };
}
function pb(r, e) {
  const n = { ...r, ...e }, s = {};
  for (const o in n)
    r[o] !== void 0 && e[o] !== void 0 && (s[o] = G0(r[o])(r[o], e[o]));
  return (o) => {
    for (const l in s)
      n[l] = s[l](o);
    return n;
  };
}
function mb(r, e) {
  const n = [], s = { color: 0, var: 0, number: 0 };
  for (let o = 0; o < e.values.length; o++) {
    const l = e.types[o], u = r.indexes[l][s[l]], f = r.values[u] ?? 0;
    n[o] = f, s[l]++;
  }
  return n;
}
const gb = (r, e) => {
  const n = ql(r), s = ql(e);
  return n.indexes.var.length === s.indexes.var.length && n.indexes.color.length === s.indexes.color.length && n.indexes.number.length >= s.indexes.number.length ? Fp.has(r) && !s.values.length || Fp.has(e) && !n.values.length ? hb(r, e) : Ox(Zx(mb(n, s), s.values), X0(s)) : ff(r, e);
}, my = /^(-?(?:\d+(?:\.\d*)?|\.\d+))([a-z%]*)$/iu;
function vb(r, e) {
  const n = my.exec(r);
  if (!n)
    return;
  const s = my.exec(e);
  if (!s || n[2] !== s[2])
    return;
  const o = n[2], l = parseFloat(n[1]), u = parseFloat(s[1]);
  return (f) => ea(ha(l, u, f)) + o;
}
function q0(r, e, n) {
  if (typeof r == "number" && typeof e == "number" && typeof n == "number")
    return ha(r, e, n);
  if (typeof r == "string" && typeof e == "string") {
    const o = vb(r, e);
    if (o)
      return o;
  }
  return G0(r)(r, e);
}
function yb(r, e, n) {
  const s = [], o = Di.mix || q0, l = r.length - 1;
  for (let u = 0; u < l; u++) {
    let f = (n == null ? void 0 : n(r[u], r[u + 1])) || o(r[u], r[u + 1]);
    if (e) {
      const h = Array.isArray(e) ? e[u] || Rf : e;
      f = Ox(h, f);
    }
    s.push(f);
  }
  return s;
}
function _b(r, e, { clamp: n = !0, ease: s, mixer: o } = {}) {
  const l = r.length;
  if (l === 1)
    return () => e[0];
  if (l === 2 && e[0] === e[1])
    return () => e[1];
  const u = r[0] === r[1];
  r[0] > r[l - 1] && (r = [...r].reverse(), e = [...e].reverse());
  const f = yb(e, s, o), h = f.length, p = (g) => {
    if (u && g < r[0])
      return e[0];
    let v = 0;
    if (h > 1)
      for (; v < r.length - 2 && !(g < r[v + 1]); v++)
        ;
    const _ = /* @__PURE__ */ N0(r[v], r[v + 1], g);
    return f[v](_);
  };
  return n ? (g) => p(fa(r[0], r[l - 1], g)) : p;
}
function K0(r) {
  const e = [0], n = r.length - 1;
  for (let s = 1; s <= n; s++)
    e.push(s / n);
  return e;
}
function xb(r, e) {
  return r.map((n) => n * e);
}
function wb(r, e) {
  return r.map(() => e || z0).splice(0, r.length - 1);
}
function Mi(r) {
  return Sb(r, q0, _b);
}
function Sb({ duration: r = 300, keyframes: e, times: n, ease: s = "easeInOut", mixer: o }, l, u) {
  const f = typeof e[0] == "number" ? void 0 : o, h = /* @__PURE__ */ Af(s) ? s.map(Yl) : Yl(s) || z0, p = {
    done: !1,
    value: e[0]
  };
  let g = u ? -1 : 0;
  if (u && !f) {
    for (let E = 1; E < e.length; E++)
      if (e[E] !== e[E - 1]) {
        if (g >= 0) {
          g = -2;
          break;
        }
        g = E - 1;
      }
  }
  const v = n && n.length === e.length ? n : K0(e);
  if (g >= 0 || !u) {
    const E = v[g] * r, w = v[g + 1] * r, b = e[g], L = e[g + 1], j = Array.isArray(h) ? h[g] : h, H = (Di.mix || l)(b, L), P = e.length - 2;
    return {
      calculatedDuration: r,
      next: (R) => (p.value = g && R < E ? H(0) : g < P && (R >= w || !r) ? typeof L == "number" ? L : H(1) : H(j(R >= w || !r ? 1 : R <= E ? 0 : (R - E) / (w - E))), p.done = R >= r, p)
    };
  }
  const _ = xb(v, r), y = u(_, e, {
    ease: Array.isArray(h) ? h : wb(e, h),
    mixer: f
  });
  return {
    calculatedDuration: r,
    next: (E) => (p.value = y(E), p.done = E >= r, p)
  };
}
const kb = {
  decay: Xl,
  inertia: Xl,
  spring: Jl
};
function Jx(r, e) {
  const { type: n } = r;
  typeof n == "string" && (r.type = n === "tween" || n === "keyframes" ? e : kb[n]);
}
function bl(r, e) {
  var v;
  const { options: n } = r;
  Jx(n, Mi);
  const { type: s, repeat: o = 0, repeatDelay: l = 0, repeatType: u, velocity: f = 0 } = n;
  let { keyframes: h } = n;
  const p = s || Mi;
  if (e && p === Mi && u !== "mirror") {
    gy(r, n.duration ?? 300, o, l), r.generator = void 0, r.mixKeyframes = void 0;
    return;
  }
  if (r.mixKeyframes = void 0, p !== Mi && typeof h[0] != "number") {
    const _ = ((v = n.mixer) == null ? void 0 : v.call(n, h[0], h[1])) || q0(h[0], h[1]);
    r.mixKeyframes = (y) => _(y / 100), h = [0, 100];
  }
  const g = p(h === n.keyframes ? n : { ...n, keyframes: h });
  u === "mirror" && (r.mirroredGenerator = p({
    ...n,
    keyframes: [...h].reverse(),
    velocity: -f
  })), g.calculatedDuration === null && (g.calculatedDuration = V0(g)), gy(r, g.calculatedDuration, o, l), r.generator = g;
}
function gy(r, e, n, s) {
  r.calculatedDuration = e, r.resolvedDuration = e + s, r.totalDuration = r.resolvedDuration * (n + 1) - s;
}
function ew(r, e, n) {
  const { generator: s, totalDuration: o, mixKeyframes: l, mirroredGenerator: u, resolvedDuration: f } = r, { keyframes: h, repeat: p, repeatType: g, repeatDelay: v } = r.options;
  if (n) {
    const w = r.delayState || (r.delayState = {
      done: !1,
      value: void 0
    });
    return w.value = h[0], w;
  }
  let _ = e, y = s;
  if (p) {
    const w = Math.min(e, o) / f;
    let b = Math.floor(w), L = w % 1;
    !L && w >= 1 && (L = 1), L === 1 && b--, b = Math.min(b, p + 1), b % 2 && (g === "reverse" ? (L = 1 - L, v && (L -= v / f)) : g === "mirror" && (y = u)), _ = fa(0, 1, L) * f;
  }
  const E = y.next(_);
  return l && (E.value = l(E.value)), E;
}
const Eb = 40, Tb = (r, e) => e - r > Eb && !Di.useManualTiming ? e : r;
function Mb(r, e) {
  return {
    kind: r,
    animation: e,
    timestamp: hn.now(),
    frameTimestamp: ui.timestamp,
    frameIsProcessing: ui.isProcessing
  };
}
function bb(r, e, n) {
  const s = globalThis.__MOTION_INSPECT__;
  if (s)
    try {
      s({
        ...Mb("animation-start", r),
        options: n ? { ...e, ...n } : e
      });
    } catch {
    }
}
class tw {
  constructor() {
    this.isResolved = !1;
  }
  get finished() {
    return this._finished || (this._finished = this.isResolved ? Promise.resolve() : new Promise((e) => {
      this._resolve = e;
    }));
  }
  /** @internal */
  updateFinished() {
    this._finished = this._resolve = void 0, this.isResolved = !1;
  }
  /** @internal */
  notifyFinished() {
    var e;
    this.isResolved = !0, (e = this._resolve) == null || e.call(this);
  }
  /**
   * Allows the animation to be awaited.
   *
   * @deprecated Use `finished` instead.
   */
  then(e, n) {
    return this.finished.then(e, n);
  }
}
const df = /* @__PURE__ */ new WeakMap(), Wc = {}, Cl = /* @__PURE__ */ new Set(), Np = (r, e) => {
  e ? Cl.add(r) : Cl.delete(r), Cl.size;
}, Cb = 6;
let Rl = /* @__PURE__ */ new Map(), bi = /* @__PURE__ */ new Map();
const vy = (r) => r.size >= Cb, nw = () => vy(bi) || vy(Rl), hf = /* @__PURE__ */ new Set();
let Qs = 1e3 / 60, Al = Qs, pf = 0, mf = 0, Bs = 0, Pl = 0, kc = 0, Op = 0, Dl = 0, il;
const Rb = () => Pl = performance.now(), Ip = 4, rw = () => {
  const r = performance.now();
  if (!Bs || r - Pl > 500)
    return Dl = 0;
  Op += Math.max(r - Dl - Ip - 1, 0), Dl = r, setTimeout(rw, Ip);
}, gf = { computer: 2e3, touch: 100, max: 500 };
let yy;
const iw = () => typeof matchMedia < "u" && (yy || (yy = matchMedia("(pointer:coarse)"))).matches, jp = (r) => Math.max(bi.size, Rl.size) > r, sw = () => jp(iw() ? gf.touch : gf.computer), _y = (r) => Al > Qs * r && pf > (jp(gf.max) && iw() ? jp(gf.max * 2) ? 1 / 0 : Qs : Math.max(Qs, mf) / 4);
let Ff = !1, vf = 0, zp = 0, $p = 30;
const Ab = (r) => r.schedule(!0), Bp = (r) => {
  Ff = r, vf = 12, zp = 0, r ? (hf.forEach(Ab), hf.clear()) : Cl.forEach(ow);
}, Pb = () => {
  const { timestamp: r } = ui;
  if (Bs && r - Bs < 500 && (Al += (Math.min(r - Bs, 100) - Al) * 0.1, pf += (Math.max(Op - kc, 0) - pf) * 0.1, mf += (kc - mf) * 0.1, Qs = Math.max(4, Math.min(Qs, Al))), Bs = r, Op = 0, kc = (Pl = performance.now()) - r, !il && typeof MessageChannel < "u" && typeof requestAnimationFrame < "u") {
    const e = new MessageChannel();
    il = e.port2, e.port1.onmessage = () => {
      kc += performance.now() - Pl, requestAnimationFrame(Rb);
    };
  }
  Dl || (Dl = Pl, setTimeout(rw, Ip)), il == null || il.postMessage(0), !(vf && --vf) && (Ff ? _y(1.1) ? zp = 0 : ++zp >= $p && ($p *= 2, Bp(!1)) : _y(1.25) ? Bp(!0) : Cl.forEach(ow));
}, Q0 = (r) => !!(Wc.mark = lw) && nw() && !Ff && sw() && !!hf.add(r), ow = (r) => r.isScrolling || Q0(r) && r.demote(!0), yf = (r) => hf.delete(r), aw = () => {
  Rl = bi, bi = /* @__PURE__ */ new Map(), Rl.forEach((r, e) => {
    var n;
    return ((n = r == null ? void 0 : r.animation) == null ? void 0 : n.state) === "running" && bi.set(e, r);
  }), nw() && sw() ? Pb() : (Bp(!0), Ff = !1, vf = Bs = pf = mf = 0, Al = Qs = 1e3 / 60, $p = 30), Rl.size ? Or.postRender(aw) : Bs = 0;
}, lw = (r, e) => {
  if (bi.has(r)) {
    e && bi.set(r, e);
    return;
  }
  bi.size || Or.postRender(aw), bi.set(r, e);
};
class uw extends tw {
  constructor(e, n, s, o, l) {
    super(), this.parent = e, this.options = n, this.value = s, this.plan = o, this.onDone = l, this.name = n.name, this.calculatedDuration = this.resolvedDuration = this.totalDuration = 0, this.stop = () => Db(this);
  }
  /**
   * Set the value, and call the transition's onUpdate.
   */
  update(e) {
    var n, s;
    this.value.set(e), (s = (n = this.plan.transition).onUpdate) == null || s.call(n, e);
  }
  /**
   * Keyframes are resolved: work out the generator and durations.
   */
  init() {
    this.resolver = void 0, !this.isStopped && (this.isReady = !0, this.composition && (this.canAccelerate = this.composition.canAccelerate(this.options)), bl(this, this.canAccelerate), this.parent.onTrackReady(this), this.composition && this.parent.state === "running" && cw(this));
  }
  /**
   * Its time in ms, delay included: the shared clock's, or where a
   * native scroll timeline has it.
   */
  at(e) {
    var n;
    return (this.scrollTimeline && ((n = this.group) == null ? void 0 : n.scrollTime(this))) ?? vw(this.parent, this, Lb(this.parent, e));
  }
  sampleAt(e, n) {
    return this.sampleTime(this.at(e), n);
  }
  /**
   * Its value at a time in ms, delay included. Past its end that's its
   * final keyframe, unless `sampled`, which reads its generator there
   * too.
   */
  sampleTime(e, n, s) {
    this.generator || bl(this);
    const { options: o, totalDuration: l } = this;
    return e -= o.delay || 0, !s && e >= l && o.type !== Xl ? Df(o.keyframes, o, n ? void 0 : o.finalKeyframe) : ew(this, Math.max(e, 0), e < 0).value;
  }
  /**
   * Whether its group runs it on the compositor.
   */
  isAccelerated() {
    const { group: e } = this;
    return e && !e.isJS && this.canAccelerate && !this.isDone && e.tracks.has(this);
  }
  /**
   * A `transform` moves from WAAPI to the main thread, while too many
   * elements repaint.
   */
  demote() {
    var n;
    const { parent: e } = this;
    this.native && (_w(e, this), this.generator || bl(this), e.state === "running" && ((n = e.driver) == null || n.start()));
  }
  /**
   * And back, from where the clock has it. One that follows a timeline
   * from the main thread stays there, as WAAPI would run it on a clock.
   */
  schedule() {
    const { parent: e, pooled: n } = this;
    if (!(this.native || this.isDone || this.isStopped || e.isStopped || e.isCancelled || e.unfollow || !n))
      try {
        const s = pw(this, ...n);
        s.playbackRate = e.playbackSpeed, xf(e, s);
      } catch {
      }
  }
  /**
   * Write where the compositor has it, and its velocity, to the value.
   */
  sync() {
    mw(this, (e) => this.sampleAt(e, !0));
  }
  /**
   * What a group of animations holds for this value: the shared animation, while
   * the value plays in it.
   */
  get grouped() {
    return this.parent;
  }
  /**
   * The value now, while WAAPI plays it and doesn't set it.
   */
  liveValue() {
    return this.native && !this.isDone || this.isAccelerated() ? this.sampleAt(hn.now()) : void 0;
  }
  get state() {
    return this.isDone ? "finished" : this.isStopped ? "idle" : this.parent.state;
  }
  get startTime() {
    return this.parent.startTime;
  }
  get speed() {
    return this.parent.playbackSpeed;
  }
  set speed(e) {
    this.parent.speed = e;
  }
  /**
   * Finish this value now, at its end, or played backwards, its start.
   * Inertia has no target to end at, only where it is by now.
   */
  complete() {
    this.isDone || (this.update(this.options.type === Xl ? this.sampleAt(hn.now()) : J0(this)), Z0(this));
  }
}
function cw(r) {
  tm(r.parent, hn.now());
  const e = r.group = r.composition.join(r);
  e.isJS || e.schedule(!1);
}
function Z0(r) {
  var s, o;
  const { parent: e, group: n } = r;
  r.isDone || e.numDone++, r.isDone = !0, r.notifyFinished(), r.onDone(), r.pooled && yf(r), (o = (s = r.plan.transition).onComplete) == null || o.call(s), n && !n.isFinishing && n.release(r), (r.native || n) && xw(e);
}
function J0(r) {
  const { options: e } = r;
  return Df(e.keyframes, e, e.finalKeyframe, r.parent.playbackSpeed);
}
function Db(r) {
  var e, n, s;
  r.isStopped || (r.parent.state === "idle" || ((n = (e = r.options).onStop) == null || n.call(e)), r.isStopped = !0, (s = r.resolver) == null || s.cancel(), kw(r), Nb(r.parent, r));
}
const fw = {};
class dw extends tw {
  constructor(e) {
    super(), this.state = "idle", this.playbackSpeed = 1, this.tracks = [], this.startTime = this.holdTime = null, this.calculatedDuration = this.totalDuration = this.currentTime = this.numPending = this.numDone = this.numOut = 0, this.options = { driver: e }, this.stop = () => this.stopAnimation();
  }
  updateTime(e) {
    this.currentTime = this.holdTime ?? Math.round(e - this.startTime) * this.playbackSpeed;
  }
  /**
   * Add a value. Its track joins the clock once init() is called with
   * its keyframes resolved.
   */
  add(e, n, s, o) {
    const l = new uw(this, e, n, s, o);
    return this.tracks.push(l), this.numPending++, l;
  }
  onTrackReady(e, n = e) {
    var f;
    bb(n, e.options), this.numPending--, (f = this.js) == null || f.start();
    const { calculatedDuration: s, totalDuration: o, options: l } = e;
    s > this.calculatedDuration && (this.calculatedDuration = s);
    const u = o + (l.delay || 0);
    u > this.totalDuration && (this.totalDuration = u);
  }
  /**
   * Start the clock, once every value is added.
   */
  start() {
    ww(this), this.options.autoplay === !1 ? Sw(this) : Ll(this, !1, !0), Is(this, (e) => xf(this, e));
  }
  /**
   * Play a track on WAAPI, pooled with the animation's other WAAPI values:
   * the shared animation controls each one directly, with timing worked out once
   * for the plan.
   */
  pool(e, n, s) {
    if (e.name === "transform" && !s[0].pseudoElement && (e.pooled = [n, s], Q0(e)))
      return e.init();
    e.resolver = void 0;
    const o = Fb(e, s);
    let l;
    o && (Vn == null ? void 0 : Vn[0]) === this && Vn[1] === n && Vn[2] === o ? (Vn[4][e.name] = e.options.keyframes, l = Vn[3], _f.set(l, (_f.get(l) || 1) + 1), l.effect.setKeyframes(Vn[4]), gs(e.native = l, e)) : (l = pw(e, n, s), o && l.effect.setKeyframes && (Vn || queueMicrotask(() => Vn = void 0), Vn = [this, n, o, l, hw]));
    const { duration: u, iterations: f } = s[0];
    e.calculatedDuration = e.resolvedDuration = u, e.totalDuration = u * f, e.isReady = !0, this.onTrackReady(e), xf(this, l);
  }
  /**
   * Run the clock again, for values that move to the main thread.
   */
  get js() {
    return this.isOffloaded ? this.driver : void 0;
  }
  tick(e) {
    var w, b;
    if (this.startTime === null)
      return;
    tm(this, e);
    const { playbackSpeed: n, holdTime: s, totalDuration: o, tracks: l } = this;
    n && (this.startTime = Math.min(this.startTime, n > 0 ? e : e - o / n)), this.updateTime(e);
    const u = this.currentTime, f = n >= 0, h = s === null, p = this.state === "finished" && h, g = this.state === "running" && h, v = yw(this);
    let _ = this.numPending, y = 0, E = !1;
    for (let L = 0; L < l.length; L++) {
      const j = l[L];
      if (j.isDone || j.isStopped || !j.isReady)
        continue;
      const { options: H } = j, P = H.delay || 0, R = j.totalDuration, C = vw(this, j, u, v) - (f ? P : -P), M = f ? C < 0 : C > R, F = p ? R : Math.max(C, 0);
      if (E || (E = !0, this.currentTime = F), j.native || !p && !this.isCancelling && j.isAccelerated()) {
        _++, y++;
        continue;
      }
      if (M && !p && ((b = (w = j.value).get) == null ? void 0 : b.call(w)) === H.keyframes[0] && !j.plan.transition.onUpdate && !j.value.passiveEffect) {
        _++;
        continue;
      }
      j.generator || bl(j);
      const B = ew(j, F, M);
      let { value: O } = B;
      const z = !M && (f ? j.calculatedDuration < 1 / 0 ? F >= R : B.done : F <= 0), U = p || g && z;
      U && H.type !== Xl && (O = J0(j)), j.update(O), U ? Z0(j) : _++;
    }
    this.numOut && (this.tracks = l.filter((L) => !L.isStopped), this.numOut = 0), this.isOffloaded = _ > 0 && _ === y, !_ && (g || p) && this.finish();
  }
  finish() {
    Kl(this, "finished"), xw(this);
  }
  stopAnimation() {
    for (const e of this.tracks)
      e.isStopped || Mw(this, e);
    this.isStopped = !0, Ew(this), this.state !== "idle" && (Kl(this), em(this, "onStop")), Tw(this);
  }
}
function Lb(r, e) {
  return r.holdTime ?? Math.round((e - r.startTime) * r.playbackSpeed * 1e4) / 1e4;
}
function em(r, e) {
  var n, s;
  for (const o of r.tracks)
    o.isStopped || ((s = (n = o.options)[e]) == null || s.call(n));
}
let Vn, hw;
const Fb = ({ name: r, plan: e, options: { delay: n, times: s, keyframes: o } }, [l, u]) => r !== "transform" && r !== "opacity" || l.pseudoElement || u || s ? "" : [
  l.duration,
  l.easing,
  l.iterations,
  l.direction,
  n,
  /**
   * Keyframe counts that differ would be spaced by the
   * browser over both, and a scroll timeline flattens the
   * easing of only some values.
   */
  o.length,
  e.base.allowFlatten
] + "", _f = /* @__PURE__ */ new WeakMap();
function pw(r, e, [n, s]) {
  const { name: o, keyframes: l, times: u, delay: f } = r.options, h = hw = {
    [o]: l
  };
  u && (h.offset = u), s && (h.easing = s);
  const p = bM(e, h, { ...n, delay: f });
  return gs(r.native = p, r), p;
}
function xf(r, e) {
  if (r.isCancelled)
    return e.cancel();
  r.startTime !== null && (r.state === "paused" ? (e.pause(), e.currentTime = r.holdTime ?? 0) : (e.startTime = tm(r, hn.now()), r.holdTime === null || (e.currentTime = r.holdTime)));
}
function tm(r, e) {
  return r.startTime === r.pendingStartTime && (r.startTime = Tb(r.startTime, e)), r.pendingStartTime = void 0, r.startTime;
}
function Is(r, e, n) {
  for (const s of r.tracks) {
    const { native: o } = s;
    o && !s.isStopped && (n || !s.isScrolling) && e(o, s);
  }
}
function mw(r, e) {
  const n = hn.now(), { state: s, playbackSpeed: o } = r.parent, l = e(n);
  return r.value.setWithVelocity(s === "running" && o ? e(n - Ap) : l, l, Ap), l;
}
const gw = (r, e) => r.sampleTime(r.at(e), !1, !0);
function vw(r, { calculatedDuration: e, options: n }, s, o = yw(r)) {
  return o ? s * (e + (n.delay || 0)) / o : s;
}
function yw(r) {
  return r.unfollow && /* @__PURE__ */ Hr(r.iterationDuration);
}
function _w(r, e) {
  const n = e.native, s = e.options.pseudoElement;
  e.native = void 0, gs(n, e, !1), (Vn == null ? void 0 : Vn[3]) === n && (Vn = void 0);
  const o = (_f.get(n) || 1) - 1, l = o > 0;
  if (l && _f.set(n, o), l && n.effect.setKeyframes(n.effect.getKeyframes().map(({ [e.name]: u, ...f }) => f)), !e.isDone && r.startTime !== null) {
    const u = mw(e, (f) => gw(e, f));
    s || bw(e, u);
  }
  s || l || n.cancel();
}
function xw(r) {
  r.numDone < r.tracks.length - r.numOut || (r.startTime !== null && (r.currentTime = r.playbackSpeed < 0 ? 0 : r.totalDuration, Kl(r, "finished")), r.isInterrupted || r.notifyFinished());
}
function ww(r) {
  const { driver: e = HM, startTime: n } = r.options;
  r.driver || (r.driver = e((o) => {
    var l;
    r.tick(o), r.isOffloaded && ((l = r.driver) == null || l.stop());
  })), em(r, "onPlay");
  const s = r.driver.now();
  r.state === "finished" ? (r.updateFinished(), r.startTime = s + (r.playbackSpeed < 0 ? r.calculatedDuration : 0)) : r.holdTime !== null ? r.startTime = s - r.holdTime / (r.playbackSpeed || 1) : r.startTime || (r.startTime = n ?? (r.pendingStartTime = s)), r.holdTime = null, r.state = "running", r.driver.start();
}
function Sw(r) {
  r.state = "paused", r.updateTime(hn.now()), r.holdTime = r.currentTime;
}
function Ll(r, e, n) {
  for (const s of r.tracks) {
    const { group: o } = s;
    !s.composition || !s.isReady || s.isStopped || s.isDone || s.scrollTimeline || (n ? cw(s) : o && !o.isJS && o.schedule(!1, e));
  }
}
function kw(r) {
  const { value: e } = r;
  e.animation === r && (e.animation = void 0);
}
function Ew(r) {
  r.tracks.forEach(kw);
}
function Tw(r) {
  var e;
  for (const n of r.tracks)
    (e = n.group) == null || e.release(n);
}
function Kl(r, e = "idle") {
  var n;
  r.state = e, (n = r.driver) == null || n.stop(), r.driver = void 0, r.startTime = r.holdTime = null;
}
function Mw(r, e) {
  if (e.pooled && yf(e), e.native)
    _w(r, e);
  else if (e.isAccelerated())
    e.sync();
  else {
    const n = hn.now();
    e.isReady && !e.isDone && r.startTime !== null && e.value.updatedAt !== n && (e.value.updatedAt = n, e.update(gw(e, n)));
  }
}
function Nb(r, e) {
  var n;
  Mw(r, e), (n = e.group) == null || n.release(e), e.isReady || r.numPending--, e.isDone && (e.isDone = !1, r.numDone--), r.isInterrupted = !0, r.numOut++, r.numOut === r.tracks.length && Kl(r);
}
function Ob() {
  const r = this.tracks;
  if (gs(this), !r[0].options.pseudoElement) {
    for (const e of r) {
      const n = J0(e);
      e.update(n), bw(e, n);
    }
    this.cancel();
  }
  r.forEach((e) => e.isStopped || Z0(e));
}
const bw = (r, e) => {
  const n = r.value.owner.current;
  n && cf(n, r.name, e);
};
function gs(r, e, n = !0) {
  let s = r.tracks || [];
  for (const o of e ? [e] : s)
    o.pooled && Np(o, !!e && n);
  s = e ? s.filter((o) => o !== e).concat(n ? e : []) : [], r.tracks = s.length ? s : void 0, r.onfinish = s.length ? Ob : null;
}
const Ib = {};
function Cw(r, e) {
  const n = /* @__PURE__ */ mM(r);
  return () => Ib[e] ?? n();
}
const jb = /* @__PURE__ */ Cw(() => window.ScrollTimeline !== void 0, "scrollTimeline"), Vs = (r) => r * 180 / Math.PI, Vp = (r) => {
  const e = Vs(Math.atan2(r[1], r[0]));
  return Up(e);
}, zb = {
  x: 4,
  y: 5,
  translateX: 4,
  translateY: 5,
  scaleX: 0,
  scaleY: 3,
  scaleZ: () => 1,
  scale: (r) => (Math.abs(r[0]) + Math.abs(r[3])) / 2,
  rotate: Vp,
  rotateZ: Vp,
  skewX: (r) => Vs(Math.atan(r[1])),
  skewY: (r) => Vs(Math.atan(r[2])),
  skew: (r) => (Math.abs(r[1]) + Math.abs(r[2])) / 2
}, Up = (r) => (r = r % 360, r < 0 && (r += 360), r), xy = Vp, wy = (r) => Math.hypot(r[0], r[1]), Sy = (r) => Math.hypot(r[4], r[5]), $b = {
  x: 12,
  y: 13,
  z: 14,
  translateX: 12,
  translateY: 13,
  translateZ: 14,
  scaleX: wy,
  scaleY: Sy,
  scaleZ: (r) => Math.hypot(r[8], r[9], r[10]),
  scale: (r) => (wy(r) + Sy(r)) / 2,
  rotateX: (r) => Up(Vs(Math.atan2(r[6], r[5]))),
  rotateY: (r) => Up(Vs(Math.atan2(-r[2], r[0]))),
  rotateZ: xy,
  rotate: xy,
  skewX: (r) => Vs(Math.atan(r[4])),
  skewY: (r) => Vs(Math.atan(r[1])),
  skew: (r) => (Math.abs(r[1]) + Math.abs(r[4])) / 2
};
function Wp(r) {
  return r.includes("scale") ? 1 : 0;
}
function nm(r, e) {
  if (!r || r === "none")
    return Wp(e);
  const n = r.match(/^matrix(3d)?\(([-\d.e\s,]+)\)$/u);
  if (!n)
    return Wp(e);
  const s = (n[1] ? $b : zb)[e], o = n[2].split(",").map((l) => parseFloat(l));
  return typeof s == "function" ? s(o) : o[s];
}
let Hp = !1, Yp, Xp;
function Bb(r) {
  Hp = !0;
  try {
    r();
  } finally {
    Hp = !1, Yp = Xp = void 0;
  }
}
const Vb = (r, e) => ((!Hp || r !== Yp) && (Yp = r, Xp = getComputedStyle(r).transform || "none"), nm(Xp, e)), Ub = /* @__PURE__ */ new Set([
  "brightness",
  "contrast",
  "saturate",
  "opacity"
]);
function Wb(r) {
  const [e, n] = r.slice(0, -1).split("(");
  if (e === "drop-shadow")
    return r;
  const [s] = n.match(Yx) || [];
  if (!s)
    return r;
  const o = n.replace(s, "");
  let l = Ub.has(e) ? 1 : 0;
  return s !== n && (l *= 100), e + "(" + l + o + ")";
}
const Hb = /\b([a-z-]*)\(.*?\)/gu, Yb = /* @__PURE__ */ Object.assign({}, fs, {
  getAnimatableNone: (r) => {
    const e = r.match(Hb);
    return e ? e.map(Wb).join(" ") : r;
  }
}), Xb = /* @__PURE__ */ Object.assign({}, fs, {
  getAnimatableNone: (r) => {
    const e = fs.parse(r);
    return fs.createTransformer(r)(e.map((s) => typeof s == "number" ? 0 : typeof s == "object" ? { ...s, alpha: 1 } : s));
  }
});
let ky, Ey, qh;
function Rw(r, e) {
  return r === ky && e === Ey || (qh = (r === "filter" || r === "WebkitFilter" ? Yb : r === "mask" || r === "WebkitMask" ? Xb : fs).getAnimatableNone(e), ky = r, Ey = e), qh;
}
function Aw(r) {
  for (let e = 1; e < r.length; e++)
    r[e] ?? (r[e] = r[e - 1]);
}
const vs = [
  "transformPerspective",
  "x",
  "y",
  "z",
  "translateX",
  "translateY",
  "translateZ",
  "scale",
  "scaleX",
  "scaleY",
  "scaleZ",
  "rotate",
  "rotateX",
  "rotateY",
  "rotateZ",
  "skew",
  "skewX",
  "skewY"
], ci = /* @__PURE__ */ new Set([...vs, "pathRotation"]), Ty = (r) => r === Hx || r === tt, Gb = /* @__PURE__ */ new Set(["x", "y", "z"]), qb = /* @__PURE__ */ vs.filter((r) => !Gb.has(r));
function Kb(r) {
  const e = [];
  return qb.forEach((n) => {
    const s = r.getValue(n);
    if (s !== void 0) {
      const o = s.get(), l = Wp(n);
      if (o === l)
        return;
      e.push([n, o]), s.set(l);
    }
  }), e;
}
const Qb = /* @__PURE__ */ new Set(["bottom", "right"]);
function My(r, e, n, s, o, l) {
  const u = parseFloat(r);
  if (!isNaN(u))
    return u;
  const { min: f, max: h } = e()[n], p = h - f;
  return l === "border-box" ? p : p - parseFloat(s) - parseFloat(o);
}
const by = ({ transform: r }) => nm(r, "x"), Cy = ({ transform: r }) => nm(r, "y"), Kh = {
  // Dimensions
  width: ({ width: r, paddingLeft: e = "0", paddingRight: n = "0", boxSizing: s }, o) => My(r, o, "x", e, n, s),
  height: ({ height: r, paddingTop: e = "0", paddingBottom: n = "0", boxSizing: s }, o) => My(r, o, "y", e, n, s),
  top: ({ top: r }) => parseFloat(r),
  left: ({ left: r }) => parseFloat(r),
  bottom: ({ top: r }, e) => {
    const { y: n } = e();
    return parseFloat(r) + (n.max - n.min);
  },
  right: ({ left: r }, e) => {
    const { x: n } = e();
    return parseFloat(r) + (n.max - n.min);
  },
  // Transform, including translate longform names
  x: by,
  y: Cy,
  translateX: by,
  translateY: Cy
}, Zs = /* @__PURE__ */ new Set();
let Gp = !1, qp = !1, Kp = !1;
function Pw() {
  if (qp) {
    const r = [], e = /* @__PURE__ */ new Set(), n = /* @__PURE__ */ new Set();
    Zs.forEach((o) => {
      o.needsMeasurement && (r.push(o), e.add(o.element), Qb.has(o.name) && n.add(o.element));
    });
    const s = /* @__PURE__ */ new Map();
    n.forEach((o) => {
      const l = Kb(o);
      l.length && (s.set(o, l), o.render());
    }), r.forEach((o) => o.measureInitialState()), e.forEach((o) => {
      o.render();
      const l = s.get(o);
      l && l.forEach(([u, f]) => {
        var h;
        (h = o.getValue(u)) == null || h.set(f);
      });
    }), r.forEach((o) => o.measureEndState()), r.forEach((o) => {
      o.suspendedScrollY !== void 0 && window.scrollTo(0, o.suspendedScrollY);
    });
  }
  qp = !1, Gp = !1, Zs.forEach((r) => r.complete(Kp)), Zs.clear();
}
function Dw() {
  Bb(() => Zs.forEach((r) => {
    r.readKeyframes(), r.needsMeasurement && (qp = !0);
  }));
}
function wf() {
  Kp = !0, Dw(), Pw(), Kp = !1;
}
function Zb(r, e, n) {
  if (typeof r == "string") {
    if (Fx(r) || Nx(r))
      return parseFloat(r);
    if (!fs.test(r) && fs.test(n))
      return Rw(e, n);
  }
  return r ?? void 0;
}
function Jb(r, e, n, s) {
  r.setCurrent(e), s && (n != null && n.latestValues) && (n.latestValues[s] = e);
}
class Lw {
  constructor(e, n, s, o, l, u = !1) {
    this.state = "pending", this.needsMeasurement = !1, this.unresolvedKeyframes = [...e], this.onComplete = n, this.name = s, this.motionValue = o, this.element = l, this.isAsync = u;
  }
  scheduleResolve() {
    this.state = "scheduled", this.isAsync ? (Zs.add(this), Gp || (Gp = !0, Or.read(Dw), Or.resolveKeyframes(Pw))) : (this.readKeyframes(), this.complete());
  }
  readKeyframes() {
    const { unresolvedKeyframes: e, name: n, element: s, motionValue: o } = this;
    if (e[0] === null) {
      const l = o == null ? void 0 : o.get(), u = e[e.length - 1];
      if (l !== void 0)
        e[0] = l;
      else if (s && n) {
        const f = Zb(s.readValue(n, u), n, u);
        f !== void 0 && (e[0] = f);
      }
      if (e[0] === void 0 && (e[0] = u), o && l === void 0) {
        const f = e[0];
        e.some((h) => h !== null && h !== f) ? Jb(o, f, s, n) : o.set(f);
      }
    }
    Aw(e);
  }
  measureInitialState() {
  }
  measureEndState() {
  }
  complete(e = !1) {
    this.state = "complete", this.onComplete(this.unresolvedKeyframes, this.finalKeyframe, e), Zs.delete(this);
  }
  cancel() {
    this.state === "scheduled" && (Zs.delete(this), this.state = "pending");
  }
  resume() {
    this.state === "pending" && this.scheduleResolve();
  }
}
function eC(r, e) {
  var o, l, u;
  r.numPending && wf();
  const n = e.timeline && jb();
  let s = !1;
  for (const f of r.tracks) {
    const { options: h } = f;
    if (f.isStopped)
      continue;
    n && f.schedule();
    const { native: p } = f;
    f.plan.base.allowFlatten && (p ? (o = p.effect) == null || o.updateTiming({ easing: "linear" }) : (h.type = "keyframes", h.ease = "linear", /**
     * Not that of a spring made into an easing.
     */
    h.duration = f.plan.base.duration, f.isReady && bl(f))), p && n && (gs(p), f.isScrolling = !0, p.timeline = e.timeline, (l = e.onAttach) == null || l.call(e, p)), f.composition && (n && f.canAccelerate ? f.scrollTimeline = e : f.observe(), (u = f.group) == null || u.schedule(!0)), !f.isScrolling && !f.scrollTimeline && (s = !0);
  }
  return s && r.follow(e), () => {
    var f;
    return (f = r.unfollow) == null ? void 0 : f.call(r);
  };
}
const tC = () => {
  fw.attach = eC;
}, Ql = (r, e) => e && typeof r == "number" ? e.transform(r) : r, Ry = {
  test: (r) => typeof r == "number",
  parse: parseFloat,
  transform: Math.round
}, Fw = {
  rotate: _i,
  /**
   * Internal channel for `transition.path` orientToPath. Composed onto
   * `rotate` at the transform-build sites so the user's `rotate` is
   * never read or overwritten. Not part of `transformPropOrder`.
   */
  pathRotation: _i,
  rotateX: _i,
  rotateY: _i,
  rotateZ: _i,
  scale: wc,
  scaleX: wc,
  scaleY: wc,
  scaleZ: wc,
  skew: _i,
  skewX: _i,
  skewY: _i,
  distance: tt,
  translateX: tt,
  translateY: tt,
  translateZ: tt,
  x: tt,
  y: tt,
  z: tt,
  perspective: tt,
  transformPerspective: tt,
  opacity: Gl,
  originX: fy,
  originY: fy,
  originZ: tt
}, na = /* @__PURE__ */ Object.assign({
  // Border props
  borderWidth: tt,
  borderTopWidth: tt,
  borderRightWidth: tt,
  borderBottomWidth: tt,
  borderLeftWidth: tt,
  borderRadius: tt,
  borderTopLeftRadius: tt,
  borderTopRightRadius: tt,
  borderBottomRightRadius: tt,
  borderBottomLeftRadius: tt,
  // Positioning props
  width: tt,
  maxWidth: tt,
  height: tt,
  maxHeight: tt,
  top: tt,
  right: tt,
  bottom: tt,
  left: tt,
  inset: tt,
  insetBlock: tt,
  insetBlockStart: tt,
  insetBlockEnd: tt,
  insetInline: tt,
  insetInlineStart: tt,
  insetInlineEnd: tt,
  // Spacing props
  padding: tt,
  paddingTop: tt,
  paddingRight: tt,
  paddingBottom: tt,
  paddingLeft: tt,
  paddingBlock: tt,
  paddingBlockStart: tt,
  paddingBlockEnd: tt,
  paddingInline: tt,
  paddingInlineStart: tt,
  paddingInlineEnd: tt,
  margin: tt,
  marginTop: tt,
  marginRight: tt,
  marginBottom: tt,
  marginLeft: tt,
  marginBlock: tt,
  marginBlockStart: tt,
  marginBlockEnd: tt,
  marginInline: tt,
  marginInlineStart: tt,
  marginInlineEnd: tt,
  // Typography
  fontSize: tt,
  // Misc
  backgroundPositionX: tt,
  backgroundPositionY: tt
}, Fw, {
  zIndex: Ry,
  // SVG
  fillOpacity: Gl,
  strokeOpacity: Gl,
  numOctaves: Ry
}), nC = {
  x: "translateX",
  y: "translateY",
  z: "translateZ",
  transformPerspective: "perspective"
}, Ay = {}, Qp = (r, e, n = Ql(e, Fw[r])) => (Ay[r] || (Ay[r] = (nC[r] || r) + "(")) + n + ")", Nw = (r, e) => (typeof e == "number" ? e : parseFloat(e)) === (r.startsWith("scale") ? 1 : 0);
function Ow(r, e, n, s = vs) {
  let o = "";
  for (let u = 0; u < s.length; u++) {
    const f = s[u], h = r[f];
    if (h === void 0)
      continue;
    const p = n && (e[f] = Ql(h, na[f]));
    Nw(f, h) || (o += (o && " ") + Qp(f, h, p || void 0));
  }
  const l = r.pathRotation;
  return l && (o += (o && " ") + Qp("rotate", l)), n ? n(e, o) : o || "none";
}
const Ho = ([r, e, n, s]) => `cubic-bezier(${r}, ${e}, ${n}, ${s})`, Zp = {
  linear: "linear",
  ease: "ease",
  easeIn: "ease-in",
  easeOut: "ease-out",
  easeInOut: "ease-in-out",
  circIn: /* @__PURE__ */ Ho([0, 0.65, 0.55, 1]),
  circOut: /* @__PURE__ */ Ho([0.55, 0, 1, 0.45]),
  backIn: /* @__PURE__ */ Ho([0.31, 0.01, 0.66, -0.59]),
  backOut: /* @__PURE__ */ Ho([0.33, 1.53, 0.69, 0.99])
}, Nf = /* @__PURE__ */ new Set([
  "opacity",
  "clipPath",
  "filter",
  "transform"
]), rC = /^(?:oklch|oklab|lab|lch|color|color-mix|light-dark)\(/, iC = (r) => r.some((e) => typeof e == "string" && rC.test(e)), sC = ({ mixer: r, keyframes: e }) => r && typeof e[0] != "number" && e.some((n, s) => s && r(e[s - 1], n)), oC = /* @__PURE__ */ new Set([
  "color",
  "backgroundColor",
  "outlineColor",
  "fill",
  "stroke",
  "borderColor",
  "borderTopColor",
  "borderRightColor",
  "borderBottomColor",
  "borderLeftColor"
]), Iw = () => !Di.useManualTiming && Object.hasOwnProperty.call(Element.prototype, "animate");
function jw(r, e) {
  const { onUpdate: n, transformTemplate: s } = r.motionValue.owner.getProps();
  return !n && !r.hasOnUpdate && (!e || !s) && r.type !== "inertia" && !sC(r);
}
function aC(r) {
  var p;
  const { motionValue: e, name: n, repeatDelay: s, repeatType: o, damping: l, keyframes: u } = r, f = !!(n && Nf.has(n));
  if (!f && !(n && oC.has(n)))
    return !1;
  const h = (p = e == null ? void 0 : e.owner) == null ? void 0 : p.current;
  return !(h instanceof HTMLElement) && !(h instanceof SVGElement) ? !1 : Iw() && /**
   * Force WAAPI for color properties with browser-only color formats
   * (oklch, oklab, lab, lch, etc.) that the JS animation path can't parse.
   */
  (f || iC(u)) && !s && o !== "mirror" && l !== 0 && jw(r, n === "transform");
}
const rm = /* @__PURE__ */ Cw(() => {
  try {
    document.createElement("div").animate({ opacity: 0 }, { easing: "linear(0, 1)" });
  } catch {
    return !1;
  }
  return !0;
}, "linearEasing"), Hc = {}, Jp = 50, Qh = /* @__PURE__ */ new Map(), lC = (r, e, n) => {
  r = Math.ceil(r);
  let s = Qh.get(r);
  if (!s) {
    const o = s = /* @__PURE__ */ new Set();
    Qh.set(r, s), setTimeout(() => {
      Qh.delete(r), o.forEach((l) => l());
    }, r - e);
  }
  return s.add(n), () => s.delete(n);
}, Py = 16, uC = 100, Dy = /* @__PURE__ */ new WeakMap(), cC = (r, e) => {
  let n = Dy.get(r);
  return (n == null ? void 0 : n[0]) !== e && Dy.set(r, n = [e, Lf(r, e + 1, 1)]), n[1];
}, fC = (r, e) => {
  if (/* @__PURE__ */ $0(r))
    return Ho(r);
  const n = typeof r == "string" && Zp[r];
  return n && n[0] !== "c" ? n : cC(Yl(r), e);
}, Ly = (r, e) => r - e, zw = (r) => r.motionValue.owner, $w = (r) => df.get(r), Zh = ({ state: r }) => r === "idle" || r === "finished", ti = (r) => !r.scrollTimeline && (r.parent.holdTime !== null || !r.speed), Jh = (r) => r.startTime + ((r.options.delay || 0) + r.totalDuration) / r.speed, js = (r, e) => {
  var s;
  const n = r.getValue(e);
  return n ? n.get() : (s = r.latestValues) == null ? void 0 : s[e];
}, ep = (r) => {
  let e = "";
  for (const n in r)
    e += Qp(n, r[n]) + " ";
  return e || "none";
}, dC = { canAccelerate: pC, join: yC }, hC = (r, e, n) => {
  var s;
  return (r !== "pathRotation" && ci.has(r) || n && r !== "transform" && Nf.has(r)) && ((s = e.owner) == null ? void 0 : s.current) instanceof HTMLElement && Iw() && rm() ? dC : void 0;
};
function pC(r) {
  var n;
  const e = zw(r);
  return (
    /**
     * A literal transform, or pathRotation, replaces or adds to the
     * transform we'd build. styleEffect builds its own as "none".
     */
    (js(e, "transform") || "none") === "none" && !js(e, "pathRotation") && /**
     * Layout animations write transform every frame.
     */
    !((n = e.projection) != null && n.isProjecting()) && /**
     * onUpdate, transformTemplate, inertia and custom mixers stay on
     * the main thread. Mixer is asked last, as it's user code.
     */
    jw(r, !0)
  );
}
function mC(r, e) {
  const { startTime: n, calculatedDuration: s, resolvedDuration: o, totalDuration: l, options: u } = r;
  let { speed: f } = r;
  const { keyframes: h, repeat: p, repeatType: g, repeatDelay: v, type: _, delay: y } = u, E = fa(2, Jp, Math.ceil(s / Ap));
  let { ease: w, times: b } = u, L = b || K0(h), j;
  if (!(o < 1 / 0) || !f || g === "mirror" || e && p || L.length !== h.length || L[0] || L[L.length - 1] !== 1 || L.some((B, O) => O && B <= L[O - 1]))
    return;
  if (_ === Mi)
    w ?? (w = "easeInOut"), j = L.slice(1).map((B, O) => fC(/* @__PURE__ */ Af(w) ? w[O] || "linear" : w, E));
  else {
    const B = parseFloat(h[0]), O = parseFloat(h[1]) - B;
    if (!(Math.abs(O) > 0))
      return;
    L = [0, 1], j = [
      Lf((z) => (parseFloat(r.sampleTime(y + z * s, !0)) - B) / O, E + 1, 1)
    ];
  }
  let H = h, P = n + y / f, R = p ? o : l, C = p + 1;
  const M = g === "reverse", F = () => {
    L.unshift(0), H = [H[0], ...H], j.unshift("linear");
  };
  if (e) {
    if (y) {
      const B = l / (y + l);
      L = L.map((O) => 1 - B + O * B), F();
    }
    P = R = 0, C = f = 1;
  } else if (p && v) {
    const B = s / o, O = M ? (1 - B) / 2 : 0;
    L = [...L.map((z) => O + z * B), 1], H = [...H, H[H.length - 1]], j.push("linear"), M && (F(), P -= O * o / f), C -= 1 - B - O;
  }
  return [
    P,
    R,
    C,
    /**
     * Over a scroll timeline nothing repeats, as checked above.
     */
    p && M ? "alternate" : "normal",
    f,
    L,
    H,
    j
  ];
}
let Lo;
const gC = (r, e) => r.length === e.length && r.every((n, s) => n === e[s]);
let sl;
const tp = 100, vC = (r) => {
  sl || queueMicrotask(() => {
    const e = sl;
    sl = void 0, e.forEach((n) => n());
  }), (sl || (sl = [])).push(r);
};
function yC(r) {
  const e = zw(r.options), n = $w(e.current) || _C(e);
  return n.tracks.add(r), n;
}
function _C(r) {
  const e = r.current, n = /* @__PURE__ */ new Set();
  let s = {}, o = [], l = [];
  const u = /* @__PURE__ */ new Set(), f = /* @__PURE__ */ new Map();
  let h;
  const p = () => ge(!0), g = (Q) => {
    clearTimeout(h), Q === void 0 || (h = setTimeout(p, Q));
  };
  let v, _, y, E = 0, w = 0, b = !1, L = !1, j, H = !1, P = !1, R = !1, C = !1, M = !1, F = -1 / 0;
  const B = (Q) => {
    for (const D of n)
      if (D.name === Q)
        return !0;
  }, O = () => {
    const Q = {};
    let D;
    for (const W of vs) {
      const Y = js(r, W);
      Y !== void 0 && (D = Q[W] = Y);
    }
    u.forEach((W) => {
      const Y = js(r, W);
      Y !== void 0 && cf(e, W, Y);
    }), D !== void 0 && cf(e, "transform", Ow(Q, {}));
  }, z = (Q = !0) => {
    Q && O(), clearTimeout(h), j == null || j(), v = void 0, _ && (_.onfinish = _.oncancel = null, _.cancel(), _ = y = void 0, ne.isScrolling = !1, Np(ne, !1));
  }, U = (Q) => {
    const D = {};
    s = {}, l = [];
    for (const W of n) {
      const { name: Y } = W;
      D[Y] = W, ci.has(Y) || (l.push(Y), u.add(Y), ti(W) && (s[Y] = W.sampleAt(Q)));
    }
    return o = vs.filter((W) => {
      const Y = D[W];
      if (Y && !ti(Y))
        return !0;
      const q = s[W] = Y ? Y.sampleAt(Q) : js(r, W);
      return q !== void 0 && !Nw(W, q);
    }), D;
  }, N = () => {
    const Q = o.length ? { transform: [] } : {};
    for (const D of l)
      Q[D] = [];
    return Q;
  }, I = (Q, D) => {
    const W = CM(e, Q, D);
    return W.oncancel = () => _ === W && ce(), _ || Np(ne, !0), _ = W;
  }, S = (Q, D) => {
    var Ee, Re;
    const W = {};
    let Y, q = !1;
    const re = [], me = o.concat(l), ve = {};
    for (const ke of me) {
      const Ce = Q[ke];
      if (!Ce || ti(Ce))
        continue;
      const Ve = mC(Ce, D);
      if (!Ve)
        return;
      W[ke] = Ve;
      const { curve: Ne } = Ce.options;
      Ne && !(((Ee = ve[Ne]) == null ? void 0 : Ee[1]) >= Ve[1]) && (ve[Ne] = Ve);
    }
    for (const ke in W) {
      const Ce = W[ke], Ve = ve[Q[ke].options.curve];
      if (Ve && (Ce[1] = Ve[1], Ce[7] = Ve[7]), Y) {
        if (Ce[2] !== Y[2] || Ce[3] !== Y[3] || Ce[4] !== Y[4])
          return;
        q || (q = Math.abs(Ce[0] - Y[0]) > 1 || Math.abs(Ce[1] - Y[1]) > 1);
      }
      Y || (Y = Ce);
    }
    if (!Y)
      return null;
    let { 0: fe, 1: de, 2: pe, 3: G, 4: Me } = Y;
    const X = Object.values(W);
    if (q) {
      if (pe !== 1 || !(Me > 0))
        return;
      fe = Math.min(...X.map((Ce) => Ce[0])), de = Math.max(...X.map(([Ce, Ve]) => (Ce - fe) * Me + Ve));
      let ke = fe;
      for (const [Ce, Ve] of [...X].sort((Ne, Ue) => Ne[0] - Ue[0])) {
        if (Ce > ke + 1)
          return;
        ke = Math.max(ke, Ce + Ve / Me);
      }
      for (const Ce of X) {
        const Ve = (Ce[0] - fe) * Me;
        Ce[5] = Ce[5].map((Ne) => (Ve + Ne * Ce[1]) / de);
      }
    }
    for (const ke of X)
      for (const Ce of ke[5])
        re.includes(Ce) || re.push(Ce);
    if (re.sort(Ly), X.every((ke) => ke[5].length === re.length)) {
      const ke = [], Ce = N();
      let Ve = !0;
      for (let Ne = 0; Ne < re.length; Ne++) {
        const Ue = {};
        let He;
        for (const Pe of me) {
          const $e = W[Pe], Ie = $e ? $e[6][Ne] : s[Pe];
          $e && Ie !== $e[6][Ne + 1] && (He && He !== $e[7][Ne] && (Ve = !1), He = $e[7][Ne]), Ce[Pe] ? Ce[Pe].push(Ie) : Ue[Pe] = Ie;
        }
        (Re = Ce.transform) == null || Re.push(ep(Ue)), Ne < re.length - 1 && ke.push(He || "linear");
      }
      if (Ve)
        return [
          fe,
          de,
          pe,
          G,
          Me,
          re,
          Ce,
          ke
        ];
    }
    const Z = pe === 1 && !D, ue = (ke) => fe + ke * de / Me, ae = (ke, Ce) => {
      const Ve = ke.length - 1, Ne = ke.indexOf(Ce);
      return Ne >= 0 || Ce > ke[Ve] ? Ne >= 0 ? Ne : Ve : ke.findIndex((Ue) => Ue > Ce) - 1;
    }, le = (ke, Ce) => Ce >= 0 && Ce < ke.length - 1 && ke[Ce] !== ke[Ce + 1], _e = re.slice(1).map((ke, Ce) => {
      let Ve = "linear", Ne, Ue = !0;
      for (const He in W) {
        const { 5: Pe, 6: $e, 7: Ie } = W[He], We = ae(Pe, re[Ce]);
        if (!le($e, We))
          continue;
        const it = Ie[We];
        ((Pe[We] !== re[Ce] || Pe[We + 1] !== ke) && (D || it !== "linear") || Ne && Ne !== it) && (Ue = !1), Ve = Ne = it;
      }
      if (Ue)
        return Ve;
    });
    let be = 0;
    if (_e.forEach((ke, Ce) => ke === void 0 && (be += re[Ce + 1] - re[Ce])), be && !Z)
      return;
    const we = Math.max(2 * Py * Me / de, 2 * be / Jp), Se = [], Te = [], Ae = N(), Oe = (ke, Ce, Ve) => {
      var Ue;
      const Ne = {};
      for (const He of me) {
        let Pe = s[He];
        if (W[He]) {
          const { 5: $e, 6: Ie } = W[He], We = ae($e, re[Ce]);
          if (Pe = Ie[Math.max(We, 0)], le(Ie, We) && (Ve || $e[We] !== ke)) {
            const it = Pe;
            if (Pe = Q[He].sampleAt(ue(ke)), typeof Pe != typeof it)
              return !0;
          }
        }
        Ae[He] ? Ae[He].push(Pe) : Ne[He] = Pe;
      }
      (Ue = Ae.transform) == null || Ue.push(ep(Ne)), Se.push(ke);
    };
    for (let ke = 0; ke < re.length; ke++) {
      if (Oe(re[ke], ke))
        return;
      if (ke < _e.length) {
        const Ce = _e[ke];
        if (Ce === void 0) {
          for (let Ve = re[ke] + we; Ve < re[ke + 1] - we / 2; Ve += we)
            if (Te.push("linear"), Oe(Ve, ke, !0))
              return;
        }
        Te.push(Ce || "linear");
      }
    }
    return H = q, [
      fe,
      de,
      pe,
      G,
      Me,
      Se,
      Ae,
      Te
    ];
  }, oe = (Q, D) => {
    const W = [D, o + "", l + ""];
    for (const re of o.concat(l)) {
      const me = Q[re];
      if (me && !ti(me)) {
        const { delay: ve, velocity: fe, times: de, keyframes: pe } = me.options;
        W.push(me.plan, me.startTime, me.speed, ve, fe, de + "", pe.length, ...pe);
      } else
        W.push(s[re]);
    }
    let Y;
    if (Lo && gC(Lo[0], W))
      [, Y, H] = Lo;
    else {
      if (Y = S(Q), !Y)
        return Y;
      Lo || Or.postRender(() => Lo = void 0), Lo = [W, Y, H];
    }
    const q = [...Y];
    return q[6] = { ...Y[6] }, q;
  }, $ = (Q, D) => {
    var de;
    let W = 1 / 0;
    const Y = [], q = [];
    for (const pe of n) {
      if (pe.speed < 0)
        return;
      ti(pe) || (q.push(pe), W = Math.min(W, Jh(pe)));
    }
    if (!(W < 1 / 0))
      return;
    const re = W - D, me = Math.max(Py, re / Jp);
    for (let pe = D; pe < W; pe += me)
      Y.push(pe);
    Y.push(W);
    for (const pe of q) {
      const { startTime: G, speed: Me, resolvedDuration: X, options: Z } = pe, { delay: ue, repeat: ae, repeatType: le } = Z;
      if (!ae || le !== "loop")
        continue;
      const _e = G + ue / Me, be = X / Me;
      for (let we = _e + be * Math.ceil((D - _e) / be); we < W; we += be)
        we > D && Y.push(we, we + 0.01);
    }
    Y.sort(Ly);
    const ve = (pe, G) => {
      const Me = Q[pe];
      return Me && !ti(Me) ? Me.sampleAt(G) : s[pe];
    }, fe = N();
    for (const pe of Y) {
      const G = {};
      for (const Me of o)
        G[Me] = ve(Me, pe);
      (de = fe.transform) == null || de.push(ep(G));
      for (const Me of l)
        fe[Me].push(ve(Me, pe));
    }
    return [
      D,
      re,
      1,
      "normal",
      1,
      Y.map((pe) => (pe - D) / re),
      fe
    ];
  }, te = (Q) => {
    R = !1, f.clear();
    for (const ue of n)
      f.set(ue, [ue.at(Q), ue.speed, ti(ue)]);
    const D = U(Q);
    H = !1;
    let W = oe(D, Q);
    if (W === void 0 && (W = $(D, Q)), z(!1), W === null)
      return O(), !0;
    if (!W)
      return;
    let [Y, q, re, me, ve, fe, de, pe] = W, G = 0;
    if (re === 1 && ve > 0) {
      const ue = Object.values(de), ae = (be) => ue.map((we) => we[be]) + "";
      let le = 0, _e = fe.length - 1;
      for (; le < _e && ae(le + 1) === ae(le); )
        le++;
      for (; _e > le && ae(_e - 1) === ae(_e); )
        _e--;
      if (le < _e) {
        const be = fe[le], we = fe[_e] - be;
        Y += be * q / ve, G = (1 - fe[_e]) * q, q *= we, fe = fe.slice(le, _e + 1).map((Te) => (Te - be) / we);
        for (const Te in de)
          de[Te] = de[Te].slice(le, _e + 1);
        pe && (pe = pe.slice(le, _e));
        const Se = Math.floor((Y - tp) / tp) * tp - Q;
        if (Se > 0)
          return n.forEach((Te) => Te.sync()), g(v = Se), !0;
      }
    }
    let Me = null, X = !1;
    for (const ue in de) {
      const ae = de[ue];
      ae.some((le) => le !== ae[0]) ? (Me || (Me = {}))[ue] = ae : X = !0;
    }
    X && O(), Me && fe.length > 2 && (Me.offset = fe, pe != null && pe.some((ue) => ue !== "linear") && (Me.easing = pe)), E = Y - Q, w = q * re + G;
    const Z = I(Me, {
      duration: q,
      iterations: re,
      direction: me,
      endDelay: G,
      easing: fe.length > 2 ? "linear" : (pe == null ? void 0 : pe[0]) || "linear",
      fill: "both"
    });
    return ve !== 1 && (Z.playbackRate = ve), Z.startTime = hn.now() + E, re < 1 / 0 && (Z.onfinish = p), !0;
  }, ie = (Q) => {
    f.clear();
    const D = S(U(hn.now()), !0);
    if (z(!1), !D)
      return D === null ? O() : ce(!0);
    const W = D[6];
    W.offset = D[5], W.easing = D[7];
    const Y = I(W, { duration: 1e3, fill: "both" });
    Y.timeline = Q.timeline, Q.onAttach ? Q.onAttach(Y) : Y.play(), y = Y, ne.isScrolling = !0, yf(ne);
  }, k = () => n.size ? !1 : (C = !0, yf(ne), $w(e) === ne && df.delete(e), ne.isJS || z(), !0), A = () => {
    var re;
    const Q = hn.now();
    if (ne.isJS || (ne.isFinishing = !0, n.forEach((me) => {
      if (me.state !== "running" || me.scrollTimeline)
        return;
      const { speed: ve } = me;
      (ve > 0 ? Jh(me) <= Q + 1 : ve < 0 && me.at(Q) <= 1) && (me.complete(), s[me.name] = js(r, me.name), f.has(me) || (b = !0));
    }), ne.isFinishing = !1), L = !1, C || (n.forEach((me) => Zh(me) && n.delete(me)), k()))
      return;
    let D = !1;
    for (const me of n) {
      const { scrollTimeline: ve } = me;
      if (!me.canAccelerate || D !== !1 && ve !== D)
        return ce(!0);
      D = ve;
    }
    if (!D && Q0(ne))
      return ce(!0);
    ne.isJS && (ne.isJS = !1, b = !0);
    const W = b, Y = M, q = P && _;
    if (b = M = P = !1, D)
      return ie(D);
    if (R || (R = !!q), !q && (W || R || !((re = Hc.retime) != null && re.call(Hc, n, f, _, v, E, w, g, Q, Y)))) {
      if (Y) {
        if (Q - F < uC)
          return ce();
        F = Q;
      }
      if (!te(Q))
        return ce(!0);
    } else if (v !== void 0 && !Y)
      return;
    K(Q), n.forEach((me) => ti(me) && me.sync());
  }, K = (Q) => {
    if (j == null || j(), !_ || !H)
      return;
    let D = 1 / 0, W = 0;
    for (const Y of n) {
      if (ti(Y) || Y.speed <= 0)
        continue;
      const q = Jh(Y);
      q > Q + 1 && (D = Math.min(D, q)), W = Math.max(W, q);
    }
    D < W - 1 && (j = lC(D, Q, () => {
      const Y = L;
      ge(!1), P = !Y;
    }));
  }, ge = (Q, D) => {
    C || (P = !1, b || (b = Q), M || (M = !!D), L || (L = !0, ui.isProcessing ? Or.render(A, !1, !0) : vC(A)));
  }, ce = (Q) => {
    if (!(ne.isJS || C))
      return n.forEach((D) => {
        D.isAccelerated() && D.sync(), Q || (D.canAccelerate = !1);
      }), ne.isJS = !0, f.clear(), z(), n.forEach((D) => {
        var W;
        return Zh(D) || ((W = D.parent.js) == null ? void 0 : W.start());
      }), n.forEach((D) => D.scrollTimeline && D.observe()), !0;
  }, ne = {
    tracks: n,
    isJS: !1,
    isFinishing: !1,
    schedule: ge,
    demote: ce,
    scrollTime(Q) {
      var W;
      const D = !ne.isJS && ((W = y == null ? void 0 : y.effect) == null ? void 0 : W.getComputedTiming().progress);
      return typeof D == "number" ? D * Q.iterationDuration * 1e3 : void 0;
    },
    /**
     * End the group now, rather than when it next builds, so the
     * element's transform is the caller's again as soon as its last
     * animation is stopped.
     */
    release(Q) {
      Zh(Q) && n.delete(Q), k() || ge(!0);
    },
    /**
     * An outside write. Rebuild once, but if it keeps happening, move
     * to the main thread.
     */
    check() {
      if (!ne.isJS) {
        for (const Q in s)
          if (js(r, Q) !== s[Q] && !B(Q))
            return ge(!0, !0);
      }
    }
  };
  return df.set(e, ne), ne;
}
const xC = (r, e, n, s, o, l, u, f, h) => {
  let p, g = 0, v;
  for (const y of r) {
    v = y;
    const E = e.get(y);
    if (!E)
      return !1;
    const [w, b, L] = E, j = y.at(f), H = ti(y);
    if (L) {
      if (H && (j === w || !n))
        continue;
      return !1;
    }
    const P = (j - w) / b, R = H ? 0 : y.speed / b;
    if (p === void 0)
      p = P, g = R;
    else if (Math.abs(P - p) > 1 || R !== g)
      return !1;
  }
  if (s !== void 0) {
    if (p === void 0 || h && g)
      return !1;
    if (u(), g < 0)
      u(v.at(f) / -v.speed + 16);
    else if (g) {
      const y = (s - p) / g;
      if (y < 1)
        return !1;
      u(y);
    }
    return !0;
  }
  if (p === void 0 || !n)
    return !0;
  const _ = p - o;
  return _ < 0 && (h || o <= 0) || _ >= l ? !1 : (g ? n.updatePlaybackRate && n.playState === "running" && Math.abs(Number(n.currentTime) - _) < 20 ? n.playbackRate !== g && n.updatePlaybackRate(g) : (n.playbackRate !== g && (n.playbackRate = g), n.startTime = f - _ / g) : (n.startTime = null, n.currentTime = _), !0);
};
function Bw(r) {
  for (const e of r.tracks)
    e.isDone && (e.isDone = !1, r.numDone--, e.updateFinished());
}
function Fy(r, e, n) {
  Bw(r), r.state === "finished" && r.updateFinished(), r.currentTime = e;
  const { driver: s, playbackSpeed: o } = r;
  s ? (r.startTime === null || r.holdTime !== null || !o ? r.holdTime = e : r.startTime = s.now() - e / o, s.start(!1)) : (r.startTime = 0, r.state = "paused", r.holdTime = e, r.tick(e)), Is(r, (l, u) => {
    gs(l, u), l.currentTime = e, r.holdTime === null && l.play();
  }), n && Ll(r, !0);
}
const wC = {
  get duration() {
    return this.numPending && wf(), /* @__PURE__ */ Ri(this.calculatedDuration);
  },
  get iterationDuration() {
    this.numPending && wf();
    let r = 0;
    for (const { calculatedDuration: e, options: n } of this.tracks)
      r = Math.max(r, e + (n.delay || 0));
    return /* @__PURE__ */ Ri(r);
  },
  play() {
    this.isStopped || (this.state === "finished" && Bw(this), this.isCancelled = !1, ww(this), Is(this, (r, e) => {
      gs(r, e), r.play();
    }), Ll(this, !1, !0));
  },
  pause() {
    Sw(this), Is(this, (r) => xf(this, r)), Ll(this);
  },
  complete() {
    var r;
    this.state !== "running" && this.play(), this.state = "finished", this.holdTime = null, (r = this.js) == null || r.start(), Is(this, (e) => e.finish());
  },
  cancel() {
    this.isCancelling = this.isCancelled = !0, this.holdTime = null, this.startTime = 0, this.tick(0), Kl(this), em(this, "onCancel"), Ew(this), this.isCancelling = !1, Is(this, (r) => {
      gs(r), r.cancel();
    }, !0), Tw(this);
  },
  get time() {
    return this.isOffloaded && this.tick(hn.now()), /* @__PURE__ */ Ri(this.currentTime);
  },
  set time(r) {
    Fy(this, /* @__PURE__ */ Hr(r), !0);
  },
  get speed() {
    return this.playbackSpeed;
  },
  set speed(r) {
    const e = this.playbackSpeed !== r && this.driver;
    e && this.updateTime(hn.now()), this.playbackSpeed = r, e && Fy(this, this.currentTime), Is(this, (n) => n.playbackRate = r), Ll(this);
  },
  /**
   * Follow a timeline. The work is done by what `timelineSupport` holds,
   * which the code that makes animations to attach sets, so that
   * animations that are never attached don't carry it.
   */
  attachTimeline(r) {
    return fw.attach(this, r);
  },
  follow(r) {
    var e;
    this.unfollow || (this.unfollow = ((e = this.driver) == null || e.stop(), r.observe(this)));
  }
}, SC = {
  observe() {
    const r = this.scrollTimeline;
    this.scrollTimeline = void 0, this.canAccelerate = !1, r && this.parent.follow(r);
  },
  get duration() {
    return this.isReady || wf(), /* @__PURE__ */ Ri(this.calculatedDuration);
  },
  get iterationDuration() {
    return this.duration + /* @__PURE__ */ Ri(this.options.delay || 0);
  },
  get time() {
    return this.parent.time;
  },
  set time(r) {
    this.parent.time = r;
  },
  play() {
    this.parent.play();
  },
  pause() {
    this.parent.pause();
  },
  cancel() {
    this.parent.cancel();
  },
  attachTimeline(r) {
    return this.parent.attachTimeline(r);
  }
}, Ny = (r, e) => {
  const n = Object.getOwnPropertyDescriptors(e);
  for (const s in n)
    n[s].enumerable = !1;
  Object.defineProperties(r, n);
};
let Oy;
const im = () => {
  Oy || (Oy = !0, Ny(dw.prototype, wC), Ny(uw.prototype, SC), Hc.retime = xC);
};
function Vw(r, e) {
  if (r)
    return typeof r == "function" ? rm() ? Lf(r, e) : "ease-out" : /* @__PURE__ */ $0(r) ? Ho(r) : Array.isArray(r) ? r.map((n) => Vw(n, e) || Zp.easeOut) : Zp[r];
}
function sm(r) {
  return typeof r == "function" && "applyToOptions" in r;
}
const Iy = 30, jy = (r) => !isNaN(parseFloat(r));
class kC {
  /**
   * @param init - The initiating value
   * @param config - Optional configuration options
   *
   * -  `transformer`: A function to transform incoming values with.
   */
  constructor(e, n = {}) {
    this.canTrackVelocity = null, this.hasAnimated = !1, this.setCurrent(e), this.owner = n.owner;
  }
  setCurrent(e) {
    this.current = e, this.updatedAt = hn.now(), this.canTrackVelocity === null && e !== void 0 && (this.canTrackVelocity = jy(this.current));
  }
  setPrevFrameValue(e = this.current) {
    this.prevFrameValue = e, this.prevUpdatedAt = this.updatedAt;
  }
  /**
   * Adds a function that will be notified when the `MotionValue` is updated.
   *
   * It returns a function that, when called, will cancel the subscription.
   *
   * When calling `onChange` inside a React component, it should be wrapped with the
   * `useEffect` hook. As it returns an unsubscribe function, this should be returned
   * from the `useEffect` function to ensure you don't add duplicate subscribers..
   *
   * ```jsx
   * export const MyComponent = () => {
   *   const x = useMotionValue(0)
   *   const y = useMotionValue(0)
   *   const opacity = useMotionValue(1)
   *
   *   useEffect(() => {
   *     function updateOpacity() {
   *       const maxXY = Math.max(x.get(), y.get())
   *       const newOpacity = transform(maxXY, [0, 100], [1, 0])
   *       opacity.set(newOpacity)
   *     }
   *
   *     const unsubscribeX = x.on("change", updateOpacity)
   *     const unsubscribeY = y.on("change", updateOpacity)
   *
   *     return () => {
   *       unsubscribeX()
   *       unsubscribeY()
   *     }
   *   }, [])
   *
   *   return <motion.div style={{ x }} />
   * }
   * ```
   *
   * @param subscriber - A function that receives the latest value.
   * @returns A function that, when called, will cancel this subscription.
   *
   * @deprecated
   */
  onChange(e) {
    return this.on("change", e);
  }
  on(e, n) {
    var s;
    return e === "change" ? (this.addChangeSubscriber(n), () => this.removeChangeSubscriber(n)) : ((s = this.events || (this.events = {}))[e] || (s[e] = new oy())).add(n);
  }
  /**
   * on("change"), without making a function to unsubscribe, for
   * subscribers that unsubscribe with removeChangeSubscriber().
   */
  addChangeSubscriber(e) {
    var n;
    const s = this.events;
    if (!(s != null && s.change) && !this.changeSubscriber)
      this.changeSubscriber = e;
    else {
      const o = (n = this.events || (this.events = {})).change || (n.change = new oy());
      this.changeSubscriber && (o.add(this.changeSubscriber), this.changeSubscriber = void 0), o.add(e);
    }
  }
  removeChangeSubscriber(e) {
    var n, s;
    this.changeSubscriber === e ? this.changeSubscriber = void 0 : (s = (n = this.events) == null ? void 0 : n.change) == null || s.remove(e), this.stopIfUnobserved();
  }
  /**
   * If we have no more change listeners by the start
   * of the next frame, stop active animations.
   */
  stopIfUnobserved() {
    Or.read(() => {
      var e, n;
      !this.changeSubscriber && !((n = (e = this.events) == null ? void 0 : e.change) != null && n.getSize()) && this.stop();
    });
  }
  clearListeners() {
    this.changeSubscriber = void 0;
    for (const e in this.events)
      this.events[e].clear();
  }
  /**
   * Attaches a passive effect to the `MotionValue`.
   */
  attach(e, n) {
    this.passiveEffect = e, this.stopPassiveEffect = n;
  }
  /**
   * Sets the state of the `MotionValue`.
   *
   * @remarks
   *
   * ```jsx
   * const x = useMotionValue(0)
   * x.set(10)
   * ```
   *
   * @param latest - Latest value to set.
   * @param render - Whether to notify render subscribers. Defaults to `true`
   *
   * @public
   */
  set(e) {
    this.passiveEffect ? this.passiveEffect(e, this.boundUpdateAndNotify || (this.boundUpdateAndNotify = (n) => this.updateAndNotify(n))) : this.updateAndNotify(e);
  }
  setWithVelocity(e, n, s) {
    this.set(n), this.prev = void 0, this.prevFrameValue = e, this.prevUpdatedAt = this.updatedAt - s;
  }
  /**
   * Set the state of the `MotionValue`, stopping any active animations,
   * effects, and resets velocity to `0`.
   */
  jump(e, n = !0) {
    var s;
    n && (this.updatedAt = hn.now(), this.stop()), this.updateAndNotify(e), this.prev = e, this.prevUpdatedAt = this.prevFrameValue = void 0, (s = this.stopPassiveEffect) == null || s.call(this);
  }
  dirty() {
    var s, o;
    const { current: e, changeSubscriber: n } = this;
    n ? n(e) : (o = (s = this.events) == null ? void 0 : s.change) == null || o.notify(e);
  }
  addDependent(e) {
    (this.dependents || (this.dependents = /* @__PURE__ */ new Set())).add(e);
  }
  removeDependent(e) {
    var n;
    (n = this.dependents) == null || n.delete(e);
  }
  updateAndNotify(e) {
    const n = hn.now(), s = this.prev = this.current;
    if (this.updatedAt !== n && (this.prevFrameValue = s, this.prevUpdatedAt = this.updatedAt), this.current = e, this.updatedAt = n, this.canTrackVelocity === null && e !== void 0 && (this.canTrackVelocity = jy(e)), e !== s && (this.dirty(), this.dependents))
      for (const o of this.dependents)
        o.dirty();
  }
  /**
   * Returns the latest state of `MotionValue`
   *
   * @returns - The latest state of `MotionValue`
   *
   * @public
   */
  get() {
    var n, s;
    const e = (s = (n = this.animation) == null ? void 0 : n.liveValue) == null ? void 0 : s.call(n);
    return e === void 0 ? this.current : e;
  }
  /**
   * The value as last set. Unlike get(), this doesn't read an animation
   * running on the compositor, which renders the value itself.
   */
  getCurrent() {
    return this.current;
  }
  /**
   * @public
   */
  getPrevious() {
    return this.prev;
  }
  /**
   * Returns the latest velocity of `MotionValue`
   *
   * @returns - The latest velocity of `MotionValue`. Returns `0` if the state is non-numerical.
   *
   * @public
   */
  getVelocity() {
    const e = hn.now();
    if (!this.canTrackVelocity || this.prevFrameValue === void 0 || e - this.updatedAt > Iy)
      return 0;
    const n = Math.min(this.updatedAt - this.prevUpdatedAt, Iy), { current: s, prevFrameValue: o } = this;
    return /* @__PURE__ */ gM(typeof s == "number" && typeof o == "number" ? s - o : parseFloat(s) - parseFloat(o), n);
  }
  /**
   * Registers a new animation to control this `MotionValue`. Only one
   * animation can drive a `MotionValue` at one time.
   *
   * ```jsx
   * value.start()
   * ```
   *
   * @param animation - A function that starts the provided animation
   */
  start(e) {
    return new Promise((n) => this.run(e, n));
  }
  /**
   * As start(), without making a promise, for animations started
   * internally, which complete through their own controls.
   */
  run(e, n) {
    var l, u;
    this.stop(), this.hasAnimated = !0;
    let s = !1, o;
    o = e(() => {
      var f, h;
      s = !0, (h = (f = this.events) == null ? void 0 : f.animationComplete) == null || h.notify(), this.animation === o && (this.animation = void 0), n == null || n();
    }), s || (this.animation = o), (u = (l = this.events) == null ? void 0 : l.animationStart) == null || u.notify();
  }
  /**
   * Stop the currently active animation.
   *
   * @public
   */
  stop() {
    var e, n;
    this.animation && (this.animation.stop(), (n = (e = this.events) == null ? void 0 : e.animationCancel) == null || n.notify()), this.animation = void 0;
  }
  /**
   * Returns `true` if this value is currently animating.
   *
   * @public
   */
  isAnimating() {
    return !!this.animation;
  }
  /**
   * Destroy and clean up subscribers to this `MotionValue`.
   *
   * The `MotionValue` hooks like `useMotionValue` and `useTransform` automatically
   * handle the lifecycle of the returned `MotionValue`, so this method is only necessary if you've manually
   * created a `MotionValue` via the `motionValue` function.
   *
   * @public
   */
  destroy() {
    var e, n, s, o;
    (e = this.dependents) == null || e.clear(), (s = (n = this.events) == null ? void 0 : n.destroy) == null || s.notify(), this.clearListeners(), this.stop(), (o = this.stopPassiveEffect) == null || o.call(this);
  }
}
function Of(r, e) {
  return new kC(r, e);
}
const zy = (r, e) => e === "zIndex" ? !1 : !!(typeof r == "number" || Array.isArray(r) || typeof r == "string" && // It's animatable if we have a string
(fs.test(r) || r === "0") && // And it contains numbers and/or colors
!r.startsWith("url("));
function EC(r) {
  const e = r[0];
  if (r.length === 1)
    return !0;
  for (let n = 0; n < r.length; n++)
    if (r[n] !== e)
      return !0;
}
function TC(r, e, n, s) {
  const o = r[0];
  if (o === null)
    return !1;
  if (e === "display" || e === "visibility")
    return !0;
  const l = r[r.length - 1], u = zy(o, e), f = zy(l, e);
  return !u || !f ? !1 : EC(r) || (n === "spring" || sm(n)) && s;
}
const MC = {
  type: "spring",
  stiffness: 500,
  damping: 25,
  restSpeed: 10
}, bC = (r) => ({
  type: "spring",
  stiffness: 550,
  damping: r === 0 ? 2 * Math.sqrt(550) : 30,
  restSpeed: 10
}), CC = {
  type: "keyframes",
  duration: 0.8
}, RC = {
  type: "keyframes",
  ease: [0.25, 0.1, 0.35, 1],
  duration: 0.3
}, AC = (r, { keyframes: e }) => e.length > 2 ? CC : ci.has(r) ? r.startsWith("scale") ? bC(e[1]) : MC : RC;
function PC(r, e) {
  if (r != null && r.inherit && e) {
    const { inherit: n, ...s } = r;
    return { ...e, ...s };
  }
  return r;
}
function DC(r, e) {
  const n = (r == null ? void 0 : r[e]) ?? (r == null ? void 0 : r.default) ?? r;
  return n !== r ? PC(n, r) : n;
}
const LC = /* @__PURE__ */ new Set([
  "when",
  "delay",
  "delayChildren",
  "staggerChildren",
  "staggerDirection",
  "repeat",
  "repeatType",
  "repeatDelay",
  "from",
  "elapsed",
  "out",
  "mixer"
]);
function FC(r) {
  for (const e in r)
    if (!LC.has(e))
      return !0;
  return !1;
}
function Uw(r) {
  r.duration = 0, r.type = "keyframes";
}
function NC(r) {
  r.autoplay ?? (r.autoplay = !0), r.delay ?? (r.delay = 0), r.type ?? (r.type = "keyframes"), r.repeat ?? (r.repeat = 0), r.repeatDelay ?? (r.repeatDelay = 0), r.repeatType ?? (r.repeatType = "loop");
}
function OC(r, e) {
  if (r === e)
    return !0;
  let n = 0;
  for (const s in r) {
    if (s !== "delay" && s !== "times" && !IC(r[s], e[s]))
      return !1;
    n++;
  }
  for (const s in e)
    n--;
  return n === 0;
}
const IC = (r, e) => r === e || Array.isArray(r) && Array.isArray(e) && r.length === e.length && r.every((n, s) => n === e[s]);
function jC(r, e, n, s) {
  const o = {
    ease: "easeOut",
    ...e,
    name: r,
    element: s,
    hasOnUpdate: !!e.onUpdate
  };
  o.onUpdate = o.onComplete = o.velocity = void 0, FC(e) || Object.assign(o, AC(r, { keyframes: n })), o.duration && (o.duration = /* @__PURE__ */ Hr(o.duration)), o.repeatDelay && (o.repeatDelay = /* @__PURE__ */ Hr(o.repeatDelay));
  const l = o.type === !1 || o.duration === 0 && !o.repeatDelay, u = !!(Di.instantAnimations || Di.skipAnimations || s != null && s.shouldSkipAnimations || e.skipAnimations);
  return (l || u) && Uw(o), o.allowFlatten = !e.type && !e.ease, NC(o), {
    transition: e,
    base: o,
    isInstant: l,
    isSkipped: u,
    isLong: n.length > 2,
    target: n[1]
  };
}
function zC(r) {
  if (!("ease" in r)) {
    const { ease: e } = r.base;
    r.ease = /* @__PURE__ */ Af(e) ? e : Yl(e);
  }
  return r.ease;
}
function $C(r, e, n, s, o) {
  var f;
  const l = r.plans || (r.plans = {});
  let u = l[e];
  return (!u || !OC(u.transition, n) || u.isLong !== s.length > 2 || u.target !== s[1] && (u.target === 0 || s[1] === 0) || ((f = u.base.element) == null ? void 0 : f.shouldSkipAnimations) !== (o == null ? void 0 : o.shouldSkipAnimations)) && (u = l[e] = jC(e, n, s, o)), u;
}
function $y(r, e) {
  const { type: n, repeat: s = 0, repeatType: o, pseudoElement: l } = r;
  let { duration: u = 300 } = r;
  if (sm(n))
    rm() && ({ duration: u, ease: e } = n.applyToOptions({ ...r }));
  else if (n !== Mi)
    return !1;
  const f = Vw(e === "anticipate" || e === "backInOut" || e === "circInOut" ? Yl(e) : e, u), h = Array.isArray(f);
  return [
    {
      duration: u,
      easing: h ? "linear" : f,
      fill: "both",
      iterations: s + 1,
      direction: o === "reverse" ? "alternate" : "normal",
      pseudoElement: l
    },
    h ? f : void 0
  ];
}
function BC(r, e) {
  const n = [...r];
  if (n[0] === null) {
    const s = e.get();
    n[0] = s ?? n[n.length - 1], s === void 0 && e.set(n[0]);
  }
  return Aw(n), n;
}
function VC(r, e) {
  const { keyframes: n } = r, s = Math.abs(parseFloat(n[1]) - parseFloat(n[0])) || 100, o = [
    r.stiffness,
    r.damping,
    r.mass,
    r.duration,
    r.bounce,
    r.visualDuration,
    r.restDelta,
    r.restSpeed
  ] + "", l = o + s;
  if (!e[l]) {
    const u = U0(r, s, Jl);
    e[l] = {
      ease: u.ease,
      duration: /* @__PURE__ */ Hr(u.duration),
      type: Mi,
      curve: o
    };
  }
  Object.assign(r, e[l]);
}
function UC(r, e, n, s, o) {
  const { options: l } = r, u = (h, p) => {
    const { name: g, type: v, velocity: _, delay: y } = l, E = TC(h, g, v, _);
    if (E || ((Di.instantAnimations || !y) && r.update(Df(h, l, p)), h[0] = h[h.length - 1], Uw(l), l.repeat = 0), l.finalKeyframe = p, l.keyframes = h, o && E && VC(l, o), E && !r.composition && aC(l)) {
      Jx(l, Mi);
      const { plan: w } = r, b = l.type === Mi ? w.waapi ?? (w.waapi = $y(l, w.base.ease)) : $y(l, w.base.ease);
      if (r.isStopped || e.isStopped)
        return;
      if (b)
        try {
          return e.pool(r, n.owner.current, b);
        } catch {
        }
    }
    r.init();
  }, f = s && (s.KeyframeResolver || Lw);
  if (f) {
    const h = new f(l.keyframes, u, l.name, n, s);
    r.resolver = h, h.scheduleResolve();
  } else
    u(BC(l.keyframes, n));
}
const Ww = (r, e, n, s, o = {}, l, u, f, h) => (p) => {
  const g = r || {}, v = DC(o, e) || {}, _ = Array.isArray(s) ? s : [null, s], y = $C(g, e, v, _, u), { base: E } = y, w = y.isSkipped ? 0 : -((o.elapsed || 0) - /* @__PURE__ */ Hr(v.delay || o.delay || 0));
  if (E.from !== void 0 && (_[0] = E.from), (y.isSkipped || y.isInstant && !w) && n.get() !== void 0) {
    const B = Df(_, v);
    if (B !== void 0) {
      Or.update(() => {
        var O, z;
        n.set(B), (O = v.onUpdate) == null || O.call(v, B), p(), (z = v.onComplete) == null || z.call(v);
      });
      return;
    }
  }
  const b = "velocity" in v ? v.velocity : n.getVelocity(), L = l == null ? void 0 : l(e, n, f), j = g.animation || (g.animation = new dw(E.driver)), H = j.options;
  E.autoplay === !1 && (H.autoplay = !1), H.startTime ?? (H.startTime = E.startTime);
  const P = E.isSync ? void 0 : u, R = {
    ...E,
    element: P,
    ease: L ? E.ease : zC(y),
    keyframes: _,
    times: v.times,
    delay: w,
    velocity: b,
    motionValue: n
  }, { type: C } = R, M = L && (C === "spring" || C === Jl) && !b && (g.springs || (g.springs = {})), F = j.add(R, n, y, p);
  return F.composition = L, UC(F, j, n, P, M), r || j.start(), F;
}, WC = (
  // eslint-disable-next-line redos-detector/no-unsafe-regex -- false positive, as it can match a lot of words
  /^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u
);
function HC(r) {
  const e = WC.exec(r);
  if (!e)
    return [,];
  const [, n, s, o] = e;
  return [`--${n ?? s}`, o];
}
function Hw(r, e, n = 1) {
  const [s, o] = HC(r);
  if (!s)
    return;
  const l = window.getComputedStyle(e).getPropertyValue(s);
  if (l) {
    const u = l.trim();
    return Fx(u) ? parseFloat(u) : u;
  }
  return W0(o) ? Hw(o, e, n + 1) : o;
}
const Yw = /* @__PURE__ */ new Set([
  "width",
  "height",
  "top",
  "left",
  "right",
  "bottom",
  ...vs
]), om = (r) => !!(r && r.getVelocity), YC = {
  test: (r) => r === "auto",
  parse: (r) => r
}, XC = (r) => (e) => e.test(r), GC = [Hx, tt, ta, _i, ZM, QM, YC], By = (r) => GC.find(XC(r));
function qC(r) {
  return typeof r == "number" ? r === 0 : r !== null ? r === "none" || r === "0" || Nx(r) : !0;
}
const KC = /* @__PURE__ */ new Set(["auto", "none", "0"]);
function QC(r, e, n) {
  let s = 0, o;
  for (; s < r.length && !o; ) {
    const l = r[s];
    typeof l == "string" && !KC.has(l) && Qx(l) && (o = r[s]), s++;
  }
  if (o && n)
    for (const l of e)
      r[l] !== o && (r[l] = Rw(n, o));
}
class ZC extends Lw {
  /**
   * Passes isAsync to the base constructor rather than setting it as a
   * class field, which would compile to a constructor that spreads
   * `arguments` into super(). That spread is slow in the interpreter,
   * and animate() constructs one resolver per value.
   */
  constructor(e, n, s, o, l) {
    super(e, n, s, o, l, !0);
  }
  /**
   * Keyframes that don't need reading from the DOM, or measuring,
   * resolve straight away rather than in the frame loop's batched read.
   */
  scheduleResolve() {
    if (this.canReadNow() && (this.readKeyframes(), !this.needsMeasurement))
      return this.complete();
    super.scheduleResolve();
  }
  canReadNow() {
    const { unresolvedKeyframes: e, element: n, motionValue: s } = this, o = e[0] ?? (s == null ? void 0 : s.get());
    if (!(n != null && n.current) || o === void 0)
      return !1;
    for (let l = 0; l < e.length; l++)
      if (Hh(l ? e[l] : o))
        return !1;
    return !0;
  }
  readKeyframes() {
    const { unresolvedKeyframes: e, element: n, name: s } = this;
    if (!(n != null && n.current))
      return;
    super.readKeyframes();
    for (let g = 0; g < e.length; g++) {
      let v = e[g];
      if (typeof v == "string" && (v = v.trim(), W0(v))) {
        const _ = Hw(v, n.current);
        _ !== void 0 && (e[g] = _), g === e.length - 1 && (this.finalKeyframe = v);
      }
    }
    if (this.resolveNoneKeyframes(), !Yw.has(s) || e.length !== 2)
      return;
    const [o, l] = e;
    if (typeof o == "number" && typeof l == "number")
      return;
    const u = By(o), f = By(l), h = Hh(o), p = Hh(l);
    if (h !== p && Kh[s]) {
      this.needsMeasurement = !0;
      return;
    }
    if (u !== f)
      if (Ty(u) && Ty(f))
        for (let g = 0; g < e.length; g++) {
          const v = e[g];
          typeof v == "string" && (e[g] = parseFloat(v));
        }
      else Kh[s] && (this.needsMeasurement = !0);
  }
  resolveNoneKeyframes() {
    const { unresolvedKeyframes: e, name: n } = this, s = [];
    for (let o = 0; o < e.length; o++)
      (e[o] === null || qC(e[o])) && s.push(o);
    s.length && QC(e, s, n);
  }
  measure() {
    const { element: e, name: n } = this;
    return Kh[n](window.getComputedStyle(e.current), () => e.measureViewportBox());
  }
  measureInitialState() {
    var l;
    const { element: e, unresolvedKeyframes: n, name: s } = this;
    if (!(e != null && e.current))
      return;
    s === "height" && (this.suspendedScrollY = window.pageYOffset), this.measuredOrigin = this.measure(), n[0] = this.measuredOrigin;
    const o = n[n.length - 1];
    o !== void 0 && ((l = this.motionValue) == null || l.jump(o, !1));
  }
  measureEndState() {
    var l;
    const { element: e, unresolvedKeyframes: n } = this;
    if (!(e != null && e.current))
      return;
    (l = this.motionValue) == null || l.jump(this.measuredOrigin, !1);
    const s = n.length - 1, o = n[s];
    n[s] = this.measure(), o !== null && this.finalKeyframe === void 0 && (this.finalKeyframe = o), this.resolveNoneKeyframes();
  }
}
function JC(r, e) {
  const n = r[r.length - 1];
  for (let s = 1; s <= e; s++) {
    const o = /* @__PURE__ */ N0(0, e, s);
    r.push(ha(n, 1, o));
  }
}
const am = [];
function eR(r) {
  Xw(r), am.unshift(r);
}
function Xw(r) {
  Cf(am, r);
}
function tR(r) {
  return am.find((e) => e.test(r));
}
function Gw(r, e, n = {}, s, o) {
  var y;
  im();
  const l = [], { velocity: u, path: f } = n, h = o || {}, p = n.reduceMotion ?? (s == null ? void 0 : s.shouldReduceMotion);
  f != null && f.animateValues && s && (e = { ...e }, f.animateValues(r, e, n, 0, l));
  let g = !1;
  const v = (s == null ? void 0 : s.current) instanceof HTMLElement;
  if (v)
    for (const E in e)
      g || (g = ci.has(E));
  for (const E in e) {
    if (E === "transition" || E === "transitionEnd")
      continue;
    const w = e[E];
    if (w === void 0)
      continue;
    const b = r(E), L = b.get();
    if (L !== void 0 && !b.isAnimating() && !Array.isArray(w) && w === L && !u) {
      Or.update(() => b.set(w));
      continue;
    }
    b.run(Ww(h, E, b, w, p && Yw.has(E) ? { type: !1 } : n, hC, s, g)), b.animation && l.push(b.animation), v && !(ci.has(E) || Nf.has(E) || E.startsWith("origin") || E.startsWith("transition")) && lw(s.current, b);
  }
  o || ((y = h.animation) == null || y.start());
  const { transitionEnd: _ } = e;
  if (_) {
    const E = () => Or.update(() => {
      for (const w in _)
        r(w).set(_[w]);
    });
    l.length ? Promise.all(l).then(E) : E();
  }
  return l;
}
function nR(r, e, n, s, o) {
  return Gw((l) => {
    let u = r.getValue(l);
    if (!u) {
      const f = e[l], h = iR(f) ?? r.readValue(l, f);
      u = r.getValue(l, h);
    }
    return u;
  }, e, n, s, o);
}
const rR = (r, e, n, s, o, l) => nR(r.node(e), n, s, o, l);
function iR(r) {
  const e = Array.isArray(r) ? r[0] : void 0;
  return e === null ? void 0 : e;
}
const lm = /* @__PURE__ */ new WeakMap();
function sR(r) {
  return F0(r) && "offsetHeight" in r && !("ownerSVGElement" in r);
}
function um(r) {
  return F0(r) && "ownerSVGElement" in r;
}
const Us = {};
function oR(r, e, n) {
  var s;
  if (r == null)
    return [];
  if (r instanceof EventTarget)
    return [r];
  if (typeof r == "string") {
    const o = e ? e.current : ((s = Us.current) == null ? void 0 : s.root) || document, l = (n == null ? void 0 : n[r]) ?? o.querySelectorAll(r);
    return l ? Array.from(l) : [];
  }
  return Array.from(r).filter((o) => o != null);
}
const Vy = () => ({ min: 0, max: 0 }), aR = () => ({
  x: Vy(),
  y: Vy()
}), lR = {}, Uy = /* @__PURE__ */ new Map();
function uR(r) {
  let e = Uy.get(r);
  if (!e) {
    const n = {
      nodes: [],
      flush: () => {
        const { nodes: s } = n;
        n.nodes = [];
        for (let o = 0; o < s.length; o++)
          s[o].flush();
        n.nodes.length && r(n.flush);
      }
    };
    Uy.set(r, e = n);
  }
  return e;
}
class cR {
  /**
   * @param step - The frameloop step writes are scheduled in. Defaults
   * to `frame.render`. Nodes that feed a render loop running in
   * `frame.render` (GPU scenes) should write in `frame.preRender`.
   * @param isSync - During a frame, write each change as it's made
   * rather than in `step`, for subjects a write can't make the browser
   * lay out, like plain objects and 3D scenes. Outside a frame, changes
   * still wait for `step`.
   */
  constructor(e = Or.render, n) {
    this.step = e, this.isSync = n, this.current = null, this.latestValues = {}, this.values = /* @__PURE__ */ new Map(), this.bindings = {}, this.pending = [], this.numPending = 0, this.batch = uR(e);
  }
  /**
   * Bind `value` to `name`, writing it with `render` whenever it changes.
   *
   * @param render - Writes to the subject. Reads `latestValues`, or the
   * motion value itself. Keys that write the same thing pass the same
   * function, marked `shared`.
   */
  set(e, n, s) {
    this.unbind(e);
    const { latestValues: o, isSync: l, onChange: u } = this, f = {
      render: s,
      value: n,
      onChange: void 0
    };
    if (this.bindings[e] = f, n) {
      this.values.set(e, n);
      const h = n.get();
      h !== void 0 && (o[e] = h, s && !this.isSilent && this.schedule(s)), n.addChangeSubscriber(f.onChange = (p) => {
        l && ui.isProcessing ? s == null || s(p) : (o[e] = p, u == null || u.call(this, e), s && this.schedule(s));
      });
    } else s && this.schedule(s);
    return () => {
      this.bindings[e] === f && (this.unbind(e), this.values.delete(e));
    };
  }
  unbind(e) {
    const n = this.bindings[e];
    if (!n)
      return;
    const { render: s } = n;
    if (this.stop(n), s)
      if (s.shared)
        this.schedule(s);
      else {
        const { pending: o } = this;
        for (let l = 0; l < this.numPending; l++)
          o[l] === s && (o[l] = o[--this.numPending]);
      }
    this.bindings[e] = void 0;
  }
  /**
   * Stop a binding listening to its value.
   */
  stop({ value: e, onChange: n, stop: s }) {
    n && e.removeChangeSubscriber(n), s == null || s();
  }
  /**
   * Bind a key to the subject, with the motion value it has, if any.
   */
  bindValue(e, n) {
    this.bind ? this.bind(this.current, this, e, n) : this.set(e, n);
  }
  /**
   * Add a motion value and bind it to the subject, if there is one.
   * A value that starts undefined (it's read from the subject when it
   * animates) leaves the key's latest value in place.
   */
  addValue(e, n) {
    if (n === this.values.get(e))
      return;
    if (this.current)
      return this.bindValue(e, n);
    this.unbind(e), this.values.set(e, n);
    const s = n.get();
    s !== void 0 && (this.latestValues[e] = s);
  }
  /**
   * Remove a motion value and what binds it to the subject.
   */
  removeValue(e) {
    this.unbind(e), this.values.delete(e), delete this.latestValues[e];
  }
  getValue(e, n) {
    var o;
    let s = this.values.get(e);
    return !s && n !== void 0 && (s = Of(n ?? ((o = this.getDefaultValue) == null ? void 0 : o.call(this, e)), {
      owner: this
    }), this.addValue(e, s)), s;
  }
  /**
   * The current value of a key, read from the subject if the node has
   * never been given one.
   */
  readValue(e, n) {
    var s;
    return this.latestValues[e] ?? (this.current && ((s = this.read) == null ? void 0 : s.call(this, this.current, e, n)));
  }
  queue(e) {
    const { pending: n, numPending: s } = this;
    for (let o = 0; o < s; o++)
      if (n[o] === e)
        return;
    n[this.numPending++] = e;
  }
  /**
   * Have the node flushed in its step. `immediate`, so a flush asked
   * for by something else in the same step runs in this frame.
   */
  requestFlush() {
    if (this.isScheduled)
      return;
    this.isScheduled = !0;
    const { batch: e } = this;
    e.nodes.length || this.step(e.flush, !1, !0), e.nodes.push(this);
  }
  schedule(e) {
    this.requestFlush(), this.queue(e);
  }
  /**
   * Run the pending writes. Resetting the count first means a write
   * scheduled while flushing lands in the next frame, as with the
   * frameloop itself.
   */
  flush() {
    this.isScheduled = !1, this.isAllPending && (this.isAllPending = !1, this.queueAll());
    const { pending: e, numPending: n } = this;
    this.numPending = 0;
    for (let s = 0; s < n; s++)
      e[s]();
  }
  /**
   * Queue every key that has a value, or with `test`, those it passes.
   * One that hasn't been read from the subject yet has nothing to
   * write, and writing first could change what is read.
   */
  queueAll(e) {
    var o;
    const { bindings: n, latestValues: s } = this;
    for (const l in n) {
      const u = (o = n[l]) == null ? void 0 : o.render;
      u && s[l] !== void 0 && (!e || e(l)) && this.queue(u);
    }
  }
  /**
   * Write every key now, e.g. so the subject can be measured.
   */
  render() {
    this.current && (this.isAllPending = !0, this.flush());
  }
  measureViewportBox() {
    return aR();
  }
  getProps() {
    return lR;
  }
}
function cm(r, { step: e, sync: n, nodes: s, ...o } = {}) {
  const l = /* @__PURE__ */ new WeakMap(), u = (p) => {
    const g = s == null ? void 0 : s.get(p);
    return (g == null ? void 0 : g.bind) === r ? g : l.get(p);
  }, f = (p) => {
    let g = u(p);
    return g || (g = new cR(e, n), g.current = p, g.bind = r, g.read = o.read, (s && !s.has(p) ? s : l).set(p, g)), g;
  };
  return Object.assign((p, g) => {
    const v = f(p), _ = [];
    for (const y in g)
      _.push(r(p, v, y, g[y]));
    return () => {
      for (const y of _)
        y();
    };
  }, o, {
    get: (p, g) => {
      var v;
      return (v = u(p)) == null ? void 0 : v.getValue(g);
    },
    flush: (p) => {
      var g;
      return (g = u(p)) == null ? void 0 : g.flush();
    },
    state: u,
    node: f
  });
}
const fm = (r, e, n) => {
  const s = r.shared || (r.shared = {});
  return s[e] || (s[e] = Object.assign(n(), { shared: !0 }));
}, fR = /^(c[xy]|r[xy]?)$/, Yc = (r, e) => Ql(r.latestValues[e], na[e] || (fR.test(e) ? tt : void 0)), dR = {}, hR = (r, e, n) => {
  const s = fm(e, "transform", () => {
    const u = [], f = (_) => {
      var y, E;
      return (E = (y = e.values) == null ? void 0 : y.get(_)) == null ? void 0 : E.isAnimating();
    }, h = e.scheduleRender ? void 0 : u, { style: p } = r, g = r.ownerSVGElement !== void 0 && r.tagName !== "svg", v = () => {
      var b, L, j;
      (b = df.get(r)) == null || b.check();
      const { latestValues: _ } = e;
      if (_.transform)
        return;
      const { transformTemplate: y } = e.getProps(), E = Ow(_, y ? {} : dR, y, h), w = E === "none" && p.transform && p.transform !== "none" && u.some(f);
      p.transform = w ? "translateX(0px)" : E, w && ((L = e.schedule) == null || L.call(e, v)), g && (p.transformOrigin || (p.transformOrigin = "50% 50%"), p.transformBox || (p.transformBox = _.transformBox || ((j = e.getProps().style) == null ? void 0 : j.transformBox) || "fill-box"));
    };
    return Object.assign(v, { keys: u });
  }), { keys: o } = s, l = n ? vs.indexOf(n) : -1;
  if (l >= 0 && !o.includes(n)) {
    let u = o.length;
    for (; u && vs.indexOf(o[u - 1]) > l; )
      u--;
    o.splice(u, 0, n);
  }
  return s;
}, qw = (r, e, n) => ci.has(n) ? hR(r, e, n) : n.startsWith("origin") ? fm(e, "origin", () => () => {
  r.style.transformOrigin = `${Yc(e, "originX") ?? "50%"} ${Yc(e, "originY") ?? "50%"} ${Yc(e, "originZ") ?? 0}`;
}) : pR(r, e, n), pR = (r, e, n) => {
  const s = Nf.has(n);
  return () => {
    var o, l;
    if (!s) {
      const u = (o = e.values) == null ? void 0 : o.get(n);
      u != null && u.isAnimating() && ((l = Wc.mark) == null || l.call(Wc, r, u));
    }
    cf(r, n, Yc(e, n));
  };
}, mR = (r, e, n, s) => e.set(n, s, qw(r, e, n)), gR = (r) => sR(r) || um(r), Kw = (r, e) => {
  if (ci.has(e))
    return Vb(r, e);
  const n = getComputedStyle(r), s = Pf(e) ? n.getPropertyValue(e) : n[e];
  return typeof s == "string" && s.trim() || 0;
}, Wy = /* @__PURE__ */ cm(mR, {
  nodes: lm
});
function e0(r) {
  return r.replace(/([A-Z])/g, (e) => `-${e.toLowerCase()}`);
}
const vR = [
  "transform",
  "opacity",
  "clipPath",
  "filter",
  "offsetDistance",
  "offsetPath",
  "offsetRotate",
  "offsetAnchor"
];
function yR(r, e) {
  if (!(e in r))
    return !1;
  const n = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(r), e) || Object.getOwnPropertyDescriptor(r, e);
  return n && typeof n.set == "function";
}
const Hy = (r, { latestValues: e }, n, s = n) => {
  const o = yR(r, s);
  !o && (s.startsWith("data") || s.startsWith("aria")) && (s = e0(s));
  const l = na[n] || na[s];
  return o ? () => {
    r[s] = Ql(e[n], na[n]);
  } : () => {
    const u = Ql(e[n], l);
    u == null ? r.removeAttribute(s) : r.setAttribute(s, String(u));
  };
}, _R = (r) => ci.has(r) || r.startsWith("origin") || Pf(r), xR = (r, e, n) => {
  const { latestValues: s } = e;
  return n.startsWith("path") && !ci.has(n) ? n === "pathOffset" ? () => {
    r.setAttribute("pathLength", "1"), r.setAttribute("stroke-dashoffset", `${-s.pathOffset}`);
  } : fm(e, "dash", () => () => {
    const { pathLength: o = 1, pathSpacing: l } = s;
    r.setAttribute("pathLength", "1"), r.setAttribute("stroke-dasharray", `${o} ${l ?? 1 - Number(o)}`);
  }) : n.startsWith("attr") ? Hy(r, e, n, Qw(n)) : n === "d" ? () => {
    var l;
    const o = (l = s.d) == null ? void 0 : l.replace(/path\(|["')]/g, "");
    o === void 0 ? r.removeAttribute(n) : r.setAttribute(n, o);
  } : (_R(n) || n in r.style && !(n === "offset" && r.tagName === "stop") ? qw : Hy)(r, e, n);
}, wR = (r, e, n, s) => e.set(n, s, xR(r, e, n)), SR = (r, e) => {
  var n;
  return ci.has(e) ? ((n = na[e]) == null ? void 0 : n.default) || 0 : Pf(e) || vR.includes(e) ? Kw(r, e) || r.getAttribute(e0(e)) || 0 : (e = Qw(e), r.getAttribute(e0(e)) ?? r.getAttribute(e) ?? void 0);
}, Yy = /* @__PURE__ */ cm(wR, {
  nodes: lm
});
function Qw(r) {
  return r.replace(/^attr([A-Z])/, (e, n) => n.toLowerCase());
}
function kR({ top: r, left: e, right: n, bottom: s }) {
  return {
    x: { min: e, max: n },
    y: { min: r, max: s }
  };
}
function ER(r, e) {
  return r;
}
function TR(r, e) {
  return kR(ER(r.getBoundingClientRect()));
}
const MR = () => (Object.assign(Wy, {
  test: gR,
  read: Kw
}), Object.assign(Yy, { test: um, read: SR }), [Wy, Yy]), bR = /* @__PURE__ */ MR();
function CR() {
  return TR(this.current);
}
function RR(r) {
  const e = bR[um(r) ? 1 : 0], n = lm.get(r) || e.node(r);
  return n.KeyframeResolver || (n.KeyframeResolver = ZC, n.measureViewportBox = CR, n.read || (n.read = e.read)), n;
}
function AR(r, e, n, s = RR(r), o) {
  var l;
  return (l = Us.current) == null || l.track(r), Gw((u) => s.getValue(u, null), e, n, s, o);
}
const PR = /* @__PURE__ */ cm((r, e, n, s) => e.set(n, s, (o = s.get()) => {
  r[n] = o;
}), {
  test: (r) => F0(r),
  read: (r, e) => {
    const n = r[e];
    return typeof n == "string" || typeof n == "number" ? n : void 0;
  },
  sync: !0
});
function Zw(r, e, n) {
  im();
  const s = om(r) ? r : Of(r);
  return s.run(Ww(void 0, "", s, e, n)), s.animation;
}
const Xy = /* @__PURE__ */ new WeakMap();
function DR({ root: r, ...e }) {
  const n = r || document;
  let s = Xy.get(n);
  s || Xy.set(n, s = {});
  const o = JSON.stringify(e);
  if (!s[o]) {
    const l = /* @__PURE__ */ new WeakMap();
    s[o] = {
      handlers: l,
      observer: new IntersectionObserver((u) => {
        for (let f = 0; f < u.length; f++) {
          const h = u[f], p = l.get(h.target);
          typeof p == "function" ? p(h) : p == null || p.forEach((g) => g(h));
        }
      }, { root: r, ...e })
    };
  }
  return s[o];
}
function LR({ observer: r, handlers: e }, n, s) {
  const o = e.get(n);
  o ? (r.unobserve(n), typeof o == "function" ? e.set(n, /* @__PURE__ */ new Set([o, s])) : o.add(s)) : e.set(n, s), r.observe(n);
}
function FR({ observer: r, handlers: e }, n, s) {
  const o = e.get(n);
  if (o) {
    if (typeof o == "function") {
      if (o !== s)
        return;
    } else if (!o.delete(s) || o.size)
      return;
    e.delete(n), r.unobserve(n);
  }
}
function NR(r, e, n) {
  const s = DR(e);
  return LR(s, r, n), () => FR(s, r, n);
}
function dm(r) {
  return typeof r == "object" && !Array.isArray(r);
}
function Jw(r, e, n, s) {
  return r == null ? [] : typeof r == "string" && dm(e) ? oR(r, n, s) : r instanceof NodeList ? Array.from(r) : Array.isArray(r) ? r.filter((o) => o != null) : [r];
}
function OR(r, e, n) {
  return r * (e + 1) + n * e;
}
function e2(r, e) {
  if (e.has(r))
    return e.get(r);
  const [, n, s] = r.match(/^(.+?)([+-][\d.]+)$/) || [];
  return e.has(n) ? Math.max(0, e.get(n) + parseFloat(s)) : void 0;
}
function IR(r, e, n, s) {
  return typeof e == "number" ? e : e.startsWith("-") || e.startsWith("+") ? Math.max(0, r + parseFloat(e)) : e === "<" ? n : e.startsWith("<") ? Math.max(0, n + parseFloat(e.slice(1))) : e2(e, s) ?? r;
}
function jR(r, e, n) {
  for (let s = 0; s < r.length; s++) {
    const o = r[s];
    o.at > e && o.at < n && (Cf(r, o), s--);
  }
}
function zR(r, e, n, s, o, l) {
  let u = Gy.get(r);
  if (u === void 0) {
    u = -1 / 0;
    for (const { at: f } of r)
      f > u && (u = f);
  }
  u > o && jR(r, o, l);
  for (let f = 0; f < e.length; f++) {
    const h = ha(o, l, s[f]);
    h > u && (u = h), r.push({
      value: e[f],
      at: h,
      easing: /* @__PURE__ */ zx(n, f)
    });
  }
  Gy.set(r, u);
}
const Gy = /* @__PURE__ */ new WeakMap();
function $R(r, e, n = 0) {
  const s = e + 1 + e * n;
  for (let o = 0; o < r.length; o++)
    r[o] = r[o] / s;
}
function BR(r, e) {
  return r.at === e.at ? r.value === null ? 1 : e.value === null ? -1 : 0 : r.at - e.at;
}
const VR = "easeInOut", UR = 20;
function WR(r, { defaultTransition: e = {}, ...n } = {}, s, o, l) {
  const u = e.duration || 0.3, f = /* @__PURE__ */ new Map(), h = /* @__PURE__ */ new Map(), p = {}, g = /* @__PURE__ */ new Map();
  let v = 0, _ = 0, y = 0;
  const E = (L, j) => {
    let H = j;
    const P = (R) => typeof R == "number" ? j + R : IR(_, R, v, g);
    for (let R = 0; R < L.length; R++) {
      const C = L[R];
      if (typeof C == "string") {
        g.set(C, _);
        continue;
      } else if (!Array.isArray(C)) {
        const U = C.at === void 0 ? _ : P(C.at);
        "sequence" in C ? (v = _ = U, _ = E(C.sequence, U), v = U, H = Math.max(H, _)) : g.set(C.name, U);
        continue;
      }
      let [M, F, B = {}] = C;
      B.at !== void 0 && (_ = P(B.at));
      let O = 0;
      const z = (U, N, I, S = 0, oe = 0) => {
        const $ = HR(U), { delay: te = 0, times: ie = K0($), type: k = e.type || "keyframes", repeat: A, repeatType: K, repeatDelay: ge = 0, ...ce } = N;
        let { ease: ne = e.ease || "easeOut", duration: Q } = N;
        I.mixer || (I.mixer = N.mixer);
        const D = typeof te == "function" ? te(S, oe) : te, W = $.length, Y = sm(k) ? k : o == null ? void 0 : o[k || "keyframes"];
        if (W <= 2 && Y) {
          let ve = 100;
          if (W === 2 && GR($)) {
            const pe = $[1] - $[0];
            ve = Math.abs(pe);
          }
          const fe = {
            ...e,
            ...ce
          };
          Q !== void 0 && (fe.duration = /* @__PURE__ */ Hr(Q));
          const de = U0(fe, ve, Y);
          ne = de.ease, Q = de.duration;
        }
        Q ?? (Q = u);
        const q = _ + D;
        ie.length === 1 && ie[0] === 0 && (ie[1] = 1);
        const re = ie.length - $.length;
        if (re > 0 && JC(ie, re), $.length === 1 && $.unshift(null), A && A < UR) {
          const ve = Q > 0 ? ge / Q : 0;
          Q = OR(Q, A, ge);
          const fe = [...$], de = [...ie];
          ne = Array.isArray(ne) ? [...ne] : [ne];
          const pe = [...ne], G = K === "reverse" || K === "mirror";
          let Me = fe, X = pe;
          G && (Me = [...fe].reverse(), K === "reverse" && (X = [...pe].reverse().map((Z) => typeof Z == "function" ? /* @__PURE__ */ O0(Z) : Z)));
          for (let Z = 0; Z < A; Z++) {
            const ue = G && Z % 2 === 0, ae = ue ? Me : fe, le = ue ? X : pe, _e = (Z + 1) * (1 + ve);
            ve > 0 && ($.push($[$.length - 1]), ie.push(_e), ne.push("linear")), $.push(...ae);
            for (let be = 0; be < ae.length; be++)
              ie.push(de[be] + _e), ne.push(be === 0 ? "linear" : /* @__PURE__ */ zx(le, be - 1));
          }
          $R(ie, A, ve);
        }
        const me = q + Q;
        zR(I, $, ne, ie, q, me), O = Math.max(D + Q, O), y = Math.max(me, y);
      };
      if (om(M)) {
        const U = qy(M, h);
        z(F, B, Ky("default", U));
      } else {
        const U = Jw(M, F, s, p), N = U.length;
        for (let I = 0; I < N; I++) {
          F = F, B = B;
          const S = U[I], oe = qy(S, h);
          for (const $ in F)
            z(F[$], YR(B, $), Ky($, oe), I, N);
        }
      }
      v = _, _ += O, H = Math.max(H, _);
    }
    return H;
  };
  E(r, 0), l && (l.duration = y, l.labels = g);
  const { type: w, ...b } = e;
  return h.forEach((L, j) => {
    for (const H in L) {
      const P = L[H];
      P.sort(BR);
      const R = [], C = [], M = [];
      for (let B = 0; B < P.length; B++) {
        const { at: O, value: z, easing: U } = P[B];
        R.push(z), C.push(/* @__PURE__ */ N0(0, y, O)), M.push(U || "easeOut");
      }
      C[0] !== 0 && (C.unshift(0), R.unshift(R[0]), M.unshift(VR)), C[C.length - 1] !== 1 && (C.push(1), R.push(null)), f.has(j) || f.set(j, {
        keyframes: {},
        transition: {}
      });
      const F = f.get(j);
      F.keyframes[H] = R, F.transition[H] = {
        ...b,
        duration: y,
        ease: M,
        times: C,
        mixer: P.mixer || e.mixer,
        ...n
      };
    }
  }), f;
}
function qy(r, e) {
  return !e.has(r) && e.set(r, {}), e.get(r);
}
function Ky(r, e) {
  return e[r] || (e[r] = []), e[r];
}
function HR(r) {
  return Array.isArray(r) ? r : [r];
}
function YR(r, e) {
  return r && r[e] ? {
    ...r,
    ...r[e]
  } : { ...r };
}
const XR = (r) => typeof r == "number", GR = (r) => r.every(XR);
function qR(r, e) {
  return om(r) || typeof r == "number" || typeof r == "string" && !dm(e);
}
function t2(r, e, n, s, o) {
  var u;
  const l = [];
  if (qR(r, e))
    l.push(Zw(r, dm(e) && e.default || e, n && (n.default || n)));
  else {
    if (r == null)
      return l;
    const f = Jw(r, e, s), h = f.length, p = o || {};
    for (let g = 0; g < h; g++) {
      const v = f[g], _ = typeof (n == null ? void 0 : n.delay) == "function" ? { ...n, delay: n.delay(g, h) } : n;
      v instanceof Element ? l.push(...AR(v, e, _, void 0, p)) : l.push(...rR(tR(v) ?? PR, v, e, _, void 0, p));
    }
    o || ((u = p.animation) == null || u.start());
  }
  return l;
}
function KR(r, e, n, s) {
  var p, g;
  const o = [], l = r.map((v) => {
    if (Array.isArray(v) && typeof v[0] == "function") {
      const _ = v[0], y = Of(0);
      return y.on("change", _), v.length === 1 ? [y, [0, 1]] : v.length === 2 ? [y, [0, 1], v[1]] : [y, v[1], v[2]];
    }
    return v;
  }), u = WR(l, e, n, { spring: Jl }, s), f = (e == null ? void 0 : e.reduceMotion) ?? ((p = e == null ? void 0 : e.defaultTransition) == null ? void 0 : p.reduceMotion), h = {};
  return u.forEach(({ keyframes: v, transition: _ }, y) => {
    o.push(...t2(y, v, {
      ..._,
      reduceMotion: f
    }, void 0, h));
  }), (g = h.animation) == null || g.start(), o;
}
let Qy = 0;
function Fo({ repeat: r = 0, repeatDelay: e = 0, repeatType: n = "loop", delay: s = 0 }, o, l, u) {
  const f = o + e, h = u === void 0;
  if (h) {
    const p = Math.max(0, l - s);
    u = f && p > 0 ? Math.min(r, Math.ceil(p / f - 1e-9) - 1) : 0, l = Math.min(p - u * f, o);
  }
  return n !== "loop" && u % 2 && (l = o - l), [u, h ? l : s + u * f + l];
}
function QR(r, e) {
  const n = [...r], s = typeof n[0] == "function" ? Math.max(1, n.length - 1) : 2;
  return n[s] = { ...n[s], at: e }, n;
}
const Zy = (r, e) => e === void 0 ? r : { name: r, at: e };
function Jy(r) {
  r.pause(), r.time = 0, r.stop();
}
class ra {
  /**
   * `animations` are already running animations of `items`, as
   * animate() makes them. The timeline plays these until it's first
   * changed, so it costs nothing over the animations themselves until
   * then.
   */
  constructor(e = [], n = {}, s) {
    this.options = n, this.entries = [], this.repeatIndex = 0, this.prevTime = 0, this.markers = [], this.labels = /* @__PURE__ */ new Map(), this.totalDuration = 0, this.isDirty = !1, this.isDone = !1, this.isRebuilding = !1, this.playbackSpeed = 1, this.motionScope = Us.current, this.isKilled = !1, this.isWrapped = !1, this.stop = () => {
      var o;
      this.flush(), (o = this.group) == null || o.stop();
    }, im(), this.isPaused = n.autoplay === !1, this.newFinished(), e.forEach((o) => this.add(o)), s ? (this.isDirty = !1, this.isWrapped = !0, this.group = new sy(s), this.watch()) : (this.invalidate(), this.flush());
  }
  /**
   * Add a segment, label or timeline. `at` overrides any `at` already
   * on the segment. The item itself is the handle for `move()` and
   * `remove()`.
   */
  add(e, n) {
    return e instanceof ra && e.adopt(this), this.push({ item: e, at: n });
  }
  /**
   * Fire a callback when the playhead crosses `at`, in either direction.
   * It receives the direction: 1 forwards, -1 backwards.
   */
  call(e, n) {
    return this.push({
      item: e,
      at: n,
      marker: { name: "_m" + Qy++, time: 0, callback: e }
    });
  }
  /**
   * Pause when the playhead reaches `at`.
   */
  addPause(e, n) {
    return this.push({
      item: n || {},
      at: e,
      marker: { name: "_m" + Qy++, time: 0, callback: n, pause: !0 }
    });
  }
  /**
   * Change where an item starts.
   */
  move(e, n) {
    return this.entries.forEach((s) => {
      s.item === e && (s.at = n);
    }), this.invalidate();
  }
  /**
   * Remove a segment, label, callback or timeline.
   */
  remove(e) {
    return e instanceof ra && (e.parent = void 0), this.entries = this.entries.filter((n) => n.item !== e), this.invalidate();
  }
  clear() {
    return this.entries = [], this.invalidate();
  }
  /**
   * The time of a label in seconds, or `undefined` if there's no label
   * with this name.
   */
  getLabelTime(e) {
    return this.flush(), this.labels.get(e);
  }
  /**
   * Jump to a time in seconds or a label.
   */
  seek(e) {
    return this.time = this.resolve(e), this;
  }
  /**
   * Play forwards or backwards to a time or label, then pause there.
   */
  playTo(e) {
    const n = this.resolve(e), s = this.iterationDuration, o = this.time, [l] = Fo(this.options, s, o), u = Fo(this.options, s, n, l)[1], f = Math.abs(this.speed);
    return this.speed = u < o ? -f : f, this.stopAt = n, this.clock || this.invalidate(), this.play(), this;
  }
  reverse() {
    return this.speed = -this.speed, this.play(), this;
  }
  get progress() {
    return this.duration ? this.time / this.duration : 0;
  }
  set progress(e) {
    this.time = e * this.duration;
  }
  get time() {
    var e;
    return ((e = this.active()) == null ? void 0 : e.time) ?? 0;
  }
  set time(e) {
    this.flush(), this.prevTime = e, this.group && (this.group.time = e), this.repeatIndex = this.currentRepeat();
  }
  get speed() {
    return this.playbackSpeed;
  }
  set speed(e) {
    this.playbackSpeed = e, this.group && (this.group.speed = e);
  }
  get duration() {
    return this.flush(), this.isWrapped ? this.group.duration : this.totalDuration;
  }
  get iterationDuration() {
    return this.flush(), this.isWrapped ? this.group.iterationDuration : this.totalDuration;
  }
  get state() {
    var e;
    return ((e = this.active()) == null ? void 0 : e.state) ?? "idle";
  }
  get startTime() {
    var e;
    return ((e = this.active()) == null ? void 0 : e.startTime) ?? null;
  }
  play() {
    var e;
    this.flush(), this.isPaused = !1, (e = this.group) == null || e.play(), this.isDone && (this.newFinished(), this.watch());
  }
  pause() {
    var e;
    this.flush(), this.isPaused = !0, (e = this.group) == null || e.pause();
  }
  cancel() {
    var e;
    this.flush(), (e = this.group) == null || e.cancel();
  }
  complete() {
    var e;
    this.flush(), (e = this.group) == null || e.complete();
  }
  attachTimeline(e) {
    var n;
    return tC(), this.flush(), this.scrollTimeline = e, this.detachScroll = (n = this.group) == null ? void 0 : n.attachTimeline(e), () => {
      var s;
      this.scrollTimeline = void 0, (s = this.detachScroll) == null || s.call(this);
    };
  }
  then(e, n) {
    return this.finished.then(e, n);
  }
  /**
   * The current animations, if any are running. Skipped animations
   * (skipAnimations, reduced motion) can leave the group empty.
   */
  active() {
    var e;
    return this.flush(), (e = this.group) != null && e.animations.length ? this.group : void 0;
  }
  push(e) {
    return this.entries.push(e), this.invalidate();
  }
  /**
   * Schedule a rebuild. A nested timeline passes changes up, as it's
   * built as part of its parent.
   */
  invalidate() {
    return this.parent ? this.parent.invalidate() : this.isDirty || (this.isDirty = !0, queueMicrotask(() => this.flush())), this;
  }
  /**
   * Apply pending changes now, so reads straight after a change
   * reflect it.
   */
  flush() {
    this.isDirty && !this.parent && !this.isKilled && this.build();
  }
  adopt(e) {
    this.group && (Jy(this.group), this.group = void 0), this.isDirty = !1, this.parent = e;
  }
  build() {
    var O;
    const e = this.isWrapped ? this.group.iterationDuration : this.totalDuration;
    this.isDirty = !1, this.isWrapped = !1;
    const n = this.group;
    let s = 0;
    n && (this.isRebuilding = !0, this.scrollTimeline ? ((O = this.detachScroll) == null || O.call(this), n.cancel()) : (s = n.animations.length ? n.time : 0, Jy(n)), this.isRebuilding = !1);
    const { defaultTransition: o, onComplete: l, onUpdate: u, onRepeat: f, onReverseComplete: h, autoplay: p, scope: g, ...v } = this.options, _ = {};
    (g == null ? void 0 : g.reduceMotion) !== void 0 && (_.reduceMotion = g.reduceMotion), (g == null ? void 0 : g.skipAnimations) !== void 0 && (_.skipAnimations = g.skipAnimations), Object.assign(_, v);
    const y = /* @__PURE__ */ new Map(), E = {}, w = Us.current;
    Us.current = this.motionScope;
    let b;
    try {
      b = KR(this.toSequence(y), { defaultTransition: o, ..._ }, g, E);
    } finally {
      Us.current = w;
    }
    const L = E.labels;
    let j = _.duration ?? E.duration;
    const H = E.duration ? j / E.duration : 1;
    if (L.forEach((z, U) => L.set(U, z * H)), this.markers = [], y.forEach((z, U) => {
      z.time = L.get(U), L.delete(U), j = Math.max(j, z.time), this.markers.push(z);
    }), this.markers.sort((z, U) => z.time - U.time), this.labels = L, this.totalDuration = j, this.clock = this.clockAnimation = void 0, this.markers.length || this.stopAt !== void 0 || u || f) {
      const z = this.clock = Of(0);
      z.on("change", (U) => z === this.clock && this.onClock(U)), b.unshift(this.clockAnimation = Zw(z, [0, j], {
        ..._,
        duration: j,
        ease: "linear"
      }));
    }
    const P = this.group = new sy(b), { delay: R = 0, repeat: C = 0, repeatDelay: M = 0 } = this.options, [F, B] = Fo(this.options, e, s);
    s > R && (s = Fo(this.options, j, Math.min(B, j), F)[1]), this.isDone && s < R + (C + 1) * (j + M) - M && this.newFinished(), this.scrollTimeline ? this.detachScroll = P.attachTimeline(this.scrollTimeline) : (P.speed = this.playbackSpeed, this.isPaused && P.pause(), s && (P.time = s)), this.repeatIndex = this.currentRepeat(), this.prevTime = s || -1, this.watch();
  }
  toSequence(e) {
    return this.entries.map(({ item: n, at: s, marker: o }) => o ? (e.set(o.name, o), Zy(o.name, s)) : n instanceof ra ? { sequence: n.toSequence(e), at: s } : typeof n == "string" ? Zy(n, s) : s === void 0 ? n : Array.isArray(n) ? QR(n, s) : { ...n, at: s });
  }
  resolve(e) {
    return this.flush(), typeof e == "number" ? e : e2(e, this.labels) ?? this.time;
  }
  /**
   * The repeat the clock is in, from its time across all repeats.
   */
  currentRepeat() {
    var e;
    return Fo(this.options, this.totalDuration, ((e = this.clockAnimation) == null ? void 0 : e.time) ?? 0)[0];
  }
  onClock(e) {
    let n = this.prevTime;
    if (this.prevTime = e, this.isRebuilding)
      return;
    const { onUpdate: s, onRepeat: o, repeatType: l = "loop" } = this.options;
    s == null || s(e);
    const u = this.currentRepeat(), f = u > this.repeatIndex ? 1 : -1;
    for (; u !== this.repeatIndex; ) {
      const h = this.speed > 0 == (l === "loop" || !(this.repeatIndex % 2)), p = h ? this.totalDuration : 0;
      if (this.cross(n, p))
        return;
      this.repeatIndex += f, o == null || o(), n = l === "loop" ? h ? -1 : 1 / 0 : p;
    }
    this.cross(n, e);
  }
  /**
   * Fire markers between two playhead times. Returns `true` if it
   * paused.
   */
  cross(e, n) {
    var u;
    if (e === n)
      return;
    const s = n > e, o = (f) => s ? f > e && f <= n : f < e && f >= n;
    this.stopAt !== void 0 && o(this.stopAt) && (n = this.stopAt);
    const l = s ? this.markers : [...this.markers].reverse();
    for (const f of l)
      if (o(f.time) && ((u = f.callback) == null || u.call(f, s ? 1 : -1), f.pause))
        return this.pauseAt(f.time);
    if (this.stopAt !== void 0 && o(this.stopAt))
      return this.pauseAt(this.stopAt), this.stopAt = void 0, !0;
  }
  /**
   * Pause at a playhead position in the current repeat.
   */
  pauseAt(e) {
    return this.pause(), this.time = Fo(this.options, this.totalDuration, e, this.repeatIndex)[1], !0;
  }
  watch() {
    const e = this.group;
    e.finished.then(() => {
      if (e !== this.group || this.isDone)
        return;
      this.isDone = !0;
      const { onComplete: n, onReverseComplete: s } = this.options, o = this.speed < 0 && s || n, l = this.resolveFinished;
      o == null || o(), l();
    });
  }
  newFinished() {
    var s;
    this.isDone = !1, this.finished = new Promise((o) => {
      this.resolveFinished = o;
    });
    const { scope: e } = this.options, n = (s = this.motionScope) == null ? void 0 : s.add(() => {
      this.isKilled = !0, this.stop();
    });
    e == null || e.animations.push(this), this.finished.then(() => {
      n == null || n(), e && Cf(e.animations, this);
    });
  }
}
function ZR(r) {
  return Array.isArray(r) && r.some((e) => Array.isArray(e) || (e == null ? void 0 : e.sequence));
}
function JR(r = {}) {
  const { scope: e, reduceMotion: n, skipAnimations: s } = r;
  function o(l, u, f) {
    var v, _;
    const h = (v = Us.current) == null ? void 0 : v.transition, p = {};
    n !== void 0 && (p.reduceMotion = n), s !== void 0 && (p.skipAnimations = s);
    let g;
    if (ZR(l)) {
      const y = {
        ...p,
        ...u,
        scope: e
      };
      h && (y.defaultTransition = {
        ...h,
        ...y.defaultTransition
      }), y.reduceMotion = (u == null ? void 0 : u.reduceMotion) ?? ((_ = y.defaultTransition) == null ? void 0 : _.reduceMotion) ?? n, g = new ra(l, y);
    } else {
      const { onComplete: y, ...E } = f || {}, w = {
        ...p,
        ...h,
        ...E
      }, { onUpdate: b } = E, L = typeof l == "number" || typeof l == "string" && (typeof u == "string" || Array.isArray(u)) ? [
        b || (() => {
        }),
        Array.isArray(u) ? u : [l, u],
        { ...w, onUpdate: void 0 }
      ] : [l, u, w];
      g = new ra([L], { ...p, onComplete: y, scope: e }, t2(l, u, w, e));
    }
    return g;
  }
  return o;
}
const e5 = /* @__PURE__ */ Object.assign(
  /* @__PURE__ */ JR(),
  {
    /**
     * Register an effect so `animate()` can animate the subjects it
     * claims, for instance `animate.addEffect(threeEffect)`. The most
     * recently added effect is tested first. DOM elements are always
     * animated directly.
     */
    addEffect: eR,
    removeEffect: Xw
  }
);
function t5(r, { root: e, margin: n, amount: s, once: o = !1, initial: l = !1 } = {}) {
  const [u, f] = ee.useState(l), [h, p] = ee.useState({});
  return ee.useEffect(() => {
    const g = h.current = r.current;
    if (!g || o && u)
      return;
    let v = !1;
    const _ = NR(g, {
      root: e && e.current || void 0,
      rootMargin: n,
      threshold: typeof s == "number" ? s : s === "all" ? 1 : 0
    }, (y) => {
      y.isIntersecting !== v && (v = y.isIntersecting, f(v), o && v && _());
    });
    return _;
  }, [e, r, n, o, s, h]), ee.useEffect(() => {
    r.current !== h.current && (o || f(!1), p({}));
  }), u;
}
const Yo = 1.2, n5 = 0.07, r5 = [
  [1e12, "T"],
  [1e9, "B"],
  [1e6, "M"],
  [1e3, "K"]
], ol = { display: "inline-block", height: `${Yo}em`, lineHeight: `${Yo}em` }, i5 = {
  position: "absolute",
  width: 1,
  height: 1,
  padding: 0,
  margin: -1,
  overflow: "hidden",
  clip: "rect(0, 0, 0, 0)",
  whiteSpace: "nowrap",
  border: 0
}, e_ = typeof window < "u" ? ee.useLayoutEffect : ee.useEffect, t0 = (r) => Math.min(1, Math.max(0, r)), Ec = (r, e, n) => {
  const s = t0((n - r) / (e - r));
  return s * s * (3 - 2 * s);
}, Sf = (r) => (r % 10 + 10) % 10, n2 = (r) => {
  const e = Math.log(Math.min(0.5, Math.max(1e-3, r))), n = -e / Math.sqrt(Math.PI * Math.PI + e * e), s = Math.PI / 0.52, o = s / Math.sqrt(1 - n * n), l = (f) => 1 - Math.exp(-n * o * f) * (Math.cos(s * f) + n * o / s * Math.sin(s * f)), u = 1 - l(1);
  return (f) => f >= 1 ? 1 : l(f) + u * f * f * f;
}, t_ = {
  linear: (r) => r,
  easeOut: /* @__PURE__ */ da(0.33, 1, 0.68, 1),
  expo: (r) => r >= 1 ? 1 : (1 - Math.pow(2, -10 * r)) / (1 - Math.pow(2, -10)),
  spring: n2(0.06)
}, n0 = (r) => {
  const [e, n = "0"] = r.toString().split("e"), s = e.split(".")[1] ?? "";
  return Math.min(100, Math.max(0, s.length - Number(n)));
}, s5 = (r) => r5.find(([e]) => Math.abs(r) >= e * 0.9995) || [1, ""], r2 = (r, e, n, s) => {
  if (!e) return { size: 1, label: "", digits: s };
  const [o, l] = s5(r), u = n ?? (l ? Math.abs(r) / o < 100 ? 1 : 0 : s);
  return { size: o, label: l, digits: u };
}, r0 = (r, e, n, s) => {
  const o = Math.abs(r) / n, l = o.toFixed(s ?? Math.min(e, n0(o))), [u, f = ""] = l.split(".");
  return { negative: r < 0 && Number(l) !== 0, int: u, frac: f.padEnd(e, "0") };
}, o5 = (r, e) => e ? r.replace(/\B(?=(\d{3})+(?!\d))/g, e) : r, a5 = (r, e, n, { compact: s, decimals: o, places: l, separator: u }) => {
  const { size: f, label: h, digits: p } = r2(e, s, o, l), g = r0(r, p, f, o), v = r0(e, p, f, o), _ = Math.max(g.int.length, v.int.length), y = [], E = [];
  (g.negative || v.negative) && y.push({ char: "-", enter: !g.negative, leave: !v.negative });
  const w = (L, j) => {
    if (j < 0) return Number(L.frac[-j - 1]);
    const H = L.int.length - 1 - j;
    return H >= 0 ? Number(L.int[H]) : null;
  };
  for (let L = _ - 1; L >= -p; L--) {
    L === -1 && y.push({ char: "." });
    const j = w(g, L), H = w(v, L), P = {
      slot: y.length,
      index: E.length,
      place: L,
      from: j ?? 0,
      to: H ?? 0,
      enter: j === null,
      leave: H === null
    };
    y.push(P), E.push(P), u && L > 0 && L % 3 === 0 && y.push({ char: u, follow: P.index });
  }
  const b = n || e >= r;
  return E.forEach((L, j) => {
    const H = E.length - 1 - j, P = b ? Sf(L.to - L.from) : -Sf(L.from - L.to), R = n ? Math.max(1, 3 - H) : Math.min(Math.floor(Math.abs(e - r) / (f * 10 ** (L.place + 1))), Math.max(0, 3 - H));
    L.delta = P + (b ? 10 : -10) * R;
  }), { slots: y, columns: E, label: h };
};
function l5({
  to: r,
  from: e = 0,
  direction: n = "up",
  delay: s = 0,
  duration: o = 2,
  className: l = "",
  style: u,
  startWhen: f = !0,
  separator: h = "",
  prefix: p = "",
  suffix: g = "",
  mode: v = "count",
  easing: _ = "easeOut",
  decimals: y,
  format: E = "standard",
  trigger: w = "view",
  replayOnHover: b = !1,
  onStart: L,
  onEnd: j
}) {
  const H = ee.useRef(null), P = ee.useRef(null), R = ee.useRef([]), C = ee.useRef([]), M = ee.useId().replace(/[^\w-]/g, ""), F = n === "down" ? r : e, B = n === "down" ? e : r, O = ee.useRef(F), z = ee.useRef(!1), U = ee.useRef(!1), [N, I] = ee.useState(null), S = t5(H, { once: !0, margin: "0px" }), oe = w === "load" || S, $ = E === "compact", te = y ?? Math.max(n0(e), n0(r)), ie = ee.useCallback(
    (ne) => {
      const { size: Q, label: D, digits: W } = r2(ne, $, y, te), Y = r0(ne, W, Q, y), q = `${Y.negative ? "-" : ""}${o5(Y.int, h)}${Y.frac ? `.${Y.frac}` : ""}`;
      return `${p}${q}${D}${g}`;
    },
    [$, y, te, h, p, g]
  ), k = ee.useMemo(() => {
    if (v !== "roll") return null;
    const ne = N ? N.from : F, Q = N ? N.to : B;
    return a5(ne, Q, !!(N != null && N.spin), { compact: $, decimals: y, places: te, separator: h });
  }, [v, N, F, B, $, y, te, h]), [A] = ee.useState(() => ie(F)), K = ee.useRef(null);
  e_(() => {
    K.current = {
      formatValue: ie,
      onStart: L,
      onEnd: j,
      model: k,
      mode: v,
      easing: _,
      duration: Math.max(0, o),
      delay: s
    };
  }), e_(() => {
    z.current || (O.current = F), v === "count" && !U.current && P.current && (P.current.textContent = ie(O.current));
  }, [v, F, ie]), ee.useEffect(() => {
    !oe || !f || (z.current = !0, I((ne) => ({
      id: ((ne == null ? void 0 : ne.id) || 0) + 1,
      from: O.current,
      to: B,
      spin: !1,
      wait: !0
    })));
  }, [oe, f, B]), ee.useEffect(() => {
    var me;
    if (!N) return;
    const ne = K.current, Q = t_[ne.easing] || t_.easeOut, D = ne.duration, W = (ve) => D > 0 ? t0(ve / D) : 1;
    let Y;
    if (ne.mode === "roll" && ne.model && H.current) {
      const { columns: ve, slots: fe } = ne.model, de = parseFloat(getComputedStyle(H.current).fontSize) || 16, pe = Yo * de, G = ve.length > 1 ? Math.min(n5, D * 0.4 / (ve.length - 1)) : 0, Me = Math.max(1e-3, D - G * (ve.length - 1)), X = ve.map((ae) => {
        const le = R.current[ae.slot], _e = le == null ? void 0 : le.firstChild;
        return {
          ...ae,
          box: le,
          strip: _e,
          blur: C.current[ae.index],
          cells: _e ? Array.from(_e.childNodes, (be) => be.firstChild) : [],
          width: le ? le.scrollWidth : 0,
          ease: ne.easing === "spring" ? n2(Math.min(0.12, Math.max(0.01, 0.35 / Math.max(1, Math.abs(ae.delta))))) : Q,
          base: Math.floor(ae.from),
          sigma: 0,
          presence: ae.enter ? 0 : 1
        };
      }), Z = fe.map((ae, le) => ({ ...ae, node: R.current[le] })).filter((ae) => ae.char !== void 0 && ae.node && (ae.enter || ae.leave || ae.follow !== void 0)).map((ae) => ({ ...ae, width: ae.node.scrollWidth })), ue = (ae, le, _e, be) => {
        ae && (ae.style.width = be ? "" : `${(_e * le).toFixed(2)}px`, ae.style.opacity = be ? "" : _e.toFixed(3));
      };
      Y = (ae) => {
        X.forEach((_e, be) => {
          if (!_e.strip) return;
          const we = t0((ae - be * G) / Me), Se = _e.from + _e.delta * _e.ease(we), Te = Math.floor(Se);
          Te !== _e.base && (_e.base = Te, _e.cells.forEach((ke, Ce) => {
            ke && (ke.nodeValue = String(Sf(Te + Ce - 1)));
          })), _e.strip.style.transform = `translateY(${(-(1 + Se - Te) * Yo).toFixed(4)}em)`;
          const Ae = Math.max(0, we - 4e-3), Oe = Math.min(1, we + 4e-3), Ee = Oe > Ae ? Math.abs(_e.delta) * Math.abs(_e.ease(Oe) - _e.ease(Ae)) / (Oe - Ae) / Me : 0, Re = we > 0 && we < 1 ? Math.min(pe * 0.05, Ee * pe / 600) : 0;
          (Math.abs(Re - _e.sigma) > 0.05 || Re === 0 && _e.sigma !== 0) && (_e.sigma = Re, Re > 0.2 && _e.blur ? (_e.blur.setAttribute("stdDeviation", `0 ${Re.toFixed(2)}`), _e.strip.style.filter = `url(#${M}-${be})`) : _e.strip.style.filter = ""), (_e.enter || _e.leave) && (_e.presence = _e.enter ? Ec(0, 0.45, we) : 1 - Ec(0.55, 1, we), ue(_e.box, _e.width, _e.presence, _e.enter && we >= 1));
        });
        const le = W(ae);
        Z.forEach((_e) => {
          if (_e.follow !== void 0) {
            const be = X[_e.follow];
            be && (be.enter || be.leave) && ue(_e.node, _e.width, be.presence, be.enter && be.presence >= 1);
          } else {
            const be = _e.enter ? Ec(0, 0.3, le) : 1 - Ec(0.7, 1, le);
            ue(_e.node, _e.width, be, !!_e.enter && le >= 1);
          }
        }), O.current = N.from + (N.to - N.from) * Q(le);
      };
    } else
      Y = (ve) => {
        const fe = ve >= D ? N.to : N.from + (N.to - N.from) * Q(W(ve));
        O.current = fe, P.current && (P.current.textContent = K.current.formatValue(fe));
      };
    U.current = !0, typeof ne.onStart == "function" && ne.onStart();
    const q = () => {
      Y(1 / 0), O.current = N.to, U.current = !1, typeof K.current.onEnd == "function" && K.current.onEnd();
    };
    if ((me = window.matchMedia) != null && me.call(window, "(prefers-reduced-motion: reduce)").matches) {
      q();
      return;
    }
    const re = e5(0, D, {
      duration: D,
      delay: N.wait ? ne.delay : 0,
      ease: "linear",
      onUpdate: Y,
      onComplete: q
    });
    return () => {
      re.stop(), U.current = !1;
    };
  }, [N, M]);
  const ge = () => {
    !b || U.current || !z.current || I(
      (ne) => v === "roll" ? { id: ((ne == null ? void 0 : ne.id) || 0) + 1, from: O.current, to: O.current, spin: !0 } : { id: ((ne == null ? void 0 : ne.id) || 0) + 1, from: F, to: B, spin: !1 }
    );
  }, ce = ie(N ? N.to : B);
  return /* @__PURE__ */ T.jsx(
    "span",
    {
      className: l,
      ref: H,
      style: { fontVariantNumeric: "tabular-nums", ...u },
      onPointerEnter: b ? ge : void 0,
      children: k ? /* @__PURE__ */ T.jsxs(T.Fragment, { children: [
        /* @__PURE__ */ T.jsxs(
          "span",
          {
            "aria-hidden": "true",
            style: { display: "inline-flex", whiteSpace: "pre", userSelect: "none" },
            children: [
              p && /* @__PURE__ */ T.jsx("span", { style: ol, children: p }),
              k.slots.map((ne, Q) => {
                const W = (ne.char !== void 0 ? ne.enter || ne.follow !== void 0 && k.columns[ne.follow].enter : ne.enter) ? { width: 0, opacity: 0 } : null;
                return ne.char !== void 0 ? /* @__PURE__ */ T.jsx(
                  "span",
                  {
                    ref: (Y) => {
                      R.current[Q] = Y;
                    },
                    style: { ...ol, overflow: "hidden", ...W },
                    children: ne.char
                  },
                  Q
                ) : /* @__PURE__ */ T.jsx(
                  "span",
                  {
                    ref: (Y) => {
                      R.current[Q] = Y;
                    },
                    style: { ...ol, position: "relative", overflow: "hidden", ...W },
                    children: /* @__PURE__ */ T.jsx(
                      "span",
                      {
                        style: {
                          display: "flex",
                          flexDirection: "column",
                          transform: `translateY(${-Yo}em)`
                        },
                        children: [-1, 0, 1, 2].map((Y) => /* @__PURE__ */ T.jsx("span", { style: { height: `${Yo}em` }, children: Sf(ne.from + Y) }, Y))
                      }
                    )
                  },
                  Q
                );
              }),
              k.label && /* @__PURE__ */ T.jsx("span", { style: ol, children: k.label }),
              g && /* @__PURE__ */ T.jsx("span", { style: ol, children: g })
            ]
          },
          `roll-${(N == null ? void 0 : N.id) || 0}`
        ),
        /* @__PURE__ */ T.jsx("span", { style: i5, children: ce }),
        /* @__PURE__ */ T.jsx("svg", { "aria-hidden": "true", width: "0", height: "0", style: { position: "absolute" }, children: /* @__PURE__ */ T.jsx("defs", { children: k.columns.map((ne) => /* @__PURE__ */ T.jsx(
          "filter",
          {
            id: `${M}-${ne.index}`,
            x: "-20%",
            y: "-50%",
            width: "140%",
            height: "200%",
            colorInterpolationFilters: "sRGB",
            children: /* @__PURE__ */ T.jsx(
              "feGaussianBlur",
              {
                ref: (Q) => {
                  C.current[ne.index] = Q;
                },
                stdDeviation: "0 0"
              }
            )
          },
          ne.index
        )) }) })
      ] }) : /* @__PURE__ */ T.jsx("span", { ref: P, children: A }, "count")
    }
  );
}
const u5 = ({
  position: r = "right",
  colors: e = ["#B497CF", "#5227FF"],
  items: n = [],
  socialItems: s = [],
  displaySocials: o = !0,
  displayItemNumbering: l = !0,
  className: u,
  logoUrl: f = "/src/assets/logos/reactbits-gh-white.svg",
  menuButtonColor: h = "#fff",
  openMenuButtonColor: p = "#fff",
  accentColor: g = "#5227FF",
  changeMenuColorOnOpen: v = !0,
  isFixed: _ = !1,
  closeOnClickAway: y = !0,
  onItemClick: E,
  onMenuOpen: w,
  onMenuClose: b
}) => {
  const [L, j] = ee.useState(!1), H = ee.useRef(!1), P = ee.useRef(null), R = ee.useRef(null), C = ee.useRef([]), M = ee.useRef(null), F = ee.useRef(null), B = ee.useRef(null), O = ee.useRef(null), z = ee.useRef(null), [U, N] = ee.useState(["Menu", "Close"]), I = ee.useRef(null), S = ee.useRef(null), oe = ee.useRef(null), $ = ee.useRef(null), te = ee.useRef(null), ie = ee.useRef(null), k = ee.useRef(!1), A = ee.useRef(null);
  ee.useLayoutEffect(() => {
    const q = _t.context(() => {
      const re = P.current, me = R.current, ve = M.current, fe = F.current, de = B.current, pe = O.current;
      if (!re || !ve || !fe || !de || !pe) return;
      let G = [];
      me && (G = Array.from(me.querySelectorAll(".sm-prelayer"))), C.current = G;
      const Me = r === "left" ? -100 : 100;
      _t.set([re, ...G], { xPercent: Me, opacity: 1 }), me && _t.set(me, { xPercent: 0, opacity: 1 }), _t.set(ve, { transformOrigin: "50% 50%", rotate: 0 }), _t.set(fe, { transformOrigin: "50% 50%", rotate: 90 }), _t.set(de, { rotate: 0, transformOrigin: "50% 50%" }), _t.set(pe, { yPercent: 0 }), ie.current && _t.set(ie.current, { color: h });
    });
    return () => q.revert();
  }, [h, r]);
  const K = ee.useCallback(() => {
    var le, _e;
    const q = P.current, re = C.current;
    if (!q) return null;
    (le = I.current) == null || le.kill(), S.current && (S.current.kill(), S.current = null), (_e = A.current) == null || _e.kill();
    const me = Array.from(q.querySelectorAll(".sm-panel-itemLabel")), ve = Array.from(q.querySelectorAll(".sm-panel-list[data-numbering] .sm-panel-item")), fe = q.querySelector(".sm-socials-title"), de = Array.from(q.querySelectorAll(".sm-socials-link")), pe = r === "left" ? -100 : 100, G = re.map((be) => ({ el: be, start: pe })), Me = pe;
    me.length && _t.set(me, { yPercent: 140, rotate: 10 }), ve.length && _t.set(ve, { "--sm-num-opacity": 0 }), fe && _t.set(fe, { opacity: 0 }), de.length && _t.set(de, { y: 25, opacity: 0 });
    const X = _t.timeline({ paused: !0 });
    G.forEach((be, we) => {
      X.fromTo(be.el, { xPercent: be.start }, { xPercent: 0, duration: 0.5, ease: "power4.out" }, we * 0.07);
    });
    const ue = (G.length ? (G.length - 1) * 0.07 : 0) + (G.length ? 0.08 : 0), ae = 0.65;
    if (X.fromTo(
      q,
      { xPercent: Me },
      { xPercent: 0, duration: ae, ease: "power4.out" },
      ue
    ), me.length) {
      const we = ue + ae * 0.15;
      X.to(
        me,
        {
          yPercent: 0,
          rotate: 0,
          duration: 0.38,
          ease: "power4.out",
          stagger: { each: 0.025, from: "start" }
        },
        we
      ), ve.length && X.to(
        ve,
        {
          duration: 0.6,
          ease: "power2.out",
          "--sm-num-opacity": 1,
          stagger: { each: 0.08, from: "start" }
        },
        we + 0.1
      );
    }
    if (fe || de.length) {
      const be = ue + ae * 0.4;
      fe && X.to(
        fe,
        {
          opacity: 1,
          duration: 0.5,
          ease: "power2.out"
        },
        be
      ), de.length && X.to(
        de,
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          ease: "power3.out",
          stagger: { each: 0.08, from: "start" },
          onComplete: () => {
            _t.set(de, { clearProps: "opacity" });
          }
        },
        be + 0.04
      );
    }
    return I.current = X, X;
  }, [r]), ge = ee.useCallback(() => {
    if (k.current) return;
    k.current = !0;
    const q = K();
    q ? (q.eventCallback("onComplete", () => {
      k.current = !1;
    }), q.play(0)) : k.current = !1;
  }, [K]), ce = ee.useCallback(() => {
    var fe, de, pe;
    (fe = I.current) == null || fe.kill(), I.current = null, (de = A.current) == null || de.kill();
    const q = P.current, re = C.current;
    if (!q) return;
    const me = [...re, q];
    (pe = S.current) == null || pe.kill();
    const ve = r === "left" ? -100 : 100;
    S.current = _t.to(me, {
      xPercent: ve,
      duration: 0.32,
      ease: "power3.in",
      overwrite: "auto",
      onComplete: () => {
        const G = Array.from(q.querySelectorAll(".sm-panel-itemLabel"));
        G.length && _t.set(G, { yPercent: 140, rotate: 10 });
        const Me = Array.from(q.querySelectorAll(".sm-panel-list[data-numbering] .sm-panel-item"));
        Me.length && _t.set(Me, { "--sm-num-opacity": 0 });
        const X = q.querySelector(".sm-socials-title"), Z = Array.from(q.querySelectorAll(".sm-socials-link"));
        X && _t.set(X, { opacity: 0 }), Z.length && _t.set(Z, { y: 25, opacity: 0 }), k.current = !1;
      }
    });
  }, [r]), ne = ee.useCallback((q) => {
    var me;
    const re = B.current;
    re && ((me = oe.current) == null || me.kill(), q ? oe.current = _t.to(re, { rotate: 225, duration: 0.8, ease: "power4.out", overwrite: "auto" }) : oe.current = _t.to(re, { rotate: 0, duration: 0.35, ease: "power3.inOut", overwrite: "auto" }));
  }, []), Q = ee.useCallback(
    (q) => {
      var me;
      const re = ie.current;
      if (re)
        if ((me = te.current) == null || me.kill(), v) {
          const ve = q ? p : h;
          te.current = _t.to(re, {
            color: ve,
            delay: 0.18,
            duration: 0.3,
            ease: "power2.out"
          });
        } else
          _t.set(re, { color: h });
    },
    [p, h, v]
  );
  $1.useEffect(() => {
    if (ie.current)
      if (v) {
        const q = H.current ? p : h;
        _t.set(ie.current, { color: q });
      } else
        _t.set(ie.current, { color: h });
  }, [v, h, p]);
  const D = ee.useCallback((q) => {
    var X;
    const re = O.current;
    if (!re) return;
    (X = $.current) == null || X.kill();
    const me = q ? "Menu" : "Close", ve = q ? "Close" : "Menu", fe = 3, de = [me];
    let pe = me;
    for (let Z = 0; Z < fe; Z++)
      pe = pe === "Menu" ? "Close" : "Menu", de.push(pe);
    pe !== ve && de.push(ve), de.push(ve), N(de), _t.set(re, { yPercent: 0 });
    const G = de.length, Me = (G - 1) / G * 100;
    $.current = _t.to(re, {
      yPercent: -Me,
      duration: 0.5 + G * 0.07,
      ease: "power4.out"
    });
  }, []), W = ee.useCallback(() => {
    const q = !H.current;
    H.current = q, j(q), q ? (w == null || w(), ge()) : (b == null || b(), ce()), ne(q), Q(q), D(q);
  }, [ge, ce, ne, Q, D, w, b]), Y = ee.useCallback(() => {
    H.current && (H.current = !1, j(!1), b == null || b(), ce(), ne(!1), Q(!1), D(!1));
  }, [ce, ne, Q, D, b]);
  return $1.useEffect(() => {
    if (!y || !L) return;
    const q = (me) => {
      P.current && !P.current.contains(me.target) && ie.current && !ie.current.contains(me.target) && Y();
    }, re = (me) => {
      var ve;
      me.key === "Escape" && (Y(), (ve = ie.current) == null || ve.focus());
    };
    return document.addEventListener("keydown", re), document.addEventListener("mousedown", q), () => {
      document.removeEventListener("keydown", re), document.removeEventListener("mousedown", q);
    };
  }, [y, L, Y]), /* @__PURE__ */ T.jsxs(
    "div",
    {
      className: (u ? u + " " : "") + "staggered-menu-wrapper" + (_ ? " fixed-wrapper" : ""),
      style: g ? { "--sm-accent": g } : void 0,
      "data-position": r,
      "data-open": L || void 0,
      children: [
        /* @__PURE__ */ T.jsx("div", { ref: R, className: "sm-prelayers", "aria-hidden": "true", children: (() => {
          let re = [...e && e.length ? e.slice(0, 4) : ["#1e1e22", "#35353c"]];
          if (re.length >= 3) {
            const me = Math.floor(re.length / 2);
            re.splice(me, 1);
          }
          return re.map((me, ve) => /* @__PURE__ */ T.jsx("div", { className: "sm-prelayer", style: { background: me } }, ve));
        })() }),
        /* @__PURE__ */ T.jsxs("header", { className: "staggered-menu-header", "aria-label": "Main navigation header", children: [
          /* @__PURE__ */ T.jsxs("a", { href: "#home", className: "sm-logo", "aria-label": "After the High home", onClick: Y, children: [
            /* @__PURE__ */ T.jsx(
              "img",
              {
                src: f || "/src/assets/logos/reactbits-gh-white.svg",
                alt: "Logo",
                className: "sm-logo-img",
                draggable: !1,
                width: 110,
                height: 24
              }
            ),
            /* @__PURE__ */ T.jsxs("strong", { children: [
              "AFTER THE HIGH",
              /* @__PURE__ */ T.jsx("span", { children: "." })
            ] })
          ] }),
          /* @__PURE__ */ T.jsxs(
            "button",
            {
              ref: ie,
              className: "sm-toggle",
              "aria-label": L ? "Close menu" : "Open menu",
              "aria-expanded": L,
              "aria-controls": "staggered-menu-panel",
              onClick: W,
              type: "button",
              children: [
                /* @__PURE__ */ T.jsx("span", { ref: z, className: "sm-toggle-textWrap", "aria-hidden": "true", children: /* @__PURE__ */ T.jsx("span", { ref: O, className: "sm-toggle-textInner", children: U.map((q, re) => /* @__PURE__ */ T.jsx("span", { className: "sm-toggle-line", children: q }, re)) }) }),
                /* @__PURE__ */ T.jsxs("span", { ref: B, className: "sm-icon", "aria-hidden": "true", children: [
                  /* @__PURE__ */ T.jsx("span", { ref: M, className: "sm-icon-line" }),
                  /* @__PURE__ */ T.jsx("span", { ref: F, className: "sm-icon-line sm-icon-line-v" })
                ] })
              ]
            }
          )
        ] }),
        /* @__PURE__ */ T.jsx("aside", { id: "staggered-menu-panel", ref: P, className: "staggered-menu-panel", "aria-hidden": !L, children: /* @__PURE__ */ T.jsxs("div", { className: "sm-panel-inner", children: [
          /* @__PURE__ */ T.jsx("ul", { className: "sm-panel-list", role: "list", "data-numbering": l || void 0, children: n && n.length ? n.map((q, re) => /* @__PURE__ */ T.jsx("li", { className: "sm-panel-itemWrap", children: /* @__PURE__ */ T.jsx("a", { className: "sm-panel-item", href: q.link, tabIndex: L ? 0 : -1, onClick: (me) => {
            E && (me.preventDefault(), E(q.link)), Y();
          }, "aria-label": q.ariaLabel, "data-index": re + 1, children: /* @__PURE__ */ T.jsx("span", { className: "sm-panel-itemLabel", children: q.label }) }) }, q.label + re)) : /* @__PURE__ */ T.jsx("li", { className: "sm-panel-itemWrap", "aria-hidden": "true", children: /* @__PURE__ */ T.jsx("span", { className: "sm-panel-item", children: /* @__PURE__ */ T.jsx("span", { className: "sm-panel-itemLabel", children: "No items" }) }) }) }),
          o && s && s.length > 0 && /* @__PURE__ */ T.jsxs("div", { className: "sm-socials", "aria-label": "Social links", children: [
            /* @__PURE__ */ T.jsx("h3", { className: "sm-socials-title", children: "Socials" }),
            /* @__PURE__ */ T.jsx("ul", { className: "sm-socials-list", role: "list", children: s.map((q, re) => /* @__PURE__ */ T.jsx("li", { className: "sm-socials-item", children: /* @__PURE__ */ T.jsx("a", { href: q.link, target: "_blank", rel: "noopener noreferrer", className: "sm-socials-link", children: q.label }) }, q.label + re)) })
          ] })
        ] }) })
      ]
    }
  );
}, c5 = ["linear", "flow", "conic"], n_ = { horizontal: 90, vertical: 180, diagonal: 135 }, f5 = Math.PI * 2, Tc = (r, e, n) => Math.min(n, Math.max(e, r));
function d5({
  children: r,
  colors: e = ["#5227FF", "#FF9FFC", "#B497CF"],
  animationSpeed: n = 8,
  variant: s = "linear",
  angle: o = 90,
  direction: l,
  scale: u = 3,
  yoyo: f = !0,
  glow: h = 0,
  showBorder: p = !1,
  borderWidth: g = 1.5,
  pauseOnHover: v = !1,
  followPointer: _ = !1,
  className: y = "",
  style: E
}) {
  const w = ee.useRef(null), b = ee.useRef(null), L = ee.useRef(null), j = e.length > 1 ? e : [e[0] ?? "#ffffff", e[0] ?? "#ffffff"];
  b.current = {
    colors: j,
    speed: Math.max(0.2, n),
    variant: c5.includes(s) ? s : "linear",
    angle: l ? n_[l] ?? o : o,
    scale: Tc(u, 1, 6),
    yoyo: f,
    pauseOnHover: v,
    followPointer: _
  }, ee.useEffect(() => {
    var P;
    (P = L.current) == null || P.call(L);
  }), ee.useEffect(() => {
    var te;
    const P = w.current;
    if (!P) return;
    const R = ((te = window.matchMedia) == null ? void 0 : te.call(window, "(prefers-reduced-motion: reduce)").matches) ?? !1, C = { time: 0, inside: !1, visible: !0, x: 0.5, y: 0.5, px: 0.5, py: 0.5, vx: 0, vy: 0, pull: 0 };
    let M = 0, F = 0, B = !0;
    const O = () => {
      const ie = b.current, k = ie.colors, A = C.time / ie.speed;
      let K;
      if (ie.variant === "flow")
        K = `${k.map((ce, ne) => {
          const Q = A * f5, D = 0.55 + ne * 0.618 % 1 * 0.5;
          let W = 50 + 44 * Math.sin(Q * D + ne * 2.1), Y = 50 + 40 * Math.sin(Q * (D * 0.83 + 0.21) + ne * 1.3);
          return ne === 0 && (W += (C.px * 100 - W) * C.pull, Y += (C.py * 100 - Y) * C.pull), `radial-gradient(ellipse ${(22 + 12 * ie.scale).toFixed(1)}% ${(60 + 30 * ie.scale).toFixed(1)}% at ${W.toFixed(2)}% ${Y.toFixed(2)}%, ${ce} 0%, transparent 100%)`;
        }).join(", ")}, linear-gradient(${ie.angle}deg, ${k.join(", ")})`;
      else if (ie.variant === "conic") {
        const ge = ie.yoyo ? Math.sin(A * Math.PI) * 50 : A * 360, ce = 50 + (C.px * 100 - 50) * C.pull, ne = 260 + (C.py * 100 - 260) * C.pull;
        K = `repeating-conic-gradient(from ${(ge - 30).toFixed(2)}deg at ${ce.toFixed(2)}% ${ne.toFixed(2)}%, ${[...k, k[0]].map((Q, D) => `${Q} ${(D / k.length * 60 * (3 / ie.scale)).toFixed(2)}deg`).join(", ")})`;
      } else {
        const ge = [...k, k[0]], ce = 100 * ie.scale;
        let ne;
        if (ie.yoyo) {
          const D = A % 2, W = D < 1 ? D : 2 - D;
          ne = (0.5 - Math.cos(Math.PI * W) / 2) * (ce - 100);
        } else
          ne = A % 1 * ce;
        ne += (C.px - 0.5) * ce * 0.5 * C.pull;
        const Q = ge.map((D, W) => `${D} ${(W / (ge.length - 1) * ce - ne).toFixed(2)}%`);
        K = `repeating-linear-gradient(${ie.angle}deg, ${Q.join(", ")})`;
      }
      P.style.setProperty("--gt-gradient", K);
    }, z = (ie) => {
      if (M = 0, !B) return;
      const k = b.current, A = Math.min(0.05, Math.max(0, (ie - F) / 1e3));
      F = ie;
      const K = R || k.pauseOnHover && C.inside;
      K || (C.time += A);
      const ge = k.followPointer && C.inside ? 1 : 0;
      C.pull += (ge - C.pull) * (1 - Math.exp(-A * 6));
      const ce = 160;
      C.vx += ((C.x - C.px) * ce - C.vx * 2 * Math.sqrt(ce)) * A, C.vy += ((C.y - C.py) * ce - C.vy * 2 * Math.sqrt(ce)) * A, C.px += C.vx * A, C.py += C.vy * A, O();
      const ne = Math.abs(C.pull - ge) > 1e-3 || Math.abs(C.vx) + Math.abs(C.vy) > 1e-3;
      !C.visible || K && !ne || (M = requestAnimationFrame(z));
    }, U = () => {
      M || !B || (F = performance.now(), M = requestAnimationFrame(z));
    };
    L.current = () => {
      O(), U();
    };
    const N = (ie) => {
      const k = P.getBoundingClientRect();
      C.x = Tc((ie.clientX - k.left) / k.width, 0, 1), C.y = Tc((ie.clientY - k.top) / k.height, 0, 1);
    }, I = (ie) => {
      N(ie), C.inside || (C.px = C.x, C.py = C.y), C.inside = !0, U();
    }, S = (ie) => {
      N(ie), U();
    }, oe = () => {
      C.inside = !1, U();
    }, $ = new IntersectionObserver((ie) => {
      C.visible = ie.some((k) => k.isIntersecting), C.visible && U();
    });
    return $.observe(P), P.addEventListener("pointerenter", I), P.addEventListener("pointermove", S), P.addEventListener("pointerleave", oe), O(), U(), () => {
      B = !1, cancelAnimationFrame(M), $.disconnect(), P.removeEventListener("pointerenter", I), P.removeEventListener("pointermove", S), P.removeEventListener("pointerleave", oe), L.current = null;
    };
  }, []);
  const H = [...j, j[0]];
  return /* @__PURE__ */ T.jsx(
    "span",
    {
      ref: w,
      className: `gradient-text${p ? " gradient-text--border" : ""}${y ? ` ${y}` : ""}`,
      style: {
        "--gt-gradient": `linear-gradient(${l ? n_[l] ?? o : o}deg, ${H.join(", ")})`,
        "--gt-border": `${g}px`,
        "--gt-glow": Tc(h, 0, 1),
        ...E
      },
      children: /* @__PURE__ */ T.jsxs("span", { className: "gradient-text__inner", children: [
        /* @__PURE__ */ T.jsx("span", { className: "gradient-text__content", children: r }),
        h > 0 ? /* @__PURE__ */ T.jsx("span", { className: "gradient-text__glow", "aria-hidden": "true", children: r }) : null
      ] })
    }
  );
}
const r_ = {
  dark: {
    surface: "#111111",
    border: "rgba(255, 255, 255, 0.08)",
    shadow: "0 24px 48px -24px rgba(0, 0, 0, 0.6)",
    light: "#ffffff",
    fill: 1,
    edge: 1
  },
  light: {
    surface: "#ffffff",
    border: "rgba(24, 24, 27, 0.1)",
    shadow: "0 1px 2px rgba(24, 24, 27, 0.04), 0 18px 40px -20px rgba(24, 24, 27, 0.16)",
    light: "#18181b",
    fill: 0.28,
    edge: 0.7
  }
}, h5 = ["circle", "beam"], p5 = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`, ml = (r, e, n) => Math.min(n, Math.max(e, r)), i_ = (r, e) => {
  const n = ml(e, 0, 1), s = (1 - n) ** 1.5 * 0.85, o = (u, f) => `color-mix(in srgb, ${r} ${(u * 100).toFixed(2)}%, transparent) ${(f * 100).toFixed(2)}%`, l = [o(1, 0)];
  for (let u = 0; u <= 14; u++) {
    const f = s + (1 - s) * u / 14, h = (f - s) / (1 - s), p = 1 - h * h * (3 - 2 * h), g = Math.exp(-4.6 * h * h) * (1 - h ** 6);
    l.push(o(p + (g - p) * n, f));
  }
  return l.join(", ");
}, Mc = ({
  children: r,
  className: e = "",
  style: n,
  spotlightColor: s,
  intensity: o = 0.15,
  spotlightSize: l = 240,
  softness: u = 0.7,
  shape: f = "circle",
  borderGlow: h = 0.6,
  proximity: p = 80,
  smoothing: g = 0.3,
  ambient: v = !1,
  flare: _ = !0,
  grain: y = 0,
  theme: E = "dark",
  ...w
}) => {
  const b = ee.useRef(null), L = ee.useRef(null), j = ee.useRef(null), H = ee.useRef(null), P = ee.useRef(null), R = r_[E] ?? r_.dark, C = s ?? R.light, F = {
    shape: h5.includes(f) ? f : "circle",
    fill: i_(C, u),
    edge: i_(C, 1),
    size: Math.max(20, l),
    intensity: ml(o, 0, 1) * R.fill,
    borderGlow: ml(h, 0, 1) * R.edge,
    proximity: Math.max(0, p),
    smoothing: ml(g, 0, 1),
    ambient: v,
    flare: _,
    grain: ml(y, 0, 1)
  }, B = ee.useRef(F);
  return B.current = F, ee.useEffect(() => {
    var O;
    (O = P.current) == null || O.call(P);
  }), ee.useEffect(() => {
    var fe;
    const O = b.current, z = L.current, U = j.current, N = H.current;
    if (!O || !z || !U || !N) return;
    const I = ((fe = window.matchMedia) == null ? void 0 : fe.call(window, "(prefers-reduced-motion: reduce)").matches) ?? !1, S = { x: 0, y: 0, presence: 0, flare: 0, time: Math.random() * 60, pressed: !1, visible: !0 }, oe = { x: 0, y: 0, active: !1 }, $ = { light: "", edge: "", noise: "" };
    let te = null, ie = 0, k = 0, A = !0;
    const K = (de, pe, G, Me, X) => {
      if (de.shape === "beam") {
        const Z = Math.max(pe * 0.6, Me + pe * 0.55);
        return `radial-gradient(${(pe * 0.55).toFixed(1)}px ${Z.toFixed(1)}px at ${G.toFixed(1)}px 0px, ${X})`;
      }
      return `radial-gradient(circle ${pe.toFixed(1)}px at ${G.toFixed(1)}px ${Me.toFixed(1)}px, ${X})`;
    }, ge = (de) => {
      const pe = de.size * (1 + 0.2 * S.flare), G = 1 + 0.7 * S.flare, Me = K(de, pe, S.x, S.y, de.fill), X = K(de, pe * 0.6, S.x, de.shape === "beam" ? 0 : S.y, de.edge);
      Me !== $.light && ($.light = Me, z.style.background = Me), X !== $.edge && ($.edge = X, N.style.background = X), z.style.opacity = String(Math.min(1, S.presence * de.intensity * G)), N.style.opacity = String(Math.min(1, S.presence * de.borderGlow * G));
      const Z = de.grain > 0 ? K(de, pe, S.x, S.y, "#000 0%, transparent 100%") : "none";
      Z !== $.noise && ($.noise = Z, U.style.webkitMaskImage = Z, U.style.maskImage = Z), U.style.opacity = String(S.presence * de.grain);
    }, ce = (de) => {
      if (ie = 0, !A) return;
      const pe = B.current, G = Math.min(0.05, Math.max(1e-3, (de - k) / 1e3));
      k = de;
      const Me = O.getBoundingClientRect();
      let X = S.x, Z = S.y, ue = 0;
      if (te && O.contains(te)) {
        const Se = te.getBoundingClientRect();
        X = Se.left + Se.width / 2 - Me.left, Z = Se.top + Se.height / 2 - Me.top, ue = 1;
      } else if (oe.active) {
        X = oe.x - Me.left, Z = oe.y - Me.top;
        const Se = Math.hypot(Math.max(0, -X, X - Me.width), Math.max(0, -Z, Z - Me.height));
        Se === 0 ? ue = 1 : pe.proximity > 0 && (ue = Math.max(0, 1 - Se / pe.proximity) ** 2);
      }
      if (ue < 0.6 && pe.ambient && S.visible) {
        I || (S.time += G);
        const Se = 0.6 - ue;
        X += (Me.width * (0.5 + 0.34 * Math.sin(S.time * 0.43)) - X) * (Se / 0.6), Z += (Me.height * (0.5 + 0.3 * Math.sin(S.time * 0.61 + 1.3)) - Z) * (Se / 0.6), ue = 0.6;
      }
      S.presence < 0.02 && ue > 0 && !pe.ambient && (S.x = X, S.y = Z);
      const ae = I || pe.smoothing === 0 ? 1 : 1 - Math.exp(-G / (0.015 + pe.smoothing * 0.22));
      S.x += (X - S.x) * ae, S.y += (Z - S.y) * ae;
      const le = I ? 1 : 1 - Math.exp(-G / (ue > S.presence ? 0.1 : 0.32));
      S.presence += (ue - S.presence) * le, Math.abs(ue - S.presence) < 2e-3 && (S.presence = ue);
      const _e = S.pressed && pe.flare && !I ? 1 : 0;
      S.flare += (_e - S.flare) * (1 - Math.exp(-G / (_e ? 0.05 : 0.28))), Math.abs(_e - S.flare) < 2e-3 && (S.flare = _e), ge(pe), (!(!(Math.abs(X - S.x) > 0.1 || Math.abs(Z - S.y) > 0.1) && S.presence === ue && S.flare === _e) || pe.ambient && S.visible && !I) && (ie = requestAnimationFrame(ce));
    }, ne = () => {
      ie || !A || (k = performance.now(), ie = requestAnimationFrame(ce));
    };
    P.current = ne;
    const Q = (de) => {
      oe.x = de.clientX, oe.y = de.clientY, oe.active = !0, (S.presence > 0 || B.current.proximity > 0 || O.contains(de.target)) && ne();
    }, D = (de) => {
      de.relatedTarget || (oe.active = !1, ne());
    }, W = (de) => {
      oe.x = de.clientX, oe.y = de.clientY, oe.active = !0, S.pressed = !0, ne();
    }, Y = (de) => {
      de.pointerType !== "mouse" && (oe.active = !1), !(!S.pressed && de.pointerType === "mouse") && (S.pressed = !1, ne());
    }, q = (de) => {
      !(de.target instanceof Element) || !de.target.matches(":focus-visible") || (te = de.target, ne());
    }, re = (de) => {
      O.contains(de.relatedTarget) || (te = null, ne());
    }, me = () => {
      (oe.active || S.presence > 0) && ne();
    }, ve = new IntersectionObserver((de) => {
      S.visible = de.some((pe) => pe.isIntersecting), S.visible && ne();
    });
    return ve.observe(O), window.addEventListener("pointermove", Q), window.addEventListener("pointerup", Y), window.addEventListener("pointercancel", Y), window.addEventListener("scroll", me, { capture: !0, passive: !0 }), document.addEventListener("pointerout", D), O.addEventListener("pointerdown", W), O.addEventListener("focusin", q), O.addEventListener("focusout", re), ne(), () => {
      A = !1, cancelAnimationFrame(ie), ve.disconnect(), window.removeEventListener("pointermove", Q), window.removeEventListener("pointerup", Y), window.removeEventListener("pointercancel", Y), window.removeEventListener("scroll", me, { capture: !0 }), document.removeEventListener("pointerout", D), O.removeEventListener("pointerdown", W), O.removeEventListener("focusin", q), O.removeEventListener("focusout", re), P.current = null;
    };
  }, []), /* @__PURE__ */ T.jsxs(
    "div",
    {
      ref: b,
      className: `spotlight-card${e ? ` ${e}` : ""}`,
      style: {
        "--spotlight-card-surface": R.surface,
        "--spotlight-card-border": R.border,
        "--spotlight-card-shadow": R.shadow,
        ...n
      },
      ...w,
      children: [
        /* @__PURE__ */ T.jsx("span", { ref: L, className: "spotlight-card__light", "aria-hidden": "true" }),
        /* @__PURE__ */ T.jsx("span", { ref: j, className: "spotlight-card__grain", style: { backgroundImage: p5 }, "aria-hidden": "true" }),
        r,
        /* @__PURE__ */ T.jsx("span", { className: "spotlight-card__border", "aria-hidden": "true" }),
        /* @__PURE__ */ T.jsx("span", { ref: H, className: "spotlight-card__edge", "aria-hidden": "true" })
      ]
    }
  );
}, np = { trackers: [], entries: [] }, bc = "ath-private-v1", Xc = 864e5, Cc = () => new Date(Date.now() - (/* @__PURE__ */ new Date()).getTimezoneOffset() * 6e4).toISOString().slice(0, 10), i2 = new TextEncoder(), rp = (r) => Array.from(r).map((e) => e.toString(16).padStart(2, "0")).join("");
function ip(r) {
  if (typeof r != "string" || !/^([0-9a-f]{2})+$/.test(r)) throw Error();
  return Uint8Array.from(r.match(/../g), (e) => parseInt(e, 16));
}
async function s2(r, e) {
  const n = await crypto.subtle.importKey("raw", i2.encode(r), "PBKDF2", !1, ["deriveKey"]);
  return crypto.subtle.deriveKey({ name: "PBKDF2", salt: e, iterations: 6e5, hash: "SHA-256" }, n, { name: "AES-GCM", length: 256 }, !1, ["encrypt", "decrypt"]);
}
async function m5(r, e) {
  const n = crypto.getRandomValues(new Uint8Array(16)), s = crypto.getRandomValues(new Uint8Array(12)), o = await s2(e, n), l = await crypto.subtle.encrypt({ name: "AES-GCM", iv: s }, o, i2.encode(JSON.stringify(r)));
  return JSON.stringify({ salt: rp(n), iv: rp(s), data: rp(new Uint8Array(l)) });
}
async function g5(r, e) {
  const n = JSON.parse(r), s = await s2(e, ip(n.salt)), o = JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({ name: "AES-GCM", iv: ip(n.iv) }, s, ip(n.data))));
  if (!Array.isArray(o.trackers) || !Array.isArray(o.entries)) throw Error();
  return o;
}
function v5(r) {
  const e = URL.createObjectURL(new Blob([r], { type: "application/json" })), n = document.createElement("a");
  n.href = e, n.download = "ath-backup.json", n.click(), setTimeout(() => URL.revokeObjectURL(e), 1500);
}
function y5({ entries: r }) {
  const [e, n] = ee.useState(0), s = /* @__PURE__ */ new Date(), o = new Date(s.getFullYear(), s.getMonth() + e, 1), l = new Date(o.getFullYear(), o.getMonth() + 1, 0).getDate();
  return /* @__PURE__ */ T.jsxs("div", { className: "calendar", children: [
    /* @__PURE__ */ T.jsxs("div", { className: "row", children: [
      /* @__PURE__ */ T.jsx("button", { "aria-label": "Previous month", onClick: () => n(e - 1), children: "←" }),
      /* @__PURE__ */ T.jsx("b", { children: o.toLocaleDateString("en-US", { month: "long", year: "numeric" }) }),
      /* @__PURE__ */ T.jsx("button", { disabled: !e, "aria-label": "Next month", onClick: () => n(e + 1), children: "→" })
    ] }),
    /* @__PURE__ */ T.jsxs("div", { className: "month", children: [
      "SMTWTFS".split("").map((u, f) => /* @__PURE__ */ T.jsx("small", { children: u }, f)),
      Array.from({ length: l }, (u, f) => {
        const h = [o.getFullYear(), String(o.getMonth() + 1).padStart(2, "0"), String(f + 1).padStart(2, "0")].join("-"), p = r.filter((g) => g.date === h);
        return /* @__PURE__ */ T.jsx("span", { style: f ? {} : { gridColumnStart: o.getDay() + 1 }, "data-checked": !!p.length, "aria-label": h + " " + p.length + " check-ins", title: p.map((g) => g.mood).join(", "), children: f + 1 }, h);
      })
    ] }),
    /* @__PURE__ */ T.jsx("small", { children: "Highlighted dates have check-ins." })
  ] });
}
function _5(r) {
  const e = document.createElement("canvas");
  e.width = 1080, e.height = 1080;
  const n = e.getContext("2d"), s = n.createLinearGradient(0, 0, 0, 1080);
  s.addColorStop(0, "#0c0b18"), s.addColorStop(0.6, "#893a48"), s.addColorStop(1, "#161119"), n.fillStyle = s, n.fillRect(0, 0, 1080, 1080);
  const o = n.createLinearGradient(0, 230, 0, 670);
  o.addColorStop(0, "#ffedca"), o.addColorStop(1, "#ff655c"), n.fillStyle = o, n.beginPath(), n.arc(540, 540, 328, 0, 2 * Math.PI), n.fill();
  for (let u = 0; u < 5; u++) {
    n.fillStyle = ["#623344", "#462636", "#301f2d", "#201723", "#110e18"][u], n.beginPath(), n.moveTo(0, 1080);
    for (let f = 0; f <= 1080; f++) n.lineTo(f, 650 + u * 38 + Math.sin(f / 86 + u) * 38 + Math.cos(f / 29 + u) * 12 + Math.sin(f / 7) * 4);
    n.lineTo(1080, 1080), n.fill();
  }
  n.textAlign = "center", n.fillStyle = "#fff4ea", n.font = "bold 34px system-ui", n.fillText("AFTER THE HIGH", 540, 110), n.fillStyle = "#1a1019", n.font = "900 186px system-ui", n.fillText(String(r), 540, 522, 550), n.font = "bold 44px system-ui", n.fillText(r === 1 ? "DAY" : "DAYS", 540, 593), n.fillStyle = "#fff4ea", n.font = "bold 46px system-ui", n.fillText("One day at a time.", 540, 958);
  const l = document.createElement("a");
  l.href = e.toDataURL(), l.download = "milestone.png", l.click();
}
function x5({ t: r, remove: e }) {
  const [n, s] = ee.useState(Date.now());
  ee.useEffect(() => {
    const u = setInterval(() => s(Date.now()), 1e3);
    return () => clearInterval(u);
  }, []);
  const o = Math.max(0, n - (/* @__PURE__ */ new Date(r.start + "T00:00")).getTime()), l = Math.floor(o / Xc);
  return /* @__PURE__ */ T.jsxs("article", { className: "clock", children: [
    /* @__PURE__ */ T.jsxs("div", { className: "row", children: [
      /* @__PURE__ */ T.jsx("b", { children: r.name }),
      /* @__PURE__ */ T.jsx("button", { onClick: e, children: "Remove" })
    ] }),
    /* @__PURE__ */ T.jsxs("strong", { children: [
      l,
      " ",
      l === 1 ? "day" : "days"
    ] }),
    " ",
    new Date(o % Xc).toISOString().slice(11, 19),
    /* @__PURE__ */ T.jsx("progress", { max: r.goal, value: Math.min(r.goal, l) }),
    /* @__PURE__ */ T.jsxs("small", { children: [
      l >= r.goal ? "Goal reached!" : r.goal - l + " days to goal",
      " · Since ",
      r.start
    ] }),
    /* @__PURE__ */ T.jsxs("p", { children: [
      "Estimated savings ",
      (o / Xc * r.cost).toLocaleString("en-US", { style: "currency", currency: "USD" })
    ] }),
    /* @__PURE__ */ T.jsx("div", { className: "badges", children: [1, 7, 30, 90, 180, 365, r.goal].filter((u, f, h) => u <= l && h.indexOf(u) === f).sort((u, f) => u - f).map((u) => /* @__PURE__ */ T.jsxs("span", { children: [
      "✓ ",
      u,
      "d"
    ] }, u)) }),
    /* @__PURE__ */ T.jsx("button", { onClick: () => _5(l), children: "Download milestone · PNG" })
  ] });
}
function w5({ pause: r, color: e }) {
  const [n, s] = ee.useState(np), [o, l] = ee.useState(!1), [u, f] = ee.useState(() => {
    try {
      return !!localStorage.getItem(bc);
    } catch {
      return !1;
    }
  }), [h, p] = ee.useState(""), [g, v] = ee.useState(""), [_, y] = ee.useState(!1), [E, w] = ee.useState(3), [b, L] = ee.useState(!1);
  ee.useEffect(() => {
    if (!o) return;
    const R = (C) => {
      C.preventDefault(), C.returnValue = !0;
    };
    return window.addEventListener("beforeunload", R), () => window.removeEventListener("beforeunload", R);
  }, [o]);
  function j(R) {
    s(R), l(!0), v("");
  }
  async function H(R, C) {
    if (!_) {
      if (h.length < 12) {
        v("Enter a passphrase of at least 12 characters.");
        return;
      }
      y(!0);
      try {
        if (R === "unlock" || R === "restore") {
          if (C && C.size > 3e7) throw Error();
          const M = await g5(C ? await C.text() : localStorage.getItem(bc), h);
          if (C && !confirm("Replace the open session with this backup? Save afterwards to keep it here.")) return;
          s(M), f(!1), l(!!C), v(C ? "Backup opened. Save to keep it on this browser." : "Unlocked.");
        } else {
          const M = await m5(n, h);
          R === "backup" ? (v5(M), v("Encrypted backup downloaded.")) : (localStorage.setItem(bc, M), l(!1), v("Saved on this browser and locked."), s(np), f(!0), L(!1));
        }
        p("");
      } catch {
        v("Could not complete that action. Check the passphrase, file and browser storage.");
      } finally {
        y(!1);
      }
    }
  }
  const P = { spotlightColor: e, className: "tile" };
  return /* @__PURE__ */ T.jsxs("div", { className: "dashboard", children: [
    /* @__PURE__ */ T.jsx("div", { className: "kicker", children: "Personal workspace" }),
    /* @__PURE__ */ T.jsxs("h2", { children: [
      "My recovery",
      /* @__PURE__ */ T.jsx("span", { children: "." })
    ] }),
    /* @__PURE__ */ T.jsx("p", { children: "Every day counts. A setback doesn't erase the work you've done." }),
    /* @__PURE__ */ T.jsxs("div", { className: "bento", children: [
      /* @__PURE__ */ T.jsxs(Mc, { ...P, children: [
        /* @__PURE__ */ T.jsx("h3", { children: u ? "Your journal is locked" : "Private session" }),
        /* @__PURE__ */ T.jsx("p", { children: u ? "Enter your passphrase to resume." : "Changes stay in this tab until you save. Saving locks your trackers and check-ins on this browser. Keep the passphrase safe. It cannot be recovered." }),
        /* @__PURE__ */ T.jsxs("fieldset", { disabled: _, children: [
          /* @__PURE__ */ T.jsx("input", { "aria-label": "Passphrase", type: "password", autoComplete: "off", value: h, placeholder: "Passphrase · 12+ characters", onChange: (R) => p(R.target.value) }),
          /* @__PURE__ */ T.jsxs("div", { className: "row", children: [
            /* @__PURE__ */ T.jsx("button", { onClick: () => H(u ? "unlock" : "save"), children: u ? "Unlock" : "Save & lock" }),
            !u && /* @__PURE__ */ T.jsxs(T.Fragment, { children: [
              /* @__PURE__ */ T.jsx("button", { onClick: () => H("backup"), children: "Export backup" }),
              /* @__PURE__ */ T.jsxs("label", { className: "import", children: [
                "Restore backup",
                /* @__PURE__ */ T.jsx("input", { type: "file", accept: ".json", onChange: (R) => {
                  var M;
                  const C = (M = R.target.files) == null ? void 0 : M[0];
                  C && H("restore", C), R.target.value = "";
                } })
              ] })
            ] }),
            /* @__PURE__ */ T.jsx("button", { onClick: () => {
              if (confirm("Delete all personal trackers and check-ins from this browser and session?")) {
                try {
                  localStorage.removeItem(bc);
                } catch {
                  v("Storage unavailable.");
                  return;
                }
                s(np), f(!1), p(""), l(!1), v("Cleared."), L(!1);
              }
            }, children: "Clear data" })
          ] })
        ] }),
        /* @__PURE__ */ T.jsxs("div", { role: "status", children: [
          _ ? "Working…" : g,
          o ? " Unsaved changes." : ""
        ] })
      ] }),
      /* @__PURE__ */ T.jsxs(Mc, { ...P, children: [
        /* @__PURE__ */ T.jsx("div", { className: "orb" }),
        /* @__PURE__ */ T.jsx("h3", { children: "Need a moment?" }),
        /* @__PURE__ */ T.jsx("p", { children: "Try a quiet minute or reach out to someone." }),
        /* @__PURE__ */ T.jsxs("div", { className: "row", children: [
          /* @__PURE__ */ T.jsx("button", { onClick: r, children: "Take a pause" }),
          /* @__PURE__ */ T.jsx("a", { href: "#help", children: "Find support →" })
        ] })
      ] }),
      !u && /* @__PURE__ */ T.jsxs("fieldset", { className: "editor", disabled: _, children: [
        /* @__PURE__ */ T.jsxs(Mc, { ...P, children: [
          /* @__PURE__ */ T.jsx("h3", { children: "My trackers" }),
          n.trackers.map((R, C) => /* @__PURE__ */ T.jsx(x5, { t: R, remove: () => {
            confirm("Remove this tracker?") && j({ ...n, trackers: n.trackers.filter((M, F) => C !== F) });
          } }, C)),
          /* @__PURE__ */ T.jsxs("form", { onSubmit: (R) => {
            R.preventDefault();
            const C = R.currentTarget, M = new FormData(C), F = String(M.get("name")).trim();
            F && (j({ ...n, trackers: [...n.trackers, { name: F, start: String(M.get("start")), cost: Number(M.get("cost")), goal: Number(M.get("goal")) }] }), C.reset());
          }, children: [
            /* @__PURE__ */ T.jsxs("label", { children: [
              "What are you tracking?",
              /* @__PURE__ */ T.jsx("input", { name: "name", required: !0, maxLength: 48, placeholder: "e.g. Nicotine-free" })
            ] }),
            /* @__PURE__ */ T.jsxs("label", { children: [
              "Start date",
              /* @__PURE__ */ T.jsx("input", { name: "start", required: !0, type: "date", min: "1900-01-01", defaultValue: Cc(), max: Cc() })
            ] }),
            /* @__PURE__ */ T.jsxs("div", { className: "pair", children: [
              /* @__PURE__ */ T.jsxs("label", { children: [
                "Daily spend ($)",
                /* @__PURE__ */ T.jsx("input", { type: "number", name: "cost", min: "0", max: "100000", step: ".01", defaultValue: "0" })
              ] }),
              /* @__PURE__ */ T.jsxs("label", { children: [
                "Goal in days",
                /* @__PURE__ */ T.jsx("input", { type: "number", name: "goal", required: !0, min: "1", max: "100000", defaultValue: "30" })
              ] })
            ] }),
            /* @__PURE__ */ T.jsx("button", { children: "Add tracker" })
          ] })
        ] }),
        /* @__PURE__ */ T.jsxs(Mc, { ...P, children: [
          /* @__PURE__ */ T.jsx("h3", { children: "Daily check-in" }),
          /* @__PURE__ */ T.jsxs("form", { onSubmit: (R) => {
            R.preventDefault();
            const C = R.currentTarget, M = new FormData(C);
            j({ ...n, entries: [{ date: Cc(), mood: String(M.get("mood")), level: E, note: String(M.get("note")) }, ...n.entries] }), C.reset(), w(3);
          }, children: [
            /* @__PURE__ */ T.jsxs("label", { children: [
              "How are you feeling?",
              /* @__PURE__ */ T.jsx("select", { name: "mood", children: ["Steady", "Hopeful", "Happy", "Tired", "Anxious", "Low", "Overwhelmed"].map((R) => /* @__PURE__ */ T.jsx("option", { children: R }, R)) })
            ] }),
            /* @__PURE__ */ T.jsxs("label", { children: [
              "Craving intensity · ",
              E,
              "/10",
              /* @__PURE__ */ T.jsx("input", { type: "range", min: "0", max: "10", value: E, onChange: (R) => w(+R.target.value) })
            ] }),
            /* @__PURE__ */ T.jsxs("label", { children: [
              "Journal",
              /* @__PURE__ */ T.jsx("textarea", { name: "note", rows: 4, maxLength: 3e3, placeholder: "What helped? What felt difficult?" })
            ] }),
            /* @__PURE__ */ T.jsx("button", { children: "Add check-in" })
          ] }),
          n.entries.length > 0 && /* @__PURE__ */ T.jsxs(T.Fragment, { children: [
            /* @__PURE__ */ T.jsx(y5, { entries: n.entries }),
            /* @__PURE__ */ T.jsxs("p", { children: [
              n.entries.filter((R) => R.date >= new Date(Date.parse(Cc()) - 6 * Xc).toISOString().slice(0, 10)).length,
              " check-ins in the last 7 days"
            ] }),
            n.entries.slice(0, b ? void 0 : 3).map((R, C) => /* @__PURE__ */ T.jsxs("article", { children: [
              /* @__PURE__ */ T.jsxs("b", { children: [
                R.date,
                " · ",
                R.mood,
                " · ",
                R.level,
                "/10"
              ] }),
              /* @__PURE__ */ T.jsx("p", { children: R.note }),
              /* @__PURE__ */ T.jsx("button", { onClick: () => {
                confirm("Remove this entry?") && j({ ...n, entries: n.entries.filter((M, F) => F !== C) });
              }, children: "Remove" })
            ] }, C)),
            n.entries.length > 3 && /* @__PURE__ */ T.jsx("button", { onClick: () => L(!b), children: b ? "Show fewer" : "Full history" })
          ] })
        ] })
      ] })
    ] })
  ] });
}
const fn = (r) => document.getElementById(r), Si = Array.from(document.querySelectorAll(".scene")), No = Si.map((r) => r.querySelector("h2").textContent), S5 = [
  ["Explore", "Home", "Drug scroll", "My story", "Music", "Memorial"],
  ["Learn", "Substance index", "Vaping", "Nicotine quit tools", "FAQ", "Extension"],
  ["Recovery", "My recovery", "Take a pause", "Programs", "Find support", "Share"],
  ["Tools", "Search", "Theme studio", "Reading mode", "Compare substances", "Awareness quiz"]
], k5 = ["home", "journey", "my-story", "music", "memorial", "all-drugs", "vaping", "quit-tools", "faq", "extension", "progress", "pause", "programs", "help", "share", "search", "studio", "reader", "compare", "quiz"];
let E5 = 0;
const o2 = S5.map(([r, ...e], n) => ({ label: r, bgColor: ["#40242d", "#252638", "#183531", "#272629"][n], textColor: "#fff", links: e.map((s) => ({ label: s, href: "#" + k5[E5++] })) })), Rc = o2.flatMap((r) => r.links), T5 = {
  journey: "M4 5h16M4 12h16M4 19h16M7 3v4m10 3v4M9 17v4",
  home: "M3 10L12 3 21 10V21H15V14H9V21H3Z",
  search: "M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l6 6",
  progress: "M3 4v16h18M6 14l5-5 4 3 6-8",
  pause: "M8 7a4 4 0 1 1 4 4H2m2 4h13a4 4 0 1 0-4-4M7 19h5",
  studio: "M3 6h4m4 0h10M3 18h10m4 0h4M11 6a2 2 0 1 1-4 0 2 2 0 1 1 4 0M17 18a2 2 0 1 1-4 0 2 2 0 1 1 4 0"
};
function M5({ name: r }) {
  return /* @__PURE__ */ T.jsx("svg", { "aria-hidden": !0, width: "22", height: "22", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.8", strokeLinecap: "round", strokeLinejoin: "round", children: /* @__PURE__ */ T.jsx("path", { d: T5[r] }) });
}
const a2 = { Crimson: "#ff7569", Midnight: "#a7b8ff", "After Hours": "#bd92ff", Recovery: "#6be3ce", "Withered Rose": "#e989a1", "Fallen Angel": "#e3e7eb", "Rainy Night": "#86baff", "New Beginning": "#ffb164", VHS: "#fd85de", Galaxy: "#908fff", Minimal: "#e8e6dc" }, i0 = { theme: "Crimson", color: a2.Crimson, quiet: !1, background: "Aurora", scale: 100, speed: 6, density: 50, dock: !0, guide: "Scroll" };
function b5() {
  try {
    return { ...i0, ...JSON.parse(localStorage.getItem("ath-theme") || "{}") };
  } catch {
    return i0;
  }
}
const Ac = matchMedia("(prefers-reduced-motion: reduce)");
function C5() {
  const [r, e] = ee.useState(0);
  return ee.useEffect(() => {
    if (!r) return;
    const n = setTimeout(() => e(r - 1), 1e3);
    return () => clearTimeout(n);
  }, [r]), /* @__PURE__ */ T.jsxs(T.Fragment, { children: [
    /* @__PURE__ */ T.jsx("p", { children: "Take a minute at your own pace. You can stop whenever you like." }),
    /* @__PURE__ */ T.jsx("div", { className: "breath", "data-on": !!r, children: r ? r + "s" : "Pause" }),
    /* @__PURE__ */ T.jsx("button", { onClick: () => e(r ? 0 : 60), children: r ? "Stop" : "Start one minute" }),
    /* @__PURE__ */ T.jsx("h3", { children: "Bring your attention back here" }),
    /* @__PURE__ */ T.jsx("p", { children: "Name five things you see, four you can touch, three you hear, two you smell and one you taste." }),
    /* @__PURE__ */ T.jsx("a", { className: "pillLink", href: "#help", children: "Find support →" })
  ] });
}
const ia = Array.from(document.querySelectorAll("#all-drugs .card")), R5 = fn("all-drugs").querySelector(".grid"), l2 = document.createElement("div");
R5.before(l2);
function A5() {
  const [r, e] = ee.useState(""), [n, s] = ee.useState("All"), o = ia.map((u) => u.querySelector("small").textContent), l = ia.map((u, f) => (n === "All" || o[f] === n) && u.textContent.toLowerCase().includes(r.trim().toLowerCase()));
  return ee.useEffect(() => ia.forEach((u, f) => {
    u.hidden = !l[f];
  }), [r, n]), /* @__PURE__ */ T.jsxs("div", { className: "row filters", children: [
    /* @__PURE__ */ T.jsx("input", { type: "search", placeholder: "Search substances or effects", "aria-label": "Search substances", value: r, onChange: (u) => e(u.target.value) }),
    /* @__PURE__ */ T.jsx("select", { "aria-label": "Category", value: n, onChange: (u) => s(u.target.value), children: Array.from(/* @__PURE__ */ new Set(["All", ...o])).map((u) => /* @__PURE__ */ T.jsx("option", { children: u }, u)) }),
    /* @__PURE__ */ T.jsxs("span", { role: "status", children: [
      l.filter(Boolean).length,
      " results"
    ] }),
    /* @__PURE__ */ T.jsx("button", { onClick: () => {
      e(""), s("All");
    }, children: "Reset" })
  ] });
}
const Pc = [
  { q: "What does naloxone do?", a: ["Reverses opioid overdose", "Cancels all drug effects", "Replaces emergency care"], correct: 0, chapter: 15 },
  { q: "Which fact about nicotine pouches is covered in the guide?", a: ["They contain no nicotine", "They can cause dependence", "They are the same as approved quit aids"], correct: 1, chapter: 11 },
  { q: "Which sign may indicate opioid overdose?", a: ["Improved concentration", "Increased appetite", "Slow or stopped breathing"], correct: 2, chapter: 14 },
  { q: "Can counterfeit pills contain unexpected substances?", a: ["Yes", "No"], correct: 0, chapter: 13 }
];
function P5() {
  var l;
  const [r, e] = ee.useState(0), [n, s] = ee.useState(-1), o = Pc[r];
  return /* @__PURE__ */ T.jsxs("div", { className: "quiz", children: [
    /* @__PURE__ */ T.jsxs("p", { className: "kicker", children: [
      "Question ",
      r + 1,
      " / ",
      Pc.length
    ] }),
    /* @__PURE__ */ T.jsx("h3", { children: o.q }),
    o.a.map((u, f) => /* @__PURE__ */ T.jsx("button", { className: "hit", disabled: n !== -1, "aria-pressed": n === f, onClick: () => s(f), children: u }, f)),
    n !== -1 && /* @__PURE__ */ T.jsxs("div", { role: "status", children: [
      /* @__PURE__ */ T.jsx("strong", { children: n === o.correct ? "Correct." : "Here is the fact." }),
      /* @__PURE__ */ T.jsx("p", { children: (l = Si[o.chapter].querySelector("p")) == null ? void 0 : l.textContent }),
      /* @__PURE__ */ T.jsx("button", { onClick: () => {
        e((r + 1) % Pc.length), s(-1);
      }, children: r === Pc.length - 1 ? "Start again" : "Next question" })
    ] })
  ] });
}
function D5() {
  const [r, e] = ee.useState(0), [n, s] = ee.useState(3);
  return /* @__PURE__ */ T.jsxs(T.Fragment, { children: [
    /* @__PURE__ */ T.jsx("p", { children: "Read the existing awareness facts side by side. This guide cannot predict how a combination will affect someone." }),
    /* @__PURE__ */ T.jsx("div", { className: "compare", children: [r, n].map((o, l) => {
      var u, f;
      return /* @__PURE__ */ T.jsxs("article", { children: [
        /* @__PURE__ */ T.jsx("select", { "aria-label": l ? "Second substance" : "First substance", value: o, onChange: (h) => (l ? s : e)(+h.target.value), children: ia.map((h, p) => {
          var g;
          return /* @__PURE__ */ T.jsx("option", { value: p, children: (g = h.querySelector("h3")) == null ? void 0 : g.textContent }, p);
        }) }),
        /* @__PURE__ */ T.jsx("h3", { children: (u = ia[o].querySelector("h3")) == null ? void 0 : u.textContent }),
        /* @__PURE__ */ T.jsx("p", { children: (f = ia[o].querySelector("p")) == null ? void 0 : f.textContent })
      ] }, l);
    }) }),
    /* @__PURE__ */ T.jsx("a", { href: "#help", children: "Find support →" })
  ] });
}
function L5() {
  var N;
  const [r, e] = ee.useState(b5), [n, s] = ee.useState(Ac.matches), [o, l] = ee.useState(""), [u, f] = ee.useState(""), [h, p] = ee.useState(0), [g, v] = ee.useState(!1), _ = ee.useRef(null), [y, E] = ee.useState(matchMedia("(max-width:650px)").matches), w = fn("journey"), b = w.querySelector(".stage"), L = !j() && r.guide !== "Chapters";
  function j() {
    return n || r.quiet || r.theme === "Minimal";
  }
  const H = () => window.scrollY + w.getBoundingClientRect().top - 82, P = () => Math.max(1, (w.offsetHeight - b.offsetHeight) / (Si.length - 1)), R = (I) => {
    const S = Math.max(0, Math.min(Si.length - 1, I));
    p(S), L && window.scrollTo({ top: H() + P() * S + 1, behavior: "instant" });
  };
  ee.useEffect(() => {
    const I = matchMedia("(max-width:650px)"), S = () => E(I.matches);
    return I.addEventListener("change", S), () => I.removeEventListener("change", S);
  }, []), ee.useEffect(() => {
    w.classList.toggle("scroll-guide", L), w.style.setProperty("--guide-reading", String(r.scale / 100));
    let I = 0;
    const S = () => {
      I || (I = requestAnimationFrame(() => {
        if (I = 0, !L) return;
        const oe = w.getBoundingClientRect();
        if (oe.top > 83 || oe.bottom < b.offsetHeight / 2) return;
        const $ = Math.max(0, Math.min(Si.length - 1, (scrollY - H()) / P()));
        p(Math.round($)), b.style.setProperty("--travel", String($ - Math.round($))), b.style.setProperty("--scroll-progress", String($ / (Si.length - 1)));
      }));
    };
    return S(), window.addEventListener("scroll", S, { passive: !0 }), window.addEventListener("resize", S), () => {
      cancelAnimationFrame(I), window.removeEventListener("scroll", S), window.removeEventListener("resize", S);
    };
  }, [L, r.scale]);
  const C = n || r.quiet || r.theme === "Minimal", M = r.color, F = (I) => e({ ...r, ...I });
  ee.useEffect(() => {
    const I = document.documentElement;
    I.style.setProperty("--accent", M), I.style.setProperty("--reading", r.scale + "%"), I.dataset.theme = r.theme, I.classList.toggle("quiet", C);
    try {
      localStorage.setItem("ath-theme", JSON.stringify(r));
    } catch {
    }
  }, [r, C]), ee.useEffect(() => {
    const I = () => {
      const te = document.documentElement.scrollHeight - innerHeight;
      fn("readProgress").style.transform = "scaleX(" + Math.min(1, Math.max(0, scrollY / te)) + ")";
    };
    I(), window.addEventListener("scroll", I, { passive: !0 });
    const S = document.getElementById(location.hash.slice(1));
    S && requestAnimationFrame(() => S.scrollIntoView());
    const oe = (te) => {
      (te.metaKey || te.ctrlKey) && te.key.toLowerCase() === "k" && (te.preventDefault(), v(!1), l("search"));
    }, $ = () => s(Ac.matches);
    return window.addEventListener("keydown", oe), Ac.addEventListener("change", $), () => {
      window.removeEventListener("scroll", I), window.removeEventListener("keydown", oe), Ac.removeEventListener("change", $);
    };
  }, []), ee.useEffect(() => {
    var I;
    o ? (_.current.showModal(), (I = _.current.querySelector("input[type=search]")) == null || I.focus()) : (_.current.close(), f(""));
  }, [o]), ee.useEffect(() => {
    Si.forEach((I, S) => {
      I.hidden = S !== h;
    }), fn("journey").style.setProperty("--tone", Si[h].dataset.color);
  }, [h]);
  function B(I) {
    var S;
    if (v(!1), ["pause", "studio", "search", "reader", "compare", "quiz"].includes(I)) {
      l(I);
      return;
    }
    if (l(""), I.startsWith("chapter-")) {
      const oe = Number(I.slice(8));
      history.pushState(null, "", "#journey"), L ? requestAnimationFrame(() => R(oe)) : (p(oe), w.scrollIntoView());
      return;
    }
    location.hash = I, (S = fn(I)) == null || S.scrollIntoView();
  }
  const O = [...Rc.filter((I) => I.href !== "#search"), ...No.map((I, S) => ({ label: I, href: "#chapter-" + S }))].filter((I) => I.label.toLowerCase().includes(u.toLowerCase())), U = ["home", "journey", "search", "progress", "pause", "studio"].map((I) => ({ label: Rc.find((S) => S.href === "#" + I).label, icon: /* @__PURE__ */ T.jsx(M5, { name: I }), onClick: () => B(I) }));
  return /* @__PURE__ */ T.jsxs(T.Fragment, { children: [
    Rr.createPortal(/* @__PURE__ */ T.jsxs("div", { className: "top", children: [
      y && !C ? /* @__PURE__ */ T.jsx(u5, { isFixed: !1, logoUrl: "./ath-icon.svg", colors: ["#1d1722", "#49262f"], accentColor: M, displaySocials: !1, displayItemNumbering: !1, items: Rc.map((I) => ({ label: I.label, link: I.href })), onItemClick: (I) => B(I.slice(1)), onMenuOpen: () => v(!0), onMenuClose: () => v(!1) }, "mobile") : /* @__PURE__ */ T.jsx(Pk, { lowMotion: C, logo: /* @__PURE__ */ T.jsxs("strong", { onClick: () => v(!1), className: "brand", children: [
        "AFTER THE HIGH",
        /* @__PURE__ */ T.jsx("span", { children: "." })
      ] }), logoAlt: "After the High • Home", logoHref: "#home", items: o2, maxWidth: 1350, open: g, onOpenChange: v, intro: !1, menuLabel: !0, cta: { label: "Search", onClick: () => B("search") }, onLinkClick: (I, S, oe) => {
        oe.preventDefault(), B(I.href.slice(1));
      }, accentColor: M }, String(C)),
      /* @__PURE__ */ T.jsx("a", { className: "helpNow", href: "#help", onClick: () => v(!1), children: "Get help" })
    ] }), fn("navigation")),
    Rr.createPortal(C ? "AFTER" : /* @__PURE__ */ T.jsx(sM, { tag: "span", text: "AFTER", textAlign: "left", delay: 28, trigger: "load", duration: 0.65, rootMargin: "0px" }), fn("after")),
    Rr.createPortal(C ? "THE HIGH" : /* @__PURE__ */ T.jsx(d5, { colors: [M, "#ffe2c7", M], scale: 2, animationSpeed: 11, children: "THE HIGH" }), fn("high")),
    Rr.createPortal(!C && r.background === "Aurora" ? /* @__PURE__ */ T.jsx(Zk, { colorStops: ["#171224", M, "#856aa0"], speed: r.speed / 12, amplitude: 1.2, blend: 0.72, height: 0.65, opacity: 0.8, mouseInteraction: !1 }) : !C && r.background === "Threads" ? /* @__PURE__ */ T.jsx(Hk, { color: M, accentColor: "#ffd9bd", lineCount: r.density, angle: -8, speed: r.speed / 10, enableMouseInteraction: !0, amplitude: 1.15, opacity: 0.85 }) : null, fn("threads")),
    Rr.createPortal(/* @__PURE__ */ T.jsxs("div", { className: "guide-controls", children: [
      /* @__PURE__ */ T.jsxs("div", { className: "guide-head", children: [
        /* @__PURE__ */ T.jsxs("span", { className: "kicker", children: [
          C ? "Drug guide" : /* @__PURE__ */ T.jsx(lE, { text: "Drug guide", color: M, shineColor: "#ffffff", speed: 5 }),
          " · ",
          String(h + 1).padStart(2, "0"),
          " / ",
          No.length
        ] }),
        /* @__PURE__ */ T.jsxs("div", { className: "row", children: [
          /* @__PURE__ */ T.jsx("button", { onClick: () => {
            F({ guide: L ? "Chapters" : "Scroll" }), requestAnimationFrame(() => w.scrollIntoView());
          }, disabled: C, children: L ? "Chapter mode" : "Scroll mode" }),
          /* @__PURE__ */ T.jsx("button", { onClick: () => l("reader"), children: "Read all" }),
          /* @__PURE__ */ T.jsx("a", { href: "#progress", children: "Skip guide ↓" })
        ] })
      ] }),
      /* @__PURE__ */ T.jsx("div", { className: "guide-rail", role: "group", "aria-label": "Drug chapters", children: No.map((I, S) => /* @__PURE__ */ T.jsx("button", { title: I, "aria-label": I, "aria-current": h === S ? "step" : void 0, className: S === h ? "active" : S < h ? "past" : "", onClick: () => R(S), children: /* @__PURE__ */ T.jsx("span", { children: S + 1 }) }, S)) }),
      /* @__PURE__ */ T.jsxs("div", { className: "selector row", children: [
        /* @__PURE__ */ T.jsx("select", { "aria-label": "Choose chapter", value: h, onChange: (I) => R(+I.target.value), children: No.map((I, S) => /* @__PURE__ */ T.jsx("option", { value: S, children: I }, S)) }),
        /* @__PURE__ */ T.jsx("button", { "aria-label": "Previous chapter", disabled: h === 0, onClick: () => R(h - 1), children: "←" }),
        /* @__PURE__ */ T.jsx("button", { "aria-label": "Next chapter", disabled: h === No.length - 1, onClick: () => R(h + 1), children: "→" })
      ] })
    ] }), fn("chapters")),
    Rr.createPortal(C ? null : /* @__PURE__ */ T.jsx(nE, { dotSize: 2, gap: 24, baseColor: "#4d4855", activeColor: M, proximity: 100, opacity: 0.45, clickShock: !1, intro: !1 }), fn("guide-dots")),
    Rr.createPortal(C ? /* @__PURE__ */ T.jsx("a", { href: "#progress", children: "Open recovery →" }) : /* @__PURE__ */ T.jsx(sE, { as: "a", href: "#progress", color: M, radius: 50, duration: 6, backgroundColor: "#141219", children: "Open recovery →" }), fn("guide-end")),
    Rr.createPortal(C ? /* @__PURE__ */ T.jsx(T.Fragment, { children: "Every day sober is time addiction did not get to take from me." }) : /* @__PURE__ */ T.jsx(dM, { baseOpacity: 0.72, enableBlur: !1, baseRotation: 0, stagger: 0.025, children: "Every day sober is time addiction did not get to take from me." }), fn("story-quote")),
    Rr.createPortal(/* @__PURE__ */ T.jsxs(T.Fragment, { children: [
      /* @__PURE__ */ T.jsx("strong", { children: C ? Math.floor((Date.now() - Date.parse("2025-04-17T00:52:12-04:00")) / 864e5) : /* @__PURE__ */ T.jsx(l5, { to: Math.floor((Date.now() - Date.parse("2025-04-17T00:52:12-04:00")) / 864e5), separator: ",", duration: 1.4 }) }),
      " days since my recovery began"
    ] }), fn("creator-days")),
    Rr.createPortal(/* @__PURE__ */ T.jsx(A5, {}), l2),
    Rr.createPortal(/* @__PURE__ */ T.jsx(w5, { pause: () => l("pause"), color: M }), fn("progress")),
    r.dock && /* @__PURE__ */ T.jsx("div", { className: "tray", children: C ? /* @__PURE__ */ T.jsx("div", { className: "still", children: U.map((I) => /* @__PURE__ */ T.jsx("button", { "aria-label": I.label, onClick: I.onClick, children: I.icon }, I.label)) }) : /* @__PURE__ */ T.jsx($k, { items: U, baseItemSize: 42, magnification: 55, panelHeight: 56, gap: 6, tiles: !1, bounce: !1 }) }),
    /* @__PURE__ */ T.jsx("dialog", { ref: _, "aria-labelledby": "panelTitle", onClose: () => l(""), onClick: (I) => {
      I.target === _.current && l("");
    }, children: /* @__PURE__ */ T.jsxs("div", { className: "panel", onClick: (I) => {
      I.target.closest("a") && l("");
    }, children: [
      /* @__PURE__ */ T.jsxs("div", { className: "row", children: [
        /* @__PURE__ */ T.jsx("h2", { id: "panelTitle", children: (N = Rc.find((I) => I.href === "#" + o)) == null ? void 0 : N.label }),
        /* @__PURE__ */ T.jsx("button", { "aria-label": "Close panel", onClick: () => l(""), children: "×" })
      ] }),
      o === "pause" && /* @__PURE__ */ T.jsx(C5, {}),
      o === "search" && /* @__PURE__ */ T.jsxs(T.Fragment, { children: [
        /* @__PURE__ */ T.jsx("input", { type: "search", "aria-label": "Find a section", placeholder: "Search sections and chapters", value: u, onChange: (I) => f(I.target.value), onKeyDown: (I) => {
          I.key === "Enter" && O.length && B(O[0].href.slice(1));
        } }),
        O.map((I) => /* @__PURE__ */ T.jsxs("button", { className: "hit", onClick: () => B(I.href.slice(1)), children: [
          I.label,
          " ",
          /* @__PURE__ */ T.jsx("span", { children: "→" })
        ] }, I.href)),
        !O.length && /* @__PURE__ */ T.jsx("p", { children: "No matches. Try “vaping” or “support”." })
      ] }),
      o === "compare" && /* @__PURE__ */ T.jsx(D5, {}),
      o === "quiz" && /* @__PURE__ */ T.jsx(P5, {}),
      o === "reader" && /* @__PURE__ */ T.jsxs(T.Fragment, { children: [
        Si.map((I, S) => {
          var oe;
          return /* @__PURE__ */ T.jsxs("article", { children: [
            /* @__PURE__ */ T.jsx("h3", { children: No[S] }),
            /* @__PURE__ */ T.jsx("p", { children: (oe = I.querySelector("p")) == null ? void 0 : oe.textContent })
          ] }, S);
        }),
        /* @__PURE__ */ T.jsx("a", { href: "#help", children: "Get help →" })
      ] }),
      o === "studio" && /* @__PURE__ */ T.jsxs(T.Fragment, { children: [
        /* @__PURE__ */ T.jsx("div", { className: "swatches", children: Object.entries(a2).map(([I, S]) => /* @__PURE__ */ T.jsxs("button", { "aria-pressed": I === r.theme, onClick: () => F({ theme: I, color: S }), children: [
          /* @__PURE__ */ T.jsx("i", { style: { background: S } }),
          I
        ] }, I)) }),
        /* @__PURE__ */ T.jsxs("label", { children: [
          "Custom accent",
          /* @__PURE__ */ T.jsx("input", { type: "color", value: M, onChange: (I) => F({ theme: "Custom", color: I.target.value }) })
        ] }),
        /* @__PURE__ */ T.jsxs("label", { children: [
          "Background",
          /* @__PURE__ */ T.jsxs("select", { value: r.background, onChange: (I) => F({ background: I.target.value }), children: [
            /* @__PURE__ */ T.jsx("option", { children: "Aurora" }),
            /* @__PURE__ */ T.jsx("option", { children: "Threads" }),
            /* @__PURE__ */ T.jsx("option", { children: "Still sunset" })
          ] })
        ] }),
        ["speed", "density", "scale"].map((I, S) => /* @__PURE__ */ T.jsxs("label", { children: [
          ["Flow speed", "Thread count", "Reading size"][S],
          " · ",
          r[I],
          S === 2 ? "%" : "",
          /* @__PURE__ */ T.jsx("input", { type: "range", min: [1, 12, 100][S], max: [12, 90, 145][S], value: r[I], onChange: (oe) => F({ [I]: +oe.target.value }) })
        ] }, I)),
        /* @__PURE__ */ T.jsxs("label", { children: [
          "Drug guide",
          /* @__PURE__ */ T.jsxs("select", { value: r.guide, onChange: (I) => F({ guide: I.target.value }), children: [
            /* @__PURE__ */ T.jsx("option", { children: "Scroll" }),
            /* @__PURE__ */ T.jsx("option", { children: "Chapters" })
          ] })
        ] }),
        /* @__PURE__ */ T.jsxs("label", { children: [
          "Low motion",
          /* @__PURE__ */ T.jsx("input", { type: "checkbox", disabled: n, checked: C, onChange: (I) => F({ quiet: I.target.checked, theme: r.theme === "Minimal" ? "Custom" : r.theme }) })
        ] }),
        /* @__PURE__ */ T.jsxs("label", { children: [
          "Show quick dock",
          /* @__PURE__ */ T.jsx("input", { type: "checkbox", checked: r.dock, onChange: (I) => F({ dock: I.target.checked }) })
        ] }),
        /* @__PURE__ */ T.jsx("button", { onClick: () => e(i0), children: "Reset appearance" })
      ] })
    ] }) })
  ] });
}
document.documentElement.classList.add("enhanced");
fn("navigation").replaceChildren();
fn("high").replaceChildren();
for (const r of ["after", "story-quote", "guide-end"]) fn(r).replaceChildren();
tk.createRoot(fn("floating")).render(/* @__PURE__ */ T.jsx(L5, {}));
"serviceWorker" in navigator && navigator.serviceWorker.register("./ath-worker.js").catch(() => {
});
document.querySelectorAll(".block .card").forEach((r) => {
  r.addEventListener("pointermove", (e) => {
    if (document.documentElement.classList.contains("quiet") || e.pointerType !== "mouse") return;
    const n = r.getBoundingClientRect();
    r.style.setProperty("--x", e.clientX - n.left + "px"), r.style.setProperty("--y", e.clientY - n.top + "px");
  });
});
