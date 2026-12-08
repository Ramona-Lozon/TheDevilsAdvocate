import {
    F as e,
    K as t,
    Sn as n,
    Ut as r,
    Y as i,
    it as a,
    kt as o,
    n as s,
    nt as c,
    r as l,
    rr as u,
    tt as d,
} from './dist-BMYo8rjt.js';
import { t as f } from './button-Biq5J756.js';
import { n as p, t as m } from './Label-D2TPCLPE.js';
import { t as h } from './PasswordInput-BfNUPGZg.js';
import { n as g } from './wayfinder-Dp7PqxvV.js';
import { r as _, t as v } from './app-CBkVokgF.js';
var y = (e) => ({ url: y.url(e), method: `get` });
((y.definition = { methods: [`get`, `head`], url: `/settings/security` }),
    (y.url = (e) => y.definition.url + g(e)),
    (y.get = (e) => ({ url: y.url(e), method: `get` })),
    (y.head = (e) => ({ url: y.url(e), method: `head` })));
var b = (e) => ({ action: y.url(e), method: `get` });
((b.get = (e) => ({ action: y.url(e), method: `get` })),
    (b.head = (e) => ({
        action: y.url({
            [e?.mergeQuery ? `mergeQuery` : `query`]: {
                _method: `HEAD`,
                ...(e?.query ?? e?.mergeQuery ?? {}),
            },
        }),
        method: `get`,
    })),
    (y.form = b));
var x = (e) => ({ url: x.url(e), method: `put` });
((x.definition = { methods: [`put`], url: `/settings/password` }),
    (x.url = (e) => x.definition.url + g(e)),
    (x.put = (e) => ({ url: x.url(e), method: `put` })));
var S = (e) => ({
    action: x.url({
        [e?.mergeQuery ? `mergeQuery` : `query`]: {
            _method: `PUT`,
            ...(e?.query ?? e?.mergeQuery ?? {}),
        },
    }),
    method: `post`,
});
((S.put = (e) => ({
    action: x.url({
        [e?.mergeQuery ? `mergeQuery` : `query`]: {
            _method: `PUT`,
            ...(e?.query ?? e?.mergeQuery ?? {}),
        },
    }),
    method: `post`,
})),
    (x.form = S));
var C = { edit: y, update: x },
    w = { class: `space-y-6` },
    T = { class: `grid gap-2` },
    E = { class: `grid gap-2` },
    D = { class: `grid gap-2` },
    O = { class: `flex items-center gap-4` },
    k = a({
        layout: { breadcrumbs: [{ title: `Security settings`, href: v() }] },
        __name: `Security`,
        props: { passwordRules: {} },
        setup(a) {
            let g = a;
            return (a, v) => (
                r(),
                i(
                    e,
                    null,
                    [
                        c(u(l), { title: `Security settings` }),
                        (v[4] ||= t(
                            `h1`,
                            { class: `sr-only` },
                            `Security settings`,
                            -1,
                        )),
                        t(`div`, w, [
                            c(_, {
                                variant: `small`,
                                title: `Update password`,
                                description: `Ensure your account is using a long, random password to stay secure`,
                            }),
                            c(
                                u(s),
                                o(u(C).update.form(), {
                                    options: { preserveScroll: !0 },
                                    'reset-on-success': ``,
                                    'reset-on-error': [
                                        `password`,
                                        `password_confirmation`,
                                        `current_password`,
                                    ],
                                    class: `space-y-6`,
                                }),
                                {
                                    default: n(
                                        ({ errors: e, processing: r }) => [
                                            t(`div`, T, [
                                                c(
                                                    u(m),
                                                    { for: `current_password` },
                                                    {
                                                        default: n(() => [
                                                            ...(v[0] ||= [
                                                                d(
                                                                    `Current password`,
                                                                    -1,
                                                                ),
                                                            ]),
                                                        ]),
                                                        _: 1,
                                                    },
                                                ),
                                                c(h, {
                                                    id: `current_password`,
                                                    name: `current_password`,
                                                    class: `mt-1 block w-full`,
                                                    autocomplete: `current-password`,
                                                    placeholder: `Current password`,
                                                }),
                                                c(
                                                    p,
                                                    {
                                                        message:
                                                            e.current_password,
                                                    },
                                                    null,
                                                    8,
                                                    [`message`],
                                                ),
                                            ]),
                                            t(`div`, E, [
                                                c(
                                                    u(m),
                                                    { for: `password` },
                                                    {
                                                        default: n(() => [
                                                            ...(v[1] ||= [
                                                                d(
                                                                    `New password`,
                                                                    -1,
                                                                ),
                                                            ]),
                                                        ]),
                                                        _: 1,
                                                    },
                                                ),
                                                c(
                                                    h,
                                                    {
                                                        id: `password`,
                                                        name: `password`,
                                                        class: `mt-1 block w-full`,
                                                        autocomplete: `new-password`,
                                                        placeholder: `New password`,
                                                        passwordrules:
                                                            g.passwordRules,
                                                    },
                                                    null,
                                                    8,
                                                    [`passwordrules`],
                                                ),
                                                c(
                                                    p,
                                                    { message: e.password },
                                                    null,
                                                    8,
                                                    [`message`],
                                                ),
                                            ]),
                                            t(`div`, D, [
                                                c(
                                                    u(m),
                                                    {
                                                        for: `password_confirmation`,
                                                    },
                                                    {
                                                        default: n(() => [
                                                            ...(v[2] ||= [
                                                                d(
                                                                    `Confirm password`,
                                                                    -1,
                                                                ),
                                                            ]),
                                                        ]),
                                                        _: 1,
                                                    },
                                                ),
                                                c(
                                                    h,
                                                    {
                                                        id: `password_confirmation`,
                                                        name: `password_confirmation`,
                                                        class: `mt-1 block w-full`,
                                                        autocomplete: `new-password`,
                                                        placeholder: `Confirm password`,
                                                        passwordrules:
                                                            g.passwordRules,
                                                    },
                                                    null,
                                                    8,
                                                    [`passwordrules`],
                                                ),
                                                c(
                                                    p,
                                                    {
                                                        message:
                                                            e.password_confirmation,
                                                    },
                                                    null,
                                                    8,
                                                    [`message`],
                                                ),
                                            ]),
                                            t(`div`, O, [
                                                c(
                                                    u(f),
                                                    {
                                                        disabled: r,
                                                        'data-test': `update-password-button`,
                                                    },
                                                    {
                                                        default: n(() => [
                                                            ...(v[3] ||= [
                                                                d(` Save `, -1),
                                                            ]),
                                                        ]),
                                                        _: 1,
                                                    },
                                                    8,
                                                    [`disabled`],
                                                ),
                                            ]),
                                        ],
                                    ),
                                    _: 1,
                                },
                                16,
                            ),
                        ]),
                    ],
                    64,
                )
            );
        },
    });
export { k as default };
