import {
    K as e,
    Qt as t,
    Ut as n,
    Y as r,
    it as i,
    kt as a,
    nt as o,
    or as s,
    pn as c,
    q as l,
    qn as u,
    rr as d,
    wn as f,
} from './dist-BMYo8rjt.js';
import { t as p } from './utils-BqVolN9w.js';
import { r as m } from './Label-D2TPCLPE.js';
import { t as h } from './createLucideIcon-DRHpExBc.js';
var g = h({
        name: `eye-off`,
        size: 24,
        node: [
            [
                `path`,
                {
                    d: `M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49`,
                    key: `ct8e1f`,
                },
            ],
            [
                `path`,
                { d: `M14.084 14.158a3 3 0 0 1-4.242-4.242`, key: `151rxh` },
            ],
            [
                `path`,
                {
                    d: `M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143`,
                    key: `13bj9a`,
                },
            ],
            [`path`, { d: `m2 2 20 20`, key: `1ooewy` }],
        ],
    }),
    _ = h({
        name: `eye`,
        size: 24,
        node: [
            [
                `path`,
                {
                    d: `M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0`,
                    key: `1nclc0`,
                },
            ],
            [`circle`, { cx: `12`, cy: `12`, r: `3`, key: `1v7zrd` }],
        ],
    }),
    v = { class: `relative` },
    y = [`aria-label`],
    b = i({
        inheritAttrs: !1,
        __name: `PasswordInput`,
        props: {
            class: { type: [Boolean, null, String, Object, Array] },
            autofocus: { type: Boolean },
        },
        setup(i, { expose: h }) {
            let b = i,
                x = u(!1),
                S = c(`inputRef`);
            return (
                h({ $el: S, focus: () => S.value?.$el?.focus() }),
                (i, c) => {
                    let u = t(`focus`);
                    return (
                        n(),
                        r(`div`, v, [
                            f(
                                o(
                                    d(m),
                                    a(
                                        {
                                            ref_key: `inputRef`,
                                            ref: S,
                                            type: x.value ? `text` : `password`,
                                            class: d(p)(`pr-10`, b.class),
                                        },
                                        i.$attrs,
                                    ),
                                    null,
                                    16,
                                    [`type`, `class`],
                                ),
                                [[u, b.autofocus]],
                            ),
                            e(
                                `button`,
                                {
                                    type: `button`,
                                    onClick: (c[0] ||= (e) =>
                                        (x.value = !x.value)),
                                    class: s(
                                        d(p)(
                                            `absolute inset-y-0 right-0 flex items-center rounded-r-md px-3 text-muted-foreground hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring focus-visible:outline-none`,
                                        ),
                                    ),
                                    'aria-label': x.value
                                        ? `Hide password`
                                        : `Show password`,
                                    tabindex: -1,
                                },
                                [
                                    x.value
                                        ? (n(),
                                          l(d(g), { key: 0, class: `size-4` }))
                                        : (n(),
                                          l(d(_), { key: 1, class: `size-4` })),
                                ],
                                10,
                                y,
                            ),
                        ])
                    );
                }
            );
        },
    });
export { b as t };
