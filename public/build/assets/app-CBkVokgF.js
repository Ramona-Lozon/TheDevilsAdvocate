const __vite__mapDeps = (
    i,
    m = __vite__mapDeps,
    d = m.f ||
        (m.f = [
            'assets/Dashboard-CL_5XMyH.js',
            'assets/dist-BMYo8rjt.js',
            'assets/CardTitle-B5c2N9B_.js',
            'assets/utils-BqVolN9w.js',
            'assets/Welcome-BxnZkak1.js',
            'assets/Edit-C_LkuMN4.js',
            'assets/Index-CrAnUC4U.js',
            'assets/Index-Bu4bpUp2.js',
            'assets/button-Biq5J756.js',
            'assets/shared-C16swrWB.js',
            'assets/Show-B-_1Fu82.js',
            'assets/Label-D2TPCLPE.js',
            'assets/core-CN1QFHty.js',
            'assets/ForgotPassword-CwBxrjxw.js',
            'assets/TextLink-DJ99aYdd.js',
            'assets/Spinner-QFbI7aZh.js',
            'assets/password-DSVT9zkL.js',
            'assets/wayfinder-Dp7PqxvV.js',
            'assets/Login-Bf0sIYAh.js',
            'assets/Presence-F2V9A5Y_.js',
            'assets/createLucideIcon-DRHpExBc.js',
            'assets/PasswordInput-BfNUPGZg.js',
            'assets/ResetPassword-DLJK8Of8.js',
            'assets/VerifyEmail-BXApdkLX.js',
            'assets/verification-BOcn3HIw.js',
            'assets/Appearance-DCpkKtiO.js',
            'assets/Profile-CCMFSBwE.js',
            'assets/Security-C3sL8zRk.js',
        ]),
) => i.map((i) => d[i]);
import {
    a as e,
    c as t,
    i as n,
    n as r,
    o as i,
    r as a,
    s as o,
    t as s,
} from './Presence-F2V9A5Y_.js';
import {
    $t as c,
    At as l,
    Ct as u,
    D as d,
    Dt as f,
    Et as p,
    F as m,
    G as h,
    Gn as g,
    Gt as _,
    Hn as v,
    J as y,
    K as b,
    Kn as x,
    Lt as S,
    Nt as C,
    O as w,
    Pn as T,
    Sn as E,
    Tn as D,
    Ut as O,
    Vn as ee,
    Vt as te,
    Xn as ne,
    Xt as k,
    Y as A,
    Yn as re,
    Yt as ie,
    _n as j,
    a as ae,
    cn as oe,
    cr as se,
    dr as ce,
    er as le,
    ht as ue,
    i as de,
    it as M,
    k as fe,
    kt as N,
    lr as P,
    mt as F,
    nt as I,
    on as pe,
    or as L,
    q as R,
    qn as z,
    rr as B,
    sr as V,
    t as me,
    tr as H,
    tt as he,
    vn as U,
    wn as ge,
    yn as _e,
    z as ve,
    zn as ye,
} from './dist-BMYo8rjt.js';
import { n as be, t as W } from './utils-BqVolN9w.js';
import { a as xe, n as G, r as Se, t as Ce } from './button-Biq5J756.js';
import {
    _ as we,
    a as K,
    b as Te,
    c as Ee,
    d as De,
    f as Oe,
    g as ke,
    h as Ae,
    i as je,
    l as Me,
    m as Ne,
    n as Pe,
    p as Fe,
    r as Ie,
    s as Le,
    t as Re,
    u as ze,
    v as Be,
    y as Ve,
} from './core-CN1QFHty.js';
import { t as q } from './createLucideIcon-DRHpExBc.js';
import { o as He } from './shared-C16swrWB.js';
import { n as Ue } from './wayfinder-Dp7PqxvV.js';
import { t as We } from './navbar-X7hahzLz.js';
var Ge = `modulepreload`,
    Ke = function (e) {
        return `/build/` + e;
    },
    qe = {},
    Je = function (e) {
        return e.pathname.endsWith(`.css`);
    },
    Ye = function (e, t, n) {
        if (t in e) return e[t];
        let r = n();
        if (!r) {
            e[t] = void 0;
            return;
        }
        let i = r.then(
            () => {
                e[t] = void 0;
            },
            (n) => {
                throw ((e[t] = void 0), n);
            },
        );
        return ((e[t] = i), i);
    },
    Xe = function (e, t, n) {
        let r = Promise.resolve();
        if (t && t.length > 0) {
            let e,
                i = document.querySelector(`meta[property=csp-nonce]`),
                a = i?.nonce || i?.getAttribute(`nonce`);
            function o(e) {
                return Promise.all(
                    e.map((e) =>
                        Promise.resolve(e).then(
                            (e) => ({ status: `fulfilled`, value: e }),
                            (e) => ({ status: `rejected`, reason: e }),
                        ),
                    ),
                );
            }
            function s(e) {
                return import.meta.resolve
                    ? new URL(import.meta.resolve(e))
                    : new URL(e, import.meta.url);
            }
            r = o(
                t
                    .map((t) => {
                        t = Ke(t, n);
                        let r = s(t),
                            i = Je(r);
                        return Ye(qe, r.href, () => {
                            if (e === void 0) {
                                e = { all: new Set(), styles: new Set() };
                                let t = document.getElementsByTagName(`link`);
                                for (let n = t.length - 1; n >= 0; n--) {
                                    let r = t[n];
                                    (e.all.add(r.href),
                                        r.rel === `stylesheet` &&
                                            e.styles.add(r.href));
                                }
                            }
                            if ((i ? e.styles : e.all).has(r.href)) return;
                            let t = document.createElement(`link`);
                            if (
                                ((t.rel = i ? `stylesheet` : Ge),
                                i || (t.as = `script`),
                                (t.crossOrigin = ``),
                                (t.href = r.href),
                                a && t.setAttribute(`nonce`, a),
                                document.head.appendChild(t),
                                i)
                            )
                                return new Promise((e, n) => {
                                    (t.addEventListener(`load`, e),
                                        t.addEventListener(`error`, () =>
                                            n(
                                                Error(
                                                    `Unable to preload CSS for ${r}`,
                                                ),
                                            ),
                                        ));
                                });
                        });
                    })
                    .filter((e) => e !== void 0),
            );
        }
        function i(e) {
            let t = new Event(`vite:preloadError`, { cancelable: !0 });
            if (((t.payload = e), window.dispatchEvent(t), !t.defaultPrevented))
                throw e;
        }
        return r.then((t) => {
            for (let e of t || []) e.status === `rejected` && i(e.reason);
            return e().catch(i);
        });
    };
function Ze(e) {
    if (typeof window < `u`) {
        if (e === `system`) {
            let e = window.matchMedia(`(prefers-color-scheme: dark)`).matches
                ? `dark`
                : `light`;
            document.documentElement.classList.toggle(`dark`, e === `dark`);
        } else document.documentElement.classList.toggle(`dark`, e === `dark`);
    }
}
var Qe = (e, t, n = 365) => {
        if (typeof document > `u`) return;
        let r = n * 24 * 60 * 60;
        document.cookie = `${e}=${t};path=/;max-age=${r};SameSite=Lax`;
    },
    $e = () =>
        typeof window > `u`
            ? null
            : window.matchMedia(`(prefers-color-scheme: dark)`),
    et = () =>
        typeof window > `u` ? null : localStorage.getItem(`appearance`),
    tt = () =>
        typeof window > `u`
            ? !1
            : window.matchMedia(`(prefers-color-scheme: dark)`).matches,
    nt = () => {
        Ze(et() || `system`);
    };
function rt() {
    typeof window < `u` &&
        (Ze(et() || `system`), $e()?.addEventListener(`change`, nt));
}
var it = z(`system`);
function at() {
    S(() => {
        let e = localStorage.getItem(`appearance`);
        e && (it.value = e);
    });
    let e = h(() =>
        it.value === `system` ? (tt() ? `dark` : `light`) : it.value,
    );
    function t(e) {
        ((it.value = e),
            localStorage.setItem(`appearance`, e),
            Qe(`appearance`, e),
            Ze(e));
    }
    return { appearance: it, resolvedAppearance: e, updateAppearance: t };
}
function ot(e, t, n) {
    let r = n.originalEvent.target,
        i = new CustomEvent(e, { bubbles: !1, cancelable: !0, detail: n });
    (t && r.addEventListener(e, t, { once: !0 }), r.dispatchEvent(i));
}
var st = [`INPUT`, `TEXTAREA`];
function ct(e, t, n, r = {}) {
    if (!t || (r.enableIgnoredElement && st.includes(t.nodeName))) return null;
    let {
            arrowKeyOptions: i = `both`,
            attributeName: a = `[data-reka-collection-item]`,
            itemsArray: o = [],
            loop: s = !0,
            dir: c = `ltr`,
            preventScroll: l = !0,
            focus: u = !1,
        } = r,
        [d, f, p, m, h, g] = [
            e.key === `ArrowRight`,
            e.key === `ArrowLeft`,
            e.key === `ArrowUp`,
            e.key === `ArrowDown`,
            e.key === `Home`,
            e.key === `End`,
        ],
        _ = p || m,
        v = d || f;
    if (
        !h &&
        !g &&
        ((!_ && !v) || (i === `vertical` && v) || (i === `horizontal` && _))
    )
        return null;
    let y = n ? Array.from(n.querySelectorAll(a)) : o;
    if (!y.length) return null;
    l && e.preventDefault();
    let b = null;
    return (
        v || _
            ? (b = lt(y, t, {
                  goForward: _ ? m : c === `ltr` ? d : f,
                  loop: s,
              }))
            : h
              ? (b = y.at(0) || null)
              : g && (b = y.at(-1) || null),
        u && b?.focus(),
        b
    );
}
function lt(e, t, n, r = e.includes(t) ? e.length : e.length + 1) {
    if (--r === 0) return null;
    let i = e.indexOf(t),
        a;
    if (
        ((a =
            i === -1
                ? n.goForward
                    ? 0
                    : e.length - 1
                : n.goForward
                  ? i + 1
                  : i - 1),
        !n.loop && (a < 0 || a >= e.length))
    )
        return null;
    let o = e[(a + e.length) % e.length];
    return o
        ? o.hasAttribute(`disabled`) && o.getAttribute(`disabled`) !== `false`
            ? lt(e, o, n, r)
            : o
        : null;
}
var ut = new WeakMap();
function dt(e, t) {
    let n = ut.get(e);
    (n ||
        ((n = { owners: new Set(), original: e.body.style.pointerEvents }),
        ut.set(e, n)),
        n.owners.add(t),
        (e.body.style.pointerEvents = `none`));
}
function ft(e, t) {
    let n = ut.get(e);
    n?.owners.delete(t) &&
        n.owners.size === 0 &&
        (ut.delete(e), (e.body.style.pointerEvents = n.original));
}
function pt(e) {
    if (typeof e != `object` || !e) return !1;
    let t = Object.getPrototypeOf(e);
    return (t !== null &&
        t !== Object.prototype &&
        Object.getPrototypeOf(t) !== null) ||
        Symbol.iterator in e
        ? !1
        : Symbol.toStringTag in e
          ? Object.prototype.toString.call(e) === `[object Module]`
          : !0;
}
function mt(e, t, n = `.`, r) {
    if (!pt(t)) return mt(e, {}, n, r);
    let i = { ...t };
    for (let t of Object.keys(e)) {
        if (t === `__proto__` || t === `constructor`) continue;
        let a = e[t];
        a != null &&
            ((r && r(i, t, a, n)) ||
                (i[t] =
                    Array.isArray(a) && Array.isArray(i[t])
                        ? [...a, ...i[t]]
                        : pt(a) && pt(i[t])
                          ? mt(a, i[t], (n ? `${n}.` : ``) + t.toString(), r)
                          : a));
    }
    return i;
}
function ht(e) {
    return (...t) => t.reduce((t, n) => mt(t, n, ``, e), {});
}
var gt = ht(),
    _t = Symbol(`useBodyScrollLock`),
    vt = Ne(() => {
        let e = z(new Map()),
            t = z(),
            n = h(() => {
                for (let t of e.value.values()) if (t) return !0;
                return !1;
            }),
            r = i({ scrollBody: z(!0) }),
            a = null,
            o = () => {
                ((document.body.style.paddingRight = ``),
                    (document.body.style.marginRight = ``),
                    ft(document, _t),
                    document.documentElement.style.removeProperty(
                        `--scrollbar-width`,
                    ),
                    (document.body.style.overflow = t.value ?? ``),
                    ke && a?.(),
                    (t.value = void 0));
            };
        return (
            j(
                n,
                (e, i) => {
                    if (!Ae) return;
                    if (!e) {
                        i && o();
                        return;
                    }
                    t.value === void 0 &&
                        (t.value = document.body.style.overflow);
                    let s =
                            window.innerWidth -
                            document.documentElement.clientWidth,
                        c = { padding: s, margin: 0 },
                        u = r.scrollBody?.value
                            ? typeof r.scrollBody.value == `object`
                                ? gt(
                                      {
                                          padding:
                                              r.scrollBody.value.padding === !0
                                                  ? s
                                                  : r.scrollBody.value.padding,
                                          margin:
                                              r.scrollBody.value.margin === !0
                                                  ? s
                                                  : r.scrollBody.value.margin,
                                      },
                                      c,
                                  )
                                : c
                            : { padding: 0, margin: 0 };
                    (s > 0 &&
                        ((document.body.style.paddingRight =
                            typeof u.padding == `number`
                                ? `${u.padding}px`
                                : String(u.padding)),
                        (document.body.style.marginRight =
                            typeof u.margin == `number`
                                ? `${u.margin}px`
                                : String(u.margin)),
                        document.documentElement.style.setProperty(
                            `--scrollbar-width`,
                            `${s}px`,
                        ),
                        (document.body.style.overflow = `hidden`)),
                        ke &&
                            (a = Me(document, `touchmove`, (e) => xt(e), {
                                passive: !1,
                            })),
                        l(() => {
                            n.value &&
                                (dt(document, _t),
                                (document.body.style.overflow = `hidden`));
                        }));
                },
                { immediate: !0, flush: `sync` },
            ),
            e
        );
    });
function yt(e) {
    let t = Math.random().toString(36).substring(2, 7),
        n = vt();
    n.value.set(t, e ?? !1);
    let r = h({
        get: () => n.value.get(t) ?? !1,
        set: (e) => n.value.set(t, e),
    });
    return (
        Be(() => {
            n.value.delete(t);
        }),
        r
    );
}
function bt(e) {
    let t = window.getComputedStyle(e);
    if (
        t.overflowX === `scroll` ||
        t.overflowY === `scroll` ||
        (t.overflowX === `auto` && e.clientWidth < e.scrollWidth) ||
        (t.overflowY === `auto` && e.clientHeight < e.scrollHeight)
    )
        return !0;
    {
        let t = e.parentNode;
        return !(t instanceof Element) || t.tagName === `BODY` ? !1 : bt(t);
    }
}
function xt(e) {
    let t = e || window.event,
        n = t.target;
    return n instanceof Element && bt(n)
        ? !1
        : t.touches.length > 1 ||
              (t.preventDefault && t.cancelable && t.preventDefault(), !1);
}
function St(e) {
    let t = i({ dir: z(`ltr`) });
    return h(() => e?.value || t.dir?.value || `ltr`);
}
var Ct = 0;
function wt() {
    U((e) => {
        if (!Ae) return;
        let t = document.querySelectorAll(`[data-reka-focus-guard]`);
        (document.body.insertAdjacentElement(`afterbegin`, t[0] ?? Tt()),
            document.body.insertAdjacentElement(`beforeend`, t[1] ?? Tt()),
            Ct++,
            e(() => {
                (Ct === 1 &&
                    document
                        .querySelectorAll(`[data-reka-focus-guard]`)
                        .forEach((e) => e.remove()),
                    Ct--);
            }));
    });
}
function Tt() {
    let e = document.createElement(`span`);
    return (
        e.setAttribute(`data-reka-focus-guard`, ``),
        (e.tabIndex = 0),
        (e.style.outline = `none`),
        (e.style.opacity = `0`),
        (e.style.position = `fixed`),
        (e.style.pointerEvents = `none`),
        e
    );
}
function Et(e, t) {
    let n = we(!1, 300);
    Ve(() => {
        n.value = !1;
    });
    let r = z(null),
        i = Oe();
    function a() {
        ((r.value = null), (n.value = !1));
    }
    function o(e, t) {
        if (!t) return;
        let i = e.currentTarget,
            a = { x: e.clientX, y: e.clientY },
            o = Ot(a, Dt(a, i.getBoundingClientRect()), 1),
            s = kt(t.getBoundingClientRect()),
            c = jt([...o, ...s]);
        ((r.value = c), (n.value = !0));
    }
    return (
        U((n) => {
            if (e.value && t.value) {
                let r = e.value,
                    i = t.value,
                    a = (e) => o(e, i),
                    s = (e) => o(e, r);
                (r.addEventListener(`pointerleave`, a),
                    i.addEventListener(`pointerleave`, s),
                    n(() => {
                        (r.removeEventListener(`pointerleave`, a),
                            i.removeEventListener(`pointerleave`, s));
                    }));
            }
        }),
        U((n) => {
            if (r.value) {
                let o = (n) => {
                        if (!r.value || !(n.target instanceof Element)) return;
                        let o = n.target,
                            s = { x: n.clientX, y: n.clientY },
                            c = e.value?.contains(o) || t.value?.contains(o),
                            l = !At(s, r.value),
                            u = !!o.closest(`[data-grace-area-trigger]`);
                        c ? a() : (l || u) && (a(), i.trigger());
                    },
                    s = e.value?.ownerDocument;
                (s?.addEventListener(`pointermove`, o),
                    n(() => s?.removeEventListener(`pointermove`, o)));
            }
        }),
        { isPointerInTransit: n, onPointerExit: i.on }
    );
}
function Dt(e, t) {
    let n = Math.abs(t.top - e.y),
        r = Math.abs(t.bottom - e.y),
        i = Math.abs(t.right - e.x),
        a = Math.abs(t.left - e.x);
    switch (Math.min(n, r, i, a)) {
        case a:
            return `left`;
        case i:
            return `right`;
        case n:
            return `top`;
        case r:
            return `bottom`;
        default:
            throw Error(`unreachable`);
    }
}
function Ot(e, t, n = 5) {
    let r = [];
    switch (t) {
        case `top`:
            r.push({ x: e.x - n, y: e.y + n }, { x: e.x + n, y: e.y + n });
            break;
        case `bottom`:
            r.push({ x: e.x - n, y: e.y - n }, { x: e.x + n, y: e.y - n });
            break;
        case `left`:
            r.push({ x: e.x + n, y: e.y - n }, { x: e.x + n, y: e.y + n });
            break;
        case `right`:
            r.push({ x: e.x - n, y: e.y - n }, { x: e.x - n, y: e.y + n });
    }
    return r;
}
function kt(e) {
    let { top: t, right: n, bottom: r, left: i } = e;
    return [
        { x: i, y: t },
        { x: n, y: t },
        { x: n, y: r },
        { x: i, y: r },
    ];
}
function At(e, t) {
    let { x: n, y: r } = e,
        i = !1;
    for (let e = 0, a = t.length - 1; e < t.length; a = e++) {
        let o = t[e].x,
            s = t[e].y,
            c = t[a].x,
            l = t[a].y;
        s > r != l > r && n < ((c - o) * (r - s)) / (l - s) + o && (i = !i);
    }
    return i;
}
function jt(e) {
    let t = e.slice();
    return (
        t.sort((e, t) =>
            e.x < t.x ? -1 : e.x > t.x ? 1 : e.y < t.y ? -1 : +(e.y > t.y),
        ),
        Mt(t)
    );
}
function Mt(e) {
    if (e.length <= 1) return e.slice();
    let t = [];
    for (let n = 0; n < e.length; n++) {
        let r = e[n];
        for (; t.length >= 2;) {
            let e = t.at(-1),
                n = t[t.length - 2];
            if ((e.x - n.x) * (r.y - n.y) >= (e.y - n.y) * (r.x - n.x)) t.pop();
            else break;
        }
        t.push(r);
    }
    t.pop();
    let n = [];
    for (let t = e.length - 1; t >= 0; t--) {
        let r = e[t];
        for (; n.length >= 2;) {
            let e = n.at(-1),
                t = n[n.length - 2];
            if ((e.x - t.x) * (r.y - t.y) >= (e.y - t.y) * (r.x - t.x)) n.pop();
            else break;
        }
        n.push(r);
    }
    return (
        n.pop(),
        t.length === 1 &&
        n.length === 1 &&
        t[0].x === n[0].x &&
        t[0].y === n[0].y
            ? t
            : t.concat(n)
    );
}
var Nt = function (e) {
        return typeof document > `u`
            ? null
            : (Array.isArray(e) ? e[0] : e).ownerDocument.body;
    },
    Pt = new WeakMap(),
    Ft = new WeakMap(),
    It = {},
    Lt = 0,
    Rt = function (e) {
        return e && (e.host || Rt(e.parentNode));
    },
    zt = function (e, t) {
        return t
            .map(function (t) {
                if (e.contains(t)) return t;
                var n = Rt(t);
                return n && e.contains(n)
                    ? n
                    : (console.error(
                          `aria-hidden`,
                          t,
                          `in not contained inside`,
                          e,
                          `. Doing nothing`,
                      ),
                      null);
            })
            .filter(function (e) {
                return !!e;
            });
    },
    Bt = function (e, t, n, r) {
        var i = zt(t, Array.isArray(e) ? e : [e]);
        It[n] || (It[n] = new WeakMap());
        var a = It[n],
            o = [],
            s = new Set(),
            c = new Set(i),
            l = function (e) {
                e && !s.has(e) && (s.add(e), l(e.parentNode));
            };
        i.forEach(l);
        var u = function (e) {
            e &&
                !c.has(e) &&
                Array.prototype.forEach.call(e.children, function (e) {
                    if (s.has(e)) u(e);
                    else
                        try {
                            var t = e.getAttribute(r),
                                i = t !== null && t !== `false`,
                                c = (Pt.get(e) || 0) + 1,
                                l = (a.get(e) || 0) + 1;
                            (Pt.set(e, c),
                                a.set(e, l),
                                o.push(e),
                                c === 1 && i && Ft.set(e, !0),
                                l === 1 && e.setAttribute(n, `true`),
                                i || e.setAttribute(r, `true`));
                        } catch (t) {
                            console.error(
                                `aria-hidden: cannot operate on `,
                                e,
                                t,
                            );
                        }
                });
        };
        return (
            u(t),
            s.clear(),
            Lt++,
            function () {
                (o.forEach(function (e) {
                    var t = Pt.get(e) - 1,
                        i = a.get(e) - 1;
                    (Pt.set(e, t),
                        a.set(e, i),
                        t || (Ft.has(e) || e.removeAttribute(r), Ft.delete(e)),
                        i || e.removeAttribute(n));
                }),
                    Lt--,
                    Lt ||
                        ((Pt = new WeakMap()),
                        (Pt = new WeakMap()),
                        (Ft = new WeakMap()),
                        (It = {})));
            }
        );
    },
    Vt = function (e, t, n) {
        n === void 0 && (n = `data-aria-hidden`);
        var r = Array.from(Array.isArray(e) ? e : [e]),
            i = t || Nt(e);
        return i
            ? (r.push.apply(
                  r,
                  Array.from(i.querySelectorAll(`[aria-live], script`)),
              ),
              Bt(r, i, n, `aria-hidden`))
            : function () {
                  return null;
              };
    };
function Ht(e) {
    let t;
    (j(
        () => Ee(e),
        (e) => {
            let n = !1;
            try {
                n = !!e?.closest(`[popover]:not(:popover-open)`);
            } catch {}
            e && !n ? (t = Vt(e)) : t && t();
        },
    ),
        te(() => {
            t && t();
        }));
}
function Ut(e) {
    let t = z(),
        n = h(() => t.value?.width ?? 0),
        r = h(() => t.value?.height ?? 0),
        i;
    return (
        S(() => {
            let n = Ee(e);
            n
                ? ((t.value = { width: n.offsetWidth, height: n.offsetHeight }),
                  (i = new ResizeObserver((e) => {
                      if (!Array.isArray(e) || !e.length) return;
                      let r = e[0],
                          i,
                          a;
                      if (`borderBoxSize` in r) {
                          let e = r.borderBoxSize,
                              t = Array.isArray(e) ? e[0] : e;
                          ((i = t.inlineSize), (a = t.blockSize));
                      } else ((i = n.offsetWidth), (a = n.offsetHeight));
                      t.value = { width: i, height: a };
                  })),
                  i.observe(n, { box: `border-box` }))
                : (t.value = void 0);
        }),
        te(() => {
            (i?.disconnect(), (i = void 0));
        }),
        { width: n, height: r }
    );
}
function Wt(e) {
    let t = we(``, 1e3);
    return {
        search: t,
        handleTypeaheadSearch: (n, r) => {
            if (((t.value += n), e)) e(n);
            else {
                let e = o(),
                    n = r.map((e) => ({
                        ...e,
                        textValue:
                            e.value?.textValue ??
                            e.ref.textContent?.trim() ??
                            ``,
                    })),
                    i = n.find((t) => t.ref === e),
                    a = Kt(
                        n.map((e) => e.textValue),
                        t.value,
                        i?.textValue,
                    ),
                    s = n.find((e) => e.textValue === a);
                return (s && s.ref.focus(), s?.ref);
            }
        },
        resetTypeahead: () => {
            t.value = ``;
        },
    };
}
function Gt(e, t) {
    return e.map((n, r) => e[(t + r) % e.length]);
}
function Kt(e, t, n) {
    let r = t.length > 1 && Array.from(t).every((e) => e === t[0]) ? t[0] : t,
        i = n ? e.indexOf(n) : -1,
        a = Gt(e, Math.max(i, 0));
    r.length === 1 && (a = a.filter((e) => e !== n));
    let o = a.find((e) => e.toLowerCase().startsWith(r.toLowerCase()));
    return o === n ? void 0 : o;
}
function qt() {
    let e = z();
    return {
        primitiveElement: e,
        currentElement: h(() =>
            [`#text`, `#comment`].includes(e.value?.$el.nodeName)
                ? e.value?.$el.nextElementSibling
                : Ee(e),
        ),
    };
}
var [Jt, Yt] = t(`DialogRoot`),
    Xt = M({
        inheritAttrs: !1,
        __name: `DialogRoot`,
        props: {
            open: { type: Boolean, required: !1, default: void 0 },
            defaultOpen: { type: Boolean, required: !1, default: !1 },
            modal: { type: Boolean, required: !1, default: !0 },
            unmountOnHide: { type: Boolean, required: !1, default: !0 },
        },
        emits: [`update:open`],
        setup(e, { emit: t }) {
            let n = e,
                r = De(n, `open`, t, {
                    defaultValue: n.defaultOpen,
                    passive: n.open === void 0,
                }),
                i = z(),
                a = z(),
                { modal: o, unmountOnHide: s } = le(n);
            return (
                Yt({
                    open: r,
                    modal: o,
                    unmountOnHide: s,
                    openModal: () => {
                        r.value = !0;
                    },
                    onOpenChange: (e) => {
                        r.value = e;
                    },
                    onOpenToggle: () => {
                        r.value = !r.value;
                    },
                    contentId: ``,
                    titleId: ``,
                    descriptionId: ``,
                    triggerElement: i,
                    contentElement: a,
                }),
                (e, t) =>
                    k(e.$slots, `default`, {
                        open: B(r),
                        close: () => (r.value = !1),
                    })
            );
        },
    }),
    Zt = M({
        __name: `DialogClose`,
        props: {
            asChild: { type: Boolean, required: !1 },
            as: { type: null, required: !1, default: `button` },
        },
        setup(e) {
            let t = e;
            K();
            let n = Jt();
            return (r, i) => (
                O(),
                R(
                    B(G),
                    N(t, {
                        type: e.as === `button` ? `button` : void 0,
                        onClick: (i[0] ||= (e) => B(n).onOpenChange(!1)),
                    }),
                    { default: E(() => [k(r.$slots, `default`)]), _: 3 },
                    16,
                    [`type`],
                )
            );
        },
    }),
    Qt = `dismissableLayer.pointerDownOutside`,
    $t = `dismissableLayer.focusOutside`;
function en(e) {
    if (typeof e != `object` || !e) return !1;
    let t = e.ownerDocument?.defaultView;
    return (
        (typeof Element < `u` && e instanceof Element) ||
        (!!t && e instanceof t.Element)
    );
}
function tn(e, t) {
    if (!en(t)) return !1;
    if (e.contains(t)) return !0;
    let n = t.closest(`[data-dismissable-layer]`),
        r =
            e.dataset.dismissableLayer === ``
                ? e
                : e.querySelector(`[data-dismissable-layer]`),
        i = Array.from(
            e.ownerDocument.querySelectorAll(`[data-dismissable-layer]`),
        );
    return !!(n && (r === n || i.indexOf(r) < i.indexOf(n)));
}
function nn(e, t, n = !0) {
    let r = z(!1),
        i = z(() => {});
    return (
        U((a) => {
            if (!Ae || !H(n)) return;
            let o = t?.value?.ownerDocument ?? globalThis.document,
                s = async (n) => {
                    let a = n.target;
                    if (t?.value && a) {
                        if (tn(t.value, a))
                            (o.removeEventListener(`click`, i.value),
                                (r.value = !1));
                        else {
                            if (n.target && !r.value) {
                                let t = { originalEvent: n };
                                function r() {
                                    ot(Qt, e, t);
                                }
                                n.pointerType === `touch`
                                    ? (o.removeEventListener(`click`, i.value),
                                      (i.value = r),
                                      o.addEventListener(`click`, i.value, {
                                          once: !0,
                                      }))
                                    : r();
                            } else o.removeEventListener(`click`, i.value);
                            r.value = !1;
                        }
                    }
                },
                c = window.setTimeout(() => {
                    o.addEventListener(`pointerdown`, s);
                }, 0);
            a(() => {
                (window.clearTimeout(c),
                    o.removeEventListener(`pointerdown`, s),
                    o.removeEventListener(`click`, i.value));
            });
        }),
        {
            onPointerDownCapture: () => {
                H(n) && (r.value = !0);
            },
        }
    );
}
function rn(e, t, n = !0) {
    let r = z(!1);
    return (
        U((i) => {
            if (!Ae || !H(n)) return;
            let a = t?.value?.ownerDocument ?? globalThis.document,
                o = async (n) => {
                    if (!t?.value) return;
                    (await l(), await l());
                    let i = n.target;
                    t.value &&
                        i &&
                        !tn(t.value, i) &&
                        n.target &&
                        !r.value &&
                        ot($t, e, { originalEvent: n });
                };
            (a.addEventListener(`focusin`, o),
                i(() => a.removeEventListener(`focusin`, o)));
        }),
        {
            onFocusCapture: () => {
                H(n) && (r.value = !0);
            },
            onBlurCapture: () => {
                H(n) && (r.value = !1);
            },
        }
    );
}
var an = g({
        layersRoot: new Set(),
        layersWithOutsidePointerEventsDisabled: new Set(),
        branches: new Set(),
    }),
    on = M({
        __name: `DismissableLayer`,
        props: {
            disableOutsidePointerEvents: {
                type: Boolean,
                required: !1,
                default: !1,
            },
            asChild: { type: Boolean, required: !1 },
            as: { type: null, required: !1 },
            present: { type: Boolean, required: !1, default: !0 },
        },
        emits: [
            `escapeKeyDown`,
            `pointerDownOutside`,
            `focusOutside`,
            `interactOutside`,
            `dismiss`,
        ],
        setup(e, { emit: t }) {
            let n = e,
                r = t,
                { forwardRef: i, currentElement: a } = K(),
                o = h(() => a.value?.ownerDocument ?? globalThis.document),
                s = h(() => an.layersRoot),
                c = h(() =>
                    a.value ? Array.from(s.value).indexOf(a.value) : -1,
                ),
                u = h(() => an.layersWithOutsidePointerEventsDisabled.size > 0),
                d = h(() => {
                    let e = Array.from(s.value),
                        [t] = [
                            ...an.layersWithOutsidePointerEventsDisabled,
                        ].slice(-1),
                        n = e.indexOf(t);
                    return c.value >= n;
                }),
                f = nn(
                    async (e) => {
                        let t = [...an.branches].some((t) =>
                            t?.contains(e.target),
                        );
                        n.present &&
                            d.value &&
                            !t &&
                            (r(`pointerDownOutside`, e),
                            r(`interactOutside`, e),
                            await l(),
                            e.defaultPrevented || r(`dismiss`));
                    },
                    a,
                    () => n.present,
                ),
                p = rn((e) => {
                    let t = [...an.branches].some((t) => t?.contains(e.target));
                    n.present &&
                        !t &&
                        (r(`focusOutside`, e),
                        r(`interactOutside`, e),
                        e.defaultPrevented || r(`dismiss`));
                }, a);
            return (
                Le(
                    `Escape`,
                    (e) => {
                        n.present &&
                            c.value === s.value.size - 1 &&
                            (r(`escapeKeyDown`, e),
                            e.defaultPrevented || r(`dismiss`));
                    },
                    { target: () => o.value?.defaultView ?? globalThis.window },
                ),
                j(
                    [a, () => n.disableOutsidePointerEvents, () => n.present],
                    ([e, t, n], r, i) => {
                        if (e && n && t) {
                            let t = e.ownerDocument;
                            (dt(t, e),
                                an.layersWithOutsidePointerEventsDisabled.add(
                                    e,
                                ),
                                i(() => {
                                    (an.layersWithOutsidePointerEventsDisabled.delete(
                                        e,
                                    ),
                                        ft(t, e));
                                }));
                        }
                    },
                    { immediate: !0 },
                ),
                j(
                    [a, () => n.present],
                    ([e, t], n, r) => {
                        e &&
                            t &&
                            (s.value.add(e),
                            r(() => {
                                s.value.delete(e);
                            }));
                    },
                    { immediate: !0 },
                ),
                U((e) => {
                    e(() => {
                        a.value &&
                            (s.value.delete(a.value),
                            an.layersWithOutsidePointerEventsDisabled.delete(
                                a.value,
                            ));
                    });
                }),
                (t, n) => (
                    O(),
                    R(
                        B(G),
                        {
                            ref: B(i),
                            'as-child': e.asChild,
                            as: e.as,
                            'data-dismissable-layer': ``,
                            style: se({
                                pointerEvents: u.value
                                    ? d.value
                                        ? `auto`
                                        : `none`
                                    : void 0,
                            }),
                            onFocusCapture: B(p).onFocusCapture,
                            onBlurCapture: B(p).onBlurCapture,
                            onPointerdownCapture: B(f).onPointerDownCapture,
                        },
                        { default: E(() => [k(t.$slots, `default`)]), _: 3 },
                        8,
                        [
                            `as-child`,
                            `as`,
                            `style`,
                            `onFocusCapture`,
                            `onBlurCapture`,
                            `onPointerdownCapture`,
                        ],
                    )
                )
            );
        },
    }),
    sn = Fe(() => z([]));
function cn() {
    let e = sn();
    return {
        add(t) {
            let n = e.value[0];
            (t !== n && n?.pause(),
                (e.value = ln(e.value, t)),
                e.value.unshift(t));
        },
        remove(t) {
            ((e.value = ln(e.value, t)), e.value[0]?.resume());
        },
    };
}
function ln(e, t) {
    let n = [...e],
        r = n.indexOf(t);
    return (r !== -1 && n.splice(r, 1), n);
}
var un = `focusScope.autoFocusOnMount`,
    dn = `focusScope.autoFocusOnUnmount`,
    fn = { bubbles: !1, cancelable: !0 };
function pn(e, t) {
    let n = t;
    for (; n;) {
        if (e.contains(n)) return !0;
        n = n.getRootNode().host ?? null;
    }
    return !1;
}
function mn(e, { select: t = !1 } = {}) {
    let n = o();
    for (let r of e) if ((bn(r, { select: t }), o() !== n)) return !0;
}
function hn(e) {
    let t = gn(e);
    return [_n(t, e), _n(t.reverse(), e)];
}
function gn(e) {
    let t = [],
        n = document.createTreeWalker(e, NodeFilter.SHOW_ELEMENT, {
            acceptNode: (e) => {
                let t = e.tagName === `INPUT` && e.type === `hidden`;
                return e.disabled || e.hidden || t
                    ? NodeFilter.FILTER_SKIP
                    : e.tabIndex >= 0
                      ? NodeFilter.FILTER_ACCEPT
                      : NodeFilter.FILTER_SKIP;
            },
        });
    for (; n.nextNode();) t.push(n.currentNode);
    return t.sort((e, t) =>
        e.tabIndex === t.tabIndex
            ? 0
            : e.tabIndex === 0
              ? 1
              : t.tabIndex === 0
                ? -1
                : e.tabIndex - t.tabIndex,
    );
}
function _n(e, t) {
    for (let n of e) if (!vn(n, { upTo: t })) return n;
}
function vn(e, { upTo: t }) {
    if (getComputedStyle(e).visibility === `hidden`) return !0;
    for (; e;) {
        if (t !== void 0 && e === t) return !1;
        if (getComputedStyle(e).display === `none`) return !0;
        e = e.parentElement;
    }
    return !1;
}
function yn(e) {
    return e instanceof HTMLInputElement && `select` in e;
}
function bn(e, { select: t = !1 } = {}) {
    if (e && e.focus) {
        let n = o();
        (e.focus({ preventScroll: !0 }), e !== n && yn(e) && t && e.select());
    }
}
var xn = M({
        __name: `FocusScope`,
        props: {
            loop: { type: Boolean, required: !1, default: !1 },
            trapped: { type: Boolean, required: !1, default: !1 },
            present: { type: Boolean, required: !1, default: !0 },
            asChild: { type: Boolean, required: !1 },
            as: { type: null, required: !1 },
        },
        emits: [`mountAutoFocus`, `unmountAutoFocus`],
        setup(e, { emit: t }) {
            let n = e,
                r = t,
                { currentRef: i, currentElement: a } = K(),
                s = z(null),
                c = cn(),
                u = g({
                    paused: !1,
                    pause() {
                        this.paused = !0;
                    },
                    resume() {
                        this.paused = !1;
                    },
                });
            U((e) => {
                if (!Ae) return;
                let t = a.value;
                if (!n.trapped) return;
                let r = t?.ownerDocument ?? document,
                    i = t ? t.getRootNode() : r;
                function c(e) {
                    if (u.paused || !t) return;
                    let n = e.target;
                    t.contains(n) ? (s.value = n) : bn(s.value, { select: !0 });
                }
                function l(e) {
                    if (u.paused || !t) return;
                    let n = e.relatedTarget;
                    n !== null &&
                        (t.contains(n) || bn(s.value, { select: !0 }));
                }
                function d(e) {
                    let n = s.value;
                    if (n === null || !e.some((e) => e.removedNodes.length > 0))
                        return;
                    let r = o();
                    (r && t.contains(r)) || t.contains(n) || bn(t);
                }
                function f(e) {
                    if (u.paused || !t) return;
                    let n = e.composedPath()[0];
                    pn(t, n) || bn(s.value, { select: !0 });
                }
                (i.addEventListener(`focusin`, c),
                    i.addEventListener(`focusout`, l),
                    i !== r && r.addEventListener(`focusin`, f));
                let p = new MutationObserver(d);
                (t && p.observe(t, { childList: !0, subtree: !0 }),
                    e(() => {
                        (i.removeEventListener(`focusin`, c),
                            i.removeEventListener(`focusout`, l),
                            i !== r && r.removeEventListener(`focusin`, f),
                            p.disconnect());
                    }));
            });
            function d(e, t) {
                let n = new CustomEvent(un, fn),
                    i = (e) => r(`mountAutoFocus`, e);
                (e.addEventListener(un, i),
                    e.dispatchEvent(n),
                    e.removeEventListener(un, i),
                    n.defaultPrevented ||
                        (mn(gn(e), { select: !0 }), o() === t && bn(e)));
            }
            (U(async (e) => {
                let t = a.value;
                if ((await l(), !t)) return;
                n.present !== !1 && c.add(u);
                let i = o();
                (!t.contains(i) && n.present !== !1 && d(t, i),
                    e(() => {
                        let e = new CustomEvent(dn, fn),
                            n = (e) => {
                                r(`unmountAutoFocus`, e);
                            };
                        (t.addEventListener(dn, n),
                            t.dispatchEvent(e),
                            t.setAttribute(`data-focus-scope-unmounting`, ``),
                            setTimeout(() => {
                                (e.defaultPrevented ||
                                    bn(i ?? document.body, { select: !0 }),
                                    t.removeEventListener(dn, n),
                                    c.remove(u),
                                    t.removeAttribute(
                                        `data-focus-scope-unmounting`,
                                    ));
                            }, 0));
                    }));
            }),
                j(
                    () => n.present,
                    async (e, t) => {
                        if (!Ae) return;
                        if (e === !1 && t === !0) {
                            c.remove(u);
                            return;
                        }
                        if (e !== !0 || t !== !1) return;
                        (c.add(u), await l());
                        let n = a.value;
                        if (!n) return;
                        let r = o();
                        n.contains(r) || d(n, r);
                    },
                ));
            function f(e) {
                if ((!n.loop && !n.trapped) || u.paused) return;
                let t =
                        e.key === `Tab` &&
                        !e.altKey &&
                        !e.ctrlKey &&
                        !e.metaKey,
                    r = o();
                if (t && r) {
                    let t = e.currentTarget,
                        [i, a] = hn(t);
                    i && a
                        ? !e.shiftKey && r === a
                            ? (e.preventDefault(),
                              n.loop && bn(i, { select: !0 }))
                            : e.shiftKey &&
                              r === i &&
                              (e.preventDefault(),
                              n.loop && bn(a, { select: !0 }))
                        : r === t && e.preventDefault();
                }
            }
            return (t, n) => (
                O(),
                R(
                    B(G),
                    {
                        ref_key: `currentRef`,
                        ref: i,
                        tabindex: `-1`,
                        'as-child': e.asChild,
                        as: e.as,
                        onKeydown: f,
                    },
                    { default: E(() => [k(t.$slots, `default`)]), _: 3 },
                    8,
                    [`as-child`, `as`],
                )
            );
        },
    }),
    Sn = `menu.itemSelect`,
    Cn = [`Enter`, ` `],
    wn = [`ArrowDown`, `PageUp`, `Home`],
    Tn = [`ArrowUp`, `PageDown`, `End`],
    En = [...wn, ...Tn];
