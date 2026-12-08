import {
    At as e,
    G as t,
    Hn as n,
    Ht as r,
    Lt as i,
    Nn as a,
    Nt as o,
    Pn as s,
    Xn as c,
    Yn as l,
    _n as u,
    _t as d,
    ft as f,
    jn as p,
    nr as m,
    qn as h,
    rr as g,
    tr as _,
    vn as v,
} from './dist-BMYo8rjt.js';
import {
    a as y,
    c as b,
    i as x,
    l as S,
    n as C,
    r as w,
    s as T,
    t as E,
} from './shared-C16swrWB.js';
function D(e, t) {
    return s() ? (n(e, t), !0) : !1;
}
function O() {
    let e = new Set(),
        t = (t) => {
            e.delete(t);
        };
    return {
        on: (n) => {
            e.add(n);
            let r = () => t(n);
            return (D(r), { off: r });
        },
        off: t,
        trigger: (...t) => Promise.all(Array.from(e).map((e) => e(...t))),
        clear: () => {
            e.clear();
        },
    };
}
function k(e) {
    let t = !1,
        n,
        r = a(!0);
    return (...i) => ((t ||= ((n = r.run(() => e(...i))), !0)), n);
}
var A = typeof window < `u` && typeof document < `u`;
typeof WorkerGlobalScope < `u` && globalThis instanceof WorkerGlobalScope;
var j = (e) => e !== void 0,
    M = Object.prototype.toString,
    ee = (e) => M.call(e) === `[object Object]`,
    N = P();
