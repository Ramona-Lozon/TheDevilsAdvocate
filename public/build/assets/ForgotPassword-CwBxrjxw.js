import {
    F as e,
    J as t,
    K as n,
    Qt as r,
    Sn as i,
    Ut as a,
    Y as o,
    it as s,
    lr as c,
    mt as l,
    n as u,
    nt as d,
    q as f,
    r as p,
    rr as m,
    sr as h,
    tt as g,
    wn as _,
} from './dist-BMYo8rjt.js';
import { t as v } from './button-Biq5J756.js';
import { n as y, r as b, t as x } from './Label-D2TPCLPE.js';
import { o as S } from './app-CBkVokgF.js';
import { t as C } from './TextLink-DJ99aYdd.js';
import { t as w } from './Spinner-QFbI7aZh.js';
import { t as T } from './password-DSVT9zkL.js';
var E = {
        key: 0,
        class: `mb-4 text-center text-sm font-medium text-green-600`,
    },
    D = { class: `space-y-6` },
    O = { class: `grid gap-2` },
    k = { class: `my-6 flex items-center justify-start` },
    A = { class: `space-x-1 text-center text-sm text-muted-foreground` },
    j = s({
        layout: {
            title: `Forgot password`,
            description: `Enter your email to receive a password reset link`,
        },
        __name: `ForgotPassword`,
        props: { status: {} },
        setup(s) {
            return (j, M) => {
                let N = r(`focus`);
                return (
                    a(),
                    o(
                        e,
                        null,
                        [
                            d(m(p), { title: `Forgot password` }),
                            s.status
                                ? (a(), o(`div`, E, c(s.status), 1))
                                : t(``, !0),
                            n(`div`, D, [
                                d(
                                    m(u),
                                    h(l(m(T).form())),
                                    {
                                        default: i(
                                            ({ errors: e, processing: r }) => [
                                                n(`div`, O, [
                                                    d(
                                                        m(x),
                                                        { for: `email` },
                                                        {
                                                            default: i(() => [
                                                                ...(M[0] ||= [
                                                                    g(
                                                                        `Email address`,
                                                                        -1,
                                                                    ),
                                                                ]),
                                                            ]),
                                                            _: 1,
                                                        },
                                                    ),
                                                    _(
                                                        d(
                                                            m(b),
                                                            {
                                                                id: `email`,
                                                                type: `email`,
                                                                name: `email`,
                                                                autocomplete: `off`,
                                                                placeholder: `email@example.com`,
                                                            },
                                                            null,
                                                            512,
                                                        ),
                                                        [[N]],
                                                    ),
                                                    d(
                                                        y,
                                                        { message: e.email },
                                                        null,
                                                        8,
                                                        [`message`],
                                                    ),
                                                ]),
                                                n(`div`, k, [
                                                    d(
                                                        m(v),
                                                        {
                                                            class: `w-full`,
                                                            disabled: r,
                                                            'data-test': `email-password-reset-link-button`,
                                                        },
                                                        {
                                                            default: i(() => [
                                                                r
                                                                    ? (a(),
                                                                      f(m(w), {
                                                                          key: 0,
                                                                      }))
                                                                    : t(``, !0),
                                                                (M[1] ||= g(
                                                                    ` Email password reset link `,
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
                                n(`div`, A, [
                                    (M[3] ||= n(
                                        `span`,
                                        null,
                                        `Or, return to`,
                                        -1,
                                    )),
                                    d(
                                        C,
                                        { href: m(S)() },
                                        {
                                            default: i(() => [
                                                ...(M[2] ||= [g(`log in`, -1)]),
                                            ]),
                                            _: 1,
                                        },
                                        8,
                                        [`href`],
                                    ),
                                ]),
                            ]),
                        ],
                        64,
                    )
                );
            };
        },
    });
export { j as default };