([...Cn], [...Cn]);
function Dn(e) {
    return e ? `open` : `closed`;
}
function On(e) {
    let { onEntryFocus: t, onEntryFocusOnce: n, ...r } = e;
    return r;
}
function kn(e) {
    let t = o();
    for (let n of e) if (n === t || (n.focus(), o() !== t)) return;
}
function An(e, t) {
    let { x: n, y: r } = e,
        i = !1;
    for (let e = 0, a = t.length - 1; e < t.length; a = e++) {
        let o = t[e].x,
            s = t[e].y,
            c = t[a].x,
            l = t[a].y;
        s > r != l > r && n < ((c - o) * (r - s)) / (l - s) + o && (i = !i);
    }
    return i;
}
function jn(e, t) {
    return t ? An({ x: e.clientX, y: e.clientY }, t) : !1;
}
function Mn(e) {
    return e.pointerType === `mouse`;
}
var Nn = M({
        __name: `DialogContentImpl`,
        props: {
            forceMount: { type: Boolean, required: !1 },
            trapFocus: { type: Boolean, required: !1 },
            disableOutsidePointerEvents: { type: Boolean, required: !1 },
            asChild: { type: Boolean, required: !1 },
            as: { type: null, required: !1 },
            present: { type: Boolean, required: !1 },
        },
        emits: [
            `escapeKeyDown`,
            `pointerDownOutside`,
            `focusOutside`,
            `interactOutside`,
            `openAutoFocus`,
            `closeAutoFocus`,
        ],
        setup(e, { emit: t }) {
            let n = e,
                i = t,
                a = Jt(),
                { forwardRef: s, currentElement: c } = K();
            return (
                (a.titleId ||= r(void 0, `reka-dialog-title`)),
                (a.descriptionId ||= r(void 0, `reka-dialog-description`)),
                S(() => {
                    ((a.contentElement = c),
                        o() !== document.body &&
                            (a.triggerElement.value = o()));
                }),
                (t, r) => (
                    O(),
                    R(
                        B(xn),
                        {
                            'as-child': ``,
                            loop: ``,
                            trapped: n.trapFocus,
                            present: n.present,
                            onMountAutoFocus: (r[5] ||= (e) =>
                                i(`openAutoFocus`, e)),
                            onUnmountAutoFocus: (r[6] ||= (e) =>
                                i(`closeAutoFocus`, e)),
                        },
                        {
                            default: E(() => [
                                I(
                                    B(on),
                                    N(
                                        {
                                            id: B(a).contentId,
                                            ref: B(s),
                                            as: e.as,
                                            'as-child': e.asChild,
                                            present: n.present,
                                            'disable-outside-pointer-events':
                                                e.disableOutsidePointerEvents,
                                            role: `dialog`,
                                            'aria-describedby':
                                                B(a).descriptionId,
                                            'aria-labelledby': B(a).titleId,
                                            'data-state': B(Dn)(
                                                B(a).open.value,
                                            ),
                                        },
                                        t.$attrs,
                                        {
                                            onDismiss: (r[0] ||= (e) =>
                                                B(a).onOpenChange(!1)),
                                            onEscapeKeyDown: (r[1] ||= (e) =>
                                                i(`escapeKeyDown`, e)),
                                            onFocusOutside: (r[2] ||= (e) =>
                                                i(`focusOutside`, e)),
                                            onInteractOutside: (r[3] ||= (e) =>
                                                i(`interactOutside`, e)),
                                            onPointerDownOutside: (r[4] ||= (
                                                e,
                                            ) => i(`pointerDownOutside`, e)),
                                        },
                                    ),
                                    {
                                        default: E(() => [
                                            k(t.$slots, `default`),
                                        ]),
                                        _: 3,
                                    },
                                    16,
                                    [
                                        `id`,
                                        `as`,
                                        `as-child`,
                                        `present`,
                                        `disable-outside-pointer-events`,
                                        `aria-describedby`,
                                        `aria-labelledby`,
                                        `data-state`,
                                    ],
                                ),
                            ]),
                            _: 3,
                        },
                        8,
                        [`trapped`, `present`],
                    )
                )
            );
        },
    }),
    Pn = M({
        __name: `DialogContentModal`,
        props: {
            forceMount: { type: Boolean, required: !1 },
            trapFocus: { type: Boolean, required: !1 },
            disableOutsidePointerEvents: {
                type: Boolean,
                required: !1,
                default: !0,
            },
            asChild: { type: Boolean, required: !1 },
            as: { type: null, required: !1 },
            present: { type: Boolean, required: !0 },
        },
        emits: [
            `escapeKeyDown`,
            `pointerDownOutside`,
            `focusOutside`,
            `interactOutside`,
            `openAutoFocus`,
            `closeAutoFocus`,
        ],
        setup(t, { emit: n }) {
            let r = t,
                i = n,
                a = Jt(),
                o = e(i),
                { forwardRef: s, currentElement: c } = K();
            Ht(h(() => (r.present ? c.value : void 0)));
            let l = h(() => {
                let { present: e, ...t } = r;
                return t;
            });
            return (
                j(
                    () => r.present,
                    (e, t) => {
                        !e && t && a.triggerElement.value?.focus();
                    },
                ),
                (e, n) => (
                    O(),
                    R(
                        Nn,
                        N(
                            { ...l.value, ...B(o) },
                            {
                                ref: B(s),
                                present: t.present,
                                'trap-focus': B(a).open.value,
                                'disable-outside-pointer-events':
                                    r.disableOutsidePointerEvents,
                                onCloseAutoFocus: (n[0] ||= (e) => {
                                    e.defaultPrevented ||
                                        (e.preventDefault(),
                                        B(a).triggerElement.value?.focus());
                                }),
                                onPointerDownOutside: (n[1] ||= (e) => {
                                    let t = e.detail.originalEvent,
                                        n = t.button === 0 && t.ctrlKey === !0;
                                    (t.button === 2 || n) && e.preventDefault();
                                }),
                                onFocusOutside: (n[2] ||= (e) => {
                                    e.preventDefault();
                                }),
                            },
                        ),
                        { default: E(() => [k(e.$slots, `default`)]), _: 3 },
                        16,
                        [
                            `present`,
                            `trap-focus`,
                            `disable-outside-pointer-events`,
                        ],
                    )
                )
            );
        },
    }),
    Fn = M({
        __name: `DialogContentNonModal`,
        props: {
            forceMount: { type: Boolean, required: !1 },
            trapFocus: { type: Boolean, required: !1 },
            disableOutsidePointerEvents: { type: Boolean, required: !1 },
            asChild: { type: Boolean, required: !1 },
            as: { type: null, required: !1 },
            present: { type: Boolean, required: !0 },
        },
        emits: [
            `escapeKeyDown`,
            `pointerDownOutside`,
            `focusOutside`,
            `interactOutside`,
            `openAutoFocus`,
            `closeAutoFocus`,
        ],
        setup(t, { emit: n }) {
            let r = t,
                i = e(n);
            K();
            let a = Jt(),
                o = z(!1),
                s = z(!1),
                c = h(() => {
                    let { present: e, ...t } = r;
                    return t;
                });
            return (
                j(
                    () => r.present,
                    (e, t) => {
                        !e &&
                            t &&
                            (o.value || a.triggerElement.value?.focus(),
                            (o.value = !1),
                            (s.value = !1));
                    },
                ),
                (e, n) => (
                    O(),
                    R(
                        Nn,
                        N(
                            { ...c.value, ...B(i) },
                            {
                                present: t.present,
                                'trap-focus': !1,
                                'disable-outside-pointer-events': !1,
                                onCloseAutoFocus: (n[0] ||= (e) => {
                                    (e.defaultPrevented ||
                                        (o.value ||
                                            B(a).triggerElement.value?.focus(),
                                        e.preventDefault()),
                                        (o.value = !1),
                                        (s.value = !1));
                                }),
                                onInteractOutside: (n[1] ||= (e) => {
                                    e.defaultPrevented ||
                                        ((o.value = !0),
                                        e.detail.originalEvent.type ===
                                            `pointerdown` && (s.value = !0));
                                    let t = e.target;
                                    (B(a).triggerElement.value?.contains(t) &&
                                        e.preventDefault(),
                                        e.detail.originalEvent.type ===
                                            `focusin` &&
                                            s.value &&
                                            e.preventDefault());
                                }),
                            },
                        ),
                        { default: E(() => [k(e.$slots, `default`)]), _: 3 },
                        16,
                        [`present`],
                    )
                )
            );
        },
    }),
    In = M({
        __name: `DialogContent`,
        props: {
            forceMount: { type: Boolean, required: !1 },
            disableOutsidePointerEvents: {
                type: Boolean,
                required: !1,
                default: void 0,
            },
            asChild: { type: Boolean, required: !1 },
            as: { type: null, required: !1 },
        },
        emits: [
            `escapeKeyDown`,
            `pointerDownOutside`,
            `focusOutside`,
            `interactOutside`,
            `openAutoFocus`,
            `closeAutoFocus`,
        ],
        setup(t, { emit: n }) {
            let r = t,
                i = n,
                a = Jt(),
                o = e(i),
                { forwardRef: c } = K(),
                l = h(() => r.forceMount || !a.unmountOnHide.value);
            return (e, n) => (
                O(),
                R(
                    B(s),
                    { present: B(a).open.value, 'force-mount': l.value },
                    {
                        default: E(({ present: n }) => [
                            B(a).modal.value
                                ? ge(
                                      (O(),
                                      R(
                                          Pn,
                                          N(
                                              {
                                                  key: 0,
                                                  ref: B(c),
                                                  present: !l.value || n,
                                              },
                                              { ...r, ...B(o), ...e.$attrs },
                                          ),
                                          {
                                              default: E(() => [
                                                  k(e.$slots, `default`),
                                              ]),
                                              _: 3,
                                          },
                                          16,
                                          [`present`],
                                      )),
                                      [
                                          [
                                              d,
                                              t.forceMount ||
                                                  B(a).unmountOnHide.value ||
                                                  n,
                                          ],
                                      ],
                                  )
                                : ge(
                                      (O(),
                                      R(
                                          Fn,
                                          N(
                                              {
                                                  key: 1,
                                                  ref: B(c),
                                                  present: !l.value || n,
                                              },
                                              { ...r, ...B(o), ...e.$attrs },
                                          ),
                                          {
                                              default: E(() => [
                                                  k(e.$slots, `default`),
                                              ]),
                                              _: 3,
                                          },
                                          16,
                                          [`present`],
                                      )),
                                      [
                                          [
                                              d,
                                              t.forceMount ||
                                                  B(a).unmountOnHide.value ||
                                                  n,
                                          ],
                                      ],
                                  ),
                        ]),
                        _: 3,
                    },
                    8,
                    [`present`, `force-mount`],
                )
            );
        },
    }),
    Ln = M({
        __name: `DialogDescription`,
        props: {
            asChild: { type: Boolean, required: !1 },
            as: { type: null, required: !1, default: `p` },
        },
        setup(e) {
            let t = e;
            K();
            let n = Jt();
            return (e, r) => (
                O(),
                R(
                    B(G),
                    N(t, { id: B(n).descriptionId }),
                    { default: E(() => [k(e.$slots, `default`)]), _: 3 },
                    16,
                    [`id`],
                )
            );
        },
    }),
    Rn = M({
        __name: `DialogOverlayImpl`,
        props: {
            asChild: { type: Boolean, required: !1 },
            as: { type: null, required: !1 },
            present: { type: Boolean, required: !1, default: !0 },
        },
        setup(e) {
            let t = e,
                n = Jt(),
                r = yt(t.present);
            return (
                j(
                    () => t.present,
                    (e) => (r.value = e),
                ),
                K(),
                (t, r) => (
                    O(),
                    R(
                        B(G),
                        {
                            as: e.as,
                            'as-child': e.asChild,
                            'data-state': B(n).open.value ? `open` : `closed`,
                            style: { 'pointer-events': `auto` },
                            onPointerdown: (r[0] ||= fe(() => {}, [
                                `left`,
                                `self`,
                                `prevent`,
                            ])),
                        },
                        { default: E(() => [k(t.$slots, `default`)]), _: 3 },
                        8,
                        [`as`, `as-child`, `data-state`],
                    )
                )
            );
        },
    }),
    zn = M({
        __name: `DialogOverlay`,
        props: {
            forceMount: { type: Boolean, required: !1 },
            asChild: { type: Boolean, required: !1 },
            as: { type: null, required: !1 },
        },
        setup(e) {
            let t = e,
                n = Jt(),
                { forwardRef: r } = K(),
                i = h(() => t.forceMount || !n.unmountOnHide.value);
            return (t, a) =>
                B(n)?.modal.value
                    ? (O(),
                      R(
                          B(s),
                          {
                              key: 0,
                              present: B(n).open.value,
                              'force-mount': i.value,
                          },
                          {
                              default: E(({ present: a }) => [
                                  ge(
                                      I(
                                          Rn,
                                          N(t.$attrs, {
                                              ref: B(r),
                                              as: e.as,
                                              'as-child': e.asChild,
                                              present: !i.value || a,
                                          }),
                                          {
                                              default: E(() => [
                                                  k(t.$slots, `default`),
                                              ]),
                                              _: 3,
                                          },
                                          16,
                                          [`as`, `as-child`, `present`],
                                      ),
                                      [
                                          [
                                              d,
                                              e.forceMount ||
                                                  B(n).unmountOnHide.value ||
                                                  a,
                                          ],
                                      ],
                                  ),
                              ]),
                              _: 3,
                          },
                          8,
                          [`present`, `force-mount`],
                      ))
                    : y(`v-if`, !0);
        },
    }),
    Bn = M({
        __name: `Teleport`,
        props: {
            to: { type: null, required: !1 },
            disabled: { type: Boolean, required: !1 },
            defer: { type: Boolean, required: !1 },
            forceMount: { type: Boolean, required: !1 },
        },
        setup(e) {
            let t = e,
                n = i({}),
                r = h(() => t.to ?? n.teleportTo?.value ?? `body`),
                a = ze();
            return (t, n) =>
                B(a) || e.forceMount
                    ? (O(),
                      R(
                          ve,
                          {
                              key: 0,
                              to: r.value,
                              disabled: e.disabled,
                              defer: e.defer,
                          },
                          [k(t.$slots, `default`)],
                          8,
                          [`to`, `disabled`, `defer`],
                      ))
                    : y(`v-if`, !0);
        },
    }),
    Vn = M({
        __name: `DialogPortal`,
        props: {
            to: { type: null, required: !1 },
            disabled: { type: Boolean, required: !1 },
            defer: { type: Boolean, required: !1 },
            forceMount: { type: Boolean, required: !1 },
        },
        setup(e) {
            let t = e;
            return (e, n) => (
                O(),
                R(
                    B(Bn),
                    V(F(t)),
                    { default: E(() => [k(e.$slots, `default`)]), _: 3 },
                    16,
                )
            );
        },
    }),
    Hn = M({
        __name: `DialogTitle`,
        props: {
            asChild: { type: Boolean, required: !1 },
            as: { type: null, required: !1, default: `h2` },
        },
        setup(e) {
            let t = e,
                n = Jt();
            return (
                K(),
                (e, r) => (
                    O(),
                    R(
                        B(G),
                        N(t, { id: B(n).titleId }),
                        { default: E(() => [k(e.$slots, `default`)]), _: 3 },
                        16,
                        [`id`],
                    )
                )
            );
        },
    }),
    Un = `data-reka-collection-item`;
function Wn(e = {}) {
    let { key: t = ``, isProvider: n = !1 } = e,
        r = `${t}CollectionProvider`,
        i;
    if (n) {
        let e = z(new Map());
        ((i = { collectionRef: z(), itemMap: e }), _(r, i));
    } else i = u(r);
    let a = (e, t = !1) => {
            if (!i.collectionRef.value) return;
            let n = i.itemMap.value.get(e);
            return n && (t || n.ref.dataset.disabled !== ``) ? n : void 0;
        },
        o = (e = !1) => {
            let t = i.collectionRef.value;
            if (!t) return [];
            let n = Array.from(t.querySelectorAll(`[${Un}]`)),
                r = new Map(n.map((e, t) => [e, t])),
                a = Array.from(i.itemMap.value.values()).sort(
                    (e, t) => (r.get(e.ref) ?? -1) - (r.get(t.ref) ?? -1),
                );
            return e ? a : a.filter((e) => e.ref.dataset.disabled !== ``);
        },
        s = M({
            name: `CollectionSlot`,
            inheritAttrs: !1,
            setup(e, { slots: t, attrs: n }) {
                let { primitiveElement: r, currentElement: a } = qt();
                return (
                    j(a, () => {
                        i.collectionRef.value = a.value;
                    }),
                    () => ue(Se, { ref: r, ...n }, t)
                );
            },
        }),
        c = M({
            name: `CollectionItem`,
            inheritAttrs: !1,
            props: { value: { validator: () => !0 } },
            setup(e, { slots: t, attrs: n }) {
                let { primitiveElement: r, currentElement: a } = qt();
                return (
                    U((t) => {
                        if (a.value) {
                            let n = ee(a.value);
                            (i.itemMap.value.set(n, {
                                ref: a.value,
                                value: e.value,
                            }),
                                t(() => i.itemMap.value.delete(n)));
                        }
                    }),
                    () => ue(Se, { ...n, [Un]: ``, ref: r }, t)
                );
            },
        });
    return {
        getItems: o,
        getItem: a,
        reactiveItems: h(() => Array.from(i.itemMap.value.values())),
        itemMapSize: h(() => i.itemMap.value.size),
        CollectionSlot: s,
        CollectionItem: c,
    };
}
var Gn = M({
        __name: `VisuallyHidden`,
        props: {
            feature: { type: String, required: !1, default: `focusable` },
            asChild: { type: Boolean, required: !1 },
            as: { type: null, required: !1, default: `span` },
        },
        setup(e) {
            return (t, n) => (
                O(),
                R(
                    B(G),
                    {
                        as: e.as,
                        'as-child': e.asChild,
                        'aria-hidden':
                            e.feature === `fully-hidden` ? `true` : void 0,
                        'data-hidden':
                            e.feature === `fully-hidden` ? `` : void 0,
                        tabindex: e.feature === `fully-hidden` ? `-1` : void 0,
                        style: {
                            position: `absolute`,
                            border: 0,
                            width: `1px`,
                            height: `1px`,
                            padding: 0,
                            margin: `-1px`,
                            overflow: `hidden`,
                            clip: `rect(0, 0, 0, 0)`,
                            clipPath: `inset(50%)`,
                            whiteSpace: `nowrap`,
                            wordWrap: `normal`,
                            top: `-1px`,
                            left: `-1px`,
                        },
                    },
                    { default: E(() => [k(t.$slots, `default`)]), _: 3 },
                    8,
                    [
                        `as`,
                        `as-child`,
                        `aria-hidden`,
                        `data-hidden`,
                        `tabindex`,
                    ],
                )
            );
        },
    }),
    Kn = `rovingFocusGroup.onEntryFocus`,
    qn = { bubbles: !1, cancelable: !0 },
    Jn = {
        ArrowLeft: `prev`,
        ArrowUp: `prev`,
        ArrowRight: `next`,
        ArrowDown: `next`,
        PageUp: `first`,
        Home: `first`,
        PageDown: `last`,
        End: `last`,
    };
function Yn(e, t) {
    return t === `rtl`
        ? e === `ArrowLeft`
            ? `ArrowRight`
            : e === `ArrowRight`
              ? `ArrowLeft`
              : e
        : e;
}
function Xn(e, t, n) {
    let r = Yn(e.key, n);
    if (
        !(t === `vertical` && [`ArrowLeft`, `ArrowRight`].includes(r)) &&
        !(t === `horizontal` && [`ArrowUp`, `ArrowDown`].includes(r))
    )
        return Jn[r];
}
function Zn(e, t = !1) {
    let n = o();
    for (let r of e)
        if (r === n || (r.focus({ preventScroll: t }), o() !== n)) return;
}
function Qn(e, t) {
    return e.map((n, r) => e[(t + r) % e.length]);
}
var [$n, er] = t(`PopperRoot`),
    tr = M({
        inheritAttrs: !1,
        __name: `PopperRoot`,
        setup(e) {
            let t = z();
            return (
                er({ anchor: t, onAnchorChange: (e) => (t.value = e) }),
                (e, t) => k(e.$slots, `default`)
            );
        },
    }),
    nr = M({
        __name: `PopperAnchor`,
        props: {
            reference: { type: null, required: !1 },
            asChild: { type: Boolean, required: !1 },
            as: { type: null, required: !1 },
        },
        setup(e) {
            let t = e,
                { forwardRef: n, currentElement: r } = K(),
                i = $n();
            return (
                _e(() => {
                    i.onAnchorChange(t.reference ?? r.value);
                }),
                (t, r) => (
                    O(),
                    R(
                        B(G),
                        { ref: B(n), as: e.as, 'as-child': e.asChild },
                        { default: E(() => [k(t.$slots, `default`)]), _: 3 },
                        8,
                        [`as`, `as-child`],
                    )
                )
            );
        },
    }),
    rr = { key: 0, d: `M0 0L6 6L12 0` },
    ir = {
        key: 1,
        d: `M0 0L4.58579 4.58579C5.36683 5.36683 6.63316 5.36684 7.41421 4.58579L12 0`,
    },
    ar = M({
        __name: `Arrow`,
        props: {
            width: { type: Number, required: !1, default: 10 },
            height: { type: Number, required: !1, default: 5 },
            rounded: { type: Boolean, required: !1 },
            asChild: { type: Boolean, required: !1 },
            as: { type: null, required: !1, default: `svg` },
        },
        setup(e) {
            let t = e;
            return (
                K(),
                (n, r) => (
                    O(),
                    R(
                        B(G),
                        N(t, {
                            width: e.width,
                            height: e.height,
                            viewBox: e.asChild ? void 0 : `0 0 12 6`,
                            preserveAspectRatio: e.asChild ? void 0 : `none`,
                        }),
                        {
                            default: E(() => [
                                k(n.$slots, `default`, {}, () => [
                                    e.rounded
                                        ? (O(), A(`path`, ir))
                                        : (O(), A(`path`, rr)),
                                ]),
                            ]),
                            _: 3,
                        },
                        16,
                        [`width`, `height`, `viewBox`, `preserveAspectRatio`],
                    )
                )
            );
        },
    });
function or(e) {
    return e !== null;
}
function sr(e) {
    return {
        name: `transformOrigin`,
        options: e,
        fn(t) {
            let { placement: n, rects: r, middlewareData: i } = t,
                a = i.arrow?.centerOffset !== 0,
                o = a ? 0 : e.arrowWidth,
                s = a ? 0 : e.arrowHeight,
                [c, l] = cr(n),
                u = {
                    start: e.dir === `rtl` ? `100%` : `0%`,
                    center: `50%`,
                    end: e.dir === `rtl` ? `0%` : `100%`,
                }[l],
                d = { start: `0%`, center: `50%`, end: `100%` }[l],
                f = (i.arrow?.x ?? 0) + o / 2,
                p = (i.arrow?.y ?? 0) + s / 2,
                m = ``,
                h = ``;
            return (
                c === `bottom`
                    ? ((m = a ? u : `${f}px`), (h = `${-s}px`))
                    : c === `top`
                      ? ((m = a ? u : `${f}px`),
                        (h = `${r.floating.height + s}px`))
                      : c === `right`
                        ? ((m = `${-s}px`), (h = a ? d : `${p}px`))
                        : c === `left` &&
                          ((m = `${r.floating.width + s}px`),
                          (h = a ? d : `${p}px`)),
                { data: { x: m, y: h } }
            );
        },
    };
}
function cr(e) {
    let [t, n = `center`] = e.split(`-`);
    return [t, n];
}
var lr = [`top`, `right`, `bottom`, `left`],
    ur = Math.min,
    dr = Math.max,
    fr = Math.round,
    pr = Math.floor,
    mr = (e) => ({ x: e, y: e }),
    hr = { left: `right`, right: `left`, bottom: `top`, top: `bottom` };
function gr(e, t, n) {
    return dr(e, ur(t, n));
}
function _r(e, t) {
    return typeof e == `function` ? e(t) : e;
}
function vr(e) {
    return e.split(`-`)[0];
}
function yr(e) {
    return e.split(`-`)[1];
}
function br(e) {
    return e === `x` ? `y` : `x`;
}
function xr(e) {
    return e === `y` ? `height` : `width`;
}
function Sr(e) {
    let t = e[0];
    return t === `t` || t === `b` ? `y` : `x`;
}
function Cr(e) {
    return br(Sr(e));
}
function wr(e, t, n) {
    n === void 0 && (n = !1);
    let r = yr(e),
        i = Cr(e),
        a = xr(i),
        o =
            i === `x`
                ? r === (n ? `end` : `start`)
                    ? `right`
                    : `left`
                : r === `start`
                  ? `bottom`
                  : `top`;
    return (t.reference[a] > t.floating[a] && (o = Nr(o)), [o, Nr(o)]);
}
function Tr(e) {
    let t = Nr(e);
    return [Er(e), t, Er(t)];
}
function Er(e) {
    return e.includes(`start`)
        ? e.replace(`start`, `end`)
        : e.replace(`end`, `start`);
}
var Dr = [`left`, `right`],
    Or = [`right`, `left`],
    kr = [`top`, `bottom`],
    Ar = [`bottom`, `top`];
function jr(e, t, n) {
    switch (e) {
        case `top`:
        case `bottom`:
            return n ? (t ? Or : Dr) : t ? Dr : Or;
        case `left`:
        case `right`:
            return t ? kr : Ar;
        default:
            return [];
    }
}
function Mr(e, t, n, r) {
    let i = yr(e),
        a = jr(vr(e), n === `start`, r);
    return (
        i && ((a = a.map((e) => e + `-` + i)), t && (a = a.concat(a.map(Er)))),
        a
    );
}
function Nr(e) {
    let t = vr(e);
    return hr[t] + e.slice(t.length);
}
function Pr(e) {
    return {
        top: e.top ?? 0,
        right: e.right ?? 0,
        bottom: e.bottom ?? 0,
        left: e.left ?? 0,
    };
}
function Fr(e) {
    return typeof e == `number`
        ? { top: e, right: e, bottom: e, left: e }
        : Pr(e);
}
function Ir(e) {
    let { x: t, y: n, width: r, height: i } = e;
    return {
        width: r,
        height: i,
        top: n,
        left: t,
        right: t + r,
        bottom: n + i,
        x: t,
        y: n,
    };
}
function Lr(e, t, n) {
    let { reference: r, floating: i } = e,
        a = Sr(t),
        o = Cr(t),
        s = xr(o),
        c = vr(t),
        l = a === `y`,
        u = r.x + r.width / 2 - i.width / 2,
        d = r.y + r.height / 2 - i.height / 2,
        f = r[s] / 2 - i[s] / 2,
        p;
    switch (c) {
        case `top`:
            p = { x: u, y: r.y - i.height };
            break;
        case `bottom`:
            p = { x: u, y: r.y + r.height };
            break;
        case `right`:
            p = { x: r.x + r.width, y: d };
            break;
        case `left`:
            p = { x: r.x - i.width, y: d };
            break;
        default:
            p = { x: r.x, y: r.y };
    }
    let m = yr(t);
    return (m && (p[o] += f * (m === `end` ? 1 : -1) * (n && l ? -1 : 1)), p);
}
async function Rr(e, t) {
    t === void 0 && (t = {});
    let { x: n, y: r, platform: i, rects: a, elements: o, strategy: s } = e,
        {
            boundary: c = `clippingAncestors`,
            rootBoundary: l = `viewport`,
            elementContext: u = `floating`,
            altBoundary: d = !1,
            padding: f = 0,
        } = _r(t, e),
        p = Fr(f),
        m = o[d ? (u === `floating` ? `reference` : `floating`) : u],
        h = Ir(
            await i.getClippingRect({
                element:
                    ((await (i.isElement == null ? void 0 : i.isElement(m))) ??
                    !0)
                        ? m
                        : m.contextElement ||
                          (await (i.getDocumentElement == null
                              ? void 0
                              : i.getDocumentElement(o.floating))),
                boundary: c,
                rootBoundary: l,
                strategy: s,
            }),
        ),
        g =
            u === `floating`
                ? {
                      x: n,
                      y: r,
                      width: a.floating.width,
                      height: a.floating.height,
                  }
                : a.reference,
        _ = await (i.getOffsetParent == null
            ? void 0
            : i.getOffsetParent(o.floating)),
        v = ((await (i.isElement == null ? void 0 : i.isElement(_))) &&
            (await (i.getScale == null ? void 0 : i.getScale(_)))) || {
            x: 1,
            y: 1,
        },
        y = Ir(
            i.convertOffsetParentRelativeRectToViewportRelativeRect
                ? await i.convertOffsetParentRelativeRectToViewportRelativeRect(
                      { elements: o, rect: g, offsetParent: _, strategy: s },
                  )
                : g,
        );
    return {
        top: (h.top - y.top + p.top) / v.y,
        bottom: (y.bottom - h.bottom + p.bottom) / v.y,
        left: (h.left - y.left + p.left) / v.x,
        right: (y.right - h.right + p.right) / v.x,
    };
}
var zr = 50,
    Br = async (e, t, n) => {
        let {
                placement: r = `bottom`,
                strategy: i = `absolute`,
                middleware: a = [],
                platform: o,
            } = n,
            s = o.detectOverflow ? o : { ...o, detectOverflow: Rr },
            c = await (o.isRTL == null ? void 0 : o.isRTL(t)),
            l = await o.getElementRects({
                reference: e,
                floating: t,
                strategy: i,
            }),
            { x: u, y: d } = Lr(l, r, c),
            f = r,
            p = 0,
            m = {};
        for (let n = 0; n < a.length; n++) {
            let h = a[n];
            if (!h) continue;
            let { name: g, fn: _ } = h,
                {
                    x: v,
                    y,
                    data: b,
                    reset: x,
                } = await _({
                    x: u,
                    y: d,
                    initialPlacement: r,
                    placement: f,
                    strategy: i,
                    middlewareData: m,
                    rects: l,
                    platform: s,
                    elements: { reference: e, floating: t },
                });
            ((u = v ?? u),
                (d = y ?? d),
                (m[g] = { ...m[g], ...b }),
                x &&
                    p < zr &&
                    (p++,
                    typeof x == `object` &&
                        (x.placement && (f = x.placement),
                        x.rects &&
                            (l =
                                x.rects === !0
                                    ? await o.getElementRects({
                                          reference: e,
                                          floating: t,
                                          strategy: i,
                                      })
                                    : x.rects),
                        ({ x: u, y: d } = Lr(l, f, c))),
                    (n = -1)));
        }
        return { x: u, y: d, placement: f, strategy: i, middlewareData: m };
    },
    Vr = (e) => ({
        name: `arrow`,
        options: e,
        async fn(t) {
            let {
                    x: n,
                    y: r,
                    placement: i,
                    rects: a,
                    platform: o,
                    elements: s,
                    middlewareData: c,
                } = t,
                { element: l, padding: u = 0 } = _r(e, t) || {};
            if (l == null) return {};
            let d = Fr(u),
                f = { x: n, y: r },
                p = Cr(i),
                m = xr(p),
                h = await o.getDimensions(l),
                g = p === `y`,
                _ = g ? `top` : `left`,
                v = g ? `bottom` : `right`,
                y = g ? `clientHeight` : `clientWidth`,
                b = a.reference[m] + a.reference[p] - f[p] - a.floating[m],
                x = f[p] - a.reference[p],
                S = await (o.getOffsetParent == null
                    ? void 0
                    : o.getOffsetParent(l)),
                C = S ? S[y] : 0;
            (C && (await (o.isElement == null ? void 0 : o.isElement(S)))) ||
                (C = s.floating[y] || a.floating[m]);
            let w = b / 2 - x / 2,
                T = C / 2 - h[m] / 2 - 1,
                E = ur(d[_], T),
                D = ur(d[v], T),
                O = C - h[m] - D,
                ee = C / 2 - h[m] / 2 + w,
                te = gr(E, ee, O),
                ne =
                    !c.arrow &&
                    yr(i) != null &&
                    ee !== te &&
                    a.reference[m] / 2 - (ee < E ? E : D) - h[m] / 2 < 0,
                k = ne ? (ee < E ? ee - E : ee - O) : 0;
            return {
                [p]: f[p] + k,
                data: {
                    [p]: te,
                    centerOffset: ee - te - k,
                    ...(ne && { alignmentOffset: k }),
                },
                reset: ne,
            };
        },
    }),
    Hr = function (e) {
        return (
            e === void 0 && (e = {}),
            {
                name: `flip`,
                options: e,
                async fn(t) {
                    var n;
                    let {
                            placement: r,
                            middlewareData: i,
                            rects: a,
                            initialPlacement: o,
                            platform: s,
                            elements: c,
                        } = t,
                        {
                            mainAxis: l = !0,
                            crossAxis: u = !0,
                            fallbackPlacements: d,
                            fallbackStrategy: f = `bestFit`,
                            fallbackAxisSideDirection: p = `none`,
                            flipAlignment: m = !0,
                            ...h
                        } = _r(e, t);
                    if ((n = i.arrow) != null && n.alignmentOffset) return {};
                    let g = vr(r),
                        _ = Sr(o),
                        v = vr(o) === o,
                        y = await (s.isRTL == null
                            ? void 0
                            : s.isRTL(c.floating)),
                        b = d || (v || !m ? [Nr(o)] : Tr(o)),
                        x = p !== `none`;
                    !d && x && b.push(...Mr(o, m, p, y));
                    let S = [o, ...b],
                        C = await s.detectOverflow(t, h),
                        w = [],
                        T = i.flip?.overflows || [];
                    if ((l && w.push(C[g]), u)) {
                        let e = wr(r, a, y);
                        w.push(C[e[0]], C[e[1]]);
                    }
                    if (
                        ((T = [...T, { placement: r, overflows: w }]),
                        !w.every((e) => e <= 0))
                    ) {
                        let e = (i.flip?.index || 0) + 1,
                            t = S[e];
                        if (
                            t &&
                            (u !== `alignment` ||
                                _ === Sr(t) ||
                                T.every(
                                    (e) =>
                                        Sr(e.placement) !== _ ||
                                        e.overflows[0] > 0,
                                ))
                        )
                            return {
                                data: { index: e, overflows: T },
                                reset: { placement: t },
                            };
                        let n = T.filter((e) => e.overflows[0] <= 0).sort(
                            (e, t) => e.overflows[1] - t.overflows[1],
                        )[0]?.placement;
                        if (!n)
                            switch (f) {
                                case `bestFit`: {
                                    let e = T.filter((e) => {
                                        if (x) {
                                            let t = Sr(e.placement);
                                            return t === _ || t === `y`;
                                        }
                                        return !0;
                                    })
                                        .map((e) => [
                                            e.placement,
                                            e.overflows
                                                .filter((e) => e > 0)
                                                .reduce((e, t) => e + t, 0),
                                        ])
                                        .sort((e, t) => e[1] - t[1])[0]?.[0];
                                    e && (n = e);
                                    break;
                                }
                                case `initialPlacement`:
                                    n = o;
                            }
                        if (r !== n) return { reset: { placement: n } };
                    }
                    return {};
                },
            }
        );
    };
function Ur(e, t) {
    return {
        top: e.top - t.height,
        right: e.right - t.width,
        bottom: e.bottom - t.height,
        left: e.left - t.width,
    };
}
function Wr(e) {
    return lr.some((t) => e[t] >= 0);
}
var Gr = function (e) {
        return (
            e === void 0 && (e = {}),
            {
                name: `hide`,
                options: e,
                async fn(t) {
                    let { rects: n, platform: r } = t,
                        { strategy: i = `referenceHidden`, ...a } = _r(e, t);
                    switch (i) {
                        case `referenceHidden`: {
                            let e = Ur(
                                await r.detectOverflow(t, {
                                    ...a,
                                    elementContext: `reference`,
                                }),
                                n.reference,
                            );
                            return {
                                data: {
                                    referenceHiddenOffsets: e,
                                    referenceHidden: Wr(e),
                                },
                            };
                        }
                        case `escaped`: {
                            let e = Ur(
                                await r.detectOverflow(t, {
                                    ...a,
                                    altBoundary: !0,
                                }),
                                n.floating,
                            );
                            return {
                                data: { escapedOffsets: e, escaped: Wr(e) },
                            };
                        }
                        default:
                            return {};
                    }
                },
            }
        );
    },
    Kr = new Set([`left`, `top`]);
