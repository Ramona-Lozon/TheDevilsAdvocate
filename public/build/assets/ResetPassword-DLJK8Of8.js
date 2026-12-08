import {
    F as e,
    J as t,
    K as n,
    Sn as r,
    Ut as i,
    Y as a,
    it as o,
    kt as s,
    n as c,
    nt as l,
    q as u,
    qn as d,
    r as f,
    rr as p,
    tt as m,
} from './dist-BMYo8rjt.js';
import { t as h } from './button-Biq5J756.js';
import { n as g, r as _, t as v } from './Label-D2TPCLPE.js';
import { t as y } from './PasswordInput-BfNUPGZg.js';
import { t as b } from './Spinner-QFbI7aZh.js';
import { r as x } from './password-DSVT9zkL.js';
var S = { class: `grid gap-6` },
    C = { class: `grid gap-2` },
    w = { class: `grid gap-2` },
    T = { class: `grid gap-2` },
    E = o({
        layout: {
            title: `Reset password`,
            description: `Please enter your new password below`,
        },
        __name: `ResetPassword`,
        props: { token: {}, email: {}, passwordRules: {} },
        setup(o) {
            let E = d(o.email);
            return (d, D) => (
                i(),
                a(
                    e,
                    null,
                    [
                        l(p(f), { title: `Reset password` }),
                        l(
                            p(c),
                            s(p(x).form(), {
                                transform: (e) => ({
                                    ...e,
                                    token: o.token,
                                    email: o.email,
                                }),
                                'reset-on-success': [
                                    `password`,
                                    `password_confirmation`,
                                ],
                            }),
                            {
                                default: r(({ errors: e, processing: a }) => [
                                    n(`div`, S, [
                                        n(`div`, C, [
                                            l(
                                                p(v),
                                                { for: `email` },
                                                {
                                                    default: r(() => [
                                                        ...(D[1] ||= [
                                                            m(`Email`, -1),
                                                        ]),
                                                    ]),
                                                    _: 1,
                                                },
                                            ),
                                            l(
                                                p(_),
                                                {
                                                    id: `email`,
                                                    type: `email`,
                                                    name: `email`,
                                                    autocomplete: `email`,
                                                    modelValue: E.value,
                                                    'onUpdate:modelValue':
                                                        (D[0] ||= (e) =>
                                                            (E.value = e)),
                                                    class: `mt-1 block w-full`,
                                                    readonly: ``,
                                                },
                                                null,
                                                8,
                                                [`modelValue`],
                                            ),
                                            l(
                                                g,
                                                {
                                                    message: e.email,
                                                    class: `mt-2`,
                                                },
                                                null,
                                                8,
                                                [`message`],
                                            ),
                                        ]),
                                        n(`div`, w, [
                                            l(
                                                p(v),
                                                { for: `password` },
                                                {
                                                    default: r(() => [
                                                        ...(D[2] ||= [
                                                            m(`Password`, -1),
                                                        ]),
                                                    ]),
                                                    _: 1,
                                                },
                                            ),
                                            l(
                                                y,
                                                {
                                                    id: `password`,
                                                    name: `password`,
                                                    autocomplete: `new-password`,
                                                    class: `mt-1 block w-full`,
                                                    autofocus: ``,
                                                    placeholder: `Password`,
                                                    passwordrules:
                                                        o.passwordRules,
                                                },
                                                null,
                                                8,
                                                [`passwordrules`],
                                            ),
                                            l(
                                                g,
                                                { message: e.password },
                                                null,
                                                8,
                                                [`message`],
                                            ),
                                        ]),
                                        n(`div`, T, [
                                            l(
                                                p(v),
                                                {
                                                    for: `password_confirmation`,
                                                },
                                                {
                                                    default: r(() => [
                                                        ...(D[3] ||= [
                                                            m(
                                                                ` Confirm password `,
                                                                -1,
                                                            ),
                                                        ]),
                                                    ]),
                                                    _: 1,
                                                },
                                            ),
                                            l(
                                                y,
                                                {
                                                    id: `password_confirmation`,
                                                    name: `password_confirmation`,
                                                    autocomplete: `new-password`,
                                                    class: `mt-1 block w-full`,
                                                    placeholder: `Confirm password`,
                                                    passwordrules:
                                                        o.passwordRules,
                                                },
                                                null,
                                                8,
                                                [`passwordrules`],
                                            ),
                                            l(
                                                g,
                                                {
                                                    message:
                                                        e.password_confirmation,
                                                },
                                                null,
                                                8,
                                                [`message`],
                                            ),
                                        ]),
                                        l(
                                            p(h),
                                            {
                                                type: `submit`,
                                                class: `mt-4 w-full`,
                                                disabled: a,
                                                'data-test': `reset-password-button`,
                                            },
                                            {
                                                default: r(() => [
                                                    a
                                                        ? (i(),
                                                          u(p(b), { key: 0 }))
                                                        : t(``, !0),
                                                    (D[4] ||= m(
                                                        ` Reset password `,
                                                        -1,
                                                    )),
                                                ]),
                                                _: 2,
                                            },
                                            1032,
                                            [`disabled`],
                                        ),
                                    ]),
                                ]),
                                _: 1,
                            },
                            16,
                            [`transform`],
                        ),
                    ],
                    64,
                )
            );
        },
    });
export { E as default };
