import {
    Ct as e,
    G as t,
    Gn as n,
    Hn as r,
    Pn as i,
    _n as a,
    _t as o,
    er as s,
    ft as c,
    rr as l,
    tr as u,
    zn as d,
} from './dist-BMYo8rjt.js';
function f(e) {
    return i() ? (r(e), !0) : !1;
}
var p = new WeakMap(),
    m = (...t) => {
        let n = t[0],
            r = c()?.proxy;
        if (r == null && !o())
            throw Error(`injectLocal must be called in setup`);
        return r && p.has(r) && n in p.get(r) ? p.get(r)[n] : e(...t);
    };
function h(e) {
    if (!d(e)) return n(e);
    let t = new Proxy(
        {},
        {
            get(t, n, r) {
                return l(Reflect.get(e.value, n, r));
            },
            set(t, n, r) {
                return (
                    d(e.value[n]) && !d(r)
                        ? (e.value[n].value = r)
                        : (e.value[n] = r),
                    !0
                );
            },
            deleteProperty(t, n) {
                return Reflect.deleteProperty(e.value, n);
            },
            has(t, n) {
                return Reflect.has(e.value, n);
            },
            ownKeys() {
                return Object.keys(e.value);
            },
            getOwnPropertyDescriptor() {
                return { enumerable: !0, configurable: !0 };
            },
        },
    );
    return n(t);
}
function g(e) {
    return h(t(e));
}
function _(e, ...t) {
    let n = t.flat(),
        r = n[0];
    return g(() =>
        Object.fromEntries(
            typeof r == `function`
                ? Object.entries(s(e)).filter(([e, t]) => !r(u(t), e))
                : Object.entries(s(e)).filter((e) => !n.includes(e[0])),
        ),
    );
}
var v = typeof window < `u` && typeof document < `u`;
typeof WorkerGlobalScope < `u` && globalThis instanceof WorkerGlobalScope;
var y = (e) => e !== void 0,
    b = Object.prototype.toString,
    x = (e) => b.call(e) === `[object Object]`;
function S(e) {
    return e.endsWith(`rem`) ? Number.parseFloat(e) * 16 : Number.parseFloat(e);
}
function C(e) {
    return Array.isArray(e) ? e : [e];
}
function w(e, t, n) {
    return a(e, t, { ...n, immediate: !0 });
}
export {
    S as a,
    f as c,
    x as i,
    w as l,
    v as n,
    _ as o,
    y as r,
    C as s,
    m as t,
};