async function qr(e, t) {
    let { placement: n, platform: r, elements: i } = e,
        a = await (r.isRTL == null ? void 0 : r.isRTL(i.floating)),
        o = vr(n),
        s = yr(n),
        c = Sr(n) === `y`,
        l = Kr.has(o) ? -1 : 1,
        u = a && c ? -1 : 1,
        d = _r(t, e),
        {
            mainAxis: f,
            crossAxis: p,
            alignmentAxis: m,
        } = typeof d == `number`
            ? { mainAxis: d, crossAxis: 0, alignmentAxis: null }
            : {
                  mainAxis: d.mainAxis || 0,
                  crossAxis: d.crossAxis || 0,
                  alignmentAxis: d.alignmentAxis,
              };
    return (
        s && typeof m == `number` && (p = s === `end` ? m * -1 : m),
        c ? { x: p * u, y: f * l } : { x: f * l, y: p * u }
    );
}
var Jr = function (e) {
        return (
            e === void 0 && (e = 0),
            {
                name: `offset`,
                options: e,
                async fn(t) {
                    var n;
                    let { x: r, y: i, placement: a, middlewareData: o } = t,
                        s = await qr(t, e);
                    return a === o.offset?.placement &&
                        (n = o.arrow) != null &&
                        n.alignmentOffset
                        ? {}
                        : {
                              x: r + s.x,
                              y: i + s.y,
                              data: { ...s, placement: a },
                          };
                },
            }
        );
    },
    Yr = function (e) {
        return (
            e === void 0 && (e = {}),
            {
                name: `shift`,
                options: e,
                async fn(t) {
                    let { x: n, y: r, placement: i, platform: a } = t,
                        {
                            mainAxis: o = !0,
                            crossAxis: s = !1,
                            limiter: c = {
                                fn: (e) => {
                                    let { x: t, y: n } = e;
                                    return { x: t, y: n };
                                },
                            },
                            ...l
                        } = _r(e, t),
                        u = { x: n, y: r },
                        d = await a.detectOverflow(t, l),
                        f = Sr(i),
                        p = br(f),
                        m = u[p],
                        h = u[f],
                        g = (e, t) =>
                            gr(
                                t + d[e === `y` ? `top` : `left`],
                                t,
                                t - d[e === `y` ? `bottom` : `right`],
                            );
                    (o && (m = g(p, m)), s && (h = g(f, h)));
                    let _ = c.fn({ ...t, [p]: m, [f]: h });
                    return {
                        ..._,
                        data: {
                            x: _.x - n,
                            y: _.y - r,
                            enabled: { [p]: o, [f]: s },
                        },
                    };
                },
            }
        );
    },
    Xr = function (e) {
        return (
            e === void 0 && (e = {}),
            {
                options: e,
                fn(t) {
                    let {
                            x: n,
                            y: r,
                            placement: i,
                            rects: a,
                            middlewareData: o,
                        } = t,
                        {
                            offset: s = 0,
                            mainAxis: c = !0,
                            crossAxis: l = !0,
                        } = _r(e, t),
                        u = { x: n, y: r },
                        d = Sr(i),
                        f = br(d),
                        p = u[f],
                        m = u[d],
                        h = _r(s, t),
                        g =
                            typeof h == `number`
                                ? { mainAxis: h, crossAxis: 0 }
                                : {
                                      mainAxis: h.mainAxis ?? 0,
                                      crossAxis: h.crossAxis ?? 0,
                                  };
                    if (c) {
                        let e = f === `y` ? `height` : `width`,
                            t = a.reference[f] - a.floating[e] + g.mainAxis,
                            n = a.reference[f] + a.reference[e] - g.mainAxis;
                        p < t ? (p = t) : p > n && (p = n);
                    }
                    if (l) {
                        let e = f === `y` ? `width` : `height`,
                            t = Kr.has(vr(i)),
                            n =
                                a.reference[d] -
                                a.floating[e] +
                                ((t && o.offset?.[d]) || 0) +
                                (t ? 0 : g.crossAxis),
                            r =
                                a.reference[d] +
                                a.reference[e] +
                                (t ? 0 : o.offset?.[d] || 0) -
                                (t ? g.crossAxis : 0);
                        m < n ? (m = n) : m > r && (m = r);
                    }
                    return { [f]: p, [d]: m };
                },
            }
        );
    },
    Zr = function (e) {
        return (
            e === void 0 && (e = {}),
            {
                name: `size`,
                options: e,
                async fn(t) {
                    let {
                            placement: n,
                            rects: r,
                            platform: i,
                            elements: a,
                        } = t,
                        { apply: o = () => {}, ...s } = _r(e, t),
                        c = await i.detectOverflow(t, s),
                        l = vr(n),
                        u = yr(n),
                        d = Sr(n) === `y`,
                        { width: f, height: p } = r.floating,
                        m,
                        h;
                    l === `top` || l === `bottom`
                        ? ((m = l),
                          (h =
                              u ===
                              ((await (i.isRTL == null
                                  ? void 0
                                  : i.isRTL(a.floating)))
                                  ? `start`
                                  : `end`)
                                  ? `left`
                                  : `right`))
                        : ((h = l), (m = u === `end` ? `top` : `bottom`));
                    let g = p - c.top - c.bottom,
                        _ = f - c.left - c.right,
                        v = ur(p - c[m], g),
                        y = ur(f - c[h], _),
                        b = t.middlewareData.shift,
                        x = !b,
                        S = v,
                        C = y;
                    (b != null && b.enabled.x && (C = _),
                        b != null && b.enabled.y && (S = g),
                        x &&
                            !u &&
                            (d
                                ? (C = f - 2 * dr(c.left, c.right))
                                : (S = p - 2 * dr(c.top, c.bottom))),
                        await o({
                            ...t,
                            availableWidth: C,
                            availableHeight: S,
                        }));
                    let w = await i.getDimensions(a.floating);
                    return f !== w.width || p !== w.height
                        ? { reset: { rects: !0 } }
                        : {};
                },
            }
        );
    };
function Qr() {
    return typeof window < `u`;
}
function $r(e) {
    return ti(e) ? (e.nodeName || ``).toLowerCase() : `#document`;
}
function J(e) {
    var t;
    return (
        (e == null || (t = e.ownerDocument) == null ? void 0 : t.defaultView) ||
        window
    );
}
function ei(e) {
    return ((ti(e) ? e.ownerDocument : e.document) || window.document)
        ?.documentElement;
}
function ti(e) {
    return Qr() ? e instanceof Node || e instanceof J(e).Node : !1;
}
function ni(e) {
    return Qr() ? e instanceof Element || e instanceof J(e).Element : !1;
}
function ri(e) {
    return Qr()
        ? e instanceof HTMLElement || e instanceof J(e).HTMLElement
        : !1;
}
function ii(e) {
    return !Qr() || typeof ShadowRoot > `u`
        ? !1
        : e instanceof ShadowRoot || e instanceof J(e).ShadowRoot;
}
function ai(e) {
    let { overflow: t, overflowX: n, overflowY: r, display: i } = gi(e);
    return (
        /auto|scroll|overlay|hidden|clip/.test(t + r + n) &&
        i !== `inline` &&
        i !== `contents`
    );
}
function oi(e) {
    return /^(table|td|th)$/.test($r(e));
}
function si(e) {
    try {
        if (e.matches(`:popover-open`)) return !0;
    } catch {}
    try {
        return e.matches(`:modal`);
    } catch {
        return !1;
    }
}
var ci = /transform|translate|scale|rotate|perspective|filter/,
    li = /paint|layout|strict|content/,
    ui = (e) => !!e && e !== `none`,
    di;