function P() {
    var e, t;
    return (
        A &&
        !!((e = window) != null && (e = e.navigator) != null && e.userAgent) &&
        (/iP(?:ad|hone|od)/.test(window.navigator.userAgent) ||
            (((t = window) == null || (t = t.navigator) == null
                ? void 0
                : t.maxTouchPoints) > 2 &&
                /iPad|Macintosh/.test(window?.navigator.userAgent)))
    );
}
function F(e) {
    return Array.isArray(e) ? e : [e];
}
function I(e) {
    return e || f();
}
function L(e) {
    if (!A) return e;
    let t = 0,
        n,
        r,
        i = () => {
            (--t, r && t <= 0 && (r.stop(), (n = void 0), (r = void 0)));
        };
    return (...o) => (
        (t += 1),
        r || ((r = a(!0)), (n = r.run(() => e(...o)))),
        D(i),
        n
    );
}
function R(e, t = 1e4) {
    return p((n, r) => {
        let i = _(e),
            a,
            o = () =>
                setTimeout(() => {
                    ((i = _(e)), r());
                }, _(t));
        return (
            D(() => {
                clearTimeout(a);
            }),
            {
                get() {
                    return (n(), i);
                },
                set(e) {
                    ((i = e), r(), clearTimeout(a), (a = o()));
                },
            }
        );
    });
}
function z(e, t) {
    I(t) && o(e, t);
}
function B(e, t, n = {}) {
    let { immediate: r = !0, immediateCallback: i = !1 } = n,
        a = c(!1),
        o;
    function s() {
        o &&= (clearTimeout(o), void 0);
    }
    function u() {
        ((a.value = !1), s());
    }
    function d(...n) {
        (i && e(),
            s(),
            (a.value = !0),
            (o = setTimeout(() => {
                ((a.value = !1), (o = void 0), e(...n));
            }, _(t))));
    }
    return (
        r && ((a.value = !0), A && d()),
        D(u),
        { isPending: l(a), start: d, stop: u }
    );
}
function V(e, t, n) {
    return u(e, t, { ...n, immediate: !0 });
}
var H = A ? window : void 0;
(A && window.document, A && window.navigator, A && window.location);
function U(e) {
    let t = _(e);
    return t?.$el ?? t;
}
function W(...e) {
    let n = (e, t, n, r) => (
            e.addEventListener(t, n, r),
            () => e.removeEventListener(t, n, r)
        ),
        r = t(() => {
            let t = F(_(e[0])).filter((e) => e != null);
            return t.every((e) => typeof e != `string`) ? t : void 0;
        });
    return V(
        () => [
            r.value?.map((e) => U(e)) ?? [H].filter((e) => e != null),
            F(_(r.value ? e[1] : e[0])),
            F(g(r.value ? e[2] : e[1])),
            _(r.value ? e[3] : e[2]),
        ],
        ([e, t, r, i], a, o) => {
            if (!e?.length || !t?.length || !r?.length) return;
            let s = ee(i) ? { ...i } : i,
                c = e.flatMap((e) =>
                    t.flatMap((t) => r.map((r) => n(e, t, r, s))),
                );
            o(() => {
                c.forEach((e) => e());
            });
        },
        { flush: `post` },
    );
}
function G() {
    let e = c(!1),
        t = f();
    return (
        t &&
            i(() => {
                e.value = !0;
            }, t),
        e
    );
}
function K(e) {
    return typeof e == `function`
        ? e
        : typeof e == `string`
          ? (t) => t.key === e
          : Array.isArray(e)
            ? (t) => e.includes(t.key)
            : () => !0;
}
function q(...e) {
    let t,
        n,
        r = {};
    e.length === 3
        ? ((t = e[0]), (n = e[1]), (r = e[2]))
        : e.length === 2
          ? typeof e[1] == `object`
              ? ((t = !0), (n = e[0]), (r = e[1]))
              : ((t = e[0]), (n = e[1]))
          : ((t = !0), (n = e[0]));
    let {
            target: i = H,
            eventName: a = `keydown`,
            passive: o = !1,
            dedupe: s = !1,
        } = r,
        c = K(t);
    return W(
        i,
        a,
        (e) => {
            (e.repeat && _(s)) || (c(e) && n(e));
        },
        o,
    );
}
function J(e) {
    return JSON.parse(JSON.stringify(e));
}
function Y(n, r, i, a = {}) {
    var o, s;
    let {
            clone: c = !1,
            passive: l = !1,
            eventName: d,
            deep: p = !1,
            defaultValue: m,
            shouldEmit: g,
        } = a,
        _ = f(),
        v =
            i ||
            _?.emit ||
            (_ == null || (o = _.$emit) == null ? void 0 : o.bind(_)) ||
            (_ == null || (s = _.proxy) == null || (s = s.$emit) == null
                ? void 0
                : s.bind(_?.proxy)),
        y = d;
    ((r ||= `modelValue`), (y ||= `update:${r.toString()}`));
    let b = (e) => (c ? (typeof c == `function` ? c(e) : J(e)) : e),
        x = () => (j(n[r]) ? b(n[r]) : m),
        S = (e) => {
            g ? g(e) && v(y, e) : v(y, e);
        };
    if (l) {
        let t = h(x()),
            i = !1;
        return (
            u(
                () => n[r],
                (n) => {
                    i || ((i = !0), (t.value = b(n)), e(() => (i = !1)));
                },
            ),
            u(
                t,
                (e) => {
                    !i && (e !== n[r] || p) && S(e);
                },
                { deep: p },
            ),
            t
        );
    }
    return t({
        get() {
            return x();
        },
        set(e) {
            S(e);
        },
    });
}
function X() {
    let e = f(),
        n = h(),
        i = t(() => a());
    r(() => {
        i.value !== a() && m(n);
    });
    function a() {
        return n.value &&
            `$el` in n.value &&
            [`#text`, `#comment`].includes(n.value.$el.nodeName)
            ? n.value.$el.nextElementSibling
            : U(n);
    }
    let o = Object.assign({}, e.exposed),
        s = {};
    for (let t in e.props)
        Object.defineProperty(s, t, {
            enumerable: !0,
            configurable: !0,
            get: () => e.props[t],
        });
    if (Object.keys(o).length > 0)
        for (let e in o)
            Object.defineProperty(s, e, {
                enumerable: !0,
                configurable: !0,
                get: () => o[e],
            });
    (Object.defineProperty(s, '$el', {
        enumerable: !0,
        configurable: !0,
        get: () => e.vnode.el,
    }),
        (e.exposed = s));
    function c(t) {
        if (
            ((n.value = t),
            t &&
                (Object.defineProperty(s, '$el', {
                    enumerable: !0,
                    configurable: !0,
                    get: () => (t instanceof Element ? t : t.$el),
                }),
                !(t instanceof Element) && !Object.hasOwn(t, `$el`)))
        ) {
            let n = t.$.exposed,
                r = Object.assign({}, s);
            for (let e in n)
                Object.defineProperty(r, e, {
                    enumerable: !0,
                    configurable: !0,
                    get: () => n[e],
                });
            e.exposed = r;
        }
    }
    return { forwardRef: c, currentRef: n, currentElement: i };
}
var Z = C ? window : void 0,
    Q = C ? window.document : void 0;
