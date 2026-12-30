var Ss = { exports: {} }, wl = {}, Es = { exports: {} }, je = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var ic;
function Sd() {
  if (ic) return je;
  ic = 1;
  var d = Symbol.for("react.element"), C = Symbol.for("react.portal"), a = Symbol.for("react.fragment"), H = Symbol.for("react.strict_mode"), F = Symbol.for("react.profiler"), I = Symbol.for("react.provider"), $ = Symbol.for("react.context"), K = Symbol.for("react.forward_ref"), W = Symbol.for("react.suspense"), oe = Symbol.for("react.memo"), Re = Symbol.for("react.lazy"), ce = Symbol.iterator;
  function ve(p) {
    return p === null || typeof p != "object" ? null : (p = ce && p[ce] || p["@@iterator"], typeof p == "function" ? p : null);
  }
  var ke = { isMounted: function() {
    return !1;
  }, enqueueForceUpdate: function() {
  }, enqueueReplaceState: function() {
  }, enqueueSetState: function() {
  } }, Ce = Object.assign, fe = {};
  function se(p, k, J) {
    this.props = p, this.context = k, this.refs = fe, this.updater = J || ke;
  }
  se.prototype.isReactComponent = {}, se.prototype.setState = function(p, k) {
    if (typeof p != "object" && typeof p != "function" && p != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
    this.updater.enqueueSetState(this, p, k, "setState");
  }, se.prototype.forceUpdate = function(p) {
    this.updater.enqueueForceUpdate(this, p, "forceUpdate");
  };
  function Le() {
  }
  Le.prototype = se.prototype;
  function Ie(p, k, J) {
    this.props = p, this.context = k, this.refs = fe, this.updater = J || ke;
  }
  var Ue = Ie.prototype = new Le();
  Ue.constructor = Ie, Ce(Ue, se.prototype), Ue.isPureReactComponent = !0;
  var re = Array.isArray, g = Object.prototype.hasOwnProperty, x = { current: null }, V = { key: !0, ref: !0, __self: !0, __source: !0 };
  function ge(p, k, J) {
    var G, Y = {}, Z = null, E = null;
    if (k != null) for (G in k.ref !== void 0 && (E = k.ref), k.key !== void 0 && (Z = "" + k.key), k) g.call(k, G) && !V.hasOwnProperty(G) && (Y[G] = k[G]);
    var _ = arguments.length - 2;
    if (_ === 1) Y.children = J;
    else if (1 < _) {
      for (var z = Array(_), ue = 0; ue < _; ue++) z[ue] = arguments[ue + 2];
      Y.children = z;
    }
    if (p && p.defaultProps) for (G in _ = p.defaultProps, _) Y[G] === void 0 && (Y[G] = _[G]);
    return { $$typeof: d, type: p, key: Z, ref: E, props: Y, _owner: x.current };
  }
  function Fe(p, k) {
    return { $$typeof: d, type: p.type, key: k, ref: p.ref, props: p.props, _owner: p._owner };
  }
  function he(p) {
    return typeof p == "object" && p !== null && p.$$typeof === d;
  }
  function Be(p) {
    var k = { "=": "=0", ":": "=2" };
    return "$" + p.replace(/[=:]/g, function(J) {
      return k[J];
    });
  }
  var Pe = /\/+/g;
  function le(p, k) {
    return typeof p == "object" && p !== null && p.key != null ? Be("" + p.key) : k.toString(36);
  }
  function Ne(p, k, J, G, Y) {
    var Z = typeof p;
    (Z === "undefined" || Z === "boolean") && (p = null);
    var E = !1;
    if (p === null) E = !0;
    else switch (Z) {
      case "string":
      case "number":
        E = !0;
        break;
      case "object":
        switch (p.$$typeof) {
          case d:
          case C:
            E = !0;
        }
    }
    if (E) return E = p, Y = Y(E), p = G === "" ? "." + le(E, 0) : G, re(Y) ? (J = "", p != null && (J = p.replace(Pe, "$&/") + "/"), Ne(Y, k, J, "", function(ue) {
      return ue;
    })) : Y != null && (he(Y) && (Y = Fe(Y, J + (!Y.key || E && E.key === Y.key ? "" : ("" + Y.key).replace(Pe, "$&/") + "/") + p)), k.push(Y)), 1;
    if (E = 0, G = G === "" ? "." : G + ":", re(p)) for (var _ = 0; _ < p.length; _++) {
      Z = p[_];
      var z = G + le(Z, _);
      E += Ne(Z, k, J, z, Y);
    }
    else if (z = ve(p), typeof z == "function") for (p = z.call(p), _ = 0; !(Z = p.next()).done; ) Z = Z.value, z = G + le(Z, _++), E += Ne(Z, k, J, z, Y);
    else if (Z === "object") throw k = String(p), Error("Objects are not valid as a React child (found: " + (k === "[object Object]" ? "object with keys {" + Object.keys(p).join(", ") + "}" : k) + "). If you meant to render a collection of children, use an array instead.");
    return E;
  }
  function c(p, k, J) {
    if (p == null) return p;
    var G = [], Y = 0;
    return Ne(p, G, "", "", function(Z) {
      return k.call(J, Z, Y++);
    }), G;
  }
  function ye(p) {
    if (p._status === -1) {
      var k = p._result;
      k = k(), k.then(function(J) {
        (p._status === 0 || p._status === -1) && (p._status = 1, p._result = J);
      }, function(J) {
        (p._status === 0 || p._status === -1) && (p._status = 2, p._result = J);
      }), p._status === -1 && (p._status = 0, p._result = k);
    }
    if (p._status === 1) return p._result.default;
    throw p._result;
  }
  var ie = { current: null }, R = { transition: null }, L = { ReactCurrentDispatcher: ie, ReactCurrentBatchConfig: R, ReactCurrentOwner: x };
  function T() {
    throw Error("act(...) is not supported in production builds of React.");
  }
  return je.Children = { map: c, forEach: function(p, k, J) {
    c(p, function() {
      k.apply(this, arguments);
    }, J);
  }, count: function(p) {
    var k = 0;
    return c(p, function() {
      k++;
    }), k;
  }, toArray: function(p) {
    return c(p, function(k) {
      return k;
    }) || [];
  }, only: function(p) {
    if (!he(p)) throw Error("React.Children.only expected to receive a single React element child.");
    return p;
  } }, je.Component = se, je.Fragment = a, je.Profiler = F, je.PureComponent = Ie, je.StrictMode = H, je.Suspense = W, je.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = L, je.act = T, je.cloneElement = function(p, k, J) {
    if (p == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + p + ".");
    var G = Ce({}, p.props), Y = p.key, Z = p.ref, E = p._owner;
    if (k != null) {
      if (k.ref !== void 0 && (Z = k.ref, E = x.current), k.key !== void 0 && (Y = "" + k.key), p.type && p.type.defaultProps) var _ = p.type.defaultProps;
      for (z in k) g.call(k, z) && !V.hasOwnProperty(z) && (G[z] = k[z] === void 0 && _ !== void 0 ? _[z] : k[z]);
    }
    var z = arguments.length - 2;
    if (z === 1) G.children = J;
    else if (1 < z) {
      _ = Array(z);
      for (var ue = 0; ue < z; ue++) _[ue] = arguments[ue + 2];
      G.children = _;
    }
    return { $$typeof: d, type: p.type, key: Y, ref: Z, props: G, _owner: E };
  }, je.createContext = function(p) {
    return p = { $$typeof: $, _currentValue: p, _currentValue2: p, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, p.Provider = { $$typeof: I, _context: p }, p.Consumer = p;
  }, je.createElement = ge, je.createFactory = function(p) {
    var k = ge.bind(null, p);
    return k.type = p, k;
  }, je.createRef = function() {
    return { current: null };
  }, je.forwardRef = function(p) {
    return { $$typeof: K, render: p };
  }, je.isValidElement = he, je.lazy = function(p) {
    return { $$typeof: Re, _payload: { _status: -1, _result: p }, _init: ye };
  }, je.memo = function(p, k) {
    return { $$typeof: oe, type: p, compare: k === void 0 ? null : k };
  }, je.startTransition = function(p) {
    var k = R.transition;
    R.transition = {};
    try {
      p();
    } finally {
      R.transition = k;
    }
  }, je.unstable_act = T, je.useCallback = function(p, k) {
    return ie.current.useCallback(p, k);
  }, je.useContext = function(p) {
    return ie.current.useContext(p);
  }, je.useDebugValue = function() {
  }, je.useDeferredValue = function(p) {
    return ie.current.useDeferredValue(p);
  }, je.useEffect = function(p, k) {
    return ie.current.useEffect(p, k);
  }, je.useId = function() {
    return ie.current.useId();
  }, je.useImperativeHandle = function(p, k, J) {
    return ie.current.useImperativeHandle(p, k, J);
  }, je.useInsertionEffect = function(p, k) {
    return ie.current.useInsertionEffect(p, k);
  }, je.useLayoutEffect = function(p, k) {
    return ie.current.useLayoutEffect(p, k);
  }, je.useMemo = function(p, k) {
    return ie.current.useMemo(p, k);
  }, je.useReducer = function(p, k, J) {
    return ie.current.useReducer(p, k, J);
  }, je.useRef = function(p) {
    return ie.current.useRef(p);
  }, je.useState = function(p) {
    return ie.current.useState(p);
  }, je.useSyncExternalStore = function(p, k, J) {
    return ie.current.useSyncExternalStore(p, k, J);
  }, je.useTransition = function() {
    return ie.current.useTransition();
  }, je.version = "18.3.1", je;
}
var sc;
function As() {
  return sc || (sc = 1, Es.exports = Sd()), Es.exports;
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
var uc;
function Ed() {
  if (uc) return wl;
  uc = 1;
  var d = As(), C = Symbol.for("react.element"), a = Symbol.for("react.fragment"), H = Object.prototype.hasOwnProperty, F = d.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, I = { key: !0, ref: !0, __self: !0, __source: !0 };
  function $(K, W, oe) {
    var Re, ce = {}, ve = null, ke = null;
    oe !== void 0 && (ve = "" + oe), W.key !== void 0 && (ve = "" + W.key), W.ref !== void 0 && (ke = W.ref);
    for (Re in W) H.call(W, Re) && !I.hasOwnProperty(Re) && (ce[Re] = W[Re]);
    if (K && K.defaultProps) for (Re in W = K.defaultProps, W) ce[Re] === void 0 && (ce[Re] = W[Re]);
    return { $$typeof: C, type: K, key: ve, ref: ke, props: ce, _owner: F.current };
  }
  return wl.Fragment = a, wl.jsx = $, wl.jsxs = $, wl;
}
var ac;
function _d() {
  return ac || (ac = 1, Ss.exports = Ed()), Ss.exports;
}
var u = _d(), P = As(), Lo = {}, _s = { exports: {} }, It = {}, Cs = { exports: {} }, Rs = {};
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var cc;
function Cd() {
  return cc || (cc = 1, (function(d) {
    function C(R, L) {
      var T = R.length;
      R.push(L);
      e: for (; 0 < T; ) {
        var p = T - 1 >>> 1, k = R[p];
        if (0 < F(k, L)) R[p] = L, R[T] = k, T = p;
        else break e;
      }
    }
    function a(R) {
      return R.length === 0 ? null : R[0];
    }
    function H(R) {
      if (R.length === 0) return null;
      var L = R[0], T = R.pop();
      if (T !== L) {
        R[0] = T;
        e: for (var p = 0, k = R.length, J = k >>> 1; p < J; ) {
          var G = 2 * (p + 1) - 1, Y = R[G], Z = G + 1, E = R[Z];
          if (0 > F(Y, T)) Z < k && 0 > F(E, Y) ? (R[p] = E, R[Z] = T, p = Z) : (R[p] = Y, R[G] = T, p = G);
          else if (Z < k && 0 > F(E, T)) R[p] = E, R[Z] = T, p = Z;
          else break e;
        }
      }
      return L;
    }
    function F(R, L) {
      var T = R.sortIndex - L.sortIndex;
      return T !== 0 ? T : R.id - L.id;
    }
    if (typeof performance == "object" && typeof performance.now == "function") {
      var I = performance;
      d.unstable_now = function() {
        return I.now();
      };
    } else {
      var $ = Date, K = $.now();
      d.unstable_now = function() {
        return $.now() - K;
      };
    }
    var W = [], oe = [], Re = 1, ce = null, ve = 3, ke = !1, Ce = !1, fe = !1, se = typeof setTimeout == "function" ? setTimeout : null, Le = typeof clearTimeout == "function" ? clearTimeout : null, Ie = typeof setImmediate < "u" ? setImmediate : null;
    typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
    function Ue(R) {
      for (var L = a(oe); L !== null; ) {
        if (L.callback === null) H(oe);
        else if (L.startTime <= R) H(oe), L.sortIndex = L.expirationTime, C(W, L);
        else break;
        L = a(oe);
      }
    }
    function re(R) {
      if (fe = !1, Ue(R), !Ce) if (a(W) !== null) Ce = !0, ye(g);
      else {
        var L = a(oe);
        L !== null && ie(re, L.startTime - R);
      }
    }
    function g(R, L) {
      Ce = !1, fe && (fe = !1, Le(ge), ge = -1), ke = !0;
      var T = ve;
      try {
        for (Ue(L), ce = a(W); ce !== null && (!(ce.expirationTime > L) || R && !Be()); ) {
          var p = ce.callback;
          if (typeof p == "function") {
            ce.callback = null, ve = ce.priorityLevel;
            var k = p(ce.expirationTime <= L);
            L = d.unstable_now(), typeof k == "function" ? ce.callback = k : ce === a(W) && H(W), Ue(L);
          } else H(W);
          ce = a(W);
        }
        if (ce !== null) var J = !0;
        else {
          var G = a(oe);
          G !== null && ie(re, G.startTime - L), J = !1;
        }
        return J;
      } finally {
        ce = null, ve = T, ke = !1;
      }
    }
    var x = !1, V = null, ge = -1, Fe = 5, he = -1;
    function Be() {
      return !(d.unstable_now() - he < Fe);
    }
    function Pe() {
      if (V !== null) {
        var R = d.unstable_now();
        he = R;
        var L = !0;
        try {
          L = V(!0, R);
        } finally {
          L ? le() : (x = !1, V = null);
        }
      } else x = !1;
    }
    var le;
    if (typeof Ie == "function") le = function() {
      Ie(Pe);
    };
    else if (typeof MessageChannel < "u") {
      var Ne = new MessageChannel(), c = Ne.port2;
      Ne.port1.onmessage = Pe, le = function() {
        c.postMessage(null);
      };
    } else le = function() {
      se(Pe, 0);
    };
    function ye(R) {
      V = R, x || (x = !0, le());
    }
    function ie(R, L) {
      ge = se(function() {
        R(d.unstable_now());
      }, L);
    }
    d.unstable_IdlePriority = 5, d.unstable_ImmediatePriority = 1, d.unstable_LowPriority = 4, d.unstable_NormalPriority = 3, d.unstable_Profiling = null, d.unstable_UserBlockingPriority = 2, d.unstable_cancelCallback = function(R) {
      R.callback = null;
    }, d.unstable_continueExecution = function() {
      Ce || ke || (Ce = !0, ye(g));
    }, d.unstable_forceFrameRate = function(R) {
      0 > R || 125 < R ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : Fe = 0 < R ? Math.floor(1e3 / R) : 5;
    }, d.unstable_getCurrentPriorityLevel = function() {
      return ve;
    }, d.unstable_getFirstCallbackNode = function() {
      return a(W);
    }, d.unstable_next = function(R) {
      switch (ve) {
        case 1:
        case 2:
        case 3:
          var L = 3;
          break;
        default:
          L = ve;
      }
      var T = ve;
      ve = L;
      try {
        return R();
      } finally {
        ve = T;
      }
    }, d.unstable_pauseExecution = function() {
    }, d.unstable_requestPaint = function() {
    }, d.unstable_runWithPriority = function(R, L) {
      switch (R) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          R = 3;
      }
      var T = ve;
      ve = R;
      try {
        return L();
      } finally {
        ve = T;
      }
    }, d.unstable_scheduleCallback = function(R, L, T) {
      var p = d.unstable_now();
      switch (typeof T == "object" && T !== null ? (T = T.delay, T = typeof T == "number" && 0 < T ? p + T : p) : T = p, R) {
        case 1:
          var k = -1;
          break;
        case 2:
          k = 250;
          break;
        case 5:
          k = 1073741823;
          break;
        case 4:
          k = 1e4;
          break;
        default:
          k = 5e3;
      }
      return k = T + k, R = { id: Re++, callback: L, priorityLevel: R, startTime: T, expirationTime: k, sortIndex: -1 }, T > p ? (R.sortIndex = T, C(oe, R), a(W) === null && R === a(oe) && (fe ? (Le(ge), ge = -1) : fe = !0, ie(re, T - p))) : (R.sortIndex = k, C(W, R), Ce || ke || (Ce = !0, ye(g))), R;
    }, d.unstable_shouldYield = Be, d.unstable_wrapCallback = function(R) {
      var L = ve;
      return function() {
        var T = ve;
        ve = L;
        try {
          return R.apply(this, arguments);
        } finally {
          ve = T;
        }
      };
    };
  })(Rs)), Rs;
}
var fc;
function Rd() {
  return fc || (fc = 1, Cs.exports = Cd()), Cs.exports;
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
var dc;
function Pd() {
  if (dc) return It;
  dc = 1;
  var d = As(), C = Rd();
  function a(e) {
    for (var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
    return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  var H = /* @__PURE__ */ new Set(), F = {};
  function I(e, t) {
    $(e, t), $(e + "Capture", t);
  }
  function $(e, t) {
    for (F[e] = t, e = 0; e < t.length; e++) H.add(t[e]);
  }
  var K = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), W = Object.prototype.hasOwnProperty, oe = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, Re = {}, ce = {};
  function ve(e) {
    return W.call(ce, e) ? !0 : W.call(Re, e) ? !1 : oe.test(e) ? ce[e] = !0 : (Re[e] = !0, !1);
  }
  function ke(e, t, n, r) {
    if (n !== null && n.type === 0) return !1;
    switch (typeof t) {
      case "function":
      case "symbol":
        return !0;
      case "boolean":
        return r ? !1 : n !== null ? !n.acceptsBooleans : (e = e.toLowerCase().slice(0, 5), e !== "data-" && e !== "aria-");
      default:
        return !1;
    }
  }
  function Ce(e, t, n, r) {
    if (t === null || typeof t > "u" || ke(e, t, n, r)) return !0;
    if (r) return !1;
    if (n !== null) switch (n.type) {
      case 3:
        return !t;
      case 4:
        return t === !1;
      case 5:
        return isNaN(t);
      case 6:
        return isNaN(t) || 1 > t;
    }
    return !1;
  }
  function fe(e, t, n, r, l, o, i) {
    this.acceptsBooleans = t === 2 || t === 3 || t === 4, this.attributeName = r, this.attributeNamespace = l, this.mustUseProperty = n, this.propertyName = e, this.type = t, this.sanitizeURL = o, this.removeEmptyString = i;
  }
  var se = {};
  "children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e) {
    se[e] = new fe(e, 0, !1, e, null, !1, !1);
  }), [["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(e) {
    var t = e[0];
    se[t] = new fe(t, 1, !1, e[1], null, !1, !1);
  }), ["contentEditable", "draggable", "spellCheck", "value"].forEach(function(e) {
    se[e] = new fe(e, 2, !1, e.toLowerCase(), null, !1, !1);
  }), ["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(e) {
    se[e] = new fe(e, 2, !1, e, null, !1, !1);
  }), "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e) {
    se[e] = new fe(e, 3, !1, e.toLowerCase(), null, !1, !1);
  }), ["checked", "multiple", "muted", "selected"].forEach(function(e) {
    se[e] = new fe(e, 3, !0, e, null, !1, !1);
  }), ["capture", "download"].forEach(function(e) {
    se[e] = new fe(e, 4, !1, e, null, !1, !1);
  }), ["cols", "rows", "size", "span"].forEach(function(e) {
    se[e] = new fe(e, 6, !1, e, null, !1, !1);
  }), ["rowSpan", "start"].forEach(function(e) {
    se[e] = new fe(e, 5, !1, e.toLowerCase(), null, !1, !1);
  });
  var Le = /[\-:]([a-z])/g;
  function Ie(e) {
    return e[1].toUpperCase();
  }
  "accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e) {
    var t = e.replace(
      Le,
      Ie
    );
    se[t] = new fe(t, 1, !1, e, null, !1, !1);
  }), "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
    var t = e.replace(Le, Ie);
    se[t] = new fe(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
  }), ["xml:base", "xml:lang", "xml:space"].forEach(function(e) {
    var t = e.replace(Le, Ie);
    se[t] = new fe(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
  }), ["tabIndex", "crossOrigin"].forEach(function(e) {
    se[e] = new fe(e, 1, !1, e.toLowerCase(), null, !1, !1);
  }), se.xlinkHref = new fe("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1), ["src", "href", "action", "formAction"].forEach(function(e) {
    se[e] = new fe(e, 1, !1, e.toLowerCase(), null, !0, !0);
  });
  function Ue(e, t, n, r) {
    var l = se.hasOwnProperty(t) ? se[t] : null;
    (l !== null ? l.type !== 0 : r || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (Ce(t, n, l, r) && (n = null), r || l === null ? ve(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n)) : l.mustUseProperty ? e[l.propertyName] = n === null ? l.type === 3 ? !1 : "" : n : (t = l.attributeName, r = l.attributeNamespace, n === null ? e.removeAttribute(t) : (l = l.type, n = l === 3 || l === 4 && n === !0 ? "" : "" + n, r ? e.setAttributeNS(r, t, n) : e.setAttribute(t, n))));
  }
  var re = d.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, g = Symbol.for("react.element"), x = Symbol.for("react.portal"), V = Symbol.for("react.fragment"), ge = Symbol.for("react.strict_mode"), Fe = Symbol.for("react.profiler"), he = Symbol.for("react.provider"), Be = Symbol.for("react.context"), Pe = Symbol.for("react.forward_ref"), le = Symbol.for("react.suspense"), Ne = Symbol.for("react.suspense_list"), c = Symbol.for("react.memo"), ye = Symbol.for("react.lazy"), ie = Symbol.for("react.offscreen"), R = Symbol.iterator;
  function L(e) {
    return e === null || typeof e != "object" ? null : (e = R && e[R] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var T = Object.assign, p;
  function k(e) {
    if (p === void 0) try {
      throw Error();
    } catch (n) {
      var t = n.stack.trim().match(/\n( *(at )?)/);
      p = t && t[1] || "";
    }
    return `
` + p + e;
  }
  var J = !1;
  function G(e, t) {
    if (!e || J) return "";
    J = !0;
    var n = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      if (t) if (t = function() {
        throw Error();
      }, Object.defineProperty(t.prototype, "props", { set: function() {
        throw Error();
      } }), typeof Reflect == "object" && Reflect.construct) {
        try {
          Reflect.construct(t, []);
        } catch (y) {
          var r = y;
        }
        Reflect.construct(e, [], t);
      } else {
        try {
          t.call();
        } catch (y) {
          r = y;
        }
        e.call(t.prototype);
      }
      else {
        try {
          throw Error();
        } catch (y) {
          r = y;
        }
        e();
      }
    } catch (y) {
      if (y && r && typeof y.stack == "string") {
        for (var l = y.stack.split(`
`), o = r.stack.split(`
`), i = l.length - 1, s = o.length - 1; 1 <= i && 0 <= s && l[i] !== o[s]; ) s--;
        for (; 1 <= i && 0 <= s; i--, s--) if (l[i] !== o[s]) {
          if (i !== 1 || s !== 1)
            do
              if (i--, s--, 0 > s || l[i] !== o[s]) {
                var f = `
` + l[i].replace(" at new ", " at ");
                return e.displayName && f.includes("<anonymous>") && (f = f.replace("<anonymous>", e.displayName)), f;
              }
            while (1 <= i && 0 <= s);
          break;
        }
      }
    } finally {
      J = !1, Error.prepareStackTrace = n;
    }
    return (e = e ? e.displayName || e.name : "") ? k(e) : "";
  }
  function Y(e) {
    switch (e.tag) {
      case 5:
        return k(e.type);
      case 16:
        return k("Lazy");
      case 13:
        return k("Suspense");
      case 19:
        return k("SuspenseList");
      case 0:
      case 2:
      case 15:
        return e = G(e.type, !1), e;
      case 11:
        return e = G(e.type.render, !1), e;
      case 1:
        return e = G(e.type, !0), e;
      default:
        return "";
    }
  }
  function Z(e) {
    if (e == null) return null;
    if (typeof e == "function") return e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case V:
        return "Fragment";
      case x:
        return "Portal";
      case Fe:
        return "Profiler";
      case ge:
        return "StrictMode";
      case le:
        return "Suspense";
      case Ne:
        return "SuspenseList";
    }
    if (typeof e == "object") switch (e.$$typeof) {
      case Be:
        return (e.displayName || "Context") + ".Consumer";
      case he:
        return (e._context.displayName || "Context") + ".Provider";
      case Pe:
        var t = e.render;
        return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
      case c:
        return t = e.displayName || null, t !== null ? t : Z(e.type) || "Memo";
      case ye:
        t = e._payload, e = e._init;
        try {
          return Z(e(t));
        } catch {
        }
    }
    return null;
  }
  function E(e) {
    var t = e.type;
    switch (e.tag) {
      case 24:
        return "Cache";
      case 9:
        return (t.displayName || "Context") + ".Consumer";
      case 10:
        return (t._context.displayName || "Context") + ".Provider";
      case 18:
        return "DehydratedFragment";
      case 11:
        return e = t.render, e = e.displayName || e.name || "", t.displayName || (e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef");
      case 7:
        return "Fragment";
      case 5:
        return t;
      case 4:
        return "Portal";
      case 3:
        return "Root";
      case 6:
        return "Text";
      case 16:
        return Z(t);
      case 8:
        return t === ge ? "StrictMode" : "Mode";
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
        if (typeof t == "function") return t.displayName || t.name || null;
        if (typeof t == "string") return t;
    }
    return null;
  }
  function _(e) {
    switch (typeof e) {
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return e;
      case "object":
        return e;
      default:
        return "";
    }
  }
  function z(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function ue(e) {
    var t = z(e) ? "checked" : "value", n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t), r = "" + e[t];
    if (!e.hasOwnProperty(t) && typeof n < "u" && typeof n.get == "function" && typeof n.set == "function") {
      var l = n.get, o = n.set;
      return Object.defineProperty(e, t, { configurable: !0, get: function() {
        return l.call(this);
      }, set: function(i) {
        r = "" + i, o.call(this, i);
      } }), Object.defineProperty(e, t, { enumerable: n.enumerable }), { getValue: function() {
        return r;
      }, setValue: function(i) {
        r = "" + i;
      }, stopTracking: function() {
        e._valueTracker = null, delete e[t];
      } };
    }
  }
  function B(e) {
    e._valueTracker || (e._valueTracker = ue(e));
  }
  function Ee(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var n = t.getValue(), r = "";
    return e && (r = z(e) ? e.checked ? "true" : "false" : e.value), e = r, e !== n ? (t.setValue(e), !0) : !1;
  }
  function _e(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function Ke(e, t) {
    var n = t.checked;
    return T({}, t, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: n ?? e._wrapperState.initialChecked });
  }
  function ae(e, t) {
    var n = t.defaultValue == null ? "" : t.defaultValue, r = t.checked != null ? t.checked : t.defaultChecked;
    n = _(t.value != null ? t.value : n), e._wrapperState = { initialChecked: r, initialValue: n, controlled: t.type === "checkbox" || t.type === "radio" ? t.checked != null : t.value != null };
  }
  function Se(e, t) {
    t = t.checked, t != null && Ue(e, "checked", t, !1);
  }
  function Ae(e, t) {
    Se(e, t);
    var n = _(t.value), r = t.type;
    if (n != null) r === "number" ? (n === 0 && e.value === "" || e.value != n) && (e.value = "" + n) : e.value !== "" + n && (e.value = "" + n);
    else if (r === "submit" || r === "reset") {
      e.removeAttribute("value");
      return;
    }
    t.hasOwnProperty("value") ? S(e, t.type, n) : t.hasOwnProperty("defaultValue") && S(e, t.type, _(t.defaultValue)), t.checked == null && t.defaultChecked != null && (e.defaultChecked = !!t.defaultChecked);
  }
  function ze(e, t, n) {
    if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
      var r = t.type;
      if (!(r !== "submit" && r !== "reset" || t.value !== void 0 && t.value !== null)) return;
      t = "" + e._wrapperState.initialValue, n || t === e.value || (e.value = t), e.defaultValue = t;
    }
    n = e.name, n !== "" && (e.name = ""), e.defaultChecked = !!e._wrapperState.initialChecked, n !== "" && (e.name = n);
  }
  function S(e, t, n) {
    (t !== "number" || _e(e.ownerDocument) !== e) && (n == null ? e.defaultValue = "" + e._wrapperState.initialValue : e.defaultValue !== "" + n && (e.defaultValue = "" + n));
  }
  var w = Array.isArray;
  function U(e, t, n, r) {
    if (e = e.options, t) {
      t = {};
      for (var l = 0; l < n.length; l++) t["$" + n[l]] = !0;
      for (n = 0; n < e.length; n++) l = t.hasOwnProperty("$" + e[n].value), e[n].selected !== l && (e[n].selected = l), l && r && (e[n].defaultSelected = !0);
    } else {
      for (n = "" + _(n), t = null, l = 0; l < e.length; l++) {
        if (e[l].value === n) {
          e[l].selected = !0, r && (e[l].defaultSelected = !0);
          return;
        }
        t !== null || e[l].disabled || (t = e[l]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function D(e, t) {
    if (t.dangerouslySetInnerHTML != null) throw Error(a(91));
    return T({}, t, { value: void 0, defaultValue: void 0, children: "" + e._wrapperState.initialValue });
  }
  function j(e, t) {
    var n = t.value;
    if (n == null) {
      if (n = t.children, t = t.defaultValue, n != null) {
        if (t != null) throw Error(a(92));
        if (w(n)) {
          if (1 < n.length) throw Error(a(93));
          n = n[0];
        }
        t = n;
      }
      t == null && (t = ""), n = t;
    }
    e._wrapperState = { initialValue: _(n) };
  }
  function ee(e, t) {
    var n = _(t.value), r = _(t.defaultValue);
    n != null && (n = "" + n, n !== e.value && (e.value = n), t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)), r != null && (e.defaultValue = "" + r);
  }
  function Te(e) {
    var t = e.textContent;
    t === e._wrapperState.initialValue && t !== "" && t !== null && (e.value = t);
  }
  function Qe(e) {
    switch (e) {
      case "svg":
        return "http://www.w3.org/2000/svg";
      case "math":
        return "http://www.w3.org/1998/Math/MathML";
      default:
        return "http://www.w3.org/1999/xhtml";
    }
  }
  function De(e, t) {
    return e == null || e === "http://www.w3.org/1999/xhtml" ? Qe(t) : e === "http://www.w3.org/2000/svg" && t === "foreignObject" ? "http://www.w3.org/1999/xhtml" : e;
  }
  var Xe, ne = (function(e) {
    return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(t, n, r, l) {
      MSApp.execUnsafeLocalFunction(function() {
        return e(t, n, r, l);
      });
    } : e;
  })(function(e, t) {
    if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e) e.innerHTML = t;
    else {
      for (Xe = Xe || document.createElement("div"), Xe.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>", t = Xe.firstChild; e.firstChild; ) e.removeChild(e.firstChild);
      for (; t.firstChild; ) e.appendChild(t.firstChild);
    }
  });
  function me(e, t) {
    if (t) {
      var n = e.firstChild;
      if (n && n === e.lastChild && n.nodeType === 3) {
        n.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var we = {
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
  }, Ve = ["Webkit", "ms", "Moz", "O"];
  Object.keys(we).forEach(function(e) {
    Ve.forEach(function(t) {
      t = t + e.charAt(0).toUpperCase() + e.substring(1), we[t] = we[e];
    });
  });
  function Ye(e, t, n) {
    return t == null || typeof t == "boolean" || t === "" ? "" : n || typeof t != "number" || t === 0 || we.hasOwnProperty(e) && we[e] ? ("" + t).trim() : t + "px";
  }
  function tt(e, t) {
    e = e.style;
    for (var n in t) if (t.hasOwnProperty(n)) {
      var r = n.indexOf("--") === 0, l = Ye(n, t[n], r);
      n === "float" && (n = "cssFloat"), r ? e.setProperty(n, l) : e[n] = l;
    }
  }
  var Nt = T({ menuitem: !0 }, { area: !0, base: !0, br: !0, col: !0, embed: !0, hr: !0, img: !0, input: !0, keygen: !0, link: !0, meta: !0, param: !0, source: !0, track: !0, wbr: !0 });
  function qe(e, t) {
    if (t) {
      if (Nt[e] && (t.children != null || t.dangerouslySetInnerHTML != null)) throw Error(a(137, e));
      if (t.dangerouslySetInnerHTML != null) {
        if (t.children != null) throw Error(a(60));
        if (typeof t.dangerouslySetInnerHTML != "object" || !("__html" in t.dangerouslySetInnerHTML)) throw Error(a(61));
      }
      if (t.style != null && typeof t.style != "object") throw Error(a(62));
    }
  }
  function mt(e, t) {
    if (e.indexOf("-") === -1) return typeof t.is == "string";
    switch (e) {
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
  var _t = null;
  function nt(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var Tt = null, Mt = null, Vt = null;
  function Yn(e) {
    if (e = ol(e)) {
      if (typeof Tt != "function") throw Error(a(280));
      var t = e.stateNode;
      t && (t = Kl(t), Tt(e.stateNode, e.type, t));
    }
  }
  function Ar(e) {
    Mt ? Vt ? Vt.push(e) : Vt = [e] : Mt = e;
  }
  function $e() {
    if (Mt) {
      var e = Mt, t = Vt;
      if (Vt = Mt = null, Yn(e), t) for (e = 0; e < t.length; e++) Yn(t[e]);
    }
  }
  function Me(e, t) {
    return e(t);
  }
  function vt() {
  }
  var at = !1;
  function vn(e, t, n) {
    if (at) return e(t, n);
    at = !0;
    try {
      return Me(e, t, n);
    } finally {
      at = !1, (Mt !== null || Vt !== null) && (vt(), $e());
    }
  }
  function jt(e, t) {
    var n = e.stateNode;
    if (n === null) return null;
    var r = Kl(n);
    if (r === null) return null;
    n = r[t];
    e: switch (t) {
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
        (r = !r.disabled) || (e = e.type, r = !(e === "button" || e === "input" || e === "select" || e === "textarea")), e = !r;
        break e;
      default:
        e = !1;
    }
    if (e) return null;
    if (n && typeof n != "function") throw Error(a(231, t, typeof n));
    return n;
  }
  var en = !1;
  if (K) try {
    var Wt = {};
    Object.defineProperty(Wt, "passive", { get: function() {
      en = !0;
    } }), window.addEventListener("test", Wt, Wt), window.removeEventListener("test", Wt, Wt);
  } catch {
    en = !1;
  }
  function an(e, t, n, r, l, o, i, s, f) {
    var y = Array.prototype.slice.call(arguments, 3);
    try {
      t.apply(n, y);
    } catch (M) {
      this.onError(M);
    }
  }
  var Cn = !1, Qt = null, Gn = !1, zr = null, Dr = { onError: function(e) {
    Cn = !0, Qt = e;
  } };
  function gt(e, t, n, r, l, o, i, s, f) {
    Cn = !1, Qt = null, an.apply(Dr, arguments);
  }
  function Kt(e, t, n, r, l, o, i, s, f) {
    if (gt.apply(this, arguments), Cn) {
      if (Cn) {
        var y = Qt;
        Cn = !1, Qt = null;
      } else throw Error(a(198));
      Gn || (Gn = !0, zr = y);
    }
  }
  function Ct(e) {
    var t = e, n = e;
    if (e.alternate) for (; t.return; ) t = t.return;
    else {
      e = t;
      do
        t = e, (t.flags & 4098) !== 0 && (n = t.return), e = t.return;
      while (e);
    }
    return t.tag === 3 ? n : null;
  }
  function Oe(e) {
    if (e.tag === 13) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function Ir(e) {
    if (Ct(e) !== e) throw Error(a(188));
  }
  function cr(e) {
    var t = e.alternate;
    if (!t) {
      if (t = Ct(e), t === null) throw Error(a(188));
      return t !== e ? null : e;
    }
    for (var n = e, r = t; ; ) {
      var l = n.return;
      if (l === null) break;
      var o = l.alternate;
      if (o === null) {
        if (r = l.return, r !== null) {
          n = r;
          continue;
        }
        break;
      }
      if (l.child === o.child) {
        for (o = l.child; o; ) {
          if (o === n) return Ir(l), e;
          if (o === r) return Ir(l), t;
          o = o.sibling;
        }
        throw Error(a(188));
      }
      if (n.return !== r.return) n = l, r = o;
      else {
        for (var i = !1, s = l.child; s; ) {
          if (s === n) {
            i = !0, n = l, r = o;
            break;
          }
          if (s === r) {
            i = !0, r = l, n = o;
            break;
          }
          s = s.sibling;
        }
        if (!i) {
          for (s = o.child; s; ) {
            if (s === n) {
              i = !0, n = o, r = l;
              break;
            }
            if (s === r) {
              i = !0, r = o, n = l;
              break;
            }
            s = s.sibling;
          }
          if (!i) throw Error(a(189));
        }
      }
      if (n.alternate !== r) throw Error(a(190));
    }
    if (n.tag !== 3) throw Error(a(188));
    return n.stateNode.current === n ? e : t;
  }
  function Xn(e) {
    return e = cr(e), e !== null ? Or(e) : null;
  }
  function Or(e) {
    if (e.tag === 5 || e.tag === 6) return e;
    for (e = e.child; e !== null; ) {
      var t = Or(e);
      if (t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  var $r = C.unstable_scheduleCallback, Ur = C.unstable_cancelCallback, Cl = C.unstable_shouldYield, Fc = C.unstable_requestPaint, it = C.unstable_now, Ac = C.unstable_getCurrentPriorityLevel, Ho = C.unstable_ImmediatePriority, zs = C.unstable_UserBlockingPriority, Rl = C.unstable_NormalPriority, zc = C.unstable_LowPriority, Ds = C.unstable_IdlePriority, Pl = null, cn = null;
  function Dc(e) {
    if (cn && typeof cn.onCommitFiberRoot == "function") try {
      cn.onCommitFiberRoot(Pl, e, void 0, (e.current.flags & 128) === 128);
    } catch {
    }
  }
  var tn = Math.clz32 ? Math.clz32 : $c, Ic = Math.log, Oc = Math.LN2;
  function $c(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (Ic(e) / Oc | 0) | 0;
  }
  var Nl = 64, Tl = 4194304;
  function Br(e) {
    switch (e & -e) {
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
        return e & 4194240;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
      case 67108864:
        return e & 130023424;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 1073741824;
      default:
        return e;
    }
  }
  function Ml(e, t) {
    var n = e.pendingLanes;
    if (n === 0) return 0;
    var r = 0, l = e.suspendedLanes, o = e.pingedLanes, i = n & 268435455;
    if (i !== 0) {
      var s = i & ~l;
      s !== 0 ? r = Br(s) : (o &= i, o !== 0 && (r = Br(o)));
    } else i = n & ~l, i !== 0 ? r = Br(i) : o !== 0 && (r = Br(o));
    if (r === 0) return 0;
    if (t !== 0 && t !== r && (t & l) === 0 && (l = r & -r, o = t & -t, l >= o || l === 16 && (o & 4194240) !== 0)) return t;
    if ((r & 4) !== 0 && (r |= n & 16), t = e.entangledLanes, t !== 0) for (e = e.entanglements, t &= r; 0 < t; ) n = 31 - tn(t), l = 1 << n, r |= e[n], t &= ~l;
    return r;
  }
  function Uc(e, t) {
    switch (e) {
      case 1:
      case 2:
      case 4:
        return t + 250;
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
        return t + 5e3;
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
  function Bc(e, t) {
    for (var n = e.suspendedLanes, r = e.pingedLanes, l = e.expirationTimes, o = e.pendingLanes; 0 < o; ) {
      var i = 31 - tn(o), s = 1 << i, f = l[i];
      f === -1 ? ((s & n) === 0 || (s & r) !== 0) && (l[i] = Uc(s, t)) : f <= t && (e.expiredLanes |= s), o &= ~s;
    }
  }
  function Vo(e) {
    return e = e.pendingLanes & -1073741825, e !== 0 ? e : e & 1073741824 ? 1073741824 : 0;
  }
  function Is() {
    var e = Nl;
    return Nl <<= 1, (Nl & 4194240) === 0 && (Nl = 64), e;
  }
  function Wo(e) {
    for (var t = [], n = 0; 31 > n; n++) t.push(e);
    return t;
  }
  function Hr(e, t, n) {
    e.pendingLanes |= t, t !== 536870912 && (e.suspendedLanes = 0, e.pingedLanes = 0), e = e.eventTimes, t = 31 - tn(t), e[t] = n;
  }
  function Hc(e, t) {
    var n = e.pendingLanes & ~t;
    e.pendingLanes = t, e.suspendedLanes = 0, e.pingedLanes = 0, e.expiredLanes &= t, e.mutableReadLanes &= t, e.entangledLanes &= t, t = e.entanglements;
    var r = e.eventTimes;
    for (e = e.expirationTimes; 0 < n; ) {
      var l = 31 - tn(n), o = 1 << l;
      t[l] = 0, r[l] = -1, e[l] = -1, n &= ~o;
    }
  }
  function Qo(e, t) {
    var n = e.entangledLanes |= t;
    for (e = e.entanglements; n; ) {
      var r = 31 - tn(n), l = 1 << r;
      l & t | e[r] & t && (e[r] |= t), n &= ~l;
    }
  }
  var Ge = 0;
  function Os(e) {
    return e &= -e, 1 < e ? 4 < e ? (e & 268435455) !== 0 ? 16 : 536870912 : 4 : 1;
  }
  var $s, Ko, Us, Bs, Hs, Yo = !1, jl = [], Rn = null, Pn = null, Nn = null, Vr = /* @__PURE__ */ new Map(), Wr = /* @__PURE__ */ new Map(), Tn = [], Vc = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
  function Vs(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        Rn = null;
        break;
      case "dragenter":
      case "dragleave":
        Pn = null;
        break;
      case "mouseover":
      case "mouseout":
        Nn = null;
        break;
      case "pointerover":
      case "pointerout":
        Vr.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        Wr.delete(t.pointerId);
    }
  }
  function Qr(e, t, n, r, l, o) {
    return e === null || e.nativeEvent !== o ? (e = { blockedOn: t, domEventName: n, eventSystemFlags: r, nativeEvent: o, targetContainers: [l] }, t !== null && (t = ol(t), t !== null && Ko(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, l !== null && t.indexOf(l) === -1 && t.push(l), e);
  }
  function Wc(e, t, n, r, l) {
    switch (t) {
      case "focusin":
        return Rn = Qr(Rn, e, t, n, r, l), !0;
      case "dragenter":
        return Pn = Qr(Pn, e, t, n, r, l), !0;
      case "mouseover":
        return Nn = Qr(Nn, e, t, n, r, l), !0;
      case "pointerover":
        var o = l.pointerId;
        return Vr.set(o, Qr(Vr.get(o) || null, e, t, n, r, l)), !0;
      case "gotpointercapture":
        return o = l.pointerId, Wr.set(o, Qr(Wr.get(o) || null, e, t, n, r, l)), !0;
    }
    return !1;
  }
  function Ws(e) {
    var t = qn(e.target);
    if (t !== null) {
      var n = Ct(t);
      if (n !== null) {
        if (t = n.tag, t === 13) {
          if (t = Oe(n), t !== null) {
            e.blockedOn = t, Hs(e.priority, function() {
              Us(n);
            });
            return;
          }
        } else if (t === 3 && n.stateNode.current.memoizedState.isDehydrated) {
          e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
          return;
        }
      }
    }
    e.blockedOn = null;
  }
  function Ll(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var n = Xo(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
      if (n === null) {
        n = e.nativeEvent;
        var r = new n.constructor(n.type, n);
        _t = r, n.target.dispatchEvent(r), _t = null;
      } else return t = ol(n), t !== null && Ko(t), e.blockedOn = n, !1;
      t.shift();
    }
    return !0;
  }
  function Qs(e, t, n) {
    Ll(e) && n.delete(t);
  }
  function Qc() {
    Yo = !1, Rn !== null && Ll(Rn) && (Rn = null), Pn !== null && Ll(Pn) && (Pn = null), Nn !== null && Ll(Nn) && (Nn = null), Vr.forEach(Qs), Wr.forEach(Qs);
  }
  function Kr(e, t) {
    e.blockedOn === t && (e.blockedOn = null, Yo || (Yo = !0, C.unstable_scheduleCallback(C.unstable_NormalPriority, Qc)));
  }
  function Yr(e) {
    function t(l) {
      return Kr(l, e);
    }
    if (0 < jl.length) {
      Kr(jl[0], e);
      for (var n = 1; n < jl.length; n++) {
        var r = jl[n];
        r.blockedOn === e && (r.blockedOn = null);
      }
    }
    for (Rn !== null && Kr(Rn, e), Pn !== null && Kr(Pn, e), Nn !== null && Kr(Nn, e), Vr.forEach(t), Wr.forEach(t), n = 0; n < Tn.length; n++) r = Tn[n], r.blockedOn === e && (r.blockedOn = null);
    for (; 0 < Tn.length && (n = Tn[0], n.blockedOn === null); ) Ws(n), n.blockedOn === null && Tn.shift();
  }
  var fr = re.ReactCurrentBatchConfig, Fl = !0;
  function Kc(e, t, n, r) {
    var l = Ge, o = fr.transition;
    fr.transition = null;
    try {
      Ge = 1, Go(e, t, n, r);
    } finally {
      Ge = l, fr.transition = o;
    }
  }
  function Yc(e, t, n, r) {
    var l = Ge, o = fr.transition;
    fr.transition = null;
    try {
      Ge = 4, Go(e, t, n, r);
    } finally {
      Ge = l, fr.transition = o;
    }
  }
  function Go(e, t, n, r) {
    if (Fl) {
      var l = Xo(e, t, n, r);
      if (l === null) di(e, t, r, Al, n), Vs(e, r);
      else if (Wc(l, e, t, n, r)) r.stopPropagation();
      else if (Vs(e, r), t & 4 && -1 < Vc.indexOf(e)) {
        for (; l !== null; ) {
          var o = ol(l);
          if (o !== null && $s(o), o = Xo(e, t, n, r), o === null && di(e, t, r, Al, n), o === l) break;
          l = o;
        }
        l !== null && r.stopPropagation();
      } else di(e, t, r, null, n);
    }
  }
  var Al = null;
  function Xo(e, t, n, r) {
    if (Al = null, e = nt(r), e = qn(e), e !== null) if (t = Ct(e), t === null) e = null;
    else if (n = t.tag, n === 13) {
      if (e = Oe(t), e !== null) return e;
      e = null;
    } else if (n === 3) {
      if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
      e = null;
    } else t !== e && (e = null);
    return Al = e, null;
  }
  function Ks(e) {
    switch (e) {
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
        switch (Ac()) {
          case Ho:
            return 1;
          case zs:
            return 4;
          case Rl:
          case zc:
            return 16;
          case Ds:
            return 536870912;
          default:
            return 16;
        }
      default:
        return 16;
    }
  }
  var Mn = null, qo = null, zl = null;
  function Ys() {
    if (zl) return zl;
    var e, t = qo, n = t.length, r, l = "value" in Mn ? Mn.value : Mn.textContent, o = l.length;
    for (e = 0; e < n && t[e] === l[e]; e++) ;
    var i = n - e;
    for (r = 1; r <= i && t[n - r] === l[o - r]; r++) ;
    return zl = l.slice(e, 1 < r ? 1 - r : void 0);
  }
  function Dl(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function Il() {
    return !0;
  }
  function Gs() {
    return !1;
  }
  function Ot(e) {
    function t(n, r, l, o, i) {
      this._reactName = n, this._targetInst = l, this.type = r, this.nativeEvent = o, this.target = i, this.currentTarget = null;
      for (var s in e) e.hasOwnProperty(s) && (n = e[s], this[s] = n ? n(o) : o[s]);
      return this.isDefaultPrevented = (o.defaultPrevented != null ? o.defaultPrevented : o.returnValue === !1) ? Il : Gs, this.isPropagationStopped = Gs, this;
    }
    return T(t.prototype, { preventDefault: function() {
      this.defaultPrevented = !0;
      var n = this.nativeEvent;
      n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1), this.isDefaultPrevented = Il);
    }, stopPropagation: function() {
      var n = this.nativeEvent;
      n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0), this.isPropagationStopped = Il);
    }, persist: function() {
    }, isPersistent: Il }), t;
  }
  var dr = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(e) {
    return e.timeStamp || Date.now();
  }, defaultPrevented: 0, isTrusted: 0 }, Zo = Ot(dr), Gr = T({}, dr, { view: 0, detail: 0 }), Gc = Ot(Gr), Jo, bo, Xr, Ol = T({}, Gr, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: ti, button: 0, buttons: 0, relatedTarget: function(e) {
    return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
  }, movementX: function(e) {
    return "movementX" in e ? e.movementX : (e !== Xr && (Xr && e.type === "mousemove" ? (Jo = e.screenX - Xr.screenX, bo = e.screenY - Xr.screenY) : bo = Jo = 0, Xr = e), Jo);
  }, movementY: function(e) {
    return "movementY" in e ? e.movementY : bo;
  } }), Xs = Ot(Ol), Xc = T({}, Ol, { dataTransfer: 0 }), qc = Ot(Xc), Zc = T({}, Gr, { relatedTarget: 0 }), ei = Ot(Zc), Jc = T({}, dr, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), bc = Ot(Jc), ef = T({}, dr, { clipboardData: function(e) {
    return "clipboardData" in e ? e.clipboardData : window.clipboardData;
  } }), tf = Ot(ef), nf = T({}, dr, { data: 0 }), qs = Ot(nf), rf = {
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
  }, lf = {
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
  }, of = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
  function sf(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = of[e]) ? !!t[e] : !1;
  }
  function ti() {
    return sf;
  }
  var uf = T({}, Gr, { key: function(e) {
    if (e.key) {
      var t = rf[e.key] || e.key;
      if (t !== "Unidentified") return t;
    }
    return e.type === "keypress" ? (e = Dl(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? lf[e.keyCode] || "Unidentified" : "";
  }, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: ti, charCode: function(e) {
    return e.type === "keypress" ? Dl(e) : 0;
  }, keyCode: function(e) {
    return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  }, which: function(e) {
    return e.type === "keypress" ? Dl(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  } }), af = Ot(uf), cf = T({}, Ol, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), Zs = Ot(cf), ff = T({}, Gr, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: ti }), df = Ot(ff), pf = T({}, dr, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), hf = Ot(pf), mf = T({}, Ol, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), vf = Ot(mf), gf = [9, 13, 27, 32], ni = K && "CompositionEvent" in window, qr = null;
  K && "documentMode" in document && (qr = document.documentMode);
  var yf = K && "TextEvent" in window && !qr, Js = K && (!ni || qr && 8 < qr && 11 >= qr), bs = " ", eu = !1;
  function tu(e, t) {
    switch (e) {
      case "keyup":
        return gf.indexOf(t.keyCode) !== -1;
      case "keydown":
        return t.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function nu(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var pr = !1;
  function xf(e, t) {
    switch (e) {
      case "compositionend":
        return nu(t);
      case "keypress":
        return t.which !== 32 ? null : (eu = !0, bs);
      case "textInput":
        return e = t.data, e === bs && eu ? null : e;
      default:
        return null;
    }
  }
  function wf(e, t) {
    if (pr) return e === "compositionend" || !ni && tu(e, t) ? (e = Ys(), zl = qo = Mn = null, pr = !1, e) : null;
    switch (e) {
      case "paste":
        return null;
      case "keypress":
        if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
          if (t.char && 1 < t.char.length) return t.char;
          if (t.which) return String.fromCharCode(t.which);
        }
        return null;
      case "compositionend":
        return Js && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var kf = { color: !0, date: !0, datetime: !0, "datetime-local": !0, email: !0, month: !0, number: !0, password: !0, range: !0, search: !0, tel: !0, text: !0, time: !0, url: !0, week: !0 };
  function ru(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!kf[e.type] : t === "textarea";
  }
  function lu(e, t, n, r) {
    Ar(r), t = Vl(t, "onChange"), 0 < t.length && (n = new Zo("onChange", "change", null, n, r), e.push({ event: n, listeners: t }));
  }
  var Zr = null, Jr = null;
  function Sf(e) {
    Su(e, 0);
  }
  function $l(e) {
    var t = yr(e);
    if (Ee(t)) return e;
  }
  function Ef(e, t) {
    if (e === "change") return t;
  }
  var ou = !1;
  if (K) {
    var ri;
    if (K) {
      var li = "oninput" in document;
      if (!li) {
        var iu = document.createElement("div");
        iu.setAttribute("oninput", "return;"), li = typeof iu.oninput == "function";
      }
      ri = li;
    } else ri = !1;
    ou = ri && (!document.documentMode || 9 < document.documentMode);
  }
  function su() {
    Zr && (Zr.detachEvent("onpropertychange", uu), Jr = Zr = null);
  }
  function uu(e) {
    if (e.propertyName === "value" && $l(Jr)) {
      var t = [];
      lu(t, Jr, e, nt(e)), vn(Sf, t);
    }
  }
  function _f(e, t, n) {
    e === "focusin" ? (su(), Zr = t, Jr = n, Zr.attachEvent("onpropertychange", uu)) : e === "focusout" && su();
  }
  function Cf(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown") return $l(Jr);
  }
  function Rf(e, t) {
    if (e === "click") return $l(t);
  }
  function Pf(e, t) {
    if (e === "input" || e === "change") return $l(t);
  }
  function Nf(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var nn = typeof Object.is == "function" ? Object.is : Nf;
  function br(e, t) {
    if (nn(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null) return !1;
    var n = Object.keys(e), r = Object.keys(t);
    if (n.length !== r.length) return !1;
    for (r = 0; r < n.length; r++) {
      var l = n[r];
      if (!W.call(t, l) || !nn(e[l], t[l])) return !1;
    }
    return !0;
  }
  function au(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function cu(e, t) {
    var n = au(e);
    e = 0;
    for (var r; n; ) {
      if (n.nodeType === 3) {
        if (r = e + n.textContent.length, e <= t && r >= t) return { node: n, offset: t - e };
        e = r;
      }
      e: {
        for (; n; ) {
          if (n.nextSibling) {
            n = n.nextSibling;
            break e;
          }
          n = n.parentNode;
        }
        n = void 0;
      }
      n = au(n);
    }
  }
  function fu(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? fu(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function du() {
    for (var e = window, t = _e(); t instanceof e.HTMLIFrameElement; ) {
      try {
        var n = typeof t.contentWindow.location.href == "string";
      } catch {
        n = !1;
      }
      if (n) e = t.contentWindow;
      else break;
      t = _e(e.document);
    }
    return t;
  }
  function oi(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  function Tf(e) {
    var t = du(), n = e.focusedElem, r = e.selectionRange;
    if (t !== n && n && n.ownerDocument && fu(n.ownerDocument.documentElement, n)) {
      if (r !== null && oi(n)) {
        if (t = r.start, e = r.end, e === void 0 && (e = t), "selectionStart" in n) n.selectionStart = t, n.selectionEnd = Math.min(e, n.value.length);
        else if (e = (t = n.ownerDocument || document) && t.defaultView || window, e.getSelection) {
          e = e.getSelection();
          var l = n.textContent.length, o = Math.min(r.start, l);
          r = r.end === void 0 ? o : Math.min(r.end, l), !e.extend && o > r && (l = r, r = o, o = l), l = cu(n, o);
          var i = cu(
            n,
            r
          );
          l && i && (e.rangeCount !== 1 || e.anchorNode !== l.node || e.anchorOffset !== l.offset || e.focusNode !== i.node || e.focusOffset !== i.offset) && (t = t.createRange(), t.setStart(l.node, l.offset), e.removeAllRanges(), o > r ? (e.addRange(t), e.extend(i.node, i.offset)) : (t.setEnd(i.node, i.offset), e.addRange(t)));
        }
      }
      for (t = [], e = n; e = e.parentNode; ) e.nodeType === 1 && t.push({ element: e, left: e.scrollLeft, top: e.scrollTop });
      for (typeof n.focus == "function" && n.focus(), n = 0; n < t.length; n++) e = t[n], e.element.scrollLeft = e.left, e.element.scrollTop = e.top;
    }
  }
  var Mf = K && "documentMode" in document && 11 >= document.documentMode, hr = null, ii = null, el = null, si = !1;
  function pu(e, t, n) {
    var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    si || hr == null || hr !== _e(r) || (r = hr, "selectionStart" in r && oi(r) ? r = { start: r.selectionStart, end: r.selectionEnd } : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = { anchorNode: r.anchorNode, anchorOffset: r.anchorOffset, focusNode: r.focusNode, focusOffset: r.focusOffset }), el && br(el, r) || (el = r, r = Vl(ii, "onSelect"), 0 < r.length && (t = new Zo("onSelect", "select", null, t, n), e.push({ event: t, listeners: r }), t.target = hr)));
  }
  function Ul(e, t) {
    var n = {};
    return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
  }
  var mr = { animationend: Ul("Animation", "AnimationEnd"), animationiteration: Ul("Animation", "AnimationIteration"), animationstart: Ul("Animation", "AnimationStart"), transitionend: Ul("Transition", "TransitionEnd") }, ui = {}, hu = {};
  K && (hu = document.createElement("div").style, "AnimationEvent" in window || (delete mr.animationend.animation, delete mr.animationiteration.animation, delete mr.animationstart.animation), "TransitionEvent" in window || delete mr.transitionend.transition);
  function Bl(e) {
    if (ui[e]) return ui[e];
    if (!mr[e]) return e;
    var t = mr[e], n;
    for (n in t) if (t.hasOwnProperty(n) && n in hu) return ui[e] = t[n];
    return e;
  }
  var mu = Bl("animationend"), vu = Bl("animationiteration"), gu = Bl("animationstart"), yu = Bl("transitionend"), xu = /* @__PURE__ */ new Map(), wu = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
  function jn(e, t) {
    xu.set(e, t), I(t, [e]);
  }
  for (var ai = 0; ai < wu.length; ai++) {
    var ci = wu[ai], jf = ci.toLowerCase(), Lf = ci[0].toUpperCase() + ci.slice(1);
    jn(jf, "on" + Lf);
  }
  jn(mu, "onAnimationEnd"), jn(vu, "onAnimationIteration"), jn(gu, "onAnimationStart"), jn("dblclick", "onDoubleClick"), jn("focusin", "onFocus"), jn("focusout", "onBlur"), jn(yu, "onTransitionEnd"), $("onMouseEnter", ["mouseout", "mouseover"]), $("onMouseLeave", ["mouseout", "mouseover"]), $("onPointerEnter", ["pointerout", "pointerover"]), $("onPointerLeave", ["pointerout", "pointerover"]), I("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), I("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), I("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]), I("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), I("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), I("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
  var tl = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), Ff = new Set("cancel close invalid load scroll toggle".split(" ").concat(tl));
  function ku(e, t, n) {
    var r = e.type || "unknown-event";
    e.currentTarget = n, Kt(r, t, void 0, e), e.currentTarget = null;
  }
  function Su(e, t) {
    t = (t & 4) !== 0;
    for (var n = 0; n < e.length; n++) {
      var r = e[n], l = r.event;
      r = r.listeners;
      e: {
        var o = void 0;
        if (t) for (var i = r.length - 1; 0 <= i; i--) {
          var s = r[i], f = s.instance, y = s.currentTarget;
          if (s = s.listener, f !== o && l.isPropagationStopped()) break e;
          ku(l, s, y), o = f;
        }
        else for (i = 0; i < r.length; i++) {
          if (s = r[i], f = s.instance, y = s.currentTarget, s = s.listener, f !== o && l.isPropagationStopped()) break e;
          ku(l, s, y), o = f;
        }
      }
    }
    if (Gn) throw e = zr, Gn = !1, zr = null, e;
  }
  function Je(e, t) {
    var n = t[yi];
    n === void 0 && (n = t[yi] = /* @__PURE__ */ new Set());
    var r = e + "__bubble";
    n.has(r) || (Eu(t, e, 2, !1), n.add(r));
  }
  function fi(e, t, n) {
    var r = 0;
    t && (r |= 4), Eu(n, e, r, t);
  }
  var Hl = "_reactListening" + Math.random().toString(36).slice(2);
  function nl(e) {
    if (!e[Hl]) {
      e[Hl] = !0, H.forEach(function(n) {
        n !== "selectionchange" && (Ff.has(n) || fi(n, !1, e), fi(n, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[Hl] || (t[Hl] = !0, fi("selectionchange", !1, t));
    }
  }
  function Eu(e, t, n, r) {
    switch (Ks(t)) {
      case 1:
        var l = Kc;
        break;
      case 4:
        l = Yc;
        break;
      default:
        l = Go;
    }
    n = l.bind(null, t, n, e), l = void 0, !en || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (l = !0), r ? l !== void 0 ? e.addEventListener(t, n, { capture: !0, passive: l }) : e.addEventListener(t, n, !0) : l !== void 0 ? e.addEventListener(t, n, { passive: l }) : e.addEventListener(t, n, !1);
  }
  function di(e, t, n, r, l) {
    var o = r;
    if ((t & 1) === 0 && (t & 2) === 0 && r !== null) e: for (; ; ) {
      if (r === null) return;
      var i = r.tag;
      if (i === 3 || i === 4) {
        var s = r.stateNode.containerInfo;
        if (s === l || s.nodeType === 8 && s.parentNode === l) break;
        if (i === 4) for (i = r.return; i !== null; ) {
          var f = i.tag;
          if ((f === 3 || f === 4) && (f = i.stateNode.containerInfo, f === l || f.nodeType === 8 && f.parentNode === l)) return;
          i = i.return;
        }
        for (; s !== null; ) {
          if (i = qn(s), i === null) return;
          if (f = i.tag, f === 5 || f === 6) {
            r = o = i;
            continue e;
          }
          s = s.parentNode;
        }
      }
      r = r.return;
    }
    vn(function() {
      var y = o, M = nt(n), A = [];
      e: {
        var N = xu.get(e);
        if (N !== void 0) {
          var Q = Zo, q = e;
          switch (e) {
            case "keypress":
              if (Dl(n) === 0) break e;
            case "keydown":
            case "keyup":
              Q = af;
              break;
            case "focusin":
              q = "focus", Q = ei;
              break;
            case "focusout":
              q = "blur", Q = ei;
              break;
            case "beforeblur":
            case "afterblur":
              Q = ei;
              break;
            case "click":
              if (n.button === 2) break e;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              Q = Xs;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              Q = qc;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              Q = df;
              break;
            case mu:
            case vu:
            case gu:
              Q = bc;
              break;
            case yu:
              Q = hf;
              break;
            case "scroll":
              Q = Gc;
              break;
            case "wheel":
              Q = vf;
              break;
            case "copy":
            case "cut":
            case "paste":
              Q = tf;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              Q = Zs;
          }
          var b = (t & 4) !== 0, st = !b && e === "scroll", m = b ? N !== null ? N + "Capture" : null : N;
          b = [];
          for (var h = y, v; h !== null; ) {
            v = h;
            var O = v.stateNode;
            if (v.tag === 5 && O !== null && (v = O, m !== null && (O = jt(h, m), O != null && b.push(rl(h, O, v)))), st) break;
            h = h.return;
          }
          0 < b.length && (N = new Q(N, q, null, n, M), A.push({ event: N, listeners: b }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (N = e === "mouseover" || e === "pointerover", Q = e === "mouseout" || e === "pointerout", N && n !== _t && (q = n.relatedTarget || n.fromElement) && (qn(q) || q[gn])) break e;
          if ((Q || N) && (N = M.window === M ? M : (N = M.ownerDocument) ? N.defaultView || N.parentWindow : window, Q ? (q = n.relatedTarget || n.toElement, Q = y, q = q ? qn(q) : null, q !== null && (st = Ct(q), q !== st || q.tag !== 5 && q.tag !== 6) && (q = null)) : (Q = null, q = y), Q !== q)) {
            if (b = Xs, O = "onMouseLeave", m = "onMouseEnter", h = "mouse", (e === "pointerout" || e === "pointerover") && (b = Zs, O = "onPointerLeave", m = "onPointerEnter", h = "pointer"), st = Q == null ? N : yr(Q), v = q == null ? N : yr(q), N = new b(O, h + "leave", Q, n, M), N.target = st, N.relatedTarget = v, O = null, qn(M) === y && (b = new b(m, h + "enter", q, n, M), b.target = v, b.relatedTarget = st, O = b), st = O, Q && q) t: {
              for (b = Q, m = q, h = 0, v = b; v; v = vr(v)) h++;
              for (v = 0, O = m; O; O = vr(O)) v++;
              for (; 0 < h - v; ) b = vr(b), h--;
              for (; 0 < v - h; ) m = vr(m), v--;
              for (; h--; ) {
                if (b === m || m !== null && b === m.alternate) break t;
                b = vr(b), m = vr(m);
              }
              b = null;
            }
            else b = null;
            Q !== null && _u(A, N, Q, b, !1), q !== null && st !== null && _u(A, st, q, b, !0);
          }
        }
        e: {
          if (N = y ? yr(y) : window, Q = N.nodeName && N.nodeName.toLowerCase(), Q === "select" || Q === "input" && N.type === "file") var te = Ef;
          else if (ru(N)) if (ou) te = Pf;
          else {
            te = Cf;
            var de = _f;
          }
          else (Q = N.nodeName) && Q.toLowerCase() === "input" && (N.type === "checkbox" || N.type === "radio") && (te = Rf);
          if (te && (te = te(e, y))) {
            lu(A, te, n, M);
            break e;
          }
          de && de(e, N, y), e === "focusout" && (de = N._wrapperState) && de.controlled && N.type === "number" && S(N, "number", N.value);
        }
        switch (de = y ? yr(y) : window, e) {
          case "focusin":
            (ru(de) || de.contentEditable === "true") && (hr = de, ii = y, el = null);
            break;
          case "focusout":
            el = ii = hr = null;
            break;
          case "mousedown":
            si = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            si = !1, pu(A, n, M);
            break;
          case "selectionchange":
            if (Mf) break;
          case "keydown":
          case "keyup":
            pu(A, n, M);
        }
        var pe;
        if (ni) e: {
          switch (e) {
            case "compositionstart":
              var xe = "onCompositionStart";
              break e;
            case "compositionend":
              xe = "onCompositionEnd";
              break e;
            case "compositionupdate":
              xe = "onCompositionUpdate";
              break e;
          }
          xe = void 0;
        }
        else pr ? tu(e, n) && (xe = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (xe = "onCompositionStart");
        xe && (Js && n.locale !== "ko" && (pr || xe !== "onCompositionStart" ? xe === "onCompositionEnd" && pr && (pe = Ys()) : (Mn = M, qo = "value" in Mn ? Mn.value : Mn.textContent, pr = !0)), de = Vl(y, xe), 0 < de.length && (xe = new qs(xe, e, null, n, M), A.push({ event: xe, listeners: de }), pe ? xe.data = pe : (pe = nu(n), pe !== null && (xe.data = pe)))), (pe = yf ? xf(e, n) : wf(e, n)) && (y = Vl(y, "onBeforeInput"), 0 < y.length && (M = new qs("onBeforeInput", "beforeinput", null, n, M), A.push({ event: M, listeners: y }), M.data = pe));
      }
      Su(A, t);
    });
  }
  function rl(e, t, n) {
    return { instance: e, listener: t, currentTarget: n };
  }
  function Vl(e, t) {
    for (var n = t + "Capture", r = []; e !== null; ) {
      var l = e, o = l.stateNode;
      l.tag === 5 && o !== null && (l = o, o = jt(e, n), o != null && r.unshift(rl(e, o, l)), o = jt(e, t), o != null && r.push(rl(e, o, l))), e = e.return;
    }
    return r;
  }
  function vr(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5);
    return e || null;
  }
  function _u(e, t, n, r, l) {
    for (var o = t._reactName, i = []; n !== null && n !== r; ) {
      var s = n, f = s.alternate, y = s.stateNode;
      if (f !== null && f === r) break;
      s.tag === 5 && y !== null && (s = y, l ? (f = jt(n, o), f != null && i.unshift(rl(n, f, s))) : l || (f = jt(n, o), f != null && i.push(rl(n, f, s)))), n = n.return;
    }
    i.length !== 0 && e.push({ event: t, listeners: i });
  }
  var Af = /\r\n?/g, zf = /\u0000|\uFFFD/g;
  function Cu(e) {
    return (typeof e == "string" ? e : "" + e).replace(Af, `
`).replace(zf, "");
  }
  function Wl(e, t, n) {
    if (t = Cu(t), Cu(e) !== t && n) throw Error(a(425));
  }
  function Ql() {
  }
  var pi = null, hi = null;
  function mi(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var vi = typeof setTimeout == "function" ? setTimeout : void 0, Df = typeof clearTimeout == "function" ? clearTimeout : void 0, Ru = typeof Promise == "function" ? Promise : void 0, If = typeof queueMicrotask == "function" ? queueMicrotask : typeof Ru < "u" ? function(e) {
    return Ru.resolve(null).then(e).catch(Of);
  } : vi;
  function Of(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function gi(e, t) {
    var n = t, r = 0;
    do {
      var l = n.nextSibling;
      if (e.removeChild(n), l && l.nodeType === 8) if (n = l.data, n === "/$") {
        if (r === 0) {
          e.removeChild(l), Yr(t);
          return;
        }
        r--;
      } else n !== "$" && n !== "$?" && n !== "$!" || r++;
      n = l;
    } while (n);
    Yr(t);
  }
  function Ln(e) {
    for (; e != null; e = e.nextSibling) {
      var t = e.nodeType;
      if (t === 1 || t === 3) break;
      if (t === 8) {
        if (t = e.data, t === "$" || t === "$!" || t === "$?") break;
        if (t === "/$") return null;
      }
    }
    return e;
  }
  function Pu(e) {
    e = e.previousSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var n = e.data;
        if (n === "$" || n === "$!" || n === "$?") {
          if (t === 0) return e;
          t--;
        } else n === "/$" && t++;
      }
      e = e.previousSibling;
    }
    return null;
  }
  var gr = Math.random().toString(36).slice(2), fn = "__reactFiber$" + gr, ll = "__reactProps$" + gr, gn = "__reactContainer$" + gr, yi = "__reactEvents$" + gr, $f = "__reactListeners$" + gr, Uf = "__reactHandles$" + gr;
  function qn(e) {
    var t = e[fn];
    if (t) return t;
    for (var n = e.parentNode; n; ) {
      if (t = n[gn] || n[fn]) {
        if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = Pu(e); e !== null; ) {
          if (n = e[fn]) return n;
          e = Pu(e);
        }
        return t;
      }
      e = n, n = e.parentNode;
    }
    return null;
  }
  function ol(e) {
    return e = e[fn] || e[gn], !e || e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3 ? null : e;
  }
  function yr(e) {
    if (e.tag === 5 || e.tag === 6) return e.stateNode;
    throw Error(a(33));
  }
  function Kl(e) {
    return e[ll] || null;
  }
  var xi = [], xr = -1;
  function Fn(e) {
    return { current: e };
  }
  function be(e) {
    0 > xr || (e.current = xi[xr], xi[xr] = null, xr--);
  }
  function Ze(e, t) {
    xr++, xi[xr] = e.current, e.current = t;
  }
  var An = {}, wt = Fn(An), Lt = Fn(!1), Zn = An;
  function wr(e, t) {
    var n = e.type.contextTypes;
    if (!n) return An;
    var r = e.stateNode;
    if (r && r.__reactInternalMemoizedUnmaskedChildContext === t) return r.__reactInternalMemoizedMaskedChildContext;
    var l = {}, o;
    for (o in n) l[o] = t[o];
    return r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = t, e.__reactInternalMemoizedMaskedChildContext = l), l;
  }
  function Ft(e) {
    return e = e.childContextTypes, e != null;
  }
  function Yl() {
    be(Lt), be(wt);
  }
  function Nu(e, t, n) {
    if (wt.current !== An) throw Error(a(168));
    Ze(wt, t), Ze(Lt, n);
  }
  function Tu(e, t, n) {
    var r = e.stateNode;
    if (t = t.childContextTypes, typeof r.getChildContext != "function") return n;
    r = r.getChildContext();
    for (var l in r) if (!(l in t)) throw Error(a(108, E(e) || "Unknown", l));
    return T({}, n, r);
  }
  function Gl(e) {
    return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || An, Zn = wt.current, Ze(wt, e), Ze(Lt, Lt.current), !0;
  }
  function Mu(e, t, n) {
    var r = e.stateNode;
    if (!r) throw Error(a(169));
    n ? (e = Tu(e, t, Zn), r.__reactInternalMemoizedMergedChildContext = e, be(Lt), be(wt), Ze(wt, e)) : be(Lt), Ze(Lt, n);
  }
  var yn = null, Xl = !1, wi = !1;
  function ju(e) {
    yn === null ? yn = [e] : yn.push(e);
  }
  function Bf(e) {
    Xl = !0, ju(e);
  }
  function zn() {
    if (!wi && yn !== null) {
      wi = !0;
      var e = 0, t = Ge;
      try {
        var n = yn;
        for (Ge = 1; e < n.length; e++) {
          var r = n[e];
          do
            r = r(!0);
          while (r !== null);
        }
        yn = null, Xl = !1;
      } catch (l) {
        throw yn !== null && (yn = yn.slice(e + 1)), $r(Ho, zn), l;
      } finally {
        Ge = t, wi = !1;
      }
    }
    return null;
  }
  var kr = [], Sr = 0, ql = null, Zl = 0, Yt = [], Gt = 0, Jn = null, xn = 1, wn = "";
  function bn(e, t) {
    kr[Sr++] = Zl, kr[Sr++] = ql, ql = e, Zl = t;
  }
  function Lu(e, t, n) {
    Yt[Gt++] = xn, Yt[Gt++] = wn, Yt[Gt++] = Jn, Jn = e;
    var r = xn;
    e = wn;
    var l = 32 - tn(r) - 1;
    r &= ~(1 << l), n += 1;
    var o = 32 - tn(t) + l;
    if (30 < o) {
      var i = l - l % 5;
      o = (r & (1 << i) - 1).toString(32), r >>= i, l -= i, xn = 1 << 32 - tn(t) + l | n << l | r, wn = o + e;
    } else xn = 1 << o | n << l | r, wn = e;
  }
  function ki(e) {
    e.return !== null && (bn(e, 1), Lu(e, 1, 0));
  }
  function Si(e) {
    for (; e === ql; ) ql = kr[--Sr], kr[Sr] = null, Zl = kr[--Sr], kr[Sr] = null;
    for (; e === Jn; ) Jn = Yt[--Gt], Yt[Gt] = null, wn = Yt[--Gt], Yt[Gt] = null, xn = Yt[--Gt], Yt[Gt] = null;
  }
  var $t = null, Ut = null, et = !1, rn = null;
  function Fu(e, t) {
    var n = Jt(5, null, null, 0);
    n.elementType = "DELETED", n.stateNode = t, n.return = e, t = e.deletions, t === null ? (e.deletions = [n], e.flags |= 16) : t.push(n);
  }
  function Au(e, t) {
    switch (e.tag) {
      case 5:
        var n = e.type;
        return t = t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase() ? null : t, t !== null ? (e.stateNode = t, $t = e, Ut = Ln(t.firstChild), !0) : !1;
      case 6:
        return t = e.pendingProps === "" || t.nodeType !== 3 ? null : t, t !== null ? (e.stateNode = t, $t = e, Ut = null, !0) : !1;
      case 13:
        return t = t.nodeType !== 8 ? null : t, t !== null ? (n = Jn !== null ? { id: xn, overflow: wn } : null, e.memoizedState = { dehydrated: t, treeContext: n, retryLane: 1073741824 }, n = Jt(18, null, null, 0), n.stateNode = t, n.return = e, e.child = n, $t = e, Ut = null, !0) : !1;
      default:
        return !1;
    }
  }
  function Ei(e) {
    return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
  }
  function _i(e) {
    if (et) {
      var t = Ut;
      if (t) {
        var n = t;
        if (!Au(e, t)) {
          if (Ei(e)) throw Error(a(418));
          t = Ln(n.nextSibling);
          var r = $t;
          t && Au(e, t) ? Fu(r, n) : (e.flags = e.flags & -4097 | 2, et = !1, $t = e);
        }
      } else {
        if (Ei(e)) throw Error(a(418));
        e.flags = e.flags & -4097 | 2, et = !1, $t = e;
      }
    }
  }
  function zu(e) {
    for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; ) e = e.return;
    $t = e;
  }
  function Jl(e) {
    if (e !== $t) return !1;
    if (!et) return zu(e), et = !0, !1;
    var t;
    if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type, t = t !== "head" && t !== "body" && !mi(e.type, e.memoizedProps)), t && (t = Ut)) {
      if (Ei(e)) throw Du(), Error(a(418));
      for (; t; ) Fu(e, t), t = Ln(t.nextSibling);
    }
    if (zu(e), e.tag === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(a(317));
      e: {
        for (e = e.nextSibling, t = 0; e; ) {
          if (e.nodeType === 8) {
            var n = e.data;
            if (n === "/$") {
              if (t === 0) {
                Ut = Ln(e.nextSibling);
                break e;
              }
              t--;
            } else n !== "$" && n !== "$!" && n !== "$?" || t++;
          }
          e = e.nextSibling;
        }
        Ut = null;
      }
    } else Ut = $t ? Ln(e.stateNode.nextSibling) : null;
    return !0;
  }
  function Du() {
    for (var e = Ut; e; ) e = Ln(e.nextSibling);
  }
  function Er() {
    Ut = $t = null, et = !1;
  }
  function Ci(e) {
    rn === null ? rn = [e] : rn.push(e);
  }
  var Hf = re.ReactCurrentBatchConfig;
  function il(e, t, n) {
    if (e = n.ref, e !== null && typeof e != "function" && typeof e != "object") {
      if (n._owner) {
        if (n = n._owner, n) {
          if (n.tag !== 1) throw Error(a(309));
          var r = n.stateNode;
        }
        if (!r) throw Error(a(147, e));
        var l = r, o = "" + e;
        return t !== null && t.ref !== null && typeof t.ref == "function" && t.ref._stringRef === o ? t.ref : (t = function(i) {
          var s = l.refs;
          i === null ? delete s[o] : s[o] = i;
        }, t._stringRef = o, t);
      }
      if (typeof e != "string") throw Error(a(284));
      if (!n._owner) throw Error(a(290, e));
    }
    return e;
  }
  function bl(e, t) {
    throw e = Object.prototype.toString.call(t), Error(a(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e));
  }
  function Iu(e) {
    var t = e._init;
    return t(e._payload);
  }
  function Ou(e) {
    function t(m, h) {
      if (e) {
        var v = m.deletions;
        v === null ? (m.deletions = [h], m.flags |= 16) : v.push(h);
      }
    }
    function n(m, h) {
      if (!e) return null;
      for (; h !== null; ) t(m, h), h = h.sibling;
      return null;
    }
    function r(m, h) {
      for (m = /* @__PURE__ */ new Map(); h !== null; ) h.key !== null ? m.set(h.key, h) : m.set(h.index, h), h = h.sibling;
      return m;
    }
    function l(m, h) {
      return m = Vn(m, h), m.index = 0, m.sibling = null, m;
    }
    function o(m, h, v) {
      return m.index = v, e ? (v = m.alternate, v !== null ? (v = v.index, v < h ? (m.flags |= 2, h) : v) : (m.flags |= 2, h)) : (m.flags |= 1048576, h);
    }
    function i(m) {
      return e && m.alternate === null && (m.flags |= 2), m;
    }
    function s(m, h, v, O) {
      return h === null || h.tag !== 6 ? (h = vs(v, m.mode, O), h.return = m, h) : (h = l(h, v), h.return = m, h);
    }
    function f(m, h, v, O) {
      var te = v.type;
      return te === V ? M(m, h, v.props.children, O, v.key) : h !== null && (h.elementType === te || typeof te == "object" && te !== null && te.$$typeof === ye && Iu(te) === h.type) ? (O = l(h, v.props), O.ref = il(m, h, v), O.return = m, O) : (O = _o(v.type, v.key, v.props, null, m.mode, O), O.ref = il(m, h, v), O.return = m, O);
    }
    function y(m, h, v, O) {
      return h === null || h.tag !== 4 || h.stateNode.containerInfo !== v.containerInfo || h.stateNode.implementation !== v.implementation ? (h = gs(v, m.mode, O), h.return = m, h) : (h = l(h, v.children || []), h.return = m, h);
    }
    function M(m, h, v, O, te) {
      return h === null || h.tag !== 7 ? (h = sr(v, m.mode, O, te), h.return = m, h) : (h = l(h, v), h.return = m, h);
    }
    function A(m, h, v) {
      if (typeof h == "string" && h !== "" || typeof h == "number") return h = vs("" + h, m.mode, v), h.return = m, h;
      if (typeof h == "object" && h !== null) {
        switch (h.$$typeof) {
          case g:
            return v = _o(h.type, h.key, h.props, null, m.mode, v), v.ref = il(m, null, h), v.return = m, v;
          case x:
            return h = gs(h, m.mode, v), h.return = m, h;
          case ye:
            var O = h._init;
            return A(m, O(h._payload), v);
        }
        if (w(h) || L(h)) return h = sr(h, m.mode, v, null), h.return = m, h;
        bl(m, h);
      }
      return null;
    }
    function N(m, h, v, O) {
      var te = h !== null ? h.key : null;
      if (typeof v == "string" && v !== "" || typeof v == "number") return te !== null ? null : s(m, h, "" + v, O);
      if (typeof v == "object" && v !== null) {
        switch (v.$$typeof) {
          case g:
            return v.key === te ? f(m, h, v, O) : null;
          case x:
            return v.key === te ? y(m, h, v, O) : null;
          case ye:
            return te = v._init, N(
              m,
              h,
              te(v._payload),
              O
            );
        }
        if (w(v) || L(v)) return te !== null ? null : M(m, h, v, O, null);
        bl(m, v);
      }
      return null;
    }
    function Q(m, h, v, O, te) {
      if (typeof O == "string" && O !== "" || typeof O == "number") return m = m.get(v) || null, s(h, m, "" + O, te);
      if (typeof O == "object" && O !== null) {
        switch (O.$$typeof) {
          case g:
            return m = m.get(O.key === null ? v : O.key) || null, f(h, m, O, te);
          case x:
            return m = m.get(O.key === null ? v : O.key) || null, y(h, m, O, te);
          case ye:
            var de = O._init;
            return Q(m, h, v, de(O._payload), te);
        }
        if (w(O) || L(O)) return m = m.get(v) || null, M(h, m, O, te, null);
        bl(h, O);
      }
      return null;
    }
    function q(m, h, v, O) {
      for (var te = null, de = null, pe = h, xe = h = 0, ht = null; pe !== null && xe < v.length; xe++) {
        pe.index > xe ? (ht = pe, pe = null) : ht = pe.sibling;
        var We = N(m, pe, v[xe], O);
        if (We === null) {
          pe === null && (pe = ht);
          break;
        }
        e && pe && We.alternate === null && t(m, pe), h = o(We, h, xe), de === null ? te = We : de.sibling = We, de = We, pe = ht;
      }
      if (xe === v.length) return n(m, pe), et && bn(m, xe), te;
      if (pe === null) {
        for (; xe < v.length; xe++) pe = A(m, v[xe], O), pe !== null && (h = o(pe, h, xe), de === null ? te = pe : de.sibling = pe, de = pe);
        return et && bn(m, xe), te;
      }
      for (pe = r(m, pe); xe < v.length; xe++) ht = Q(pe, m, xe, v[xe], O), ht !== null && (e && ht.alternate !== null && pe.delete(ht.key === null ? xe : ht.key), h = o(ht, h, xe), de === null ? te = ht : de.sibling = ht, de = ht);
      return e && pe.forEach(function(Wn) {
        return t(m, Wn);
      }), et && bn(m, xe), te;
    }
    function b(m, h, v, O) {
      var te = L(v);
      if (typeof te != "function") throw Error(a(150));
      if (v = te.call(v), v == null) throw Error(a(151));
      for (var de = te = null, pe = h, xe = h = 0, ht = null, We = v.next(); pe !== null && !We.done; xe++, We = v.next()) {
        pe.index > xe ? (ht = pe, pe = null) : ht = pe.sibling;
        var Wn = N(m, pe, We.value, O);
        if (Wn === null) {
          pe === null && (pe = ht);
          break;
        }
        e && pe && Wn.alternate === null && t(m, pe), h = o(Wn, h, xe), de === null ? te = Wn : de.sibling = Wn, de = Wn, pe = ht;
      }
      if (We.done) return n(
        m,
        pe
      ), et && bn(m, xe), te;
      if (pe === null) {
        for (; !We.done; xe++, We = v.next()) We = A(m, We.value, O), We !== null && (h = o(We, h, xe), de === null ? te = We : de.sibling = We, de = We);
        return et && bn(m, xe), te;
      }
      for (pe = r(m, pe); !We.done; xe++, We = v.next()) We = Q(pe, m, xe, We.value, O), We !== null && (e && We.alternate !== null && pe.delete(We.key === null ? xe : We.key), h = o(We, h, xe), de === null ? te = We : de.sibling = We, de = We);
      return e && pe.forEach(function(kd) {
        return t(m, kd);
      }), et && bn(m, xe), te;
    }
    function st(m, h, v, O) {
      if (typeof v == "object" && v !== null && v.type === V && v.key === null && (v = v.props.children), typeof v == "object" && v !== null) {
        switch (v.$$typeof) {
          case g:
            e: {
              for (var te = v.key, de = h; de !== null; ) {
                if (de.key === te) {
                  if (te = v.type, te === V) {
                    if (de.tag === 7) {
                      n(m, de.sibling), h = l(de, v.props.children), h.return = m, m = h;
                      break e;
                    }
                  } else if (de.elementType === te || typeof te == "object" && te !== null && te.$$typeof === ye && Iu(te) === de.type) {
                    n(m, de.sibling), h = l(de, v.props), h.ref = il(m, de, v), h.return = m, m = h;
                    break e;
                  }
                  n(m, de);
                  break;
                } else t(m, de);
                de = de.sibling;
              }
              v.type === V ? (h = sr(v.props.children, m.mode, O, v.key), h.return = m, m = h) : (O = _o(v.type, v.key, v.props, null, m.mode, O), O.ref = il(m, h, v), O.return = m, m = O);
            }
            return i(m);
          case x:
            e: {
              for (de = v.key; h !== null; ) {
                if (h.key === de) if (h.tag === 4 && h.stateNode.containerInfo === v.containerInfo && h.stateNode.implementation === v.implementation) {
                  n(m, h.sibling), h = l(h, v.children || []), h.return = m, m = h;
                  break e;
                } else {
                  n(m, h);
                  break;
                }
                else t(m, h);
                h = h.sibling;
              }
              h = gs(v, m.mode, O), h.return = m, m = h;
            }
            return i(m);
          case ye:
            return de = v._init, st(m, h, de(v._payload), O);
        }
        if (w(v)) return q(m, h, v, O);
        if (L(v)) return b(m, h, v, O);
        bl(m, v);
      }
      return typeof v == "string" && v !== "" || typeof v == "number" ? (v = "" + v, h !== null && h.tag === 6 ? (n(m, h.sibling), h = l(h, v), h.return = m, m = h) : (n(m, h), h = vs(v, m.mode, O), h.return = m, m = h), i(m)) : n(m, h);
    }
    return st;
  }
  var _r = Ou(!0), $u = Ou(!1), eo = Fn(null), to = null, Cr = null, Ri = null;
  function Pi() {
    Ri = Cr = to = null;
  }
  function Ni(e) {
    var t = eo.current;
    be(eo), e._currentValue = t;
  }
  function Ti(e, t, n) {
    for (; e !== null; ) {
      var r = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, r !== null && (r.childLanes |= t)) : r !== null && (r.childLanes & t) !== t && (r.childLanes |= t), e === n) break;
      e = e.return;
    }
  }
  function Rr(e, t) {
    to = e, Ri = Cr = null, e = e.dependencies, e !== null && e.firstContext !== null && ((e.lanes & t) !== 0 && (At = !0), e.firstContext = null);
  }
  function Xt(e) {
    var t = e._currentValue;
    if (Ri !== e) if (e = { context: e, memoizedValue: t, next: null }, Cr === null) {
      if (to === null) throw Error(a(308));
      Cr = e, to.dependencies = { lanes: 0, firstContext: e };
    } else Cr = Cr.next = e;
    return t;
  }
  var er = null;
  function Mi(e) {
    er === null ? er = [e] : er.push(e);
  }
  function Uu(e, t, n, r) {
    var l = t.interleaved;
    return l === null ? (n.next = n, Mi(t)) : (n.next = l.next, l.next = n), t.interleaved = n, kn(e, r);
  }
  function kn(e, t) {
    e.lanes |= t;
    var n = e.alternate;
    for (n !== null && (n.lanes |= t), n = e, e = e.return; e !== null; ) e.childLanes |= t, n = e.alternate, n !== null && (n.childLanes |= t), n = e, e = e.return;
    return n.tag === 3 ? n.stateNode : null;
  }
  var Dn = !1;
  function ji(e) {
    e.updateQueue = { baseState: e.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
  }
  function Bu(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = { baseState: e.baseState, firstBaseUpdate: e.firstBaseUpdate, lastBaseUpdate: e.lastBaseUpdate, shared: e.shared, effects: e.effects });
  }
  function Sn(e, t) {
    return { eventTime: e, lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function In(e, t, n) {
    var r = e.updateQueue;
    if (r === null) return null;
    if (r = r.shared, (He & 2) !== 0) {
      var l = r.pending;
      return l === null ? t.next = t : (t.next = l.next, l.next = t), r.pending = t, kn(e, n);
    }
    return l = r.interleaved, l === null ? (t.next = t, Mi(r)) : (t.next = l.next, l.next = t), r.interleaved = t, kn(e, n);
  }
  function no(e, t, n) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (n & 4194240) !== 0)) {
      var r = t.lanes;
      r &= e.pendingLanes, n |= r, t.lanes = n, Qo(e, n);
    }
  }
  function Hu(e, t) {
    var n = e.updateQueue, r = e.alternate;
    if (r !== null && (r = r.updateQueue, n === r)) {
      var l = null, o = null;
      if (n = n.firstBaseUpdate, n !== null) {
        do {
          var i = { eventTime: n.eventTime, lane: n.lane, tag: n.tag, payload: n.payload, callback: n.callback, next: null };
          o === null ? l = o = i : o = o.next = i, n = n.next;
        } while (n !== null);
        o === null ? l = o = t : o = o.next = t;
      } else l = o = t;
      n = { baseState: r.baseState, firstBaseUpdate: l, lastBaseUpdate: o, shared: r.shared, effects: r.effects }, e.updateQueue = n;
      return;
    }
    e = n.lastBaseUpdate, e === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t;
  }
  function ro(e, t, n, r) {
    var l = e.updateQueue;
    Dn = !1;
    var o = l.firstBaseUpdate, i = l.lastBaseUpdate, s = l.shared.pending;
    if (s !== null) {
      l.shared.pending = null;
      var f = s, y = f.next;
      f.next = null, i === null ? o = y : i.next = y, i = f;
      var M = e.alternate;
      M !== null && (M = M.updateQueue, s = M.lastBaseUpdate, s !== i && (s === null ? M.firstBaseUpdate = y : s.next = y, M.lastBaseUpdate = f));
    }
    if (o !== null) {
      var A = l.baseState;
      i = 0, M = y = f = null, s = o;
      do {
        var N = s.lane, Q = s.eventTime;
        if ((r & N) === N) {
          M !== null && (M = M.next = {
            eventTime: Q,
            lane: 0,
            tag: s.tag,
            payload: s.payload,
            callback: s.callback,
            next: null
          });
          e: {
            var q = e, b = s;
            switch (N = t, Q = n, b.tag) {
              case 1:
                if (q = b.payload, typeof q == "function") {
                  A = q.call(Q, A, N);
                  break e;
                }
                A = q;
                break e;
              case 3:
                q.flags = q.flags & -65537 | 128;
              case 0:
                if (q = b.payload, N = typeof q == "function" ? q.call(Q, A, N) : q, N == null) break e;
                A = T({}, A, N);
                break e;
              case 2:
                Dn = !0;
            }
          }
          s.callback !== null && s.lane !== 0 && (e.flags |= 64, N = l.effects, N === null ? l.effects = [s] : N.push(s));
        } else Q = { eventTime: Q, lane: N, tag: s.tag, payload: s.payload, callback: s.callback, next: null }, M === null ? (y = M = Q, f = A) : M = M.next = Q, i |= N;
        if (s = s.next, s === null) {
          if (s = l.shared.pending, s === null) break;
          N = s, s = N.next, N.next = null, l.lastBaseUpdate = N, l.shared.pending = null;
        }
      } while (!0);
      if (M === null && (f = A), l.baseState = f, l.firstBaseUpdate = y, l.lastBaseUpdate = M, t = l.shared.interleaved, t !== null) {
        l = t;
        do
          i |= l.lane, l = l.next;
        while (l !== t);
      } else o === null && (l.shared.lanes = 0);
      rr |= i, e.lanes = i, e.memoizedState = A;
    }
  }
  function Vu(e, t, n) {
    if (e = t.effects, t.effects = null, e !== null) for (t = 0; t < e.length; t++) {
      var r = e[t], l = r.callback;
      if (l !== null) {
        if (r.callback = null, r = n, typeof l != "function") throw Error(a(191, l));
        l.call(r);
      }
    }
  }
  var sl = {}, dn = Fn(sl), ul = Fn(sl), al = Fn(sl);
  function tr(e) {
    if (e === sl) throw Error(a(174));
    return e;
  }
  function Li(e, t) {
    switch (Ze(al, t), Ze(ul, e), Ze(dn, sl), e = t.nodeType, e) {
      case 9:
      case 11:
        t = (t = t.documentElement) ? t.namespaceURI : De(null, "");
        break;
      default:
        e = e === 8 ? t.parentNode : t, t = e.namespaceURI || null, e = e.tagName, t = De(t, e);
    }
    be(dn), Ze(dn, t);
  }
  function Pr() {
    be(dn), be(ul), be(al);
  }
  function Wu(e) {
    tr(al.current);
    var t = tr(dn.current), n = De(t, e.type);
    t !== n && (Ze(ul, e), Ze(dn, n));
  }
  function Fi(e) {
    ul.current === e && (be(dn), be(ul));
  }
  var rt = Fn(0);
  function lo(e) {
    for (var t = e; t !== null; ) {
      if (t.tag === 13) {
        var n = t.memoizedState;
        if (n !== null && (n = n.dehydrated, n === null || n.data === "$?" || n.data === "$!")) return t;
      } else if (t.tag === 19 && t.memoizedProps.revealOrder !== void 0) {
        if ((t.flags & 128) !== 0) return t;
      } else if (t.child !== null) {
        t.child.return = t, t = t.child;
        continue;
      }
      if (t === e) break;
      for (; t.sibling === null; ) {
        if (t.return === null || t.return === e) return null;
        t = t.return;
      }
      t.sibling.return = t.return, t = t.sibling;
    }
    return null;
  }
  var Ai = [];
  function zi() {
    for (var e = 0; e < Ai.length; e++) Ai[e]._workInProgressVersionPrimary = null;
    Ai.length = 0;
  }
  var oo = re.ReactCurrentDispatcher, Di = re.ReactCurrentBatchConfig, nr = 0, lt = null, ct = null, dt = null, io = !1, cl = !1, fl = 0, Vf = 0;
  function kt() {
    throw Error(a(321));
  }
  function Ii(e, t) {
    if (t === null) return !1;
    for (var n = 0; n < t.length && n < e.length; n++) if (!nn(e[n], t[n])) return !1;
    return !0;
  }
  function Oi(e, t, n, r, l, o) {
    if (nr = o, lt = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, oo.current = e === null || e.memoizedState === null ? Yf : Gf, e = n(r, l), cl) {
      o = 0;
      do {
        if (cl = !1, fl = 0, 25 <= o) throw Error(a(301));
        o += 1, dt = ct = null, t.updateQueue = null, oo.current = Xf, e = n(r, l);
      } while (cl);
    }
    if (oo.current = ao, t = ct !== null && ct.next !== null, nr = 0, dt = ct = lt = null, io = !1, t) throw Error(a(300));
    return e;
  }
  function $i() {
    var e = fl !== 0;
    return fl = 0, e;
  }
  function pn() {
    var e = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
    return dt === null ? lt.memoizedState = dt = e : dt = dt.next = e, dt;
  }
  function qt() {
    if (ct === null) {
      var e = lt.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = ct.next;
    var t = dt === null ? lt.memoizedState : dt.next;
    if (t !== null) dt = t, ct = e;
    else {
      if (e === null) throw Error(a(310));
      ct = e, e = { memoizedState: ct.memoizedState, baseState: ct.baseState, baseQueue: ct.baseQueue, queue: ct.queue, next: null }, dt === null ? lt.memoizedState = dt = e : dt = dt.next = e;
    }
    return dt;
  }
  function dl(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function Ui(e) {
    var t = qt(), n = t.queue;
    if (n === null) throw Error(a(311));
    n.lastRenderedReducer = e;
    var r = ct, l = r.baseQueue, o = n.pending;
    if (o !== null) {
      if (l !== null) {
        var i = l.next;
        l.next = o.next, o.next = i;
      }
      r.baseQueue = l = o, n.pending = null;
    }
    if (l !== null) {
      o = l.next, r = r.baseState;
      var s = i = null, f = null, y = o;
      do {
        var M = y.lane;
        if ((nr & M) === M) f !== null && (f = f.next = { lane: 0, action: y.action, hasEagerState: y.hasEagerState, eagerState: y.eagerState, next: null }), r = y.hasEagerState ? y.eagerState : e(r, y.action);
        else {
          var A = {
            lane: M,
            action: y.action,
            hasEagerState: y.hasEagerState,
            eagerState: y.eagerState,
            next: null
          };
          f === null ? (s = f = A, i = r) : f = f.next = A, lt.lanes |= M, rr |= M;
        }
        y = y.next;
      } while (y !== null && y !== o);
      f === null ? i = r : f.next = s, nn(r, t.memoizedState) || (At = !0), t.memoizedState = r, t.baseState = i, t.baseQueue = f, n.lastRenderedState = r;
    }
    if (e = n.interleaved, e !== null) {
      l = e;
      do
        o = l.lane, lt.lanes |= o, rr |= o, l = l.next;
      while (l !== e);
    } else l === null && (n.lanes = 0);
    return [t.memoizedState, n.dispatch];
  }
  function Bi(e) {
    var t = qt(), n = t.queue;
    if (n === null) throw Error(a(311));
    n.lastRenderedReducer = e;
    var r = n.dispatch, l = n.pending, o = t.memoizedState;
    if (l !== null) {
      n.pending = null;
      var i = l = l.next;
      do
        o = e(o, i.action), i = i.next;
      while (i !== l);
      nn(o, t.memoizedState) || (At = !0), t.memoizedState = o, t.baseQueue === null && (t.baseState = o), n.lastRenderedState = o;
    }
    return [o, r];
  }
  function Qu() {
  }
  function Ku(e, t) {
    var n = lt, r = qt(), l = t(), o = !nn(r.memoizedState, l);
    if (o && (r.memoizedState = l, At = !0), r = r.queue, Hi(Xu.bind(null, n, r, e), [e]), r.getSnapshot !== t || o || dt !== null && dt.memoizedState.tag & 1) {
      if (n.flags |= 2048, pl(9, Gu.bind(null, n, r, l, t), void 0, null), pt === null) throw Error(a(349));
      (nr & 30) !== 0 || Yu(n, t, l);
    }
    return l;
  }
  function Yu(e, t, n) {
    e.flags |= 16384, e = { getSnapshot: t, value: n }, t = lt.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, lt.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
  }
  function Gu(e, t, n, r) {
    t.value = n, t.getSnapshot = r, qu(t) && Zu(e);
  }
  function Xu(e, t, n) {
    return n(function() {
      qu(t) && Zu(e);
    });
  }
  function qu(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var n = t();
      return !nn(e, n);
    } catch {
      return !0;
    }
  }
  function Zu(e) {
    var t = kn(e, 1);
    t !== null && un(t, e, 1, -1);
  }
  function Ju(e) {
    var t = pn();
    return typeof e == "function" && (e = e()), t.memoizedState = t.baseState = e, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: dl, lastRenderedState: e }, t.queue = e, e = e.dispatch = Kf.bind(null, lt, e), [t.memoizedState, e];
  }
  function pl(e, t, n, r) {
    return e = { tag: e, create: t, destroy: n, deps: r, next: null }, t = lt.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, lt.updateQueue = t, t.lastEffect = e.next = e) : (n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e)), e;
  }
  function bu() {
    return qt().memoizedState;
  }
  function so(e, t, n, r) {
    var l = pn();
    lt.flags |= e, l.memoizedState = pl(1 | t, n, void 0, r === void 0 ? null : r);
  }
  function uo(e, t, n, r) {
    var l = qt();
    r = r === void 0 ? null : r;
    var o = void 0;
    if (ct !== null) {
      var i = ct.memoizedState;
      if (o = i.destroy, r !== null && Ii(r, i.deps)) {
        l.memoizedState = pl(t, n, o, r);
        return;
      }
    }
    lt.flags |= e, l.memoizedState = pl(1 | t, n, o, r);
  }
  function ea(e, t) {
    return so(8390656, 8, e, t);
  }
  function Hi(e, t) {
    return uo(2048, 8, e, t);
  }
  function ta(e, t) {
    return uo(4, 2, e, t);
  }
  function na(e, t) {
    return uo(4, 4, e, t);
  }
  function ra(e, t) {
    if (typeof t == "function") return e = e(), t(e), function() {
      t(null);
    };
    if (t != null) return e = e(), t.current = e, function() {
      t.current = null;
    };
  }
  function la(e, t, n) {
    return n = n != null ? n.concat([e]) : null, uo(4, 4, ra.bind(null, t, e), n);
  }
  function Vi() {
  }
  function oa(e, t) {
    var n = qt();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && Ii(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
  }
  function ia(e, t) {
    var n = qt();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && Ii(t, r[1]) ? r[0] : (e = e(), n.memoizedState = [e, t], e);
  }
  function sa(e, t, n) {
    return (nr & 21) === 0 ? (e.baseState && (e.baseState = !1, At = !0), e.memoizedState = n) : (nn(n, t) || (n = Is(), lt.lanes |= n, rr |= n, e.baseState = !0), t);
  }
  function Wf(e, t) {
    var n = Ge;
    Ge = n !== 0 && 4 > n ? n : 4, e(!0);
    var r = Di.transition;
    Di.transition = {};
    try {
      e(!1), t();
    } finally {
      Ge = n, Di.transition = r;
    }
  }
  function ua() {
    return qt().memoizedState;
  }
  function Qf(e, t, n) {
    var r = Bn(e);
    if (n = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null }, aa(e)) ca(t, n);
    else if (n = Uu(e, t, n, r), n !== null) {
      var l = Pt();
      un(n, e, r, l), fa(n, t, r);
    }
  }
  function Kf(e, t, n) {
    var r = Bn(e), l = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null };
    if (aa(e)) ca(t, l);
    else {
      var o = e.alternate;
      if (e.lanes === 0 && (o === null || o.lanes === 0) && (o = t.lastRenderedReducer, o !== null)) try {
        var i = t.lastRenderedState, s = o(i, n);
        if (l.hasEagerState = !0, l.eagerState = s, nn(s, i)) {
          var f = t.interleaved;
          f === null ? (l.next = l, Mi(t)) : (l.next = f.next, f.next = l), t.interleaved = l;
          return;
        }
      } catch {
      } finally {
      }
      n = Uu(e, t, l, r), n !== null && (l = Pt(), un(n, e, r, l), fa(n, t, r));
    }
  }
  function aa(e) {
    var t = e.alternate;
    return e === lt || t !== null && t === lt;
  }
  function ca(e, t) {
    cl = io = !0;
    var n = e.pending;
    n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
  }
  function fa(e, t, n) {
    if ((n & 4194240) !== 0) {
      var r = t.lanes;
      r &= e.pendingLanes, n |= r, t.lanes = n, Qo(e, n);
    }
  }
  var ao = { readContext: Xt, useCallback: kt, useContext: kt, useEffect: kt, useImperativeHandle: kt, useInsertionEffect: kt, useLayoutEffect: kt, useMemo: kt, useReducer: kt, useRef: kt, useState: kt, useDebugValue: kt, useDeferredValue: kt, useTransition: kt, useMutableSource: kt, useSyncExternalStore: kt, useId: kt, unstable_isNewReconciler: !1 }, Yf = { readContext: Xt, useCallback: function(e, t) {
    return pn().memoizedState = [e, t === void 0 ? null : t], e;
  }, useContext: Xt, useEffect: ea, useImperativeHandle: function(e, t, n) {
    return n = n != null ? n.concat([e]) : null, so(
      4194308,
      4,
      ra.bind(null, t, e),
      n
    );
  }, useLayoutEffect: function(e, t) {
    return so(4194308, 4, e, t);
  }, useInsertionEffect: function(e, t) {
    return so(4, 2, e, t);
  }, useMemo: function(e, t) {
    var n = pn();
    return t = t === void 0 ? null : t, e = e(), n.memoizedState = [e, t], e;
  }, useReducer: function(e, t, n) {
    var r = pn();
    return t = n !== void 0 ? n(t) : t, r.memoizedState = r.baseState = t, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: e, lastRenderedState: t }, r.queue = e, e = e.dispatch = Qf.bind(null, lt, e), [r.memoizedState, e];
  }, useRef: function(e) {
    var t = pn();
    return e = { current: e }, t.memoizedState = e;
  }, useState: Ju, useDebugValue: Vi, useDeferredValue: function(e) {
    return pn().memoizedState = e;
  }, useTransition: function() {
    var e = Ju(!1), t = e[0];
    return e = Wf.bind(null, e[1]), pn().memoizedState = e, [t, e];
  }, useMutableSource: function() {
  }, useSyncExternalStore: function(e, t, n) {
    var r = lt, l = pn();
    if (et) {
      if (n === void 0) throw Error(a(407));
      n = n();
    } else {
      if (n = t(), pt === null) throw Error(a(349));
      (nr & 30) !== 0 || Yu(r, t, n);
    }
    l.memoizedState = n;
    var o = { value: n, getSnapshot: t };
    return l.queue = o, ea(Xu.bind(
      null,
      r,
      o,
      e
    ), [e]), r.flags |= 2048, pl(9, Gu.bind(null, r, o, n, t), void 0, null), n;
  }, useId: function() {
    var e = pn(), t = pt.identifierPrefix;
    if (et) {
      var n = wn, r = xn;
      n = (r & ~(1 << 32 - tn(r) - 1)).toString(32) + n, t = ":" + t + "R" + n, n = fl++, 0 < n && (t += "H" + n.toString(32)), t += ":";
    } else n = Vf++, t = ":" + t + "r" + n.toString(32) + ":";
    return e.memoizedState = t;
  }, unstable_isNewReconciler: !1 }, Gf = {
    readContext: Xt,
    useCallback: oa,
    useContext: Xt,
    useEffect: Hi,
    useImperativeHandle: la,
    useInsertionEffect: ta,
    useLayoutEffect: na,
    useMemo: ia,
    useReducer: Ui,
    useRef: bu,
    useState: function() {
      return Ui(dl);
    },
    useDebugValue: Vi,
    useDeferredValue: function(e) {
      var t = qt();
      return sa(t, ct.memoizedState, e);
    },
    useTransition: function() {
      var e = Ui(dl)[0], t = qt().memoizedState;
      return [e, t];
    },
    useMutableSource: Qu,
    useSyncExternalStore: Ku,
    useId: ua,
    unstable_isNewReconciler: !1
  }, Xf = { readContext: Xt, useCallback: oa, useContext: Xt, useEffect: Hi, useImperativeHandle: la, useInsertionEffect: ta, useLayoutEffect: na, useMemo: ia, useReducer: Bi, useRef: bu, useState: function() {
    return Bi(dl);
  }, useDebugValue: Vi, useDeferredValue: function(e) {
    var t = qt();
    return ct === null ? t.memoizedState = e : sa(t, ct.memoizedState, e);
  }, useTransition: function() {
    var e = Bi(dl)[0], t = qt().memoizedState;
    return [e, t];
  }, useMutableSource: Qu, useSyncExternalStore: Ku, useId: ua, unstable_isNewReconciler: !1 };
  function ln(e, t) {
    if (e && e.defaultProps) {
      t = T({}, t), e = e.defaultProps;
      for (var n in e) t[n] === void 0 && (t[n] = e[n]);
      return t;
    }
    return t;
  }
  function Wi(e, t, n, r) {
    t = e.memoizedState, n = n(r, t), n = n == null ? t : T({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
  }
  var co = { isMounted: function(e) {
    return (e = e._reactInternals) ? Ct(e) === e : !1;
  }, enqueueSetState: function(e, t, n) {
    e = e._reactInternals;
    var r = Pt(), l = Bn(e), o = Sn(r, l);
    o.payload = t, n != null && (o.callback = n), t = In(e, o, l), t !== null && (un(t, e, l, r), no(t, e, l));
  }, enqueueReplaceState: function(e, t, n) {
    e = e._reactInternals;
    var r = Pt(), l = Bn(e), o = Sn(r, l);
    o.tag = 1, o.payload = t, n != null && (o.callback = n), t = In(e, o, l), t !== null && (un(t, e, l, r), no(t, e, l));
  }, enqueueForceUpdate: function(e, t) {
    e = e._reactInternals;
    var n = Pt(), r = Bn(e), l = Sn(n, r);
    l.tag = 2, t != null && (l.callback = t), t = In(e, l, r), t !== null && (un(t, e, r, n), no(t, e, r));
  } };
  function da(e, t, n, r, l, o, i) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, o, i) : t.prototype && t.prototype.isPureReactComponent ? !br(n, r) || !br(l, o) : !0;
  }
  function pa(e, t, n) {
    var r = !1, l = An, o = t.contextType;
    return typeof o == "object" && o !== null ? o = Xt(o) : (l = Ft(t) ? Zn : wt.current, r = t.contextTypes, o = (r = r != null) ? wr(e, l) : An), t = new t(n, o), e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null, t.updater = co, e.stateNode = t, t._reactInternals = e, r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = l, e.__reactInternalMemoizedMaskedChildContext = o), t;
  }
  function ha(e, t, n, r) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && co.enqueueReplaceState(t, t.state, null);
  }
  function Qi(e, t, n, r) {
    var l = e.stateNode;
    l.props = n, l.state = e.memoizedState, l.refs = {}, ji(e);
    var o = t.contextType;
    typeof o == "object" && o !== null ? l.context = Xt(o) : (o = Ft(t) ? Zn : wt.current, l.context = wr(e, o)), l.state = e.memoizedState, o = t.getDerivedStateFromProps, typeof o == "function" && (Wi(e, t, o, n), l.state = e.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof l.getSnapshotBeforeUpdate == "function" || typeof l.UNSAFE_componentWillMount != "function" && typeof l.componentWillMount != "function" || (t = l.state, typeof l.componentWillMount == "function" && l.componentWillMount(), typeof l.UNSAFE_componentWillMount == "function" && l.UNSAFE_componentWillMount(), t !== l.state && co.enqueueReplaceState(l, l.state, null), ro(e, n, l, r), l.state = e.memoizedState), typeof l.componentDidMount == "function" && (e.flags |= 4194308);
  }
  function Nr(e, t) {
    try {
      var n = "", r = t;
      do
        n += Y(r), r = r.return;
      while (r);
      var l = n;
    } catch (o) {
      l = `
Error generating stack: ` + o.message + `
` + o.stack;
    }
    return { value: e, source: t, stack: l, digest: null };
  }
  function Ki(e, t, n) {
    return { value: e, source: null, stack: n ?? null, digest: t ?? null };
  }
  function Yi(e, t) {
    try {
      console.error(t.value);
    } catch (n) {
      setTimeout(function() {
        throw n;
      });
    }
  }
  var qf = typeof WeakMap == "function" ? WeakMap : Map;
  function ma(e, t, n) {
    n = Sn(-1, n), n.tag = 3, n.payload = { element: null };
    var r = t.value;
    return n.callback = function() {
      yo || (yo = !0, us = r), Yi(e, t);
    }, n;
  }
  function va(e, t, n) {
    n = Sn(-1, n), n.tag = 3;
    var r = e.type.getDerivedStateFromError;
    if (typeof r == "function") {
      var l = t.value;
      n.payload = function() {
        return r(l);
      }, n.callback = function() {
        Yi(e, t);
      };
    }
    var o = e.stateNode;
    return o !== null && typeof o.componentDidCatch == "function" && (n.callback = function() {
      Yi(e, t), typeof r != "function" && ($n === null ? $n = /* @__PURE__ */ new Set([this]) : $n.add(this));
      var i = t.stack;
      this.componentDidCatch(t.value, { componentStack: i !== null ? i : "" });
    }), n;
  }
  function ga(e, t, n) {
    var r = e.pingCache;
    if (r === null) {
      r = e.pingCache = new qf();
      var l = /* @__PURE__ */ new Set();
      r.set(t, l);
    } else l = r.get(t), l === void 0 && (l = /* @__PURE__ */ new Set(), r.set(t, l));
    l.has(n) || (l.add(n), e = cd.bind(null, e, t, n), t.then(e, e));
  }
  function ya(e) {
    do {
      var t;
      if ((t = e.tag === 13) && (t = e.memoizedState, t = t !== null ? t.dehydrated !== null : !0), t) return e;
      e = e.return;
    } while (e !== null);
    return null;
  }
  function xa(e, t, n, r, l) {
    return (e.mode & 1) === 0 ? (e === t ? e.flags |= 65536 : (e.flags |= 128, n.flags |= 131072, n.flags &= -52805, n.tag === 1 && (n.alternate === null ? n.tag = 17 : (t = Sn(-1, 1), t.tag = 2, In(n, t, 1))), n.lanes |= 1), e) : (e.flags |= 65536, e.lanes = l, e);
  }
  var Zf = re.ReactCurrentOwner, At = !1;
  function Rt(e, t, n, r) {
    t.child = e === null ? $u(t, null, n, r) : _r(t, e.child, n, r);
  }
  function wa(e, t, n, r, l) {
    n = n.render;
    var o = t.ref;
    return Rr(t, l), r = Oi(e, t, n, r, o, l), n = $i(), e !== null && !At ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, En(e, t, l)) : (et && n && ki(t), t.flags |= 1, Rt(e, t, r, l), t.child);
  }
  function ka(e, t, n, r, l) {
    if (e === null) {
      var o = n.type;
      return typeof o == "function" && !ms(o) && o.defaultProps === void 0 && n.compare === null && n.defaultProps === void 0 ? (t.tag = 15, t.type = o, Sa(e, t, o, r, l)) : (e = _o(n.type, null, r, t, t.mode, l), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (o = e.child, (e.lanes & l) === 0) {
      var i = o.memoizedProps;
      if (n = n.compare, n = n !== null ? n : br, n(i, r) && e.ref === t.ref) return En(e, t, l);
    }
    return t.flags |= 1, e = Vn(o, r), e.ref = t.ref, e.return = t, t.child = e;
  }
  function Sa(e, t, n, r, l) {
    if (e !== null) {
      var o = e.memoizedProps;
      if (br(o, r) && e.ref === t.ref) if (At = !1, t.pendingProps = r = o, (e.lanes & l) !== 0) (e.flags & 131072) !== 0 && (At = !0);
      else return t.lanes = e.lanes, En(e, t, l);
    }
    return Gi(e, t, n, r, l);
  }
  function Ea(e, t, n) {
    var r = t.pendingProps, l = r.children, o = e !== null ? e.memoizedState : null;
    if (r.mode === "hidden") if ((t.mode & 1) === 0) t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, Ze(Mr, Bt), Bt |= n;
    else {
      if ((n & 1073741824) === 0) return e = o !== null ? o.baseLanes | n : n, t.lanes = t.childLanes = 1073741824, t.memoizedState = { baseLanes: e, cachePool: null, transitions: null }, t.updateQueue = null, Ze(Mr, Bt), Bt |= e, null;
      t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, r = o !== null ? o.baseLanes : n, Ze(Mr, Bt), Bt |= r;
    }
    else o !== null ? (r = o.baseLanes | n, t.memoizedState = null) : r = n, Ze(Mr, Bt), Bt |= r;
    return Rt(e, t, l, n), t.child;
  }
  function _a(e, t) {
    var n = t.ref;
    (e === null && n !== null || e !== null && e.ref !== n) && (t.flags |= 512, t.flags |= 2097152);
  }
  function Gi(e, t, n, r, l) {
    var o = Ft(n) ? Zn : wt.current;
    return o = wr(t, o), Rr(t, l), n = Oi(e, t, n, r, o, l), r = $i(), e !== null && !At ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, En(e, t, l)) : (et && r && ki(t), t.flags |= 1, Rt(e, t, n, l), t.child);
  }
  function Ca(e, t, n, r, l) {
    if (Ft(n)) {
      var o = !0;
      Gl(t);
    } else o = !1;
    if (Rr(t, l), t.stateNode === null) po(e, t), pa(t, n, r), Qi(t, n, r, l), r = !0;
    else if (e === null) {
      var i = t.stateNode, s = t.memoizedProps;
      i.props = s;
      var f = i.context, y = n.contextType;
      typeof y == "object" && y !== null ? y = Xt(y) : (y = Ft(n) ? Zn : wt.current, y = wr(t, y));
      var M = n.getDerivedStateFromProps, A = typeof M == "function" || typeof i.getSnapshotBeforeUpdate == "function";
      A || typeof i.UNSAFE_componentWillReceiveProps != "function" && typeof i.componentWillReceiveProps != "function" || (s !== r || f !== y) && ha(t, i, r, y), Dn = !1;
      var N = t.memoizedState;
      i.state = N, ro(t, r, i, l), f = t.memoizedState, s !== r || N !== f || Lt.current || Dn ? (typeof M == "function" && (Wi(t, n, M, r), f = t.memoizedState), (s = Dn || da(t, n, s, r, N, f, y)) ? (A || typeof i.UNSAFE_componentWillMount != "function" && typeof i.componentWillMount != "function" || (typeof i.componentWillMount == "function" && i.componentWillMount(), typeof i.UNSAFE_componentWillMount == "function" && i.UNSAFE_componentWillMount()), typeof i.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof i.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = f), i.props = r, i.state = f, i.context = y, r = s) : (typeof i.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
    } else {
      i = t.stateNode, Bu(e, t), s = t.memoizedProps, y = t.type === t.elementType ? s : ln(t.type, s), i.props = y, A = t.pendingProps, N = i.context, f = n.contextType, typeof f == "object" && f !== null ? f = Xt(f) : (f = Ft(n) ? Zn : wt.current, f = wr(t, f));
      var Q = n.getDerivedStateFromProps;
      (M = typeof Q == "function" || typeof i.getSnapshotBeforeUpdate == "function") || typeof i.UNSAFE_componentWillReceiveProps != "function" && typeof i.componentWillReceiveProps != "function" || (s !== A || N !== f) && ha(t, i, r, f), Dn = !1, N = t.memoizedState, i.state = N, ro(t, r, i, l);
      var q = t.memoizedState;
      s !== A || N !== q || Lt.current || Dn ? (typeof Q == "function" && (Wi(t, n, Q, r), q = t.memoizedState), (y = Dn || da(t, n, y, r, N, q, f) || !1) ? (M || typeof i.UNSAFE_componentWillUpdate != "function" && typeof i.componentWillUpdate != "function" || (typeof i.componentWillUpdate == "function" && i.componentWillUpdate(r, q, f), typeof i.UNSAFE_componentWillUpdate == "function" && i.UNSAFE_componentWillUpdate(r, q, f)), typeof i.componentDidUpdate == "function" && (t.flags |= 4), typeof i.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof i.componentDidUpdate != "function" || s === e.memoizedProps && N === e.memoizedState || (t.flags |= 4), typeof i.getSnapshotBeforeUpdate != "function" || s === e.memoizedProps && N === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = q), i.props = r, i.state = q, i.context = f, r = y) : (typeof i.componentDidUpdate != "function" || s === e.memoizedProps && N === e.memoizedState || (t.flags |= 4), typeof i.getSnapshotBeforeUpdate != "function" || s === e.memoizedProps && N === e.memoizedState || (t.flags |= 1024), r = !1);
    }
    return Xi(e, t, n, r, o, l);
  }
  function Xi(e, t, n, r, l, o) {
    _a(e, t);
    var i = (t.flags & 128) !== 0;
    if (!r && !i) return l && Mu(t, n, !1), En(e, t, o);
    r = t.stateNode, Zf.current = t;
    var s = i && typeof n.getDerivedStateFromError != "function" ? null : r.render();
    return t.flags |= 1, e !== null && i ? (t.child = _r(t, e.child, null, o), t.child = _r(t, null, s, o)) : Rt(e, t, s, o), t.memoizedState = r.state, l && Mu(t, n, !0), t.child;
  }
  function Ra(e) {
    var t = e.stateNode;
    t.pendingContext ? Nu(e, t.pendingContext, t.pendingContext !== t.context) : t.context && Nu(e, t.context, !1), Li(e, t.containerInfo);
  }
  function Pa(e, t, n, r, l) {
    return Er(), Ci(l), t.flags |= 256, Rt(e, t, n, r), t.child;
  }
  var qi = { dehydrated: null, treeContext: null, retryLane: 0 };
  function Zi(e) {
    return { baseLanes: e, cachePool: null, transitions: null };
  }
  function Na(e, t, n) {
    var r = t.pendingProps, l = rt.current, o = !1, i = (t.flags & 128) !== 0, s;
    if ((s = i) || (s = e !== null && e.memoizedState === null ? !1 : (l & 2) !== 0), s ? (o = !0, t.flags &= -129) : (e === null || e.memoizedState !== null) && (l |= 1), Ze(rt, l & 1), e === null)
      return _i(t), e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null) ? ((t.mode & 1) === 0 ? t.lanes = 1 : e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824, null) : (i = r.children, e = r.fallback, o ? (r = t.mode, o = t.child, i = { mode: "hidden", children: i }, (r & 1) === 0 && o !== null ? (o.childLanes = 0, o.pendingProps = i) : o = Co(i, r, 0, null), e = sr(e, r, n, null), o.return = t, e.return = t, o.sibling = e, t.child = o, t.child.memoizedState = Zi(n), t.memoizedState = qi, e) : Ji(t, i));
    if (l = e.memoizedState, l !== null && (s = l.dehydrated, s !== null)) return Jf(e, t, i, r, s, l, n);
    if (o) {
      o = r.fallback, i = t.mode, l = e.child, s = l.sibling;
      var f = { mode: "hidden", children: r.children };
      return (i & 1) === 0 && t.child !== l ? (r = t.child, r.childLanes = 0, r.pendingProps = f, t.deletions = null) : (r = Vn(l, f), r.subtreeFlags = l.subtreeFlags & 14680064), s !== null ? o = Vn(s, o) : (o = sr(o, i, n, null), o.flags |= 2), o.return = t, r.return = t, r.sibling = o, t.child = r, r = o, o = t.child, i = e.child.memoizedState, i = i === null ? Zi(n) : { baseLanes: i.baseLanes | n, cachePool: null, transitions: i.transitions }, o.memoizedState = i, o.childLanes = e.childLanes & ~n, t.memoizedState = qi, r;
    }
    return o = e.child, e = o.sibling, r = Vn(o, { mode: "visible", children: r.children }), (t.mode & 1) === 0 && (r.lanes = n), r.return = t, r.sibling = null, e !== null && (n = t.deletions, n === null ? (t.deletions = [e], t.flags |= 16) : n.push(e)), t.child = r, t.memoizedState = null, r;
  }
  function Ji(e, t) {
    return t = Co({ mode: "visible", children: t }, e.mode, 0, null), t.return = e, e.child = t;
  }
  function fo(e, t, n, r) {
    return r !== null && Ci(r), _r(t, e.child, null, n), e = Ji(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
  }
  function Jf(e, t, n, r, l, o, i) {
    if (n)
      return t.flags & 256 ? (t.flags &= -257, r = Ki(Error(a(422))), fo(e, t, i, r)) : t.memoizedState !== null ? (t.child = e.child, t.flags |= 128, null) : (o = r.fallback, l = t.mode, r = Co({ mode: "visible", children: r.children }, l, 0, null), o = sr(o, l, i, null), o.flags |= 2, r.return = t, o.return = t, r.sibling = o, t.child = r, (t.mode & 1) !== 0 && _r(t, e.child, null, i), t.child.memoizedState = Zi(i), t.memoizedState = qi, o);
    if ((t.mode & 1) === 0) return fo(e, t, i, null);
    if (l.data === "$!") {
      if (r = l.nextSibling && l.nextSibling.dataset, r) var s = r.dgst;
      return r = s, o = Error(a(419)), r = Ki(o, r, void 0), fo(e, t, i, r);
    }
    if (s = (i & e.childLanes) !== 0, At || s) {
      if (r = pt, r !== null) {
        switch (i & -i) {
          case 4:
            l = 2;
            break;
          case 16:
            l = 8;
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
            l = 32;
            break;
          case 536870912:
            l = 268435456;
            break;
          default:
            l = 0;
        }
        l = (l & (r.suspendedLanes | i)) !== 0 ? 0 : l, l !== 0 && l !== o.retryLane && (o.retryLane = l, kn(e, l), un(r, e, l, -1));
      }
      return hs(), r = Ki(Error(a(421))), fo(e, t, i, r);
    }
    return l.data === "$?" ? (t.flags |= 128, t.child = e.child, t = fd.bind(null, e), l._reactRetry = t, null) : (e = o.treeContext, Ut = Ln(l.nextSibling), $t = t, et = !0, rn = null, e !== null && (Yt[Gt++] = xn, Yt[Gt++] = wn, Yt[Gt++] = Jn, xn = e.id, wn = e.overflow, Jn = t), t = Ji(t, r.children), t.flags |= 4096, t);
  }
  function Ta(e, t, n) {
    e.lanes |= t;
    var r = e.alternate;
    r !== null && (r.lanes |= t), Ti(e.return, t, n);
  }
  function bi(e, t, n, r, l) {
    var o = e.memoizedState;
    o === null ? e.memoizedState = { isBackwards: t, rendering: null, renderingStartTime: 0, last: r, tail: n, tailMode: l } : (o.isBackwards = t, o.rendering = null, o.renderingStartTime = 0, o.last = r, o.tail = n, o.tailMode = l);
  }
  function Ma(e, t, n) {
    var r = t.pendingProps, l = r.revealOrder, o = r.tail;
    if (Rt(e, t, r.children, n), r = rt.current, (r & 2) !== 0) r = r & 1 | 2, t.flags |= 128;
    else {
      if (e !== null && (e.flags & 128) !== 0) e: for (e = t.child; e !== null; ) {
        if (e.tag === 13) e.memoizedState !== null && Ta(e, n, t);
        else if (e.tag === 19) Ta(e, n, t);
        else if (e.child !== null) {
          e.child.return = e, e = e.child;
          continue;
        }
        if (e === t) break e;
        for (; e.sibling === null; ) {
          if (e.return === null || e.return === t) break e;
          e = e.return;
        }
        e.sibling.return = e.return, e = e.sibling;
      }
      r &= 1;
    }
    if (Ze(rt, r), (t.mode & 1) === 0) t.memoizedState = null;
    else switch (l) {
      case "forwards":
        for (n = t.child, l = null; n !== null; ) e = n.alternate, e !== null && lo(e) === null && (l = n), n = n.sibling;
        n = l, n === null ? (l = t.child, t.child = null) : (l = n.sibling, n.sibling = null), bi(t, !1, l, n, o);
        break;
      case "backwards":
        for (n = null, l = t.child, t.child = null; l !== null; ) {
          if (e = l.alternate, e !== null && lo(e) === null) {
            t.child = l;
            break;
          }
          e = l.sibling, l.sibling = n, n = l, l = e;
        }
        bi(t, !0, n, null, o);
        break;
      case "together":
        bi(t, !1, null, null, void 0);
        break;
      default:
        t.memoizedState = null;
    }
    return t.child;
  }
  function po(e, t) {
    (t.mode & 1) === 0 && e !== null && (e.alternate = null, t.alternate = null, t.flags |= 2);
  }
  function En(e, t, n) {
    if (e !== null && (t.dependencies = e.dependencies), rr |= t.lanes, (n & t.childLanes) === 0) return null;
    if (e !== null && t.child !== e.child) throw Error(a(153));
    if (t.child !== null) {
      for (e = t.child, n = Vn(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null; ) e = e.sibling, n = n.sibling = Vn(e, e.pendingProps), n.return = t;
      n.sibling = null;
    }
    return t.child;
  }
  function bf(e, t, n) {
    switch (t.tag) {
      case 3:
        Ra(t), Er();
        break;
      case 5:
        Wu(t);
        break;
      case 1:
        Ft(t.type) && Gl(t);
        break;
      case 4:
        Li(t, t.stateNode.containerInfo);
        break;
      case 10:
        var r = t.type._context, l = t.memoizedProps.value;
        Ze(eo, r._currentValue), r._currentValue = l;
        break;
      case 13:
        if (r = t.memoizedState, r !== null)
          return r.dehydrated !== null ? (Ze(rt, rt.current & 1), t.flags |= 128, null) : (n & t.child.childLanes) !== 0 ? Na(e, t, n) : (Ze(rt, rt.current & 1), e = En(e, t, n), e !== null ? e.sibling : null);
        Ze(rt, rt.current & 1);
        break;
      case 19:
        if (r = (n & t.childLanes) !== 0, (e.flags & 128) !== 0) {
          if (r) return Ma(e, t, n);
          t.flags |= 128;
        }
        if (l = t.memoizedState, l !== null && (l.rendering = null, l.tail = null, l.lastEffect = null), Ze(rt, rt.current), r) break;
        return null;
      case 22:
      case 23:
        return t.lanes = 0, Ea(e, t, n);
    }
    return En(e, t, n);
  }
  var ja, es, La, Fa;
  ja = function(e, t) {
    for (var n = t.child; n !== null; ) {
      if (n.tag === 5 || n.tag === 6) e.appendChild(n.stateNode);
      else if (n.tag !== 4 && n.child !== null) {
        n.child.return = n, n = n.child;
        continue;
      }
      if (n === t) break;
      for (; n.sibling === null; ) {
        if (n.return === null || n.return === t) return;
        n = n.return;
      }
      n.sibling.return = n.return, n = n.sibling;
    }
  }, es = function() {
  }, La = function(e, t, n, r) {
    var l = e.memoizedProps;
    if (l !== r) {
      e = t.stateNode, tr(dn.current);
      var o = null;
      switch (n) {
        case "input":
          l = Ke(e, l), r = Ke(e, r), o = [];
          break;
        case "select":
          l = T({}, l, { value: void 0 }), r = T({}, r, { value: void 0 }), o = [];
          break;
        case "textarea":
          l = D(e, l), r = D(e, r), o = [];
          break;
        default:
          typeof l.onClick != "function" && typeof r.onClick == "function" && (e.onclick = Ql);
      }
      qe(n, r);
      var i;
      n = null;
      for (y in l) if (!r.hasOwnProperty(y) && l.hasOwnProperty(y) && l[y] != null) if (y === "style") {
        var s = l[y];
        for (i in s) s.hasOwnProperty(i) && (n || (n = {}), n[i] = "");
      } else y !== "dangerouslySetInnerHTML" && y !== "children" && y !== "suppressContentEditableWarning" && y !== "suppressHydrationWarning" && y !== "autoFocus" && (F.hasOwnProperty(y) ? o || (o = []) : (o = o || []).push(y, null));
      for (y in r) {
        var f = r[y];
        if (s = l != null ? l[y] : void 0, r.hasOwnProperty(y) && f !== s && (f != null || s != null)) if (y === "style") if (s) {
          for (i in s) !s.hasOwnProperty(i) || f && f.hasOwnProperty(i) || (n || (n = {}), n[i] = "");
          for (i in f) f.hasOwnProperty(i) && s[i] !== f[i] && (n || (n = {}), n[i] = f[i]);
        } else n || (o || (o = []), o.push(
          y,
          n
        )), n = f;
        else y === "dangerouslySetInnerHTML" ? (f = f ? f.__html : void 0, s = s ? s.__html : void 0, f != null && s !== f && (o = o || []).push(y, f)) : y === "children" ? typeof f != "string" && typeof f != "number" || (o = o || []).push(y, "" + f) : y !== "suppressContentEditableWarning" && y !== "suppressHydrationWarning" && (F.hasOwnProperty(y) ? (f != null && y === "onScroll" && Je("scroll", e), o || s === f || (o = [])) : (o = o || []).push(y, f));
      }
      n && (o = o || []).push("style", n);
      var y = o;
      (t.updateQueue = y) && (t.flags |= 4);
    }
  }, Fa = function(e, t, n, r) {
    n !== r && (t.flags |= 4);
  };
  function hl(e, t) {
    if (!et) switch (e.tailMode) {
      case "hidden":
        t = e.tail;
        for (var n = null; t !== null; ) t.alternate !== null && (n = t), t = t.sibling;
        n === null ? e.tail = null : n.sibling = null;
        break;
      case "collapsed":
        n = e.tail;
        for (var r = null; n !== null; ) n.alternate !== null && (r = n), n = n.sibling;
        r === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : r.sibling = null;
    }
  }
  function St(e) {
    var t = e.alternate !== null && e.alternate.child === e.child, n = 0, r = 0;
    if (t) for (var l = e.child; l !== null; ) n |= l.lanes | l.childLanes, r |= l.subtreeFlags & 14680064, r |= l.flags & 14680064, l.return = e, l = l.sibling;
    else for (l = e.child; l !== null; ) n |= l.lanes | l.childLanes, r |= l.subtreeFlags, r |= l.flags, l.return = e, l = l.sibling;
    return e.subtreeFlags |= r, e.childLanes = n, t;
  }
  function ed(e, t, n) {
    var r = t.pendingProps;
    switch (Si(t), t.tag) {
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
        return St(t), null;
      case 1:
        return Ft(t.type) && Yl(), St(t), null;
      case 3:
        return r = t.stateNode, Pr(), be(Lt), be(wt), zi(), r.pendingContext && (r.context = r.pendingContext, r.pendingContext = null), (e === null || e.child === null) && (Jl(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, rn !== null && (fs(rn), rn = null))), es(e, t), St(t), null;
      case 5:
        Fi(t);
        var l = tr(al.current);
        if (n = t.type, e !== null && t.stateNode != null) La(e, t, n, r, l), e.ref !== t.ref && (t.flags |= 512, t.flags |= 2097152);
        else {
          if (!r) {
            if (t.stateNode === null) throw Error(a(166));
            return St(t), null;
          }
          if (e = tr(dn.current), Jl(t)) {
            r = t.stateNode, n = t.type;
            var o = t.memoizedProps;
            switch (r[fn] = t, r[ll] = o, e = (t.mode & 1) !== 0, n) {
              case "dialog":
                Je("cancel", r), Je("close", r);
                break;
              case "iframe":
              case "object":
              case "embed":
                Je("load", r);
                break;
              case "video":
              case "audio":
                for (l = 0; l < tl.length; l++) Je(tl[l], r);
                break;
              case "source":
                Je("error", r);
                break;
              case "img":
              case "image":
              case "link":
                Je(
                  "error",
                  r
                ), Je("load", r);
                break;
              case "details":
                Je("toggle", r);
                break;
              case "input":
                ae(r, o), Je("invalid", r);
                break;
              case "select":
                r._wrapperState = { wasMultiple: !!o.multiple }, Je("invalid", r);
                break;
              case "textarea":
                j(r, o), Je("invalid", r);
            }
            qe(n, o), l = null;
            for (var i in o) if (o.hasOwnProperty(i)) {
              var s = o[i];
              i === "children" ? typeof s == "string" ? r.textContent !== s && (o.suppressHydrationWarning !== !0 && Wl(r.textContent, s, e), l = ["children", s]) : typeof s == "number" && r.textContent !== "" + s && (o.suppressHydrationWarning !== !0 && Wl(
                r.textContent,
                s,
                e
              ), l = ["children", "" + s]) : F.hasOwnProperty(i) && s != null && i === "onScroll" && Je("scroll", r);
            }
            switch (n) {
              case "input":
                B(r), ze(r, o, !0);
                break;
              case "textarea":
                B(r), Te(r);
                break;
              case "select":
              case "option":
                break;
              default:
                typeof o.onClick == "function" && (r.onclick = Ql);
            }
            r = l, t.updateQueue = r, r !== null && (t.flags |= 4);
          } else {
            i = l.nodeType === 9 ? l : l.ownerDocument, e === "http://www.w3.org/1999/xhtml" && (e = Qe(n)), e === "http://www.w3.org/1999/xhtml" ? n === "script" ? (e = i.createElement("div"), e.innerHTML = "<script><\/script>", e = e.removeChild(e.firstChild)) : typeof r.is == "string" ? e = i.createElement(n, { is: r.is }) : (e = i.createElement(n), n === "select" && (i = e, r.multiple ? i.multiple = !0 : r.size && (i.size = r.size))) : e = i.createElementNS(e, n), e[fn] = t, e[ll] = r, ja(e, t, !1, !1), t.stateNode = e;
            e: {
              switch (i = mt(n, r), n) {
                case "dialog":
                  Je("cancel", e), Je("close", e), l = r;
                  break;
                case "iframe":
                case "object":
                case "embed":
                  Je("load", e), l = r;
                  break;
                case "video":
                case "audio":
                  for (l = 0; l < tl.length; l++) Je(tl[l], e);
                  l = r;
                  break;
                case "source":
                  Je("error", e), l = r;
                  break;
                case "img":
                case "image":
                case "link":
                  Je(
                    "error",
                    e
                  ), Je("load", e), l = r;
                  break;
                case "details":
                  Je("toggle", e), l = r;
                  break;
                case "input":
                  ae(e, r), l = Ke(e, r), Je("invalid", e);
                  break;
                case "option":
                  l = r;
                  break;
                case "select":
                  e._wrapperState = { wasMultiple: !!r.multiple }, l = T({}, r, { value: void 0 }), Je("invalid", e);
                  break;
                case "textarea":
                  j(e, r), l = D(e, r), Je("invalid", e);
                  break;
                default:
                  l = r;
              }
              qe(n, l), s = l;
              for (o in s) if (s.hasOwnProperty(o)) {
                var f = s[o];
                o === "style" ? tt(e, f) : o === "dangerouslySetInnerHTML" ? (f = f ? f.__html : void 0, f != null && ne(e, f)) : o === "children" ? typeof f == "string" ? (n !== "textarea" || f !== "") && me(e, f) : typeof f == "number" && me(e, "" + f) : o !== "suppressContentEditableWarning" && o !== "suppressHydrationWarning" && o !== "autoFocus" && (F.hasOwnProperty(o) ? f != null && o === "onScroll" && Je("scroll", e) : f != null && Ue(e, o, f, i));
              }
              switch (n) {
                case "input":
                  B(e), ze(e, r, !1);
                  break;
                case "textarea":
                  B(e), Te(e);
                  break;
                case "option":
                  r.value != null && e.setAttribute("value", "" + _(r.value));
                  break;
                case "select":
                  e.multiple = !!r.multiple, o = r.value, o != null ? U(e, !!r.multiple, o, !1) : r.defaultValue != null && U(
                    e,
                    !!r.multiple,
                    r.defaultValue,
                    !0
                  );
                  break;
                default:
                  typeof l.onClick == "function" && (e.onclick = Ql);
              }
              switch (n) {
                case "button":
                case "input":
                case "select":
                case "textarea":
                  r = !!r.autoFocus;
                  break e;
                case "img":
                  r = !0;
                  break e;
                default:
                  r = !1;
              }
            }
            r && (t.flags |= 4);
          }
          t.ref !== null && (t.flags |= 512, t.flags |= 2097152);
        }
        return St(t), null;
      case 6:
        if (e && t.stateNode != null) Fa(e, t, e.memoizedProps, r);
        else {
          if (typeof r != "string" && t.stateNode === null) throw Error(a(166));
          if (n = tr(al.current), tr(dn.current), Jl(t)) {
            if (r = t.stateNode, n = t.memoizedProps, r[fn] = t, (o = r.nodeValue !== n) && (e = $t, e !== null)) switch (e.tag) {
              case 3:
                Wl(r.nodeValue, n, (e.mode & 1) !== 0);
                break;
              case 5:
                e.memoizedProps.suppressHydrationWarning !== !0 && Wl(r.nodeValue, n, (e.mode & 1) !== 0);
            }
            o && (t.flags |= 4);
          } else r = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(r), r[fn] = t, t.stateNode = r;
        }
        return St(t), null;
      case 13:
        if (be(rt), r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (et && Ut !== null && (t.mode & 1) !== 0 && (t.flags & 128) === 0) Du(), Er(), t.flags |= 98560, o = !1;
          else if (o = Jl(t), r !== null && r.dehydrated !== null) {
            if (e === null) {
              if (!o) throw Error(a(318));
              if (o = t.memoizedState, o = o !== null ? o.dehydrated : null, !o) throw Error(a(317));
              o[fn] = t;
            } else Er(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            St(t), o = !1;
          } else rn !== null && (fs(rn), rn = null), o = !0;
          if (!o) return t.flags & 65536 ? t : null;
        }
        return (t.flags & 128) !== 0 ? (t.lanes = n, t) : (r = r !== null, r !== (e !== null && e.memoizedState !== null) && r && (t.child.flags |= 8192, (t.mode & 1) !== 0 && (e === null || (rt.current & 1) !== 0 ? ft === 0 && (ft = 3) : hs())), t.updateQueue !== null && (t.flags |= 4), St(t), null);
      case 4:
        return Pr(), es(e, t), e === null && nl(t.stateNode.containerInfo), St(t), null;
      case 10:
        return Ni(t.type._context), St(t), null;
      case 17:
        return Ft(t.type) && Yl(), St(t), null;
      case 19:
        if (be(rt), o = t.memoizedState, o === null) return St(t), null;
        if (r = (t.flags & 128) !== 0, i = o.rendering, i === null) if (r) hl(o, !1);
        else {
          if (ft !== 0 || e !== null && (e.flags & 128) !== 0) for (e = t.child; e !== null; ) {
            if (i = lo(e), i !== null) {
              for (t.flags |= 128, hl(o, !1), r = i.updateQueue, r !== null && (t.updateQueue = r, t.flags |= 4), t.subtreeFlags = 0, r = n, n = t.child; n !== null; ) o = n, e = r, o.flags &= 14680066, i = o.alternate, i === null ? (o.childLanes = 0, o.lanes = e, o.child = null, o.subtreeFlags = 0, o.memoizedProps = null, o.memoizedState = null, o.updateQueue = null, o.dependencies = null, o.stateNode = null) : (o.childLanes = i.childLanes, o.lanes = i.lanes, o.child = i.child, o.subtreeFlags = 0, o.deletions = null, o.memoizedProps = i.memoizedProps, o.memoizedState = i.memoizedState, o.updateQueue = i.updateQueue, o.type = i.type, e = i.dependencies, o.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }), n = n.sibling;
              return Ze(rt, rt.current & 1 | 2), t.child;
            }
            e = e.sibling;
          }
          o.tail !== null && it() > jr && (t.flags |= 128, r = !0, hl(o, !1), t.lanes = 4194304);
        }
        else {
          if (!r) if (e = lo(i), e !== null) {
            if (t.flags |= 128, r = !0, n = e.updateQueue, n !== null && (t.updateQueue = n, t.flags |= 4), hl(o, !0), o.tail === null && o.tailMode === "hidden" && !i.alternate && !et) return St(t), null;
          } else 2 * it() - o.renderingStartTime > jr && n !== 1073741824 && (t.flags |= 128, r = !0, hl(o, !1), t.lanes = 4194304);
          o.isBackwards ? (i.sibling = t.child, t.child = i) : (n = o.last, n !== null ? n.sibling = i : t.child = i, o.last = i);
        }
        return o.tail !== null ? (t = o.tail, o.rendering = t, o.tail = t.sibling, o.renderingStartTime = it(), t.sibling = null, n = rt.current, Ze(rt, r ? n & 1 | 2 : n & 1), t) : (St(t), null);
      case 22:
      case 23:
        return ps(), r = t.memoizedState !== null, e !== null && e.memoizedState !== null !== r && (t.flags |= 8192), r && (t.mode & 1) !== 0 ? (Bt & 1073741824) !== 0 && (St(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : St(t), null;
      case 24:
        return null;
      case 25:
        return null;
    }
    throw Error(a(156, t.tag));
  }
  function td(e, t) {
    switch (Si(t), t.tag) {
      case 1:
        return Ft(t.type) && Yl(), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return Pr(), be(Lt), be(wt), zi(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 5:
        return Fi(t), null;
      case 13:
        if (be(rt), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null) throw Error(a(340));
          Er();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return be(rt), null;
      case 4:
        return Pr(), null;
      case 10:
        return Ni(t.type._context), null;
      case 22:
      case 23:
        return ps(), null;
      case 24:
        return null;
      default:
        return null;
    }
  }
  var ho = !1, Et = !1, nd = typeof WeakSet == "function" ? WeakSet : Set, X = null;
  function Tr(e, t) {
    var n = e.ref;
    if (n !== null) if (typeof n == "function") try {
      n(null);
    } catch (r) {
      ot(e, t, r);
    }
    else n.current = null;
  }
  function ts(e, t, n) {
    try {
      n();
    } catch (r) {
      ot(e, t, r);
    }
  }
  var Aa = !1;
  function rd(e, t) {
    if (pi = Fl, e = du(), oi(e)) {
      if ("selectionStart" in e) var n = { start: e.selectionStart, end: e.selectionEnd };
      else e: {
        n = (n = e.ownerDocument) && n.defaultView || window;
        var r = n.getSelection && n.getSelection();
        if (r && r.rangeCount !== 0) {
          n = r.anchorNode;
          var l = r.anchorOffset, o = r.focusNode;
          r = r.focusOffset;
          try {
            n.nodeType, o.nodeType;
          } catch {
            n = null;
            break e;
          }
          var i = 0, s = -1, f = -1, y = 0, M = 0, A = e, N = null;
          t: for (; ; ) {
            for (var Q; A !== n || l !== 0 && A.nodeType !== 3 || (s = i + l), A !== o || r !== 0 && A.nodeType !== 3 || (f = i + r), A.nodeType === 3 && (i += A.nodeValue.length), (Q = A.firstChild) !== null; )
              N = A, A = Q;
            for (; ; ) {
              if (A === e) break t;
              if (N === n && ++y === l && (s = i), N === o && ++M === r && (f = i), (Q = A.nextSibling) !== null) break;
              A = N, N = A.parentNode;
            }
            A = Q;
          }
          n = s === -1 || f === -1 ? null : { start: s, end: f };
        } else n = null;
      }
      n = n || { start: 0, end: 0 };
    } else n = null;
    for (hi = { focusedElem: e, selectionRange: n }, Fl = !1, X = t; X !== null; ) if (t = X, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null) e.return = t, X = e;
    else for (; X !== null; ) {
      t = X;
      try {
        var q = t.alternate;
        if ((t.flags & 1024) !== 0) switch (t.tag) {
          case 0:
          case 11:
          case 15:
            break;
          case 1:
            if (q !== null) {
              var b = q.memoizedProps, st = q.memoizedState, m = t.stateNode, h = m.getSnapshotBeforeUpdate(t.elementType === t.type ? b : ln(t.type, b), st);
              m.__reactInternalSnapshotBeforeUpdate = h;
            }
            break;
          case 3:
            var v = t.stateNode.containerInfo;
            v.nodeType === 1 ? v.textContent = "" : v.nodeType === 9 && v.documentElement && v.removeChild(v.documentElement);
            break;
          case 5:
          case 6:
          case 4:
          case 17:
            break;
          default:
            throw Error(a(163));
        }
      } catch (O) {
        ot(t, t.return, O);
      }
      if (e = t.sibling, e !== null) {
        e.return = t.return, X = e;
        break;
      }
      X = t.return;
    }
    return q = Aa, Aa = !1, q;
  }
  function ml(e, t, n) {
    var r = t.updateQueue;
    if (r = r !== null ? r.lastEffect : null, r !== null) {
      var l = r = r.next;
      do {
        if ((l.tag & e) === e) {
          var o = l.destroy;
          l.destroy = void 0, o !== void 0 && ts(t, n, o);
        }
        l = l.next;
      } while (l !== r);
    }
  }
  function mo(e, t) {
    if (t = t.updateQueue, t = t !== null ? t.lastEffect : null, t !== null) {
      var n = t = t.next;
      do {
        if ((n.tag & e) === e) {
          var r = n.create;
          n.destroy = r();
        }
        n = n.next;
      } while (n !== t);
    }
  }
  function ns(e) {
    var t = e.ref;
    if (t !== null) {
      var n = e.stateNode;
      switch (e.tag) {
        case 5:
          e = n;
          break;
        default:
          e = n;
      }
      typeof t == "function" ? t(e) : t.current = e;
    }
  }
  function za(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, za(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && (delete t[fn], delete t[ll], delete t[yi], delete t[$f], delete t[Uf])), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  function Da(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 4;
  }
  function Ia(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || Da(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function rs(e, t, n) {
    var r = e.tag;
    if (r === 5 || r === 6) e = e.stateNode, t ? n.nodeType === 8 ? n.parentNode.insertBefore(e, t) : n.insertBefore(e, t) : (n.nodeType === 8 ? (t = n.parentNode, t.insertBefore(e, n)) : (t = n, t.appendChild(e)), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = Ql));
    else if (r !== 4 && (e = e.child, e !== null)) for (rs(e, t, n), e = e.sibling; e !== null; ) rs(e, t, n), e = e.sibling;
  }
  function ls(e, t, n) {
    var r = e.tag;
    if (r === 5 || r === 6) e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
    else if (r !== 4 && (e = e.child, e !== null)) for (ls(e, t, n), e = e.sibling; e !== null; ) ls(e, t, n), e = e.sibling;
  }
  var yt = null, on = !1;
  function On(e, t, n) {
    for (n = n.child; n !== null; ) Oa(e, t, n), n = n.sibling;
  }
  function Oa(e, t, n) {
    if (cn && typeof cn.onCommitFiberUnmount == "function") try {
      cn.onCommitFiberUnmount(Pl, n);
    } catch {
    }
    switch (n.tag) {
      case 5:
        Et || Tr(n, t);
      case 6:
        var r = yt, l = on;
        yt = null, On(e, t, n), yt = r, on = l, yt !== null && (on ? (e = yt, n = n.stateNode, e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n)) : yt.removeChild(n.stateNode));
        break;
      case 18:
        yt !== null && (on ? (e = yt, n = n.stateNode, e.nodeType === 8 ? gi(e.parentNode, n) : e.nodeType === 1 && gi(e, n), Yr(e)) : gi(yt, n.stateNode));
        break;
      case 4:
        r = yt, l = on, yt = n.stateNode.containerInfo, on = !0, On(e, t, n), yt = r, on = l;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        if (!Et && (r = n.updateQueue, r !== null && (r = r.lastEffect, r !== null))) {
          l = r = r.next;
          do {
            var o = l, i = o.destroy;
            o = o.tag, i !== void 0 && ((o & 2) !== 0 || (o & 4) !== 0) && ts(n, t, i), l = l.next;
          } while (l !== r);
        }
        On(e, t, n);
        break;
      case 1:
        if (!Et && (Tr(n, t), r = n.stateNode, typeof r.componentWillUnmount == "function")) try {
          r.props = n.memoizedProps, r.state = n.memoizedState, r.componentWillUnmount();
        } catch (s) {
          ot(n, t, s);
        }
        On(e, t, n);
        break;
      case 21:
        On(e, t, n);
        break;
      case 22:
        n.mode & 1 ? (Et = (r = Et) || n.memoizedState !== null, On(e, t, n), Et = r) : On(e, t, n);
        break;
      default:
        On(e, t, n);
    }
  }
  function $a(e) {
    var t = e.updateQueue;
    if (t !== null) {
      e.updateQueue = null;
      var n = e.stateNode;
      n === null && (n = e.stateNode = new nd()), t.forEach(function(r) {
        var l = dd.bind(null, e, r);
        n.has(r) || (n.add(r), r.then(l, l));
      });
    }
  }
  function sn(e, t) {
    var n = t.deletions;
    if (n !== null) for (var r = 0; r < n.length; r++) {
      var l = n[r];
      try {
        var o = e, i = t, s = i;
        e: for (; s !== null; ) {
          switch (s.tag) {
            case 5:
              yt = s.stateNode, on = !1;
              break e;
            case 3:
              yt = s.stateNode.containerInfo, on = !0;
              break e;
            case 4:
              yt = s.stateNode.containerInfo, on = !0;
              break e;
          }
          s = s.return;
        }
        if (yt === null) throw Error(a(160));
        Oa(o, i, l), yt = null, on = !1;
        var f = l.alternate;
        f !== null && (f.return = null), l.return = null;
      } catch (y) {
        ot(l, t, y);
      }
    }
    if (t.subtreeFlags & 12854) for (t = t.child; t !== null; ) Ua(t, e), t = t.sibling;
  }
  function Ua(e, t) {
    var n = e.alternate, r = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (sn(t, e), hn(e), r & 4) {
          try {
            ml(3, e, e.return), mo(3, e);
          } catch (b) {
            ot(e, e.return, b);
          }
          try {
            ml(5, e, e.return);
          } catch (b) {
            ot(e, e.return, b);
          }
        }
        break;
      case 1:
        sn(t, e), hn(e), r & 512 && n !== null && Tr(n, n.return);
        break;
      case 5:
        if (sn(t, e), hn(e), r & 512 && n !== null && Tr(n, n.return), e.flags & 32) {
          var l = e.stateNode;
          try {
            me(l, "");
          } catch (b) {
            ot(e, e.return, b);
          }
        }
        if (r & 4 && (l = e.stateNode, l != null)) {
          var o = e.memoizedProps, i = n !== null ? n.memoizedProps : o, s = e.type, f = e.updateQueue;
          if (e.updateQueue = null, f !== null) try {
            s === "input" && o.type === "radio" && o.name != null && Se(l, o), mt(s, i);
            var y = mt(s, o);
            for (i = 0; i < f.length; i += 2) {
              var M = f[i], A = f[i + 1];
              M === "style" ? tt(l, A) : M === "dangerouslySetInnerHTML" ? ne(l, A) : M === "children" ? me(l, A) : Ue(l, M, A, y);
            }
            switch (s) {
              case "input":
                Ae(l, o);
                break;
              case "textarea":
                ee(l, o);
                break;
              case "select":
                var N = l._wrapperState.wasMultiple;
                l._wrapperState.wasMultiple = !!o.multiple;
                var Q = o.value;
                Q != null ? U(l, !!o.multiple, Q, !1) : N !== !!o.multiple && (o.defaultValue != null ? U(
                  l,
                  !!o.multiple,
                  o.defaultValue,
                  !0
                ) : U(l, !!o.multiple, o.multiple ? [] : "", !1));
            }
            l[ll] = o;
          } catch (b) {
            ot(e, e.return, b);
          }
        }
        break;
      case 6:
        if (sn(t, e), hn(e), r & 4) {
          if (e.stateNode === null) throw Error(a(162));
          l = e.stateNode, o = e.memoizedProps;
          try {
            l.nodeValue = o;
          } catch (b) {
            ot(e, e.return, b);
          }
        }
        break;
      case 3:
        if (sn(t, e), hn(e), r & 4 && n !== null && n.memoizedState.isDehydrated) try {
          Yr(t.containerInfo);
        } catch (b) {
          ot(e, e.return, b);
        }
        break;
      case 4:
        sn(t, e), hn(e);
        break;
      case 13:
        sn(t, e), hn(e), l = e.child, l.flags & 8192 && (o = l.memoizedState !== null, l.stateNode.isHidden = o, !o || l.alternate !== null && l.alternate.memoizedState !== null || (ss = it())), r & 4 && $a(e);
        break;
      case 22:
        if (M = n !== null && n.memoizedState !== null, e.mode & 1 ? (Et = (y = Et) || M, sn(t, e), Et = y) : sn(t, e), hn(e), r & 8192) {
          if (y = e.memoizedState !== null, (e.stateNode.isHidden = y) && !M && (e.mode & 1) !== 0) for (X = e, M = e.child; M !== null; ) {
            for (A = X = M; X !== null; ) {
              switch (N = X, Q = N.child, N.tag) {
                case 0:
                case 11:
                case 14:
                case 15:
                  ml(4, N, N.return);
                  break;
                case 1:
                  Tr(N, N.return);
                  var q = N.stateNode;
                  if (typeof q.componentWillUnmount == "function") {
                    r = N, n = N.return;
                    try {
                      t = r, q.props = t.memoizedProps, q.state = t.memoizedState, q.componentWillUnmount();
                    } catch (b) {
                      ot(r, n, b);
                    }
                  }
                  break;
                case 5:
                  Tr(N, N.return);
                  break;
                case 22:
                  if (N.memoizedState !== null) {
                    Va(A);
                    continue;
                  }
              }
              Q !== null ? (Q.return = N, X = Q) : Va(A);
            }
            M = M.sibling;
          }
          e: for (M = null, A = e; ; ) {
            if (A.tag === 5) {
              if (M === null) {
                M = A;
                try {
                  l = A.stateNode, y ? (o = l.style, typeof o.setProperty == "function" ? o.setProperty("display", "none", "important") : o.display = "none") : (s = A.stateNode, f = A.memoizedProps.style, i = f != null && f.hasOwnProperty("display") ? f.display : null, s.style.display = Ye("display", i));
                } catch (b) {
                  ot(e, e.return, b);
                }
              }
            } else if (A.tag === 6) {
              if (M === null) try {
                A.stateNode.nodeValue = y ? "" : A.memoizedProps;
              } catch (b) {
                ot(e, e.return, b);
              }
            } else if ((A.tag !== 22 && A.tag !== 23 || A.memoizedState === null || A === e) && A.child !== null) {
              A.child.return = A, A = A.child;
              continue;
            }
            if (A === e) break e;
            for (; A.sibling === null; ) {
              if (A.return === null || A.return === e) break e;
              M === A && (M = null), A = A.return;
            }
            M === A && (M = null), A.sibling.return = A.return, A = A.sibling;
          }
        }
        break;
      case 19:
        sn(t, e), hn(e), r & 4 && $a(e);
        break;
      case 21:
        break;
      default:
        sn(
          t,
          e
        ), hn(e);
    }
  }
  function hn(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        e: {
          for (var n = e.return; n !== null; ) {
            if (Da(n)) {
              var r = n;
              break e;
            }
            n = n.return;
          }
          throw Error(a(160));
        }
        switch (r.tag) {
          case 5:
            var l = r.stateNode;
            r.flags & 32 && (me(l, ""), r.flags &= -33);
            var o = Ia(e);
            ls(e, o, l);
            break;
          case 3:
          case 4:
            var i = r.stateNode.containerInfo, s = Ia(e);
            rs(e, s, i);
            break;
          default:
            throw Error(a(161));
        }
      } catch (f) {
        ot(e, e.return, f);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function ld(e, t, n) {
    X = e, Ba(e);
  }
  function Ba(e, t, n) {
    for (var r = (e.mode & 1) !== 0; X !== null; ) {
      var l = X, o = l.child;
      if (l.tag === 22 && r) {
        var i = l.memoizedState !== null || ho;
        if (!i) {
          var s = l.alternate, f = s !== null && s.memoizedState !== null || Et;
          s = ho;
          var y = Et;
          if (ho = i, (Et = f) && !y) for (X = l; X !== null; ) i = X, f = i.child, i.tag === 22 && i.memoizedState !== null ? Wa(l) : f !== null ? (f.return = i, X = f) : Wa(l);
          for (; o !== null; ) X = o, Ba(o), o = o.sibling;
          X = l, ho = s, Et = y;
        }
        Ha(e);
      } else (l.subtreeFlags & 8772) !== 0 && o !== null ? (o.return = l, X = o) : Ha(e);
    }
  }
  function Ha(e) {
    for (; X !== null; ) {
      var t = X;
      if ((t.flags & 8772) !== 0) {
        var n = t.alternate;
        try {
          if ((t.flags & 8772) !== 0) switch (t.tag) {
            case 0:
            case 11:
            case 15:
              Et || mo(5, t);
              break;
            case 1:
              var r = t.stateNode;
              if (t.flags & 4 && !Et) if (n === null) r.componentDidMount();
              else {
                var l = t.elementType === t.type ? n.memoizedProps : ln(t.type, n.memoizedProps);
                r.componentDidUpdate(l, n.memoizedState, r.__reactInternalSnapshotBeforeUpdate);
              }
              var o = t.updateQueue;
              o !== null && Vu(t, o, r);
              break;
            case 3:
              var i = t.updateQueue;
              if (i !== null) {
                if (n = null, t.child !== null) switch (t.child.tag) {
                  case 5:
                    n = t.child.stateNode;
                    break;
                  case 1:
                    n = t.child.stateNode;
                }
                Vu(t, i, n);
              }
              break;
            case 5:
              var s = t.stateNode;
              if (n === null && t.flags & 4) {
                n = s;
                var f = t.memoizedProps;
                switch (t.type) {
                  case "button":
                  case "input":
                  case "select":
                  case "textarea":
                    f.autoFocus && n.focus();
                    break;
                  case "img":
                    f.src && (n.src = f.src);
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
              if (t.memoizedState === null) {
                var y = t.alternate;
                if (y !== null) {
                  var M = y.memoizedState;
                  if (M !== null) {
                    var A = M.dehydrated;
                    A !== null && Yr(A);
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
              throw Error(a(163));
          }
          Et || t.flags & 512 && ns(t);
        } catch (N) {
          ot(t, t.return, N);
        }
      }
      if (t === e) {
        X = null;
        break;
      }
      if (n = t.sibling, n !== null) {
        n.return = t.return, X = n;
        break;
      }
      X = t.return;
    }
  }
  function Va(e) {
    for (; X !== null; ) {
      var t = X;
      if (t === e) {
        X = null;
        break;
      }
      var n = t.sibling;
      if (n !== null) {
        n.return = t.return, X = n;
        break;
      }
      X = t.return;
    }
  }
  function Wa(e) {
    for (; X !== null; ) {
      var t = X;
      try {
        switch (t.tag) {
          case 0:
          case 11:
          case 15:
            var n = t.return;
            try {
              mo(4, t);
            } catch (f) {
              ot(t, n, f);
            }
            break;
          case 1:
            var r = t.stateNode;
            if (typeof r.componentDidMount == "function") {
              var l = t.return;
              try {
                r.componentDidMount();
              } catch (f) {
                ot(t, l, f);
              }
            }
            var o = t.return;
            try {
              ns(t);
            } catch (f) {
              ot(t, o, f);
            }
            break;
          case 5:
            var i = t.return;
            try {
              ns(t);
            } catch (f) {
              ot(t, i, f);
            }
        }
      } catch (f) {
        ot(t, t.return, f);
      }
      if (t === e) {
        X = null;
        break;
      }
      var s = t.sibling;
      if (s !== null) {
        s.return = t.return, X = s;
        break;
      }
      X = t.return;
    }
  }
  var od = Math.ceil, vo = re.ReactCurrentDispatcher, os = re.ReactCurrentOwner, Zt = re.ReactCurrentBatchConfig, He = 0, pt = null, ut = null, xt = 0, Bt = 0, Mr = Fn(0), ft = 0, vl = null, rr = 0, go = 0, is = 0, gl = null, zt = null, ss = 0, jr = 1 / 0, _n = null, yo = !1, us = null, $n = null, xo = !1, Un = null, wo = 0, yl = 0, as = null, ko = -1, So = 0;
  function Pt() {
    return (He & 6) !== 0 ? it() : ko !== -1 ? ko : ko = it();
  }
  function Bn(e) {
    return (e.mode & 1) === 0 ? 1 : (He & 2) !== 0 && xt !== 0 ? xt & -xt : Hf.transition !== null ? (So === 0 && (So = Is()), So) : (e = Ge, e !== 0 || (e = window.event, e = e === void 0 ? 16 : Ks(e.type)), e);
  }
  function un(e, t, n, r) {
    if (50 < yl) throw yl = 0, as = null, Error(a(185));
    Hr(e, n, r), ((He & 2) === 0 || e !== pt) && (e === pt && ((He & 2) === 0 && (go |= n), ft === 4 && Hn(e, xt)), Dt(e, r), n === 1 && He === 0 && (t.mode & 1) === 0 && (jr = it() + 500, Xl && zn()));
  }
  function Dt(e, t) {
    var n = e.callbackNode;
    Bc(e, t);
    var r = Ml(e, e === pt ? xt : 0);
    if (r === 0) n !== null && Ur(n), e.callbackNode = null, e.callbackPriority = 0;
    else if (t = r & -r, e.callbackPriority !== t) {
      if (n != null && Ur(n), t === 1) e.tag === 0 ? Bf(Ka.bind(null, e)) : ju(Ka.bind(null, e)), If(function() {
        (He & 6) === 0 && zn();
      }), n = null;
      else {
        switch (Os(r)) {
          case 1:
            n = Ho;
            break;
          case 4:
            n = zs;
            break;
          case 16:
            n = Rl;
            break;
          case 536870912:
            n = Ds;
            break;
          default:
            n = Rl;
        }
        n = ec(n, Qa.bind(null, e));
      }
      e.callbackPriority = t, e.callbackNode = n;
    }
  }
  function Qa(e, t) {
    if (ko = -1, So = 0, (He & 6) !== 0) throw Error(a(327));
    var n = e.callbackNode;
    if (Lr() && e.callbackNode !== n) return null;
    var r = Ml(e, e === pt ? xt : 0);
    if (r === 0) return null;
    if ((r & 30) !== 0 || (r & e.expiredLanes) !== 0 || t) t = Eo(e, r);
    else {
      t = r;
      var l = He;
      He |= 2;
      var o = Ga();
      (pt !== e || xt !== t) && (_n = null, jr = it() + 500, or(e, t));
      do
        try {
          ud();
          break;
        } catch (s) {
          Ya(e, s);
        }
      while (!0);
      Pi(), vo.current = o, He = l, ut !== null ? t = 0 : (pt = null, xt = 0, t = ft);
    }
    if (t !== 0) {
      if (t === 2 && (l = Vo(e), l !== 0 && (r = l, t = cs(e, l))), t === 1) throw n = vl, or(e, 0), Hn(e, r), Dt(e, it()), n;
      if (t === 6) Hn(e, r);
      else {
        if (l = e.current.alternate, (r & 30) === 0 && !id(l) && (t = Eo(e, r), t === 2 && (o = Vo(e), o !== 0 && (r = o, t = cs(e, o))), t === 1)) throw n = vl, or(e, 0), Hn(e, r), Dt(e, it()), n;
        switch (e.finishedWork = l, e.finishedLanes = r, t) {
          case 0:
          case 1:
            throw Error(a(345));
          case 2:
            ir(e, zt, _n);
            break;
          case 3:
            if (Hn(e, r), (r & 130023424) === r && (t = ss + 500 - it(), 10 < t)) {
              if (Ml(e, 0) !== 0) break;
              if (l = e.suspendedLanes, (l & r) !== r) {
                Pt(), e.pingedLanes |= e.suspendedLanes & l;
                break;
              }
              e.timeoutHandle = vi(ir.bind(null, e, zt, _n), t);
              break;
            }
            ir(e, zt, _n);
            break;
          case 4:
            if (Hn(e, r), (r & 4194240) === r) break;
            for (t = e.eventTimes, l = -1; 0 < r; ) {
              var i = 31 - tn(r);
              o = 1 << i, i = t[i], i > l && (l = i), r &= ~o;
            }
            if (r = l, r = it() - r, r = (120 > r ? 120 : 480 > r ? 480 : 1080 > r ? 1080 : 1920 > r ? 1920 : 3e3 > r ? 3e3 : 4320 > r ? 4320 : 1960 * od(r / 1960)) - r, 10 < r) {
              e.timeoutHandle = vi(ir.bind(null, e, zt, _n), r);
              break;
            }
            ir(e, zt, _n);
            break;
          case 5:
            ir(e, zt, _n);
            break;
          default:
            throw Error(a(329));
        }
      }
    }
    return Dt(e, it()), e.callbackNode === n ? Qa.bind(null, e) : null;
  }
  function cs(e, t) {
    var n = gl;
    return e.current.memoizedState.isDehydrated && (or(e, t).flags |= 256), e = Eo(e, t), e !== 2 && (t = zt, zt = n, t !== null && fs(t)), e;
  }
  function fs(e) {
    zt === null ? zt = e : zt.push.apply(zt, e);
  }
  function id(e) {
    for (var t = e; ; ) {
      if (t.flags & 16384) {
        var n = t.updateQueue;
        if (n !== null && (n = n.stores, n !== null)) for (var r = 0; r < n.length; r++) {
          var l = n[r], o = l.getSnapshot;
          l = l.value;
          try {
            if (!nn(o(), l)) return !1;
          } catch {
            return !1;
          }
        }
      }
      if (n = t.child, t.subtreeFlags & 16384 && n !== null) n.return = t, t = n;
      else {
        if (t === e) break;
        for (; t.sibling === null; ) {
          if (t.return === null || t.return === e) return !0;
          t = t.return;
        }
        t.sibling.return = t.return, t = t.sibling;
      }
    }
    return !0;
  }
  function Hn(e, t) {
    for (t &= ~is, t &= ~go, e.suspendedLanes |= t, e.pingedLanes &= ~t, e = e.expirationTimes; 0 < t; ) {
      var n = 31 - tn(t), r = 1 << n;
      e[n] = -1, t &= ~r;
    }
  }
  function Ka(e) {
    if ((He & 6) !== 0) throw Error(a(327));
    Lr();
    var t = Ml(e, 0);
    if ((t & 1) === 0) return Dt(e, it()), null;
    var n = Eo(e, t);
    if (e.tag !== 0 && n === 2) {
      var r = Vo(e);
      r !== 0 && (t = r, n = cs(e, r));
    }
    if (n === 1) throw n = vl, or(e, 0), Hn(e, t), Dt(e, it()), n;
    if (n === 6) throw Error(a(345));
    return e.finishedWork = e.current.alternate, e.finishedLanes = t, ir(e, zt, _n), Dt(e, it()), null;
  }
  function ds(e, t) {
    var n = He;
    He |= 1;
    try {
      return e(t);
    } finally {
      He = n, He === 0 && (jr = it() + 500, Xl && zn());
    }
  }
  function lr(e) {
    Un !== null && Un.tag === 0 && (He & 6) === 0 && Lr();
    var t = He;
    He |= 1;
    var n = Zt.transition, r = Ge;
    try {
      if (Zt.transition = null, Ge = 1, e) return e();
    } finally {
      Ge = r, Zt.transition = n, He = t, (He & 6) === 0 && zn();
    }
  }
  function ps() {
    Bt = Mr.current, be(Mr);
  }
  function or(e, t) {
    e.finishedWork = null, e.finishedLanes = 0;
    var n = e.timeoutHandle;
    if (n !== -1 && (e.timeoutHandle = -1, Df(n)), ut !== null) for (n = ut.return; n !== null; ) {
      var r = n;
      switch (Si(r), r.tag) {
        case 1:
          r = r.type.childContextTypes, r != null && Yl();
          break;
        case 3:
          Pr(), be(Lt), be(wt), zi();
          break;
        case 5:
          Fi(r);
          break;
        case 4:
          Pr();
          break;
        case 13:
          be(rt);
          break;
        case 19:
          be(rt);
          break;
        case 10:
          Ni(r.type._context);
          break;
        case 22:
        case 23:
          ps();
      }
      n = n.return;
    }
    if (pt = e, ut = e = Vn(e.current, null), xt = Bt = t, ft = 0, vl = null, is = go = rr = 0, zt = gl = null, er !== null) {
      for (t = 0; t < er.length; t++) if (n = er[t], r = n.interleaved, r !== null) {
        n.interleaved = null;
        var l = r.next, o = n.pending;
        if (o !== null) {
          var i = o.next;
          o.next = l, r.next = i;
        }
        n.pending = r;
      }
      er = null;
    }
    return e;
  }
  function Ya(e, t) {
    do {
      var n = ut;
      try {
        if (Pi(), oo.current = ao, io) {
          for (var r = lt.memoizedState; r !== null; ) {
            var l = r.queue;
            l !== null && (l.pending = null), r = r.next;
          }
          io = !1;
        }
        if (nr = 0, dt = ct = lt = null, cl = !1, fl = 0, os.current = null, n === null || n.return === null) {
          ft = 1, vl = t, ut = null;
          break;
        }
        e: {
          var o = e, i = n.return, s = n, f = t;
          if (t = xt, s.flags |= 32768, f !== null && typeof f == "object" && typeof f.then == "function") {
            var y = f, M = s, A = M.tag;
            if ((M.mode & 1) === 0 && (A === 0 || A === 11 || A === 15)) {
              var N = M.alternate;
              N ? (M.updateQueue = N.updateQueue, M.memoizedState = N.memoizedState, M.lanes = N.lanes) : (M.updateQueue = null, M.memoizedState = null);
            }
            var Q = ya(i);
            if (Q !== null) {
              Q.flags &= -257, xa(Q, i, s, o, t), Q.mode & 1 && ga(o, y, t), t = Q, f = y;
              var q = t.updateQueue;
              if (q === null) {
                var b = /* @__PURE__ */ new Set();
                b.add(f), t.updateQueue = b;
              } else q.add(f);
              break e;
            } else {
              if ((t & 1) === 0) {
                ga(o, y, t), hs();
                break e;
              }
              f = Error(a(426));
            }
          } else if (et && s.mode & 1) {
            var st = ya(i);
            if (st !== null) {
              (st.flags & 65536) === 0 && (st.flags |= 256), xa(st, i, s, o, t), Ci(Nr(f, s));
              break e;
            }
          }
          o = f = Nr(f, s), ft !== 4 && (ft = 2), gl === null ? gl = [o] : gl.push(o), o = i;
          do {
            switch (o.tag) {
              case 3:
                o.flags |= 65536, t &= -t, o.lanes |= t;
                var m = ma(o, f, t);
                Hu(o, m);
                break e;
              case 1:
                s = f;
                var h = o.type, v = o.stateNode;
                if ((o.flags & 128) === 0 && (typeof h.getDerivedStateFromError == "function" || v !== null && typeof v.componentDidCatch == "function" && ($n === null || !$n.has(v)))) {
                  o.flags |= 65536, t &= -t, o.lanes |= t;
                  var O = va(o, s, t);
                  Hu(o, O);
                  break e;
                }
            }
            o = o.return;
          } while (o !== null);
        }
        qa(n);
      } catch (te) {
        t = te, ut === n && n !== null && (ut = n = n.return);
        continue;
      }
      break;
    } while (!0);
  }
  function Ga() {
    var e = vo.current;
    return vo.current = ao, e === null ? ao : e;
  }
  function hs() {
    (ft === 0 || ft === 3 || ft === 2) && (ft = 4), pt === null || (rr & 268435455) === 0 && (go & 268435455) === 0 || Hn(pt, xt);
  }
  function Eo(e, t) {
    var n = He;
    He |= 2;
    var r = Ga();
    (pt !== e || xt !== t) && (_n = null, or(e, t));
    do
      try {
        sd();
        break;
      } catch (l) {
        Ya(e, l);
      }
    while (!0);
    if (Pi(), He = n, vo.current = r, ut !== null) throw Error(a(261));
    return pt = null, xt = 0, ft;
  }
  function sd() {
    for (; ut !== null; ) Xa(ut);
  }
  function ud() {
    for (; ut !== null && !Cl(); ) Xa(ut);
  }
  function Xa(e) {
    var t = ba(e.alternate, e, Bt);
    e.memoizedProps = e.pendingProps, t === null ? qa(e) : ut = t, os.current = null;
  }
  function qa(e) {
    var t = e;
    do {
      var n = t.alternate;
      if (e = t.return, (t.flags & 32768) === 0) {
        if (n = ed(n, t, Bt), n !== null) {
          ut = n;
          return;
        }
      } else {
        if (n = td(n, t), n !== null) {
          n.flags &= 32767, ut = n;
          return;
        }
        if (e !== null) e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null;
        else {
          ft = 6, ut = null;
          return;
        }
      }
      if (t = t.sibling, t !== null) {
        ut = t;
        return;
      }
      ut = t = e;
    } while (t !== null);
    ft === 0 && (ft = 5);
  }
  function ir(e, t, n) {
    var r = Ge, l = Zt.transition;
    try {
      Zt.transition = null, Ge = 1, ad(e, t, n, r);
    } finally {
      Zt.transition = l, Ge = r;
    }
    return null;
  }
  function ad(e, t, n, r) {
    do
      Lr();
    while (Un !== null);
    if ((He & 6) !== 0) throw Error(a(327));
    n = e.finishedWork;
    var l = e.finishedLanes;
    if (n === null) return null;
    if (e.finishedWork = null, e.finishedLanes = 0, n === e.current) throw Error(a(177));
    e.callbackNode = null, e.callbackPriority = 0;
    var o = n.lanes | n.childLanes;
    if (Hc(e, o), e === pt && (ut = pt = null, xt = 0), (n.subtreeFlags & 2064) === 0 && (n.flags & 2064) === 0 || xo || (xo = !0, ec(Rl, function() {
      return Lr(), null;
    })), o = (n.flags & 15990) !== 0, (n.subtreeFlags & 15990) !== 0 || o) {
      o = Zt.transition, Zt.transition = null;
      var i = Ge;
      Ge = 1;
      var s = He;
      He |= 4, os.current = null, rd(e, n), Ua(n, e), Tf(hi), Fl = !!pi, hi = pi = null, e.current = n, ld(n), Fc(), He = s, Ge = i, Zt.transition = o;
    } else e.current = n;
    if (xo && (xo = !1, Un = e, wo = l), o = e.pendingLanes, o === 0 && ($n = null), Dc(n.stateNode), Dt(e, it()), t !== null) for (r = e.onRecoverableError, n = 0; n < t.length; n++) l = t[n], r(l.value, { componentStack: l.stack, digest: l.digest });
    if (yo) throw yo = !1, e = us, us = null, e;
    return (wo & 1) !== 0 && e.tag !== 0 && Lr(), o = e.pendingLanes, (o & 1) !== 0 ? e === as ? yl++ : (yl = 0, as = e) : yl = 0, zn(), null;
  }
  function Lr() {
    if (Un !== null) {
      var e = Os(wo), t = Zt.transition, n = Ge;
      try {
        if (Zt.transition = null, Ge = 16 > e ? 16 : e, Un === null) var r = !1;
        else {
          if (e = Un, Un = null, wo = 0, (He & 6) !== 0) throw Error(a(331));
          var l = He;
          for (He |= 4, X = e.current; X !== null; ) {
            var o = X, i = o.child;
            if ((X.flags & 16) !== 0) {
              var s = o.deletions;
              if (s !== null) {
                for (var f = 0; f < s.length; f++) {
                  var y = s[f];
                  for (X = y; X !== null; ) {
                    var M = X;
                    switch (M.tag) {
                      case 0:
                      case 11:
                      case 15:
                        ml(8, M, o);
                    }
                    var A = M.child;
                    if (A !== null) A.return = M, X = A;
                    else for (; X !== null; ) {
                      M = X;
                      var N = M.sibling, Q = M.return;
                      if (za(M), M === y) {
                        X = null;
                        break;
                      }
                      if (N !== null) {
                        N.return = Q, X = N;
                        break;
                      }
                      X = Q;
                    }
                  }
                }
                var q = o.alternate;
                if (q !== null) {
                  var b = q.child;
                  if (b !== null) {
                    q.child = null;
                    do {
                      var st = b.sibling;
                      b.sibling = null, b = st;
                    } while (b !== null);
                  }
                }
                X = o;
              }
            }
            if ((o.subtreeFlags & 2064) !== 0 && i !== null) i.return = o, X = i;
            else e: for (; X !== null; ) {
              if (o = X, (o.flags & 2048) !== 0) switch (o.tag) {
                case 0:
                case 11:
                case 15:
                  ml(9, o, o.return);
              }
              var m = o.sibling;
              if (m !== null) {
                m.return = o.return, X = m;
                break e;
              }
              X = o.return;
            }
          }
          var h = e.current;
          for (X = h; X !== null; ) {
            i = X;
            var v = i.child;
            if ((i.subtreeFlags & 2064) !== 0 && v !== null) v.return = i, X = v;
            else e: for (i = h; X !== null; ) {
              if (s = X, (s.flags & 2048) !== 0) try {
                switch (s.tag) {
                  case 0:
                  case 11:
                  case 15:
                    mo(9, s);
                }
              } catch (te) {
                ot(s, s.return, te);
              }
              if (s === i) {
                X = null;
                break e;
              }
              var O = s.sibling;
              if (O !== null) {
                O.return = s.return, X = O;
                break e;
              }
              X = s.return;
            }
          }
          if (He = l, zn(), cn && typeof cn.onPostCommitFiberRoot == "function") try {
            cn.onPostCommitFiberRoot(Pl, e);
          } catch {
          }
          r = !0;
        }
        return r;
      } finally {
        Ge = n, Zt.transition = t;
      }
    }
    return !1;
  }
  function Za(e, t, n) {
    t = Nr(n, t), t = ma(e, t, 1), e = In(e, t, 1), t = Pt(), e !== null && (Hr(e, 1, t), Dt(e, t));
  }
  function ot(e, t, n) {
    if (e.tag === 3) Za(e, e, n);
    else for (; t !== null; ) {
      if (t.tag === 3) {
        Za(t, e, n);
        break;
      } else if (t.tag === 1) {
        var r = t.stateNode;
        if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && ($n === null || !$n.has(r))) {
          e = Nr(n, e), e = va(t, e, 1), t = In(t, e, 1), e = Pt(), t !== null && (Hr(t, 1, e), Dt(t, e));
          break;
        }
      }
      t = t.return;
    }
  }
  function cd(e, t, n) {
    var r = e.pingCache;
    r !== null && r.delete(t), t = Pt(), e.pingedLanes |= e.suspendedLanes & n, pt === e && (xt & n) === n && (ft === 4 || ft === 3 && (xt & 130023424) === xt && 500 > it() - ss ? or(e, 0) : is |= n), Dt(e, t);
  }
  function Ja(e, t) {
    t === 0 && ((e.mode & 1) === 0 ? t = 1 : (t = Tl, Tl <<= 1, (Tl & 130023424) === 0 && (Tl = 4194304)));
    var n = Pt();
    e = kn(e, t), e !== null && (Hr(e, t, n), Dt(e, n));
  }
  function fd(e) {
    var t = e.memoizedState, n = 0;
    t !== null && (n = t.retryLane), Ja(e, n);
  }
  function dd(e, t) {
    var n = 0;
    switch (e.tag) {
      case 13:
        var r = e.stateNode, l = e.memoizedState;
        l !== null && (n = l.retryLane);
        break;
      case 19:
        r = e.stateNode;
        break;
      default:
        throw Error(a(314));
    }
    r !== null && r.delete(t), Ja(e, n);
  }
  var ba;
  ba = function(e, t, n) {
    if (e !== null) if (e.memoizedProps !== t.pendingProps || Lt.current) At = !0;
    else {
      if ((e.lanes & n) === 0 && (t.flags & 128) === 0) return At = !1, bf(e, t, n);
      At = (e.flags & 131072) !== 0;
    }
    else At = !1, et && (t.flags & 1048576) !== 0 && Lu(t, Zl, t.index);
    switch (t.lanes = 0, t.tag) {
      case 2:
        var r = t.type;
        po(e, t), e = t.pendingProps;
        var l = wr(t, wt.current);
        Rr(t, n), l = Oi(null, t, r, e, l, n);
        var o = $i();
        return t.flags |= 1, typeof l == "object" && l !== null && typeof l.render == "function" && l.$$typeof === void 0 ? (t.tag = 1, t.memoizedState = null, t.updateQueue = null, Ft(r) ? (o = !0, Gl(t)) : o = !1, t.memoizedState = l.state !== null && l.state !== void 0 ? l.state : null, ji(t), l.updater = co, t.stateNode = l, l._reactInternals = t, Qi(t, r, e, n), t = Xi(null, t, r, !0, o, n)) : (t.tag = 0, et && o && ki(t), Rt(null, t, l, n), t = t.child), t;
      case 16:
        r = t.elementType;
        e: {
          switch (po(e, t), e = t.pendingProps, l = r._init, r = l(r._payload), t.type = r, l = t.tag = hd(r), e = ln(r, e), l) {
            case 0:
              t = Gi(null, t, r, e, n);
              break e;
            case 1:
              t = Ca(null, t, r, e, n);
              break e;
            case 11:
              t = wa(null, t, r, e, n);
              break e;
            case 14:
              t = ka(null, t, r, ln(r.type, e), n);
              break e;
          }
          throw Error(a(
            306,
            r,
            ""
          ));
        }
        return t;
      case 0:
        return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : ln(r, l), Gi(e, t, r, l, n);
      case 1:
        return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : ln(r, l), Ca(e, t, r, l, n);
      case 3:
        e: {
          if (Ra(t), e === null) throw Error(a(387));
          r = t.pendingProps, o = t.memoizedState, l = o.element, Bu(e, t), ro(t, r, null, n);
          var i = t.memoizedState;
          if (r = i.element, o.isDehydrated) if (o = { element: r, isDehydrated: !1, cache: i.cache, pendingSuspenseBoundaries: i.pendingSuspenseBoundaries, transitions: i.transitions }, t.updateQueue.baseState = o, t.memoizedState = o, t.flags & 256) {
            l = Nr(Error(a(423)), t), t = Pa(e, t, r, n, l);
            break e;
          } else if (r !== l) {
            l = Nr(Error(a(424)), t), t = Pa(e, t, r, n, l);
            break e;
          } else for (Ut = Ln(t.stateNode.containerInfo.firstChild), $t = t, et = !0, rn = null, n = $u(t, null, r, n), t.child = n; n; ) n.flags = n.flags & -3 | 4096, n = n.sibling;
          else {
            if (Er(), r === l) {
              t = En(e, t, n);
              break e;
            }
            Rt(e, t, r, n);
          }
          t = t.child;
        }
        return t;
      case 5:
        return Wu(t), e === null && _i(t), r = t.type, l = t.pendingProps, o = e !== null ? e.memoizedProps : null, i = l.children, mi(r, l) ? i = null : o !== null && mi(r, o) && (t.flags |= 32), _a(e, t), Rt(e, t, i, n), t.child;
      case 6:
        return e === null && _i(t), null;
      case 13:
        return Na(e, t, n);
      case 4:
        return Li(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = _r(t, null, r, n) : Rt(e, t, r, n), t.child;
      case 11:
        return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : ln(r, l), wa(e, t, r, l, n);
      case 7:
        return Rt(e, t, t.pendingProps, n), t.child;
      case 8:
        return Rt(e, t, t.pendingProps.children, n), t.child;
      case 12:
        return Rt(e, t, t.pendingProps.children, n), t.child;
      case 10:
        e: {
          if (r = t.type._context, l = t.pendingProps, o = t.memoizedProps, i = l.value, Ze(eo, r._currentValue), r._currentValue = i, o !== null) if (nn(o.value, i)) {
            if (o.children === l.children && !Lt.current) {
              t = En(e, t, n);
              break e;
            }
          } else for (o = t.child, o !== null && (o.return = t); o !== null; ) {
            var s = o.dependencies;
            if (s !== null) {
              i = o.child;
              for (var f = s.firstContext; f !== null; ) {
                if (f.context === r) {
                  if (o.tag === 1) {
                    f = Sn(-1, n & -n), f.tag = 2;
                    var y = o.updateQueue;
                    if (y !== null) {
                      y = y.shared;
                      var M = y.pending;
                      M === null ? f.next = f : (f.next = M.next, M.next = f), y.pending = f;
                    }
                  }
                  o.lanes |= n, f = o.alternate, f !== null && (f.lanes |= n), Ti(
                    o.return,
                    n,
                    t
                  ), s.lanes |= n;
                  break;
                }
                f = f.next;
              }
            } else if (o.tag === 10) i = o.type === t.type ? null : o.child;
            else if (o.tag === 18) {
              if (i = o.return, i === null) throw Error(a(341));
              i.lanes |= n, s = i.alternate, s !== null && (s.lanes |= n), Ti(i, n, t), i = o.sibling;
            } else i = o.child;
            if (i !== null) i.return = o;
            else for (i = o; i !== null; ) {
              if (i === t) {
                i = null;
                break;
              }
              if (o = i.sibling, o !== null) {
                o.return = i.return, i = o;
                break;
              }
              i = i.return;
            }
            o = i;
          }
          Rt(e, t, l.children, n), t = t.child;
        }
        return t;
      case 9:
        return l = t.type, r = t.pendingProps.children, Rr(t, n), l = Xt(l), r = r(l), t.flags |= 1, Rt(e, t, r, n), t.child;
      case 14:
        return r = t.type, l = ln(r, t.pendingProps), l = ln(r.type, l), ka(e, t, r, l, n);
      case 15:
        return Sa(e, t, t.type, t.pendingProps, n);
      case 17:
        return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : ln(r, l), po(e, t), t.tag = 1, Ft(r) ? (e = !0, Gl(t)) : e = !1, Rr(t, n), pa(t, r, l), Qi(t, r, l, n), Xi(null, t, r, !0, e, n);
      case 19:
        return Ma(e, t, n);
      case 22:
        return Ea(e, t, n);
    }
    throw Error(a(156, t.tag));
  };
  function ec(e, t) {
    return $r(e, t);
  }
  function pd(e, t, n, r) {
    this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function Jt(e, t, n, r) {
    return new pd(e, t, n, r);
  }
  function ms(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function hd(e) {
    if (typeof e == "function") return ms(e) ? 1 : 0;
    if (e != null) {
      if (e = e.$$typeof, e === Pe) return 11;
      if (e === c) return 14;
    }
    return 2;
  }
  function Vn(e, t) {
    var n = e.alternate;
    return n === null ? (n = Jt(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 14680064, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n;
  }
  function _o(e, t, n, r, l, o) {
    var i = 2;
    if (r = e, typeof e == "function") ms(e) && (i = 1);
    else if (typeof e == "string") i = 5;
    else e: switch (e) {
      case V:
        return sr(n.children, l, o, t);
      case ge:
        i = 8, l |= 8;
        break;
      case Fe:
        return e = Jt(12, n, t, l | 2), e.elementType = Fe, e.lanes = o, e;
      case le:
        return e = Jt(13, n, t, l), e.elementType = le, e.lanes = o, e;
      case Ne:
        return e = Jt(19, n, t, l), e.elementType = Ne, e.lanes = o, e;
      case ie:
        return Co(n, l, o, t);
      default:
        if (typeof e == "object" && e !== null) switch (e.$$typeof) {
          case he:
            i = 10;
            break e;
          case Be:
            i = 9;
            break e;
          case Pe:
            i = 11;
            break e;
          case c:
            i = 14;
            break e;
          case ye:
            i = 16, r = null;
            break e;
        }
        throw Error(a(130, e == null ? e : typeof e, ""));
    }
    return t = Jt(i, n, t, l), t.elementType = e, t.type = r, t.lanes = o, t;
  }
  function sr(e, t, n, r) {
    return e = Jt(7, e, r, t), e.lanes = n, e;
  }
  function Co(e, t, n, r) {
    return e = Jt(22, e, r, t), e.elementType = ie, e.lanes = n, e.stateNode = { isHidden: !1 }, e;
  }
  function vs(e, t, n) {
    return e = Jt(6, e, null, t), e.lanes = n, e;
  }
  function gs(e, t, n) {
    return t = Jt(4, e.children !== null ? e.children : [], e.key, t), t.lanes = n, t.stateNode = { containerInfo: e.containerInfo, pendingChildren: null, implementation: e.implementation }, t;
  }
  function md(e, t, n, r, l) {
    this.tag = t, this.containerInfo = e, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = Wo(0), this.expirationTimes = Wo(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Wo(0), this.identifierPrefix = r, this.onRecoverableError = l, this.mutableSourceEagerHydrationData = null;
  }
  function ys(e, t, n, r, l, o, i, s, f) {
    return e = new md(e, t, n, s, f), t === 1 ? (t = 1, o === !0 && (t |= 8)) : t = 0, o = Jt(3, null, null, t), e.current = o, o.stateNode = e, o.memoizedState = { element: r, isDehydrated: n, cache: null, transitions: null, pendingSuspenseBoundaries: null }, ji(o), e;
  }
  function vd(e, t, n) {
    var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return { $$typeof: x, key: r == null ? null : "" + r, children: e, containerInfo: t, implementation: n };
  }
  function tc(e) {
    if (!e) return An;
    e = e._reactInternals;
    e: {
      if (Ct(e) !== e || e.tag !== 1) throw Error(a(170));
      var t = e;
      do {
        switch (t.tag) {
          case 3:
            t = t.stateNode.context;
            break e;
          case 1:
            if (Ft(t.type)) {
              t = t.stateNode.__reactInternalMemoizedMergedChildContext;
              break e;
            }
        }
        t = t.return;
      } while (t !== null);
      throw Error(a(171));
    }
    if (e.tag === 1) {
      var n = e.type;
      if (Ft(n)) return Tu(e, n, t);
    }
    return t;
  }
  function nc(e, t, n, r, l, o, i, s, f) {
    return e = ys(n, r, !0, e, l, o, i, s, f), e.context = tc(null), n = e.current, r = Pt(), l = Bn(n), o = Sn(r, l), o.callback = t ?? null, In(n, o, l), e.current.lanes = l, Hr(e, l, r), Dt(e, r), e;
  }
  function Ro(e, t, n, r) {
    var l = t.current, o = Pt(), i = Bn(l);
    return n = tc(n), t.context === null ? t.context = n : t.pendingContext = n, t = Sn(o, i), t.payload = { element: e }, r = r === void 0 ? null : r, r !== null && (t.callback = r), e = In(l, t, i), e !== null && (un(e, l, i, o), no(e, l, i)), i;
  }
  function Po(e) {
    if (e = e.current, !e.child) return null;
    switch (e.child.tag) {
      case 5:
        return e.child.stateNode;
      default:
        return e.child.stateNode;
    }
  }
  function rc(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var n = e.retryLane;
      e.retryLane = n !== 0 && n < t ? n : t;
    }
  }
  function xs(e, t) {
    rc(e, t), (e = e.alternate) && rc(e, t);
  }
  function gd() {
    return null;
  }
  var lc = typeof reportError == "function" ? reportError : function(e) {
    console.error(e);
  };
  function ws(e) {
    this._internalRoot = e;
  }
  No.prototype.render = ws.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(a(409));
    Ro(e, t, null, null);
  }, No.prototype.unmount = ws.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      lr(function() {
        Ro(null, e, null, null);
      }), t[gn] = null;
    }
  };
  function No(e) {
    this._internalRoot = e;
  }
  No.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = Bs();
      e = { blockedOn: null, target: e, priority: t };
      for (var n = 0; n < Tn.length && t !== 0 && t < Tn[n].priority; n++) ;
      Tn.splice(n, 0, e), n === 0 && Ws(e);
    }
  };
  function ks(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
  }
  function To(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "));
  }
  function oc() {
  }
  function yd(e, t, n, r, l) {
    if (l) {
      if (typeof r == "function") {
        var o = r;
        r = function() {
          var y = Po(i);
          o.call(y);
        };
      }
      var i = nc(t, r, e, 0, null, !1, !1, "", oc);
      return e._reactRootContainer = i, e[gn] = i.current, nl(e.nodeType === 8 ? e.parentNode : e), lr(), i;
    }
    for (; l = e.lastChild; ) e.removeChild(l);
    if (typeof r == "function") {
      var s = r;
      r = function() {
        var y = Po(f);
        s.call(y);
      };
    }
    var f = ys(e, 0, !1, null, null, !1, !1, "", oc);
    return e._reactRootContainer = f, e[gn] = f.current, nl(e.nodeType === 8 ? e.parentNode : e), lr(function() {
      Ro(t, f, n, r);
    }), f;
  }
  function Mo(e, t, n, r, l) {
    var o = n._reactRootContainer;
    if (o) {
      var i = o;
      if (typeof l == "function") {
        var s = l;
        l = function() {
          var f = Po(i);
          s.call(f);
        };
      }
      Ro(t, i, e, l);
    } else i = yd(n, t, e, l, r);
    return Po(i);
  }
  $s = function(e) {
    switch (e.tag) {
      case 3:
        var t = e.stateNode;
        if (t.current.memoizedState.isDehydrated) {
          var n = Br(t.pendingLanes);
          n !== 0 && (Qo(t, n | 1), Dt(t, it()), (He & 6) === 0 && (jr = it() + 500, zn()));
        }
        break;
      case 13:
        lr(function() {
          var r = kn(e, 1);
          if (r !== null) {
            var l = Pt();
            un(r, e, 1, l);
          }
        }), xs(e, 1);
    }
  }, Ko = function(e) {
    if (e.tag === 13) {
      var t = kn(e, 134217728);
      if (t !== null) {
        var n = Pt();
        un(t, e, 134217728, n);
      }
      xs(e, 134217728);
    }
  }, Us = function(e) {
    if (e.tag === 13) {
      var t = Bn(e), n = kn(e, t);
      if (n !== null) {
        var r = Pt();
        un(n, e, t, r);
      }
      xs(e, t);
    }
  }, Bs = function() {
    return Ge;
  }, Hs = function(e, t) {
    var n = Ge;
    try {
      return Ge = e, t();
    } finally {
      Ge = n;
    }
  }, Tt = function(e, t, n) {
    switch (t) {
      case "input":
        if (Ae(e, n), t = n.name, n.type === "radio" && t != null) {
          for (n = e; n.parentNode; ) n = n.parentNode;
          for (n = n.querySelectorAll("input[name=" + JSON.stringify("" + t) + '][type="radio"]'), t = 0; t < n.length; t++) {
            var r = n[t];
            if (r !== e && r.form === e.form) {
              var l = Kl(r);
              if (!l) throw Error(a(90));
              Ee(r), Ae(r, l);
            }
          }
        }
        break;
      case "textarea":
        ee(e, n);
        break;
      case "select":
        t = n.value, t != null && U(e, !!n.multiple, t, !1);
    }
  }, Me = ds, vt = lr;
  var xd = { usingClientEntryPoint: !1, Events: [ol, yr, Kl, Ar, $e, ds] }, xl = { findFiberByHostInstance: qn, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }, wd = { bundleType: xl.bundleType, version: xl.version, rendererPackageName: xl.rendererPackageName, rendererConfig: xl.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: re.ReactCurrentDispatcher, findHostInstanceByFiber: function(e) {
    return e = Xn(e), e === null ? null : e.stateNode;
  }, findFiberByHostInstance: xl.findFiberByHostInstance || gd, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var jo = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!jo.isDisabled && jo.supportsFiber) try {
      Pl = jo.inject(wd), cn = jo;
    } catch {
    }
  }
  return It.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = xd, It.createPortal = function(e, t) {
    var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!ks(t)) throw Error(a(200));
    return vd(e, t, null, n);
  }, It.createRoot = function(e, t) {
    if (!ks(e)) throw Error(a(299));
    var n = !1, r = "", l = lc;
    return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onRecoverableError !== void 0 && (l = t.onRecoverableError)), t = ys(e, 1, !1, null, null, n, !1, r, l), e[gn] = t.current, nl(e.nodeType === 8 ? e.parentNode : e), new ws(t);
  }, It.findDOMNode = function(e) {
    if (e == null) return null;
    if (e.nodeType === 1) return e;
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(a(188)) : (e = Object.keys(e).join(","), Error(a(268, e)));
    return e = Xn(t), e = e === null ? null : e.stateNode, e;
  }, It.flushSync = function(e) {
    return lr(e);
  }, It.hydrate = function(e, t, n) {
    if (!To(t)) throw Error(a(200));
    return Mo(null, e, t, !0, n);
  }, It.hydrateRoot = function(e, t, n) {
    if (!ks(e)) throw Error(a(405));
    var r = n != null && n.hydratedSources || null, l = !1, o = "", i = lc;
    if (n != null && (n.unstable_strictMode === !0 && (l = !0), n.identifierPrefix !== void 0 && (o = n.identifierPrefix), n.onRecoverableError !== void 0 && (i = n.onRecoverableError)), t = nc(t, null, e, 1, n ?? null, l, !1, o, i), e[gn] = t.current, nl(e), r) for (e = 0; e < r.length; e++) n = r[e], l = n._getVersion, l = l(n._source), t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [n, l] : t.mutableSourceEagerHydrationData.push(
      n,
      l
    );
    return new No(t);
  }, It.render = function(e, t, n) {
    if (!To(t)) throw Error(a(200));
    return Mo(null, e, t, !1, n);
  }, It.unmountComponentAtNode = function(e) {
    if (!To(e)) throw Error(a(40));
    return e._reactRootContainer ? (lr(function() {
      Mo(null, null, e, !1, function() {
        e._reactRootContainer = null, e[gn] = null;
      });
    }), !0) : !1;
  }, It.unstable_batchedUpdates = ds, It.unstable_renderSubtreeIntoContainer = function(e, t, n, r) {
    if (!To(n)) throw Error(a(200));
    if (e == null || e._reactInternals === void 0) throw Error(a(38));
    return Mo(e, t, n, !1, r);
  }, It.version = "18.3.1-next-f1338f8080-20240426", It;
}
var pc;
function Rc() {
  if (pc) return _s.exports;
  pc = 1;
  function d() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(d);
      } catch (C) {
        console.error(C);
      }
  }
  return d(), _s.exports = Pd(), _s.exports;
}
var hc;
function Nd() {
  if (hc) return Lo;
  hc = 1;
  var d = Rc();
  return Lo.createRoot = d.createRoot, Lo.hydrateRoot = d.hydrateRoot, Lo;
}
var Td = Nd(), ar = Rc();
const mc = {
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
}, Md = "card-nav", jd = "card-nav__panel", Ld = "card-nav__rim", Fd = "card-nav__bar", Ad = "card-nav__menu", zd = "card-nav__burger", Dd = "card-nav__line card-nav__line--top", Id = "card-nav__line card-nav__line--bottom", Od = "card-nav__menu-label", $d = "card-nav__word card-nav__word--open", Ud = "card-nav__word card-nav__word--close", Bd = "card-nav__logo", Hd = "card-nav__cta", Vd = "card-nav__cta card-nav__cta--wide", Wd = "card-nav__content", Qd = "card-nav__cards", Kd = "card-nav__card", Yd = "card-nav__card-head", Gd = "card-nav__label", Xd = "card-nav__description", qd = "card-nav__links", Zd = "card-nav__link", Jd = "card-nav__arrow", bd = "card-nav__arrow-icon card-nav__arrow-icon--out", ep = "card-nav__arrow-icon card-nav__arrow-icon--in", tp = [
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
], np = 560, vc = "cubic-bezier(0.22, 1, 0.36, 1)", kl = (d, C, a) => Math.min(a, Math.max(C, d)), rp = (d) => 1 - (1 - d) ** 3, lp = (d) => {
  const C = String(d || "").trim().replace("#", "");
  if (!/^([0-9a-f]{3}|[0-9a-f]{6})$/i.test(C)) return null;
  const a = C.length === 3 ? C.split("").map((I) => I + I).join("") : C, H = (I) => {
    const $ = parseInt(a.slice(I, I + 2), 16) / 255;
    return $ <= 0.04045 ? $ / 12.92 : (($ + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * H(0) + 0.7152 * H(2) + 0.0722 * H(4) > 0.36 ? "#121016" : "#ffffff";
}, op = ({
  logo: d,
  logoAlt: C = "Logo",
  logoHref: a = "#",
  items: H = tp,
  cta: F,
  theme: I = "dark",
  surface: $ = "glass",
  openOn: K = "click",
  cardEffect: W = "rise",
  stagger: oe = 0.12,
  bounce: Re = 0.2,
  speed: ce = 1,
  cardHeight: ve = 176,
  maxWidth: ke = 800,
  accentColor: Ce,
  lowMotion: fe = !1,
  menuLabel: se = !0,
  intro: Le = !0,
  defaultOpen: Ie = !1,
  open: Ue,
  onOpenChange: re,
  linkComponent: g = "a",
  onLinkClick: x,
  ariaLabel: V = "Main",
  className: ge = "",
  style: Fe
}) => {
  const he = P.useId(), Be = P.useRef(null), Pe = P.useRef(null), le = P.useRef(null), Ne = P.useRef(null), c = P.useRef([]), ye = P.useRef(null), ie = P.useRef(0), R = P.useRef(null), L = P.useRef(Le), [T, p] = P.useState(Ie), [k, J] = P.useState(!1), [G, Y] = P.useState(Ie), Z = Ue !== void 0, E = !!F, _ = Z ? Ue : T, z = {
    open: _,
    cardEffect: W,
    stagger: kl(oe, 0, 0.3),
    bounce: kl(Re, 0, 1),
    speed: kl(ce, 0.2, 3)
  }, ue = P.useRef(z);
  ue.current = z;
  const B = mc[I] ?? mc.dark, Ee = {
    ...B,
    "--cn-max": `${ke}px`,
    "--cn-bar": "60px",
    "--cn-inset": "8px",
    "--cn-gap": "8px",
    "--cn-radius": "18px",
    "--cn-logo": "24px",
    "--cn-card": `${ve}px`
  };
  $ === "glass" && (Ee["--cn-blur"] = "blur(20px) saturate(1.6)"), $ === "solid" && (Ee["--cn-panel"] = B["--cn-solid"], Ee["--cn-blur"] = "none"), Ce && (Ee["--cn-cta"] = Ce, Ee["--cn-cta-ink"] = lp(Ce) || "#ffffff", Ee["--cn-cta-shadow"] = "inset 0 1px 0 rgba(255, 255, 255, 0.22), 0 6px 16px -6px rgba(0, 0, 0, 0.45)", Ee["--cn-cta-hover"] = "brightness(1.08)");
  const _e = (w) => {
    w !== _ && (Z || p(w), re == null || re(w));
  }, Ke = P.useRef(_e);
  Ke.current = _e, P.useEffect(() => {
    var me;
    const w = Pe.current, U = le.current;
    if (!w || !U) return;
    const D = fe || ((me = window.matchMedia) == null ? void 0 : me.call(window, "(prefers-reduced-motion: reduce)").matches), j = { p: ue.current.open ? 1 : 0, v: 0, height: U.offsetHeight, bar: 60 };
    let ee = 0, Te = 0;
    const Qe = () => {
      const we = ue.current;
      j.bar = parseFloat(getComputedStyle(w).getPropertyValue("--cn-bar")) || 60, w.style.height = `${j.bar + Math.max(0, j.p) * j.height}px`;
      const Ve = c.current.filter(Boolean), Ye = Ve.length, tt = Ye > 1 ? Math.min(we.stagger, 0.7 / (Ye - 1)) : 0, Nt = 1 - tt * (Ye - 1);
      Ve.forEach((qe, mt) => {
        const _t = kl((j.p - mt * tt) / Math.max(Nt, 0.05), 0, 1), nt = rp(_t);
        we.cardEffect === "unfold" ? (qe.style.transform = `translateY(${(1 - nt) * -10}px) rotateX(${(1 - nt) * -72}deg)`, qe.style.opacity = `${kl(_t * 1.8, 0, 1)}`, qe.style.filter = "") : we.cardEffect === "fade" ? (qe.style.transform = `translateY(${(1 - nt) * 6}px)`, qe.style.opacity = `${nt}`, qe.style.filter = nt < 0.999 ? `blur(${(1 - nt) * 6}px)` : "") : (qe.style.transform = `translateY(${(1 - nt) * 26}px) scale(${0.97 + 0.03 * nt})`, qe.style.opacity = `${nt}`, qe.style.filter = "");
      });
    }, De = (we) => {
      ee = 0;
      const Ve = ue.current, Ye = Te ? Math.min(0.05, (we - Te) / 1e3) : 1 / 60;
      Te = we;
      const tt = Ve.open ? 1 : 0;
      if (D)
        j.p = tt, j.v = 0;
      else {
        const qe = 160 * Ve.speed * Ve.speed, mt = Ve.open ? 1 - 0.68 * Ve.bounce : 1, _t = Math.ceil(Ye / (1 / 240)), nt = Ye / _t;
        for (let Tt = 0; Tt < _t; Tt++)
          j.v += (-qe * (j.p - tt) - 2 * mt * Math.sqrt(qe) * j.v) * nt, j.p += j.v * nt;
      }
      const Nt = Math.abs(j.p - tt) < 5e-4 && Math.abs(j.v) < 2e-3;
      Nt && (j.p = tt, j.v = 0), Qe(), Nt && tt === 0 && Y(!1), Nt || (ee = requestAnimationFrame(De));
    }, Xe = () => {
      ee || (Te = 0, ee = requestAnimationFrame(De));
    };
    ye.current = {
      wake: Xe,
      refresh: () => {
        j.height = U.offsetHeight, Qe();
      }
    }, Qe();
    const ne = new ResizeObserver(() => {
      j.height = U.offsetHeight, Qe();
    });
    return ne.observe(U), () => {
      cancelAnimationFrame(ee), ne.disconnect(), ye.current = null;
    };
  }, [H.length, E, k]), P.useLayoutEffect(() => {
    var w, U;
    _ && Y(!0), (w = ye.current) == null || w.refresh(), (U = ye.current) == null || U.wake();
  }, [_]), P.useEffect(() => {
    var w;
    (w = ye.current) == null || w.refresh();
  }), P.useLayoutEffect(() => {
    const w = Be.current;
    if (!w) return;
    const U = () => J(w.offsetWidth < np);
    U();
    const D = new ResizeObserver(U);
    return D.observe(w), () => D.disconnect();
  }, []), P.useEffect(() => {
    if (!_) return;
    const w = (D) => {
      var ee;
      const j = D.target;
      j instanceof Node && ((ee = Be.current) != null && ee.contains(j)) || Ke.current(!1);
    }, U = (D) => {
      var j;
      D.key === "Escape" && (Ke.current(!1), (j = Ne.current) == null || j.focus());
    };
    return document.addEventListener("pointerdown", w), document.addEventListener("keydown", U), () => {
      document.removeEventListener("pointerdown", w), document.removeEventListener("keydown", U);
    };
  }, [_]), P.useEffect(() => () => window.clearTimeout(ie.current), []), P.useLayoutEffect(() => {
    var Te;
    const w = Pe.current, U = R.current;
    if (!w || !U || !L.current || (L.current = !1, (Te = window.matchMedia) != null && Te.call(window, "(prefers-reduced-motion: reduce)").matches)) return;
    const D = w.offsetWidth, j = w.offsetHeight, ee = parseFloat(getComputedStyle(w).borderTopLeftRadius) || 18;
    w.animate(
      [
        { clipPath: `inset(0px ${Math.max(0, (D - j) / 2)}px round ${j / 2}px)`, opacity: 0 },
        { clipPath: `inset(0px 0px round ${ee}px)`, opacity: 1 }
      ],
      { duration: 820, easing: vc, fill: "backwards" }
    ), Array.from(U.children).forEach((Qe, De) => {
      Qe.animate(
        [
          { opacity: 0, transform: "translateY(8px)" },
          { opacity: 1, transform: "translateY(0)" }
        ],
        { duration: 560, delay: 220 + De * 70, easing: vc, fill: "backwards" }
      );
    });
  }, []);
  const ae = K === "hover", Se = (w) => {
    !ae || w.pointerType === "touch" || (window.clearTimeout(ie.current), _e(!0));
  }, Ae = (w) => {
    !ae || w.pointerType === "touch" || (window.clearTimeout(ie.current), ie.current = window.setTimeout(() => Ke.current(!1), 160));
  }, ze = (w, U, D) => w.href ? /* @__PURE__ */ u.jsx(g, { href: w.href, ...U, children: D }) : /* @__PURE__ */ u.jsx("button", { type: "button", ...U, children: D }), S = (w, U) => ze(
    w,
    {
      className: U ? Vd : Hd,
      tabIndex: U && !_ ? -1 : void 0,
      onClick: (D) => {
        var j;
        (j = w.onClick) == null || j.call(w, D), U && _e(!1);
      }
    },
    w.label
  );
  return /* @__PURE__ */ u.jsx(
    "div",
    {
      ref: Be,
      className: [Md, ge].filter(Boolean).join(" "),
      "data-open": _ ? "" : void 0,
      "data-shown": G || _ ? "" : void 0,
      "data-narrow": k ? "" : void 0,
      style: { ...Ee, ...Fe },
      onPointerEnter: Se,
      onPointerLeave: Ae,
      children: /* @__PURE__ */ u.jsxs("nav", { ref: Pe, className: jd, "aria-label": V, children: [
        /* @__PURE__ */ u.jsxs("div", { ref: R, className: Fd, children: [
          /* @__PURE__ */ u.jsxs(
            "button",
            {
              ref: Ne,
              type: "button",
              className: Ad,
              "data-icon-only": se ? void 0 : "",
              "aria-expanded": _,
              "aria-controls": he,
              "aria-label": _ ? "Close menu" : "Open menu",
              onClick: () => _e(!_),
              children: [
                /* @__PURE__ */ u.jsxs("span", { className: zd, "aria-hidden": "true", children: [
                  /* @__PURE__ */ u.jsx("span", { className: Dd }),
                  /* @__PURE__ */ u.jsx("span", { className: Id })
                ] }),
                se && /* @__PURE__ */ u.jsxs("span", { className: Od, children: [
                  /* @__PURE__ */ u.jsx("span", { className: $d, "aria-hidden": _, children: "Menu" }),
                  /* @__PURE__ */ u.jsx("span", { className: Ud, "aria-hidden": !_, children: "Close" })
                ] })
              ]
            }
          ),
          d && /* @__PURE__ */ u.jsx(g, { href: a, className: Bd, "aria-label": C, children: typeof d == "string" ? /* @__PURE__ */ u.jsx("img", { src: d, alt: "", draggable: !1 }) : d }),
          F && !k && S(F, !1)
        ] }),
        /* @__PURE__ */ u.jsxs("div", { ref: le, id: he, className: Wd, "aria-hidden": !_, children: [
          /* @__PURE__ */ u.jsx("div", { className: Qd, children: H.map((w, U) => /* @__PURE__ */ u.jsxs(
            "div",
            {
              ref: (D) => {
                c.current[U] = D;
              },
              className: Kd,
              "data-tinted": w.bgColor ? "" : void 0,
              style: w.bgColor ? { background: w.bgColor, color: w.textColor } : void 0,
              children: [
                /* @__PURE__ */ u.jsxs("div", { className: Yd, children: [
                  /* @__PURE__ */ u.jsx("span", { className: Gd, children: w.label }),
                  w.description && /* @__PURE__ */ u.jsx("p", { className: Xd, children: w.description })
                ] }),
                /* @__PURE__ */ u.jsx("ul", { className: qd, children: (w.links ?? []).map((D, j) => /* @__PURE__ */ u.jsx("li", { children: ze(
                  D,
                  {
                    className: Zd,
                    "aria-label": D.ariaLabel,
                    tabIndex: _ ? void 0 : -1,
                    onClick: (ee) => {
                      x == null || x(D, w, ee), _e(!1);
                    }
                  },
                  /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
                    /* @__PURE__ */ u.jsxs("span", { className: Jd, "aria-hidden": "true", children: [
                      /* @__PURE__ */ u.jsx("svg", { className: bd, width: "14", height: "14", viewBox: "0 0 16 16", fill: "none", stroke: "currentColor", children: /* @__PURE__ */ u.jsx("path", { d: "M2 8h12m-5-5 5 5-5 5" }) }),
                      /* @__PURE__ */ u.jsx("svg", { className: ep, width: "14", height: "14", viewBox: "0 0 16 16", fill: "none", stroke: "currentColor", children: /* @__PURE__ */ u.jsx("path", { d: "M2 8h12m-5-5 5 5-5 5" }) })
                    ] }),
                    D.label
                  ] })
                ) }, `${D.label}-${j}`)) })
              ]
            },
            `${w.label}-${U}`
          )) }),
          F && k && /* @__PURE__ */ u.jsx(
            "div",
            {
              ref: (w) => {
                c.current[H.length] = w;
              },
              children: S(F, !0)
            }
          )
        ] }),
        /* @__PURE__ */ u.jsx("span", { className: Ld })
      ] })
    }
  );
}, ip = ["bottom", "top", "left", "right"], gc = 12, sp = 0.4, Ps = 0.38, up = 450, Ht = 9, Kn = 9, El = 10, Fo = 8, Qn = 8, ap = "cubic-bezier(0.2, 1.25, 0.4, 1)", yc = {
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
}, Bo = typeof window > "u" ? P.useEffect : P.useLayoutEffect, cp = (d) => d != null && d !== !1, Sl = (d) => !!d && !d.separator && !d.disabled, Fr = (d, C, a) => Math.min(Math.max(d, C), Math.max(C, a)), fp = (d, C, a, H) => {
  const F = El, I = (K, W) => `${(K + Ht).toFixed(2)} ${(W + Ht).toFixed(2)}`, $ = (K, W, oe, Re, ce, ve) => {
    const ke = (Ce, fe) => I(K + oe * Ce + ce * fe, W + Re * Ce + ve * fe);
    return `L ${ke(-Kn, 0)} L ${ke(-Kn * 0.18, Ht * 0.82)} Q ${ke(0, Ht)} ${ke(Kn * 0.18, Ht * 0.82)} L ${ke(Kn, 0)}`;
  };
  return [
    `M ${I(F, 0)}`,
    a === "top" ? $(H, 0, 1, 0, 0, -1) : "",
    `L ${I(d - F, 0)} A ${F} ${F} 0 0 1 ${I(d, F)}`,
    a === "right" ? $(d, H, 0, 1, 1, 0) : "",
    `L ${I(d, C - F)} A ${F} ${F} 0 0 1 ${I(d - F, C)}`,
    a === "bottom" ? $(H, C, -1, 0, 0, 1) : "",
    `L ${I(F, C)} A ${F} ${F} 0 0 1 ${I(0, C - F)}`,
    a === "left" ? $(0, H, 0, -1, -1, 0) : "",
    `L ${I(0, F)} A ${F} ${F} 0 0 1 ${I(F, 0)} Z`
  ].join(" ");
}, dp = () => /* @__PURE__ */ u.jsx("svg", { viewBox: "0 0 16 16", width: "12", height: "12", fill: "none", stroke: "currentColor", strokeWidth: "2", children: /* @__PURE__ */ u.jsx("path", { d: "M3.5 8.5l3 3 6-7", strokeLinecap: "round", strokeLinejoin: "round" }) }), pp = () => /* @__PURE__ */ u.jsx("svg", { viewBox: "0 0 16 16", width: "10", height: "10", fill: "none", stroke: "currentColor", strokeWidth: "2", children: /* @__PURE__ */ u.jsx("path", { d: "M6 3.5L10.5 8 6 12.5", strokeLinecap: "round", strokeLinejoin: "round" }) });
function Pc({
  rows: d,
  label: C,
  side: a = null,
  point: H,
  edge: F,
  tokens: I,
  nested: $ = !1,
  focusFirst: K = !1,
  closing: W = !1,
  pressingRef: oe,
  onSelect: Re,
  onDismiss: ce,
  onBack: ve,
  onEnter: ke,
  onExited: Ce
}) {
  const fe = P.useRef(null), se = P.useRef(null), Le = P.useRef(null), Ie = P.useRef(null), Ue = P.useRef(null), re = P.useRef(null), g = P.useRef([]), x = P.useRef(null), V = P.useRef(0), ge = P.useRef(!0), Fe = P.useRef(!1), he = P.useRef({}), [Be, Pe] = P.useState(-1), [le, Ne] = P.useState(null), [c, ye] = P.useState(!1), [ie, R] = P.useState(!1), L = d.some((E) => E && !E.separator && E.checked !== void 0);
  he.current = { onSelect: Re, onDismiss: ce, onBack: ve, onExited: Ce }, Bo(() => {
    var Qe, De;
    const E = fe.current, _ = se.current, z = Le.current, ue = Ue.current;
    if (!E || !_ || !z || !ue) return;
    ge.current = !0;
    const B = [E.firstElementChild, z, Ie.current, _].filter(Boolean), { x: Ee, y: _e } = H ?? { x: 0, y: 0 }, Ke = F ?? { left: 0, right: 0, top: 0 }, ae = ((Qe = window.matchMedia) == null ? void 0 : Qe.call(window, "(prefers-reduced-motion: reduce)").matches) ?? !1;
    Fe.current = ae;
    const Se = _.offsetWidth, Ae = _.offsetHeight, ze = document.documentElement.clientWidth, S = document.documentElement.clientHeight;
    let w, U, D = 0, j;
    if (a === "bottom" || a === "top")
      w = Fr(Ee - Se / 2, Qn, ze - Qn - Se), U = a === "bottom" ? _e - Ht - Ae : _e + Ht, D = Fr(Ee - w, El + Kn, Se - El - Kn), j = `${D}px ${a === "bottom" ? Ae + Ht : -Ht}px`;
    else if (a === "left" || a === "right")
      U = Fr(_e - Ae / 2, Qn, S - Qn - Ae), w = a === "right" ? Ee - Ht - Se : Ee + Ht, D = Fr(_e - U, El + Kn, Ae - El - Kn), j = `${a === "right" ? Se + Ht : -Ht}px ${D}px`;
    else {
      const Xe = Ke.right - 4 + Se > ze - Qn && Ke.left + 4 - Se >= Qn;
      w = Xe ? Ke.left + 4 - Se : Ke.right - 4, U = Fr(Ke.top - 5, Qn, S - Qn - Ae), j = Xe ? "right top" : "left top";
    }
    const ee = fp(Se, Ae, a, D);
    x.current = { left: w, top: U, width: Se, height: Ae }, E.style.left = `${w}px`, E.style.top = `${U}px`, E.style.transformOrigin = j, E.style.visibility = "visible", z.style.clipPath = `path('${ee}')`, ue.setAttribute("d", ee), ae ? B.forEach((Xe) => Xe.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 120, easing: "ease-out" })) : (E.animate([{ transform: `scale(${$ ? 0.94 : 0.82})` }, { transform: "scale(1)" }], {
      duration: $ ? 220 : 340,
      easing: ap
    }), B.forEach(
      (Xe) => Xe.animate([{ opacity: 0 }, { opacity: 1 }], { duration: $ ? 120 : 160, easing: "ease-out" })
    ));
    const Te = d.findIndex(Sl);
    return K && Te >= 0 ? (Pe(Te), (De = g.current[Te]) == null || De.focus({ preventScroll: !0 })) : _.focus({ preventScroll: !0 }), () => {
      ge.current = !1, window.clearTimeout(V.current);
    };
  }, []), P.useEffect(() => {
    if (!W) return;
    const E = fe.current, _ = [E == null ? void 0 : E.firstElementChild, Le.current, Ie.current, se.current].filter(Boolean), z = Fe.current ? 100 : 150;
    let ue = !1;
    const B = () => {
      var _e, Ke;
      ue || !ge.current || (ue = !0, (Ke = (_e = he.current).onExited) == null || Ke.call(_e));
    };
    E && !Fe.current && E.animate([{ transform: "scale(1)" }, { transform: "scale(0.96)" }], {
      duration: z,
      easing: "ease-in",
      fill: "forwards"
    }), _.forEach(
      (_e) => _e.animate([{ opacity: 1 }, { opacity: 0 }], { duration: z, easing: "ease-in", fill: "forwards" })
    );
    const Ee = window.setTimeout(B, z);
    return () => window.clearTimeout(Ee);
  }, [W]), Bo(() => {
    const E = re.current;
    if (!E) return;
    const _ = g.current[Be];
    if (!_ || c) {
      c && (E.style.transition = "none"), E.style.opacity = "0";
      return;
    }
    const z = E.style.opacity !== "1" || Fe.current;
    z && (E.style.transition = "none"), E.style.transform = `translateY(${_.offsetTop}px)`, E.style.height = `${_.offsetHeight}px`, E.style.opacity = "1", z && (E.offsetHeight, E.style.transition = "");
  }, [Be, c]);
  const T = (E) => {
    var _;
    Pe(E), (_ = g.current[E]) == null || _.focus({ preventScroll: !0 });
  }, p = (E, _) => {
    window.clearTimeout(V.current);
    const z = x.current, ue = g.current[E];
    !z || !ue || Ne({
      index: E,
      keyboard: _,
      edge: { left: z.left, right: z.left + z.width, top: z.top + ue.offsetTop }
    });
  }, k = () => {
    window.clearTimeout(V.current), Ne(null);
  }, J = (E, _) => {
    var ue, B;
    if (ie) return;
    const z = d[E];
    if (R(!0), Pe(E), window.clearTimeout(V.current), Fe.current) {
      (B = (ue = he.current).onSelect) == null || B.call(ue, z, _);
      return;
    }
    ye(!0), window.setTimeout(() => ge.current && ye(!1), 70), window.setTimeout(() => {
      var Ee, _e;
      return ge.current && ((_e = (Ee = he.current).onSelect) == null ? void 0 : _e.call(Ee, z, _));
    }, 150);
  }, G = (E) => {
    var _;
    ie || Be === E || !Sl(d[E]) || (T(E), window.clearTimeout(V.current), (_ = d[E].items) != null && _.length ? (le == null ? void 0 : le.index) !== E && (V.current = window.setTimeout(() => p(E, !1), 120)) : le && (V.current = window.setTimeout(k, 220)));
  }, Y = (E) => {
    var B, Ee, _e, Ke, ae, Se;
    if (ie) return;
    const { key: _ } = E, z = d.flatMap((Ae, ze) => Sl(Ae) ? [ze] : []);
    let ue = !0;
    if (_ === "ArrowDown" || _ === "ArrowUp" || _ === "Home" || _ === "End") {
      if (z.length) {
        const Ae = z.indexOf(Be);
        let ze = z[0];
        _ === "End" ? ze = z[z.length - 1] : _ === "ArrowDown" ? ze = z[(Ae + 1) % z.length] : _ === "ArrowUp" && (ze = z[Ae <= 0 ? z.length - 1 : Ae - 1]), le && k(), T(ze);
      }
    } else _ === "ArrowRight" && ((Ee = (B = d[Be]) == null ? void 0 : B.items) != null && Ee.length) ? p(Be, !0) : (_ === "ArrowLeft" || _ === "Escape") && $ ? (Ke = (_e = he.current).onBack) == null || Ke.call(_e) : _ === "Escape" || _ === "Tab" ? (Se = (ae = he.current).onDismiss) == null || Se.call(ae, !0) : ue = !1;
    ue && (E.preventDefault(), E.stopPropagation());
  }, Z = le ? d[le.index] : null;
  return /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
    ar.createPortal(
      /* @__PURE__ */ u.jsxs("div", { ref: fe, className: "dock-menu", style: I, "data-dock-menu": "", children: [
        /* @__PURE__ */ u.jsx("span", { className: "dock-menu-shadow" }),
        /* @__PURE__ */ u.jsx("span", { ref: Le, className: "dock-menu-glass" }),
        /* @__PURE__ */ u.jsx("svg", { ref: Ie, className: "dock-menu-shape", "aria-hidden": "true", children: /* @__PURE__ */ u.jsx("path", { ref: Ue }) }),
        /* @__PURE__ */ u.jsxs(
          "div",
          {
            ref: se,
            className: "dock-menu-list",
            role: "menu",
            "aria-label": C,
            tabIndex: -1,
            onKeyDown: Y,
            onPointerEnter: () => ke == null ? void 0 : ke(),
            onPointerLeave: () => {
              var E;
              le || ie || (Pe(-1), (E = se.current) == null || E.focus({ preventScroll: !0 }));
            },
            children: [
              /* @__PURE__ */ u.jsx("span", { ref: re, className: "dock-menu-highlight" }),
              d.map((E, _) => {
                var B;
                if (!E) return null;
                if (E.separator) return /* @__PURE__ */ u.jsx("span", { className: "dock-menu-separator", role: "separator" }, _);
                const z = _ === Be && !c, ue = !!((B = E.items) != null && B.length);
                return /* @__PURE__ */ u.jsxs(
                  "button",
                  {
                    ref: (Ee) => {
                      g.current[_] = Ee;
                    },
                    type: "button",
                    className: "dock-menu-row",
                    role: E.checked !== void 0 ? "menuitemcheckbox" : "menuitem",
                    "aria-checked": E.checked !== void 0 ? !!E.checked : void 0,
                    "aria-disabled": E.disabled ? !0 : void 0,
                    "aria-haspopup": ue ? "menu" : void 0,
                    "aria-expanded": ue ? (le == null ? void 0 : le.index) === _ : void 0,
                    tabIndex: -1,
                    "data-dock-row": _,
                    "data-active": z ? "" : void 0,
                    onPointerMove: () => G(_),
                    onPointerUp: () => {
                      !(oe != null && oe.current) || !Sl(E) || ue || (oe.current = !1, J(_, !1));
                    },
                    onClick: (Ee) => {
                      ie || !Sl(E) || (ue ? p(_, Ee.detail === 0) : J(_, Ee.detail === 0));
                    },
                    children: [
                      L ? /* @__PURE__ */ u.jsx("span", { className: "dock-menu-check", children: E.checked ? /* @__PURE__ */ u.jsx(dp, {}) : null }) : null,
                      E.icon ? /* @__PURE__ */ u.jsx("span", { className: "dock-menu-icon", children: E.icon }) : null,
                      /* @__PURE__ */ u.jsx("span", { className: "dock-menu-text", children: E.label }),
                      E.shortcut ? /* @__PURE__ */ u.jsx("span", { className: "dock-menu-shortcut", children: E.shortcut }) : null,
                      ue ? /* @__PURE__ */ u.jsx("span", { className: "dock-menu-chevron", children: /* @__PURE__ */ u.jsx(pp, {}) }) : null
                    ]
                  },
                  _
                );
              })
            ]
          }
        )
      ] }),
      document.body
    ),
    le ? /* @__PURE__ */ u.jsx(
      Pc,
      {
        rows: (Z == null ? void 0 : Z.items) ?? [],
        label: typeof (Z == null ? void 0 : Z.label) == "string" ? Z.label : void 0,
        edge: le.edge,
        tokens: I,
        nested: !0,
        focusFirst: le.keyboard,
        closing: W,
        pressingRef: oe,
        onSelect: (E, _) => {
          var z, ue;
          return (ue = (z = he.current).onSelect) == null ? void 0 : ue.call(z, E, _);
        },
        onDismiss: (E) => {
          var _, z;
          return (z = (_ = he.current).onDismiss) == null ? void 0 : z.call(_, E);
        },
        onBack: () => {
          const E = le.index;
          k(), T(E);
        },
        onEnter: () => {
          window.clearTimeout(V.current), Pe(le.index);
        }
      },
      le.index
    ) : null
  ] });
}
function hp({
  items: d = [],
  position: C = "bottom",
  theme: a = "dark",
  baseItemSize: H = 50,
  magnification: F = 70,
  distance: I = 200,
  panelHeight: $ = 68,
  gap: K = 10,
  roundness: W = 0.5,
  spring: oe = { mass: 0.1, stiffness: 150, damping: 12 },
  bounce: Re = !0,
  autoHide: ce = !1,
  tiles: ve = !0,
  showLabels: ke = !0,
  showIndicators: Ce = !0,
  showBadges: fe = !0,
  badgeColor: se = "#ff453a",
  accentColor: Le = "#0a84ff",
  className: Ie = "",
  style: Ue
}) {
  var Ae, ze;
  const re = P.useRef(null), g = P.useRef([]), x = P.useRef(null), V = P.useRef(null), ge = P.useRef(null), Fe = P.useRef(0), he = P.useRef(null), Be = P.useRef(!1), Pe = P.useRef(-1), [le, Ne] = P.useState(1), [c, ye] = P.useState(null), ie = ip.includes(C) ? C : "bottom", R = ie === "left" || ie === "right", L = Math.max(16, H), T = Math.max(L, F), p = Math.max(L, $), k = Math.max(0, K), J = d.reduce((S, w) => S + (w != null && w.separator ? 1 : L), 0) + k * Math.max(0, d.length - 1) + p - L, G = L * le, Y = T * le, Z = p * le, E = { ...yc[a] ?? yc.dark, "--dock-accent": Le, "--dock-badge": se }, _ = {
    items: d,
    side: ie,
    vertical: R,
    length: J + T - L,
    base: G,
    peak: Y,
    thickness: Z,
    gap: k * le,
    distance: Math.max(1, I) * le,
    mass: Math.max(0.01, (oe == null ? void 0 : oe.mass) ?? 0.1),
    stiffness: Math.max(1, (oe == null ? void 0 : oe.stiffness) ?? 150),
    damping: Math.max(0, (oe == null ? void 0 : oe.damping) ?? 12),
    bounce: Re,
    autoHide: ce
  }, z = P.useRef(_);
  z.current = _, ge.current = c, P.useEffect(() => {
    var S;
    (S = x.current) == null || S.call(x);
  }), Bo(() => {
    var S;
    ce && ((S = re.current) == null || S.setAttribute("data-hidden", ""));
  }, []), Bo(() => {
    const S = re.current;
    if (!S) return;
    const w = S.offsetParent ?? document.documentElement, U = () => {
      const j = z.current, ee = (j.vertical ? w.clientHeight : w.clientWidth) - gc * 2, Te = j.length > 0 ? Math.min(1, Math.max(0.4, ee / j.length)) : 1;
      Ne(Math.round(Te * 1e3) / 1e3);
    };
    U();
    const D = new ResizeObserver(U);
    return D.observe(w), () => D.disconnect();
  }, [J, R, T, L]), P.useEffect(() => {
    var Ar;
    const S = re.current;
    if (!S) return;
    const w = ((Ar = window.matchMedia) == null ? void 0 : Ar.call(window, "(prefers-reduced-motion: reduce)").matches) ?? !1, U = /* @__PURE__ */ new Map(), D = { x: 0, y: 0, inside: !1 };
    let j = -1, ee = null, Te = null, Qe = [], De = z.current.base, Xe = S.hasAttribute("data-hidden"), ne = z.current.autoHide, me = 0, we = 0, Ve = 0, Ye = !0;
    const tt = ($e) => {
      let Me = U.get($e);
      return Me || (Me = {
        size: z.current.base,
        velocity: 0,
        lift: 0,
        rise: 0,
        launch: 0,
        gravity: 0,
        hopping: !1,
        drawn: "",
        node: null
      }, U.set($e, Me)), Me;
    }, Nt = ($e) => {
      if (we = 0, !Ye) return;
      const Me = z.current, vt = Math.min(1 / 30, Math.max(1e-3, ($e - Ve) / 1e3));
      if (Ve = $e, Me.base !== De) {
        const gt = Me.base / De;
        U.forEach((Kt) => {
          Kt.size *= gt, Kt.velocity *= gt;
        }), De = Me.base;
      }
      const at = S.getBoundingClientRect(), vn = Me.vertical ? at.top + at.height / 2 : at.left + at.width / 2, jt = Me.items.map((gt) => gt != null && gt.separator ? 1 : Me.base);
      let en = -(jt.reduce((gt, Kt) => gt + Kt, 0) + Me.gap * Math.max(0, jt.length - 1)) / 2;
      const Wt = jt.map((gt) => {
        const Kt = en + gt / 2;
        return en += gt + Me.gap, Kt;
      });
      let an = null;
      ee !== null ? an = ee : D.inside ? an = (Me.vertical ? D.y : D.x) - vn : Wt[j] !== void 0 && (an = Wt[j]), Te = an, Qe = Wt;
      const Cn = Math.max(1, Math.ceil(vt * 240)), Qt = vt / Cn, Gn = Me.stiffness / Me.mass, zr = Me.damping / Me.mass;
      let Dr = !1;
      Me.items.forEach((gt, Kt) => {
        const Ct = g.current[Kt];
        if (!Ct || gt != null && gt.separator) return;
        const Oe = tt(Kt), Ir = an === null ? 1 : Math.abs(an - Wt[Kt]) / Me.distance, cr = Me.base + (Me.peak - Me.base) * (Ir < 1 ? Math.cos(Ir * Math.PI / 2) ** 2 : 0);
        if (w)
          Oe.size = cr, Oe.velocity = 0;
        else
          for (let Cl = 0; Cl < Cn; Cl++)
            Oe.velocity = (Oe.velocity + Qt * Gn * (cr - Oe.size)) / (1 + Qt * zr + Qt * Qt * Gn), Oe.size += Oe.velocity * Qt, Oe.hopping && (Oe.rise -= Oe.gravity * Qt, Oe.lift += Oe.rise * Qt, !(Oe.lift > 0) && (Oe.lift = 0, Oe.rise *= -0.36, Oe.rise < Oe.launch * 0.2 && (Oe.rise = 0, Oe.hopping = !1, Ct.removeAttribute("data-hop"))));
        Math.abs(Oe.velocity) < 0.01 && Math.abs(cr - Oe.size) < 0.01 ? (Oe.size = cr, Oe.velocity = 0) : Dr = !0, Oe.hopping && (Dr = !0);
        const Xn = Math.max(1, Oe.size), Or = `${Xn.toFixed(2)} ${Oe.lift.toFixed(2)} ${Me.side}`;
        if (Or === Oe.drawn && Ct === Oe.node) return;
        Oe.drawn = Or, Oe.node = Ct;
        const $r = Me.side === "bottom" || Me.side === "right" ? -Oe.lift : Oe.lift, Ur = Ct.firstElementChild;
        Ct.style.width = `${Xn}px`, Ct.style.height = `${Xn}px`, Ur && (Ur.style.transform = `translate(${Me.vertical ? `${$r}px, 0` : `0, ${$r}px`}) scale(${Xn / Me.base})`);
      }), Dr && (we = requestAnimationFrame(Nt));
    }, qe = () => {
      we || !Ye || (Ve = performance.now(), we = requestAnimationFrame(Nt));
    }, mt = () => {
      window.clearTimeout(me), me = 0, Xe && (Xe = !1, S.removeAttribute("data-hidden"));
    }, _t = () => {
      window.clearTimeout(me), me = 0;
      const $e = D.inside || ee !== null || S.contains(document.activeElement);
      Xe || !z.current.autoHide || $e || (Xe = !0, S.setAttribute("data-hidden", ""));
    }, nt = () => {
      Xe || me || !z.current.autoHide || (me = window.setTimeout(_t, 600));
    };
    x.current = () => {
      const $e = z.current.autoHide;
      $e !== ne && (ne = $e, $e ? _t() : mt()), qe();
    }, V.current = {
      hop: ($e) => {
        const Me = g.current[$e];
        if (w || !z.current.bounce || !Me) return;
        const vt = tt($e);
        if (vt.hopping) return;
        const at = vt.size * sp;
        vt.gravity = 8 * at / (Ps * Ps), vt.launch = vt.gravity * Ps / 2, vt.rise = vt.launch, vt.hopping = !0, Me.setAttribute("data-hop", ""), qe();
      },
      focus: ($e) => {
        j = $e, qe();
      },
      hold: ($e) => {
        if ($e === null) {
          ee = null, qe(), nt();
          return;
        }
        ee = Te ?? Qe[$e] ?? 0, mt(), qe();
      }
    };
    const Tt = ($e) => {
      D.x = $e.clientX, D.y = $e.clientY, D.inside = !0, mt(), qe();
    }, Mt = () => {
      D.inside = !1, qe(), nt();
    }, Vt = ($e) => {
      S.contains($e.relatedTarget) || nt();
    }, Yn = ($e) => {
      const Me = z.current;
      if (!Me.autoHide || D.inside) return;
      const vt = S.offsetParent, at = vt ? vt.getBoundingClientRect() : { left: 0, top: 0, right: window.innerWidth, bottom: window.innerHeight }, vn = gc + Me.thickness * 0.6, jt = $e.clientX, en = $e.clientY, Wt = jt >= at.left && jt <= at.right && en >= at.top && en <= at.bottom, an = {
        bottom: en >= at.bottom - vn,
        top: en <= at.top + vn,
        left: jt <= at.left + vn,
        right: jt >= at.right - vn
      }[Me.side];
      Wt && an ? mt() : nt();
    };
    return S.addEventListener("pointermove", Tt), S.addEventListener("pointerdown", Tt), S.addEventListener("pointerleave", Mt), S.addEventListener("pointercancel", Mt), S.addEventListener("focusin", mt), S.addEventListener("focusout", Vt), window.addEventListener("pointermove", Yn), window.addEventListener("pointerdown", Yn), qe(), () => {
      Ye = !1, cancelAnimationFrame(we), window.clearTimeout(me), S.removeEventListener("pointermove", Tt), S.removeEventListener("pointerdown", Tt), S.removeEventListener("pointerleave", Mt), S.removeEventListener("pointercancel", Mt), S.removeEventListener("focusin", mt), S.removeEventListener("focusout", Vt), window.removeEventListener("pointermove", Yn), window.removeEventListener("pointerdown", Yn), x.current = null, V.current = null;
      const $e = he.current;
      $e && (window.clearTimeout($e.timer), $e.cleanup());
    };
  }, []);
  const ue = P.useCallback((S) => {
    var j;
    const w = ge.current;
    if (!w || w.closing) return;
    const U = ((j = z.current.items[w.index]) == null ? void 0 : j.menu) ?? [], D = { ...w, closing: !0, restore: S, rows: U };
    ge.current = D, ye(D);
  }, []), B = P.useCallback(() => {
    var w, U;
    const S = ge.current;
    ge.current = null, ye(null), (w = V.current) == null || w.hold(null), S != null && S.restore && ((U = g.current[S.index]) == null || U.focus({ preventScroll: !0 }));
  }, []);
  P.useEffect(() => {
    if (!c || c.closing) return;
    const S = g.current[c.index], w = (j) => {
      const ee = j.target;
      ee instanceof Element && (ee.closest("[data-dock-menu]") || S != null && S.contains(ee)) || ue(!1);
    }, U = (j) => {
      j.target instanceof Element && j.target.closest("[data-dock-menu]") || ue(!1);
    }, D = () => ue(!1);
    return document.addEventListener("pointerdown", w, !0), window.addEventListener("scroll", U, !0), window.addEventListener("resize", D), window.addEventListener("blur", D), () => {
      document.removeEventListener("pointerdown", w, !0), window.removeEventListener("scroll", U, !0), window.removeEventListener("resize", D), window.removeEventListener("blur", D);
    };
  }, [c, ue]);
  const Ee = (S, w) => {
    var Qe, De, Xe;
    const U = g.current[S];
    if (!U || !((De = (Qe = d[S]) == null ? void 0 : Qe.menu) != null && De.length)) return !1;
    const D = ge.current;
    if (D && D.index === S && !D.closing) return !0;
    (Xe = V.current) == null || Xe.hold(S);
    const j = U.getBoundingClientRect(), ee = {
      bottom: { x: j.left + j.width / 2, y: j.top - Fo },
      top: { x: j.left + j.width / 2, y: j.bottom + Fo },
      left: { x: j.right + Fo, y: j.top + j.height / 2 },
      right: { x: j.left - Fo, y: j.top + j.height / 2 }
    }[ie];
    Fe.current += 1;
    const Te = {
      id: Fe.current,
      index: S,
      point: ee,
      keyboard: w === "keyboard",
      closing: !1,
      restore: !1
    };
    return ge.current = Te, ye(Te), !0;
  }, _e = () => {
    const S = he.current;
    S && (window.clearTimeout(S.timer), S.cleanup(), he.current = null);
  }, Ke = (S, w) => {
    var Te;
    _e();
    const U = S.currentTarget, D = { id: S.pointerId, x: S.clientX, y: S.clientY, timer: 0, cleanup: () => {
    } };
    (Te = U.hasPointerCapture) != null && Te.call(U, S.pointerId) && U.releasePointerCapture(S.pointerId);
    const j = (Qe) => {
      Qe.pointerId === D.id && Math.hypot(Qe.clientX - D.x, Qe.clientY - D.y) > 8 && _e();
    }, ee = (Qe) => {
      Qe.pointerId === D.id && _e();
    };
    D.cleanup = () => {
      window.removeEventListener("pointermove", j), window.removeEventListener("pointerup", ee), window.removeEventListener("pointercancel", ee);
    }, D.timer = window.setTimeout(() => {
      D.cleanup(), he.current = null, Ee(w, "press") && (Pe.current = w, Be.current = !0, window.addEventListener(
        "pointerup",
        () => {
          Be.current = !1;
        },
        { once: !0 }
      ));
    }, up), window.addEventListener("pointermove", j), window.addEventListener("pointerup", ee), window.addEventListener("pointercancel", ee), he.current = D;
  }, ae = (S, w) => {
    var Qe;
    const U = { bottom: "ArrowUp", top: "ArrowDown", left: "ArrowRight", right: "ArrowLeft" }[ie];
    if (S.key === "ContextMenu" || S.shiftKey && S.key === "F10" || S.key === U) {
      Ee(w, "keyboard") && S.preventDefault();
      return;
    }
    const D = d.flatMap((De, Xe) => De != null && De.separator ? [] : [Xe]), j = D.indexOf(w), ee = R ? ["ArrowUp", "ArrowDown"] : ["ArrowLeft", "ArrowRight"];
    let Te;
    S.key === ee[0] ? Te = D[(j - 1 + D.length) % D.length] : S.key === ee[1] ? Te = D[(j + 1) % D.length] : S.key === "Home" ? Te = D[0] : S.key === "End" && (Te = D[D.length - 1]), Te !== void 0 && (S.preventDefault(), (Qe = g.current[Te]) == null || Qe.focus());
  }, Se = c && !c.closing ? c.index : -1;
  return /* @__PURE__ */ u.jsxs(
    "div",
    {
      ref: re,
      className: `dock dock--${ie}${ve ? "" : " dock--bare"}${Ie ? ` ${Ie}` : ""}`,
      role: "toolbar",
      "aria-label": "Dock",
      "aria-orientation": R ? "vertical" : "horizontal",
      style: {
        ...E,
        "--dock-base": `${G}px`,
        "--dock-thickness": `${Z}px`,
        "--dock-gap": `${k * le}px`,
        "--dock-pad": `${(Z - G) / 2}px`,
        "--dock-reach": `${Y - G}px`,
        "--dock-round": Fr(W, 0, 1),
        ...Ue
      },
      children: [
        d.map(
          (S, w) => {
            var U, D;
            return S != null && S.separator ? /* @__PURE__ */ u.jsx("span", { className: "dock-separator", "aria-hidden": "true" }, w) : /* @__PURE__ */ u.jsxs(
              "button",
              {
                ref: (j) => {
                  g.current[w] = j;
                },
                type: "button",
                className: `dock-item${S.className ? ` ${S.className}` : ""}`,
                "aria-label": S.label,
                "aria-haspopup": (U = S.menu) != null && U.length ? "menu" : void 0,
                "aria-expanded": (D = S.menu) != null && D.length ? Se === w : void 0,
                "data-open": Se === w ? "" : void 0,
                onPointerDown: (j) => {
                  var Te;
                  Pe.current = -1;
                  const ee = ge.current;
                  if (ee && !ee.closing) {
                    if (j.button === 2 || j.ctrlKey) return;
                    Pe.current = w, ue(!1);
                    return;
                  }
                  (Te = S.menu) != null && Te.length && j.button === 0 && !j.ctrlKey && Ke(j, w);
                },
                onContextMenu: (j) => {
                  var ee;
                  (ee = S.menu) != null && ee.length && (j.preventDefault(), _e(), Ee(w, "pointer"));
                },
                onClick: () => {
                  var j, ee;
                  if (Pe.current === w) {
                    Pe.current = -1;
                    return;
                  }
                  (j = V.current) == null || j.hop(w), (ee = S.onClick) == null || ee.call(S);
                },
                onFocus: (j) => {
                  var ee;
                  j.currentTarget.matches(":focus-visible") && ((ee = V.current) == null || ee.focus(w));
                },
                onBlur: () => {
                  var j;
                  return (j = V.current) == null ? void 0 : j.focus(-1);
                },
                onKeyDown: (j) => ae(j, w),
                children: [
                  /* @__PURE__ */ u.jsxs("span", { className: "dock-tile", children: [
                    /* @__PURE__ */ u.jsx("span", { className: "dock-face", children: S.icon }),
                    fe && cp(S.badge) ? /* @__PURE__ */ u.jsx("span", { className: "dock-badge", children: S.badge === !0 ? null : S.badge }) : null
                  ] }),
                  Ce && S.active ? /* @__PURE__ */ u.jsx("span", { className: "dock-dot", "aria-hidden": "true" }) : null,
                  ke && S.label && !c ? /* @__PURE__ */ u.jsx("span", { className: "dock-label", "aria-hidden": "true", children: S.label }) : null
                ]
              },
              w
            );
          }
        ),
        c ? /* @__PURE__ */ u.jsx(
          Pc,
          {
            rows: c.rows ?? ((Ae = d[c.index]) == null ? void 0 : Ae.menu) ?? [],
            label: (ze = d[c.index]) == null ? void 0 : ze.label,
            side: ie,
            point: c.point,
            tokens: E,
            focusFirst: c.keyboard,
            closing: c.closing,
            pressingRef: Be,
            onSelect: (S, w) => {
              var U, D;
              ue(w || !!((U = ge.current) != null && U.keyboard)), (D = S.onClick) == null || D.call(S);
            },
            onDismiss: ue,
            onExited: B
          },
          c.id
        ) : null
      ]
    }
  );
}
const mp = `#version 300 es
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
}`, vp = `#version 300 es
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
}`, gp = `#version 300 es
in vec2 aPosition;
out vec2 vUv;
void main() {
  vUv = aPosition * 0.5 + 0.5;
  gl_Position = vec4(aPosition, 0.0, 1.0);
}`, yp = `#version 300 es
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
}`, xc = 1920, mn = (d, C, a) => Math.min(a, Math.max(C, d)), wc = (d, C, a) => {
  const H = d.createShader(C);
  return H ? (d.shaderSource(H, a), d.compileShader(H), d.getShaderParameter(H, d.COMPILE_STATUS) ? H : (d.deleteShader(H), null)) : null;
}, kc = (d, C, a) => {
  const H = wc(d, d.VERTEX_SHADER, C), F = wc(d, d.FRAGMENT_SHADER, a), I = d.createProgram();
  return !H || !F || !I ? null : (d.attachShader(I, H), d.attachShader(I, F), d.linkProgram(I), d.deleteShader(H), d.deleteShader(F), d.getProgramParameter(I, d.LINK_STATUS) ? I : (d.deleteProgram(I), null));
}, Sc = (d, C, a) => {
  const H = {};
  for (const F of a) H[F] = d.getUniformLocation(C, F);
  return H;
}, xp = ({
  color: d = [1, 1, 1],
  accentColor: C,
  amplitude: a = 1.7,
  distance: H = 0.4,
  enableMouseInteraction: F = !1,
  lineCount: I = 90,
  thickness: $ = 0.6,
  softness: K = 1.3,
  speed: W = 0.6,
  waves: oe = 1.05,
  split: Re = 0.04,
  fray: ce = 0.5,
  angle: ve = 25,
  seed: ke = 0,
  parting: Ce = 0,
  taper: fe = 0.85,
  brightness: se = 1.4,
  fade: Le = 0,
  opacity: Ie = 1,
  paused: Ue = !1,
  ...re
}) => {
  const g = P.useRef(null), x = P.useRef(null), V = P.useRef(null), ge = `${Array.isArray(d) ? d.join(",") : String(d)}|${Array.isArray(C) ? C.join(",") : String(C ?? "")}`, Fe = {
    color: d,
    accentColor: C,
    colorKey: ge,
    amplitude: a,
    distance: H,
    enableMouseInteraction: F,
    lineCount: mn(Math.round(I), 1, 400),
    thickness: Math.max(0, $),
    softness: Math.max(0, K),
    speed: W,
    waves: Math.max(0, oe),
    split: mn(Re, 0, 1),
    fray: mn(ce, 0, 1),
    angle: ve,
    seed: ke,
    parting: mn(Ce, 0, 1),
    taper: mn(fe, 0, 1),
    brightness: mn(se, 0.25, 2),
    fade: mn(Le, 0, 1),
    opacity: mn(Ie, 0, 1),
    paused: Ue
  }, he = P.useRef(Fe);
  he.current = Fe, P.useEffect(() => {
    var Xe;
    const le = g.current, Ne = x.current, c = Ne == null ? void 0 : Ne.getContext("webgl2", {
      alpha: !0,
      premultipliedAlpha: !0,
      antialias: !1,
      depth: !1,
      stencil: !1
    });
    if (!le || !Ne || !c) return;
    const ye = kc(c, mp, vp), ie = kc(c, gp, yp);
    if (!ye || !ie) return;
    const R = Sc(c, ye, [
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
    ]), L = Sc(c, ie, ["uLines", "uResolution", "uFade", "uOpacity", "uCurve"]), T = c.createVertexArray(), p = c.createBuffer();
    c.bindVertexArray(T), c.bindBuffer(c.ARRAY_BUFFER, p);
    const k = c.getAttribLocation(ye, "aPoint");
    c.enableVertexAttribArray(k), c.vertexAttribPointer(k, 2, c.FLOAT, !1, 0, 0);
    const J = c.createVertexArray(), G = c.createBuffer();
    c.bindVertexArray(J), c.bindBuffer(c.ARRAY_BUFFER, G), c.bufferData(c.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), c.STATIC_DRAW);
    const Y = c.getAttribLocation(ie, "aPosition");
    c.enableVertexAttribArray(Y), c.vertexAttribPointer(Y, 2, c.FLOAT, !1, 0, 0), c.bindVertexArray(null);
    const Z = c.createTexture(), E = c.createFramebuffer();
    c.bindTexture(c.TEXTURE_2D, Z), c.texParameteri(c.TEXTURE_2D, c.TEXTURE_MIN_FILTER, c.NEAREST), c.texParameteri(c.TEXTURE_2D, c.TEXTURE_MAG_FILTER, c.NEAREST), c.texParameteri(c.TEXTURE_2D, c.TEXTURE_WRAP_S, c.CLAMP_TO_EDGE), c.texParameteri(c.TEXTURE_2D, c.TEXTURE_WRAP_T, c.CLAMP_TO_EDGE);
    const _ = document.createElement("canvas");
    _.width = 1, _.height = 1;
    const z = _.getContext("2d", { willReadFrequently: !0 }), ue = ((Xe = window.matchMedia) == null ? void 0 : Xe.call(window, "(prefers-reduced-motion: reduce)").matches) ?? !1, B = {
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
    let Ee = 0, _e = 0, Ke = !0, ae = !0;
    const Se = (ne) => {
      if (Array.isArray(ne)) return [0, 1, 2].map((Ye) => mn(Number(ne[Ye] ?? 1), 0, 1));
      if (!z) return [1, 1, 1];
      z.clearRect(0, 0, 1, 1), z.fillStyle = "#ffffff", z.fillStyle = String(ne), z.fillRect(0, 0, 1, 1);
      const [me, we, Ve] = z.getImageData(0, 0, 1, 1).data;
      return [me / 255, we / 255, Ve / 255];
    }, Ae = (ne) => {
      ne.colorKey !== B.colorKey && (B.colorKey = ne.colorKey, B.color = Se(ne.color), B.accent = ne.accentColor === void 0 || ne.accentColor === null ? B.color : Se(ne.accentColor));
    }, ze = (ne) => {
      if (ne === B.segments) return;
      B.segments = ne;
      const me = new Float32Array((ne + 1) * 4);
      for (let we = 0; we <= ne; we++) {
        const Ve = we / ne;
        me.set([Ve, -1, Ve, 1], we * 4);
      }
      c.bindBuffer(c.ARRAY_BUFFER, p), c.bufferData(c.ARRAY_BUFFER, me, c.STATIC_DRAW);
    }, S = () => {
      const ne = Math.max(1, le.clientWidth), me = Math.max(1, le.clientHeight), we = Math.min(window.devicePixelRatio || 1, 2), Ve = Math.max(ne, me) * we, Ye = Ve > xc ? we * xc / Ve : we;
      Ne.width = Math.max(1, Math.round(ne * Ye)), Ne.height = Math.max(1, Math.round(me * Ye)), B.width = ne, B.height = me, c.bindTexture(c.TEXTURE_2D, Z), c.texImage2D(c.TEXTURE_2D, 0, c.RGBA, Ne.width, Ne.height, 0, c.RGBA, c.UNSIGNED_BYTE, null), c.bindFramebuffer(c.FRAMEBUFFER, E), c.framebufferTexture2D(c.FRAMEBUFFER, c.COLOR_ATTACHMENT0, c.TEXTURE_2D, Z, 0), c.bindFramebuffer(c.FRAMEBUFFER, null), ze(mn(Math.round(ne / 3), 96, 640)), w();
    }, w = () => {
      const ne = he.current;
      Ae(ne);
      const me = Ne.width, we = Ne.height, Ve = ne.angle * Math.PI / 180, Ye = Math.cos(Ve), tt = Math.sin(Ve), Nt = Math.abs(me * Ye) + Math.abs(we * tt), qe = Math.abs(me * tt) + Math.abs(we * Ye), mt = me / B.width, _t = ne.enableMouseInteraction ? B.mouse : [0.5, 0.5], nt = ne.parting * B.presence * 2, Tt = B.pointer[0] * mt, Mt = B.pointer[1] * mt, Vt = [Tt * Ye + Mt * tt, -Tt * tt + Mt * Ye];
      c.bindFramebuffer(c.FRAMEBUFFER, E), c.viewport(0, 0, me, we), c.clearColor(0, 0, 0, 0), c.clear(c.COLOR_BUFFER_BIT), c.enable(c.BLEND), c.blendFunc(c.ONE, c.ONE_MINUS_SRC_ALPHA), c.useProgram(ye), c.uniform1f(R.uTime, B.time), c.uniform2f(R.uResolution, me, we), c.uniform2f(R.uFrame, Nt, qe), c.uniform1f(R.uAmplitude, ne.amplitude), c.uniform1f(R.uDistance, ne.distance), c.uniform2f(R.uMouse, _t[0], _t[1]), c.uniform1f(R.uCount, ne.lineCount), c.uniform1f(R.uThickness, ne.thickness), c.uniform1f(R.uSoftness, ne.softness), c.uniform1f(R.uWaves, ne.waves), c.uniform1f(R.uSplit, ne.split), c.uniform1f(R.uFray, ne.fray), c.uniform1f(R.uSeed, ne.seed * 13.37), c.uniform2f(R.uTurn, Ye, tt), c.uniform4f(R.uPart, Vt[0], Vt[1], nt, Math.min(me, we) * 0.16), c.uniform1f(R.uTaper, ne.taper), c.uniform3f(R.uColor, B.color[0], B.color[1], B.color[2]), c.uniform3f(R.uAccent, B.accent[0], B.accent[1], B.accent[2]), c.bindVertexArray(T), c.drawArraysInstanced(c.TRIANGLE_STRIP, 0, (B.segments + 1) * 2, ne.lineCount), c.bindFramebuffer(c.FRAMEBUFFER, null), c.viewport(0, 0, me, we), c.disable(c.BLEND), c.clear(c.COLOR_BUFFER_BIT), c.useProgram(ie), c.activeTexture(c.TEXTURE0), c.bindTexture(c.TEXTURE_2D, Z), c.uniform1i(L.uLines, 0), c.uniform2f(L.uResolution, me, we), c.uniform1f(L.uFade, ne.fade), c.uniform1f(L.uOpacity, ne.opacity), c.uniform1f(L.uCurve, 2 / ne.brightness), c.bindVertexArray(J), c.drawArrays(c.TRIANGLES, 0, 3), c.bindVertexArray(null);
    }, U = (ne) => {
      if (Ee = 0, !ae || !Ke || document.hidden) return;
      const me = he.current, we = _e ? Math.min(0.05, (ne - _e) / 1e3) : 1 / 60;
      _e = ne;
      const Ve = !me.paused && !ue;
      Ve && (B.time += we * me.speed);
      const Ye = 1 - Math.exp(-we * 3);
      B.mouse[0] += (B.targetMouse[0] - B.mouse[0]) * Ye, B.mouse[1] += (B.targetMouse[1] - B.mouse[1]) * Ye;
      const tt = 1 - Math.exp(-we * 10);
      B.pointer[0] += (B.targetPointer[0] - B.pointer[0]) * tt, B.pointer[1] += (B.targetPointer[1] - B.pointer[1]) * tt, B.presence += ((B.inside && me.parting > 0 ? 1 : 0) - B.presence) * (1 - Math.exp(-we * 4)), w();
      const Nt = Math.abs(B.targetMouse[0] - B.mouse[0]) > 5e-4 || Math.abs(B.targetMouse[1] - B.mouse[1]) > 5e-4 || Math.abs(B.targetPointer[0] - B.pointer[0]) > 0.05 || Math.abs(B.targetPointer[1] - B.pointer[1]) > 0.05 || Math.abs((B.inside && me.parting > 0 ? 1 : 0) - B.presence) > 2e-3;
      Ve || Nt ? Ee = requestAnimationFrame(U) : _e = 0;
    }, D = () => {
      !Ee && ae && Ke && !document.hidden && (Ee = requestAnimationFrame(U));
    }, j = (ne) => {
      const me = le.getBoundingClientRect(), we = (ne.clientX - me.left) / Math.max(1, me.width), Ve = (ne.clientY - me.top) / Math.max(1, me.height), Ye = we >= 0 && we <= 1 && Ve >= 0 && Ve <= 1;
      Ye ? (B.targetMouse = [we, 1 - Ve], B.targetPointer = [
        ne.clientX - me.left - me.width / 2,
        me.height / 2 - (ne.clientY - me.top)
      ], !B.inside && B.presence < 0.01 && (B.pointer = [...B.targetPointer])) : B.inside && (B.targetMouse = [0.5, 0.5]), B.inside = Ye, D();
    }, ee = () => {
      B.inside = !1, B.targetMouse = [0.5, 0.5], D();
    }, Te = () => {
      _e = 0, D();
    }, Qe = new ResizeObserver(S);
    Qe.observe(le);
    const De = new IntersectionObserver((ne) => {
      Ke = ne.some((me) => me.isIntersecting), Ke && (_e = 0, D());
    });
    return De.observe(le), window.addEventListener("pointermove", j, { passive: !0 }), document.documentElement.addEventListener("pointerleave", ee), document.addEventListener("visibilitychange", Te), S(), V.current = () => {
      Ee || w(), D();
    }, () => {
      ae = !1, cancelAnimationFrame(Ee), V.current = null, Qe.disconnect(), De.disconnect(), window.removeEventListener("pointermove", j), document.documentElement.removeEventListener("pointerleave", ee), document.removeEventListener("visibilitychange", Te), c.deleteFramebuffer(E), c.deleteTexture(Z), c.deleteBuffer(p), c.deleteBuffer(G), c.deleteVertexArray(T), c.deleteVertexArray(J), c.deleteProgram(ye), c.deleteProgram(ie);
    };
  }, []), P.useEffect(() => {
    var le;
    (le = V.current) == null || le.call(V);
  });
  const { className: Be = "", ...Pe } = re;
  return /* @__PURE__ */ u.jsx("div", { ref: g, className: `threads-container${Be ? ` ${Be}` : ""}`, ...Pe, children: /* @__PURE__ */ u.jsx("canvas", { ref: x, className: "threads-canvas", "aria-hidden": "true" }) });
}, wp = ["linear", "flow", "conic"], Ec = { horizontal: 90, vertical: 180, diagonal: 135 }, kp = Math.PI * 2, Ao = (d, C, a) => Math.min(a, Math.max(C, d));
function Sp({
  children: d,
  colors: C = ["#5227FF", "#FF9FFC", "#B497CF"],
  animationSpeed: a = 8,
  variant: H = "linear",
  angle: F = 90,
  direction: I,
  scale: $ = 3,
  yoyo: K = !0,
  glow: W = 0,
  showBorder: oe = !1,
  borderWidth: Re = 1.5,
  pauseOnHover: ce = !1,
  followPointer: ve = !1,
  className: ke = "",
  style: Ce
}) {
  const fe = P.useRef(null), se = P.useRef(null), Le = P.useRef(null), Ie = C.length > 1 ? C : [C[0] ?? "#ffffff", C[0] ?? "#ffffff"];
  se.current = {
    colors: Ie,
    speed: Math.max(0.2, a),
    variant: wp.includes(H) ? H : "linear",
    angle: I ? Ec[I] ?? F : F,
    scale: Ao($, 1, 6),
    yoyo: K,
    pauseOnHover: ce,
    followPointer: ve
  }, P.useEffect(() => {
    var re;
    (re = Le.current) == null || re.call(Le);
  }), P.useEffect(() => {
    var R;
    const re = fe.current;
    if (!re) return;
    const g = ((R = window.matchMedia) == null ? void 0 : R.call(window, "(prefers-reduced-motion: reduce)").matches) ?? !1, x = { time: 0, inside: !1, visible: !0, x: 0.5, y: 0.5, px: 0.5, py: 0.5, vx: 0, vy: 0, pull: 0 };
    let V = 0, ge = 0, Fe = !0;
    const he = () => {
      const L = se.current, T = L.colors, p = x.time / L.speed;
      let k;
      if (L.variant === "flow")
        k = `${T.map((G, Y) => {
          const Z = p * kp, E = 0.55 + Y * 0.618 % 1 * 0.5;
          let _ = 50 + 44 * Math.sin(Z * E + Y * 2.1), z = 50 + 40 * Math.sin(Z * (E * 0.83 + 0.21) + Y * 1.3);
          return Y === 0 && (_ += (x.px * 100 - _) * x.pull, z += (x.py * 100 - z) * x.pull), `radial-gradient(ellipse ${(22 + 12 * L.scale).toFixed(1)}% ${(60 + 30 * L.scale).toFixed(1)}% at ${_.toFixed(2)}% ${z.toFixed(2)}%, ${G} 0%, transparent 100%)`;
        }).join(", ")}, linear-gradient(${L.angle}deg, ${T.join(", ")})`;
      else if (L.variant === "conic") {
        const J = L.yoyo ? Math.sin(p * Math.PI) * 50 : p * 360, G = 50 + (x.px * 100 - 50) * x.pull, Y = 260 + (x.py * 100 - 260) * x.pull;
        k = `repeating-conic-gradient(from ${(J - 30).toFixed(2)}deg at ${G.toFixed(2)}% ${Y.toFixed(2)}%, ${[...T, T[0]].map((Z, E) => `${Z} ${(E / T.length * 60 * (3 / L.scale)).toFixed(2)}deg`).join(", ")})`;
      } else {
        const J = [...T, T[0]], G = 100 * L.scale;
        let Y;
        if (L.yoyo) {
          const E = p % 2, _ = E < 1 ? E : 2 - E;
          Y = (0.5 - Math.cos(Math.PI * _) / 2) * (G - 100);
        } else
          Y = p % 1 * G;
        Y += (x.px - 0.5) * G * 0.5 * x.pull;
        const Z = J.map((E, _) => `${E} ${(_ / (J.length - 1) * G - Y).toFixed(2)}%`);
        k = `repeating-linear-gradient(${L.angle}deg, ${Z.join(", ")})`;
      }
      re.style.setProperty("--gt-gradient", k);
    }, Be = (L) => {
      if (V = 0, !Fe) return;
      const T = se.current, p = Math.min(0.05, Math.max(0, (L - ge) / 1e3));
      ge = L;
      const k = g || T.pauseOnHover && x.inside;
      k || (x.time += p);
      const J = T.followPointer && x.inside ? 1 : 0;
      x.pull += (J - x.pull) * (1 - Math.exp(-p * 6));
      const G = 160;
      x.vx += ((x.x - x.px) * G - x.vx * 2 * Math.sqrt(G)) * p, x.vy += ((x.y - x.py) * G - x.vy * 2 * Math.sqrt(G)) * p, x.px += x.vx * p, x.py += x.vy * p, he();
      const Y = Math.abs(x.pull - J) > 1e-3 || Math.abs(x.vx) + Math.abs(x.vy) > 1e-3;
      !x.visible || k && !Y || (V = requestAnimationFrame(Be));
    }, Pe = () => {
      V || !Fe || (ge = performance.now(), V = requestAnimationFrame(Be));
    };
    Le.current = () => {
      he(), Pe();
    };
    const le = (L) => {
      const T = re.getBoundingClientRect();
      x.x = Ao((L.clientX - T.left) / T.width, 0, 1), x.y = Ao((L.clientY - T.top) / T.height, 0, 1);
    }, Ne = (L) => {
      le(L), x.inside || (x.px = x.x, x.py = x.y), x.inside = !0, Pe();
    }, c = (L) => {
      le(L), Pe();
    }, ye = () => {
      x.inside = !1, Pe();
    }, ie = new IntersectionObserver((L) => {
      x.visible = L.some((T) => T.isIntersecting), x.visible && Pe();
    });
    return ie.observe(re), re.addEventListener("pointerenter", Ne), re.addEventListener("pointermove", c), re.addEventListener("pointerleave", ye), he(), Pe(), () => {
      Fe = !1, cancelAnimationFrame(V), ie.disconnect(), re.removeEventListener("pointerenter", Ne), re.removeEventListener("pointermove", c), re.removeEventListener("pointerleave", ye), Le.current = null;
    };
  }, []);
  const Ue = [...Ie, Ie[0]];
  return /* @__PURE__ */ u.jsx(
    "span",
    {
      ref: fe,
      className: `gradient-text${oe ? " gradient-text--border" : ""}${ke ? ` ${ke}` : ""}`,
      style: {
        "--gt-gradient": `linear-gradient(${I ? Ec[I] ?? F : F}deg, ${Ue.join(", ")})`,
        "--gt-border": `${Re}px`,
        "--gt-glow": Ao(W, 0, 1),
        ...Ce
      },
      children: /* @__PURE__ */ u.jsxs("span", { className: "gradient-text__inner", children: [
        /* @__PURE__ */ u.jsx("span", { className: "gradient-text__content", children: d }),
        W > 0 ? /* @__PURE__ */ u.jsx("span", { className: "gradient-text__glow", "aria-hidden": "true", children: d }) : null
      ] })
    }
  );
}
const _c = {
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
}, Ep = ["circle", "beam"], _p = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`, _l = (d, C, a) => Math.min(a, Math.max(C, d)), Cc = (d, C) => {
  const a = _l(C, 0, 1), H = (1 - a) ** 1.5 * 0.85, F = ($, K) => `color-mix(in srgb, ${d} ${($ * 100).toFixed(2)}%, transparent) ${(K * 100).toFixed(2)}%`, I = [F(1, 0)];
  for (let $ = 0; $ <= 14; $++) {
    const K = H + (1 - H) * $ / 14, W = (K - H) / (1 - H), oe = 1 - W * W * (3 - 2 * W), Re = Math.exp(-4.6 * W * W) * (1 - W ** 6);
    I.push(F(oe + (Re - oe) * a, K));
  }
  return I.join(", ");
}, zo = ({
  children: d,
  className: C = "",
  style: a,
  spotlightColor: H,
  intensity: F = 0.15,
  spotlightSize: I = 240,
  softness: $ = 0.7,
  shape: K = "circle",
  borderGlow: W = 0.6,
  proximity: oe = 80,
  smoothing: Re = 0.3,
  ambient: ce = !1,
  flare: ve = !0,
  grain: ke = 0,
  theme: Ce = "dark",
  ...fe
}) => {
  const se = P.useRef(null), Le = P.useRef(null), Ie = P.useRef(null), Ue = P.useRef(null), re = P.useRef(null), g = _c[Ce] ?? _c.dark, x = H ?? g.light, ge = {
    shape: Ep.includes(K) ? K : "circle",
    fill: Cc(x, $),
    edge: Cc(x, 1),
    size: Math.max(20, I),
    intensity: _l(F, 0, 1) * g.fill,
    borderGlow: _l(W, 0, 1) * g.edge,
    proximity: Math.max(0, oe),
    smoothing: _l(Re, 0, 1),
    ambient: ce,
    flare: ve,
    grain: _l(ke, 0, 1)
  }, Fe = P.useRef(ge);
  return Fe.current = ge, P.useEffect(() => {
    var he;
    (he = re.current) == null || he.call(re);
  }), P.useEffect(() => {
    var Ke;
    const he = se.current, Be = Le.current, Pe = Ie.current, le = Ue.current;
    if (!he || !Be || !Pe || !le) return;
    const Ne = ((Ke = window.matchMedia) == null ? void 0 : Ke.call(window, "(prefers-reduced-motion: reduce)").matches) ?? !1, c = { x: 0, y: 0, presence: 0, flare: 0, time: Math.random() * 60, pressed: !1, visible: !0 }, ye = { x: 0, y: 0, active: !1 }, ie = { light: "", edge: "", noise: "" };
    let R = null, L = 0, T = 0, p = !0;
    const k = (ae, Se, Ae, ze, S) => {
      if (ae.shape === "beam") {
        const w = Math.max(Se * 0.6, ze + Se * 0.55);
        return `radial-gradient(${(Se * 0.55).toFixed(1)}px ${w.toFixed(1)}px at ${Ae.toFixed(1)}px 0px, ${S})`;
      }
      return `radial-gradient(circle ${Se.toFixed(1)}px at ${Ae.toFixed(1)}px ${ze.toFixed(1)}px, ${S})`;
    }, J = (ae) => {
      const Se = ae.size * (1 + 0.2 * c.flare), Ae = 1 + 0.7 * c.flare, ze = k(ae, Se, c.x, c.y, ae.fill), S = k(ae, Se * 0.6, c.x, ae.shape === "beam" ? 0 : c.y, ae.edge);
      ze !== ie.light && (ie.light = ze, Be.style.background = ze), S !== ie.edge && (ie.edge = S, le.style.background = S), Be.style.opacity = String(Math.min(1, c.presence * ae.intensity * Ae)), le.style.opacity = String(Math.min(1, c.presence * ae.borderGlow * Ae));
      const w = ae.grain > 0 ? k(ae, Se, c.x, c.y, "#000 0%, transparent 100%") : "none";
      w !== ie.noise && (ie.noise = w, Pe.style.webkitMaskImage = w, Pe.style.maskImage = w), Pe.style.opacity = String(c.presence * ae.grain);
    }, G = (ae) => {
      if (L = 0, !p) return;
      const Se = Fe.current, Ae = Math.min(0.05, Math.max(1e-3, (ae - T) / 1e3));
      T = ae;
      const ze = he.getBoundingClientRect();
      let S = c.x, w = c.y, U = 0;
      if (R && he.contains(R)) {
        const De = R.getBoundingClientRect();
        S = De.left + De.width / 2 - ze.left, w = De.top + De.height / 2 - ze.top, U = 1;
      } else if (ye.active) {
        S = ye.x - ze.left, w = ye.y - ze.top;
        const De = Math.hypot(Math.max(0, -S, S - ze.width), Math.max(0, -w, w - ze.height));
        De === 0 ? U = 1 : Se.proximity > 0 && (U = Math.max(0, 1 - De / Se.proximity) ** 2);
      }
      if (U < 0.6 && Se.ambient && c.visible) {
        Ne || (c.time += Ae);
        const De = 0.6 - U;
        S += (ze.width * (0.5 + 0.34 * Math.sin(c.time * 0.43)) - S) * (De / 0.6), w += (ze.height * (0.5 + 0.3 * Math.sin(c.time * 0.61 + 1.3)) - w) * (De / 0.6), U = 0.6;
      }
      c.presence < 0.02 && U > 0 && !Se.ambient && (c.x = S, c.y = w);
      const D = Ne || Se.smoothing === 0 ? 1 : 1 - Math.exp(-Ae / (0.015 + Se.smoothing * 0.22));
      c.x += (S - c.x) * D, c.y += (w - c.y) * D;
      const j = Ne ? 1 : 1 - Math.exp(-Ae / (U > c.presence ? 0.1 : 0.32));
      c.presence += (U - c.presence) * j, Math.abs(U - c.presence) < 2e-3 && (c.presence = U);
      const ee = c.pressed && Se.flare && !Ne ? 1 : 0;
      c.flare += (ee - c.flare) * (1 - Math.exp(-Ae / (ee ? 0.05 : 0.28))), Math.abs(ee - c.flare) < 2e-3 && (c.flare = ee), J(Se), (!(!(Math.abs(S - c.x) > 0.1 || Math.abs(w - c.y) > 0.1) && c.presence === U && c.flare === ee) || Se.ambient && c.visible && !Ne) && (L = requestAnimationFrame(G));
    }, Y = () => {
      L || !p || (T = performance.now(), L = requestAnimationFrame(G));
    };
    re.current = Y;
    const Z = (ae) => {
      ye.x = ae.clientX, ye.y = ae.clientY, ye.active = !0, (c.presence > 0 || Fe.current.proximity > 0 || he.contains(ae.target)) && Y();
    }, E = (ae) => {
      ae.relatedTarget || (ye.active = !1, Y());
    }, _ = (ae) => {
      ye.x = ae.clientX, ye.y = ae.clientY, ye.active = !0, c.pressed = !0, Y();
    }, z = (ae) => {
      ae.pointerType !== "mouse" && (ye.active = !1), !(!c.pressed && ae.pointerType === "mouse") && (c.pressed = !1, Y());
    }, ue = (ae) => {
      !(ae.target instanceof Element) || !ae.target.matches(":focus-visible") || (R = ae.target, Y());
    }, B = (ae) => {
      he.contains(ae.relatedTarget) || (R = null, Y());
    }, Ee = () => {
      (ye.active || c.presence > 0) && Y();
    }, _e = new IntersectionObserver((ae) => {
      c.visible = ae.some((Se) => Se.isIntersecting), c.visible && Y();
    });
    return _e.observe(he), window.addEventListener("pointermove", Z), window.addEventListener("pointerup", z), window.addEventListener("pointercancel", z), window.addEventListener("scroll", Ee, { capture: !0, passive: !0 }), document.addEventListener("pointerout", E), he.addEventListener("pointerdown", _), he.addEventListener("focusin", ue), he.addEventListener("focusout", B), Y(), () => {
      p = !1, cancelAnimationFrame(L), _e.disconnect(), window.removeEventListener("pointermove", Z), window.removeEventListener("pointerup", z), window.removeEventListener("pointercancel", z), window.removeEventListener("scroll", Ee, { capture: !0 }), document.removeEventListener("pointerout", E), he.removeEventListener("pointerdown", _), he.removeEventListener("focusin", ue), he.removeEventListener("focusout", B), re.current = null;
    };
  }, []), /* @__PURE__ */ u.jsxs(
    "div",
    {
      ref: se,
      className: `spotlight-card${C ? ` ${C}` : ""}`,
      style: {
        "--spotlight-card-surface": g.surface,
        "--spotlight-card-border": g.border,
        "--spotlight-card-shadow": g.shadow,
        ...a
      },
      ...fe,
      children: [
        /* @__PURE__ */ u.jsx("span", { ref: Le, className: "spotlight-card__light", "aria-hidden": "true" }),
        /* @__PURE__ */ u.jsx("span", { ref: Ie, className: "spotlight-card__grain", style: { backgroundImage: _p }, "aria-hidden": "true" }),
        d,
        /* @__PURE__ */ u.jsx("span", { className: "spotlight-card__border", "aria-hidden": "true" }),
        /* @__PURE__ */ u.jsx("span", { ref: Ue, className: "spotlight-card__edge", "aria-hidden": "true" })
      ]
    }
  );
}, Ns = { trackers: [], entries: [] }, Do = "ath-private-v1", $o = 864e5, Io = () => new Date(Date.now() - (/* @__PURE__ */ new Date()).getTimezoneOffset() * 6e4).toISOString().slice(0, 10), Nc = new TextEncoder(), Ts = (d) => Array.from(d).map((C) => C.toString(16).padStart(2, "0")).join("");
function Ms(d) {
  if (typeof d != "string" || !/^([0-9a-f]{2})+$/.test(d)) throw Error();
  return Uint8Array.from(d.match(/../g), (C) => parseInt(C, 16));
}
async function Tc(d, C) {
  const a = await crypto.subtle.importKey("raw", Nc.encode(d), "PBKDF2", !1, ["deriveKey"]);
  return crypto.subtle.deriveKey({ name: "PBKDF2", salt: C, iterations: 6e5, hash: "SHA-256" }, a, { name: "AES-GCM", length: 256 }, !1, ["encrypt", "decrypt"]);
}
async function Cp(d, C) {
  const a = crypto.getRandomValues(new Uint8Array(16)), H = crypto.getRandomValues(new Uint8Array(12)), F = await Tc(C, a), I = await crypto.subtle.encrypt({ name: "AES-GCM", iv: H }, F, Nc.encode(JSON.stringify(d)));
  return JSON.stringify({ salt: Ts(a), iv: Ts(H), data: Ts(new Uint8Array(I)) });
}
async function Rp(d, C) {
  const a = JSON.parse(d), H = await Tc(C, Ms(a.salt)), F = JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({ name: "AES-GCM", iv: Ms(a.iv) }, H, Ms(a.data))));
  if (!Array.isArray(F.trackers) || !Array.isArray(F.entries)) throw Error();
  return F;
}
function Pp(d) {
  const C = URL.createObjectURL(new Blob([d], { type: "application/json" })), a = document.createElement("a");
  a.href = C, a.download = "ath-backup.json", a.click(), setTimeout(() => URL.revokeObjectURL(C), 1500);
}
function Np({ entries: d }) {
  const [C, a] = P.useState(0), H = /* @__PURE__ */ new Date(), F = new Date(H.getFullYear(), H.getMonth() + C, 1), I = new Date(F.getFullYear(), F.getMonth() + 1, 0).getDate();
  return /* @__PURE__ */ u.jsxs("div", { className: "calendar", children: [
    /* @__PURE__ */ u.jsxs("div", { className: "row", children: [
      /* @__PURE__ */ u.jsx("button", { "aria-label": "Previous month", onClick: () => a(C - 1), children: "←" }),
      /* @__PURE__ */ u.jsx("b", { children: F.toLocaleDateString("en-US", { month: "long", year: "numeric" }) }),
      /* @__PURE__ */ u.jsx("button", { disabled: !C, "aria-label": "Next month", onClick: () => a(C + 1), children: "→" })
    ] }),
    /* @__PURE__ */ u.jsxs("div", { className: "month", children: [
      "SMTWTFS".split("").map(($, K) => /* @__PURE__ */ u.jsx("small", { children: $ }, K)),
      Array.from({ length: I }, ($, K) => {
        const W = [F.getFullYear(), String(F.getMonth() + 1).padStart(2, "0"), String(K + 1).padStart(2, "0")].join("-"), oe = d.filter((Re) => Re.date === W);
        return /* @__PURE__ */ u.jsx("span", { style: K ? {} : { gridColumnStart: F.getDay() + 1 }, "data-checked": !!oe.length, "aria-label": W + " " + oe.length + " check-ins", title: oe.map((Re) => Re.mood).join(", "), children: K + 1 }, W);
      })
    ] }),
    /* @__PURE__ */ u.jsx("small", { children: "Highlighted dates have check-ins." })
  ] });
}
function Tp(d) {
  const C = document.createElement("canvas");
  C.width = 1080, C.height = 1080;
  const a = C.getContext("2d"), H = a.createLinearGradient(0, 0, 0, 1080);
  H.addColorStop(0, "#0c0b18"), H.addColorStop(0.6, "#893a48"), H.addColorStop(1, "#161119"), a.fillStyle = H, a.fillRect(0, 0, 1080, 1080);
  const F = a.createLinearGradient(0, 230, 0, 670);
  F.addColorStop(0, "#ffedca"), F.addColorStop(1, "#ff655c"), a.fillStyle = F, a.beginPath(), a.arc(540, 540, 328, 0, 2 * Math.PI), a.fill();
  for (let $ = 0; $ < 5; $++) {
    a.fillStyle = ["#623344", "#462636", "#301f2d", "#201723", "#110e18"][$], a.beginPath(), a.moveTo(0, 1080);
    for (let K = 0; K <= 1080; K++) a.lineTo(K, 650 + $ * 38 + Math.sin(K / 86 + $) * 38 + Math.cos(K / 29 + $) * 12 + Math.sin(K / 7) * 4);
    a.lineTo(1080, 1080), a.fill();
  }
  a.textAlign = "center", a.fillStyle = "#fff4ea", a.font = "bold 34px system-ui", a.fillText("AFTER THE HIGH", 540, 110), a.fillStyle = "#1a1019", a.font = "900 186px system-ui", a.fillText(String(d), 540, 522, 550), a.font = "bold 44px system-ui", a.fillText(d === 1 ? "DAY" : "DAYS", 540, 593), a.fillStyle = "#fff4ea", a.font = "bold 46px system-ui", a.fillText("One day at a time.", 540, 958);
  const I = document.createElement("a");
  I.href = C.toDataURL(), I.download = "milestone.png", I.click();
}
function Mp({ t: d, remove: C }) {
  const [a, H] = P.useState(Date.now());
  P.useEffect(() => {
    const $ = setInterval(() => H(Date.now()), 1e3);
    return () => clearInterval($);
  }, []);
  const F = Math.max(0, a - (/* @__PURE__ */ new Date(d.start + "T00:00")).getTime()), I = Math.floor(F / $o);
  return /* @__PURE__ */ u.jsxs("article", { className: "clock", children: [
    /* @__PURE__ */ u.jsxs("div", { className: "row", children: [
      /* @__PURE__ */ u.jsx("b", { children: d.name }),
      /* @__PURE__ */ u.jsx("button", { onClick: C, children: "Remove" })
    ] }),
    /* @__PURE__ */ u.jsxs("strong", { children: [
      I,
      " ",
      I === 1 ? "day" : "days"
    ] }),
    " ",
    new Date(F % $o).toISOString().slice(11, 19),
    /* @__PURE__ */ u.jsx("progress", { max: d.goal, value: Math.min(d.goal, I) }),
    /* @__PURE__ */ u.jsxs("small", { children: [
      I >= d.goal ? "Goal reached!" : d.goal - I + " days to goal",
      " · Since ",
      d.start
    ] }),
    /* @__PURE__ */ u.jsxs("p", { children: [
      "Estimated savings ",
      (F / $o * d.cost).toLocaleString("en-US", { style: "currency", currency: "USD" })
    ] }),
    /* @__PURE__ */ u.jsx("div", { className: "badges", children: [1, 7, 30, 90, 180, 365, d.goal].filter(($, K, W) => $ <= I && W.indexOf($) === K).sort(($, K) => $ - K).map(($) => /* @__PURE__ */ u.jsxs("span", { children: [
      "✓ ",
      $,
      "d"
    ] }, $)) }),
    /* @__PURE__ */ u.jsx("button", { onClick: () => Tp(I), children: "Download milestone · PNG" })
  ] });
}
function jp({ pause: d, color: C }) {
  const [a, H] = P.useState(Ns), [F, I] = P.useState(!1), [$, K] = P.useState(() => {
    try {
      return !!localStorage.getItem(Do);
    } catch {
      return !1;
    }
  }), [W, oe] = P.useState(""), [Re, ce] = P.useState(""), [ve, ke] = P.useState(!1), [Ce, fe] = P.useState(3), [se, Le] = P.useState(!1);
  P.useEffect(() => {
    if (!F) return;
    const g = (x) => {
      x.preventDefault(), x.returnValue = !0;
    };
    return window.addEventListener("beforeunload", g), () => window.removeEventListener("beforeunload", g);
  }, [F]);
  function Ie(g) {
    H(g), I(!0), ce("");
  }
  async function Ue(g, x) {
    if (!ve) {
      if (W.length < 12) {
        ce("Enter a passphrase of at least 12 characters.");
        return;
      }
      ke(!0);
      try {
        if (g === "unlock" || g === "restore") {
          if (x && x.size > 3e7) throw Error();
          const V = await Rp(x ? await x.text() : localStorage.getItem(Do), W);
          if (x && !confirm("Replace the open session with this backup? Save afterwards to keep it here.")) return;
          H(V), K(!1), I(!!x), ce(x ? "Backup opened. Save to keep it on this browser." : "Unlocked.");
        } else {
          const V = await Cp(a, W);
          g === "backup" ? (Pp(V), ce("Encrypted backup downloaded.")) : (localStorage.setItem(Do, V), I(!1), ce("Saved on this browser and locked."), H(Ns), K(!0), Le(!1));
        }
        oe("");
      } catch {
        ce("Could not complete that action. Check the passphrase, file and browser storage.");
      } finally {
        ke(!1);
      }
    }
  }
  const re = { spotlightColor: C, className: "tile" };
  return /* @__PURE__ */ u.jsxs("div", { className: "dashboard", children: [
    /* @__PURE__ */ u.jsx("div", { className: "kicker", children: "Personal workspace" }),
    /* @__PURE__ */ u.jsxs("h2", { children: [
      "My recovery",
      /* @__PURE__ */ u.jsx("span", { children: "." })
    ] }),
    /* @__PURE__ */ u.jsx("p", { children: "Every day counts. A setback doesn't erase the work you've done." }),
    /* @__PURE__ */ u.jsxs("div", { className: "bento", children: [
      /* @__PURE__ */ u.jsxs(zo, { ...re, children: [
        /* @__PURE__ */ u.jsx("h3", { children: $ ? "Your journal is locked" : "Private session" }),
        /* @__PURE__ */ u.jsx("p", { children: $ ? "Enter your passphrase to resume." : "Changes stay in this tab until you save. Saving locks your trackers and check-ins on this browser. Keep the passphrase safe. It cannot be recovered." }),
        /* @__PURE__ */ u.jsxs("fieldset", { disabled: ve, children: [
          /* @__PURE__ */ u.jsx("input", { "aria-label": "Passphrase", type: "password", autoComplete: "off", value: W, placeholder: "Passphrase · 12+ characters", onChange: (g) => oe(g.target.value) }),
          /* @__PURE__ */ u.jsxs("div", { className: "row", children: [
            /* @__PURE__ */ u.jsx("button", { onClick: () => Ue($ ? "unlock" : "save"), children: $ ? "Unlock" : "Save & lock" }),
            !$ && /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
              /* @__PURE__ */ u.jsx("button", { onClick: () => Ue("backup"), children: "Export backup" }),
              /* @__PURE__ */ u.jsxs("label", { className: "import", children: [
                "Restore backup",
                /* @__PURE__ */ u.jsx("input", { type: "file", accept: ".json", onChange: (g) => {
                  var V;
                  const x = (V = g.target.files) == null ? void 0 : V[0];
                  x && Ue("restore", x), g.target.value = "";
                } })
              ] })
            ] }),
            /* @__PURE__ */ u.jsx("button", { onClick: () => {
              if (confirm("Delete all personal trackers and check-ins from this browser and session?")) {
                try {
                  localStorage.removeItem(Do);
                } catch {
                  ce("Storage unavailable.");
                  return;
                }
                H(Ns), K(!1), oe(""), I(!1), ce("Cleared."), Le(!1);
              }
            }, children: "Clear data" })
          ] })
        ] }),
        /* @__PURE__ */ u.jsxs("div", { role: "status", children: [
          ve ? "Working…" : Re,
          F ? " Unsaved changes." : ""
        ] })
      ] }),
      /* @__PURE__ */ u.jsxs(zo, { ...re, children: [
        /* @__PURE__ */ u.jsx("div", { className: "orb" }),
        /* @__PURE__ */ u.jsx("h3", { children: "Need a moment?" }),
        /* @__PURE__ */ u.jsx("p", { children: "Try a quiet minute or reach out to someone." }),
        /* @__PURE__ */ u.jsxs("div", { className: "row", children: [
          /* @__PURE__ */ u.jsx("button", { onClick: d, children: "Take a pause" }),
          /* @__PURE__ */ u.jsx("a", { href: "#help", children: "Find support →" })
        ] })
      ] }),
      !$ && /* @__PURE__ */ u.jsxs("fieldset", { className: "editor", disabled: ve, children: [
        /* @__PURE__ */ u.jsxs(zo, { ...re, children: [
          /* @__PURE__ */ u.jsx("h3", { children: "My trackers" }),
          a.trackers.map((g, x) => /* @__PURE__ */ u.jsx(Mp, { t: g, remove: () => {
            confirm("Remove this tracker?") && Ie({ ...a, trackers: a.trackers.filter((V, ge) => x !== ge) });
          } }, x)),
          /* @__PURE__ */ u.jsxs("form", { onSubmit: (g) => {
            g.preventDefault();
            const x = g.currentTarget, V = new FormData(x), ge = String(V.get("name")).trim();
            ge && (Ie({ ...a, trackers: [...a.trackers, { name: ge, start: String(V.get("start")), cost: Number(V.get("cost")), goal: Number(V.get("goal")) }] }), x.reset());
          }, children: [
            /* @__PURE__ */ u.jsxs("label", { children: [
              "What are you tracking?",
              /* @__PURE__ */ u.jsx("input", { name: "name", required: !0, maxLength: 48, placeholder: "e.g. Nicotine-free" })
            ] }),
            /* @__PURE__ */ u.jsxs("label", { children: [
              "Start date",
              /* @__PURE__ */ u.jsx("input", { name: "start", required: !0, type: "date", min: "1900-01-01", defaultValue: Io(), max: Io() })
            ] }),
            /* @__PURE__ */ u.jsxs("div", { className: "pair", children: [
              /* @__PURE__ */ u.jsxs("label", { children: [
                "Daily spend ($)",
                /* @__PURE__ */ u.jsx("input", { type: "number", name: "cost", min: "0", max: "100000", step: ".01", defaultValue: "0" })
              ] }),
              /* @__PURE__ */ u.jsxs("label", { children: [
                "Goal in days",
                /* @__PURE__ */ u.jsx("input", { type: "number", name: "goal", required: !0, min: "1", max: "100000", defaultValue: "30" })
              ] })
            ] }),
            /* @__PURE__ */ u.jsx("button", { children: "Add tracker" })
          ] })
        ] }),
        /* @__PURE__ */ u.jsxs(zo, { ...re, children: [
          /* @__PURE__ */ u.jsx("h3", { children: "Daily check-in" }),
          /* @__PURE__ */ u.jsxs("form", { onSubmit: (g) => {
            g.preventDefault();
            const x = g.currentTarget, V = new FormData(x);
            Ie({ ...a, entries: [{ date: Io(), mood: String(V.get("mood")), level: Ce, note: String(V.get("note")) }, ...a.entries] }), x.reset(), fe(3);
          }, children: [
            /* @__PURE__ */ u.jsxs("label", { children: [
              "How are you feeling?",
              /* @__PURE__ */ u.jsx("select", { name: "mood", children: ["Steady", "Hopeful", "Happy", "Tired", "Anxious", "Low", "Overwhelmed"].map((g) => /* @__PURE__ */ u.jsx("option", { children: g }, g)) })
            ] }),
            /* @__PURE__ */ u.jsxs("label", { children: [
              "Craving intensity · ",
              Ce,
              "/10",
              /* @__PURE__ */ u.jsx("input", { type: "range", min: "0", max: "10", value: Ce, onChange: (g) => fe(+g.target.value) })
            ] }),
            /* @__PURE__ */ u.jsxs("label", { children: [
              "Journal",
              /* @__PURE__ */ u.jsx("textarea", { name: "note", rows: 4, maxLength: 3e3, placeholder: "What helped? What felt difficult?" })
            ] }),
            /* @__PURE__ */ u.jsx("button", { children: "Add check-in" })
          ] }),
          a.entries.length > 0 && /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
            /* @__PURE__ */ u.jsx(Np, { entries: a.entries }),
            /* @__PURE__ */ u.jsxs("p", { children: [
              a.entries.filter((g) => g.date >= new Date(Date.parse(Io()) - 6 * $o).toISOString().slice(0, 10)).length,
              " check-ins in the last 7 days"
            ] }),
            a.entries.slice(0, se ? void 0 : 3).map((g, x) => /* @__PURE__ */ u.jsxs("article", { children: [
              /* @__PURE__ */ u.jsxs("b", { children: [
                g.date,
                " · ",
                g.mood,
                " · ",
                g.level,
                "/10"
              ] }),
              /* @__PURE__ */ u.jsx("p", { children: g.note }),
              /* @__PURE__ */ u.jsx("button", { onClick: () => {
                confirm("Remove this entry?") && Ie({ ...a, entries: a.entries.filter((V, ge) => ge !== x) });
              }, children: "Remove" })
            ] }, x)),
            a.entries.length > 3 && /* @__PURE__ */ u.jsx("button", { onClick: () => Le(!se), children: se ? "Show fewer" : "Full history" })
          ] })
        ] })
      ] })
    ] })
  ] });
}
const bt = (d) => document.getElementById(d), Uo = Array.from(document.querySelectorAll(".scene")), ur = Uo.map((d) => d.querySelector("h2").textContent), Lp = [
  ["Explore", "Home", "Story guide", "My story", "Music", "Memorial"],
  ["Learn", "Substance index", "Vaping", "Nicotine quit tools", "FAQ", "Extension"],
  ["Recovery", "My recovery", "Take a pause", "Programs", "Find support", "Share"],
  ["Tools", "Search", "Theme studio", "Reading mode"]
], Fp = ["home", "journey", "my-story", "music", "memorial", "all-drugs", "vaping", "quit-tools", "faq", "extension", "progress", "pause", "programs", "help", "share", "search", "studio", "reader"];
let Ap = 0;
const Mc = Lp.map(([d, ...C], a) => ({ label: d, bgColor: ["#40242d", "#252638", "#183531", "#272629"][a], textColor: "#fff", links: C.map((H) => ({ label: H, href: "#" + Fp[Ap++] })) })), js = Mc.flatMap((d) => d.links), zp = {
  home: "M3 10L12 3 21 10V21H15V14H9V21H3Z",
  search: "M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l6 6",
  progress: "M3 4v16h18M6 14l5-5 4 3 6-8",
  pause: "M8 7a4 4 0 1 1 4 4H2m2 4h13a4 4 0 1 0-4-4M7 19h5",
  studio: "M3 6h4m4 0h10M3 18h10m4 0h4M11 6a2 2 0 1 1-4 0 2 2 0 1 1 4 0M17 18a2 2 0 1 1-4 0 2 2 0 1 1 4 0"
};
function Dp({ name: d }) {
  return /* @__PURE__ */ u.jsx("svg", { "aria-hidden": !0, width: "22", height: "22", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.8", strokeLinecap: "round", strokeLinejoin: "round", children: /* @__PURE__ */ u.jsx("path", { d: zp[d] }) });
}
const jc = { Crimson: "#ff7569", Midnight: "#a7b8ff", "After Hours": "#bd92ff", Recovery: "#6be3ce", "Withered Rose": "#e989a1", "Fallen Angel": "#e3e7eb", "Rainy Night": "#86baff", "New Beginning": "#ffb164", VHS: "#fd85de", Galaxy: "#908fff", Minimal: "#e8e6dc" }, Fs = { theme: "Crimson", color: jc.Crimson, quiet: !1, background: "Threads", scale: 100, speed: 6, density: 50, dock: !0 };
function Ip() {
  try {
    return { ...Fs, ...JSON.parse(localStorage.getItem("ath-theme") || "{}") };
  } catch {
    return Fs;
  }
}
const Oo = matchMedia("(prefers-reduced-motion: reduce)");
function Op() {
  const [d, C] = P.useState(0);
  return P.useEffect(() => {
    if (!d) return;
    const a = setTimeout(() => C(d - 1), 1e3);
    return () => clearTimeout(a);
  }, [d]), /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
    /* @__PURE__ */ u.jsx("p", { children: "Take a minute at your own pace. You can stop whenever you like." }),
    /* @__PURE__ */ u.jsx("div", { className: "breath", "data-on": !!d, children: d ? d + "s" : "Pause" }),
    /* @__PURE__ */ u.jsx("button", { onClick: () => C(d ? 0 : 60), children: d ? "Stop" : "Start one minute" }),
    /* @__PURE__ */ u.jsx("h3", { children: "Bring your attention back here" }),
    /* @__PURE__ */ u.jsx("p", { children: "Name five things you see, four you can touch, three you hear, two you smell and one you taste." }),
    /* @__PURE__ */ u.jsx("a", { className: "pillLink", href: "#help", children: "Find support →" })
  ] });
}
const Ls = Array.from(document.querySelectorAll("#all-drugs .card")), $p = bt("all-drugs").querySelector(".grid"), Lc = document.createElement("div");
$p.before(Lc);
function Up() {
  const [d, C] = P.useState(""), [a, H] = P.useState("All"), F = Ls.map(($) => $.querySelector("small").textContent), I = Ls.map(($, K) => (a === "All" || F[K] === a) && $.textContent.toLowerCase().includes(d.trim().toLowerCase()));
  return P.useEffect(() => Ls.forEach(($, K) => {
    $.hidden = !I[K];
  }), [d, a]), /* @__PURE__ */ u.jsxs("div", { className: "row filters", children: [
    /* @__PURE__ */ u.jsx("input", { type: "search", placeholder: "Search substances or effects", "aria-label": "Search substances", value: d, onChange: ($) => C($.target.value) }),
    /* @__PURE__ */ u.jsx("select", { "aria-label": "Category", value: a, onChange: ($) => H($.target.value), children: Array.from(/* @__PURE__ */ new Set(["All", ...F])).map(($) => /* @__PURE__ */ u.jsx("option", { children: $ }, $)) }),
    /* @__PURE__ */ u.jsxs("span", { role: "status", children: [
      I.filter(Boolean).length,
      " results"
    ] }),
    /* @__PURE__ */ u.jsx("button", { onClick: () => {
      C(""), H("All");
    }, children: "Reset" })
  ] });
}
function Bp() {
  var re;
  const [d, C] = P.useState(Ip), [a, H] = P.useState(Oo.matches), [F, I] = P.useState(""), [$, K] = P.useState(""), [W, oe] = P.useState(0), [Re, ce] = P.useState(!1), ve = P.useRef(null), ke = a || d.quiet || d.theme === "Minimal", Ce = d.color, fe = (g) => C({ ...d, ...g });
  P.useEffect(() => {
    const g = document.documentElement;
    g.style.setProperty("--accent", Ce), g.style.setProperty("--reading", d.scale + "%"), g.dataset.theme = d.theme, g.classList.toggle("quiet", ke);
    try {
      localStorage.setItem("ath-theme", JSON.stringify(d));
    } catch {
    }
  }, [d, ke]), P.useEffect(() => {
    const g = () => {
      const Fe = document.documentElement.scrollHeight - innerHeight;
      bt("readProgress").style.transform = "scaleX(" + Math.min(1, Math.max(0, scrollY / Fe)) + ")";
    };
    g(), window.addEventListener("scroll", g, { passive: !0 });
    const x = document.getElementById(location.hash.slice(1));
    x && requestAnimationFrame(() => x.scrollIntoView());
    const V = (Fe) => {
      (Fe.metaKey || Fe.ctrlKey) && Fe.key.toLowerCase() === "k" && (Fe.preventDefault(), ce(!1), I("search"));
    }, ge = () => H(Oo.matches);
    return window.addEventListener("keydown", V), Oo.addEventListener("change", ge), () => {
      window.removeEventListener("scroll", g), window.removeEventListener("keydown", V), Oo.removeEventListener("change", ge);
    };
  }, []), P.useEffect(() => {
    var g;
    F ? (ve.current.showModal(), (g = ve.current.querySelector("input[type=search]")) == null || g.focus()) : (ve.current.close(), K(""));
  }, [F]), P.useEffect(() => {
    Uo.forEach((g, x) => {
      g.hidden = x !== W;
    }), bt("journey").style.setProperty("--tone", Uo[W].dataset.color);
  }, [W]);
  function se(g) {
    var x;
    if (ce(!1), ["pause", "studio", "search", "reader"].includes(g)) {
      I(g);
      return;
    }
    I(""), g.startsWith("chapter-") && (oe(Number(g.slice(8))), g = "journey"), location.hash = g, (x = bt(g)) == null || x.scrollIntoView();
  }
  const Le = [...js.filter((g) => g.href !== "#search"), ...ur.map((g, x) => ({ label: g, href: "#chapter-" + x }))].filter((g) => g.label.toLowerCase().includes($.toLowerCase())), Ue = ["home", "search", "progress", "pause", "studio"].map((g) => ({ label: js.find((x) => x.href === "#" + g).label, icon: /* @__PURE__ */ u.jsx(Dp, { name: g }), onClick: () => se(g) }));
  return /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
    ar.createPortal(/* @__PURE__ */ u.jsxs("div", { className: "top", children: [
      /* @__PURE__ */ u.jsx(op, { lowMotion: ke, logo: /* @__PURE__ */ u.jsxs("strong", { onClick: () => ce(!1), className: "brand", children: [
        "AFTER THE HIGH",
        /* @__PURE__ */ u.jsx("span", { children: "." })
      ] }), logoAlt: "After the High • Home", logoHref: "#home", items: Mc, maxWidth: 1350, open: Re, onOpenChange: ce, intro: !1, menuLabel: !0, cta: { label: "Search", onClick: () => se("search") }, onLinkClick: (g, x, V) => {
        V.preventDefault(), se(g.href.slice(1));
      }, accentColor: Ce }, String(ke)),
      /* @__PURE__ */ u.jsx("a", { className: "helpNow", href: "#help", onClick: () => ce(!1), children: "Get help" })
    ] }), bt("navigation")),
    ar.createPortal(ke ? "THE HIGH" : /* @__PURE__ */ u.jsx(Sp, { colors: [Ce, "#ffe2c7", Ce], scale: 2, animationSpeed: 11, children: "THE HIGH" }), bt("high")),
    ar.createPortal(!ke && d.background === "Threads" ? /* @__PURE__ */ u.jsx(xp, { color: Ce, accentColor: "#ffd9bd", lineCount: d.density, angle: -8, speed: d.speed / 10, enableMouseInteraction: !0, amplitude: 1.15, opacity: 0.85 }) : null, bt("threads")),
    ar.createPortal(/* @__PURE__ */ u.jsxs("div", { className: "selector row", children: [
      /* @__PURE__ */ u.jsxs("span", { className: "kicker", children: [
        "Guide · ",
        W + 1,
        " / ",
        ur.length
      ] }),
      /* @__PURE__ */ u.jsx("select", { "aria-label": "Choose chapter", value: W, onChange: (g) => oe(+g.target.value), children: ur.map((g, x) => /* @__PURE__ */ u.jsx("option", { value: x, children: g }, x)) }),
      /* @__PURE__ */ u.jsx("button", { "aria-label": "Previous chapter", onClick: () => oe((W + ur.length - 1) % ur.length), children: "←" }),
      /* @__PURE__ */ u.jsx("button", { "aria-label": "Next chapter", onClick: () => oe((W + 1) % ur.length), children: "→" }),
      /* @__PURE__ */ u.jsx("button", { onClick: () => I("reader"), children: "Read all" })
    ] }), bt("chapters")),
    ar.createPortal(/* @__PURE__ */ u.jsx(Up, {}), Lc),
    ar.createPortal(/* @__PURE__ */ u.jsx(jp, { pause: () => I("pause"), color: Ce }), bt("progress")),
    d.dock && /* @__PURE__ */ u.jsx("div", { className: "tray", children: ke ? /* @__PURE__ */ u.jsx("div", { className: "still", children: Ue.map((g) => /* @__PURE__ */ u.jsx("button", { "aria-label": g.label, onClick: g.onClick, children: g.icon }, g.label)) }) : /* @__PURE__ */ u.jsx(hp, { items: Ue, baseItemSize: 42, magnification: 55, panelHeight: 56, gap: 6, tiles: !1, bounce: !1 }) }),
    /* @__PURE__ */ u.jsx("dialog", { ref: ve, "aria-labelledby": "panelTitle", onClose: () => I(""), onClick: (g) => {
      g.target === ve.current && I("");
    }, children: /* @__PURE__ */ u.jsxs("div", { className: "panel", onClick: (g) => {
      g.target.closest("a") && I("");
    }, children: [
      /* @__PURE__ */ u.jsxs("div", { className: "row", children: [
        /* @__PURE__ */ u.jsx("h2", { id: "panelTitle", children: (re = js.find((g) => g.href === "#" + F)) == null ? void 0 : re.label }),
        /* @__PURE__ */ u.jsx("button", { "aria-label": "Close panel", onClick: () => I(""), children: "×" })
      ] }),
      F === "pause" && /* @__PURE__ */ u.jsx(Op, {}),
      F === "search" && /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
        /* @__PURE__ */ u.jsx("input", { type: "search", "aria-label": "Find a section", placeholder: "Search sections and chapters", value: $, onChange: (g) => K(g.target.value), onKeyDown: (g) => {
          g.key === "Enter" && Le.length && se(Le[0].href.slice(1));
        } }),
        Le.map((g) => /* @__PURE__ */ u.jsxs("button", { className: "hit", onClick: () => se(g.href.slice(1)), children: [
          g.label,
          " ",
          /* @__PURE__ */ u.jsx("span", { children: "→" })
        ] }, g.href)),
        !Le.length && /* @__PURE__ */ u.jsx("p", { children: "No matches. Try “vaping” or “support”." })
      ] }),
      F === "reader" && /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
        Uo.map((g, x) => {
          var V;
          return /* @__PURE__ */ u.jsxs("article", { children: [
            /* @__PURE__ */ u.jsx("h3", { children: ur[x] }),
            /* @__PURE__ */ u.jsx("p", { children: (V = g.querySelector("p")) == null ? void 0 : V.textContent })
          ] }, x);
        }),
        /* @__PURE__ */ u.jsx("a", { href: "#help", children: "Get help →" })
      ] }),
      F === "studio" && /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
        /* @__PURE__ */ u.jsx("div", { className: "swatches", children: Object.entries(jc).map(([g, x]) => /* @__PURE__ */ u.jsxs("button", { "aria-pressed": g === d.theme, onClick: () => fe({ theme: g, color: x }), children: [
          /* @__PURE__ */ u.jsx("i", { style: { background: x } }),
          g
        ] }, g)) }),
        /* @__PURE__ */ u.jsxs("label", { children: [
          "Custom accent",
          /* @__PURE__ */ u.jsx("input", { type: "color", value: Ce, onChange: (g) => fe({ theme: "Custom", color: g.target.value }) })
        ] }),
        /* @__PURE__ */ u.jsxs("label", { children: [
          "Background",
          /* @__PURE__ */ u.jsxs("select", { value: d.background, onChange: (g) => fe({ background: g.target.value }), children: [
            /* @__PURE__ */ u.jsx("option", { children: "Threads" }),
            /* @__PURE__ */ u.jsx("option", { children: "Still sunset" })
          ] })
        ] }),
        ["speed", "density", "scale"].map((g, x) => /* @__PURE__ */ u.jsxs("label", { children: [
          ["Flow speed", "Thread count", "Reading size"][x],
          " · ",
          d[g],
          x === 2 ? "%" : "",
          /* @__PURE__ */ u.jsx("input", { type: "range", min: [1, 12, 100][x], max: [12, 90, 145][x], value: d[g], onChange: (V) => fe({ [g]: +V.target.value }) })
        ] }, g)),
        /* @__PURE__ */ u.jsxs("label", { children: [
          "Low motion",
          /* @__PURE__ */ u.jsx("input", { type: "checkbox", disabled: a, checked: ke, onChange: (g) => fe({ quiet: g.target.checked, theme: d.theme === "Minimal" ? "Custom" : d.theme }) })
        ] }),
        /* @__PURE__ */ u.jsxs("label", { children: [
          "Show quick dock",
          /* @__PURE__ */ u.jsx("input", { type: "checkbox", checked: d.dock, onChange: (g) => fe({ dock: g.target.checked }) })
        ] }),
        /* @__PURE__ */ u.jsx("button", { onClick: () => C(Fs), children: "Reset appearance" })
      ] })
    ] }) })
  ] });
}
document.documentElement.classList.add("enhanced");
bt("navigation").replaceChildren();
bt("high").replaceChildren();
Td.createRoot(bt("floating")).render(/* @__PURE__ */ u.jsx(Bp, {}));
"serviceWorker" in navigator && navigator.serviceWorker.register("./ath-worker.js").catch(() => {
});
document.querySelectorAll(".block .card").forEach((d) => {
  d.addEventListener("pointermove", (C) => {
    if (document.documentElement.classList.contains("quiet") || C.pointerType !== "mouse") return;
    const a = d.getBoundingClientRect();
    d.style.setProperty("--x", C.clientX - a.left + "px"), d.style.setProperty("--y", C.clientY - a.top + "px");
  });
});