function fi(e) {
    let t = ni(e) ? gi(e) : e;
    return (
        ui(t.transform) ||
        ui(t.translate) ||
        ui(t.scale) ||
        ui(t.rotate) ||
        ui(t.perspective) ||
        (!mi() && (ui(t.backdropFilter) || ui(t.filter))) ||
        ci.test(t.willChange || ``) ||
        li.test(t.contain || ``)
    );
}
function pi(e) {
    let t = vi(e);
    for (; ri(t) && !hi(t);) {
        if (fi(t)) return t;
        if (si(t)) return null;
        t = vi(t);
    }
    return null;
}
function mi() {
    return (
        (di ??=
            typeof CSS < `u` &&
            CSS.supports &&
            CSS.supports(`-webkit-backdrop-filter`, `none`)),
        di
    );
}
function hi(e) {
    return /^(html|body|#document)$/.test($r(e));
}
function gi(e) {
    return J(e).getComputedStyle(e);
}
function _i(e) {
    return ni(e)
        ? { scrollLeft: e.scrollLeft, scrollTop: e.scrollTop }
        : { scrollLeft: e.scrollX, scrollTop: e.scrollY };
}
function vi(e) {
    if ($r(e) === `html`) return e;
    let t = e.assignedSlot || e.parentNode || (ii(e) && e.host) || ei(e);
    return ii(t) ? t.host : t;
}
function yi(e) {
    let t = vi(e);
    return hi(t) ? (e.ownerDocument || e).body : ri(t) && ai(t) ? t : yi(t);
}
function bi(e, t, n) {
    (t === void 0 && (t = []), n === void 0 && (n = !0));
    let r = yi(e),
        i = r === e.ownerDocument?.body,
        a = J(r);
    if (i) {
        let e = xi(a);
        return t.concat(
            a,
            a.visualViewport || [],
            ai(r) ? r : [],
            e && n ? bi(e) : [],
        );
    }
    return t.concat(r, bi(r, [], n));
}
function xi(e) {
    return e.parent && Object.getPrototypeOf(e.parent) ? e.frameElement : null;
}
function Si(e) {
    let t = gi(e),
        n = parseFloat(t.width) || 0,
        r = parseFloat(t.height) || 0,
        i = ri(e),
        a = i ? e.offsetWidth : n,
        o = i ? e.offsetHeight : r,
        s = fr(n) !== a || fr(r) !== o;
    return (s && ((n = a), (r = o)), { width: n, height: r, $: s });
}
function Ci(e) {
    return ni(e) ? e : e.contextElement;
}
function wi(e) {
    let t = Ci(e);
    if (!ri(t)) return mr(1);
    let n = t.getBoundingClientRect(),
        { width: r, height: i, $: a } = Si(t),
        o = (a ? fr(n.width) : n.width) / r,
        s = (a ? fr(n.height) : n.height) / i;
    return (
        (o && Number.isFinite(o)) || (o = 1),
        (s && Number.isFinite(s)) || (s = 1),
        { x: o, y: s }
    );
}
var Ti = mr(0);
function Ei(e) {
    let t = J(e);
    return !mi() || !t.visualViewport
        ? Ti
        : { x: t.visualViewport.offsetLeft, y: t.visualViewport.offsetTop };
}
function Di(e, t, n) {
    return (t === void 0 && (t = !1), !!n && t && n === J(e));
}
function Oi(e, t, n, r) {
    (t === void 0 && (t = !1), n === void 0 && (n = !1));
    let i = e.getBoundingClientRect(),
        a = Ci(e),
        o = mr(1);
    t && (r ? ni(r) && (o = wi(r)) : (o = wi(e)));
    let s = Di(a, n, r) ? Ei(a) : mr(0),
        c = (i.left + s.x) / o.x,
        l = (i.top + s.y) / o.y,
        u = i.width / o.x,
        d = i.height / o.y;
    if (a && r) {
        let e = J(a),
            t = ni(r) ? J(r) : r,
            n = e,
            i = xi(n);
        for (; i && t !== n;) {
            let e = wi(i),
                t = i.getBoundingClientRect(),
                r = gi(i),
                a = t.left + (i.clientLeft + parseFloat(r.paddingLeft)) * e.x,
                o = t.top + (i.clientTop + parseFloat(r.paddingTop)) * e.y;
            ((c *= e.x),
                (l *= e.y),
                (u *= e.x),
                (d *= e.y),
                (c += a),
                (l += o),
                (n = J(i)),
                (i = xi(n)));
        }
    }
    return Ir({ width: u, height: d, x: c, y: l });
}
function ki(e, t) {
    let n = _i(e).scrollLeft;
    return t ? t.left + n : Oi(ei(e)).left + n;
}
function Ai(e, t) {
    let n = e.getBoundingClientRect();
    return { x: n.left + t.scrollLeft - ki(e, n), y: n.top + t.scrollTop };
}
function ji(e) {
    let { elements: t, rect: n, offsetParent: r, strategy: i } = e,
        a = i === `fixed`,
        o = ei(r),
        s = t ? si(t.floating) : !1;
    if (r === o || (s && a)) return n;
    let c = { scrollLeft: 0, scrollTop: 0 },
        l = mr(1),
        u = mr(0),
        d = ri(r);
    if ((d || !a) && (($r(r) !== `body` || ai(o)) && (c = _i(r)), d)) {
        let e = Oi(r);
        ((l = wi(r)), (u.x = e.x + r.clientLeft), (u.y = e.y + r.clientTop));
    }
    let f = o && !d && !a ? Ai(o, c) : mr(0);
    return {
        width: n.width * l.x,
        height: n.height * l.y,
        x: n.x * l.x - c.scrollLeft * l.x + u.x + f.x,
        y: n.y * l.y - c.scrollTop * l.y + u.y + f.y,
    };
}
function Mi(e) {
    return e.getClientRects ? Array.from(e.getClientRects()) : [];
}
function Ni(e) {
    let t = _i(e),
        n = e.ownerDocument.body,
        r = dr(e.scrollWidth, e.clientWidth, n.scrollWidth, n.clientWidth),
        i = dr(e.scrollHeight, e.clientHeight, n.scrollHeight, n.clientHeight),
        a = -t.scrollLeft + ki(e),
        o = -t.scrollTop;
    return (
        gi(n).direction === `rtl` &&
            (a += dr(e.clientWidth, n.clientWidth) - r),
        { width: r, height: i, x: a, y: o }
    );
}
var Pi = 25;
function Fi(e, t, n) {
    n === void 0 && (n = `viewport`);
    let r = n === `layoutViewport`,
        i = J(e),
        a = ei(e),
        o = i.visualViewport,
        s = a.clientWidth,
        c = a.clientHeight,
        l = 0,
        u = 0;
    if (o) {
        let e = !mi() || t === `fixed`;
        r
            ? e || ((l = -o.offsetLeft), (u = -o.offsetTop))
            : ((s = o.width),
              (c = o.height),
              e && ((l = o.offsetLeft), (u = o.offsetTop)));
    }
    if (ki(a) <= 0) {
        let e = a.ownerDocument,
            t = e.body,
            n = getComputedStyle(t),
            r =
                (e.compatMode === `CSS1Compat` &&
                    parseFloat(n.marginLeft) + parseFloat(n.marginRight)) ||
                0,
            i = Math.abs(a.clientWidth - t.clientWidth - r),
            o =
                getComputedStyle(a).scrollbarGutter === `stable both-edges`
                    ? i / 2
                    : i;
        o <= Pi && (s -= o);
    }
    return { width: s, height: c, x: l, y: u };
}
function Ii(e, t) {
    let n = Oi(e, !0, t === `fixed`),
        r = n.top + e.clientTop,
        i = n.left + e.clientLeft,
        a = wi(e);
    return {
        width: e.clientWidth * a.x,
        height: e.clientHeight * a.y,
        x: i * a.x,
        y: r * a.y,
    };
}
function Li(e, t, n) {
    let r;
    if (t === `viewport` || t === `layoutViewport`) r = Fi(e, n, t);
    else if (t === `document`) r = Ni(ei(e));
    else if (ni(t)) r = Ii(t, n);
    else {
        let n = Ei(e);
        r = { x: t.x - n.x, y: t.y - n.y, width: t.width, height: t.height };
    }
    return Ir(r);
}
function Ri(e, t) {
    let n = t.get(e);
    if (n) return n;
    let r = bi(e, [], !1).filter((e) => ni(e) && $r(e) !== `body`),
        i = null,
        a = gi(e).position === `fixed`,
        o = a ? vi(e) : e;
    for (; ni(o) && !hi(o);) {
        let e = gi(o),
            t = fi(o),
            n = i ? i.position : a ? `fixed` : ``;
        (!t && (n === `fixed` || (n === `absolute` && e.position === `static`))
            ? (r = r.filter((e) => e !== o))
            : (i = e),
            (o = vi(o)));
    }
    return (t.set(e, r), r);
}
function zi(e) {
    let { element: t, boundary: n, rootBoundary: r, strategy: i } = e,
        a = [
            ...(n === `clippingAncestors`
                ? si(t)
                    ? []
                    : Ri(t, this._c)
                : [].concat(n)),
            r,
        ],
        o = Li(t, a[0], i),
        s = o.top,
        c = o.right,
        l = o.bottom,
        u = o.left;
    for (let e = 1; e < a.length; e++) {
        let n = Li(t, a[e], i);
        ((s = dr(n.top, s)),
            (c = ur(n.right, c)),
            (l = ur(n.bottom, l)),
            (u = dr(n.left, u)));
    }
    return { width: c - u, height: l - s, x: u, y: s };
}
function Bi(e) {
    let { width: t, height: n } = Si(e);
    return { width: t, height: n };
}
function Vi(e, t, n) {
    let r = ri(t),
        i = ei(t),
        a = n === `fixed`,
        o = Oi(e, !0, a, t),
        s = { scrollLeft: 0, scrollTop: 0 },
        c = mr(0);
    if ((r || !a) && (($r(t) !== `body` || ai(i)) && (s = _i(t)), r)) {
        let e = Oi(t, !0, a, t);
        ((c.x = e.x + t.clientLeft), (c.y = e.y + t.clientTop));
    }
    !r && i && (c.x = ki(i));
    let l = i && !r && !a ? Ai(i, s) : mr(0);
    return {
        x: o.left + s.scrollLeft - c.x - l.x,
        y: o.top + s.scrollTop - c.y - l.y,
        width: o.width,
        height: o.height,
    };
}
function Hi(e) {
    return gi(e).position === `static`;
}
function Ui(e, t) {
    if (!ri(e) || gi(e).position === `fixed`) return null;
    if (t) return t(e);
    let n = e.offsetParent;
    return (ei(e) === n && (n = n.ownerDocument.body), n);
}
function Wi(e, t) {
    let n = J(e);
    if (si(e)) return n;
    if (!ri(e)) {
        let t = vi(e);
        for (; t && !hi(t);) {
            if (ni(t) && !Hi(t)) return t;
            t = vi(t);
        }
        return n;
    }
    let r = Ui(e, t);
    for (; r && oi(r) && Hi(r);) r = Ui(r, t);
    return r && hi(r) && Hi(r) && !fi(r) ? n : r || pi(e) || n;
}
var Gi = async function (e) {
    let t = this.getOffsetParent || Wi,
        n = this.getDimensions,
        r = await n(e.floating);
    return {
        reference: Vi(e.reference, await t(e.floating), e.strategy),
        floating: { x: 0, y: 0, width: r.width, height: r.height },
    };
};
function Ki(e) {
    return gi(e).direction === `rtl`;
}
var qi = {
    convertOffsetParentRelativeRectToViewportRelativeRect: ji,
    getDocumentElement: ei,
    getClippingRect: zi,
    getOffsetParent: Wi,
    getElementRects: Gi,
    getClientRects: Mi,
    getDimensions: Bi,
    getScale: wi,
    isElement: ni,
    isRTL: Ki,
};
function Ji(e, t) {
    return (
        e.x === t.x &&
        e.y === t.y &&
        e.width === t.width &&
        e.height === t.height
    );
}
function Yi(e, t, n) {
    let r = null,
        i,
        a = ei(e);
    function o() {
        var e;
        (clearTimeout(i), (e = r) == null || e.disconnect(), (r = null));
    }
    function s(n, c) {
        (n === void 0 && (n = !1), c === void 0 && (c = 1), o());
        let l = e.getBoundingClientRect(),
            { left: u, top: d, width: f, height: p } = l;
        if ((n || t(), !f || !p)) return;
        let m = pr(d),
            h = pr(a.clientWidth - (u + f)),
            g = pr(a.clientHeight - (d + p)),
            _ = pr(u),
            v = {
                rootMargin: -m + `px ` + -h + `px ` + -g + `px ` + -_ + `px`,
                threshold: dr(0, ur(1, c)) || 1,
            },
            y = !0;
        function b(t) {
            let n = t[0].intersectionRatio;
            if (!Ji(l, e.getBoundingClientRect())) return s();
            if (n !== c) {
                if (!y) return s();
                n
                    ? s(!1, n)
                    : (i = setTimeout(() => {
                          s(!1, 1e-7);
                      }, 1e3));
            }
            y = !1;
        }
        try {
            r = new IntersectionObserver(b, { ...v, root: a.ownerDocument });
        } catch {
            r = new IntersectionObserver(b, v);
        }
        r.observe(e);
    }
    let c = J(e),
        l = () => s(n);
    return (
        c.addEventListener(`resize`, l),
        s(!0),
        () => {
            (c.removeEventListener(`resize`, l), o());
        }
    );
}
function Xi(e, t, n, r) {
    r === void 0 && (r = {});
    let {
            ancestorScroll: i = !0,
            ancestorResize: a = !0,
            elementResize: o = typeof ResizeObserver == `function`,
            layoutShift: s = typeof IntersectionObserver == `function`,
            animationFrame: c = !1,
        } = r,
        l = Ci(e),
        u = i || a ? [...(l ? bi(l) : []), ...(t ? bi(t) : [])] : [];
    u.forEach((e) => {
        (i && e.addEventListener(`scroll`, n),
            a && e.addEventListener(`resize`, n));
    });
    let d = l && s ? Yi(l, n, a) : null,
        f = -1,
        p = null;
    o &&
        ((p = new ResizeObserver((e) => {
            let [r] = e;
            (r &&
                r.target === l &&
                p &&
                t &&
                (p.unobserve(t),
                cancelAnimationFrame(f),
                (f = requestAnimationFrame(() => {
                    var e;
                    (e = p) == null || e.observe(t);
                }))),
                n());
        })),
        l && !c && p.observe(l),
        t && p.observe(t));
    let m,
        h = c ? Oi(e) : null;
    c && g();
    function g() {
        let t = Oi(e);
        (h && !Ji(h, t) && n(), (h = t), (m = requestAnimationFrame(g)));
    }
    return (
        n(),
        () => {
            var e;
            (u.forEach((e) => {
                (i && e.removeEventListener(`scroll`, n),
                    a && e.removeEventListener(`resize`, n));
            }),
                d?.(),
                (e = p) == null || e.disconnect(),
                (p = null),
                c && cancelAnimationFrame(m));
        }
    );
}
var Zi = Jr,
    Qi = Yr,
    $i = Hr,
    ea = Zr,
    ta = Gr,
    na = Vr,
    ra = Xr,
    ia = (e, t, n) => {
        let r = new Map(),
            i = n ?? {},
            a = { ...qi, ...i.platform, _c: r };
        return Br(e, t, { ...i, platform: a });
    };
function aa(e) {
    return typeof e == `object` && !!e && `$el` in e;
}
function oa(e) {
    if (aa(e)) {
        let t = e.$el;
        return ti(t) && $r(t) === `#comment` ? null : t;
    }
    return e;
}
function sa(e) {
    return {
        name: `arrow`,
        options: e,
        fn(t) {
            let n = oa(H(e.element));
            return n == null
                ? {}
                : na({ element: n, padding: e.padding }).fn(t);
        },
    };
}
function ca(e) {
    return typeof window > `u`
        ? 1
        : (e.ownerDocument.defaultView || window).devicePixelRatio || 1;
}
function la(e, t) {
    let n = ca(e);
    return Math.round(t * n) / n;
}
function ua(e, t, n) {
    n === void 0 && (n = {});
    let r = n.whileElementsMounted,
        i = h(() => H(n.open) ?? !0),
        a = h(() => H(n.middleware)),
        o = h(() => H(n.placement) ?? `bottom`),
        s = h(() => H(n.strategy) ?? `absolute`),
        c = h(() => H(n.transform) ?? !0),
        l = h(() => oa(e.value)),
        u = h(() => oa(t.value)),
        d = z(0),
        f = z(0),
        p = z(s.value),
        m = z(o.value),
        g = ne({}),
        _ = z(!1),
        y = h(() => {
            let e = { position: p.value, left: `0`, top: `0` };
            if (!u.value) return e;
            let t = la(u.value, d.value),
                n = la(u.value, f.value);
            return c.value
                ? {
                      ...e,
                      transform: `translate(` + t + `px, ` + n + `px)`,
                      ...(ca(u.value) >= 1.5 && { willChange: `transform` }),
                  }
                : { position: p.value, left: t + `px`, top: n + `px` };
        }),
        b;
    function x() {
        if (l.value == null || u.value == null) return;
        let e = i.value;
        ia(l.value, u.value, {
            middleware: a.value,
            placement: o.value,
            strategy: s.value,
        }).then((t) => {
            ((d.value = t.x),
                (f.value = t.y),
                (p.value = t.strategy),
                (m.value = t.placement),
                (g.value = t.middlewareData),
                (_.value = e !== !1));
        });
    }
    function S() {
        typeof b == `function` && (b(), (b = void 0));
    }
    function C() {
        (S(),
            r === void 0
                ? x()
                : l.value != null &&
                  u.value != null &&
                  (b = r(l.value, u.value, x)));
    }
    function w() {
        i.value || (_.value = !1);
    }
    return (
        j([a, o, s, i], x, { flush: `sync` }),
        j([l, u], C, { flush: `sync` }),
        j(i, w, { flush: `sync` }),
        T() && v(S),
        {
            x: re(d),
            y: re(f),
            strategy: re(p),
            placement: re(m),
            middlewareData: re(g),
            isPositioned: re(_),
            floatingStyles: y,
            update: x,
        }
    );
}
var da = [`dir`],
    fa = {
        side: `bottom`,
        sideOffset: 0,
        sideFlip: !0,
        align: `center`,
        alignOffset: 0,
        alignFlip: !0,
        arrowPadding: 0,
        hideShiftedArrow: !0,
        avoidCollisions: !0,
        collisionBoundary: () => [],
        collisionPadding: 0,
        sticky: `partial`,
        hideWhenDetached: !1,
        positionStrategy: `fixed`,
        updatePositionStrategy: `optimized`,
        prioritizePosition: !1,
    },
    [pa, ma] = t(`PopperContent`),
    ha = M({
        inheritAttrs: !1,
        __name: `PopperContent`,
        props: f(
            {
                memoDependencies: { type: Array, required: !1 },
                side: { type: null, required: !1 },
                sideOffset: { type: Number, required: !1 },
                sideFlip: { type: Boolean, required: !1 },
                align: { type: null, required: !1 },
                alignOffset: { type: Number, required: !1 },
                alignFlip: { type: Boolean, required: !1 },
                avoidCollisions: { type: Boolean, required: !1 },
                collisionBoundary: { type: null, required: !1 },
                collisionPadding: { type: [Number, Object], required: !1 },
                arrowPadding: { type: Number, required: !1 },
                hideShiftedArrow: { type: Boolean, required: !1 },
                sticky: { type: String, required: !1 },
                hideWhenDetached: { type: Boolean, required: !1 },
                positionStrategy: { type: String, required: !1 },
                updatePositionStrategy: { type: String, required: !1 },
                disableUpdateOnLayoutShift: { type: Boolean, required: !1 },
                prioritizePosition: { type: Boolean, required: !1 },
                reference: { type: null, required: !1 },
                dir: { type: String, required: !1 },
                asChild: { type: Boolean, required: !1 },
                as: { type: null, required: !1 },
            },
            { ...fa },
        ),
        emits: [`placed`],
        setup(e, { emit: t }) {
            let n = e,
                r = t,
                i = $n(),
                { forwardRef: a, currentElement: o } = K(),
                s = St(h(() => n.dir)),
                c = z(),
                l = z(),
                { width: u, height: d } = Ut(l),
                f = h(
                    () => n.side + (n.align === `center` ? `` : `-${n.align}`),
                ),
                p = h(() =>
                    typeof n.collisionPadding == `number`
                        ? n.collisionPadding
                        : {
                              top: 0,
                              right: 0,
                              bottom: 0,
                              left: 0,
                              ...n.collisionPadding,
                          },
                ),
                m = h(() =>
                    Array.isArray(n.collisionBoundary)
                        ? n.collisionBoundary
                        : [n.collisionBoundary],
                ),
                g = h(() => ({
                    padding: p.value,
                    boundary: m.value.filter(or),
                    altBoundary: m.value.length > 0,
                })),
                _ = h(() => ({ mainAxis: n.sideFlip, crossAxis: n.alignFlip })),
                v = h(() => [
                    Zi({
                        mainAxis: n.sideOffset + d.value,
                        alignmentAxis: n.alignOffset,
                    }),
                    n.prioritizePosition &&
                        n.avoidCollisions &&
                        $i({ ...g.value, ..._.value }),
                    n.avoidCollisions &&
                        Qi({
                            mainAxis: !0,
                            crossAxis: !!n.prioritizePosition,
                            limiter: n.sticky === `partial` ? ra() : void 0,
                            ...g.value,
                        }),
                    !n.prioritizePosition &&
                        n.avoidCollisions &&
                        $i({ ...g.value, ..._.value }),
                    ea({
                        ...g.value,
                        apply: ({
                            elements: e,
                            rects: t,
                            availableWidth: n,
                            availableHeight: r,
                        }) => {
                            let { width: i, height: a } = t.reference,
                                o = e.floating.style;
                            (o.setProperty(
                                `--reka-popper-available-width`,
                                `${n}px`,
                            ),
                                o.setProperty(
                                    `--reka-popper-available-height`,
                                    `${r}px`,
                                ),
                                o.setProperty(
                                    `--reka-popper-anchor-width`,
                                    `${i}px`,
                                ),
                                o.setProperty(
                                    `--reka-popper-anchor-height`,
                                    `${a}px`,
                                ));
                        },
                    }),
                    l.value &&
                        sa({ element: l.value, padding: n.arrowPadding }),
                    sr({
                        arrowWidth: u.value,
                        arrowHeight: d.value,
                        dir: s.value,
                    }),
                    n.hideWhenDetached &&
                        ta({ strategy: `referenceHidden`, ...g.value }),
                ]),
                {
                    floatingStyles: y,
                    placement: b,
                    isPositioned: x,
                    middlewareData: S,
                    update: C,
                } = ua(
                    h(() => n.reference ?? i.anchor.value),
                    c,
                    {
                        strategy: n.positionStrategy,
                        placement: f,
                        whileElementsMounted: (...e) =>
                            Xi(...e, {
                                layoutShift: !n.disableUpdateOnLayoutShift,
                                animationFrame:
                                    n.updatePositionStrategy === `always`,
                            }),
                        middleware: v,
                    },
                ),
                w = h(() => cr(b.value)[0]),
                T = h(() => cr(b.value)[1]);
            _e(() => {
                x.value && r(`placed`);
            });
            let ee = h(() => {
                    let e = S.value.arrow?.centerOffset !== 0;
                    return n.hideShiftedArrow && e;
                }),
                te = z(``);
            return (
                U(() => {
                    o.value &&
                        (te.value = window.getComputedStyle(o.value).zIndex);
                }),
                ma({
                    placedSide: w,
                    onArrowChange: (e) => (l.value = e),
                    arrowX: h(() => S.value.arrow?.x ?? 0),
                    arrowY: h(() => S.value.arrow?.y ?? 0),
                    shouldHideArrow: ee,
                }),
                (e, t) => (
                    O(),
                    A(
                        `div`,
                        {
                            ref_key: `floatingRef`,
                            ref: c,
                            'data-reka-popper-content-wrapper': ``,
                            dir: B(s),
                            style: se({
                                ...B(y),
                                transform: B(x)
                                    ? B(y).transform
                                    : `translate(0, -200%)`,
                                minWidth: `max-content`,
                                zIndex: te.value,
                                '--reka-popper-transform-origin': [
                                    B(S).transformOrigin?.x,
                                    B(S).transformOrigin?.y,
                                ].join(` `),
                                ...(B(S).hide?.referenceHidden && {
                                    visibility: `hidden`,
                                    pointerEvents: `none`,
                                }),
                            }),
                        },
                        [
                            n.memoDependencies
                                ? D(
                                      [
                                          n.asChild,
                                          n.as,
                                          w.value,
                                          T.value,
                                          B(x),
                                          ...Object.values(e.$attrs),
                                          ...n.memoDependencies,
                                      ],
                                      () => (
                                          O(),
                                          R(
                                              B(G),
                                              N(
                                                  { key: 0, ref: B(a) },
                                                  e.$attrs,
                                                  {
                                                      'as-child': n.asChild,
                                                      as: n.as,
                                                      'data-side': w.value,
                                                      'data-align': T.value,
                                                      style: {
                                                          animation: B(x)
                                                              ? void 0
                                                              : `none`,
                                                      },
                                                  },
                                              ),
                                              {
                                                  default: E(() => [
                                                      k(e.$slots, `default`),
                                                  ]),
                                                  _: 3,
                                              },
                                              16,
                                              [
                                                  `as-child`,
                                                  `as`,
                                                  `data-side`,
                                                  `data-align`,
                                                  `style`,
                                              ],
                                          )
                                      ),
                                      t,
                                      0,
                                  )
                                : (O(),
                                  R(
                                      B(G),
                                      N({ key: 1, ref: B(a) }, e.$attrs, {
                                          'as-child': n.asChild,
                                          as: n.as,
                                          'data-side': w.value,
                                          'data-align': T.value,
                                          dir: B(s),
                                          style: {
                                              animation: B(x) ? void 0 : `none`,
                                          },
                                      }),
                                      {
                                          default: E(() => [
                                              k(e.$slots, `default`),
                                          ]),
                                          _: 3,
                                      },
                                      16,
                                      [
                                          `as-child`,
                                          `as`,
                                          `data-side`,
                                          `data-align`,
                                          `dir`,
                                          `style`,
                                      ],
                                  )),
                        ],
                        12,
                        da,
                    )
                )
            );
        },
    }),
    ga = { top: `bottom`, right: `left`, bottom: `top`, left: `right` },
    _a = M({
        inheritAttrs: !1,
        __name: `PopperArrow`,
        props: {
            width: { type: Number, required: !1 },
            height: { type: Number, required: !1 },
            rounded: { type: Boolean, required: !1 },
            asChild: { type: Boolean, required: !1 },
            as: { type: null, required: !1, default: `svg` },
        },
        setup(e) {
            let { forwardRef: t } = K(),
                n = pa(),
                r = h(() => ga[n.placedSide.value]);
            return (i, a) => (
                O(),
                A(
                    `span`,
                    {
                        ref: (e) => {
                            B(n).onArrowChange(e ?? void 0);
                        },
                        style: se({
                            position: `absolute`,
                            left: B(n).arrowX?.value
                                ? `${B(n).arrowX?.value}px`
                                : void 0,
                            top: B(n).arrowY?.value
                                ? `${B(n).arrowY?.value}px`
                                : void 0,
                            [r.value]: 0,
                            transformOrigin: {
                                top: ``,
                                right: `0 0`,
                                bottom: `center 0`,
                                left: `100% 0`,
                            }[B(n).placedSide.value],
                            transform: {
                                top: `translateY(100%)`,
                                right: `translateY(50%) rotate(90deg) translateX(-50%)`,
                                bottom: `rotate(180deg)`,
                                left: `translateY(50%) rotate(-90deg) translateX(50%)`,
                            }[B(n).placedSide.value],
                            visibility: B(n).shouldHideArrow.value
                                ? `hidden`
                                : void 0,
                        }),
                    },
                    [
                        I(
                            ar,
                            N(i.$attrs, {
                                ref: B(t),
                                style: { display: `block` },
                                as: e.as,
                                'as-child': e.asChild,
                                rounded: e.rounded,
                                width: e.width,
                                height: e.height,
                            }),
                            {
                                default: E(() => [k(i.$slots, `default`)]),
                                _: 3,
                            },
                            16,
                            [`as`, `as-child`, `rounded`, `width`, `height`],
                        ),
                    ],
                    4,
                )
            );
        },
    }),
    [va, ya] = t(`AvatarRoot`),
    ba = M({
        __name: `AvatarRoot`,
        props: {
            asChild: { type: Boolean, required: !1 },
            as: { type: null, required: !1, default: `span` },
        },
        setup(e) {
            return (
                K(),
                ya({ imageLoadingStatus: z(`idle`) }),
                (t, n) => (
                    O(),
                    R(
                        B(G),
                        { 'as-child': e.asChild, as: e.as },
                        { default: E(() => [k(t.$slots, `default`)]), _: 3 },
                        8,
                        [`as-child`, `as`],
                    )
                )
            );
        },
    }),
    xa = M({
        __name: `AvatarFallback`,
        props: {
            delayMs: { type: Number, required: !1 },
            asChild: { type: Boolean, required: !1 },
            as: { type: null, required: !1, default: `span` },
        },
        setup(e) {
            let t = e,
                n = va();
            K();
            let r = z(t.delayMs === void 0);
            return (
                U((e) => {
                    if (t.delayMs && Ae) {
                        let n = window.setTimeout(() => {
                            r.value = !0;
                        }, t.delayMs);
                        e(() => {
                            window.clearTimeout(n);
                        });
                    }
                }),
                (t, i) =>
                    r.value && B(n).imageLoadingStatus.value !== `loaded`
                        ? (O(),
                          R(
                              B(G),
                              { key: 0, 'as-child': e.asChild, as: e.as },
                              {
                                  default: E(() => [k(t.$slots, `default`)]),
                                  _: 3,
                              },
                              8,
                              [`as-child`, `as`],
                          ))
                        : y(`v-if`, !0)
            );
        },
    });
function Sa(e, t) {
    return e
        ? t
            ? (e.src !== t && (e.src = t),
              e.complete && e.naturalWidth > 0 ? `loaded` : `loading`)
            : `error`
        : `idle`;
}
function Ca(e, { referrerPolicy: t, crossOrigin: n } = {}) {
    let r = z(!1),
        i = z(null),
        a = h(() =>
            r.value
                ? (!i.value && Ae && (i.value = new window.Image()), i.value)
                : null,
        ),
        o = z(Sa(a.value, e.value)),
        s = (e) => () => {
            r.value && (o.value = e);
        };
    return (
        S(() => {
            ((r.value = !0),
                U((r) => {
                    let i = a.value;
                    if (!i) return;
                    o.value = Sa(i, e.value);
                    let c = s(`loaded`),
                        l = s(`error`);
                    (i.addEventListener(`load`, c),
                        i.addEventListener(`error`, l),
                        t?.value && (i.referrerPolicy = t.value),
                        typeof n?.value == `string` &&
                            (i.crossOrigin = n.value),
                        r(() => {
                            (i.removeEventListener(`load`, c),
                                i.removeEventListener(`error`, l));
                        }));
                }));
        }),
        te(() => {
            r.value = !1;
        }),
        o
    );
}
var wa = M({
        __name: `AvatarImage`,
        props: {
            src: { type: String, required: !0 },
            referrerPolicy: { type: null, required: !1 },
            crossOrigin: { type: null, required: !1 },
            asChild: { type: Boolean, required: !1 },
            as: { type: null, required: !1, default: `img` },
        },
        emits: [`loadingStatusChange`],
        setup(e, { emit: t }) {
            let n = e,
                r = t,
                { src: i, referrerPolicy: a, crossOrigin: o } = le(n);
            K();
            let s = va(),
                c = Ca(i, { referrerPolicy: a, crossOrigin: o });
            return (
                j(
                    c,
                    (e) => {
                        (r(`loadingStatusChange`, e),
                            e !== `idle` && (s.imageLoadingStatus.value = e));
                    },
                    { immediate: !0 },
                ),
                (t, n) =>
                    ge(
                        (O(),
                        R(
                            B(G),
                            {
                                role: `img`,
                                'as-child': e.asChild,
                                as: e.as,
                                src: B(i),
                                referrerpolicy: B(a),
                                crossorigin: B(o),
                            },
                            {
                                default: E(() => [k(t.$slots, `default`)]),
                                _: 3,
                            },
                            8,
                            [
                                `as-child`,
                                `as`,
                                `src`,
                                `referrerpolicy`,
                                `crossorigin`,
                            ],
                        )),
                        [[d, B(c) === `loaded`]],
                    )
            );
        },
    }),
    [Ta, Ea] = t(`RovingFocusGroup`),
    Da = M({
        __name: `RovingFocusGroup`,
        props: {
            orientation: { type: String, required: !1, default: void 0 },
            dir: { type: String, required: !1 },
            loop: { type: Boolean, required: !1, default: !1 },
            currentTabStopId: { type: [String, null], required: !1 },
            defaultCurrentTabStopId: { type: String, required: !1 },
            preventScrollOnEntryFocus: {
                type: Boolean,
                required: !1,
                default: !1,
            },
            asChild: { type: Boolean, required: !1 },
            as: { type: null, required: !1 },
        },
        emits: [`entryFocus`, `update:currentTabStopId`],
        setup(e, { expose: t, emit: n }) {
            let r = e,
                i = n,
                { loop: a, orientation: o, dir: s } = le(r),
                c = St(s),
                l = De(r, `currentTabStopId`, i, {
                    defaultValue: r.defaultCurrentTabStopId,
                    passive: r.currentTabStopId === void 0,
                }),
                u = z(!1),
                d = z(!1),
                f = z(0),
                { getItems: p, CollectionSlot: m } = Wn({ isProvider: !0 });
            function h(e) {
                let t = !d.value;
                if (
                    e.currentTarget &&
                    e.target === e.currentTarget &&
                    t &&
                    !u.value
                ) {
                    let t = new CustomEvent(Kn, qn);
                    if (
                        (e.currentTarget.dispatchEvent(t),
                        i(`entryFocus`, t),
                        !t.defaultPrevented)
                    ) {
                        let e = p()
                            .map((e) => e.ref)
                            .filter((e) => e.dataset.disabled !== ``);
                        Zn(
                            [
                                e.find(
                                    (e) => e.getAttribute(`data-active`) === ``,
                                ),
                                e.find(
                                    (e) =>
                                        e.getAttribute(`data-highlighted`) ===
                                        ``,
                                ),
                                e.find((e) => e.id === l.value),
                                ...e,
                            ].filter(Boolean),
                            r.preventScrollOnEntryFocus,
                        );
                    }
                }
                d.value = !1;
            }
            function g() {
                setTimeout(() => {
                    d.value = !1;
                }, 1);
            }
            return (
                t({ getItems: p }),
                Ea({
                    loop: a,
                    dir: c,
                    orientation: o,
                    currentTabStopId: l,
                    onItemFocus: (e) => {
                        l.value = e;
                    },
                    onItemShiftTab: () => {
                        u.value = !0;
                    },
                    onFocusableItemAdd: () => {
                        f.value++;
                    },
                    onFocusableItemRemove: () => {
                        f.value--;
                    },
                }),
                (t, n) => (
                    O(),
                    R(B(m), null, {
                        default: E(() => [
                            I(
                                B(G),
                                {
                                    tabindex: u.value || f.value === 0 ? -1 : 0,
                                    'data-orientation': B(o),
                                    as: e.as,
                                    'as-child': e.asChild,
                                    dir: B(c),
                                    style: { outline: `none` },
                                    onMousedown: (n[0] ||= (e) =>
                                        (d.value = !0)),
                                    onMouseup: g,
                                    onFocus: h,
                                    onBlur: (n[1] ||= (e) => (u.value = !1)),
                                },
                                {
                                    default: E(() => [k(t.$slots, `default`)]),
                                    _: 3,
                                },
                                8,
                                [
                                    `tabindex`,
                                    `data-orientation`,
                                    `as`,
                                    `as-child`,
                                    `dir`,
                                ],
                            ),
                        ]),
                        _: 3,
                    })
                )
            );
        },
    }),
    Oa = M({
        __name: `MenuAnchor`,
        props: {
            reference: { type: null, required: !1 },
            asChild: { type: Boolean, required: !1 },
            as: { type: null, required: !1 },
        },
        setup(e) {
            let t = e;
            return (e, n) => (
                O(),
                R(
                    B(nr),
                    V(F(t)),
                    { default: E(() => [k(e.$slots, `default`)]), _: 3 },
                    16,
                )
            );
        },
    });
function ka() {
    let e = z(!1);
    return (
        S(() => {
            (Me(
                `keydown`,
                () => {
                    e.value = !0;
                },
                { capture: !0, passive: !0 },
            ),
                Me(
                    [`pointerdown`, `pointermove`],
                    () => {
                        e.value = !1;
                    },
                    { capture: !0, passive: !0 },
                ));
        }),
        e
    );
}
var Aa = Ne(ka),
    [ja, Ma] = t([`MenuRoot`, `MenuSub`], `MenuContext`),
    [Na, Pa] = t(`MenuRoot`),
    Fa = M({
        __name: `MenuRoot`,
        props: {
            open: { type: Boolean, required: !1, default: !1 },
            dir: { type: String, required: !1 },
            modal: { type: Boolean, required: !1, default: !0 },
        },
        emits: [`update:open`],
        setup(e, { emit: t }) {
            let n = e,
                r = t,
                { modal: i, dir: a } = le(n),
                o = St(a),
                s = De(n, `open`, r),
                c = z(),
                l = Aa();
            return (
                Ma({
                    open: s,
                    onOpenChange: (e) => {
                        s.value = e;
                    },
                    content: c,
                    onContentChange: (e) => {
                        c.value = e;
                    },
                }),
                Pa({
                    onClose: () => {
                        s.value = !1;
                    },
                    isUsingKeyboardRef: l,
                    dir: o,
                    modal: i,
                }),
                (e, t) => (
                    O(),
                    R(B(tr), null, {
                        default: E(() => [k(e.$slots, `default`)]),
                        _: 3,
                    })
                )
            );
        },
    }),
    [Ia, La] = t(`MenuContent`),
    Ra = M({
        __name: `MenuContentImpl`,
        props: f(
            {
                loop: { type: Boolean, required: !1 },
                disableOutsidePointerEvents: { type: Boolean, required: !1 },
                disableOutsideScroll: { type: Boolean, required: !1 },
                trapFocus: { type: Boolean, required: !1 },
                memoDependencies: { type: Array, required: !1 },
                side: { type: null, required: !1 },
                sideOffset: { type: Number, required: !1 },
                sideFlip: { type: Boolean, required: !1 },
                align: { type: null, required: !1 },
                alignOffset: { type: Number, required: !1 },
                alignFlip: { type: Boolean, required: !1 },
                avoidCollisions: { type: Boolean, required: !1 },
                collisionBoundary: { type: null, required: !1 },
                collisionPadding: { type: [Number, Object], required: !1 },
                arrowPadding: { type: Number, required: !1 },
                hideShiftedArrow: { type: Boolean, required: !1 },
                sticky: { type: String, required: !1 },
                hideWhenDetached: { type: Boolean, required: !1 },
                positionStrategy: { type: String, required: !1 },
                updatePositionStrategy: { type: String, required: !1 },
                disableUpdateOnLayoutShift: { type: Boolean, required: !1 },
                prioritizePosition: { type: Boolean, required: !1 },
                reference: { type: null, required: !1 },
                asChild: { type: Boolean, required: !1 },
                as: { type: null, required: !1 },
            },
            { ...fa },
        ),
        emits: [
            `escapeKeyDown`,
            `pointerDownOutside`,
            `focusOutside`,
            `interactOutside`,
            `entryFocus`,
            `openAutoFocus`,
            `closeAutoFocus`,
            `dismiss`,
        ],
        setup(e, { emit: t }) {
            let n = e,
                r = t,
                i = ja(),
                a = Na(),
                {
                    trapFocus: s,
                    disableOutsidePointerEvents: c,
                    loop: l,
                } = le(n);
            (wt(), yt(c.value));
            let u = z(``),
                d = z(0),
                f = z(0),
                p = z(null),
                m = z(`right`),
                h = z(0),
                g = z(null),
                _ = z(),
                { forwardRef: v, currentElement: y } = K(),
                { handleTypeaheadSearch: b } = Wt(),
                x = z();
            function S(e) {
                let t = ct(e, x.value || o(), y.value, {
                    loop: l.value,
                    arrowKeyOptions: `vertical`,
                    dir: a?.dir.value,
                    focus: !1,
                    attributeName: `[data-reka-collection-item]:not([data-disabled])`,
                });
                t && ((x.value = t), t.scrollIntoView({ block: `nearest` }));
            }
            function C() {
                x.value && x.value.click();
            }
            let w = z(),
                T = z();
            (j(x, (e) => {
                if (T.value && (e === void 0 || e !== T.value.trigger.value)) {
                    if (e === void 0) return;
                    (T.value.onOpenChange(!1), (T.value = void 0));
                }
            }),
                j(y, (e) => {
                    i.onContentChange(e);
                }),
                te(() => {
                    window.clearTimeout(d.value);
                }));
            function D(e) {
                return m.value === p.value?.side && jn(e, p.value?.area);
            }
            async function ee(e) {
                (r(`openAutoFocus`, e),
                    !e.defaultPrevented &&
                        (e.preventDefault(),
                        y.value?.focus({ preventScroll: !0 })));
            }
            function ne(e) {
                if (e.defaultPrevented) return;
                let t = e.target,
                    n =
                        t.closest(`[data-reka-menu-content]`) ===
                        e.currentTarget,
                    r = [`input`, `textarea`].includes(t.tagName.toLowerCase()),
                    i = e.ctrlKey || e.altKey || e.metaKey,
                    s = e.key.length === 1,
                    c = ct(e, o(), y.value, {
                        loop: l.value,
                        arrowKeyOptions: `vertical`,
                        dir: a?.dir.value,
                        focus: !0,
                        attributeName: `[data-reka-collection-item]:not([data-disabled])`,
                    });
                if (c) return c?.focus();
                if (e.code === `Space`) return;
                let u = _.value?.getItems() ?? [];
                if (
                    (n &&
                        (e.key === `Tab` && a.modal.value && e.preventDefault(),
                        !i && s && !r && b(e.key, u)),
                    e.target !== y.value || !En.includes(e.key))
                )
                    return;
                e.preventDefault();
                let d = [...u.map((e) => e.ref)];
                (Tn.includes(e.key) && d.reverse(), kn(d));
            }
            function A(e) {
                e?.currentTarget?.contains?.(e.target) ||
                    (window.clearTimeout(d.value), (u.value = ``));
            }
            function re(e) {
                if (!Mn(e)) return;
                let t = e.target,
                    n = h.value !== e.clientX;
                if (e?.currentTarget?.contains(t) && n) {
                    let t = e.clientX > h.value ? `right` : `left`;
                    ((m.value = t), (h.value = e.clientX));
                }
            }
            function ie(e) {
                Mn(e) && w.value && w.value.focus();
            }
            return (
                La({
                    onItemEnter: (e) => !!D(e),
                    onItemLeave: (e) =>
                        D(e)
                            ? !0
                            : ([`INPUT`, `TEXTAREA`].includes(
                                  o()?.tagName || ``,
                              ) || y.value?.focus(),
                              (g.value = null),
                              !1),
                    onTriggerLeave: (e) => !!D(e),
                    searchRef: u,
                    highlightedElement: x,
                    onKeydownNavigation: S,
                    onKeydownEnter: C,
                    filterElement: w,
                    onFilterElementChange: (e) => {
                        w.value = e;
                    },
                    activeSubmenuContext: T,
                    pointerGraceTimerRef: f,
                    onPointerGraceIntentChange: (e) => {
                        p.value = e;
                    },
                }),
                (t, n) => (
                    O(),
                    R(
                        B(xn),
                        {
                            'as-child': ``,
                            trapped: B(s),
                            onMountAutoFocus: ee,
                            onUnmountAutoFocus: (n[7] ||= (e) =>
                                r(`closeAutoFocus`, e)),
                        },
                        {
                            default: E(() => [
                                I(
                                    B(on),
                                    {
                                        'as-child': ``,
                                        'disable-outside-pointer-events': B(c),
                                        onEscapeKeyDown: (n[2] ||= (e) =>
                                            r(`escapeKeyDown`, e)),
                                        onPointerDownOutside: (n[3] ||= (e) =>
                                            r(`pointerDownOutside`, e)),
                                        onFocusOutside: (n[4] ||= (e) =>
                                            r(`focusOutside`, e)),
                                        onInteractOutside: (n[5] ||= (e) =>
                                            r(`interactOutside`, e)),
                                        onDismiss: (n[6] ||= (e) =>
                                            r(`dismiss`)),
                                    },
                                    {
                                        default: E(() => [
                                            I(
                                                B(Da),
                                                {
                                                    ref_key: `rovingFocusGroupRef`,
                                                    ref: _,
                                                    'current-tab-stop-id':
                                                        g.value,
                                                    'onUpdate:currentTabStopId':
                                                        (n[0] ||= (e) =>
                                                            (g.value = e)),
                                                    'as-child': ``,
                                                    orientation: `vertical`,
                                                    dir: B(a).dir.value,
                                                    loop: B(l),
                                                    onEntryFocus: (n[1] ||= (
                                                        e,
                                                    ) => {
                                                        (r(`entryFocus`, e),
                                                            B(a)
                                                                .isUsingKeyboardRef
                                                                .value ||
                                                                e.preventDefault());
                                                    }),
                                                },
                                                {
                                                    default: E(() => [
                                                        I(
                                                            B(ha),
                                                            {
                                                                ref: B(v),
                                                                role: `menu`,
                                                                as: e.as,
                                                                'as-child':
                                                                    e.asChild,
                                                                'aria-orientation': `vertical`,
                                                                'data-reka-menu-content': ``,
                                                                'data-state': B(
                                                                    Dn,
                                                                )(
                                                                    B(i).open
                                                                        .value,
                                                                ),
                                                                dir: B(a).dir
                                                                    .value,
                                                                side: e.side,
                                                                'side-offset':
                                                                    e.sideOffset,
                                                                align: e.align,
                                                                'align-offset':
                                                                    e.alignOffset,
                                                                'avoid-collisions':
                                                                    e.avoidCollisions,
                                                                'collision-boundary':
                                                                    e.collisionBoundary,
                                                                'collision-padding':
                                                                    e.collisionPadding,
                                                                'arrow-padding':
                                                                    e.arrowPadding,
                                                                'prioritize-position':
                                                                    e.prioritizePosition,
                                                                'position-strategy':
                                                                    e.positionStrategy,
                                                                'update-position-strategy':
                                                                    e.updatePositionStrategy,
                                                                sticky: e.sticky,
                                                                'hide-when-detached':
                                                                    e.hideWhenDetached,
                                                                reference:
                                                                    e.reference,
                                                                onKeydown: ne,
                                                                onBlur: A,
                                                                onPointermove:
                                                                    re,
                                                                onPointerenter:
                                                                    ie,
                                                            },
                                                            {
                                                                default: E(
                                                                    () => [
                                                                        k(
                                                                            t.$slots,
                                                                            `default`,
                                                                        ),
                                                                    ],
                                                                ),
                                                                _: 3,
                                                            },
                                                            8,
                                                            [
                                                                `as`,
                                                                `as-child`,
                                                                `data-state`,
                                                                `dir`,
                                                                `side`,
                                                                `side-offset`,
                                                                `align`,
                                                                `align-offset`,
                                                                `avoid-collisions`,
                                                                `collision-boundary`,
                                                                `collision-padding`,
                                                                `arrow-padding`,
                                                                `prioritize-position`,
                                                                `position-strategy`,
                                                                `update-position-strategy`,
                                                                `sticky`,
                                                                `hide-when-detached`,
                                                                `reference`,
                                                            ],
                                                        ),
                                                    ]),
                                                    _: 3,
                                                },
                                                8,
                                                [
                                                    `current-tab-stop-id`,
                                                    `dir`,
                                                    `loop`,
                                                ],
                                            ),
                                        ]),
                                        _: 3,
                                    },
                                    8,
                                    [`disable-outside-pointer-events`],
                                ),
                            ]),
                            _: 3,
                        },
                        8,
                        [`trapped`],
                    )
                )
            );
        },
    }),
    za = M({
        inheritAttrs: !1,
        __name: `MenuItemImpl`,
        props: {
            disabled: { type: Boolean, required: !1 },
            textValue: { type: String, required: !1 },
            asChild: { type: Boolean, required: !1 },
            as: { type: null, required: !1 },
        },
        setup(e) {
            let t = e,
                n = Ia(),
                { forwardRef: r, currentElement: i } = K(),
                { CollectionItem: a } = Wn(),
                s = z(!1),
                c = h(
                    () =>
                        s.value ||
                        (i.value != null &&
                            n.highlightedElement.value === i.value),
                );
            async function u(e) {
                if (!e.defaultPrevented && Mn(e)) {
                    if (t.disabled) n.onItemLeave(e);
                    else if (!n.onItemEnter(e)) {
                        let t = e.currentTarget;
                        ((n.highlightedElement.value = t),
                            [`INPUT`, `TEXTAREA`].includes(
                                o()?.tagName || ``,
                            ) || t.focus({ preventScroll: !0 }));
                    }
                }
            }
            async function d(e) {
                (await l(),
                    !e.defaultPrevented &&
                        Mn(e) &&
                        n.highlightedElement.value === i.value &&
                        !n.onItemLeave(e) &&
                        n.highlightedElement.value === i.value &&
                        (n.highlightedElement.value = void 0));
            }
            return (t, i) => (
                O(),
                R(
                    B(a),
                    { value: { textValue: e.textValue } },
                    {
                        default: E(() => [
                            I(
                                B(G),
                                N(
                                    {
                                        ref: B(r),
                                        role: `menuitem`,
                                        tabindex: `-1`,
                                    },
                                    t.$attrs,
                                    {
                                        as: e.as,
                                        'as-child': e.asChild,
                                        'aria-disabled': e.disabled || void 0,
                                        'data-disabled': e.disabled
                                            ? ``
                                            : void 0,
                                        'data-highlighted': c.value
                                            ? ``
                                            : void 0,
                                        onPointermove: u,
                                        onPointerleave: d,
                                        onFocus: (i[0] ||= async (t) => {
                                            let r = t.currentTarget;
                                            (await l(),
                                                !(
                                                    t.defaultPrevented ||
                                                    e.disabled
                                                ) &&
                                                    ((s.value = !0),
                                                    (B(
                                                        n,
                                                    ).highlightedElement.value =
                                                        r)));
                                        }),
                                        onBlur: (i[1] ||= async (e) => {
                                            (await l(),
                                                !e.defaultPrevented &&
                                                    (s.value = !1));
                                        }),
                                    },
                                ),
                                {
                                    default: E(() => [k(t.$slots, `default`)]),
                                    _: 3,
                                },
                                16,
                                [
                                    `as`,
                                    `as-child`,
                                    `aria-disabled`,
                                    `data-disabled`,
                                    `data-highlighted`,
                                ],
                            ),
                        ]),
                        _: 3,
                    },
                    8,
                    [`value`],
                )
            );
        },
    }),
    Ba = M({
        __name: `MenuItem`,
        props: {
            disabled: { type: Boolean, required: !1 },
            textValue: { type: String, required: !1 },
            asChild: { type: Boolean, required: !1 },
            as: { type: null, required: !1 },
        },
        emits: [`select`],
        setup(e, { emit: t }) {
            let n = e,
                r = t,
                { forwardRef: i, currentElement: a } = K(),
                o = Na(),
                s = Ia(),
                c = z(!1);
            async function u() {
                let e = a.value;
                if (!n.disabled && e) {
                    let e = new CustomEvent(Sn, {
                        bubbles: !0,
                        cancelable: !0,
                    });
                    (r(`select`, e),
                        await l(),
                        e.defaultPrevented ? (c.value = !1) : o.onClose());
                }
            }
            return (t, r) => (
                O(),
                R(
                    za,
                    N(n, {
                        ref: B(i),
                        onClick: u,
                        onPointerdown: (r[0] ||= () => {
                            c.value = !0;
                        }),
                        onPointerup: (r[1] ||= async (e) => {
                            (await l(),
                                e.defaultPrevented ||
                                    c.value ||
                                    e.currentTarget?.click());
                        }),
                        onKeydown: (r[2] ||= async (t) => {
                            let n = B(s).searchRef.value !== ``;
                            e.disabled ||
                                (n && t.key === ` `) ||
                                (B(Cn).includes(t.key) &&
                                    (t.currentTarget?.click(),
                                    t.preventDefault()));
                        }),
                    }),
                    { default: E(() => [k(t.$slots, `default`)]), _: 3 },
                    16,
                )
            );
        },
    }),
    Va = M({
        __name: `MenuRootContentModal`,
        props: {
            loop: { type: Boolean, required: !1 },
            memoDependencies: { type: Array, required: !1 },
            side: { type: null, required: !1 },
            sideOffset: { type: Number, required: !1 },
            sideFlip: { type: Boolean, required: !1 },
            align: { type: null, required: !1 },
            alignOffset: { type: Number, required: !1 },
            alignFlip: { type: Boolean, required: !1 },
            avoidCollisions: { type: Boolean, required: !1 },
            collisionBoundary: { type: null, required: !1 },
            collisionPadding: { type: [Number, Object], required: !1 },
            arrowPadding: { type: Number, required: !1 },
            hideShiftedArrow: { type: Boolean, required: !1 },
            sticky: { type: String, required: !1 },
            hideWhenDetached: { type: Boolean, required: !1 },
            positionStrategy: { type: String, required: !1 },
            updatePositionStrategy: { type: String, required: !1 },
            disableUpdateOnLayoutShift: { type: Boolean, required: !1 },
            prioritizePosition: { type: Boolean, required: !1 },
            reference: { type: null, required: !1 },
            asChild: { type: Boolean, required: !1 },
            as: { type: null, required: !1 },
        },
        emits: [
            `escapeKeyDown`,
            `pointerDownOutside`,
            `focusOutside`,
            `interactOutside`,
            `entryFocus`,
            `openAutoFocus`,
            `closeAutoFocus`,
        ],
        setup(e, { emit: t }) {
            let n = e,
                r = t,
                i = a(n, r),
                o = ja(),
                { forwardRef: s, currentElement: c } = K();
            return (
                Ht(c),
                (e, t) => (
                    O(),
                    R(
                        Ra,
                        N(B(i), {
                            ref: B(s),
                            'trap-focus': B(o).open.value,
                            'disable-outside-pointer-events': B(o).open.value,
                            'disable-outside-scroll': !0,
                            onDismiss: (t[0] ||= (e) => B(o).onOpenChange(!1)),
                            onFocusOutside: (t[1] ||= fe(
                                (e) => r(`focusOutside`, e),
                                [`prevent`],
                            )),
                        }),
                        { default: E(() => [k(e.$slots, `default`)]), _: 3 },
                        16,
                        [`trap-focus`, `disable-outside-pointer-events`],
                    )
                )
            );
        },
    }),
    Ha = M({
        __name: `MenuRootContentNonModal`,
        props: {
            loop: { type: Boolean, required: !1 },
            memoDependencies: { type: Array, required: !1 },
            side: { type: null, required: !1 },
            sideOffset: { type: Number, required: !1 },
            sideFlip: { type: Boolean, required: !1 },
            align: { type: null, required: !1 },
            alignOffset: { type: Number, required: !1 },
            alignFlip: { type: Boolean, required: !1 },
            avoidCollisions: { type: Boolean, required: !1 },
            collisionBoundary: { type: null, required: !1 },
            collisionPadding: { type: [Number, Object], required: !1 },
            arrowPadding: { type: Number, required: !1 },
            hideShiftedArrow: { type: Boolean, required: !1 },
            sticky: { type: String, required: !1 },
            hideWhenDetached: { type: Boolean, required: !1 },
            positionStrategy: { type: String, required: !1 },
            updatePositionStrategy: { type: String, required: !1 },
            disableUpdateOnLayoutShift: { type: Boolean, required: !1 },
            prioritizePosition: { type: Boolean, required: !1 },
            reference: { type: null, required: !1 },
            asChild: { type: Boolean, required: !1 },
            as: { type: null, required: !1 },
        },
        emits: [
            `escapeKeyDown`,
            `pointerDownOutside`,
            `focusOutside`,
            `interactOutside`,
            `entryFocus`,
            `openAutoFocus`,
            `closeAutoFocus`,
        ],
        setup(e, { emit: t }) {
            let n = a(e, t),
                r = ja();
            return (e, t) => (
                O(),
                R(
                    Ra,
                    N(B(n), {
                        'trap-focus': !1,
                        'disable-outside-pointer-events': !1,
                        'disable-outside-scroll': !1,
                        onDismiss: (t[0] ||= (e) => B(r).onOpenChange(!1)),
                    }),
                    { default: E(() => [k(e.$slots, `default`)]), _: 3 },
                    16,
                )
            );
        },
    }),
    Ua = M({
        __name: `MenuContent`,
        props: {
            forceMount: { type: Boolean, required: !1 },
            loop: { type: Boolean, required: !1 },
            memoDependencies: { type: Array, required: !1 },
            side: { type: null, required: !1 },
            sideOffset: { type: Number, required: !1 },
            sideFlip: { type: Boolean, required: !1 },
            align: { type: null, required: !1 },
            alignOffset: { type: Number, required: !1 },
            alignFlip: { type: Boolean, required: !1 },
            avoidCollisions: { type: Boolean, required: !1 },
            collisionBoundary: { type: null, required: !1 },
            collisionPadding: { type: [Number, Object], required: !1 },
            arrowPadding: { type: Number, required: !1 },
            hideShiftedArrow: { type: Boolean, required: !1 },
            sticky: { type: String, required: !1 },
            hideWhenDetached: { type: Boolean, required: !1 },
            positionStrategy: { type: String, required: !1 },
            updatePositionStrategy: { type: String, required: !1 },
            disableUpdateOnLayoutShift: { type: Boolean, required: !1 },
            prioritizePosition: { type: Boolean, required: !1 },
            reference: { type: null, required: !1 },
            asChild: { type: Boolean, required: !1 },
            as: { type: null, required: !1 },
        },
        emits: [
            `escapeKeyDown`,
            `pointerDownOutside`,
            `focusOutside`,
            `interactOutside`,
            `entryFocus`,
            `openAutoFocus`,
            `closeAutoFocus`,
        ],
        setup(e, { emit: t }) {
            let n = a(e, t),
                r = ja(),
                i = Na();
            return (t, a) => (
                O(),
                R(
                    B(s),
                    { present: e.forceMount || B(r).open.value },
                    {
                        default: E(() => [
                            B(i).modal.value
                                ? (O(),
                                  R(
                                      Va,
                                      V(
                                          N(
                                              { key: 0 },
                                              { ...t.$attrs, ...B(n) },
                                          ),
                                      ),
                                      {
                                          default: E(() => [
                                              k(t.$slots, `default`),
                                          ]),
                                          _: 3,
                                      },
                                      16,
                                  ))
                                : (O(),
                                  R(
                                      Ha,
                                      V(
                                          N(
                                              { key: 1 },
                                              { ...t.$attrs, ...B(n) },
                                          ),
                                      ),
                                      {
                                          default: E(() => [
                                              k(t.$slots, `default`),
                                          ]),
                                          _: 3,
                                      },
                                      16,
                                  )),
                        ]),
                        _: 3,
                    },
                    8,
                    [`present`],
                )
            );
        },
    }),
    [Wa, Ga] = t(`MenuGroup`),
    Ka = M({
        __name: `MenuGroup`,
        props: {
            asChild: { type: Boolean, required: !1 },
            as: { type: null, required: !1 },
        },
        setup(e) {
            let t = e,
                n = r(void 0, `reka-menu-group`);
            return (
                Ga({ id: n }),
                (e, r) => (
                    O(),
                    R(
                        B(G),
                        N({ role: `group` }, t, { 'aria-labelledby': B(n) }),
                        { default: E(() => [k(e.$slots, `default`)]), _: 3 },
                        16,
                        [`aria-labelledby`],
                    )
                )
            );
        },
    }),
    qa = M({
        __name: `MenuLabel`,
        props: {
            asChild: { type: Boolean, required: !1 },
            as: { type: null, required: !1, default: `div` },
        },
        setup(e) {
            let t = e,
                n = Wa({ id: `` });
            return (e, r) => (
                O(),
                R(
                    B(G),
                    N(t, { id: B(n).id || void 0 }),
                    { default: E(() => [k(e.$slots, `default`)]), _: 3 },
                    16,
                    [`id`],
                )
            );
        },
    }),
    Ja = M({
        __name: `MenuPortal`,
        props: {
            to: { type: null, required: !1 },
            disabled: { type: Boolean, required: !1 },
            defer: { type: Boolean, required: !1 },
            forceMount: { type: Boolean, required: !1 },
        },
        setup(e) {
            let t = e;
            return (e, n) => (
                O(),
                R(
                    B(Bn),
                    V(F(t)),
                    { default: E(() => [k(e.$slots, `default`)]), _: 3 },
                    16,
                )
            );
        },
    }),
    Ya = M({
        __name: `MenuSeparator`,
        props: {
            asChild: { type: Boolean, required: !1 },
            as: { type: null, required: !1 },
        },
        setup(e) {
            let t = e;
            return (e, n) => (
                O(),
                R(
                    B(G),
                    N(t, {
                        role: `separator`,
                        'aria-orientation': `horizontal`,
                    }),
                    { default: E(() => [k(e.$slots, `default`)]), _: 3 },
                    16,
                )
            );
        },
    }),
    [Xa, Za] = t(`DropdownMenuRoot`),
    Qa = M({
        __name: `DropdownMenuRoot`,
        props: {
            defaultOpen: { type: Boolean, required: !1 },
            open: { type: Boolean, required: !1, default: void 0 },
            dir: { type: String, required: !1 },
            modal: { type: Boolean, required: !1, default: !0 },
        },
        emits: [`update:open`],
        setup(e, { emit: t }) {
            let n = e,
                r = t;
            K();
            let i = De(n, `open`, r, {
                    defaultValue: n.defaultOpen,
                    passive: n.open === void 0,
                }),
                a = z(),
                { modal: o, dir: s } = le(n),
                c = St(s);
            return (
                Za({
                    open: i,
                    onOpenChange: (e) => {
                        i.value = e;
                    },
                    onOpenToggle: () => {
                        i.value = !i.value;
                    },
                    triggerId: ``,
                    triggerElement: a,
                    contentId: ``,
                    modal: o,
                    dir: c,
                }),
                (e, t) => (
                    O(),
                    R(
                        B(Fa),
                        {
                            open: B(i),
                            'onUpdate:open': (t[0] ||= (e) =>
                                ye(i) ? (i.value = e) : null),
                            dir: B(c),
                            modal: B(o),
                        },
                        {
                            default: E(() => [
                                k(e.$slots, `default`, { open: B(i) }),
                            ]),
                            _: 3,
                        },
                        8,
                        [`open`, `dir`, `modal`],
                    )
                )
            );
        },
    }),
    $a = M({
        inheritAttrs: !1,
        __name: `DropdownMenuContent`,
        props: {
            forceMount: { type: Boolean, required: !1 },
            loop: { type: Boolean, required: !1 },
            memoDependencies: { type: Array, required: !1 },
            side: { type: null, required: !1 },
            sideOffset: { type: Number, required: !1 },
            sideFlip: { type: Boolean, required: !1 },
            align: { type: null, required: !1 },
            alignOffset: { type: Number, required: !1 },
            alignFlip: { type: Boolean, required: !1 },
            avoidCollisions: { type: Boolean, required: !1 },
            collisionBoundary: { type: null, required: !1 },
            collisionPadding: { type: [Number, Object], required: !1 },
            arrowPadding: { type: Number, required: !1 },
            hideShiftedArrow: { type: Boolean, required: !1 },
            sticky: { type: String, required: !1 },
            hideWhenDetached: { type: Boolean, required: !1 },
            positionStrategy: { type: String, required: !1 },
            updatePositionStrategy: { type: String, required: !1 },
            disableUpdateOnLayoutShift: { type: Boolean, required: !1 },
            prioritizePosition: { type: Boolean, required: !1 },
            reference: { type: null, required: !1 },
            asChild: { type: Boolean, required: !1 },
            as: { type: null, required: !1 },
        },
        emits: [
            `escapeKeyDown`,
            `pointerDownOutside`,
            `focusOutside`,
            `interactOutside`,
            `openAutoFocus`,
            `closeAutoFocus`,
        ],
        setup(e, { emit: t }) {
            let n = a(e, t);
            K();
            let i = Xa(),
                o = z(!1);
            function s(e) {
                e.defaultPrevented ||
                    (o.value ||
                        setTimeout(() => {
                            i.triggerElement.value?.focus();
                        }, 0),
                    (o.value = !1),
                    e.preventDefault());
            }
            return (
                (i.contentId ||= r(void 0, `reka-dropdown-menu-content`)),
                (e, t) => (
                    O(),
                    R(
                        B(Ua),
                        N(
                            {
                                id: B(i).contentId,
                                'aria-labelledby': B(i)?.triggerId,
                                style: {
                                    '--reka-dropdown-menu-content-transform-origin': `var(--reka-popper-transform-origin)`,
                                    '--reka-dropdown-menu-content-available-width': `var(--reka-popper-available-width)`,
                                    '--reka-dropdown-menu-content-available-height': `var(--reka-popper-available-height)`,
                                    '--reka-dropdown-menu-trigger-width': `var(--reka-popper-anchor-width)`,
                                    '--reka-dropdown-menu-trigger-height': `var(--reka-popper-anchor-height)`,
                                },
                            },
                            { ...B(n), ...B(On)(e.$attrs) },
                            {
                                onCloseAutoFocus: s,
                                onInteractOutside: (t[0] ||= (e) => {
                                    if (e.defaultPrevented) return;
                                    let t = e.detail.originalEvent,
                                        n = t.button === 0 && t.ctrlKey === !0,
                                        r = t.button === 2 || n;
                                    ((!B(i).modal.value || r) && (o.value = !0),
                                        B(i).triggerElement.value?.contains(
                                            e.target,
                                        ) && e.preventDefault());
                                }),
                            },
                        ),
                        { default: E(() => [k(e.$slots, `default`)]), _: 3 },
                        16,
                        [`id`, `aria-labelledby`],
                    )
                )
            );
        },
    }),
    eo = M({
        __name: `DropdownMenuGroup`,
        props: {
            asChild: { type: Boolean, required: !1 },
            as: { type: null, required: !1 },
        },
        setup(e) {
            let t = e;
            return (
                K(),
                (e, n) => (
                    O(),
                    R(
                        B(Ka),
                        V(F(t)),
                        { default: E(() => [k(e.$slots, `default`)]), _: 3 },
                        16,
                    )
                )
            );
        },
    }),
    to = M({
        __name: `DropdownMenuItem`,
        props: {
            disabled: { type: Boolean, required: !1 },
            textValue: { type: String, required: !1 },
            asChild: { type: Boolean, required: !1 },
            as: { type: null, required: !1 },
        },
        emits: [`select`],
        setup(t, { emit: n }) {
            let r = t,
                i = e(n);
            return (
                K(),
                (e, t) => (
                    O(),
                    R(
                        B(Ba),
                        V(F({ ...r, ...B(i) })),
                        { default: E(() => [k(e.$slots, `default`)]), _: 3 },
                        16,
                    )
                )
            );
        },
    }),
    no = M({
        __name: `DropdownMenuLabel`,
        props: {
            asChild: { type: Boolean, required: !1 },
            as: { type: null, required: !1 },
        },
        setup(e) {
            let t = e;
            return (
                K(),
                (e, n) => (
                    O(),
                    R(
                        B(qa),
                        V(F(t)),
                        { default: E(() => [k(e.$slots, `default`)]), _: 3 },
                        16,
                    )
                )
            );
        },
    }),
    ro = M({
        __name: `DropdownMenuPortal`,
        props: {
            to: { type: null, required: !1 },
            disabled: { type: Boolean, required: !1 },
            defer: { type: Boolean, required: !1 },
            forceMount: { type: Boolean, required: !1 },
        },
        setup(e) {
            let t = e;
            return (e, n) => (
                O(),
                R(
                    B(Ja),
                    V(F(t)),
                    { default: E(() => [k(e.$slots, `default`)]), _: 3 },
                    16,
                )
            );
        },
    }),
    io = M({
        __name: `DropdownMenuSeparator`,
        props: {
            asChild: { type: Boolean, required: !1 },
            as: { type: null, required: !1 },
        },
        setup(e) {
            let t = e;
            return (
                K(),
                (e, n) => (
                    O(),
                    R(
                        B(Ya),
                        V(F(t)),
                        { default: E(() => [k(e.$slots, `default`)]), _: 3 },
                        16,
                    )
                )
            );
        },
    }),
    ao = M({
        __name: `DropdownMenuTrigger`,
        props: {
            disabled: { type: Boolean, required: !1 },
            asChild: { type: Boolean, required: !1 },
            as: { type: null, required: !1, default: `button` },
        },
        setup(e) {
            let t = e,
                n = Xa(),
                { forwardRef: i, currentElement: a } = K();
            return (
                S(() => {
                    n.triggerElement = a;
                }),
                (n.triggerId ||= r(void 0, `reka-dropdown-menu-trigger`)),
                (r, a) => (
                    O(),
                    R(
                        B(Oa),
                        { 'as-child': `` },
                        {
                            default: E(() => [
                                I(
                                    B(G),
                                    {
                                        id: B(n).triggerId,
                                        ref: B(i),
                                        type:
                                            e.as === `button`
                                                ? `button`
                                                : void 0,
                                        'as-child': t.asChild,
                                        as: e.as,
                                        'aria-haspopup': `menu`,
                                        'aria-expanded': B(n).open.value,
                                        'aria-controls': B(n).open.value
                                            ? B(n).contentId
                                            : void 0,
                                        'data-disabled': e.disabled
                                            ? ``
                                            : void 0,
                                        disabled: e.disabled,
                                        'data-state': B(n).open.value
                                            ? `open`
                                            : `closed`,
                                        onClick: (a[0] ||= async (t) => {
                                            t.defaultPrevented ||
                                                (!e.disabled &&
                                                    t.button === 0 &&
                                                    t.ctrlKey === !1 &&
                                                    (B(n)?.onOpenToggle(),
                                                    await l(),
                                                    B(n).open.value &&
                                                        t.preventDefault()));
                                        }),
                                        onKeydown: (a[1] ||= w(
                                            (t) => {
                                                e.disabled ||
                                                    t.defaultPrevented ||
                                                    ([`Enter`, ` `].includes(
                                                        t.key,
                                                    ) && B(n).onOpenToggle(),
                                                    t.key === `ArrowDown` &&
                                                        B(n).onOpenChange(!0),
                                                    [
                                                        `Enter`,
                                                        ` `,
                                                        `ArrowDown`,
                                                    ].includes(t.key) &&
                                                        t.preventDefault());
                                            },
                                            [`enter`, `space`, `arrow-down`],
                                        )),
                                    },
                                    {
                                        default: E(() => [
                                            k(r.$slots, `default`),
                                        ]),
                                        _: 3,
                                    },
                                    8,
                                    [
                                        `id`,
                                        `type`,
                                        `as-child`,
                                        `as`,
                                        `aria-expanded`,
                                        `aria-controls`,
                                        `data-disabled`,
                                        `disabled`,
                                        `data-state`,
                                    ],
                                ),
                            ]),
                            _: 3,
                        },
                    )
                )
            );
        },
    }),
    oo = M({
        __name: `BaseSeparator`,
        props: {
            orientation: { type: String, required: !1, default: `horizontal` },
            decorative: { type: Boolean, required: !1 },
            asChild: { type: Boolean, required: !1 },
            as: { type: null, required: !1 },
        },
        setup(e) {
            let t = e,
                n = [`horizontal`, `vertical`];
            function r(e) {
                return n.includes(e);
            }
            let i = h(() => (r(t.orientation) ? t.orientation : `horizontal`)),
                a = h(() => (i.value === `vertical` ? t.orientation : void 0)),
                o = h(() =>
                    t.decorative
                        ? { role: `none` }
                        : { 'aria-orientation': a.value, role: `separator` },
                );
            return (t, n) => (
                O(),
                R(
                    B(G),
                    N(
                        {
                            as: e.as,
                            'as-child': e.asChild,
                            'data-orientation': i.value,
                        },
                        o.value,
                    ),
                    { default: E(() => [k(t.$slots, `default`)]), _: 3 },
                    16,
                    [`as`, `as-child`, `data-orientation`],
                )
            );
        },
    }),
    so = M({
        __name: `Separator`,
        props: {
            orientation: { type: String, required: !1, default: `horizontal` },
            decorative: { type: Boolean, required: !1 },
            asChild: { type: Boolean, required: !1 },
            as: { type: null, required: !1 },
        },
        setup(e) {
            let t = e;
            return (e, n) => (
                O(),
                R(
                    oo,
                    V(F(t)),
                    { default: E(() => [k(e.$slots, `default`)]), _: 3 },
                    16,
                )
            );
        },
    }),
    co = M({
        __name: `TooltipArrow`,
        props: {
            width: { type: Number, required: !1, default: 10 },
            height: { type: Number, required: !1, default: 5 },
            asChild: { type: Boolean, required: !1 },
            as: { type: null, required: !1, default: `svg` },
        },
        setup(e) {
            let t = e;
            return (
                K(),
                (e, n) => (
                    O(),
                    R(
                        B(_a),
                        V(F(t)),
                        { default: E(() => [k(e.$slots, `default`)]), _: 3 },
                        16,
                    )
                )
            );
        },
    }),
    [lo, uo] = t(`TooltipProvider`),
    fo = M({
        inheritAttrs: !1,
        __name: `TooltipProvider`,
        props: {
            delayDuration: { type: Number, required: !1, default: 700 },
            skipDelayDuration: { type: Number, required: !1, default: 300 },
            disableHoverableContent: {
                type: Boolean,
                required: !1,
                default: !1,
            },
            disableClosingTrigger: { type: Boolean, required: !1 },
            disabled: { type: Boolean, required: !1 },
            ignoreNonKeyboardFocus: {
                type: Boolean,
                required: !1,
                default: !1,
            },
            content: { type: Object, required: !1 },
        },
        setup(e) {
            let {
                delayDuration: t,
                skipDelayDuration: n,
                disableHoverableContent: r,
                disableClosingTrigger: i,
                ignoreNonKeyboardFocus: a,
                disabled: o,
                content: s,
            } = le(e);
            K();
            let c = z(!0),
                l = z(!1),
                { start: u, stop: d } = Te(
                    () => {
                        c.value = !0;
                    },
                    n,
                    { immediate: !1 },
                );
            return (
                uo({
                    isOpenDelayed: c,
                    delayDuration: t,
                    onOpen() {
                        (d(), (c.value = !1));
                    },
                    onClose() {
                        u();
                    },
                    isPointerInTransitRef: l,
                    disableHoverableContent: r,
                    disableClosingTrigger: i,
                    disabled: o,
                    ignoreNonKeyboardFocus: a,
                    content: s,
                }),
                (e, t) => k(e.$slots, `default`)
            );
        },
    }),
    po = `tooltip.open`,
    [mo, ho] = t(`TooltipRoot`),
    go = M({
        __name: `TooltipRoot`,
        props: {
            defaultOpen: { type: Boolean, required: !1, default: !1 },
            open: { type: Boolean, required: !1, default: void 0 },
            delayDuration: { type: Number, required: !1, default: void 0 },
            disableHoverableContent: {
                type: Boolean,
                required: !1,
                default: void 0,
            },
            disableClosingTrigger: {
                type: Boolean,
                required: !1,
                default: void 0,
            },
            disabled: { type: Boolean, required: !1, default: void 0 },
            ignoreNonKeyboardFocus: {
                type: Boolean,
                required: !1,
                default: void 0,
            },
        },
        emits: [`update:open`],
        setup(e, { emit: t }) {
            let n = e,
                r = t;
            K();
            let i = lo(),
                a = h(
                    () =>
                        n.disableHoverableContent ??
                        i.disableHoverableContent.value,
                ),
                o = h(
                    () =>
                        n.disableClosingTrigger ??
                        i.disableClosingTrigger.value,
                ),
                s = h(() => n.disabled ?? i.disabled.value),
                c = h(() => n.delayDuration ?? i.delayDuration.value),
                l = h(
                    () =>
                        n.ignoreNonKeyboardFocus ??
                        i.ignoreNonKeyboardFocus.value,
                ),
                u = De(n, `open`, r, {
                    defaultValue: n.defaultOpen,
                    passive: n.open === void 0,
                });
            j(u, (e) => {
                i.onClose &&
                    (e
                        ? (i.onOpen(),
                          document.dispatchEvent(new CustomEvent(po)))
                        : i.onClose());
            });
            let d = z(!1),
                f = z(),
                p = h(() =>
                    u.value
                        ? d.value
                            ? `delayed-open`
                            : `instant-open`
                        : `closed`,
                ),
                { start: m, stop: g } = Te(
                    () => {
                        ((d.value = !0), (u.value = !0));
                    },
                    c,
                    { immediate: !1 },
                );
            function _() {
                (g(), (d.value = !1), (u.value = !0));
            }
            function v() {
                (g(), (u.value = !1));
            }
            function y() {
                m();
            }
            return (
                ho({
                    contentId: ``,
                    open: u,
                    stateAttribute: p,
                    trigger: f,
                    onTriggerChange(e) {
                        f.value = e;
                    },
                    onTriggerEnter() {
                        i.isOpenDelayed.value ? y() : _();
                    },
                    onTriggerLeave() {
                        a.value ? v() : g();
                    },
                    onOpen: _,
                    onClose: v,
                    disableHoverableContent: a,
                    disableClosingTrigger: o,
                    disabled: s,
                    ignoreNonKeyboardFocus: l,
                }),
                (e, t) => (
                    O(),
                    R(B(tr), null, {
                        default: E(() => [
                            k(e.$slots, `default`, { open: B(u) }),
                        ]),
                        _: 3,
                    })
                )
            );
        },
    }),
    _o = M({
        __name: `TooltipContentImpl`,
        props: {
            ariaLabel: { type: String, required: !1 },
            asChild: { type: Boolean, required: !1, default: void 0 },
            as: { type: null, required: !1 },
            side: { type: null, required: !1 },
            sideOffset: { type: Number, required: !1 },
            align: { type: null, required: !1 },
            alignOffset: { type: Number, required: !1 },
            avoidCollisions: { type: Boolean, required: !1, default: void 0 },
            collisionBoundary: { type: null, required: !1 },
            collisionPadding: { type: [Number, Object], required: !1 },
            arrowPadding: { type: Number, required: !1 },
            sticky: { type: String, required: !1 },
            hideWhenDetached: { type: Boolean, required: !1, default: void 0 },
            positionStrategy: { type: String, required: !1 },
            updatePositionStrategy: { type: String, required: !1 },
        },
        emits: [`escapeKeyDown`, `pointerDownOutside`],
        setup(e, { emit: t }) {
            let n = e,
                r = t,
                i = mo(),
                a = lo(),
                { forwardRef: o, currentElement: s } = K(),
                c = h(() => n.ariaLabel || s.value?.textContent),
                l = h(() => {
                    let { ariaLabel: e, ...t } = n;
                    return gt(t, a.content.value ?? {}, {
                        side: `top`,
                        sideOffset: 0,
                        align: `center`,
                        avoidCollisions: !0,
                        collisionBoundary: [],
                        collisionPadding: 0,
                        arrowPadding: 0,
                        sticky: `partial`,
                        hideWhenDetached: !1,
                    });
                });
            return (
                S(() => {
                    (Me(
                        window,
                        `scroll`,
                        (e) => {
                            e.target?.contains(i.trigger.value) && i.onClose();
                        },
                        { capture: !0 },
                    ),
                        Me(document, po, i.onClose));
                }),
                (e, t) => (
                    O(),
                    R(
                        B(on),
                        {
                            'as-child': ``,
                            'disable-outside-pointer-events': !1,
                            onEscapeKeyDown: (t[0] ||= (e) =>
                                r(`escapeKeyDown`, e)),
                            onPointerDownOutside: (t[1] ||= (e) => {
                                (B(i).disableClosingTrigger.value &&
                                    B(i).trigger.value?.contains(e.target) &&
                                    e.preventDefault(),
                                    r(`pointerDownOutside`, e));
                            }),
                            onFocusOutside: (t[2] ||= fe(() => {}, [
                                `prevent`,
                            ])),
                            onDismiss: (t[3] ||= (e) => B(i).onClose()),
                        },
                        {
                            default: E(() => [
                                I(
                                    B(ha),
                                    N(
                                        {
                                            ref: B(o),
                                            'data-state':
                                                B(i).stateAttribute.value,
                                        },
                                        { ...e.$attrs, ...l.value },
                                        {
                                            style: {
                                                '--reka-tooltip-content-transform-origin': `var(--reka-popper-transform-origin)`,
                                                '--reka-tooltip-content-available-width': `var(--reka-popper-available-width)`,
                                                '--reka-tooltip-content-available-height': `var(--reka-popper-available-height)`,
                                                '--reka-tooltip-trigger-width': `var(--reka-popper-anchor-width)`,
                                                '--reka-tooltip-trigger-height': `var(--reka-popper-anchor-height)`,
                                            },
                                        },
                                    ),
                                    {
                                        default: E(() => [
                                            k(e.$slots, `default`),
                                            I(
                                                B(Gn),
                                                {
                                                    id: B(i).contentId,
                                                    role: `tooltip`,
                                                },
                                                {
                                                    default: E(() => [
                                                        he(P(c.value), 1),
                                                    ]),
                                                    _: 1,
                                                },
                                                8,
                                                [`id`],
                                            ),
                                        ]),
                                        _: 3,
                                    },
                                    16,
                                    [`data-state`],
                                ),
                            ]),
                            _: 3,
                        },
                    )
                )
            );
        },
    }),
    vo = M({
        __name: `TooltipContentHoverable`,
        props: {
            ariaLabel: { type: String, required: !1 },
            asChild: { type: Boolean, required: !1 },
            as: { type: null, required: !1 },
            side: { type: null, required: !1 },
            sideOffset: { type: Number, required: !1 },
            align: { type: null, required: !1 },
            alignOffset: { type: Number, required: !1 },
            avoidCollisions: { type: Boolean, required: !1 },
            collisionBoundary: { type: null, required: !1 },
            collisionPadding: { type: [Number, Object], required: !1 },
            arrowPadding: { type: Number, required: !1 },
            sticky: { type: String, required: !1 },
            hideWhenDetached: { type: Boolean, required: !1 },
            positionStrategy: { type: String, required: !1 },
            updatePositionStrategy: { type: String, required: !1 },
        },
        setup(e) {
            let t = n(e),
                { forwardRef: r, currentElement: i } = K(),
                { trigger: a, onClose: o } = mo(),
                s = lo(),
                { isPointerInTransit: c, onPointerExit: l } = Et(a, i);
            return (
                (s.isPointerInTransitRef = c),
                l(() => {
                    o();
                }),
                Me(i, `pointermove`, (e) => {
                    let t = i.value;
                    t &&
                        e.pointerType !== `touch` &&
                        t.ownerDocument
                            .elementsFromPoint?.(e.clientX, e.clientY)
                            .some((e) => {
                                if (t.contains(e)) return !1;
                                let n = e.closest(`[data-grace-area-trigger]`);
                                return !!n && n !== a.value;
                            }) &&
                        o();
                }),
                (e, n) => (
                    O(),
                    R(
                        _o,
                        N({ ref: B(r) }, B(t)),
                        { default: E(() => [k(e.$slots, `default`)]), _: 3 },
                        16,
                    )
                )
            );
        },
    }),
    yo = M({
        __name: `TooltipContent`,
        props: {
            forceMount: { type: Boolean, required: !1 },
            ariaLabel: { type: String, required: !1 },
            asChild: { type: Boolean, required: !1 },
            as: { type: null, required: !1 },
            side: { type: null, required: !1 },
            sideOffset: { type: Number, required: !1 },
            align: { type: null, required: !1 },
            alignOffset: { type: Number, required: !1 },
            avoidCollisions: { type: Boolean, required: !1 },
            collisionBoundary: { type: null, required: !1 },
            collisionPadding: { type: [Number, Object], required: !1 },
            arrowPadding: { type: Number, required: !1 },
            sticky: { type: String, required: !1 },
            hideWhenDetached: { type: Boolean, required: !1 },
            positionStrategy: { type: String, required: !1 },
            updatePositionStrategy: { type: String, required: !1 },
        },
        emits: [`escapeKeyDown`, `pointerDownOutside`],
        setup(e, { emit: t }) {
            let n = e,
                r = t,
                i = mo(),
                o = a(n, r),
                { forwardRef: l } = K();
            return (t, n) => (
                O(),
                R(
                    B(s),
                    { present: e.forceMount || B(i).open.value },
                    {
                        default: E(() => [
                            (O(),
                            R(
                                c(B(i).disableHoverableContent.value ? _o : vo),
                                N({ ref: B(l) }, B(o)),
                                {
                                    default: E(() => [k(t.$slots, `default`)]),
                                    _: 3,
                                },
                                16,
                            )),
                        ]),
                        _: 3,
                    },
                    8,
                    [`present`],
                )
            );
        },
    }),
    bo = M({
        __name: `TooltipPortal`,
        props: {
            to: { type: null, required: !1 },
            disabled: { type: Boolean, required: !1 },
            defer: { type: Boolean, required: !1 },
            forceMount: { type: Boolean, required: !1 },
        },
        setup(e) {
            let t = e;
            return (e, n) => (
                O(),
                R(
                    B(Bn),
                    V(F(t)),
                    { default: E(() => [k(e.$slots, `default`)]), _: 3 },
                    16,
                )
            );
        },
    }),
    xo = M({
        __name: `TooltipTrigger`,
        props: {
            reference: { type: null, required: !1 },
            asChild: { type: Boolean, required: !1 },
            as: { type: null, required: !1, default: `button` },
        },
        setup(e) {
            let t = e,
                n = mo(),
                i = lo();
            n.contentId ||= r(void 0, `reka-tooltip-content`);
            let { forwardRef: a, currentElement: o } = K(),
                s = z(!1),
                c = z(!1),
                l = h(() =>
                    n.disabled.value
                        ? {}
                        : {
                              click: _,
                              focus: m,
                              pointermove: f,
                              pointerleave: p,
                              pointerdown: d,
                              blur: g,
                          },
                );
            j(
                o,
                (e) => {
                    n.onTriggerChange(e);
                },
                { immediate: !0 },
            );
            function u() {
                setTimeout(() => {
                    s.value = !1;
                }, 1);
            }
            function d() {
                (n.open && !n.disableClosingTrigger.value && n.onClose(),
                    (s.value = !0),
                    document.addEventListener(`pointerup`, u, { once: !0 }));
            }
            function f(e) {
                e.pointerType !== `touch` &&
                    !c.value &&
                    !i.isPointerInTransitRef.value &&
                    (n.onTriggerEnter(), (c.value = !0));
            }
            function p() {
                (n.onTriggerLeave(), (c.value = !1));
            }
            function m(e) {
                s.value ||
                    ((!n.ignoreNonKeyboardFocus.value ||
                        e.target.matches?.(`:focus-visible`)) &&
                        n.onOpen());
            }
            function g() {
                n.onClose();
            }
            function _() {
                n.disableClosingTrigger.value || n.onClose();
            }
            return (r, i) => (
                O(),
                R(
                    B(nr),
                    { 'as-child': ``, reference: e.reference ?? B(o) },
                    {
                        default: E(() => [
                            I(
                                B(G),
                                N(
                                    {
                                        ref: B(a),
                                        'aria-describedby': B(n).open.value
                                            ? B(n).contentId
                                            : void 0,
                                        'data-state': B(n).stateAttribute.value,
                                        as: e.as,
                                        'as-child': t.asChild,
                                        'data-grace-area-trigger': ``,
                                    },
                                    pe(l.value),
                                ),
                                {
                                    default: E(() => [k(r.$slots, `default`)]),
                                    _: 3,
                                },
                                16,
                                [
                                    `aria-describedby`,
                                    `data-state`,
                                    `as`,
                                    `as-child`,
                                ],
                            ),
                        ]),
                        _: 3,
                    },
                    8,
                    [`reference`],
                )
            );
        },
    }),
    So = M({
        __name: `Sheet`,
        props: {
            open: { type: Boolean },
            defaultOpen: { type: Boolean },
            modal: { type: Boolean },
            unmountOnHide: { type: Boolean },
        },
        emits: [`update:open`],
        setup(e, { emit: t }) {
            let n = a(e, t);
            return (e, t) => (
                O(),
                R(
                    B(Xt),
                    N({ 'data-slot': `sheet` }, B(n)),
                    {
                        default: E((t) => [k(e.$slots, `default`, V(F(t)))]),
                        _: 3,
                    },
                    16,
                )
            );
        },
    }),
    Co = q({
        name: `book-open`,
        size: 24,
        node: [
            [`path`, { d: `M12 5v16`, key: `1f6ucr` }],
            [
                `path`,
                {
                    d: `M20.001 19A2 2 0 0022 17V5a2 2 0 00-1.999-2L16 3.002A5 5 0 0012 5a5 5 0 00-4-2H4a2 2 0 00-2 2v12a2 2 0 001.999 2H8a5 5 0 014 2 5 5 0 014-2z`,
                    key: `1fyvmf`,
                },
            ],
        ],
    }),
    wo = q({
        name: `chevron-right`,
        size: 24,
        node: [[`path`, { d: `m9 18 6-6-6-6`, key: `mthhwq` }]],
    }),
    To = q({
        name: `chevrons-up-down`,
        size: 24,
        node: [
            [`path`, { d: `m7 15 5 5 5-5`, key: `1hf1tw` }],
            [`path`, { d: `m7 9 5-5 5 5`, key: `sgt6xg` }],
        ],
    }),
    Eo = q({
        name: `circle-check`,
        size: 24,
        node: [
            [`circle`, { cx: `12`, cy: `12`, r: `10`, key: `1mglay` }],
            [`path`, { d: `m16 9-5.5 5.5L8 12`, key: `xofnsj` }],
        ],
        aliases: [`check-circle-2`],
    }),
    Do = q({
        name: `file-text`,
        size: 24,
        node: [
            [
                `path`,
                {
                    d: `M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z`,
                    key: `1oefj6`,
                },
            ],
            [`path`, { d: `M14 2v5a1 1 0 0 0 1 1h5`, key: `wfsgrz` }],
            [`path`, { d: `M10 9H8`, key: `b1mrlr` }],
            [`path`, { d: `M16 13H8`, key: `t4e002` }],
            [`path`, { d: `M16 17H8`, key: `z1uh3a` }],
        ],
    }),
    Oo = q({
        name: `folder-git-2`,
        size: 24,
        node: [
            [`path`, { d: `M18 19a5 5 0 0 1-5-5v8`, key: `sz5oeg` }],
            [
                `path`,
                {
                    d: `M9 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v5`,
                    key: `1w6njk`,
                },
            ],
            [`circle`, { cx: `13`, cy: `12`, r: `2`, key: `1j92g6` }],
            [`circle`, { cx: `20`, cy: `19`, r: `2`, key: `1obnsp` }],
        ],
    }),
    ko = q({
        name: `info`,
        size: 24,
        node: [
            [`circle`, { cx: `12`, cy: `12`, r: `10`, key: `1mglay` }],
            [`path`, { d: `M12 16v-4`, key: `1dtifu` }],
            [`path`, { d: `M12 8h.01`, key: `e9boi3` }],
        ],
    }),
    Ao = q({
        name: `layout-grid`,
        size: 24,
        node: [
            [
                `rect`,
                {
                    width: `7`,
                    height: `7`,
                    x: `3`,
                    y: `3`,
                    rx: `1`,
                    key: `1g98yp`,
                },
            ],
            [
                `rect`,
                {
                    width: `7`,
                    height: `7`,
                    x: `14`,
                    y: `3`,
                    rx: `1`,
                    key: `6d4xhi`,
                },
            ],
            [
                `rect`,
                {
                    width: `7`,
                    height: `7`,
                    x: `14`,
                    y: `14`,
                    rx: `1`,
                    key: `nxv5o0`,
                },
            ],
            [
                `rect`,
                {
                    width: `7`,
                    height: `7`,
                    x: `3`,
                    y: `14`,
                    rx: `1`,
                    key: `1bb6yr`,
                },
            ],
        ],
    }),
    jo = q({
        name: `loader-circle`,
        size: 24,
        node: [[`path`, { d: `M21 12a9 9 0 1 1-6.219-8.56`, key: `13zald` }]],
        aliases: [`loader-2`],
    }),
    Mo = q({
        name: `log-out`,
        size: 24,
        node: [
            [`path`, { d: `m16 17 5-5-5-5`, key: `1bji2h` }],
            [`path`, { d: `M21 12H9`, key: `dn1m92` }],
            [
                `path`,
                { d: `M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4`, key: `1uf3rs` },
            ],
        ],
    }),
    No = q({
        name: `mail`,
        size: 24,
        node: [
            [
                `path`,
                { d: `m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7`, key: `132q7q` },
            ],
            [
                `rect`,
                {
                    x: `2`,
                    y: `4`,
                    width: `20`,
                    height: `16`,
                    rx: `2`,
                    key: `izxlao`,
                },
            ],
        ],
    }),
    Po = q({
        name: `octagon-x`,
        size: 24,
        node: [
            [`path`, { d: `m15 9-6 6`, key: `1uzhvr` }],
            [
                `path`,
                {
                    d: `M2.586 16.726A2 2 0 0 1 2 15.312V8.688a2 2 0 0 1 .586-1.414l4.688-4.688A2 2 0 0 1 8.688 2h6.624a2 2 0 0 1 1.414.586l4.688 4.688A2 2 0 0 1 22 8.688v6.624a2 2 0 0 1-.586 1.414l-4.688 4.688a2 2 0 0 1-1.414.586H8.688a2 2 0 0 1-1.414-.586z`,
                    key: `2d38gg`,
                },
            ],
            [`path`, { d: `m9 9 6 6`, key: `z0biqf` }],
        ],
        aliases: [`x-octagon`],
    }),
    Fo = q({
        name: `panel-left-close`,
        size: 24,
        node: [
            [
                `rect`,
                {
                    width: `18`,
                    height: `18`,
                    x: `3`,
                    y: `3`,
                    rx: `2`,
                    key: `afitv7`,
                },
            ],
            [`path`, { d: `M9 3v18`, key: `fh3hqa` }],
            [`path`, { d: `m16 15-3-3 3-3`, key: `14y99z` }],
        ],
        aliases: [`sidebar-close`],
    }),
    Io = q({
        name: `panel-left-open`,
        size: 24,
        node: [
            [
                `rect`,
                {
                    width: `18`,
                    height: `18`,
                    x: `3`,
                    y: `3`,
                    rx: `2`,
                    key: `afitv7`,
                },
            ],
            [`path`, { d: `M9 3v18`, key: `fh3hqa` }],
            [`path`, { d: `m14 9 3 3-3 3`, key: `8010ee` }],
        ],
        aliases: [`sidebar-open`],
    }),
    Lo = q({
        name: `settings`,
        size: 24,
        node: [
            [
                `path`,
                {
                    d: `M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915`,
                    key: `1i5ecw`,
                },
            ],
            [`circle`, { cx: `12`, cy: `12`, r: `3`, key: `1v7zrd` }],
        ],
    }),
    Ro = q({
        name: `triangle-exclamation-point`,
        size: 24,
        node: [
            [
                `path`,
                {
                    d: `m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3`,
                    key: `wmoenq`,
                },
            ],
            [`path`, { d: `M12 9v4`, key: `juzpu7` }],
            [`path`, { d: `M12 17h.01`, key: `p32p05` }],
        ],
        aliases: [`alert-triangle`, `triangle-alert`],
    }),
    zo = q({
        name: `x`,
        size: 24,
        node: [
            [`path`, { d: `M18 6 6 18`, key: `1bl5f8` }],
            [`path`, { d: `m6 6 12 12`, key: `d8bk6v` }],
        ],
    }),
    Bo = M({
        __name: `SheetOverlay`,
        props: {
            forceMount: { type: Boolean },
            asChild: { type: Boolean },
            as: {},
            class: { type: [Boolean, null, String, Object, Array] },
        },
        setup(e) {
            let t = e,
                n = He(t, `class`);
            return (e, r) => (
                O(),
                R(
                    B(zn),
                    N(
                        {
                            'data-slot': `sheet-overlay`,
                            class: B(W)(
                                `data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 fixed inset-0 z-50 bg-black/80`,
                                t.class,
                            ),
                        },
                        B(n),
                    ),
                    { default: E(() => [k(e.$slots, `default`)]), _: 3 },
                    16,
                    [`class`],
                )
            );
        },
    }),
    Vo = M({
        inheritAttrs: !1,
        __name: `SheetContent`,
        props: {
            class: { type: [Boolean, null, String, Object, Array] },
            side: { default: `right` },
            forceMount: { type: Boolean },
            disableOutsidePointerEvents: { type: Boolean },
            asChild: { type: Boolean },
            as: {},
        },
        emits: [
            `escapeKeyDown`,
            `pointerDownOutside`,
            `focusOutside`,
            `interactOutside`,
            `openAutoFocus`,
            `closeAutoFocus`,
        ],
        setup(e, { emit: t }) {
            let n = e,
                r = t,
                i = He(n, `class`, `side`),
                o = a(i, r);
            return (t, r) => (
                O(),
                R(B(Vn), null, {
                    default: E(() => [
                        I(Bo),
                        I(
                            B(In),
                            N(
                                {
                                    'data-slot': `sheet-content`,
                                    class: B(W)(
                                        `bg-background data-[state=open]:animate-in data-[state=closed]:animate-out fixed z-50 flex flex-col gap-4 shadow-lg transition ease-in-out data-[state=closed]:duration-300 data-[state=open]:duration-500`,
                                        e.side === `right` &&
                                            `data-[state=closed]:slide-out-to-right data-[state=open]:slide-in-from-right inset-y-0 right-0 h-full w-3/4 border-l sm:max-w-sm`,
                                        e.side === `left` &&
                                            `data-[state=closed]:slide-out-to-left data-[state=open]:slide-in-from-left inset-y-0 left-0 h-full w-3/4 border-r sm:max-w-sm`,
                                        e.side === `top` &&
                                            `data-[state=closed]:slide-out-to-top data-[state=open]:slide-in-from-top inset-x-0 top-0 h-auto border-b`,
                                        e.side === `bottom` &&
                                            `data-[state=closed]:slide-out-to-bottom data-[state=open]:slide-in-from-bottom inset-x-0 bottom-0 h-auto border-t`,
                                        n.class,
                                    ),
                                },
                                { ...t.$attrs, ...B(o) },
                            ),
                            {
                                default: E(() => [
                                    k(t.$slots, `default`),
                                    I(
                                        B(Zt),
                                        {
                                            class: `ring-offset-background focus:ring-ring data-[state=open]:bg-secondary absolute top-4 right-4 rounded-xs opacity-70 transition-opacity hover:opacity-100 focus:ring-2 focus:ring-offset-2 focus:outline-hidden disabled:pointer-events-none`,
                                        },
                                        {
                                            default: E(() => [
                                                I(B(zo), { class: `size-4` }),
                                                (r[0] ||= b(
                                                    `span`,
                                                    { class: `sr-only` },
                                                    `Close`,
                                                    -1,
                                                )),
                                            ]),
                                            _: 1,
                                        },
                                    ),
                                ]),
                                _: 3,
                            },
                            16,
                            [`class`],
                        ),
                    ]),
                    _: 3,
                })
            );
        },
    }),
    Ho = M({
        __name: `SheetDescription`,
        props: {
            asChild: { type: Boolean },
            as: {},
            class: { type: [Boolean, null, String, Object, Array] },
        },
        setup(e) {
            let t = e,
                n = He(t, `class`);
            return (e, r) => (
                O(),
                R(
                    B(Ln),
                    N(
                        {
                            'data-slot': `sheet-description`,
                            class: B(W)(
                                `text-muted-foreground text-sm`,
                                t.class,
                            ),
                        },
                        B(n),
                    ),
                    { default: E(() => [k(e.$slots, `default`)]), _: 3 },
                    16,
                    [`class`],
                )
            );
        },
    }),
    Uo = M({
        __name: `SheetHeader`,
        props: { class: { type: [Boolean, null, String, Object, Array] } },
        setup(e) {
            let t = e;
            return (e, n) => (
                O(),
                A(
                    `div`,
                    {
                        'data-slot': `sheet-header`,
                        class: L(B(W)(`flex flex-col gap-1.5 p-4`, t.class)),
                    },
                    [k(e.$slots, `default`)],
                    2,
                )
            );
        },
    }),
    Wo = M({
        __name: `SheetTitle`,
        props: {
            asChild: { type: Boolean },
            as: {},
            class: { type: [Boolean, null, String, Object, Array] },
        },
        setup(e) {
            let t = e,
                n = He(t, `class`);
            return (e, r) => (
                O(),
                R(
                    B(Hn),
                    N(
                        {
                            'data-slot': `sheet-title`,
                            class: B(W)(
                                `text-foreground font-semibold`,
                                t.class,
                            ),
                        },
                        B(n),
                    ),
                    { default: E(() => [k(e.$slots, `default`)]), _: 3 },
                    16,
                    [`class`],
                )
            );
        },
    }),
    Go = `sidebar_state`,
    Ko = 604800,
    qo = `16rem`,
    Jo = `18rem`,
    Yo = `3rem`,
    [Xo, Zo] = t(`Sidebar`),
    Qo = { class: `flex h-full w-full flex-col` },
    $o = [`data-state`, `data-collapsible`, `data-variant`, `data-side`],
    es = {
        'data-sidebar': `sidebar`,
        class: `bg-sidebar group-data-[variant=floating]:border-sidebar-border flex h-full w-full flex-col group-data-[variant=floating]:rounded-lg group-data-[variant=floating]:border group-data-[variant=floating]:shadow-sm`,
    },
    ts = M({
        inheritAttrs: !1,
        __name: `Sidebar`,
        props: {
            side: { default: `left` },
            variant: { default: `sidebar` },
            collapsible: { default: `offcanvas` },
            class: { type: [Boolean, null, String, Object, Array] },
        },
        setup(e) {
            let t = e,
                {
                    isMobile: n,
                    state: r,
                    openMobile: i,
                    setOpenMobile: a,
                } = Xo();
            return (o, s) =>
                e.collapsible === `none`
                    ? (O(),
                      A(
                          `div`,
                          N(
                              {
                                  key: 0,
                                  'data-slot': `sidebar`,
                                  class: B(W)(
                                      `bg-sidebar text-sidebar-foreground flex h-full w-(--sidebar-width) flex-col`,
                                      t.class,
                                  ),
                              },
                              o.$attrs,
                          ),
                          [k(o.$slots, `default`)],
                          16,
                      ))
                    : B(n)
                      ? (O(),
                        R(
                            B(So),
                            N({ key: 1, open: B(i) }, o.$attrs, {
                                'onUpdate:open': B(a),
                            }),
                            {
                                default: E(() => [
                                    I(
                                        B(Vo),
                                        {
                                            'data-sidebar': `sidebar`,
                                            'data-slot': `sidebar`,
                                            'data-mobile': `true`,
                                            side: e.side,
                                            class: `bg-sidebar text-sidebar-foreground w-(--sidebar-width) p-0 [&>button]:hidden`,
                                            style: se({
                                                '--sidebar-width': B(Jo),
                                            }),
                                        },
                                        {
                                            default: E(() => [
                                                I(
                                                    Uo,
                                                    { class: `sr-only` },
                                                    {
                                                        default: E(() => [
                                                            I(Wo, null, {
                                                                default: E(
                                                                    () => [
                                                                        ...(s[0] ||=
                                                                            [
                                                                                he(
                                                                                    `Sidebar`,
                                                                                    -1,
                                                                                ),
                                                                            ]),
                                                                    ],
                                                                ),
                                                                _: 1,
                                                            }),
                                                            I(Ho, null, {
                                                                default: E(
                                                                    () => [
                                                                        ...(s[1] ||=
                                                                            [
                                                                                he(
                                                                                    `Displays the mobile sidebar.`,
                                                                                    -1,
                                                                                ),
                                                                            ]),
                                                                    ],
                                                                ),
                                                                _: 1,
                                                            }),
                                                        ]),
                                                        _: 1,
                                                    },
                                                ),
                                                b(`div`, Qo, [
                                                    k(o.$slots, `default`),
                                                ]),
                                            ]),
                                            _: 3,
                                        },
                                        8,
                                        [`side`, `style`],
                                    ),
                                ]),
                                _: 3,
                            },
                            16,
                            [`open`, `onUpdate:open`],
                        ))
                      : (O(),
                        A(
                            `div`,
                            {
                                key: 2,
                                class: `group peer text-sidebar-foreground hidden md:block`,
                                'data-slot': `sidebar`,
                                'data-state': B(r),
                                'data-collapsible':
                                    B(r) === `collapsed` ? e.collapsible : ``,
                                'data-variant': e.variant,
                                'data-side': e.side,
                            },
                            [
                                b(
                                    `div`,
                                    {
                                        class: L(
                                            B(W)(
                                                `relative w-(--sidebar-width) bg-transparent transition-[width] duration-200 ease-linear`,
                                                `group-data-[collapsible=offcanvas]:w-0`,
                                                `group-data-[side=right]:rotate-180`,
                                                e.variant === `floating` ||
                                                    e.variant === `inset`
                                                    ? `group-data-[collapsible=icon]:w-[calc(var(--sidebar-width-icon)+(--spacing(4)))]`
                                                    : `group-data-[collapsible=icon]:w-(--sidebar-width-icon)`,
                                            ),
                                        ),
                                    },
                                    null,
                                    2,
                                ),
                                b(
                                    `div`,
                                    N(
                                        {
                                            class: B(W)(
                                                `fixed inset-y-0 z-10 hidden h-svh w-(--sidebar-width) transition-[left,right,width] duration-200 ease-linear md:flex`,
                                                e.side === `left`
                                                    ? `left-0 group-data-[collapsible=offcanvas]:left-[calc(var(--sidebar-width)*-1)]`
                                                    : `right-0 group-data-[collapsible=offcanvas]:right-[calc(var(--sidebar-width)*-1)]`,
                                                e.variant === `floating` ||
                                                    e.variant === `inset`
                                                    ? `p-2 group-data-[collapsible=icon]:w-[calc(var(--sidebar-width-icon)+(--spacing(4))+2px)]`
                                                    : `group-data-[collapsible=icon]:w-(--sidebar-width-icon) group-data-[side=left]:border-r group-data-[side=right]:border-l`,
                                                t.class,
                                            ),
                                        },
                                        o.$attrs,
                                    ),
                                    [b(`div`, es, [k(o.$slots, `default`)])],
                                    16,
                                ),
                            ],
                            8,
                            $o,
                        ));
        },
    }),
    ns = M({
        __name: `SidebarContent`,
        props: { class: { type: [Boolean, null, String, Object, Array] } },
        setup(e) {
            let t = e;
            return (e, n) => (
                O(),
                A(
                    `div`,
                    {
                        'data-slot': `sidebar-content`,
                        'data-sidebar': `content`,
                        class: L(
                            B(W)(
                                `flex min-h-0 flex-1 flex-col gap-2 overflow-auto group-data-[collapsible=icon]:overflow-hidden`,
                                t.class,
                            ),
                        ),
                    },
                    [k(e.$slots, `default`)],
                    2,
                )
            );
        },
    }),
    rs = M({
        __name: `SidebarFooter`,
        props: { class: { type: [Boolean, null, String, Object, Array] } },
        setup(e) {
            let t = e;
            return (e, n) => (
                O(),
                A(
                    `div`,
                    {
                        'data-slot': `sidebar-footer`,
                        'data-sidebar': `footer`,
                        class: L(B(W)(`flex flex-col gap-2 p-2`, t.class)),
                    },
                    [k(e.$slots, `default`)],
                    2,
                )
            );
        },
    }),
    is = M({
        __name: `SidebarGroup`,
        props: { class: { type: [Boolean, null, String, Object, Array] } },
        setup(e) {
            let t = e;
            return (e, n) => (
                O(),
                A(
                    `div`,
                    {
                        'data-slot': `sidebar-group`,
                        'data-sidebar': `group`,
                        class: L(
                            B(W)(
                                `relative flex w-full min-w-0 flex-col p-2`,
                                t.class,
                            ),
                        ),
                    },
                    [k(e.$slots, `default`)],
                    2,
                )
            );
        },
    }),
    as = M({
        __name: `SidebarGroupContent`,
        props: { class: { type: [Boolean, null, String, Object, Array] } },
        setup(e) {
            let t = e;
            return (e, n) => (
                O(),
                A(
                    `div`,
                    {
                        'data-slot': `sidebar-group-content`,
                        'data-sidebar': `group-content`,
                        class: L(B(W)(`w-full text-sm`, t.class)),
                    },
                    [k(e.$slots, `default`)],
                    2,
                )
            );
        },
    }),
    os = M({
        __name: `SidebarGroupLabel`,
        props: {
            asChild: { type: Boolean },
            as: {},
            class: { type: [Boolean, null, String, Object, Array] },
        },
        setup(e) {
            let t = e;
            return (n, r) => (
                O(),
                R(
                    B(G),
                    {
                        'data-slot': `sidebar-group-label`,
                        'data-sidebar': `group-label`,
                        as: e.as,
                        'as-child': e.asChild,
                        class: L(
                            B(W)(
                                `text-sidebar-foreground/70 ring-sidebar-ring flex h-8 shrink-0 items-center rounded-md px-2 text-xs font-medium outline-hidden transition-[margin,opacity] duration-200 ease-linear focus-visible:ring-2 [&>svg]:size-4 [&>svg]:shrink-0`,
                                `group-data-[collapsible=icon]:-mt-8 group-data-[collapsible=icon]:opacity-0`,
                                t.class,
                            ),
                        ),
                    },
                    { default: E(() => [k(n.$slots, `default`)]), _: 3 },
                    8,
                    [`as`, `as-child`, `class`],
                )
            );
        },
    }),
    ss = M({
        __name: `SidebarHeader`,
        props: { class: { type: [Boolean, null, String, Object, Array] } },
        setup(e) {
            let t = e;
            return (e, n) => (
                O(),
                A(
                    `div`,
                    {
                        'data-slot': `sidebar-header`,
                        'data-sidebar': `header`,
                        class: L(B(W)(`flex flex-col gap-2 p-2`, t.class)),
                    },
                    [k(e.$slots, `default`)],
                    2,
                )
            );
        },
    }),
    cs = M({
        __name: `SidebarInset`,
        props: { class: { type: [Boolean, null, String, Object, Array] } },
        setup(e) {
            let t = e;
            return (e, n) => (
                O(),
                A(
                    `main`,
                    {
                        'data-slot': `sidebar-inset`,
                        class: L(
                            B(W)(
                                `bg-background relative flex w-full flex-1 flex-col`,
                                `md:peer-data-[variant=inset]:m-2 md:peer-data-[variant=inset]:ml-0 md:peer-data-[variant=inset]:rounded-xl md:peer-data-[variant=inset]:shadow-sm md:peer-data-[variant=inset]:peer-data-[state=collapsed]:ml-2`,
                                t.class,
                            ),
                        ),
                    },
                    [k(e.$slots, `default`)],
                    2,
                )
            );
        },
    }),
    ls = M({
        __name: `SidebarMenu`,
        props: { class: { type: [Boolean, null, String, Object, Array] } },
        setup(e) {
            let t = e;
            return (e, n) => (
                O(),
                A(
                    `ul`,
                    {
                        'data-slot': `sidebar-menu`,
                        'data-sidebar': `menu`,
                        class: L(
                            B(W)(`flex w-full min-w-0 flex-col gap-1`, t.class),
                        ),
                    },
                    [k(e.$slots, `default`)],
                    2,
                )
            );
        },
    }),
    us = M({
        __name: `Tooltip`,
        props: {
            defaultOpen: { type: Boolean },
            open: { type: Boolean },
            delayDuration: {},
            disableHoverableContent: { type: Boolean },
            disableClosingTrigger: { type: Boolean },
            disabled: { type: Boolean },
            ignoreNonKeyboardFocus: { type: Boolean },
        },
        emits: [`update:open`],
        setup(e, { emit: t }) {
            let n = a(e, t);
            return (e, t) => (
                O(),
                R(
                    B(go),
                    N({ 'data-slot': `tooltip` }, B(n)),
                    {
                        default: E((t) => [k(e.$slots, `default`, V(F(t)))]),
                        _: 3,
                    },
                    16,
                )
            );
        },
    }),
    ds = M({
        inheritAttrs: !1,
        __name: `TooltipContent`,
        props: {
            forceMount: { type: Boolean },
            ariaLabel: {},
            asChild: { type: Boolean },
            as: {},
            side: {},
            sideOffset: { default: 4 },
            align: {},
            alignOffset: {},
            avoidCollisions: { type: Boolean },
            collisionBoundary: {},
            collisionPadding: {},
            arrowPadding: {},
            sticky: {},
            hideWhenDetached: { type: Boolean },
            positionStrategy: {},
            updatePositionStrategy: {},
            class: { type: [Boolean, null, String, Object, Array] },
        },
        emits: [`escapeKeyDown`, `pointerDownOutside`],
        setup(e, { emit: t }) {
            let n = e,
                r = t,
                i = He(n, `class`),
                o = a(i, r);
            return (e, t) => (
                O(),
                R(B(bo), null, {
                    default: E(() => [
                        I(
                            B(yo),
                            N(
                                { 'data-slot': `tooltip-content` },
                                { ...B(o), ...e.$attrs },
                                {
                                    class: B(W)(
                                        `bg-foreground text-background animate-in fade-in-0 zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 z-50 w-fit rounded-md px-3 py-1.5 text-xs text-balance`,
                                        n.class,
                                    ),
                                },
                            ),
                            {
                                default: E(() => [
                                    k(e.$slots, `default`),
                                    I(B(co), {
                                        class: `bg-foreground fill-foreground z-50 size-2.5 translate-y-[calc(-50%_-_2px)] rotate-45 rounded-[2px]`,
                                    }),
                                ]),
                                _: 3,
                            },
                            16,
                            [`class`],
                        ),
                    ]),
                    _: 3,
                })
            );
        },
    }),
    fs = M({
        __name: `TooltipTrigger`,
        props: { reference: {}, asChild: { type: Boolean }, as: {} },
        setup(e) {
            let t = e;
            return (e, n) => (
                O(),
                R(
                    B(xo),
                    N({ 'data-slot': `tooltip-trigger` }, t),
                    { default: E(() => [k(e.$slots, `default`)]), _: 3 },
                    16,
                )
            );
        },
    }),
    ps = M({
        __name: `SidebarMenuButtonChild`,
        props: {
            variant: { default: `default` },
            size: { default: `default` },
            isActive: { type: Boolean },
            class: { type: [Boolean, null, String, Object, Array] },
            asChild: { type: Boolean },
            as: { default: `button` },
        },
        setup(e) {
            let t = e;
            return (n, r) => (
                O(),
                R(
                    B(G),
                    N(
                        {
                            'data-slot': `sidebar-menu-button`,
                            'data-sidebar': `menu-button`,
                            'data-size': e.size,
                            'data-active': e.isActive,
                            class: B(W)(
                                B(ys)({ variant: e.variant, size: e.size }),
                                t.class,
                            ),
                            as: e.as,
                            'as-child': e.asChild,
                        },
                        n.$attrs,
                    ),
                    { default: E(() => [k(n.$slots, `default`)]), _: 3 },
                    16,
                    [`data-size`, `data-active`, `class`, `as`, `as-child`],
                )
            );
        },
    }),
    ms = M({
        inheritAttrs: !1,
        __name: `SidebarMenuButton`,
        props: {
            variant: { default: `default` },
            size: { default: `default` },
            isActive: { type: Boolean },
            class: { type: [Boolean, null, String, Object, Array] },
            asChild: { type: Boolean },
            as: { default: `button` },
            tooltip: {},
        },
        setup(e) {
            let t = e,
                { isMobile: n, state: r } = Xo(),
                i = He(t, `tooltip`);
            return (t, a) =>
                e.tooltip
                    ? (O(),
                      R(
                          B(us),
                          { key: 1 },
                          {
                              default: E(() => [
                                  I(
                                      B(fs),
                                      { 'as-child': `` },
                                      {
                                          default: E(() => [
                                              I(
                                                  ps,
                                                  V(
                                                      F({
                                                          ...B(i),
                                                          ...t.$attrs,
                                                      }),
                                                  ),
                                                  {
                                                      default: E(() => [
                                                          k(
                                                              t.$slots,
                                                              `default`,
                                                          ),
                                                      ]),
                                                      _: 3,
                                                  },
                                                  16,
                                              ),
                                          ]),
                                          _: 3,
                                      },
                                  ),
                                  I(
                                      B(ds),
                                      {
                                          side: `right`,
                                          align: `center`,
                                          hidden: B(r) !== `collapsed` || B(n),
                                      },
                                      {
                                          default: E(() => [
                                              typeof e.tooltip == `string`
                                                  ? (O(),
                                                    A(
                                                        m,
                                                        { key: 0 },
                                                        [he(P(e.tooltip), 1)],
                                                        64,
                                                    ))
                                                  : (O(),
                                                    R(c(e.tooltip), {
                                                        key: 1,
                                                    })),
                                          ]),
                                          _: 1,
                                      },
                                      8,
                                      [`hidden`],
                                  ),
                              ]),
                              _: 3,
                          },
                      ))
                    : (O(),
                      R(
                          ps,
                          V(N({ key: 0 }, { ...B(i), ...t.$attrs })),
                          { default: E(() => [k(t.$slots, `default`)]), _: 3 },
                          16,
                      ));
        },
    }),
    hs = M({
        __name: `SidebarMenuItem`,
        props: { class: { type: [Boolean, null, String, Object, Array] } },
        setup(e) {
            let t = e;
            return (e, n) => (
                O(),
                A(
                    `li`,
                    {
                        'data-slot': `sidebar-menu-item`,
                        'data-sidebar': `menu-item`,
                        class: L(B(W)(`group/menu-item relative`, t.class)),
                    },
                    [k(e.$slots, `default`)],
                    2,
                )
            );
        },
    }),
    gs = M({
        __name: `SidebarProvider`,
        props: {
            defaultOpen: {
                type: Boolean,
                default: !Re?.cookie.includes(`${Go}=false`),
            },
            open: { type: Boolean, default: void 0 },
            class: { type: [Boolean, null, String, Object, Array] },
        },
        emits: [`update:open`],
        setup(e, { emit: t }) {
            let n = e,
                r = t,
                i = Ie(`(max-width: 768px)`),
                a = z(!1),
                o = je(n, `open`, r, {
                    defaultValue: n.defaultOpen ?? !1,
                    passive: n.open === void 0,
                });
            function s(e) {
                ((o.value = e),
                    (document.cookie = `${Go}=${o.value}; path=/; max-age=${Ko}`));
            }
            function c(e) {
                a.value = e;
            }
            function l() {
                return i.value ? c(!a.value) : s(!o.value);
            }
            return (
                Pe(`keydown`, (e) => {
                    e.key === `b` &&
                        (e.metaKey || e.ctrlKey) &&
                        (e.preventDefault(), l());
                }),
                Zo({
                    state: h(() => (o.value ? `expanded` : `collapsed`)),
                    open: o,
                    setOpen: s,
                    isMobile: i,
                    openMobile: a,
                    setOpenMobile: c,
                    toggleSidebar: l,
                }),
                (e, t) => (
                    O(),
                    R(
                        B(fo),
                        { 'delay-duration': 0 },
                        {
                            default: E(() => [
                                b(
                                    `div`,
                                    N(
                                        {
                                            'data-slot': `sidebar-wrapper`,
                                            style: {
                                                '--sidebar-width': B(qo),
                                                '--sidebar-width-icon': B(Yo),
                                            },
                                            class: B(W)(
                                                `group/sidebar-wrapper has-data-[variant=inset]:bg-sidebar flex min-h-svh w-full`,
                                                n.class,
                                            ),
                                        },
                                        e.$attrs,
                                    ),
                                    [k(e.$slots, `default`)],
                                    16,
                                ),
                            ]),
                            _: 3,
                        },
                    )
                )
            );
        },
    }),
    _s = M({
        __name: `Separator`,
        props: {
            orientation: { default: `horizontal` },
            decorative: { type: Boolean, default: !0 },
            asChild: { type: Boolean },
            as: {},
            class: { type: [Boolean, null, String, Object, Array] },
        },
        setup(e) {
            let t = e,
                n = He(t, `class`);
            return (e, r) => (
                O(),
                R(
                    B(so),
                    N({ 'data-slot': `separator` }, B(n), {
                        class: B(W)(
                            `bg-border shrink-0 data-[orientation=horizontal]:h-px data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full data-[orientation=vertical]:w-px`,
                            t.class,
                        ),
                    }),
                    null,
                    16,
                    [`class`],
                )
            );
        },
    }),
    vs = M({
        __name: `SidebarTrigger`,
        props: { class: { type: [Boolean, null, String, Object, Array] } },
        setup(e) {
            let t = e,
                { isMobile: n, state: r, toggleSidebar: i } = Xo();
            return (e, a) => (
                O(),
                R(
                    B(Ce),
                    {
                        'data-sidebar': `trigger`,
                        'data-slot': `sidebar-trigger`,
                        variant: `ghost`,
                        size: `icon`,
                        class: L(B(W)(`h-7 w-7`, t.class)),
                        onClick: B(i),
                    },
                    {
                        default: E(() => [
                            B(n) || B(r) === `collapsed`
                                ? (O(), R(B(Io), { key: 0 }))
                                : (O(), R(B(Fo), { key: 1 })),
                            (a[0] ||= b(
                                `span`,
                                { class: `sr-only` },
                                `Toggle sidebar`,
                                -1,
                            )),
                        ]),
                        _: 1,
                    },
                    8,
                    [`class`, `onClick`],
                )
            );
        },
    }),
    ys = xe(
        `peer/menu-button flex w-full items-center gap-2 overflow-hidden rounded-md p-2 text-left text-sm outline-hidden ring-sidebar-ring transition-[width,height,padding] hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-2 active:bg-sidebar-accent active:text-sidebar-accent-foreground disabled:pointer-events-none disabled:opacity-50 group-has-data-[sidebar=menu-action]/menu-item:pr-8 aria-disabled:pointer-events-none aria-disabled:opacity-50 data-[active=true]:bg-sidebar-accent data-[active=true]:font-medium data-[active=true]:text-sidebar-accent-foreground data-[state=open]:hover:bg-sidebar-accent data-[state=open]:hover:text-sidebar-accent-foreground group-data-[collapsible=icon]:size-8! group-data-[collapsible=icon]:p-2! [&>span:last-child]:truncate [&>svg]:size-4 [&>svg]:shrink-0`,
        {
            variants: {
                variant: {
                    default: `hover:bg-sidebar-accent hover:text-sidebar-accent-foreground`,
                    outline: `bg-background shadow-[0_0_0_1px_var(--sidebar-border)] hover:bg-sidebar-accent hover:text-sidebar-accent-foreground hover:shadow-[0_0_0_1px_var(--sidebar-accent)]`,
                },
                size: {
                    default: `h-8 text-sm`,
                    sm: `h-7 text-xs`,
                    lg: `h-12 text-sm group-data-[collapsible=icon]:p-0!`,
                },
            },
            defaultVariants: { variant: `default`, size: `default` },
        },
    ),
    bs = M({
        __name: `AppContent`,
        props: { variant: { default: `sidebar` }, class: {} },
        setup(e) {
            let t = e,
                n = h(() => t.class);
            return (e, r) =>
                t.variant === `sidebar`
                    ? (O(),
                      R(
                          B(cs),
                          { key: 0, class: L(n.value) },
                          { default: E(() => [k(e.$slots, `default`)]), _: 3 },
                          8,
                          [`class`],
                      ))
                    : (O(),
                      A(
                          `main`,
                          {
                              key: 1,
                              class: L([
                                  `mx-auto flex h-full w-full max-w-7xl flex-1 flex-col gap-4 rounded-xl`,
                                  n.value,
                              ]),
                          },
                          [k(e.$slots, `default`)],
                          2,
                      ));
        },
    }),
    xs = { key: 0, class: `flex min-h-screen w-full flex-col` },
    Ss = M({
        __name: `AppShell`,
        props: { variant: { default: `sidebar` } },
        setup(e) {
            let t = ae().props.sidebarOpen;
            return (n, r) =>
                e.variant === `header`
                    ? (O(), A(`div`, xs, [k(n.$slots, `default`)]))
                    : (O(),
                      R(
                          B(gs),
                          { key: 1, 'default-open': B(t) },
                          { default: E(() => [k(n.$slots, `default`)]), _: 3 },
                          8,
                          [`default-open`],
                      ));
        },
    }),
    Cs = M({
        inheritAttrs: !1,
        __name: `AppLogoIcon`,
        props: { className: { type: [Boolean, null, String, Object, Array] } },
        setup(e) {
            return (t, n) => (
                O(),
                A(
                    `svg`,
                    N(
                        {
                            xmlns: `http://www.w3.org/2000/svg`,
                            viewBox: `0 0 87.69 99.54`,
                            class: e.className,
                        },
                        t.$attrs,
                    ),
                    [
                        ...(n[0] ||= [
                            b(
                                `path`,
                                {
                                    fill: `#b11f24`,
                                    d: `M81.59,26.01c-.06-6.52-1.89-10.14-5.01-13.63L87.69,0l-34.25,1.69,25.99,2.13-5.5,6.16c-3.46-2.52-7.87-3.73-12.77-3.65-7.3.33-11.2,3.89-17.31,11.54-6.11-7.66-10.02-11.21-17.32-11.54-4.9-.08-9.31,1.13-12.77,3.65l-5.5-6.16,25.99-2.13L0,0l11.11,12.38c-3.11,3.48-4.94,7.11-5.01,13.63-.09,9.18,4.82,12.82,25.81,31.02-1.59,1.54-12.05,14.37-12.05,14.37l-9.32-8.1,8.14,14.27s14.04-16.28,15.96-18.25c3.11,2.38,7.28,9.1,7.29,11.01.01,1.9-2.59,6.84-2.59,6.84l-2.48,4.92-1.1-1.67-9.1-8.42s3.79,6.22,5.18,8.46l3.06,5.52s-1.47,4.1-5.81,5.36c-.26.05-.52.08-.76.08-.78,0-1.46-.25-2.09-.77l-.02-.02c-.35-.27-.71-.74-.97-1.28-.32-.66.19-1.42.92-1.38l5.09-.06-5.55-8.95c2.94,8.98.25,8.54.25,8.54,0,0-8.14.79-1.9,5.86,1.27,1.03,2.74,1.57,4.23,1.57.6,0,1.13-.12,1.56-.2,4.28-.8,6.99-5.65,6.99-5.65l5.28,9.16.68,1.31h2.1l.68-1.31,5.28-9.16s2.7,4.86,6.99,5.65c.43.08.96.2,1.56.2,1.5,0,2.97-.54,4.23-1.57,6.24-5.07-1.9-5.86-1.9-5.86,0,0-2.69.44.25-8.54l-5.55,8.95,5.09.06c.73-.05,1.24.71.92,1.38-.26.54-.62,1.01-.97,1.28l-.02.02c-.63.52-1.31.77-2.09.77-.24,0-.5-.03-.76-.08-4.34-1.26-5.81-5.36-5.81-5.36l3.06-5.52c1.39-2.24,5.18-8.46,5.18-8.46l-9.1,8.42-1.1,1.67-2.48-4.92s-2.6-4.93-2.59-6.84c.01-1.9,4.18-8.63,7.29-11.01,1.92,1.98,15.96,18.25,15.96,18.25l8.14-14.27-9.32,8.1s-10.47-12.84-12.05-14.37c21-18.2,25.9-21.84,25.81-31.02ZM26.58,9.13c5.7.21,9.41,4.52,17.26,12.23,7.85-7.71,11.56-12.02,17.27-12.23,4.1-.15,7.74,1.1,10.64,3.3l-27.9,31.28L15.94,12.42c2.89-2.2,6.54-3.45,10.64-3.3ZM33.93,54.9c-10.31-8.8-25.02-18.28-24.87-28.26.07-4.52,1.64-8.64,4.28-11.75l28.18,31.42-7.59,8.59ZM48.88,85.41l-5.03,8.71-5.03-8.71,5.03-10.52,5.03,10.52ZM43.85,67.07c-2.89-6.63-7.29-9.97-7.29-9.97l7.29-8.16,7.29,8.16s-4.4,3.34-7.29,9.97ZM53.76,54.9l-7.59-8.59,28.18-31.42c2.64,3.11,4.21,7.23,4.28,11.75.15,9.98-14.55,19.46-24.87,28.26Z`,
                                },
                                null,
                                -1,
                            ),
                        ]),
                    ],
                    16,
                )
            );
        },
    }),
    ws = { class: `flex aspect-square size-8 items-center justify-center` },
    Ts = { class: `ml-1 grid flex-1 text-left` },
    Es = {
        class: `truncate font-display text-lg leading-tight text-[var(--heading)]`,
    },
    Ds = M({
        __name: `AppLogo`,
        setup(e) {
            let t = ae().props.name;
            return (e, n) => (
                O(),
                A(
                    m,
                    null,
                    [
                        b(`div`, ws, [I(Cs, { class: `size-7` })]),
                        b(`div`, Ts, [b(`span`, Es, P(B(t)), 1)]),
                    ],
                    64,
                )
            );
        },
    }),
    Os = [`href`],
    ks = M({
        __name: `NavFooter`,
        props: { items: {}, class: {} },
        setup(e) {
            return (t, n) => (
                O(),
                R(
                    B(is),
                    {
                        class: L(
                            `group-data-[collapsible=icon]:p-0 ${t.$props.class || ``}`,
                        ),
                    },
                    {
                        default: E(() => [
                            I(B(as), null, {
                                default: E(() => [
                                    I(B(ls), null, {
                                        default: E(() => [
                                            (O(!0),
                                            A(
                                                m,
                                                null,
                                                ie(
                                                    e.items,
                                                    (e) => (
                                                        O(),
                                                        R(
                                                            B(hs),
                                                            { key: e.title },
                                                            {
                                                                default: E(
                                                                    () => [
                                                                        I(
                                                                            B(
                                                                                ms,
                                                                            ),
                                                                            {
                                                                                class: `text-neutral-600 hover:text-neutral-800 dark:text-neutral-300 dark:hover:text-neutral-100`,
                                                                                'as-child': ``,
                                                                            },
                                                                            {
                                                                                default:
                                                                                    E(
                                                                                        () => [
                                                                                            b(
                                                                                                `a`,
                                                                                                {
                                                                                                    href: B(
                                                                                                        be,
                                                                                                    )(
                                                                                                        e.href,
                                                                                                    ),
                                                                                                    target: `_blank`,
                                                                                                    rel: `noopener noreferrer`,
                                                                                                },
                                                                                                [
                                                                                                    (O(),
                                                                                                    R(
                                                                                                        c(
                                                                                                            e.icon,
                                                                                                        ),
                                                                                                    )),
                                                                                                    b(
                                                                                                        `span`,
                                                                                                        null,
                                                                                                        P(
                                                                                                            e.title,
                                                                                                        ),
                                                                                                        1,
                                                                                                    ),
                                                                                                ],
                                                                                                8,
                                                                                                Os,
                                                                                            ),
                                                                                        ],
                                                                                    ),
                                                                                _: 2,
                                                                            },
                                                                            1024,
                                                                        ),
                                                                    ],
                                                                ),
                                                                _: 2,
                                                            },
                                                            1024,
                                                        )
                                                    ),
                                                ),
                                                128,
                                            )),
                                        ]),
                                        _: 1,
                                    }),
                                ]),
                                _: 1,
                            }),
                        ]),
                        _: 1,
                    },
                    8,
                    [`class`],
                )
            );
        },
    }),
    As = ae(),
    js = h(
        () =>
            new URL(
                As.url,
                typeof window < `u`
                    ? window.location.origin
                    : `http://localhost`,
            ).pathname,
    );
function Ms() {
    function e(e, t, n = !1) {
        let r = t ?? js.value,
            i = be(e),
            a = (e) => (n ? r.startsWith(e) : e === r);
        if (!i.startsWith(`http`)) return a(i);
        try {
            return a(new URL(i).pathname);
        } catch {
            return !1;
        }
    }
    function t(t, n) {
        return e(t, n, !0);
    }
    function n(t, n, r = null) {
        return e(t) ? n : r;
    }
    return {
        currentUrl: x(js),
        isCurrentUrl: e,
        isCurrentOrParentUrl: t,
        whenCurrentUrl: n,
    };
}
var Ns = M({
        __name: `NavMain`,
        props: { items: {} },
        setup(e) {
            let { isCurrentUrl: t } = Ms();
            return (n, r) => (
                O(),
                R(
                    B(is),
                    { class: `px-2 py-0` },
                    {
                        default: E(() => [
                            I(B(os), null, {
                                default: E(() => [
                                    ...(r[0] ||= [he(`Platform`, -1)]),
                                ]),
                                _: 1,
                            }),
                            I(B(ls), null, {
                                default: E(() => [
                                    (O(!0),
                                    A(
                                        m,
                                        null,
                                        ie(
                                            e.items,
                                            (e) => (
                                                O(),
                                                R(
                                                    B(hs),
                                                    { key: e.title },
                                                    {
                                                        default: E(() => [
                                                            I(
                                                                B(ms),
                                                                {
                                                                    'as-child': ``,
                                                                    'is-active':
                                                                        B(t)(
                                                                            e.href,
                                                                        ),
                                                                    tooltip:
                                                                        e.title,
                                                                },
                                                                {
                                                                    default: E(
                                                                        () => [
                                                                            I(
                                                                                B(
                                                                                    de,
                                                                                ),
                                                                                {
                                                                                    href: e.href,
                                                                                },
                                                                                {
                                                                                    default:
                                                                                        E(
                                                                                            () => [
                                                                                                (O(),
                                                                                                R(
                                                                                                    c(
                                                                                                        e.icon,
                                                                                                    ),
                                                                                                )),
                                                                                                b(
                                                                                                    `span`,
                                                                                                    null,
                                                                                                    P(
                                                                                                        e.title,
                                                                                                    ),
                                                                                                    1,
                                                                                                ),
                                                                                            ],
                                                                                        ),
                                                                                    _: 2,
                                                                                },
                                                                                1032,
                                                                                [
                                                                                    `href`,
                                                                                ],
                                                                            ),
                                                                        ],
                                                                    ),
                                                                    _: 2,
                                                                },
                                                                1032,
                                                                [
                                                                    `is-active`,
                                                                    `tooltip`,
                                                                ],
                                                            ),
                                                        ]),
                                                        _: 2,
                                                    },
                                                    1024,
                                                )
                                            ),
                                        ),
                                        128,
                                    )),
                                ]),
                                _: 1,
                            }),
                        ]),
                        _: 1,
                    },
                )
            );
        },
    }),
    Ps = M({
        __name: `DropdownMenu`,
        props: {
            defaultOpen: { type: Boolean },
            open: { type: Boolean },
            dir: {},
            modal: { type: Boolean },
        },
        emits: [`update:open`],
        setup(e, { emit: t }) {
            let n = a(e, t);
            return (e, t) => (
                O(),
                R(
                    B(Qa),
                    N({ 'data-slot': `dropdown-menu` }, B(n)),
                    {
                        default: E((t) => [k(e.$slots, `default`, V(F(t)))]),
                        _: 3,
                    },
                    16,
                )
            );
        },
    }),
    Fs = M({
        inheritAttrs: !1,
        __name: `DropdownMenuContent`,
        props: {
            forceMount: { type: Boolean },
            loop: { type: Boolean },
            memoDependencies: {},
            side: {},
            sideOffset: { default: 4 },
            sideFlip: { type: Boolean },
            align: {},
            alignOffset: {},
            alignFlip: { type: Boolean },
            avoidCollisions: { type: Boolean },
            collisionBoundary: {},
            collisionPadding: {},
            arrowPadding: {},
            hideShiftedArrow: { type: Boolean },
            sticky: {},
            hideWhenDetached: { type: Boolean },
            positionStrategy: {},
            updatePositionStrategy: {},
            disableUpdateOnLayoutShift: { type: Boolean },
            prioritizePosition: { type: Boolean },
            reference: {},
            asChild: { type: Boolean },
            as: {},
            class: { type: [Boolean, null, String, Object, Array] },
        },
        emits: [
            `escapeKeyDown`,
            `pointerDownOutside`,
            `focusOutside`,
            `interactOutside`,
            `openAutoFocus`,
            `closeAutoFocus`,
        ],
        setup(e, { emit: t }) {
            let n = e,
                r = t,
                i = He(n, `class`),
                o = a(i, r);
            return (e, t) => (
                O(),
                R(B(ro), null, {
                    default: E(() => [
                        I(
                            B($a),
                            N(
                                { 'data-slot': `dropdown-menu-content` },
                                { ...e.$attrs, ...B(o) },
                                {
                                    class: B(W)(
                                        `bg-popover text-popover-foreground data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 z-50 max-h-(--reka-dropdown-menu-content-available-height) min-w-[8rem] origin-(--reka-dropdown-menu-content-transform-origin) overflow-x-hidden overflow-y-auto rounded-md border p-1 shadow-md`,
                                        n.class,
                                    ),
                                },
                            ),
                            {
                                default: E(() => [k(e.$slots, `default`)]),
                                _: 3,
                            },
                            16,
                            [`class`],
                        ),
                    ]),
                    _: 3,
                })
            );
        },
    }),
    Is = M({
        __name: `DropdownMenuGroup`,
        props: { asChild: { type: Boolean }, as: {} },
        setup(e) {
            let t = e;
            return (e, n) => (
                O(),
                R(
                    B(eo),
                    N({ 'data-slot': `dropdown-menu-group` }, t),
                    { default: E(() => [k(e.$slots, `default`)]), _: 3 },
                    16,
                )
            );
        },
    }),
    Ls = M({
        __name: `DropdownMenuItem`,
        props: {
            disabled: { type: Boolean },
            textValue: {},
            asChild: { type: Boolean },
            as: {},
            class: { type: [Boolean, null, String, Object, Array] },
            inset: { type: Boolean },
            variant: { default: `default` },
        },
        setup(e) {
            let t = e,
                r = He(t, `inset`, `variant`, `class`),
                i = n(r);
            return (n, r) => (
                O(),
                R(
                    B(to),
                    N(
                        {
                            'data-slot': `dropdown-menu-item`,
                            'data-inset': e.inset ? `` : void 0,
                            'data-variant': e.variant,
                        },
                        B(i),
                        {
                            class: B(W)(
                                `focus:bg-accent focus:text-accent-foreground data-[variant=destructive]:text-destructive data-[variant=destructive]:focus:bg-destructive/10 dark:data-[variant=destructive]:focus:bg-destructive/20 data-[variant=destructive]:focus:text-destructive data-[variant=destructive]:*:[svg]:!text-destructive [&_svg:not([class*='text-'])]:text-muted-foreground relative flex cursor-default items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-hidden select-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50 data-[inset]:pl-8 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4`,
                                t.class,
                            ),
                        },
                    ),
                    { default: E(() => [k(n.$slots, `default`)]), _: 3 },
                    16,
                    [`data-inset`, `data-variant`, `class`],
                )
            );
        },
    }),
    Rs = M({
        __name: `DropdownMenuLabel`,
        props: {
            asChild: { type: Boolean },
            as: {},
            class: { type: [Boolean, null, String, Object, Array] },
            inset: { type: Boolean },
        },
        setup(e) {
            let t = e,
                r = He(t, `class`, `inset`),
                i = n(r);
            return (n, r) => (
                O(),
                R(
                    B(no),
                    N(
                        {
                            'data-slot': `dropdown-menu-label`,
                            'data-inset': e.inset ? `` : void 0,
                        },
                        B(i),
                        {
                            class: B(W)(
                                `px-2 py-1.5 text-sm font-medium data-[inset]:pl-8`,
                                t.class,
                            ),
                        },
                    ),
                    { default: E(() => [k(n.$slots, `default`)]), _: 3 },
                    16,
                    [`data-inset`, `class`],
                )
            );
        },
    }),
    zs = M({
        __name: `DropdownMenuSeparator`,
        props: {
            asChild: { type: Boolean },
            as: {},
            class: { type: [Boolean, null, String, Object, Array] },
        },
        setup(e) {
            let t = e,
                n = He(t, `class`);
            return (e, r) => (
                O(),
                R(
                    B(io),
                    N({ 'data-slot': `dropdown-menu-separator` }, B(n), {
                        class: B(W)(`bg-border -mx-1 my-1 h-px`, t.class),
                    }),
                    null,
                    16,
                    [`class`],
                )
            );
        },
    }),
    Bs = M({
        __name: `DropdownMenuTrigger`,
        props: {
            disabled: { type: Boolean },
            asChild: { type: Boolean },
            as: {},
        },
        setup(e) {
            let t = n(e);
            return (e, n) => (
                O(),
                R(
                    B(ao),
                    N({ 'data-slot': `dropdown-menu-trigger` }, B(t)),
                    { default: E(() => [k(e.$slots, `default`)]), _: 3 },
                    16,
                )
            );
        },
    }),
    Vs = M({
        __name: `Avatar`,
        props: { class: { type: [Boolean, null, String, Object, Array] } },
        setup(e) {
            let t = e;
            return (e, n) => (
                O(),
                R(
                    B(ba),
                    {
                        'data-slot': `avatar`,
                        class: L(
                            B(W)(
                                `relative flex size-8 shrink-0 overflow-hidden rounded-full`,
                                t.class,
                            ),
                        ),
                    },
                    { default: E(() => [k(e.$slots, `default`)]), _: 3 },
                    8,
                    [`class`],
                )
            );
        },
    }),
    Hs = M({
        __name: `AvatarFallback`,
        props: {
            delayMs: {},
            asChild: { type: Boolean },
            as: {},
            class: { type: [Boolean, null, String, Object, Array] },
        },
        setup(e) {
            let t = e,
                n = He(t, `class`);
            return (e, r) => (
                O(),
                R(
                    B(xa),
                    N({ 'data-slot': `avatar-fallback` }, B(n), {
                        class: B(W)(
                            `bg-muted flex size-full items-center justify-center rounded-full`,
                            t.class,
                        ),
                    }),
                    { default: E(() => [k(e.$slots, `default`)]), _: 3 },
                    16,
                    [`class`],
                )
            );
        },
    }),
    Us = M({
        __name: `AvatarImage`,
        props: {
            src: {},
            referrerPolicy: {},
            crossOrigin: {},
            asChild: { type: Boolean },
            as: {},
        },
        setup(e) {
            let t = e;
            return (e, n) => (
                O(),
                R(
                    B(wa),
                    N({ 'data-slot': `avatar-image` }, t, {
                        class: `aspect-square size-full`,
                    }),
                    { default: E(() => [k(e.$slots, `default`)]), _: 3 },
                    16,
                )
            );
        },
    });
function Ws(e) {
    return Array.from(e)[0] ?? ``;
}
function Gs(e) {
    if (!e) return ``;
    let t = e.trim().split(/\s+/u).filter(Boolean);
    return t.length === 0
        ? ``
        : t.length === 1
          ? Ws(t[0]).toUpperCase()
          : `${Ws(t[0])}${Ws(t[t.length - 1])}`.toUpperCase();
}
function Ks() {
    return { getInitials: Gs };
}
var qs = { class: `grid flex-1 text-left text-sm leading-tight` },
    Js = { class: `truncate font-medium` },
    Ys = { key: 0, class: `truncate text-xs text-muted-foreground` },
    Xs = M({
        __name: `UserInfo`,
        props: { user: {}, showEmail: { type: Boolean, default: !1 } },
        setup(e) {
            let t = e,
                { getInitials: n } = Ks(),
                r = h(() => t.user.avatar && t.user.avatar !== ``);
            return (t, i) => (
                O(),
                A(
                    m,
                    null,
                    [
                        I(
                            B(Vs),
                            { class: `h-8 w-8 overflow-hidden rounded-lg` },
                            {
                                default: E(() => [
                                    r.value
                                        ? (O(),
                                          R(
                                              B(Us),
                                              {
                                                  key: 0,
                                                  src: e.user.avatar,
                                                  alt: e.user.name,
                                              },
                                              null,
                                              8,
                                              [`src`, `alt`],
                                          ))
                                        : y(``, !0),
                                    I(
                                        B(Hs),
                                        {
                                            class: `rounded-lg text-black dark:text-white`,
                                        },
                                        {
                                            default: E(() => [
                                                he(P(B(n)(e.user.name)), 1),
                                            ]),
                                            _: 1,
                                        },
                                    ),
                                ]),
                                _: 1,
                            },
                        ),
                        b(`div`, qs, [
                            b(`span`, Js, P(e.user.name), 1),
                            e.showEmail
                                ? (O(), A(`span`, Ys, P(e.user.email), 1))
                                : y(``, !0),
                        ]),
                    ],
                    64,
                )
            );
        },
    }),
    Zs = (e) => ({ url: Zs.url(e), method: `get` });
((Zs.definition = { methods: [`get`, `head`], url: `/login` }),
    (Zs.url = (e) => Zs.definition.url + Ue(e)),
    (Zs.get = (e) => ({ url: Zs.url(e), method: `get` })),
    (Zs.head = (e) => ({ url: Zs.url(e), method: `head` })));
var Qs = (e) => ({ action: Zs.url(e), method: `get` });
((Qs.get = (e) => ({ action: Zs.url(e), method: `get` })),
    (Qs.head = (e) => ({
        action: Zs.url({
            [e?.mergeQuery ? `mergeQuery` : `query`]: {
                _method: `HEAD`,
                ...(e?.query ?? e?.mergeQuery ?? {}),
            },
        }),
        method: `get`,
    })),
    (Zs.form = Qs));
var $s = (e) => ({ url: $s.url(e), method: `post` });
(($s.definition = { methods: [`post`], url: `/logout` }),
    ($s.url = (e) => $s.definition.url + Ue(e)),
    ($s.post = (e) => ({ url: $s.url(e), method: `post` })));
var ec = (e) => ({ action: $s.url(e), method: `post` });
((ec.post = (e) => ({ action: $s.url(e), method: `post` })), ($s.form = ec));
var tc = (e) => ({ url: tc.url(e), method: `get` });
((tc.definition = { methods: [`get`, `head`], url: `/` }),
    (tc.url = (e) => tc.definition.url + Ue(e)),
    (tc.get = (e) => ({ url: tc.url(e), method: `get` })),
    (tc.head = (e) => ({ url: tc.url(e), method: `head` })));
var nc = (e) => ({ action: tc.url(e), method: `get` });
((nc.get = (e) => ({ action: tc.url(e), method: `get` })),
    (nc.head = (e) => ({
        action: tc.url({
            [e?.mergeQuery ? `mergeQuery` : `query`]: {
                _method: `HEAD`,
                ...(e?.query ?? e?.mergeQuery ?? {}),
            },
        }),
        method: `get`,
    })),
    (tc.form = nc));
var rc = (e) => ({ url: rc.url(e), method: `get` });
((rc.definition = { methods: [`get`, `head`], url: `/about` }),
    (rc.url = (e) => rc.definition.url + Ue(e)),
    (rc.get = (e) => ({ url: rc.url(e), method: `get` })),
    (rc.head = (e) => ({ url: rc.url(e), method: `head` })));
var ic = (e) => ({ action: rc.url(e), method: `get` });
((ic.get = (e) => ({ action: rc.url(e), method: `get` })),
    (ic.head = (e) => ({
        action: rc.url({
            [e?.mergeQuery ? `mergeQuery` : `query`]: {
                _method: `HEAD`,
                ...(e?.query ?? e?.mergeQuery ?? {}),
            },
        }),
        method: `get`,
    })),
    (rc.form = ic));
var ac = (e) => ({ url: ac.url(e), method: `get` });
((ac.definition = { methods: [`get`, `head`], url: `/contact` }),
    (ac.url = (e) => ac.definition.url + Ue(e)),
    (ac.get = (e) => ({ url: ac.url(e), method: `get` })),
    (ac.head = (e) => ({ url: ac.url(e), method: `head` })));
var oc = (e) => ({ action: ac.url(e), method: `get` });
((oc.get = (e) => ({ action: ac.url(e), method: `get` })),
    (oc.head = (e) => ({
        action: ac.url({
            [e?.mergeQuery ? `mergeQuery` : `query`]: {
                _method: `HEAD`,
                ...(e?.query ?? e?.mergeQuery ?? {}),
            },
        }),
        method: `get`,
    })),
    (ac.form = oc));
var sc = (e) => ({ url: sc.url(e), method: `get` });
((sc.definition = { methods: [`get`, `head`], url: `/blog` }),
    (sc.url = (e) => sc.definition.url + Ue(e)),
    (sc.get = (e) => ({ url: sc.url(e), method: `get` })),
    (sc.head = (e) => ({ url: sc.url(e), method: `head` })));
var cc = (e) => ({ action: sc.url(e), method: `get` });
((cc.get = (e) => ({ action: sc.url(e), method: `get` })),
    (cc.head = (e) => ({
        action: sc.url({
            [e?.mergeQuery ? `mergeQuery` : `query`]: {
                _method: `HEAD`,
                ...(e?.query ?? e?.mergeQuery ?? {}),
            },
        }),
        method: `get`,
    })),
    (sc.form = cc));
var Y = (e) => ({ url: Y.url(e), method: `get` });
((Y.definition = { methods: [`get`, `head`], url: `/admin` }),
    (Y.url = (e) => Y.definition.url + Ue(e)),
    (Y.get = (e) => ({ url: Y.url(e), method: `get` })),
    (Y.head = (e) => ({ url: Y.url(e), method: `head` })));
var lc = (e) => ({ action: Y.url(e), method: `get` });
((lc.get = (e) => ({ action: Y.url(e), method: `get` })),
    (lc.head = (e) => ({
        action: Y.url({
            [e?.mergeQuery ? `mergeQuery` : `query`]: {
                _method: `HEAD`,
                ...(e?.query ?? e?.mergeQuery ?? {}),
            },
        }),
        method: `get`,
    })),
    (Y.form = lc));
var X = (e) => ({ url: X.url(e), method: `get` });
((X.definition = { methods: [`get`, `head`], url: `/settings/profile` }),
    (X.url = (e) => X.definition.url + Ue(e)),
    (X.get = (e) => ({ url: X.url(e), method: `get` })),
    (X.head = (e) => ({ url: X.url(e), method: `head` })));
var uc = (e) => ({ action: X.url(e), method: `get` });
((uc.get = (e) => ({ action: X.url(e), method: `get` })),
    (uc.head = (e) => ({
        action: X.url({
            [e?.mergeQuery ? `mergeQuery` : `query`]: {
                _method: `HEAD`,
                ...(e?.query ?? e?.mergeQuery ?? {}),
            },
        }),
        method: `get`,
    })),
    (X.form = uc));
var dc = (e) => ({ url: dc.url(e), method: `patch` });
((dc.definition = { methods: [`patch`], url: `/settings/profile` }),
    (dc.url = (e) => dc.definition.url + Ue(e)),
    (dc.patch = (e) => ({ url: dc.url(e), method: `patch` })));
var fc = (e) => ({
    action: dc.url({
        [e?.mergeQuery ? `mergeQuery` : `query`]: {
            _method: `PATCH`,
            ...(e?.query ?? e?.mergeQuery ?? {}),
        },
    }),
    method: `post`,
});
((fc.patch = (e) => ({
    action: dc.url({
        [e?.mergeQuery ? `mergeQuery` : `query`]: {
            _method: `PATCH`,
            ...(e?.query ?? e?.mergeQuery ?? {}),
        },
    }),
    method: `post`,
})),
    (dc.form = fc));
var pc = (e) => ({ url: pc.url(e), method: `delete` });
((pc.definition = { methods: [`delete`], url: `/settings/profile` }),
    (pc.url = (e) => pc.definition.url + Ue(e)),
    (pc.delete = (e) => ({ url: pc.url(e), method: `delete` })));
var mc = (e) => ({
    action: pc.url({
        [e?.mergeQuery ? `mergeQuery` : `query`]: {
            _method: `DELETE`,
            ...(e?.query ?? e?.mergeQuery ?? {}),
        },
    }),
    method: `post`,
});
((mc.delete = (e) => ({
    action: pc.url({
        [e?.mergeQuery ? `mergeQuery` : `query`]: {
            _method: `DELETE`,
            ...(e?.query ?? e?.mergeQuery ?? {}),
        },
    }),
    method: `post`,
})),
    (pc.form = mc),
    Object.assign(X, X),
    Object.assign(dc, dc),
    Object.assign(pc, pc));
var hc = { class: `flex items-center gap-2 px-1 py-1.5 text-left text-sm` },
    gc = M({
        __name: `UserMenuContent`,
        props: { user: {} },
        setup(e) {
            let t = () => {
                ce.flushAll();
            };
            return (n, r) => (
                O(),
                A(
                    m,
                    null,
                    [
                        I(
                            B(Rs),
                            { class: `p-0 font-normal` },
                            {
                                default: E(() => [
                                    b(`div`, hc, [
                                        I(
                                            Xs,
                                            { user: e.user, 'show-email': !0 },
                                            null,
                                            8,
                                            [`user`],
                                        ),
                                    ]),
                                ]),
                                _: 1,
                            },
                        ),
                        I(B(zs)),
                        I(B(Is), null, {
                            default: E(() => [
                                I(
                                    B(Ls),
                                    { 'as-child': !0 },
                                    {
                                        default: E(() => [
                                            I(
                                                B(de),
                                                {
                                                    class: `block w-full cursor-pointer`,
                                                    href: B(X)(),
                                                    prefetch: ``,
                                                },
                                                {
                                                    default: E(() => [
                                                        I(B(Lo), {
                                                            class: `mr-2 h-4 w-4`,
                                                        }),
                                                        (r[0] ||= he(
                                                            ` Settings `,
                                                            -1,
                                                        )),
                                                    ]),
                                                    _: 1,
                                                },
                                                8,
                                                [`href`],
                                            ),
                                        ]),
                                        _: 1,
                                    },
                                ),
                            ]),
                            _: 1,
                        }),
                        I(B(zs)),
                        I(
                            B(Ls),
                            { 'as-child': !0 },
                            {
                                default: E(() => [
                                    I(
                                        B(de),
                                        {
                                            class: `block w-full cursor-pointer`,
                                            href: B($s)(),
                                            onClick: t,
                                            as: `button`,
                                            'data-test': `logout-button`,
                                        },
                                        {
                                            default: E(() => [
                                                I(B(Mo), {
                                                    class: `mr-2 h-4 w-4`,
                                                }),
                                                (r[1] ||= he(` Log out `, -1)),
                                            ]),
                                            _: 1,
                                        },
                                        8,
                                        [`href`],
                                    ),
                                ]),
                                _: 1,
                            },
                        ),
                    ],
                    64,
                )
            );
        },
    }),
    _c = M({
        __name: `NavUser`,
        setup(e) {
            let t = ae(),
                n = h(() => t.props.auth.user),
                { isMobile: r, state: i } = Xo();
            return (e, t) => (
                O(),
                R(B(ls), null, {
                    default: E(() => [
                        I(B(hs), null, {
                            default: E(() => [
                                I(B(Ps), null, {
                                    default: E(() => [
                                        I(
                                            B(Bs),
                                            { 'as-child': `` },
                                            {
                                                default: E(() => [
                                                    I(
                                                        B(ms),
                                                        {
                                                            size: `lg`,
                                                            class: `data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground`,
                                                            'data-test': `sidebar-menu-button`,
                                                        },
                                                        {
                                                            default: E(() => [
                                                                I(
                                                                    Xs,
                                                                    {
                                                                        user: n.value,
                                                                    },
                                                                    null,
                                                                    8,
                                                                    [`user`],
                                                                ),
                                                                I(B(To), {
                                                                    class: `ml-auto size-4`,
                                                                }),
                                                            ]),
                                                            _: 1,
                                                        },
                                                    ),
                                                ]),
                                                _: 1,
                                            },
                                        ),
                                        I(
                                            B(Fs),
                                            {
                                                class: `w-(--reka-dropdown-menu-trigger-width) min-w-56 rounded-lg`,
                                                side: B(r)
                                                    ? `bottom`
                                                    : B(i) === `collapsed`
                                                      ? `left`
                                                      : `bottom`,
                                                align: `end`,
                                                'side-offset': 4,
                                            },
                                            {
                                                default: E(() => [
                                                    I(
                                                        gc,
                                                        { user: n.value },
                                                        null,
                                                        8,
                                                        [`user`],
                                                    ),
                                                ]),
                                                _: 1,
                                            },
                                            8,
                                            [`side`],
                                        ),
                                    ]),
                                    _: 1,
                                }),
                            ]),
                            _: 1,
                        }),
                    ]),
                    _: 1,
                })
            );
        },
    }),
    vc = M({
        __name: `AppSidebar`,
        setup(e) {
            let t = [
                    { title: `Dashboard`, href: Y(), icon: Ao },
                    { title: `Blog posts`, href: `/admin/blogs`, icon: Do },
                    { title: `Messages`, href: `/admin/contacts`, icon: No },
                ],
                n = [
                    {
                        title: `Repository`,
                        href: `https://github.com/laravel/vue-starter-kit`,
                        icon: Oo,
                    },
                    {
                        title: `Documentation`,
                        href: `https://laravel.com/docs/starter-kits#vue`,
                        icon: Co,
                    },
                ];
            return (e, r) => (
                O(),
                A(
                    m,
                    null,
                    [
                        I(
                            B(ts),
                            { collapsible: `icon`, variant: `inset` },
                            {
                                default: E(() => [
                                    I(B(ss), null, {
                                        default: E(() => [
                                            I(B(ls), null, {
                                                default: E(() => [
                                                    I(B(hs), null, {
                                                        default: E(() => [
                                                            I(
                                                                B(ms),
                                                                {
                                                                    size: `lg`,
                                                                    'as-child': ``,
                                                                },
                                                                {
                                                                    default: E(
                                                                        () => [
                                                                            I(
                                                                                B(
                                                                                    de,
                                                                                ),
                                                                                {
                                                                                    href: B(
                                                                                        Y,
                                                                                    )(),
                                                                                },
                                                                                {
                                                                                    default:
                                                                                        E(
                                                                                            () => [
                                                                                                I(
                                                                                                    Ds,
                                                                                                ),
                                                                                            ],
                                                                                        ),
                                                                                    _: 1,
                                                                                },
                                                                                8,
                                                                                [
                                                                                    `href`,
                                                                                ],
                                                                            ),
                                                                        ],
                                                                    ),
                                                                    _: 1,
                                                                },
                                                            ),
                                                        ]),
                                                        _: 1,
                                                    }),
                                                ]),
                                                _: 1,
                                            }),
                                        ]),
                                        _: 1,
                                    }),
                                    I(B(ns), null, {
                                        default: E(() => [I(Ns, { items: t })]),
                                        _: 1,
                                    }),
                                    I(B(rs), null, {
                                        default: E(() => [
                                            I(ks, { items: n }),
                                            I(_c),
                                        ]),
                                        _: 1,
                                    }),
                                ]),
                                _: 1,
                            },
                        ),
                        k(e.$slots, `default`),
                    ],
                    64,
                )
            );
        },
    }),
    yc = M({
        __name: `Breadcrumb`,
        props: { class: { type: [Boolean, null, String, Object, Array] } },
        setup(e) {
            let t = e;
            return (e, n) => (
                O(),
                A(
                    `nav`,
                    {
                        'aria-label': `breadcrumb`,
                        'data-slot': `breadcrumb`,
                        class: L(t.class),
                    },
                    [k(e.$slots, `default`)],
                    2,
                )
            );
        },
    }),
    bc = M({
        __name: `BreadcrumbItem`,
        props: { class: { type: [Boolean, null, String, Object, Array] } },
        setup(e) {
            let t = e;
            return (e, n) => (
                O(),
                A(
                    `li`,
                    {
                        'data-slot': `breadcrumb-item`,
                        class: L(
                            B(W)(`inline-flex items-center gap-1.5`, t.class),
                        ),
                    },
                    [k(e.$slots, `default`)],
                    2,
                )
            );
        },
    }),
    xc = M({
        __name: `BreadcrumbLink`,
        props: {
            asChild: { type: Boolean },
            as: { default: `a` },
            class: { type: [Boolean, null, String, Object, Array] },
        },
        setup(e) {
            let t = e;
            return (n, r) => (
                O(),
                R(
                    B(G),
                    {
                        'data-slot': `breadcrumb-link`,
                        as: e.as,
                        'as-child': e.asChild,
                        class: L(
                            B(W)(
                                `hover:text-foreground transition-colors`,
                                t.class,
                            ),
                        ),
                    },
                    { default: E(() => [k(n.$slots, `default`)]), _: 3 },
                    8,
                    [`as`, `as-child`, `class`],
                )
            );
        },
    }),
    Sc = M({
        __name: `BreadcrumbList`,
        props: { class: { type: [Boolean, null, String, Object, Array] } },
        setup(e) {
            let t = e;
            return (e, n) => (
                O(),
                A(
                    `ol`,
                    {
                        'data-slot': `breadcrumb-list`,
                        class: L(
                            B(W)(
                                `text-muted-foreground flex flex-wrap items-center gap-1.5 text-sm break-words sm:gap-2.5`,
                                t.class,
                            ),
                        ),
                    },
                    [k(e.$slots, `default`)],
                    2,
                )
            );
        },
    }),
    Cc = M({
        __name: `BreadcrumbPage`,
        props: { class: { type: [Boolean, null, String, Object, Array] } },
        setup(e) {
            let t = e;
            return (e, n) => (
                O(),
                A(
                    `span`,
                    {
                        'data-slot': `breadcrumb-page`,
                        role: `link`,
                        'aria-disabled': `true`,
                        'aria-current': `page`,
                        class: L(B(W)(`text-foreground font-normal`, t.class)),
                    },
                    [k(e.$slots, `default`)],
                    2,
                )
            );
        },
    }),
    wc = M({
        __name: `BreadcrumbSeparator`,
        props: { class: { type: [Boolean, null, String, Object, Array] } },
        setup(e) {
            let t = e;
            return (e, n) => (
                O(),
                A(
                    `li`,
                    {
                        'data-slot': `breadcrumb-separator`,
                        role: `presentation`,
                        'aria-hidden': `true`,
                        class: L(B(W)(`[&>svg]:size-3.5`, t.class)),
                    },
                    [k(e.$slots, `default`, {}, () => [I(B(wo))])],
                    2,
                )
            );
        },
    }),
    Tc = M({
        __name: `Breadcrumbs`,
        props: { breadcrumbs: {} },
        setup(e) {
            return (t, n) => (
                O(),
                R(B(yc), null, {
                    default: E(() => [
                        I(B(Sc), null, {
                            default: E(() => [
                                (O(!0),
                                A(
                                    m,
                                    null,
                                    ie(
                                        e.breadcrumbs,
                                        (t, n) => (
                                            O(),
                                            A(
                                                m,
                                                { key: n },
                                                [
                                                    I(
                                                        B(bc),
                                                        null,
                                                        {
                                                            default: E(() => [
                                                                n ===
                                                                e.breadcrumbs
                                                                    .length -
                                                                    1
                                                                    ? (O(),
                                                                      R(
                                                                          B(Cc),
                                                                          {
                                                                              key: 0,
                                                                          },
                                                                          {
                                                                              default:
                                                                                  E(
                                                                                      () => [
                                                                                          he(
                                                                                              P(
                                                                                                  t.title,
                                                                                              ),
                                                                                              1,
                                                                                          ),
                                                                                      ],
                                                                                  ),
                                                                              _: 2,
                                                                          },
                                                                          1024,
                                                                      ))
                                                                    : (O(),
                                                                      R(
                                                                          B(xc),
                                                                          {
                                                                              key: 1,
                                                                              'as-child': ``,
                                                                          },
                                                                          {
                                                                              default:
                                                                                  E(
                                                                                      () => [
                                                                                          I(
                                                                                              B(
                                                                                                  de,
                                                                                              ),
                                                                                              {
                                                                                                  href: t.href,
                                                                                              },
                                                                                              {
                                                                                                  default:
                                                                                                      E(
                                                                                                          () => [
                                                                                                              he(
                                                                                                                  P(
                                                                                                                      t.title,
                                                                                                                  ),
                                                                                                                  1,
                                                                                                              ),
                                                                                                          ],
                                                                                                      ),
                                                                                                  _: 2,
                                                                                              },
                                                                                              1032,
                                                                                              [
                                                                                                  `href`,
                                                                                              ],
                                                                                          ),
                                                                                      ],
                                                                                  ),
                                                                              _: 2,
                                                                          },
                                                                          1024,
                                                                      )),
                                                            ]),
                                                            _: 2,
                                                        },
                                                        1024,
                                                    ),
                                                    n ===
                                                    e.breadcrumbs.length - 1
                                                        ? y(``, !0)
                                                        : (O(),
                                                          R(B(wc), { key: 0 })),
                                                ],
                                                64,
                                            )
                                        ),
                                    ),
                                    128,
                                )),
                            ]),
                            _: 1,
                        }),
                    ]),
                    _: 1,
                })
            );
        },
    }),
    Ec = {
        class: `flex h-16 shrink-0 items-center gap-2 border-b border-sidebar-border/70 px-6 transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12 md:px-4`,
    },
    Dc = { class: `flex items-center gap-2` },
    Oc = M({
        __name: `AppSidebarHeader`,
        props: { breadcrumbs: { default: () => [] } },
        setup(e) {
            return (t, n) => (
                O(),
                A(`header`, Ec, [
                    b(`div`, Dc, [
                        I(B(vs), { class: `-ml-1` }),
                        e.breadcrumbs && e.breadcrumbs.length > 0
                            ? (O(),
                              R(
                                  Tc,
                                  { key: 0, breadcrumbs: e.breadcrumbs },
                                  null,
                                  8,
                                  [`breadcrumbs`],
                              ))
                            : y(``, !0),
                    ]),
                ])
            );
        },
    }),
    kc = 1,
    Z = new (class {
        subscribers;
        toasts;
        dismissedToasts;
        constructor() {
            ((this.subscribers = []),
                (this.toasts = []),
                (this.dismissedToasts = new Set()));
        }
        subscribe = (e) => (
            this.subscribers.push(e),
            () => {
                let t = this.subscribers.indexOf(e);
                this.subscribers.splice(t, 1);
            }
        );
        publish = (e) => {
            this.subscribers.forEach((t) => t(e));
        };
        addToast = (e) => {
            (this.publish(e), (this.toasts = [...this.toasts, e]));
        };
        create = (e) => {
            let { message: t, ...n } = e,
                r =
                    typeof e.id == `number` || (e.id && e.id?.length > 0)
                        ? e.id
                        : kc++,
                i = this.toasts.find((e) => e.id === r),
                a = e.dismissible === void 0 || e.dismissible;
            return (
                this.dismissedToasts.has(r) && this.dismissedToasts.delete(r),
                i
                    ? (this.toasts = this.toasts.map((n) =>
                          n.id === r
                              ? (this.publish({ ...n, ...e, id: r, title: t }),
                                { ...n, ...e, id: r, dismissible: a, title: t })
                              : n,
                      ))
                    : this.addToast({ title: t, ...n, dismissible: a, id: r }),
                r
            );
        };
        dismiss = (e) => (
            e
                ? (this.dismissedToasts.add(e),
                  requestAnimationFrame(() =>
                      this.subscribers.forEach((t) =>
                          t({ id: e, dismiss: !0 }),
                      ),
                  ))
                : this.toasts.forEach((e) => {
                      this.subscribers.forEach((t) =>
                          t({ id: e.id, dismiss: !0 }),
                      );
                  }),
            e
        );
        message = (e, t) => this.create({ ...t, message: e, type: `default` });
        error = (e, t) => this.create({ ...t, type: `error`, message: e });
        success = (e, t) => this.create({ ...t, type: `success`, message: e });
        info = (e, t) => this.create({ ...t, type: `info`, message: e });
        warning = (e, t) => this.create({ ...t, type: `warning`, message: e });
        loading = (e, t) => this.create({ ...t, type: `loading`, message: e });
        promise = (e, t) => {
            if (!t) return;
            let n;
            t.loading !== void 0 &&
                (n = this.create({
                    ...t,
                    promise: e,
                    type: `loading`,
                    message: t.loading,
                    description:
                        typeof t.description == `function`
                            ? void 0
                            : t.description,
                }));
            let r = Promise.resolve(e instanceof Function ? e() : e),
                i = n !== void 0,
                a,
                o = r
                    .then(async (e) => {
                        if (((a = [`resolve`, e]), p(e)))
                            ((i = !1),
                                this.create({
                                    id: n,
                                    type: `default`,
                                    message: e,
                                }));
                        else if (jc(e) && !e.ok) {
                            i = !1;
                            let r =
                                    typeof t.error == `function`
                                        ? await t.error(
                                              `HTTP error! status: ${e.status}`,
                                          )
                                        : t.error,
                                a =
                                    typeof t.description == `function`
                                        ? await t.description(
                                              `HTTP error! status: ${e.status}`,
                                          )
                                        : t.description,
                                o =
                                    typeof r == `object` && !p(r)
                                        ? r
                                        : { message: r || ``, id: n || `` };
                            this.create({
                                id: n,
                                type: `error`,
                                description: a,
                                ...o,
                            });
                        } else if (e instanceof Error) {
                            i = !1;
                            let r =
                                    typeof t.error == `function`
                                        ? await t.error(e)
                                        : t.error,
                                a =
                                    typeof t.description == `function`
                                        ? await t.description(e)
                                        : t.description,
                                o =
                                    typeof r == `object` && !p(r)
                                        ? r
                                        : { message: r || ``, id: n || `` };
                            this.create({
                                id: n,
                                type: `error`,
                                description: a,
                                ...o,
                            });
                        } else if (t.success !== void 0) {
                            i = !1;
                            let r =
                                    typeof t.success == `function`
                                        ? await t.success(e)
                                        : t.success,
                                a =
                                    typeof t.description == `function`
                                        ? await t.description(e)
                                        : t.description,
                                o =
                                    typeof r == `object` && !p(r)
                                        ? r
                                        : { message: r || ``, id: n || `` };
                            this.create({
                                id: n,
                                type: `success`,
                                description: a,
                                ...o,
                            });
                        }
                    })
                    .catch(async (e) => {
                        if (((a = [`reject`, e]), t.error !== void 0)) {
                            i = !1;
                            let r =
                                    typeof t.error == `function`
                                        ? await t.error(e)
                                        : t.error,
                                a =
                                    typeof t.description == `function`
                                        ? await t.description(e)
                                        : t.description,
                                o =
                                    typeof r == `object` && !p(r)
                                        ? r
                                        : { message: r || ``, id: n || `` };
                            this.create({
                                id: n,
                                type: `error`,
                                description: a,
                                ...o,
                            });
                        }
                    })
                    .finally(() => {
                        (i && (this.dismiss(n), (n = void 0)), t.finally?.());
                    }),
                s = () =>
                    new Promise((e, t) =>
                        o
                            .then(() => (a[0] === `reject` ? t(a[1]) : e(a[1])))
                            .catch(t),
                    );
            return typeof n != `string` && typeof n != `number`
                ? { unwrap: s }
                : Object.assign(n, { unwrap: s });
        };
        custom = (e, t) => {
            let n = t?.id || kc++,
                r = this.toasts.find((e) => e.id === n),
                i = t?.dismissible === void 0 || t.dismissible;
            return (
                this.dismissedToasts.has(n) && this.dismissedToasts.delete(n),
                r
                    ? (this.toasts = this.toasts.map((r) =>
                          r.id === n
                              ? (this.publish({
                                    ...r,
                                    component: e,
                                    dismissible: i,
                                    id: n,
                                    ...t,
                                }),
                                {
                                    ...r,
                                    component: e,
                                    dismissible: i,
                                    id: n,
                                    ...t,
                                })
                              : r,
                      ))
                    : this.addToast({
                          component: e,
                          dismissible: i,
                          id: n,
                          ...t,
                      }),
                n
            );
        };
        getActiveToasts = () =>
            this.toasts.filter((e) => !this.dismissedToasts.has(e.id));
    })();
function Ac(e, t) {
    let n = t?.id || kc++;
    return (Z.create({ message: e, id: n, type: `default`, ...t }), n);
}
var jc = (e) =>
        e &&
        typeof e == `object` &&
        `ok` in e &&
        typeof e.ok == `boolean` &&
        `status` in e &&
        typeof e.status == `number`,
    Mc = Object.assign(
        Ac,
        {
            success: Z.success,
            info: Z.info,
            warning: Z.warning,
            error: Z.error,
            custom: Z.custom,
            message: Z.message,
            promise: Z.promise,
            dismiss: Z.dismiss,
            loading: Z.loading,
        },
        { getHistory: () => Z.toasts, getToasts: () => Z.getActiveToasts() },
    );
function Nc(e) {
    return e.label !== void 0;
}
var Pc = 3,
    Fc = `24px`,
    Ic = `16px`,
    Lc = 4e3,
    Rc = 356,
    zc = 14,
    Bc = 45,
    Vc = 200;
function Hc() {
    let e = z(!1);
    return (
        U(() => {
            let t = () => {
                e.value = document.hidden;
            };
            return (
                document.addEventListener(`visibilitychange`, t),
                () => window.removeEventListener(`visibilitychange`, t)
            );
        }),
        { isDocumentHidden: e }
    );
}
function Uc(...e) {
    return e.filter(Boolean).join(` `);
}
function Wc(e) {
    let [t, n] = e.split(`-`),
        r = [];
    return (t && r.push(t), n && r.push(n), r);
}
function Gc(e, t) {
    let n = {};
    return (
        [e, t].forEach((e, t) => {
            let r = t === 1,
                i = r ? `--mobile-offset` : `--offset`,
                a = r ? Ic : Fc;
            function o(e) {
                [`top`, `right`, `bottom`, `left`].forEach((t) => {
                    n[`${i}-${t}`] = typeof e == `number` ? `${e}px` : e;
                });
            }
            typeof e == `number` || typeof e == `string`
                ? o(e)
                : typeof e == `object`
                  ? [`top`, `right`, `bottom`, `left`].forEach((t) => {
                        e[t] === void 0
                            ? (n[`${i}-${t}`] = a)
                            : (n[`${i}-${t}`] =
                                  typeof e[t] == `number` ? `${e[t]}px` : e[t]);
                    })
                  : o(a);
        }),
        n
    );
}
var Kc = [
        `data-rich-colors`,
        `data-styled`,
        `data-mounted`,
        `data-promise`,
        `data-swiped`,
        `data-removed`,
        `data-visible`,
        `data-y-position`,
        `data-x-position`,
        `data-index`,
        `data-front`,
        `data-swiping`,
        `data-dismissible`,
        `data-type`,
        `data-invert`,
        `data-swipe-out`,
        `data-swipe-direction`,
        `data-expanded`,
        `data-testid`,
    ],
    qc = [`aria-label`, `data-disabled`, `data-close-button-position`],
    Jc = M({
        __name: `Toast`,
        props: {
            toast: {},
            toasts: {},
            index: {},
            swipeDirections: {},
            expanded: { type: Boolean },
            invert: { type: Boolean },
            heights: {},
            gap: {},
            position: {},
            closeButtonPosition: {},
            visibleToasts: {},
            expandByDefault: { type: Boolean },
            closeButton: { type: Boolean },
            interacting: { type: Boolean },
            style: {},
            cancelButtonStyle: {},
            actionButtonStyle: {},
            duration: {},
            class: {},
            unstyled: { type: Boolean },
            descriptionClass: {},
            loadingIcon: {},
            classes: {},
            icons: {},
            closeButtonAriaLabel: {},
            defaultRichColors: { type: Boolean },
        },
        emits: [`update:heights`, `update:height`, `removeToast`],
        setup(e, { emit: t }) {
            let n = e,
                r = t,
                i = z(null),
                a = z(null),
                o = z(!1),
                s = z(!1),
                u = z(!1),
                d = z(!1),
                f = z(!1),
                p = z(0),
                g = z(0),
                _ = z(n.toast.duration || n.duration || Lc),
                v = z(null),
                x = z(null),
                w = h(() => n.index === 0),
                T = h(() => n.index + 1 <= n.visibleToasts),
                E = h(() => n.toast.type),
                D = h(() => n.toast.dismissible !== !1),
                ee = h(() => n.toast.class || ``),
                te = h(() => n.descriptionClass || ``),
                ne = h(() => {
                    let e = n.toast.position || n.position,
                        t = n.heights
                            .filter((t) => t.position === e)
                            .findIndex((e) => e.toastId === n.toast.id);
                    return t >= 0 ? t : 0;
                }),
                re = h(() => {
                    let e = n.toast.position || n.position;
                    return n.heights
                        .filter((t) => t.position === e)
                        .reduce(
                            (e, t, n) => (n >= ne.value ? e : e + t.height),
                            0,
                        );
                }),
                ie = h(() => ne.value * n.gap + re.value || 0),
                ae = h(() => n.toast.closeButton ?? n.closeButton),
                oe = h(() => n.toast.duration || n.duration || Lc),
                ce = z(0),
                le = z(0),
                ue = z(null),
                de = h(() => n.position.split(`-`)),
                M = h(() => de.value[0]),
                fe = h(() => de.value[1]),
                F = h(() => typeof n.toast.title != `string`),
                I = h(() => typeof n.toast.description != `string`),
                { isDocumentHidden: pe } = Hc(),
                me = h(() => E.value && E.value === `loading`);
            (S(() => {
                ((o.value = !0), (_.value = oe.value));
            }),
                U(async () => {
                    if (!o.value || !x.value) return;
                    await l();
                    let e = x.value,
                        t = e.style.height;
                    e.style.height = `auto`;
                    let i = e.getBoundingClientRect().height;
                    ((e.style.height = t),
                        (g.value = i),
                        r(`update:height`, {
                            toastId: n.toast.id,
                            height: i,
                            position: n.toast.position || n.position,
                        }));
                }));
            function H() {
                ((s.value = !0),
                    (p.value = ie.value),
                    setTimeout(() => {
                        r(`removeToast`, n.toast);
                    }, Vc));
            }
            function ge() {
                if (me.value || !D.value) return {};
                (H(), n.toast.onDismiss?.(n.toast));
            }
            function _e(e) {
                e.button !== 2 &&
                    !me.value &&
                    D.value &&
                    ((v.value = new Date()),
                    (p.value = ie.value),
                    e.target.setPointerCapture(e.pointerId),
                    e.target.tagName !== `BUTTON` &&
                        ((u.value = !0),
                        (ue.value = { x: e.clientX, y: e.clientY })));
            }
            function ve() {
                if (d.value || !D.value) return;
                ue.value = null;
                let e = Number(
                        x.value?.style
                            .getPropertyValue(`--swipe-amount-x`)
                            .replace(`px`, ``) || 0,
                    ),
                    t = Number(
                        x.value?.style
                            .getPropertyValue(`--swipe-amount-y`)
                            .replace(`px`, ``) || 0,
                    ),
                    r = new Date().getTime() - (v.value?.getTime() || 0),
                    o = i.value === `x` ? e : t,
                    s = Math.abs(o) / r;
                Math.abs(o) >= Bc || s > 0.11
                    ? ((p.value = ie.value),
                      n.toast.onDismiss?.(n.toast),
                      i.value === `x`
                          ? (a.value = e > 0 ? `right` : `left`)
                          : (a.value = t > 0 ? `down` : `up`),
                      H(),
                      (d.value = !0))
                    : (x.value?.style.setProperty(`--swipe-amount-x`, `0px`),
                      x.value?.style.setProperty(`--swipe-amount-y`, `0px`),
                      (f.value = !1),
                      (u.value = !1),
                      (i.value = null));
            }
            function ye(e) {
                if (
                    !ue.value ||
                    !D.value ||
                    (window?.getSelection()?.toString()?.length ?? !1)
                )
                    return;
                let t = e.clientY - ue.value.y,
                    r = e.clientX - ue.value.x,
                    a = n.swipeDirections ?? Wc(n.position);
                !i.value &&
                    (Math.abs(r) > 1 || Math.abs(t) > 1) &&
                    (i.value = Math.abs(r) > Math.abs(t) ? `x` : `y`);
                let o = { x: 0, y: 0 },
                    s = (e) => 1 / (1.5 + Math.abs(e) / 20);
                if (i.value === `y`) {
                    if (a.includes(`top`) || a.includes(`bottom`)) {
                        if (
                            (a.includes(`top`) && t < 0) ||
                            (a.includes(`bottom`) && t > 0)
                        )
                            o.y = t;
                        else {
                            let e = t * s(t);
                            o.y = Math.abs(e) < Math.abs(t) ? e : t;
                        }
                    }
                } else if (
                    i.value === `x` &&
                    (a.includes(`left`) || a.includes(`right`))
                ) {
                    if (
                        (a.includes(`left`) && r < 0) ||
                        (a.includes(`right`) && r > 0)
                    )
                        o.x = r;
                    else {
                        let e = r * s(r);
                        o.x = Math.abs(e) < Math.abs(r) ? e : r;
                    }
                }
                ((Math.abs(o.x) > 0 || Math.abs(o.y) > 0) && (f.value = !0),
                    x.value?.style.setProperty(`--swipe-amount-x`, `${o.x}px`),
                    x.value?.style.setProperty(`--swipe-amount-y`, `${o.y}px`));
            }
            (S(() => {
                if (((o.value = !0), !x.value)) return;
                let e = x.value.getBoundingClientRect().height;
                g.value = e;
                let t = [
                    {
                        toastId: n.toast.id,
                        height: e,
                        position: n.toast.position,
                    },
                    ...n.heights,
                ];
                r(`update:heights`, t);
            }),
                C(() => {
                    x.value && r(`removeToast`, n.toast);
                }),
                U((e) => {
                    if (
                        (n.toast.promise && E.value === `loading`) ||
                        n.toast.duration === 1 / 0 ||
                        n.toast.type === `loading`
                    )
                        return;
                    let t;
                    (n.expanded || n.interacting || pe.value
                        ? (() => {
                              if (le.value < ce.value) {
                                  let e = new Date().getTime() - ce.value;
                                  _.value -= e;
                              }
                              le.value = new Date().getTime();
                          })()
                        : _.value !== 1 / 0 &&
                          ((ce.value = new Date().getTime()),
                          (t = setTimeout(() => {
                              (n.toast.onAutoClose?.(n.toast), H());
                          }, _.value))),
                        e(() => {
                            clearTimeout(t);
                        }));
                }),
                j(
                    () => n.toast.delete,
                    (e) => {
                        e !== void 0 &&
                            e &&
                            (H(), n.toast.onDismiss?.(n.toast));
                    },
                    { deep: !0 },
                ));
            function be() {
                ((u.value = !1), (i.value = null), (ue.value = null));
            }
            return (e, t) => (
                O(),
                A(
                    `li`,
                    {
                        tabindex: `0`,
                        ref_key: `toastRef`,
                        ref: x,
                        class: L(
                            B(Uc)(
                                n.class,
                                ee.value,
                                e.classes?.toast,
                                e.toast.classes?.toast,
                                e.classes?.[E.value],
                                e.toast?.classes?.[E.value],
                            ),
                        ),
                        'data-sonner-toast': ``,
                        'data-rich-colors':
                            e.toast.richColors ?? e.defaultRichColors,
                        'data-styled': !(
                            e.toast.component ||
                            e.toast?.unstyled ||
                            e.unstyled
                        ),
                        'data-mounted': o.value,
                        'data-promise': !!e.toast.promise,
                        'data-swiped': f.value,
                        'data-removed': s.value,
                        'data-visible': T.value,
                        'data-y-position': M.value,
                        'data-x-position': fe.value,
                        'data-index': e.index,
                        'data-front': w.value,
                        'data-swiping': u.value,
                        'data-dismissible': D.value,
                        'data-type': E.value,
                        'data-invert': e.toast.invert || e.invert,
                        'data-swipe-out': d.value,
                        'data-swipe-direction': a.value,
                        'data-expanded': !!(
                            e.expanded ||
                            (e.expandByDefault && o.value)
                        ),
                        'data-testid': e.toast.testId,
                        style: se({
                            '--index': e.index,
                            '--toasts-before': e.index,
                            '--z-index': e.toasts.length - e.index,
                            '--offset': `${s.value ? p.value : ie.value}px`,
                            '--initial-height': e.expandByDefault
                                ? `auto`
                                : `${g.value}px`,
                            ...e.style,
                            ...n.toast.style,
                        }),
                        onDragend: be,
                        onPointerdown: _e,
                        onPointerup: ve,
                        onPointermove: ye,
                    },
                    [
                        ae.value && !e.toast.component && E.value !== `loading`
                            ? (O(),
                              A(
                                  `button`,
                                  {
                                      key: 0,
                                      'aria-label':
                                          e.closeButtonAriaLabel ||
                                          `Close toast`,
                                      'data-disabled': me.value,
                                      'data-close-button': `true`,
                                      'data-close-button-position':
                                          e.closeButtonPosition,
                                      class: L(
                                          B(Uc)(
                                              e.classes?.closeButton,
                                              e.toast?.classes?.closeButton,
                                          ),
                                      ),
                                      onClick: ge,
                                  },
                                  [
                                      e.icons?.close
                                          ? (O(),
                                            R(c(e.icons?.close), { key: 0 }))
                                          : k(e.$slots, `close-icon`, {
                                                key: 1,
                                            }),
                                  ],
                                  10,
                                  qc,
                              ))
                            : y(`v-if`, !0),
                        e.toast.component
                            ? (O(),
                              R(
                                  c(e.toast.component),
                                  N({ key: 1 }, e.toast.componentProps, {
                                      onCloseToast: ge,
                                      isPaused:
                                          e.$props.expanded ||
                                          e.$props.interacting ||
                                          B(pe),
                                  }),
                                  null,
                                  16,
                                  [`isPaused`],
                              ))
                            : (O(),
                              A(
                                  m,
                                  { key: 2 },
                                  [
                                      E.value !== 'default' ||
                                      e.toast.icon ||
                                      e.toast.promise
                                          ? (O(),
                                            A(
                                                `div`,
                                                {
                                                    key: 0,
                                                    'data-icon': ``,
                                                    class: L(
                                                        B(Uc)(
                                                            e.classes?.icon,
                                                            e.toast?.classes
                                                                ?.icon,
                                                        ),
                                                    ),
                                                },
                                                [
                                                    e.toast.icon
                                                        ? (O(),
                                                          R(c(e.toast.icon), {
                                                              key: 0,
                                                          }))
                                                        : (O(),
                                                          A(
                                                              m,
                                                              { key: 1 },
                                                              [
                                                                  E.value ===
                                                                  `loading`
                                                                      ? k(
                                                                            e.$slots,
                                                                            `loading-icon`,
                                                                            {
                                                                                key: 0,
                                                                            },
                                                                        )
                                                                      : E.value ===
                                                                          `success`
                                                                        ? k(
                                                                              e.$slots,
                                                                              `success-icon`,
                                                                              {
                                                                                  key: 1,
                                                                              },
                                                                          )
                                                                        : E.value ===
                                                                            `error`
                                                                          ? k(
                                                                                e.$slots,
                                                                                `error-icon`,
                                                                                {
                                                                                    key: 2,
                                                                                },
                                                                            )
                                                                          : E.value ===
                                                                              `warning`
                                                                            ? k(
                                                                                  e.$slots,
                                                                                  `warning-icon`,
                                                                                  {
                                                                                      key: 3,
                                                                                  },
                                                                              )
                                                                            : E.value ===
                                                                                `info`
                                                                              ? k(
                                                                                    e.$slots,
                                                                                    `info-icon`,
                                                                                    {
                                                                                        key: 4,
                                                                                    },
                                                                                )
                                                                              : y(
                                                                                    `v-if`,
                                                                                    !0,
                                                                                ),
                                                              ],
                                                              64,
                                                          )),
                                                ],
                                                2,
                                            ))
                                          : y(`v-if`, !0),
                                      b(
                                          `div`,
                                          {
                                              'data-content': ``,
                                              class: L(
                                                  B(Uc)(
                                                      e.classes?.content,
                                                      e.toast?.classes?.content,
                                                  ),
                                              ),
                                          },
                                          [
                                              b(
                                                  `div`,
                                                  {
                                                      'data-title': ``,
                                                      class: L(
                                                          B(Uc)(
                                                              e.classes?.title,
                                                              e.toast.classes
                                                                  ?.title,
                                                          ),
                                                      ),
                                                  },
                                                  [
                                                      F.value
                                                          ? (O(),
                                                            R(
                                                                c(
                                                                    e.toast
                                                                        .title,
                                                                ),
                                                                V(
                                                                    N(
                                                                        {
                                                                            key: 0,
                                                                        },
                                                                        e.toast
                                                                            .componentProps,
                                                                    ),
                                                                ),
                                                                null,
                                                                16,
                                                            ))
                                                          : (O(),
                                                            A(
                                                                m,
                                                                { key: 1 },
                                                                [
                                                                    he(
                                                                        P(
                                                                            e
                                                                                .toast
                                                                                .title,
                                                                        ),
                                                                        1,
                                                                    ),
                                                                ],
                                                                64,
                                                            )),
                                                  ],
                                                  2,
                                              ),
                                              e.toast.description
                                                  ? (O(),
                                                    A(
                                                        `div`,
                                                        {
                                                            key: 0,
                                                            'data-description': ``,
                                                            class: L(
                                                                B(Uc)(
                                                                    e.descriptionClass,
                                                                    te.value,
                                                                    e.classes
                                                                        ?.description,
                                                                    e.toast
                                                                        .classes
                                                                        ?.description,
                                                                ),
                                                            ),
                                                        },
                                                        [
                                                            I.value
                                                                ? (O(),
                                                                  R(
                                                                      c(
                                                                          e
                                                                              .toast
                                                                              .description,
                                                                      ),
                                                                      V(
                                                                          N(
                                                                              {
                                                                                  key: 0,
                                                                              },
                                                                              e
                                                                                  .toast
                                                                                  .componentProps,
                                                                          ),
                                                                      ),
                                                                      null,
                                                                      16,
                                                                  ))
                                                                : (O(),
                                                                  A(
                                                                      m,
                                                                      {
                                                                          key: 1,
                                                                      },
                                                                      [
                                                                          he(
                                                                              P(
                                                                                  e
                                                                                      .toast
                                                                                      .description,
                                                                              ),
                                                                              1,
                                                                          ),
                                                                      ],
                                                                      64,
                                                                  )),
                                                        ],
                                                        2,
                                                    ))
                                                  : y(`v-if`, !0),
                                          ],
                                          2,
                                      ),
                                      e.toast.cancel
                                          ? (O(),
                                            A(
                                                `button`,
                                                {
                                                    key: 1,
                                                    style: se(
                                                        e.toast
                                                            .cancelButtonStyle ||
                                                            e.cancelButtonStyle,
                                                    ),
                                                    class: L(
                                                        B(Uc)(
                                                            e.classes
                                                                ?.cancelButton,
                                                            e.toast.classes
                                                                ?.cancelButton,
                                                        ),
                                                    ),
                                                    'data-button': ``,
                                                    'data-cancel': ``,
                                                    onClick: (t[0] ||= (t) => {
                                                        B(Nc)(e.toast.cancel) &&
                                                            D.value &&
                                                            (e.toast.cancel.onClick?.(
                                                                t,
                                                            ),
                                                            H());
                                                    }),
                                                },
                                                P(
                                                    B(Nc)(e.toast.cancel)
                                                        ? e.toast.cancel?.label
                                                        : e.toast.cancel,
                                                ),
                                                7,
                                            ))
                                          : y(`v-if`, !0),
                                      e.toast.action
                                          ? (O(),
                                            A(
                                                `button`,
                                                {
                                                    key: 2,
                                                    style: se(
                                                        e.toast
                                                            .actionButtonStyle ||
                                                            e.actionButtonStyle,
                                                    ),
                                                    class: L(
                                                        B(Uc)(
                                                            e.classes
                                                                ?.actionButton,
                                                            e.toast.classes
                                                                ?.actionButton,
                                                        ),
                                                    ),
                                                    'data-button': ``,
                                                    'data-action': ``,
                                                    onClick: (t[1] ||= (t) => {
                                                        B(Nc)(e.toast.action) &&
                                                            (e.toast.action.onClick?.(
                                                                t,
                                                            ),
                                                            !t.defaultPrevented &&
                                                                H());
                                                    }),
                                                },
                                                P(
                                                    B(Nc)(e.toast.action)
                                                        ? e.toast.action?.label
                                                        : e.toast.action,
                                                ),
                                                7,
                                            ))
                                          : y(`v-if`, !0),
                                  ],
                                  64,
                              )),
                    ],
                    46,
                    Kc,
                )
            );
        },
    }),
    Yc = (e, t) => {
        let n = e.__vccOpts || e;
        for (let [e, r] of t) n[e] = r;
        return n;
    },
    Xc = {},
    Zc = {
        xmlns: `http://www.w3.org/2000/svg`,
        width: `12`,
        height: `12`,
        viewBox: `0 0 24 24`,
        fill: `none`,
        stroke: `currentColor`,
        'stoke-width': `1.5`,
        'stroke-linecap': `round`,
        'stroke-linejoin': `round`,
    };
function Qc(e, t) {
    return (
        O(),
        A(
            `svg`,
            Zc,
            (t[0] ||= [
                b(`line`, { x1: `18`, y1: `6`, x2: `6`, y2: `18` }, null, -1),
                b(`line`, { x1: `6`, y1: `6`, x2: `18`, y2: `18` }, null, -1),
            ]),
        )
    );
}
var $c = Yc(Xc, [[`render`, Qc]]),
    el = [`data-visible`],
    tl = { class: `sonner-spinner` },
    nl = M({
        __name: `Loader`,
        props: { visible: { type: Boolean } },
        setup(e) {
            let t = Array(12).fill(0);
            return (e, n) => (
                O(),
                A(
                    `div`,
                    {
                        class: `sonner-loading-wrapper`,
                        'data-visible': e.visible,
                    },
                    [
                        b(`div`, tl, [
                            (O(!0),
                            A(
                                m,
                                null,
                                ie(
                                    B(t),
                                    (e) => (
                                        O(),
                                        A(`div`, {
                                            key: `spinner-bar-${e}`,
                                            class: `sonner-loading-bar`,
                                        })
                                    ),
                                ),
                                128,
                            )),
                        ]),
                    ],
                    8,
                    el,
                )
            );
        },
    }),
    rl = {},
    il = {
        xmlns: `http://www.w3.org/2000/svg`,
        viewBox: `0 0 20 20`,
        fill: `currentColor`,
        height: `20`,
        width: `20`,
    };
function al(e, t) {
    return (
        O(),
        A(
            `svg`,
            il,
            (t[0] ||= [
                b(
                    `path`,
                    {
                        'fill-rule': `evenodd`,
                        d: `M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z`,
                        'clip-rule': `evenodd`,
                    },
                    null,
                    -1,
                ),
            ]),
        )
    );
}
var ol = Yc(rl, [[`render`, al]]),
    sl = {},
    cl = {
        xmlns: `http://www.w3.org/2000/svg`,
        viewBox: `0 0 20 20`,
        fill: `currentColor`,
        height: `20`,
        width: `20`,
    };
function ll(e, t) {
    return (
        O(),
        A(
            `svg`,
            cl,
            (t[0] ||= [
                b(
                    `path`,
                    {
                        'fill-rule': `evenodd`,
                        d: `M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a.75.75 0 000 1.5h.253a.25.25 0 01.244.304l-.459 2.066A1.75 1.75 0 0010.747 15H11a.75.75 0 000-1.5h-.253a.25.25 0 01-.244-.304l.459-2.066A1.75 1.75 0 009.253 9H9z`,
                        'clip-rule': `evenodd`,
                    },
                    null,
                    -1,
                ),
            ]),
        )
    );
}
var ul = Yc(sl, [[`render`, ll]]),
    dl = {},
    fl = {
        xmlns: `http://www.w3.org/2000/svg`,
        viewBox: `0 0 24 24`,
        fill: `currentColor`,
        height: `20`,
        width: `20`,
    };
function pl(e, t) {
    return (
        O(),
        A(
            `svg`,
            fl,
            (t[0] ||= [
                b(
                    `path`,
                    {
                        'fill-rule': `evenodd`,
                        d: `M9.401 3.003c1.155-2 4.043-2 5.197 0l7.355 12.748c1.154 2-.29 4.5-2.599 4.5H4.645c-2.309 0-3.752-2.5-2.598-4.5L9.4 3.003zM12 8.25a.75.75 0 01.75.75v3.75a.75.75 0 01-1.5 0V9a.75.75 0 01.75-.75zm0 8.25a.75.75 0 100-1.5.75.75 0 000 1.5z`,
                        'clip-rule': `evenodd`,
                    },
                    null,
                    -1,
                ),
            ]),
        )
    );
}
var ml = Yc(dl, [[`render`, pl]]),
    hl = {},
    gl = {
        xmlns: `http://www.w3.org/2000/svg`,
        viewBox: `0 0 20 20`,
        fill: `currentColor`,
        height: `20`,
        width: `20`,
    };
function _l(e, t) {
    return (
        O(),
        A(
            `svg`,
            gl,
            (t[0] ||= [
                b(
                    `path`,
                    {
                        'fill-rule': `evenodd`,
                        d: `M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-5a.75.75 0 01.75.75v4.5a.75.75 0 01-1.5 0v-4.5A.75.75 0 0110 5zm0 10a1 1 0 100-2 1 1 0 000 2z`,
                        'clip-rule': `evenodd`,
                    },
                    null,
                    -1,
                ),
            ]),
        )
    );
}
var vl = Yc(hl, [[`render`, _l]]),
    yl = [`aria-label`],
    bl = [
        `data-sonner-theme`,
        `dir`,
        `data-theme`,
        `data-rich-colors`,
        `data-y-position`,
        `data-x-position`,
    ],
    xl = typeof window < `u` && typeof document < `u`;
function Sl() {
    if (typeof window > `u` || typeof document > `u`) return `ltr`;
    let e = document.documentElement.getAttribute(`dir`);
    return e === `auto` || !e
        ? window.getComputedStyle(document.documentElement).direction
        : e;
}
var Cl = M({
        name: `Toaster`,
        inheritAttrs: !1,
        __name: `Toaster`,
        props: {
            id: {},
            invert: { type: Boolean, default: !1 },
            theme: { default: `light` },
            position: { default: `bottom-right` },
            closeButtonPosition: { default: `top-left` },
            hotkey: { default: () => [`altKey`, `KeyT`] },
            richColors: { type: Boolean, default: !1 },
            expand: { type: Boolean, default: !1 },
            duration: {},
            gap: { default: zc },
            visibleToasts: { default: Pc },
            closeButton: { type: Boolean, default: !1 },
            toastOptions: { default: () => ({}) },
            class: { default: `` },
            style: {},
            offset: { default: Fc },
            mobileOffset: { default: Ic },
            dir: { default: `auto` },
            swipeDirections: {},
            icons: {},
            containerAriaLabel: { default: `Notifications` },
        },
        setup(e) {
            let t = e,
                n = oe(),
                r = z([]),
                i = h(() =>
                    t.id
                        ? r.value.filter((e) => e.toasterId === t.id)
                        : r.value.filter((e) => !e.toasterId),
                );
            function a(e, t) {
                return i.value.filter(
                    (n) => (!n.position && t === 0) || n.position === e,
                );
            }
            let o = h(() => {
                    let e = i.value
                        .filter((e) => e.position)
                        .map((e) => e.position);
                    return e.length > 0
                        ? Array.from(new Set([t.position].concat(e)))
                        : [t.position];
                }),
                s = h(() => {
                    let e = {};
                    return (
                        o.value.forEach((t) => {
                            e[t] = r.value.filter((e) => e.position === t);
                        }),
                        e
                    );
                }),
                c = z([]),
                u = z({}),
                d = z(!1);
            U(() => {
                o.value.forEach((e) => {
                    e in u.value || (u.value[e] = !1);
                });
            });
            let f = z(
                    t.theme === `system`
                        ? typeof window < `u` &&
                          window.matchMedia &&
                          window.matchMedia(`(prefers-color-scheme: dark)`)
                              .matches
                            ? `dark`
                            : `light`
                        : t.theme,
                ),
                p = z(null),
                g = z(null),
                _ = z(!1),
                v = t.hotkey
                    .join(`+`)
                    .replace(/Key/g, ``)
                    .replace(/Digit/g, ``);
            function x(e) {
                (r.value.find((t) => t.id === e.id)?.delete || Z.dismiss(e.id),
                    (r.value = r.value.filter(({ id: t }) => t !== e.id)),
                    setTimeout(() => {
                        r.value.find((t) => t.id === e.id) ||
                            (c.value = c.value.filter(
                                (t) => t.toastId !== e.id,
                            ));
                    }, 250));
            }
            function S(e) {
                _.value &&
                    !e.currentTarget?.contains?.(e.relatedTarget) &&
                    ((_.value = !1),
                    (g.value &&= (g.value.focus({ preventScroll: !0 }), null)));
            }
            function C(e) {
                (e.target instanceof HTMLElement &&
                    e.target.dataset.dismissible === `false`) ||
                    _.value ||
                    ((_.value = !0), (g.value = e.relatedTarget));
            }
            function w(e) {
                (e.target &&
                    e.target instanceof HTMLElement &&
                    e.target.dataset.dismissible === `false`) ||
                    (d.value = !0);
            }
            (U((e) => {
                e(
                    Z.subscribe((e) => {
                        e.dismiss
                            ? requestAnimationFrame(() => {
                                  r.value = r.value.map((t) =>
                                      t.id === e.id ? { ...t, delete: !0 } : t,
                                  );
                              })
                            : l(() => {
                                  let t = r.value.findIndex(
                                      (t) => t.id === e.id,
                                  );
                                  t === -1
                                      ? (r.value = [e, ...r.value])
                                      : (r.value = [
                                            ...r.value.slice(0, t),
                                            { ...r.value[t], ...e },
                                            ...r.value.slice(t + 1),
                                        ]);
                              });
                    }),
                );
            }),
                U((e) => {
                    if (typeof window > `u`) return;
                    if (t.theme !== `system`) {
                        f.value = t.theme;
                        return;
                    }
                    let n = window.matchMedia(`(prefers-color-scheme: dark)`),
                        r = (e) => {
                            f.value = e ? `dark` : `light`;
                        };
                    r(n.matches);
                    let i = (e) => {
                        r(e.matches);
                    };
                    try {
                        n.addEventListener(`change`, i);
                    } catch {
                        n.addListener(i);
                    }
                    e(() => {
                        try {
                            n.removeEventListener(`change`, i);
                        } catch {
                            n.removeListener(i);
                        }
                    });
                }),
                U(() => {
                    p.value &&
                        g.value &&
                        (g.value.focus({ preventScroll: !0 }),
                        (g.value = null),
                        (_.value = !1));
                }),
                U(() => {
                    r.value.length <= 1 &&
                        Object.keys(u.value).forEach((e) => {
                            u.value[e] = !1;
                        });
                }),
                U((e) => {
                    function n(e) {
                        let n = t.hotkey.every((t) => e[t] || e.code === t),
                            r = Array.isArray(p.value) ? p.value[0] : p.value;
                        n &&
                            (o.value.forEach((e) => {
                                u.value[e] = !0;
                            }),
                            r?.focus());
                        let i =
                            document.activeElement === p.value ||
                            r?.contains(document.activeElement);
                        e.code === `Escape` &&
                            i &&
                            o.value.forEach((e) => {
                                u.value[e] = !1;
                            });
                    }
                    xl &&
                        (document.addEventListener(`keydown`, n),
                        e(() => {
                            document.removeEventListener(`keydown`, n);
                        }));
                }));
            function T(e) {
                let t = e.currentTarget,
                    n =
                        t.getAttribute(`data-y-position`) +
                        `-` +
                        t.getAttribute(`data-x-position`);
                u.value[n] = !0;
            }
            function D(e) {
                if (!d.value) {
                    let t = e.currentTarget,
                        n =
                            t.getAttribute(`data-y-position`) +
                            `-` +
                            t.getAttribute(`data-x-position`);
                    u.value[n] = !1;
                }
            }
            function ee() {
                Object.keys(u.value).forEach((e) => {
                    u.value[e] = !1;
                });
            }
            function te() {
                d.value = !1;
            }
            function ne(e) {
                c.value = e;
            }
            function re(e) {
                let t = c.value.findIndex((t) => t.toastId === e.toastId);
                if (t !== -1) c.value[t] = e;
                else {
                    let t = c.value.findIndex((t) => t.position === e.position);
                    t === -1 ? c.value.unshift(e) : c.value.splice(t, 0, e);
                }
            }
            return (e, r) => (
                O(),
                A(
                    m,
                    null,
                    [
                        y(
                            ` Remove item from normal navigation flow, only available via hotkey `,
                        ),
                        b(
                            `section`,
                            {
                                'aria-label': `${e.containerAriaLabel} ${B(v)}`,
                                tabIndex: -1,
                                'aria-live': `polite`,
                                'aria-relevant': `additions text`,
                                'aria-atomic': `false`,
                            },
                            [
                                (O(!0),
                                A(
                                    m,
                                    null,
                                    ie(
                                        o.value,
                                        (r, i) => (
                                            O(),
                                            A(
                                                `ol`,
                                                N(
                                                    {
                                                        key: r,
                                                        ref_for: !0,
                                                        ref_key: `listRef`,
                                                        ref: p,
                                                        'data-sonner-toaster': ``,
                                                        'data-sonner-theme':
                                                            f.value,
                                                        class: t.class,
                                                        dir:
                                                            e.dir === `auto`
                                                                ? Sl()
                                                                : e.dir,
                                                        tabIndex: -1,
                                                        'data-theme': e.theme,
                                                        'data-rich-colors':
                                                            e.richColors,
                                                        'data-y-position':
                                                            r.split(`-`)[0],
                                                        'data-x-position':
                                                            r.split(`-`)[1],
                                                        style: {
                                                            '--front-toast-height': `${c.value[0]?.height || 0}px`,
                                                            '--width': `${B(Rc)}px`,
                                                            '--gap': `${e.gap}px`,
                                                            ...e.style,
                                                            ...B(n).style,
                                                            ...B(Gc)(
                                                                e.offset,
                                                                e.mobileOffset,
                                                            ),
                                                        },
                                                    },
                                                    { ref_for: !0 },
                                                    e.$attrs,
                                                    {
                                                        onBlur: S,
                                                        onFocus: C,
                                                        onMouseenter: T,
                                                        onMousemove: T,
                                                        onMouseleave: D,
                                                        onDragend: ee,
                                                        onPointerdown: w,
                                                        onPointerup: te,
                                                    },
                                                ),
                                                [
                                                    (O(!0),
                                                    A(
                                                        m,
                                                        null,
                                                        ie(
                                                            a(r, i),
                                                            (n, i) => (
                                                                O(),
                                                                R(
                                                                    Jc,
                                                                    {
                                                                        key: n.id,
                                                                        heights:
                                                                            c.value,
                                                                        icons: e.icons,
                                                                        index: i,
                                                                        toast: n,
                                                                        defaultRichColors:
                                                                            e.richColors,
                                                                        duration:
                                                                            e
                                                                                .toastOptions
                                                                                ?.duration ??
                                                                            e.duration,
                                                                        class: L(
                                                                            e
                                                                                .toastOptions
                                                                                ?.class ??
                                                                                ``,
                                                                        ),
                                                                        descriptionClass:
                                                                            e
                                                                                .toastOptions
                                                                                ?.descriptionClass,
                                                                        invert: e.invert,
                                                                        visibleToasts:
                                                                            e.visibleToasts,
                                                                        closeButton:
                                                                            e
                                                                                .toastOptions
                                                                                ?.closeButton ??
                                                                            e.closeButton,
                                                                        interacting:
                                                                            d.value,
                                                                        position:
                                                                            r,
                                                                        closeButtonPosition:
                                                                            e
                                                                                .toastOptions
                                                                                ?.closeButtonPosition ??
                                                                            e.closeButtonPosition,
                                                                        style: se(
                                                                            e
                                                                                .toastOptions
                                                                                ?.style,
                                                                        ),
                                                                        unstyled:
                                                                            e
                                                                                .toastOptions
                                                                                ?.unstyled,
                                                                        classes:
                                                                            e
                                                                                .toastOptions
                                                                                ?.classes,
                                                                        cancelButtonStyle:
                                                                            e
                                                                                .toastOptions
                                                                                ?.cancelButtonStyle,
                                                                        actionButtonStyle:
                                                                            e
                                                                                .toastOptions
                                                                                ?.actionButtonStyle,
                                                                        'close-button-aria-label':
                                                                            e
                                                                                .toastOptions
                                                                                ?.closeButtonAriaLabel,
                                                                        toasts: s
                                                                            .value[
                                                                            r
                                                                        ],
                                                                        expandByDefault:
                                                                            e.expand,
                                                                        gap: e.gap,
                                                                        expanded:
                                                                            u
                                                                                .value[
                                                                                r
                                                                            ] ||
                                                                            !1,
                                                                        swipeDirections:
                                                                            t.swipeDirections,
                                                                        'onUpdate:heights':
                                                                            ne,
                                                                        'onUpdate:height':
                                                                            re,
                                                                        onRemoveToast:
                                                                            x,
                                                                    },
                                                                    {
                                                                        'close-icon':
                                                                            E(
                                                                                () => [
                                                                                    k(
                                                                                        e.$slots,
                                                                                        `close-icon`,
                                                                                        {},
                                                                                        () => [
                                                                                            I(
                                                                                                $c,
                                                                                            ),
                                                                                        ],
                                                                                    ),
                                                                                ],
                                                                            ),
                                                                        'loading-icon':
                                                                            E(
                                                                                () => [
                                                                                    k(
                                                                                        e.$slots,
                                                                                        `loading-icon`,
                                                                                        {},
                                                                                        () => [
                                                                                            I(
                                                                                                nl,
                                                                                                {
                                                                                                    visible:
                                                                                                        n.type ===
                                                                                                        `loading`,
                                                                                                },
                                                                                                null,
                                                                                                8,
                                                                                                [
                                                                                                    `visible`,
                                                                                                ],
                                                                                            ),
                                                                                        ],
                                                                                    ),
                                                                                ],
                                                                            ),
                                                                        'success-icon':
                                                                            E(
                                                                                () => [
                                                                                    k(
                                                                                        e.$slots,
                                                                                        `success-icon`,
                                                                                        {},
                                                                                        () => [
                                                                                            I(
                                                                                                ol,
                                                                                            ),
                                                                                        ],
                                                                                    ),
                                                                                ],
                                                                            ),
                                                                        'error-icon':
                                                                            E(
                                                                                () => [
                                                                                    k(
                                                                                        e.$slots,
                                                                                        `error-icon`,
                                                                                        {},
                                                                                        () => [
                                                                                            I(
                                                                                                vl,
                                                                                            ),
                                                                                        ],
                                                                                    ),
                                                                                ],
                                                                            ),
                                                                        'warning-icon':
                                                                            E(
                                                                                () => [
                                                                                    k(
                                                                                        e.$slots,
                                                                                        `warning-icon`,
                                                                                        {},
                                                                                        () => [
                                                                                            I(
                                                                                                ml,
                                                                                            ),
                                                                                        ],
                                                                                    ),
                                                                                ],
                                                                            ),
                                                                        'info-icon':
                                                                            E(
                                                                                () => [
                                                                                    k(
                                                                                        e.$slots,
                                                                                        `info-icon`,
                                                                                        {},
                                                                                        () => [
                                                                                            I(
                                                                                                ul,
                                                                                            ),
                                                                                        ],
                                                                                    ),
                                                                                ],
                                                                            ),
                                                                        _: 2,
                                                                    },
                                                                    1032,
                                                                    [
                                                                        `heights`,
                                                                        `icons`,
                                                                        `index`,
                                                                        `toast`,
                                                                        `defaultRichColors`,
                                                                        `duration`,
                                                                        `class`,
                                                                        `descriptionClass`,
                                                                        `invert`,
                                                                        `visibleToasts`,
                                                                        `closeButton`,
                                                                        `interacting`,
                                                                        `position`,
                                                                        `closeButtonPosition`,
                                                                        `style`,
                                                                        `unstyled`,
                                                                        `classes`,
                                                                        `cancelButtonStyle`,
                                                                        `actionButtonStyle`,
                                                                        `close-button-aria-label`,
                                                                        `toasts`,
                                                                        `expandByDefault`,
                                                                        `gap`,
                                                                        `expanded`,
                                                                        `swipeDirections`,
                                                                    ],
                                                                )
                                                            ),
                                                        ),
                                                        128,
                                                    )),
                                                ],
                                                16,
                                                bl,
                                            )
                                        ),
                                    ),
                                    128,
                                )),
                            ],
                            8,
                            yl,
                        ),
                    ],
                    2112,
                )
            );
        },
    }),
    wl = M({
        __name: `Sonner`,
        props: {
            id: {},
            invert: { type: Boolean },
            theme: {},
            position: {},
            closeButtonPosition: {},
            hotkey: {},
            richColors: { type: Boolean },
            expand: { type: Boolean },
            duration: {},
            gap: {},
            visibleToasts: {},
            closeButton: { type: Boolean },
            toastOptions: {},
            class: {},
            style: {},
            offset: {},
            mobileOffset: {},
            dir: {},
            swipeDirections: {},
            icons: {},
            containerAriaLabel: {},
        },
        setup(e) {
            let t = e;
            return (e, n) => (
                O(),
                R(
                    B(Cl),
                    N(
                        {
                            class: B(W)(`toaster group`, t.class),
                            style: {
                                '--normal-bg': `var(--popover)`,
                                '--normal-text': `var(--popover-foreground)`,
                                '--normal-border': `var(--border)`,
                                '--border-radius': `var(--radius)`,
                            },
                        },
                        t,
                    ),
                    {
                        'success-icon': E(() => [
                            I(B(Eo), { class: `size-4` }),
                        ]),
                        'info-icon': E(() => [I(B(ko), { class: `size-4` })]),
                        'warning-icon': E(() => [
                            I(B(Ro), { class: `size-4` }),
                        ]),
                        'error-icon': E(() => [I(B(Po), { class: `size-4` })]),
                        'loading-icon': E(() => [
                            b(`div`, null, [
                                I(B(jo), { class: `size-4 animate-spin` }),
                            ]),
                        ]),
                        'close-icon': E(() => [I(B(zo), { class: `size-4` })]),
                        _: 1,
                    },
                    16,
                    [`class`],
                )
            );
        },
    }),
    Tl = M({
        __name: `AppSidebarLayout`,
        props: { breadcrumbs: { default: () => [] } },
        setup(e) {
            return (t, n) => (
                O(),
                R(
                    Ss,
                    { variant: `sidebar` },
                    {
                        default: E(() => [
                            I(vc),
                            I(
                                bs,
                                {
                                    variant: `sidebar`,
                                    class: `min-w-0 overflow-x-clip`,
                                },
                                {
                                    default: E(() => [
                                        I(
                                            Oc,
                                            { breadcrumbs: e.breadcrumbs },
                                            null,
                                            8,
                                            [`breadcrumbs`],
                                        ),
                                        k(t.$slots, `default`),
                                    ]),
                                    _: 3,
                                },
                            ),
                            I(B(wl)),
                        ]),
                        _: 3,
                    },
                )
            );
        },
    }),
    El = M({
        __name: `AppLayout`,
        props: { breadcrumbs: { default: () => [] } },
        setup(e) {
            return (t, n) => (
                O(),
                R(
                    Tl,
                    { breadcrumbs: e.breadcrumbs },
                    { default: E(() => [k(t.$slots, `default`)]), _: 3 },
                    8,
                    [`breadcrumbs`],
                )
            );
        },
    }),
    Dl = {
        class: `flex min-h-svh flex-col items-center justify-center gap-6 bg-background p-6 md:p-10`,
    },
    Ol = { class: `w-full max-w-sm` },
    kl = { class: `flex flex-col gap-8` },
    Al = { class: `flex flex-col items-center gap-4` },
    jl = { class: `mb-1 flex h-9 w-9 items-center justify-center rounded-md` },
    Ml = { class: `sr-only` },
    Nl = { class: `space-y-2 text-center` },
    Pl = { class: `text-xl font-medium` },
    Fl = { class: `text-center text-sm text-muted-foreground` },
    Il = M({
        __name: `AuthSimpleLayout`,
        props: { title: {}, description: {} },
        setup(e) {
            return (t, n) => (
                O(),
                A(`div`, Dl, [
                    b(`div`, Ol, [
                        b(`div`, kl, [
                            b(`div`, Al, [
                                I(
                                    B(de),
                                    {
                                        href: B(tc)(),
                                        class: `flex flex-col items-center gap-2 font-medium`,
                                    },
                                    {
                                        default: E(() => [
                                            b(`div`, jl, [
                                                I(Cs, {
                                                    class: `size-9 fill-current text-[var(--foreground)] dark:text-white`,
                                                }),
                                            ]),
                                            b(`span`, Ml, P(e.title), 1),
                                        ]),
                                        _: 1,
                                    },
                                    8,
                                    [`href`],
                                ),
                                b(`div`, Nl, [
                                    b(`h1`, Pl, P(e.title), 1),
                                    b(`p`, Fl, P(e.description), 1),
                                ]),
                            ]),
                            k(t.$slots, `default`),
                        ]),
                    ]),
                ])
            );
        },
    }),
    Ll = M({
        __name: `AuthLayout`,
        props: { title: { default: `` }, description: { default: `` } },
        setup(e) {
            return (t, n) => (
                O(),
                R(
                    Il,
                    { title: e.title, description: e.description },
                    { default: E(() => [k(t.$slots, `default`)]), _: 3 },
                    8,
                    [`title`, `description`],
                )
            );
        },
    }),
    Rl = { key: 0, class: `text-sm text-muted-foreground` },
    zl = M({
        __name: `Heading`,
        props: { title: {}, description: {}, variant: { default: `default` } },
        setup(e) {
            return (t, n) => (
                O(),
                A(
                    `header`,
                    {
                        class: L(
                            e.variant === `small` ? `` : `mb-8 space-y-0.5`,
                        ),
                    },
                    [
                        b(
                            `h2`,
                            {
                                class: L(
                                    e.variant === `small`
                                        ? `mb-0.5 text-base font-medium`
                                        : `text-xl font-semibold tracking-tight`,
                                ),
                            },
                            P(e.title),
                            3,
                        ),
                        e.description
                            ? (O(), A(`p`, Rl, P(e.description), 1))
                            : y(``, !0),
                    ],
                    2,
                )
            );
        },
    }),
    Q = (e) => ({ url: Q.url(e), method: `get` });
((Q.definition = { methods: [`get`, `head`], url: `/settings/appearance` }),
    (Q.url = (e) => Q.definition.url + Ue(e)),
    (Q.get = (e) => ({ url: Q.url(e), method: `get` })),
    (Q.head = (e) => ({ url: Q.url(e), method: `head` })));
var Bl = (e) => ({ action: Q.url(e), method: `get` });
((Bl.get = (e) => ({ action: Q.url(e), method: `get` })),
    (Bl.head = (e) => ({
        action: Q.url({
            [e?.mergeQuery ? `mergeQuery` : `query`]: {
                _method: `HEAD`,
                ...(e?.query ?? e?.mergeQuery ?? {}),
            },
        }),
        method: `get`,
    })),
    (Q.form = Bl),
    Object.assign(Q, Q));
var $ = (e) => ({ url: $.url(e), method: `get` });
(($.definition = { methods: [`get`, `head`], url: `/settings/security` }),
    ($.url = (e) => $.definition.url + Ue(e)),
    ($.get = (e) => ({ url: $.url(e), method: `get` })),
    ($.head = (e) => ({ url: $.url(e), method: `head` })));
var Vl = (e) => ({ action: $.url(e), method: `get` });
((Vl.get = (e) => ({ action: $.url(e), method: `get` })),
    (Vl.head = (e) => ({
        action: $.url({
            [e?.mergeQuery ? `mergeQuery` : `query`]: {
                _method: `HEAD`,
                ...(e?.query ?? e?.mergeQuery ?? {}),
            },
        }),
        method: `get`,
    })),
    ($.form = Vl),
    Object.assign($, $));
var Hl = { class: `px-4 py-6` },
    Ul = { class: `flex flex-col lg:flex-row lg:space-x-12` },
    Wl = { class: `w-full max-w-xl lg:w-48` },
    Gl = {
        class: `flex flex-col space-y-1 space-x-0`,
        'aria-label': `Settings`,
    },
    Kl = { class: `flex-1 md:max-w-2xl` },
    ql = { class: `max-w-xl space-y-12` },
    Jl = M({
        __name: `Layout`,
        setup(e) {
            let t = [
                    { title: `Profile`, href: X() },
                    { title: `Security`, href: $() },
                    { title: `Appearance`, href: Q() },
                ],
                { isCurrentOrParentUrl: n } = Ms();
            return (e, r) => (
                O(),
                A(`div`, Hl, [
                    I(zl, {
                        title: `Settings`,
                        description: `Manage your profile and account settings`,
                    }),
                    b(`div`, Ul, [
                        b(`aside`, Wl, [
                            b(`nav`, Gl, [
                                (O(),
                                A(
                                    m,
                                    null,
                                    ie(t, (e) =>
                                        I(
                                            B(Ce),
                                            {
                                                key: B(be)(e.href),
                                                variant: `ghost`,
                                                class: L([
                                                    `w-full justify-start`,
                                                    {
                                                        'bg-muted': B(n)(
                                                            e.href,
                                                        ),
                                                    },
                                                ]),
                                                'as-child': ``,
                                            },
                                            {
                                                default: E(() => [
                                                    I(
                                                        B(de),
                                                        { href: e.href },
                                                        {
                                                            default: E(() => [
                                                                (O(),
                                                                R(c(e.icon), {
                                                                    class: `h-4 w-4`,
                                                                })),
                                                                he(
                                                                    ` ` +
                                                                        P(
                                                                            e.title,
                                                                        ),
                                                                    1,
                                                                ),
                                                            ]),
                                                            _: 2,
                                                        },
                                                        1032,
                                                        [`href`],
                                                    ),
                                                ]),
                                                _: 2,
                                            },
                                            1032,
                                            [`class`],
                                        ),
                                    ),
                                    64,
                                )),
                            ]),
                        ]),
                        I(B(_s), { class: `my-6 lg:hidden` }),
                        b(`div`, Kl, [
                            b(`section`, ql, [k(e.$slots, `default`)]),
                        ]),
                    ]),
                ])
            );
        },
    });
function Yl() {
    ce.on(`flash`, (e) => {
        let t = e.detail?.flash?.toast;
        t && Mc[t.type](t.message);
    });
}
var Xl = `Laravel`;
(me({
    resolve: async (e, t) => {
        let n = Object.assign({
                './pages/Dashboard.vue': () =>
                    Xe(
                        () => import(`./Dashboard-CL_5XMyH.js`),
                        __vite__mapDeps([0, 1, 2, 3]),
                    ),
                './pages/Welcome.vue': () =>
                    Xe(
                        () => import(`./Welcome-BxnZkak1.js`),
                        __vite__mapDeps([4, 1]),
                    ),
                './pages/admin/blogs/Edit.vue': () =>
                    Xe(
                        () => import(`./Edit-C_LkuMN4.js`),
                        __vite__mapDeps([5, 1]),
                    ),
                './pages/admin/blogs/Index.vue': () =>
                    Xe(
                        () => import(`./Index-CrAnUC4U.js`),
                        __vite__mapDeps([6, 1]),
                    ),
                './pages/admin/contacts/Index.vue': () =>
                    Xe(
                        () => import(`./Index-Bu4bpUp2.js`),
                        __vite__mapDeps([7, 1, 3, 8, 9]),
                    ),
                './pages/admin/contacts/Show.vue': () =>
                    Xe(
                        () => import(`./Show-B-_1Fu82.js`),
                        __vite__mapDeps([10, 1, 8, 3, 11, 12, 9, 2]),
                    ),
                './pages/auth/ForgotPassword.vue': () =>
                    Xe(
                        () => import(`./ForgotPassword-CwBxrjxw.js`),
                        __vite__mapDeps([
                            13, 1, 8, 3, 11, 12, 9, 14, 15, 16, 17,
                        ]),
                    ),
                './pages/auth/Login.vue': () =>
                    Xe(
                        () => import(`./Login-Bf0sIYAh.js`),
                        __vite__mapDeps([
                            18, 19, 1, 8, 3, 12, 9, 11, 20, 21, 17, 14, 15, 16,
                        ]),
                    ),
                './pages/auth/ResetPassword.vue': () =>
                    Xe(
                        () => import(`./ResetPassword-DLJK8Of8.js`),
                        __vite__mapDeps([
                            22, 1, 8, 3, 11, 12, 9, 21, 20, 15, 16, 17,
                        ]),
                    ),
                './pages/auth/VerifyEmail.vue': () =>
                    Xe(
                        () => import(`./VerifyEmail-BXApdkLX.js`),
                        __vite__mapDeps([23, 1, 8, 3, 14, 15, 24, 17]),
                    ),
                './pages/settings/Appearance.vue': () =>
                    Xe(
                        () => import(`./Appearance-DCpkKtiO.js`),
                        __vite__mapDeps([25, 1, 20]),
                    ),
                './pages/settings/Profile.vue': () =>
                    Xe(
                        () => import(`./Profile-CCMFSBwE.js`),
                        __vite__mapDeps([
                            26, 19, 1, 8, 3, 12, 9, 11, 21, 20, 17, 24,
                        ]),
                    ),
                './pages/settings/Security.vue': () =>
                    Xe(
                        () => import(`./Security-C3sL8zRk.js`),
                        __vite__mapDeps([27, 1, 8, 3, 11, 12, 9, 21, 20, 17]),
                    ),
            }),
            r = await (n[`./pages/${e}.vue`] || n[`./Pages/${e}.vue`])?.();
        if (!r) throw Error(`Page not found: ${e}`);
        return r.default ?? r;
    },
    title: (e) => (e ? `${e} - ${Xl}` : Xl),
    layout: (e) => {
        switch (!0) {
            case e.startsWith(`auth/`):
                return Ll;
            case e.startsWith(`settings/`):
                return [El, Jl];
            default:
                return El;
        }
    },
    withApp: (e) => {
        e.directive(`focus`, {
            mounted: (e, t) => {
                t.value !== !1 && e.focus();
            },
        });
    },
    progress: { color: `#4B5563` },
}),
    rt(),
    Yl(),
    We());
export {
    Jt as C,
    Xt as S,
    at as T,
    Vn as _,
    Y as a,
    In as b,
    zo as c,
    Zn as d,
    Xn as f,
    Hn as g,
    Wn as h,
    X as i,
    jo as l,
    Gn as m,
    Q as n,
    Zs as o,
    Qn as p,
    zl as r,
    $s as s,
    $ as t,
    Ta as u,
    zn as v,
    qt as w,
    Zt as x,
    Ln as y,
};