(C && window.navigator, C && window.location);
function te(e) {
    let t = _(e);
    return t?.$el ?? t;
}
function $(...e) {
    let n = [],
        r = () => {
            (n.forEach((e) => e()), (n.length = 0));
        },
        i = (e, t, n, r) => (
            e.addEventListener(t, n, r),
            () => e.removeEventListener(t, n, r)
        ),
        a = t(() => {
            let t = T(_(e[0])).filter((e) => e != null);
            return t.every((e) => typeof e != `string`) ? t : void 0;
        }),
        o = S(
            () => [
                a.value?.map((e) => te(e)) ?? [Z].filter((e) => e != null),
                T(_(a.value ? e[1] : e[0])),
                T(g(a.value ? e[2] : e[1])),
                _(a.value ? e[3] : e[2]),
            ],
            ([e, t, a, o]) => {
                if ((r(), !e?.length || !t?.length || !a?.length)) return;
                let s = x(o) ? { ...o } : o;
                n.push(
                    ...e.flatMap((e) =>
                        t.flatMap((t) => a.map((n) => i(e, t, n, s))),
                    ),
                );
            },
            { flush: `post` },
        );
    return (
        b(r),
        () => {
            (o(), r());
        }
    );
}
function ne() {
    let e = c(!1),
        t = f();
    return (
        t &&
            i(() => {
                e.value = !0;
            }, t),
        e
    );
}
function re(e) {
    let n = ne();
    return t(() => (n.value, !!e()));
}
var ie = Symbol(`vueuse-ssr-width`);
function ae() {
    let e = d() ? E(ie, null) : null;
    return typeof e == `number` ? e : void 0;
}
function oe(e, n = {}) {
    let { window: r = Z, ssrWidth: i = ae() } = n,
        a = re(
            () => r && `matchMedia` in r && typeof r.matchMedia == `function`,
        ),
        o = c(typeof i == `number`),
        s = c(),
        l = c(!1);
    return (
        v(() => {
            if (o.value) {
                o.value = !a.value;
                let t = _(e).split(`,`);
                l.value = t.some((e) => {
                    let t = e.includes(`not all`),
                        n = e.match(
                            /\(\s*min-width:\s*(-?\d+(?:\.\d*)?[a-z]+\s*)\)/,
                        ),
                        r = e.match(
                            /\(\s*max-width:\s*(-?\d+(?:\.\d*)?[a-z]+\s*)\)/,
                        ),
                        a = !!(n || r);
                    return (
                        n && a && (a = i >= y(n[1])),
                        r && a && (a = i <= y(r[1])),
                        t ? !a : a
                    );
                });
            } else
                a.value &&
                    ((s.value = r.matchMedia(_(e))),
                    (l.value = s.value.matches));
        }),
        $(
            s,
            `change`,
            (e) => {
                l.value = e.matches;
            },
            { passive: !0 },
        ),
        t(() => l.value)
    );
}
function se(e) {
    return JSON.parse(JSON.stringify(e));
}
function ce(n, r, i, a = {}) {
    let {
            clone: o = !1,
            passive: s = !1,
            eventName: c,
            deep: l = !1,
            defaultValue: d,
            shouldEmit: p,
        } = a,
        m = f(),
        g =
            i ||
            m?.emit ||
            m?.$emit?.bind(m) ||
            m?.proxy?.$emit?.bind(m?.proxy),
        _ = c;
    ((r ||= `modelValue`), (_ ||= `update:${r.toString()}`));
    let v = (e) => (o ? (typeof o == `function` ? o(e) : se(e)) : e),
        y = () => (w(n[r]) ? v(n[r]) : d),
        b = (e) => {
            p ? p(e) && g(_, e) : g(_, e);
        };
    if (s) {
        let t = y(),
            i = h(t),
            a = !1;
        return (
            u(
                () => n[r],
                (t) => {
                    a || ((a = !0), (i.value = v(t)), e(() => (a = !1)));
                },
            ),
            u(
                i,
                (e) => {
                    !a && (e !== n[r] || l) && b(e);
                },
                { deep: l },
            ),
            i
        );
    }
    return t({
        get() {
            return y();
        },
        set(e) {
            b(e);
        },
    });
}
export {
    R as _,
    X as a,
    B as b,
    U as c,
    Y as d,
    O as f,
    N as g,
    A as h,
    ce as i,
    W as l,
    L as m,
    $ as n,
    H as o,
    k as p,
    oe as r,
    q as s,
    Q as t,
    G as u,
    z as v,
    D as y,
};
