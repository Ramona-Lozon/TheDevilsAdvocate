import { i as e, n as t, r as n } from './Presence-F2V9A5Y_.js';
import {
    F as r,
    G as i,
    J as a,
    K as o,
    Lt as s,
    Sn as c,
    Ut as l,
    Xt as u,
    Y as d,
    a as f,
    i as p,
    it as m,
    kt as h,
    mt as g,
    n as _,
    nt as v,
    or as y,
    pn as ee,
    q as b,
    r as x,
    rr as S,
    sr as C,
    tt as w,
} from './dist-BMYo8rjt.js';
import { t as T } from './utils-BqVolN9w.js';
import { n as E, t as D } from './button-Biq5J756.js';
import { a as O } from './core-CN1QFHty.js';
import { n as k, r as A, t as j } from './Label-D2TPCLPE.js';
import { t as M } from './PasswordInput-BfNUPGZg.js';
import { o as N } from './shared-C16swrWB.js';
import { n as P } from './wayfinder-Dp7PqxvV.js';
import {
    C as te,
    S as ne,
    _ as F,
    b as I,
    c as L,
    g as R,
    i as z,
    r as B,
    v as V,
    x as H,
    y as U,
} from './app-CBkVokgF.js';
import { t as W } from './verification-BOcn3HIw.js';
var G = m({
        __name: `DialogTrigger`,
        props: {
            asChild: { type: Boolean, required: !1 },
            as: { type: null, required: !1, default: `button` },
        },
        setup(e) {
            let n = e,
                r = te(),
                { forwardRef: i, currentElement: a } = O();
            return (
                (r.contentId ||= t(void 0, `reka-dialog-content`)),
                s(() => {
                    r.triggerElement.value = a.value;
                }),
                (t, a) => (
                    l(),
                    b(
                        S(E),
                        h(n, {
                            ref: S(i),
                            type: e.as === `button` ? `button` : void 0,
                            'aria-haspopup': `dialog`,
                            'aria-expanded': S(r).open.value || !1,
                            'aria-controls': S(r).open.value
                                ? S(r).contentId
                                : void 0,
                            'data-state': S(r).open.value ? `open` : `closed`,
                            onClick: S(r).onOpenToggle,
                        }),
                        { default: c(() => [u(t.$slots, `default`)]), _: 3 },
                        16,
                        [
                            `type`,
                            `aria-expanded`,
                            `aria-controls`,
                            `data-state`,
                            `onClick`,
                        ],
                    )
                )
            );
        },
    }),
    K = (e) => ({ url: K.url(e), method: `get` });
((K.definition = { methods: [`get`, `head`], url: `/settings/profile` }),
    (K.url = (e) => K.definition.url + P(e)),
    (K.get = (e) => ({ url: K.url(e), method: `get` })),
    (K.head = (e) => ({ url: K.url(e), method: `head` })));
var q = (e) => ({ action: K.url(e), method: `get` });
((q.get = (e) => ({ action: K.url(e), method: `get` })),
    (q.head = (e) => ({
        action: K.url({
            [e?.mergeQuery ? `mergeQuery` : `query`]: {
                _method: `HEAD`,
                ...(e?.query ?? e?.mergeQuery ?? {}),
            },
        }),
        method: `get`,
    })),
    (K.form = q));
var J = (e) => ({ url: J.url(e), method: `patch` });
((J.definition = { methods: [`patch`], url: `/settings/profile` }),
    (J.url = (e) => J.definition.url + P(e)),
    (J.patch = (e) => ({ url: J.url(e), method: `patch` })));
var Y = (e) => ({
    action: J.url({
        [e?.mergeQuery ? `mergeQuery` : `query`]: {
            _method: `PATCH`,
            ...(e?.query ?? e?.mergeQuery ?? {}),
        },
    }),
    method: `post`,
});
((Y.patch = (e) => ({
    action: J.url({
        [e?.mergeQuery ? `mergeQuery` : `query`]: {
            _method: `PATCH`,
            ...(e?.query ?? e?.mergeQuery ?? {}),
        },
    }),
    method: `post`,
})),
    (J.form = Y));
