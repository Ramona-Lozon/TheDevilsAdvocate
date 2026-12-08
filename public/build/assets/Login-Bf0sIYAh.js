import { c as e, n as t, r as n, t as r } from './Presence-F2V9A5Y_.js';
import {
    $t as i,
    At as a,
    F as o,
    G as s,
    J as c,
    K as l,
    Lt as u,
    Nt as d,
    O as ee,
    Qt as f,
    Sn as p,
    Ut as m,
    Vt as h,
    Xn as g,
    Xt as _,
    Y as v,
    Yt as y,
    _n as b,
    cn as x,
    ft as S,
    it as C,
    k as te,
    kt as w,
    lr as T,
    mt as E,
    n as D,
    nt as O,
    q as k,
    r as A,
    rr as j,
    sr as M,
    tr as N,
    tt as P,
    wn as F,
} from './dist-BMYo8rjt.js';
import { t as I } from './utils-BqVolN9w.js';
import { n as L, t as R } from './button-Biq5J756.js';
import { a as z, c as B, d as ne, l as V } from './core-CN1QFHty.js';
import { n as H, r as U, t as W } from './Label-D2TPCLPE.js';
import { t as re } from './createLucideIcon-DRHpExBc.js';
import { t as ie } from './PasswordInput-BfNUPGZg.js';
import { o as ae } from './shared-C16swrWB.js';
import { n as oe } from './wayfinder-Dp7PqxvV.js';
import {
    d as se,
    f as ce,
    h as le,
    m as ue,
    p as de,
    u as fe,
    w as pe,
} from './app-CBkVokgF.js';
import { t as me } from './TextLink-DJ99aYdd.js';
import { t as he } from './Spinner-QFbI7aZh.js';
import { n as ge } from './password-DSVT9zkL.js';
function G(e) {
    return typeof e == `string` ? `'${e}'` : new ve().serialize(e);
}
var _e = ` _-,;:!?.'"()[]{}@*/\\&#%\`^+<=>|~$0123456789abcdefghijklmnopqrstuvwxyz`,
    K = (function () {
        let e = new Uint8Array(128);
        for (let t = 0; t < 69; t++) e[_e.charCodeAt(t)] = t + 1;
        for (let t = 65; t <= 90; t++) e[t] = e[t + 32];
        return e;
    })();
