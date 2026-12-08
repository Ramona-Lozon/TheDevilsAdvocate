import {
    D as e,
    E as t,
    K as n,
    Sn as r,
    Ut as i,
    Xt as a,
    Y as o,
    it as s,
    kt as c,
    lr as l,
    or as u,
    q as d,
    rr as f,
    wn as p,
    zn as m,
} from './dist-BMYo8rjt.js';
import { t as h } from './utils-BqVolN9w.js';
import { n as g } from './button-Biq5J756.js';
import { a as _, i as v } from './core-CN1QFHty.js';
import { o as y } from './shared-C16swrWB.js';
var b = s({
        __name: `Label`,
        props: {
            for: { type: String, required: !1 },
            asChild: { type: Boolean, required: !1 },
            as: { type: null, required: !1, default: `label` },
        },
        setup(e) {
            let t = e;
            return (
                _(),
                (e, n) => (
                    i(),
                    d(
                        f(g),
                        c(t, {
                            onMousedown: (n[0] ||= (e) => {
                                !e.defaultPrevented &&
                                    e.detail > 1 &&
                                    e.preventDefault();
                            }),
                        }),
                        { default: r(() => [a(e.$slots, `default`)]), _: 3 },
                        16,
                    )
                )
            );
        },
    }),
    x = s({
        __name: `Input`,
        props: {
            defaultValue: {},
            modelValue: {},
            class: { type: [Boolean, null, String, Object, Array] },
        },
        emits: [`update:modelValue`],
        setup(e, { emit: n }) {
            let r = e,
                a = v(r, `modelValue`, n, {
                    passive: !0,
                    defaultValue: r.defaultValue,
                });
            return (e, n) =>
                p(
                    (i(),
                    o(
                        `input`,
                        {
                            'onUpdate:modelValue': (n[0] ||= (e) =>
                                m(a) ? (a.value = e) : null),
                            'data-slot': `input`,
                            class: u(
                                f(h)(
                                    `file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground dark:bg-input/30 border-input h-9 w-full min-w-0 rounded-md border bg-transparent px-3 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm`,
                                    `focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]`,
                                    `aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive`,
                                    r.class,
                                ),
                            ),
                        },
                        null,
                        2,
                    )),
                    [[t, f(a)]],
                );
        },
    }),
    S = { class: `text-sm text-red-600 dark:text-red-500` },
    C = s({
        __name: `InputError`,
        props: { message: {} },
        setup(t) {
            return (r, a) =>
                p((i(), o(`div`, null, [n(`p`, S, l(t.message), 1)], 512)), [
                    [e, t.message],
                ]);
        },
    }),
    w = s({
        __name: `Label`,
        props: {
            for: {},
            asChild: { type: Boolean },
            as: {},
            class: { type: [Boolean, null, String, Object, Array] },
        },
        setup(e) {
            let t = e,
                n = y(t, `class`);
            return (e, o) => (
                i(),
                d(
                    f(b),
                    c({ 'data-slot': `label` }, f(n), {
                        class: f(h)(
                            `flex items-center gap-2 text-sm leading-none font-medium select-none group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-50 peer-disabled:cursor-not-allowed peer-disabled:opacity-50`,
                            t.class,
                        ),
                    }),
                    { default: r(() => [a(e.$slots, `default`)]), _: 3 },
                    16,
                    [`class`],
                )
            );
        },
    });
export { C as n, x as r, w as t };