var X = (e) => ({ url: X.url(e), method: `delete` });
((X.definition = { methods: [`delete`], url: `/settings/profile` }),
    (X.url = (e) => X.definition.url + P(e)),
    (X.delete = (e) => ({ url: X.url(e), method: `delete` })));
var Z = (e) => ({
    action: X.url({
        [e?.mergeQuery ? `mergeQuery` : `query`]: {
            _method: `DELETE`,
            ...(e?.query ?? e?.mergeQuery ?? {}),
        },
    }),
    method: `post`,
});
((Z.delete = (e) => ({
    action: X.url({
        [e?.mergeQuery ? `mergeQuery` : `query`]: {
            _method: `DELETE`,
            ...(e?.query ?? e?.mergeQuery ?? {}),
        },
    }),
    method: `post`,
})),
    (X.form = Z));
var Q = { edit: K, update: J, destroy: X },
    re = m({
        __name: `Dialog`,
        props: {
            open: { type: Boolean },
            defaultOpen: { type: Boolean },
            modal: { type: Boolean },
            unmountOnHide: { type: Boolean },
        },
        emits: [`update:open`],
        setup(e, { emit: t }) {
            let r = n(e, t);
            return (e, t) => (
                l(),
                b(
                    S(ne),
                    h({ 'data-slot': `dialog` }, S(r)),
                    {
                        default: c((t) => [u(e.$slots, `default`, C(g(t)))]),
                        _: 3,
                    },
                    16,
                )
            );
        },
    }),
    ie = m({
        __name: `DialogClose`,
        props: { asChild: { type: Boolean }, as: {} },
        setup(e) {
            let t = e;
            return (e, n) => (
                l(),
                b(
                    S(H),
                    h({ 'data-slot': `dialog-close` }, t),
                    { default: c(() => [u(e.$slots, `default`)]), _: 3 },
                    16,
                )
            );
        },
    }),
    ae = m({
        __name: `DialogOverlay`,
        props: {
            forceMount: { type: Boolean },
            asChild: { type: Boolean },
            as: {},
            class: { type: [Boolean, null, String, Object, Array] },
        },
        setup(e) {
            let t = e,
                n = N(t, `class`);
            return (e, r) => (
                l(),
                b(
                    S(V),
                    h({ 'data-slot': `dialog-overlay` }, S(n), {
                        class: S(T)(
                            `data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 fixed inset-0 z-50 bg-black/80`,
                            t.class,
                        ),
                    }),
                    { default: c(() => [u(e.$slots, `default`)]), _: 3 },
                    16,
                    [`class`],
                )
            );
        },
    }),
    oe = m({
        inheritAttrs: !1,
        __name: `DialogContent`,
        props: {
            forceMount: { type: Boolean },
            disableOutsidePointerEvents: { type: Boolean },
            asChild: { type: Boolean },
            as: {},
            class: { type: [Boolean, null, String, Object, Array] },
            showCloseButton: { type: Boolean, default: !0 },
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
            let r = e,
                i = t,
                s = N(r, `class`),
                d = n(s, i);
            return (t, n) => (
                l(),
                b(S(F), null, {
                    default: c(() => [
                        v(ae),
                        v(
                            S(I),
                            h(
                                { 'data-slot': `dialog-content` },
                                { ...t.$attrs, ...S(d) },
                                {
                                    class: S(T)(
                                        `bg-background data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 fixed top-[50%] left-[50%] z-50 grid w-full max-w-[calc(100%-2rem)] translate-x-[-50%] translate-y-[-50%] gap-4 rounded-lg border p-6 shadow-lg duration-200 sm:max-w-lg`,
                                        r.class,
                                    ),
                                },
                            ),
                            {
                                default: c(() => [
                                    u(t.$slots, `default`),
                                    e.showCloseButton
                                        ? (l(),
                                          b(
                                              S(H),
                                              {
                                                  key: 0,
                                                  'data-slot': `dialog-close`,
                                                  class: `ring-offset-background focus:ring-ring data-[state=open]:bg-accent data-[state=open]:text-muted-foreground absolute top-4 right-4 rounded-xs opacity-70 transition-opacity hover:opacity-100 focus:ring-2 focus:ring-offset-2 focus:outline-hidden disabled:pointer-events-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4`,
                                              },
                                              {
                                                  default: c(() => [
                                                      v(S(L)),
                                                      (n[0] ||= o(
                                                          `span`,
                                                          { class: `sr-only` },
                                                          `Close`,
                                                          -1,
                                                      )),
                                                  ]),
                                                  _: 1,
                                              },
                                          ))
                                        : a(``, !0),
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
    se = m({
        __name: `DialogDescription`,
        props: {
            asChild: { type: Boolean },
            as: {},
            class: { type: [Boolean, null, String, Object, Array] },
        },
        setup(t) {
            let n = t,
                r = N(n, `class`),
                i = e(r);
            return (e, t) => (
                l(),
                b(
                    S(U),
                    h({ 'data-slot': `dialog-description` }, S(i), {
                        class: S(T)(`text-muted-foreground text-sm`, n.class),
                    }),
                    { default: c(() => [u(e.$slots, `default`)]), _: 3 },
                    16,
                    [`class`],
                )
            );
        },
    }),
    ce = m({
        __name: `DialogFooter`,
        props: {
            class: { type: [Boolean, null, String, Object, Array] },
            showCloseButton: { type: Boolean, default: !1 },
        },
        setup(e) {
            let t = e;
            return (n, r) => (
                l(),
                d(
                    `div`,
                    {
                        'data-slot': `dialog-footer`,
                        class: y(
                            S(T)(
                                `flex flex-col-reverse gap-2 sm:flex-row sm:justify-end`,
                                t.class,
                            ),
                        ),
                    },
                    [
                        u(n.$slots, `default`),
                        e.showCloseButton
                            ? (l(),
                              b(
                                  S(H),
                                  { key: 0, 'as-child': `` },
                                  {
                                      default: c(() => [
                                          v(
                                              S(D),
                                              { variant: `outline` },
                                              {
                                                  default: c(() => [
                                                      ...(r[0] ||= [
                                                          w(` Close `, -1),
                                                      ]),
                                                  ]),
                                                  _: 1,
                                              },
                                          ),
                                      ]),
                                      _: 1,
                                  },
                              ))
                            : a(``, !0),
                    ],
                    2,
                )
            );
        },
    }),
    le = m({
        __name: `DialogHeader`,
        props: { class: { type: [Boolean, null, String, Object, Array] } },
        setup(e) {
            let t = e;
            return (e, n) => (
                l(),
                d(
                    `div`,
                    {
                        'data-slot': `dialog-header`,
                        class: y(
                            S(T)(
                                `flex flex-col gap-2 text-center sm:text-left`,
                                t.class,
                            ),
                        ),
                    },
                    [u(e.$slots, `default`)],
                    2,
                )
            );
        },
    }),
    ue = m({
        __name: `DialogTitle`,
        props: {
            asChild: { type: Boolean },
            as: {},
            class: { type: [Boolean, null, String, Object, Array] },
        },
        setup(t) {
            let n = t,
                r = N(n, `class`),
                i = e(r);
            return (e, t) => (
                l(),
                b(
                    S(R),
                    h({ 'data-slot': `dialog-title` }, S(i), {
                        class: S(T)(
                            `text-lg leading-none font-semibold`,
                            n.class,
                        ),
                    }),
                    { default: c(() => [u(e.$slots, `default`)]), _: 3 },
                    16,
                    [`class`],
                )
            );
        },
    }),
    de = m({
        __name: `DialogTrigger`,
        props: { asChild: { type: Boolean }, as: {} },
        setup(e) {
            let t = e;
            return (e, n) => (
                l(),
                b(
                    S(G),
                    h({ 'data-slot': `dialog-trigger` }, t),
                    { default: c(() => [u(e.$slots, `default`)]), _: 3 },
                    16,
                )
            );
        },
    }),
    fe = { class: `space-y-6` },
    pe = {
        class: `space-y-4 rounded-lg border border-red-100 bg-red-50 p-4 dark:border-red-200/10 dark:bg-red-700/10`,
    },
    $ = { class: `grid gap-2` },
    me = m({
        __name: `DeleteUser`,
        setup(e) {
            let t = ee(`passwordInput`);
            return (e, n) => (
                l(),
                d(`div`, fe, [
                    v(B, {
                        variant: `small`,
                        title: `Delete account`,
                        description: `Delete your account and all of its resources`,
                    }),
                    o(`div`, pe, [
                        (n[7] ||= o(
                            `div`,
                            {
                                class: `relative space-y-0.5 text-red-600 dark:text-red-100`,
                            },
                            [
                                o(`p`, { class: `font-medium` }, `Warning`),
                                o(
                                    `p`,
                                    { class: `text-sm` },
                                    ` Please proceed with caution, this cannot be undone. `,
                                ),
                            ],
                            -1,
                        )),
                        v(S(re), null, {
                            default: c(() => [
                                v(
                                    S(de),
                                    { 'as-child': `` },
                                    {
                                        default: c(() => [
                                            v(
                                                S(D),
                                                {
                                                    variant: `destructive`,
                                                    'data-test': `delete-user-button`,
                                                },
                                                {
                                                    default: c(() => [
                                                        ...(n[1] ||= [
                                                            w(
                                                                `Delete account`,
                                                                -1,
                                                            ),
                                                        ]),
                                                    ]),
                                                    _: 1,
                                                },
                                            ),
                                        ]),
                                        _: 1,
                                    },
                                ),
                                v(S(oe), null, {
                                    default: c(() => [
                                        v(
                                            S(_),
                                            h(S(Q).destroy.form(), {
                                                'reset-on-success': ``,
                                                onError: (n[0] ||= () =>
                                                    t.value?.focus()),
                                                options: { preserveScroll: !0 },
                                                class: `space-y-6`,
                                            }),
                                            {
                                                default: c(
                                                    ({
                                                        errors: e,
                                                        processing: r,
                                                        reset: i,
                                                        clearErrors: a,
                                                    }) => [
                                                        v(
                                                            S(le),
                                                            {
                                                                class: `space-y-3`,
                                                            },
                                                            {
                                                                default: c(
                                                                    () => [
                                                                        v(
                                                                            S(
                                                                                ue,
                                                                            ),
                                                                            null,
                                                                            {
                                                                                default:
                                                                                    c(
                                                                                        () => [
                                                                                            ...(n[2] ||=
                                                                                                [
                                                                                                    w(
                                                                                                        `Are you sure you want to delete your account?`,
                                                                                                        -1,
                                                                                                    ),
                                                                                                ]),
                                                                                        ],
                                                                                    ),
                                                                                _: 1,
                                                                            },
                                                                        ),
                                                                        v(
                                                                            S(
                                                                                se,
                                                                            ),
                                                                            null,
                                                                            {
                                                                                default:
                                                                                    c(
                                                                                        () => [
                                                                                            ...(n[3] ||=
                                                                                                [
                                                                                                    w(
                                                                                                        ` Once your account is deleted, all of its resources and data will also be permanently deleted. Please enter your password to confirm you would like to permanently delete your account. `,
                                                                                                        -1,
                                                                                                    ),
                                                                                                ]),
                                                                                        ],
                                                                                    ),
                                                                                _: 1,
                                                                            },
                                                                        ),
                                                                    ],
                                                                ),
                                                                _: 1,
                                                            },
                                                        ),
                                                        o(`div`, $, [
                                                            v(
                                                                S(j),
                                                                {
                                                                    for: `password`,
                                                                    class: `sr-only`,
                                                                },
                                                                {
                                                                    default: c(
                                                                        () => [
                                                                            ...(n[4] ||=
                                                                                [
                                                                                    w(
                                                                                        `Password`,
                                                                                        -1,
                                                                                    ),
                                                                                ]),
                                                                        ],
                                                                    ),
                                                                    _: 1,
                                                                },
                                                            ),
                                                            v(
                                                                M,
                                                                {
                                                                    id: `password`,
                                                                    name: `password`,
                                                                    ref_key: `passwordInput`,
                                                                    ref: t,
                                                                    placeholder: `Password`,
                                                                },
                                                                null,
                                                                512,
                                                            ),
                                                            v(
                                                                k,
                                                                {
                                                                    message:
                                                                        e.password,
                                                                },
                                                                null,
                                                                8,
                                                                [`message`],
                                                            ),
                                                        ]),
                                                        v(
                                                            S(ce),
                                                            { class: `gap-2` },
                                                            {
                                                                default: c(
                                                                    () => [
                                                                        v(
                                                                            S(
                                                                                ie,
                                                                            ),
                                                                            {
                                                                                'as-child': ``,
                                                                            },
                                                                            {
                                                                                default:
                                                                                    c(
                                                                                        () => [
                                                                                            v(
                                                                                                S(
                                                                                                    D,
                                                                                                ),
                                                                                                {
                                                                                                    variant: `secondary`,
                                                                                                    onClick:
                                                                                                        () => {
                                                                                                            (a(),
                                                                                                                i());
                                                                                                        },
                                                                                                },
                                                                                                {
                                                                                                    default:
                                                                                                        c(
                                                                                                            () => [
                                                                                                                ...(n[5] ||=
                                                                                                                    [
                                                                                                                        w(
                                                                                                                            ` Cancel `,
                                                                                                                            -1,
                                                                                                                        ),
                                                                                                                    ]),
                                                                                                            ],
                                                                                                        ),
                                                                                                    _: 1,
                                                                                                },
                                                                                                8,
                                                                                                [
                                                                                                    `onClick`,
                                                                                                ],
                                                                                            ),
                                                                                        ],
                                                                                    ),
                                                                                _: 2,
                                                                            },
                                                                            1024,
                                                                        ),
                                                                        v(
                                                                            S(
                                                                                D,
                                                                            ),
                                                                            {
                                                                                type: `submit`,
                                                                                variant: `destructive`,
                                                                                disabled:
                                                                                    r,
                                                                                'data-test': `confirm-delete-user-button`,
                                                                            },
                                                                            {
                                                                                default:
                                                                                    c(
                                                                                        () => [
                                                                                            ...(n[6] ||=
                                                                                                [
                                                                                                    w(
                                                                                                        ` Delete account `,
                                                                                                        -1,
                                                                                                    ),
                                                                                                ]),
                                                                                        ],
                                                                                    ),
                                                                                _: 1,
                                                                            },
                                                                            8,
                                                                            [
                                                                                `disabled`,
                                                                            ],
                                                                        ),
                                                                    ],
                                                                ),
                                                                _: 2,
                                                            },
                                                            1024,
                                                        ),
                                                    ],
                                                ),
                                                _: 1,
                                            },
                                            16,
                                        ),
                                    ]),
                                    _: 1,
                                }),
                            ]),
                            _: 1,
                        }),
                    ]),
                ])
            );
        },
    }),
    he = { class: `flex flex-col space-y-6` },
    ge = { class: `grid gap-2` },
    _e = { class: `grid gap-2` },
    ve = { key: 0 },
    ye = { class: `-mt-4 text-sm text-muted-foreground` },
    be = { key: 0, class: `mt-2 text-sm font-medium text-green-600` },
    xe = { class: `flex items-center gap-4` },
    Se = m({
        layout: { breadcrumbs: [{ title: `Profile settings`, href: z() }] },
        __name: `Profile`,
        setup(e) {
            let t = f(),
                n = i(() => t.props.auth.user);
            return (e, i) => (
                l(),
                d(
                    r,
                    null,
                    [
                        v(S(x), { title: `Profile settings` }),
                        (i[5] ||= o(
                            `h1`,
                            { class: `sr-only` },
                            `Profile settings`,
                            -1,
                        )),
                        o(`div`, he, [
                            v(B, {
                                variant: `small`,
                                title: `Profile`,
                                description: `Update your name and email address`,
                            }),
                            v(
                                S(_),
                                h(S(Q).update.form(), { class: `space-y-6` }),
                                {
                                    default: c(
                                        ({ errors: e, processing: r }) => [
                                            o(`div`, ge, [
                                                v(
                                                    S(j),
                                                    { for: `name` },
                                                    {
                                                        default: c(() => [
                                                            ...(i[0] ||= [
                                                                w(`Name`, -1),
                                                            ]),
                                                        ]),
                                                        _: 1,
                                                    },
                                                ),
                                                v(
                                                    S(A),
                                                    {
                                                        id: `name`,
                                                        class: `mt-1 block w-full`,
                                                        name: `name`,
                                                        'default-value':
                                                            n.value.name,
                                                        required: ``,
                                                        autocomplete: `name`,
                                                        placeholder: `Full name`,
                                                    },
                                                    null,
                                                    8,
                                                    [`default-value`],
                                                ),
                                                v(
                                                    k,
                                                    {
                                                        class: `mt-2`,
                                                        message: e.name,
                                                    },
                                                    null,
                                                    8,
                                                    [`message`],
                                                ),
                                            ]),
                                            o(`div`, _e, [
                                                v(
                                                    S(j),
                                                    { for: `email` },
                                                    {
                                                        default: c(() => [
                                                            ...(i[1] ||= [
                                                                w(
                                                                    `Email address`,
                                                                    -1,
                                                                ),
                                                            ]),
                                                        ]),
                                                        _: 1,
                                                    },
                                                ),
                                                v(
                                                    S(A),
                                                    {
                                                        id: `email`,
                                                        type: `email`,
                                                        class: `mt-1 block w-full`,
                                                        name: `email`,
                                                        'default-value':
                                                            n.value.email,
                                                        required: ``,
                                                        autocomplete: `username`,
                                                        placeholder: `Email address`,
                                                    },
                                                    null,
                                                    8,
                                                    [`default-value`],
                                                ),
                                                v(
                                                    k,
                                                    {
                                                        class: `mt-2`,
                                                        message: e.email,
                                                    },
                                                    null,
                                                    8,
                                                    [`message`],
                                                ),
                                            ]),
                                            S(t).props.mustVerifyEmail &&
                                            !n.value.email_verified_at
                                                ? (l(),
                                                  d(`div`, ve, [
                                                      o(`p`, ye, [
                                                          (i[3] ||= w(
                                                              ` Your email address is unverified. `,
                                                              -1,
                                                          )),
                                                          v(
                                                              S(p),
                                                              {
                                                                  href: S(W)(),
                                                                  as: `button`,
                                                                  class: `text-foreground underline decoration-neutral-300 underline-offset-4 transition-colors duration-300 ease-out hover:decoration-current! dark:decoration-neutral-500`,
                                                              },
                                                              {
                                                                  default: c(
                                                                      () => [
                                                                          ...(i[2] ||=
                                                                              [
                                                                                  w(
                                                                                      ` Click here to re-send the verification email. `,
                                                                                      -1,
                                                                                  ),
                                                                              ]),
                                                                      ],
                                                                  ),
                                                                  _: 1,
                                                              },
                                                              8,
                                                              [`href`],
                                                          ),
                                                      ]),
                                                      S(t).props.status ===
                                                      `verification-link-sent`
                                                          ? (l(),
                                                            d(
                                                                `div`,
                                                                be,
                                                                ` A new verification link has been sent to your email address. `,
                                                            ))
                                                          : a(``, !0),
                                                  ]))
                                                : a(``, !0),
                                            o(`div`, xe, [
                                                v(
                                                    S(D),
                                                    {
                                                        disabled: r,
                                                        'data-test': `update-profile-button`,
                                                    },
                                                    {
                                                        default: c(() => [
                                                            ...(i[4] ||= [
                                                                w(`Save`, -1),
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
                        v(me),
                    ],
                    64,
                )
            );
        },
    });
export { Se as default };