function q(e, t) {
    if (e === t) return 0;
    let n = Math.min(e.length, t.length),
        r = 0;
    for (let i = 0; i < n; i++) {
        let n = e.charCodeAt(i),
            a = t.charCodeAt(i);
        if (n === a) continue;
        let o = n < 128 && K[n] ? K[n] : n + 128,
            s = a < 128 && K[a] ? K[a] : a + 128;
        if (o !== s) return o < s ? -1 : 1;
        r === 0 && (r = n > a ? -1 : 1);
    }
    return e.length === t.length ? r : e.length < t.length ? -1 : 1;
}
var ve = (function () {
    class e {
        #e = new Map();
        compare(e, t) {
            let n = typeof e,
                r = typeof t;
            return n === `string` && r === `string`
                ? q(e, t)
                : n === `number` && r === `number`
                  ? e - t
                  : q(this.serialize(e, !0), this.serialize(t, !0));
        }
        serialize(e, t) {
            if (e === null) return `null`;
            switch (typeof e) {
                case `string`:
                    return t ? e : `'${e}'`;
                case `bigint`:
                    return `${e}n`;
                case `object`:
                    return this.$object(e);
                case `function`:
                    return this.$function(e);
            }
            return String(e);
        }
        serializeObject(e) {
            let t = Object.prototype.toString.call(e);
            if (t !== `[object Object]`)
                return this.serializeBuiltInType(
                    t.length < 10 ? `unknown:${t}` : t.slice(8, -1),
                    e,
                );
            let n = e.constructor,
                r = n === Object || n === void 0 ? `` : n.name;
            if (r !== `` && globalThis[r] === n)
                return this.serializeBuiltInType(r, e);
            if (`toJSON` in e && typeof e.toJSON == `function`) {
                let t = e.toJSON();
                return (
                    r +
                    (typeof t == `object` && t
                        ? this.$object(t)
                        : `(${this.serialize(t)})`)
                );
            }
            let i = Object.keys(e).sort(q),
                a = `${r}{`;
            for (let t = 0; t < i.length; t++) {
                let n = i[t];
                ((a += `${n}:${this.serialize(e[n])}`),
                    t < i.length - 1 && (a += `,`));
            }
            return a + `}`;
        }
        serializeBuiltInType(e, t) {
            let n = this[`$` + e];
            if (n) return n.call(this, t);
            if (typeof t.entries == `function`)
                return this.serializeObjectEntries(e, t.entries());
            throw Error(`Cannot serialize ${e}`);
        }
        serializeObjectEntries(e, t) {
            let n = Array.from(t).sort((e, t) => this.compare(e[0], t[0])),
                r = `${e}{`;
            for (let e = 0; e < n.length; e++) {
                let [t, i] = n[e];
                ((r += `${this.serialize(t, !0)}:${this.serialize(i)}`),
                    e < n.length - 1 && (r += `,`));
            }
            return r + `}`;
        }
        $object(e) {
            let t = this.#e.get(e);
            return (
                t === void 0 &&
                    (this.#e.set(e, `#${this.#e.size}`),
                    (t = this.serializeObject(e)),
                    this.#e.set(e, t)),
                t
            );
        }
        $function(e) {
            let t = Function.prototype.toString.call(e);
            return t.slice(-15) === `[native code] }`
                ? `${e.name || ``}()[native]`
                : `${e.name}(${e.length})${t.replace(/\s*\n\s*/g, ``)}`;
        }
        $Array(e) {
            let t = `[`;
            for (let n = 0; n < e.length; n++)
                ((t += this.serialize(e[n])), n < e.length - 1 && (t += `,`));
            return t + `]`;
        }
        $Date(e) {
            try {
                return `Date(${e.toISOString()})`;
            } catch {
                return `Date(null)`;
            }
        }
        $ArrayBuffer(e) {
            return `ArrayBuffer[${new Uint8Array(e).join(`,`)}]`;
        }
        $Set(e) {
            return `Set${this.$Array(Array.from(e).sort((e, t) => this.compare(e, t)))}`;
        }
        $Map(e) {
            return this.serializeObjectEntries(`Map`, e.entries());
        }
    }
    for (let t of [`Error`, `RegExp`, `URL`])
        e.prototype[`$` + t] = function (e) {
            return `${t}(${e})`;
        };
    for (let t of [
        `Int8Array`,
        `Uint8Array`,
        `Uint8ClampedArray`,
        `Int16Array`,
        `Uint16Array`,
        `Int32Array`,
        `Uint32Array`,
        `Float32Array`,
        `Float64Array`,
    ])
        e.prototype[`$` + t] = function (e) {
            return `${t}[${e.join(`,`)}]`;
        };
    for (let t of [`BigInt64Array`, `BigUint64Array`])
        e.prototype[`$` + t] = function (e) {
            return `${t}[${e.join(`n,`)}${e.length > 0 ? `n` : ``}]`;
        };
    return e;
})();
function J(e, t) {
    return e === t || G(e) === G(t);
}
function Y(e) {
    return e == null;
}
function X(e, t) {
    return Y(e) ? !1 : Array.isArray(e) ? e.some((e) => J(e, t)) : J(e, t);
}
function ye(e) {
    return s(() => !N(e) || !!B(e)?.closest(`form`));
}
function be() {
    let e = S()?.vnode?.scopeId;
    return e ? { [e]: `` } : {};
}
var Z = C({
        inheritAttrs: !1,
        __name: `VisuallyHiddenInputBubble`,
        props: {
            name: { type: String, required: !0 },
            value: { type: null, required: !0 },
            checked: { type: Boolean, required: !1, default: void 0 },
            required: { type: Boolean, required: !1 },
            disabled: { type: Boolean, required: !1 },
            feature: { type: String, required: !1, default: `fully-hidden` },
        },
        setup(e) {
            let t = e,
                { primitiveElement: n, currentElement: r } = pe(),
                i = s(() => t.checked ?? t.value);
            return (
                b(i, (e, t) => {
                    if (!r.value) return;
                    let n = r.value,
                        i = window.HTMLInputElement.prototype,
                        a = Object.getOwnPropertyDescriptor(i, `value`).set;
                    if (a && e !== t) {
                        let t = new Event(`input`, { bubbles: !0 }),
                            r = new Event(`change`, { bubbles: !0 });
                        (a.call(n, e), n.dispatchEvent(t), n.dispatchEvent(r));
                    }
                }),
                (e, r) => (
                    m(),
                    k(
                        ue,
                        w(
                            { ref_key: `primitiveElement`, ref: n },
                            { ...t, ...e.$attrs },
                            { as: `input` },
                        ),
                        null,
                        16,
                    )
                )
            );
        },
    }),
    xe = C({
        inheritAttrs: !1,
        __name: `VisuallyHiddenInput`,
        props: {
            name: { type: String, required: !0 },
            value: { type: null, required: !0 },
            checked: { type: Boolean, required: !1, default: void 0 },
            required: { type: Boolean, required: !1 },
            disabled: { type: Boolean, required: !1 },
            feature: { type: String, required: !1, default: `fully-hidden` },
        },
        setup(e) {
            let t = e,
                n = s(
                    () =>
                        typeof t.value == `object` &&
                        Array.isArray(t.value) &&
                        t.value.length === 0 &&
                        t.required,
                ),
                r = s(() =>
                    typeof t.value == `string` ||
                    typeof t.value == `number` ||
                    typeof t.value == `boolean` ||
                    t.value === null ||
                    t.value === void 0
                        ? [{ name: t.name, value: t.value }]
                        : typeof t.value == `object` && Array.isArray(t.value)
                          ? t.value.flatMap((e, n) =>
                                typeof e == `object`
                                    ? Object.entries(e).map(([e, r]) => ({
                                          name: `${t.name}[${n}][${e}]`,
                                          value: r,
                                      }))
                                    : { name: `${t.name}[${n}]`, value: e },
                            )
                          : t.value !== null &&
                              typeof t.value == `object` &&
                              !Array.isArray(t.value)
                            ? Object.entries(t.value).map(([e, n]) => ({
                                  name: `${t.name}[${e}]`,
                                  value: n,
                              }))
                            : [],
                );
            return (i, a) => (
                m(),
                v(
                    o,
                    null,
                    [
                        c(` We render single input if it's required `),
                        n.value
                            ? (m(),
                              k(
                                  Z,
                                  w(
                                      { key: e.name },
                                      { ...t, ...i.$attrs },
                                      { name: e.name, value: e.value },
                                  ),
                                  null,
                                  16,
                                  [`name`, `value`],
                              ))
                            : (m(!0),
                              v(
                                  o,
                                  { key: 1 },
                                  y(
                                      r.value,
                                      (e) => (
                                          m(),
                                          k(
                                              Z,
                                              w(
                                                  { key: e.name },
                                                  { ref_for: !0 },
                                                  { ...t, ...i.$attrs },
                                                  {
                                                      name: e.name,
                                                      value: e.value,
                                                  },
                                              ),
                                              null,
                                              16,
                                              [`name`, `value`],
                                          )
                                      ),
                                  ),
                                  128,
                              )),
                    ],
                    2112,
                )
            );
        },
    }),
    Se = C({
        __name: `RovingFocusItem`,
        props: {
            tabStopId: { type: String, required: !1 },
            focusable: { type: Boolean, required: !1, default: !0 },
            active: { type: Boolean, required: !1 },
            allowShiftKey: { type: Boolean, required: !1 },
            asChild: { type: Boolean, required: !1 },
            as: { type: null, required: !1, default: `span` },
        },
        setup(e) {
            let n = e,
                r = fe(),
                i = t(),
                o = s(() => n.tabStopId || i),
                c = s(() => r.currentTabStopId.value === o.value),
                { getItems: l, CollectionItem: d } = le();
            (u(() => {
                n.focusable && r.onFocusableItemAdd();
            }),
                h(() => {
                    n.focusable && r.onFocusableItemRemove();
                }),
                b(
                    () => n.focusable,
                    (e, t) => {
                        e !== t &&
                            (e
                                ? r.onFocusableItemAdd()
                                : r.onFocusableItemRemove());
                    },
                ));
            function ee(e) {
                if (e.defaultPrevented) return;
                if (e.key === `Tab` && e.shiftKey) {
                    r.onItemShiftTab();
                    return;
                }
                if (e.target !== e.currentTarget) return;
                let t = ce(e, r.orientation.value, r.dir.value);
                if (t !== void 0) {
                    if (
                        e.metaKey ||
                        e.ctrlKey ||
                        e.altKey ||
                        (!n.allowShiftKey && e.shiftKey)
                    )
                        return;
                    e.preventDefault();
                    let i = [
                        ...l()
                            .map((e) => e.ref)
                            .filter((e) => e.dataset.disabled !== ``),
                    ];
                    if (t === `last`) i.reverse();
                    else if (t === `prev` || t === `next`) {
                        t === `prev` && i.reverse();
                        let n = i.indexOf(e.currentTarget);
                        i = r.loop.value ? de(i, n + 1) : i.slice(n + 1);
                    }
                    a(() => se(i));
                }
            }
            let { forwardRef: f, currentElement: v } = z(),
                y = g();
            (b(
                v,
                (e) => {
                    y.value = e;
                },
                { immediate: !0, flush: `post` },
            ),
                V(y, `keydown`, ee));
            function x(e) {
                y.value = e.currentTarget;
            }
            return (t, n) => (
                m(),
                k(j(d), null, {
                    default: p(() => [
                        O(
                            j(L),
                            {
                                ref: j(f),
                                tabindex: c.value ? 0 : -1,
                                'data-orientation': j(r).orientation.value,
                                'data-active': e.active ? `` : void 0,
                                'data-disabled': e.focusable ? void 0 : ``,
                                as: e.as,
                                'as-child': e.asChild,
                                onMousedown: (n[0] ||= (t) => {
                                    e.focusable
                                        ? j(r).onItemFocus(o.value)
                                        : t.preventDefault();
                                }),
                                onFocus: (n[1] ||= (e) =>
                                    j(r).onItemFocus(o.value)),
                                onFocusin: x,
                            },
                            {
                                default: p(() => [_(t.$slots, `default`)]),
                                _: 3,
                            },
                            8,
                            [
                                `tabindex`,
                                `data-orientation`,
                                `data-active`,
                                `data-disabled`,
                                `as`,
                                `as-child`,
                            ],
                        ),
                    ]),
                    _: 3,
                })
            );
        },
    }),
    [Ce, we] = e(`CheckboxGroupRoot`),
    [Te, Ee] = e(`FieldRoot`);
function Q(e) {
    return e === `indeterminate`;
}
function De(e) {
    return Q(e) ? `indeterminate` : e ? `checked` : `unchecked`;
}
var [Oe, ke] = e(`CheckboxRoot`),
    Ae = C({
        inheritAttrs: !1,
        __name: `CheckboxRoot`,
        props: {
            defaultValue: { type: null, required: !1 },
            modelValue: { type: null, required: !1, default: void 0 },
            disabled: { type: Boolean, required: !1 },
            value: { type: null, required: !1, default: `on` },
            id: { type: String, required: !1 },
            trueValue: { type: null, required: !1, default: () => !0 },
            falseValue: { type: null, required: !1, default: () => !1 },
            asChild: { type: Boolean, required: !1 },
            as: { type: null, required: !1, default: `button` },
            name: { type: String, required: !1 },
            required: { type: Boolean, required: !1 },
        },
        emits: [`update:modelValue`],
        setup(e, { emit: t }) {
            let n = e,
                r = t,
                { forwardRef: a, currentElement: l } = z(),
                f = Ce(null),
                h = Te(null),
                g = ne(n, `modelValue`, r, {
                    defaultValue: n.defaultValue ?? n.falseValue,
                    passive: n.modelValue === void 0,
                }),
                y = s(() => {
                    let e = f?.max.value;
                    if (Y(e)) return !1;
                    let t = f.modelValue.value ?? [];
                    return !X(t, n.value) && t.length >= e;
                }),
                S = s(
                    () =>
                        !!(
                            f?.disabled.value ||
                            n.disabled ||
                            h?.disabled.value
                        ),
                ),
                C = s(() => S.value || y.value),
                T = s(() => !!h && !f),
                E = s(() => n.id ?? (T.value ? h?.fieldId.value : void 0)),
                D = s(() => n.name ?? h?.name.value),
                O = s(() => (h ? n.required || h.required.value : n.required)),
                A = s(() => J(g.value, n.trueValue)),
                M = s(() =>
                    Y(f?.modelValue.value)
                        ? g.value === `indeterminate`
                            ? `indeterminate`
                            : A.value
                        : X(f.modelValue.value, n.value),
                );
            function N() {
                if (C.value) return;
                let e = M.value !== !0;
                if (Y(f?.modelValue.value))
                    g.value === `indeterminate`
                        ? (g.value = n.trueValue)
                        : (g.value = A.value ? n.falseValue : n.trueValue);
                else {
                    let e = [...(f.modelValue.value || [])];
                    if (X(e, n.value)) {
                        let t = e.findIndex((e) => J(e, n.value));
                        e.splice(t, 1);
                    } else e.push(n.value);
                    f.modelValue.value = e;
                }
                T.value && h?.handleControlInput({ value: e });
            }
            b(M, (e) => {
                T.value && h?.reportControlState({ filled: e === !0 });
            });
            let P = ye(l),
                F = be(),
                I = x(),
                R = s(() => {
                    if (!I[`aria-label`])
                        return E.value && l.value
                            ? document.querySelector(`[for="${E.value}"]`)
                                  ?.innerText
                            : void 0;
                });
            function B() {
                let e = (e, t) => [e, t].filter(Boolean).join(` `) || void 0;
                return {
                    'aria-labelledby': e(
                        I[`aria-labelledby`],
                        T.value ? h?.labelId.value : void 0,
                    ),
                    'aria-describedby': e(
                        I[`aria-describedby`],
                        h?.describedBy.value,
                    ),
                    'aria-invalid':
                        I[`aria-invalid`] ?? (h?.invalid.value || void 0),
                };
            }
            function V() {
                h?.handleControlFocus();
            }
            function H() {
                T.value
                    ? h?.handleControlBlur()
                    : h?.reportControlState({ focused: !1, touched: !0 });
            }
            let U;
            return (
                u(() => {
                    T.value &&
                        (U = h?.registerControl({
                            id: () => E.value,
                            element: () => l.value,
                            getValue: () => M.value,
                            required: () => n.required,
                            isFilled: (e) => e === !0,
                        }));
                }),
                d(() => U?.()),
                ke({ disabled: S, state: M }),
                (t, n) => (
                    m(),
                    v(
                        o,
                        null,
                        [
                            (m(),
                            k(
                                i(j(f)?.rovingFocus.value ? j(Se) : j(L)),
                                w(
                                    {
                                        ...j(h)?.dataAttributes.value,
                                        ...t.$attrs,
                                        ...j(F),
                                        ...B(),
                                    },
                                    {
                                        id: E.value,
                                        ref: j(a),
                                        role: `checkbox`,
                                        'as-child': e.asChild,
                                        as: e.as,
                                        type:
                                            e.as === `button`
                                                ? `button`
                                                : void 0,
                                        'aria-checked': j(Q)(M.value)
                                            ? `mixed`
                                            : M.value,
                                        'aria-required': O.value,
                                        'aria-label':
                                            t.$attrs[`aria-label`] || R.value,
                                        'data-state': j(De)(M.value),
                                        'aria-disabled': C.value
                                            ? `true`
                                            : void 0,
                                        'data-disabled': S.value ? `` : void 0,
                                        disabled: S.value,
                                        focusable: j(f)?.rovingFocus.value
                                            ? !S.value
                                            : void 0,
                                        onKeydown: ee(
                                            te(() => {}, [`prevent`]),
                                            [`enter`],
                                        ),
                                        onClick: N,
                                        onFocus: V,
                                        onBlur: H,
                                    },
                                ),
                                {
                                    default: p(() => [
                                        _(t.$slots, `default`, {
                                            modelValue: j(g),
                                            state: M.value,
                                        }),
                                    ]),
                                    _: 3,
                                },
                                16,
                                [
                                    `id`,
                                    `as-child`,
                                    `as`,
                                    `type`,
                                    `aria-checked`,
                                    `aria-required`,
                                    `aria-label`,
                                    `data-state`,
                                    `aria-disabled`,
                                    `data-disabled`,
                                    `disabled`,
                                    `focusable`,
                                    `onKeydown`,
                                ],
                            )),
                            j(P) && D.value && !j(f)
                                ? (m(),
                                  k(
                                      j(xe),
                                      w(
                                          {
                                              key: 0,
                                              type: `checkbox`,
                                              checked: !!M.value,
                                              name: D.value,
                                              value: e.value,
                                              disabled: S.value,
                                              required: O.value,
                                          },
                                          j(F),
                                      ),
                                      null,
                                      16,
                                      [
                                          `checked`,
                                          `name`,
                                          `value`,
                                          `disabled`,
                                          `required`,
                                      ],
                                  ))
                                : c(`v-if`, !0),
                        ],
                        64,
                    )
                )
            );
        },
    }),
    je = C({
        __name: `CheckboxIndicator`,
        props: {
            forceMount: { type: Boolean, required: !1 },
            asChild: { type: Boolean, required: !1 },
            as: { type: null, required: !1, default: `span` },
        },
        setup(e) {
            let { forwardRef: t } = z(),
                n = Oe();
            return (i, a) => (
                m(),
                k(
                    j(r),
                    {
                        present:
                            e.forceMount ||
                            j(Q)(j(n).state.value) ||
                            j(n).state.value === !0,
                    },
                    {
                        default: p(() => [
                            O(
                                j(L),
                                w(
                                    {
                                        ref: j(t),
                                        'data-state': j(De)(j(n).state.value),
                                        'data-disabled': j(n).disabled.value
                                            ? ``
                                            : void 0,
                                        style: { pointerEvents: `none` },
                                        'as-child': e.asChild,
                                        as: e.as,
                                    },
                                    i.$attrs,
                                ),
                                {
                                    default: p(() => [_(i.$slots, `default`)]),
                                    _: 3,
                                },
                                16,
                                [
                                    `data-state`,
                                    `data-disabled`,
                                    `as-child`,
                                    `as`,
                                ],
                            ),
                        ]),
                        _: 3,
                    },
                    8,
                    [`present`],
                )
            );
        },
    }),
    Me = re({
        name: `check`,
        size: 24,
        node: [[`path`, { d: `M20 6 9 17l-5-5`, key: `1gmf2c` }]],
    }),
    Ne = C({
        __name: `Checkbox`,
        props: {
            defaultValue: {},
            modelValue: {},
            disabled: { type: Boolean },
            value: {},
            id: {},
            trueValue: {},
            falseValue: {},
            asChild: { type: Boolean },
            as: {},
            name: {},
            required: { type: Boolean },
            class: { type: [Boolean, null, String, Object, Array] },
        },
        emits: [`update:modelValue`],
        setup(e, { emit: t }) {
            let r = e,
                i = t,
                a = ae(r, `class`),
                o = n(a, i);
            return (e, t) => (
                m(),
                k(
                    j(Ae),
                    w({ 'data-slot': `checkbox` }, j(o), {
                        class: j(I)(
                            `peer border-input data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground data-[state=checked]:border-primary focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive size-4 shrink-0 rounded-[4px] border shadow-xs transition-shadow outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50`,
                            r.class,
                        ),
                    }),
                    {
                        default: p((t) => [
                            O(
                                j(je),
                                {
                                    'data-slot': `checkbox-indicator`,
                                    class: `grid place-content-center text-current transition-none`,
                                },
                                {
                                    default: p(() => [
                                        _(e.$slots, `default`, M(E(t)), () => [
                                            O(j(Me), { class: `size-3.5` }),
                                        ]),
                                    ]),
                                    _: 2,
                                },
                                1024,
                            ),
                        ]),
                        _: 3,
                    },
                    16,
                    [`class`],
                )
            );
        },
    }),
    $ = (e) => ({ url: $.url(e), method: `post` });
(($.definition = { methods: [`post`], url: `/login` }),
    ($.url = (e) => $.definition.url + oe(e)),
    ($.post = (e) => ({ url: $.url(e), method: `post` })));
var Pe = (e) => ({ action: $.url(e), method: `post` });
((Pe.post = (e) => ({ action: $.url(e), method: `post` })),
    ($.form = Pe),
    Object.assign($, $));
var Fe = {
        key: 0,
        class: `mb-4 text-center text-sm font-medium text-green-600`,
    },
    Ie = { class: `grid gap-6` },
    Le = { class: `grid gap-2` },
    Re = { class: `grid gap-2` },
    ze = { class: `flex items-center justify-between` },
    Be = { class: `flex items-center justify-between` },
    Ve = C({
        layout: {
            title: `Log in to your account`,
            description: `Enter your email and password below to log in`,
        },
        __name: `Login`,
        props: { status: {}, canResetPassword: { type: Boolean } },
        setup(e) {
            return (t, n) => {
                let r = f(`focus`);
                return (
                    m(),
                    v(
                        o,
                        null,
                        [
                            O(j(A), { title: `Log in` }),
                            e.status
                                ? (m(), v(`div`, Fe, T(e.status), 1))
                                : c(``, !0),
                            O(
                                j(D),
                                w(j($).form(), {
                                    'reset-on-success': [`password`],
                                    class: `flex flex-col gap-6`,
                                }),
                                {
                                    default: p(
                                        ({ errors: t, processing: i }) => [
                                            l(`div`, Ie, [
                                                l(`div`, Le, [
                                                    O(
                                                        j(W),
                                                        { for: `email` },
                                                        {
                                                            default: p(() => [
                                                                ...(n[0] ||= [
                                                                    P(
                                                                        `Email address`,
                                                                        -1,
                                                                    ),
                                                                ]),
                                                            ]),
                                                            _: 1,
                                                        },
                                                    ),
                                                    F(
                                                        O(
                                                            j(U),
                                                            {
                                                                id: `email`,
                                                                type: `email`,
                                                                name: `email`,
                                                                required: ``,
                                                                tabindex: 1,
                                                                autocomplete: `email`,
                                                                placeholder: `email@example.com`,
                                                            },
                                                            null,
                                                            512,
                                                        ),
                                                        [[r]],
                                                    ),
                                                    O(
                                                        H,
                                                        { message: t.email },
                                                        null,
                                                        8,
                                                        [`message`],
                                                    ),
                                                ]),
                                                l(`div`, Re, [
                                                    l(`div`, ze, [
                                                        O(
                                                            j(W),
                                                            { for: `password` },
                                                            {
                                                                default: p(
                                                                    () => [
                                                                        ...(n[1] ||=
                                                                            [
                                                                                P(
                                                                                    `Password`,
                                                                                    -1,
                                                                                ),
                                                                            ]),
                                                                    ],
                                                                ),
                                                                _: 1,
                                                            },
                                                        ),
                                                        e.canResetPassword
                                                            ? (m(),
                                                              k(
                                                                  me,
                                                                  {
                                                                      key: 0,
                                                                      href: j(
                                                                          ge,
                                                                      )(),
                                                                      class: `text-sm`,
                                                                      tabindex: 5,
                                                                  },
                                                                  {
                                                                      default:
                                                                          p(
                                                                              () => [
                                                                                  ...(n[2] ||=
                                                                                      [
                                                                                          P(
                                                                                              ` Forgot your password? `,
                                                                                              -1,
                                                                                          ),
                                                                                      ]),
                                                                              ],
                                                                          ),
                                                                      _: 1,
                                                                  },
                                                                  8,
                                                                  [`href`],
                                                              ))
                                                            : c(``, !0),
                                                    ]),
                                                    O(ie, {
                                                        id: `password`,
                                                        name: `password`,
                                                        required: ``,
                                                        tabindex: 2,
                                                        autocomplete: `current-password`,
                                                        placeholder: `Password`,
                                                    }),
                                                    O(
                                                        H,
                                                        { message: t.password },
                                                        null,
                                                        8,
                                                        [`message`],
                                                    ),
                                                ]),
                                                l(`div`, Be, [
                                                    O(
                                                        j(W),
                                                        {
                                                            for: `remember`,
                                                            class: `flex items-center space-x-3`,
                                                        },
                                                        {
                                                            default: p(() => [
                                                                O(j(Ne), {
                                                                    id: `remember`,
                                                                    name: `remember`,
                                                                    tabindex: 3,
                                                                }),
                                                                (n[3] ||= l(
                                                                    `span`,
                                                                    null,
                                                                    `Remember me`,
                                                                    -1,
                                                                )),
                                                            ]),
                                                            _: 1,
                                                        },
                                                    ),
                                                ]),
                                                O(
                                                    j(R),
                                                    {
                                                        type: `submit`,
                                                        class: `mt-4 w-full`,
                                                        tabindex: 4,
                                                        disabled: i,
                                                        'data-test': `login-button`,
                                                    },
                                                    {
                                                        default: p(() => [
                                                            i
                                                                ? (m(),
                                                                  k(j(he), {
                                                                      key: 0,
                                                                  }))
                                                                : c(``, !0),
                                                            (n[4] ||= P(
                                                                ` Log in `,
                                                                -1,
                                                            )),
                                                        ]),
                                                        _: 2,
                                                    },
                                                    1032,
                                                    [`disabled`],
                                                ),
                                            ]),
                                        ],
                                    ),
                                    _: 1,
                                },
                                16,
                            ),
                        ],
                        64,
                    )
                );
            };
        },
    });
export { Ve as default };
