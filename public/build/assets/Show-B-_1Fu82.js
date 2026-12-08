import {
    F as e,
    J as t,
    K as n,
    Sn as r,
    Ut as i,
    Y as a,
    Yt as o,
    dr as s,
    i as c,
    it as l,
    lr as u,
    n as d,
    nt as f,
    q as p,
    r as m,
    rr as h,
    tt as g,
} from './dist-BMYo8rjt.js';
import { t as _ } from './button-Biq5J756.js';
import { n as v, r as y, t as b } from './Label-D2TPCLPE.js';
import {
    a as x,
    i as S,
    n as C,
    r as w,
    t as T,
} from './CardTitle-B5c2N9B_.js';
var E = { class: `flex max-w-3xl flex-col gap-4 p-4` },
    D = { class: `flex items-center justify-between gap-4` },
    O = { class: `flex gap-2` },
    k = {
        key: 0,
        class: `flex flex-wrap items-center justify-between gap-3 rounded-xl border border-destructive/60 p-4`,
        role: `note`,
    },
    A = { class: `text-sm` },
    j = [`href`],
    M = { class: `whitespace-pre-line` },
    N = { class: `whitespace-pre-line` },
    P = { class: `grid gap-2` },
    F = { class: `grid gap-2` },
    I = l({
        layout: {
            breadcrumbs: [{ title: `Messages`, href: `/admin/contacts` }],
        },
        __name: `Show`,
        props: { contact: {}, replies: {}, defaultSubject: {} },
        setup(l) {
            let I = l,
                L = (e) =>
                    new Date(e).toLocaleString(`en-CA`, {
                        year: `numeric`,
                        month: `long`,
                        day: `numeric`,
                        hour: `numeric`,
                        minute: `2-digit`,
                    });
            function R(e) {
                s.patch(`/admin/contacts/${I.contact.id}/spam`, { is_spam: e });
            }
            function z() {
                confirm(
                    `Delete the message from ${I.contact.name}? Its replies will be deleted too. This can't be undone.`,
                ) && s.delete(`/admin/contacts/${I.contact.id}`);
            }
            return (s, I) => (
                i(),
                a(
                    e,
                    null,
                    [
                        f(
                            h(m),
                            { title: `Message from ${l.contact.name}` },
                            null,
                            8,
                            [`title`],
                        ),
                        n(`div`, E, [
                            n(`div`, D, [
                                f(
                                    h(c),
                                    {
                                        href: l.contact.is_spam
                                            ? `/admin/contacts?folder=spam`
                                            : `/admin/contacts`,
                                        class: `text-sm underline`,
                                    },
                                    {
                                        default: r(() => [
                                            g(
                                                ` ← ` +
                                                    u(
                                                        l.contact.is_spam
                                                            ? `Back to spam`
                                                            : `All messages`,
                                                    ),
                                                1,
                                            ),
                                        ]),
                                        _: 1,
                                    },
                                    8,
                                    [`href`],
                                ),
                                n(`div`, O, [
                                    l.contact.is_spam
                                        ? t(``, !0)
                                        : (i(),
                                          p(
                                              h(_),
                                              {
                                                  key: 0,
                                                  variant: `outline`,
                                                  size: `sm`,
                                                  onClick: (I[0] ||= (e) =>
                                                      R(!0)),
                                              },
                                              {
                                                  default: r(() => [
                                                      ...(I[2] ||= [
                                                          g(
                                                              ` Mark as spam `,
                                                              -1,
                                                          ),
                                                      ]),
                                                  ]),
                                                  _: 1,
                                              },
                                          )),
                                    f(
                                        h(_),
                                        {
                                            variant: `destructive`,
                                            size: `sm`,
                                            onClick: z,
                                        },
                                        {
                                            default: r(() => [
                                                ...(I[3] ||= [g(`Delete`, -1)]),
                                            ]),
                                            _: 1,
                                        },
                                    ),
                                ]),
                            ]),
                            l.contact.is_spam
                                ? (i(),
                                  a(`div`, k, [
                                      n(`p`, A, [
                                          (I[4] ||= g(
                                              ` This message is in Spam. `,
                                              -1,
                                          )),
                                          l.contact.spam_reason
                                              ? (i(),
                                                a(
                                                    e,
                                                    { key: 0 },
                                                    [
                                                        g(
                                                            `Reason: ` +
                                                                u(
                                                                    l.contact
                                                                        .spam_reason,
                                                                ) +
                                                                `.`,
                                                            1,
                                                        ),
                                                    ],
                                                    64,
                                                ))
                                              : t(``, !0),
                                      ]),
                                      f(
                                          h(_),
                                          {
                                              size: `sm`,
                                              onClick: (I[1] ||= (e) => R(!1)),
                                          },
                                          {
                                              default: r(() => [
                                                  ...(I[5] ||= [
                                                      g(`Not spam`, -1),
                                                  ]),
                                              ]),
                                              _: 1,
                                          },
                                      ),
                                  ]))
                                : t(``, !0),
                            f(h(x), null, {
                                default: r(() => [
                                    f(h(C), null, {
                                        default: r(() => [
                                            f(h(T), null, {
                                                default: r(() => [
                                                    g(u(l.contact.name), 1),
                                                ]),
                                                _: 1,
                                            }),
                                            f(h(w), null, {
                                                default: r(() => [
                                                    n(
                                                        `a`,
                                                        {
                                                            href: `mailto:${l.contact.email}`,
                                                            class: `underline`,
                                                        },
                                                        u(l.contact.email),
                                                        9,
                                                        j,
                                                    ),
                                                    g(
                                                        ` · ` +
                                                            u(
                                                                L(
                                                                    l.contact
                                                                        .created_at,
                                                                ),
                                                            ),
                                                        1,
                                                    ),
                                                ]),
                                                _: 1,
                                            }),
                                        ]),
                                        _: 1,
                                    }),
                                    f(h(S), null, {
                                        default: r(() => [
                                            n(`p`, M, u(l.contact.msg), 1),
                                        ]),
                                        _: 1,
                                    }),
                                ]),
                                _: 1,
                            }),
                            (i(!0),
                            a(
                                e,
                                null,
                                o(
                                    l.replies,
                                    (o) => (
                                        i(),
                                        p(
                                            h(x),
                                            {
                                                key: o.id,
                                                class: `ml-6 bg-muted/40`,
                                            },
                                            {
                                                default: r(() => [
                                                    f(
                                                        h(C),
                                                        null,
                                                        {
                                                            default: r(() => [
                                                                f(
                                                                    h(T),
                                                                    {
                                                                        class: `text-base`,
                                                                    },
                                                                    {
                                                                        default:
                                                                            r(
                                                                                () => [
                                                                                    g(
                                                                                        u(
                                                                                            o.subject,
                                                                                        ),
                                                                                        1,
                                                                                    ),
                                                                                ],
                                                                            ),
                                                                        _: 2,
                                                                    },
                                                                    1024,
                                                                ),
                                                                f(
                                                                    h(w),
                                                                    null,
                                                                    {
                                                                        default:
                                                                            r(
                                                                                () => [
                                                                                    g(
                                                                                        ` Sent ` +
                                                                                            u(
                                                                                                L(
                                                                                                    o.created_at,
                                                                                                ),
                                                                                            ) +
                                                                                            ` `,
                                                                                        1,
                                                                                    ),
                                                                                    o.sent_by
                                                                                        ? (i(),
                                                                                          a(
                                                                                              e,
                                                                                              {
                                                                                                  key: 0,
                                                                                              },
                                                                                              [
                                                                                                  g(
                                                                                                      `by ` +
                                                                                                          u(
                                                                                                              o.sent_by,
                                                                                                          ),
                                                                                                      1,
                                                                                                  ),
                                                                                              ],
                                                                                              64,
                                                                                          ))
                                                                                        : t(
                                                                                              ``,
                                                                                              !0,
                                                                                          ),
                                                                                ],
                                                                            ),
                                                                        _: 2,
                                                                    },
                                                                    1024,
                                                                ),
                                                            ]),
                                                            _: 2,
                                                        },
                                                        1024,
                                                    ),
                                                    f(
                                                        h(S),
                                                        null,
                                                        {
                                                            default: r(() => [
                                                                n(
                                                                    `p`,
                                                                    N,
                                                                    u(o.body),
                                                                    1,
                                                                ),
                                                            ]),
                                                            _: 2,
                                                        },
                                                        1024,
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
                            f(h(x), null, {
                                default: r(() => [
                                    f(h(C), null, {
                                        default: r(() => [
                                            f(
                                                h(T),
                                                { class: `text-base` },
                                                {
                                                    default: r(() => [
                                                        ...(I[6] ||= [
                                                            g(
                                                                `Reply by email`,
                                                                -1,
                                                            ),
                                                        ]),
                                                    ]),
                                                    _: 1,
                                                },
                                            ),
                                            f(h(w), null, {
                                                default: r(() => [
                                                    g(
                                                        ` Sent to ` +
                                                            u(l.contact.email) +
                                                            `. The email starts with "Hi ` +
                                                            u(l.contact.name) +
                                                            `," and ends with your signature and a quote of their message, so just write the middle. `,
                                                        1,
                                                    ),
                                                ]),
                                                _: 1,
                                            }),
                                        ]),
                                        _: 1,
                                    }),
                                    f(h(S), null, {
                                        default: r(() => [
                                            f(
                                                h(d),
                                                {
                                                    action: `/admin/contacts/${l.contact.id}/reply`,
                                                    method: `post`,
                                                    class: `space-y-4`,
                                                    'reset-on-success': ``,
                                                    options: {
                                                        preserveScroll: !0,
                                                    },
                                                },
                                                {
                                                    default: r(
                                                        ({
                                                            errors: e,
                                                            processing: t,
                                                        }) => [
                                                            n(`div`, P, [
                                                                f(
                                                                    h(b),
                                                                    {
                                                                        for: `subject`,
                                                                    },
                                                                    {
                                                                        default:
                                                                            r(
                                                                                () => [
                                                                                    ...(I[7] ||=
                                                                                        [
                                                                                            g(
                                                                                                `Subject`,
                                                                                                -1,
                                                                                            ),
                                                                                        ]),
                                                                                ],
                                                                            ),
                                                                        _: 1,
                                                                    },
                                                                ),
                                                                f(
                                                                    h(y),
                                                                    {
                                                                        id: `subject`,
                                                                        name: `subject`,
                                                                        'default-value':
                                                                            l.defaultSubject,
                                                                        maxlength: `200`,
                                                                        required: ``,
                                                                    },
                                                                    null,
                                                                    8,
                                                                    [
                                                                        `default-value`,
                                                                    ],
                                                                ),
                                                                f(
                                                                    v,
                                                                    {
                                                                        message:
                                                                            e.subject,
                                                                    },
                                                                    null,
                                                                    8,
                                                                    [`message`],
                                                                ),
                                                            ]),
                                                            n(`div`, F, [
                                                                f(
                                                                    h(b),
                                                                    {
                                                                        for: `body`,
                                                                    },
                                                                    {
                                                                        default:
                                                                            r(
                                                                                () => [
                                                                                    ...(I[8] ||=
                                                                                        [
                                                                                            g(
                                                                                                `Message`,
                                                                                                -1,
                                                                                            ),
                                                                                        ]),
                                                                                ],
                                                                            ),
                                                                        _: 1,
                                                                    },
                                                                ),
                                                                (I[9] ||= n(
                                                                    `textarea`,
                                                                    {
                                                                        id: `body`,
                                                                        name: `body`,
                                                                        rows: `8`,
                                                                        maxlength: `10000`,
                                                                        required: ``,
                                                                        class: `w-full rounded-md border border-input bg-transparent px-3 py-2 text-base shadow-xs outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 md:text-sm dark:bg-input/30`,
                                                                    },
                                                                    null,
                                                                    -1,
                                                                )),
                                                                f(
                                                                    v,
                                                                    {
                                                                        message:
                                                                            e.body,
                                                                    },
                                                                    null,
                                                                    8,
                                                                    [`message`],
                                                                ),
                                                            ]),
                                                            f(
                                                                h(_),
                                                                { disabled: t },
                                                                {
                                                                    default: r(
                                                                        () => [
                                                                            g(
                                                                                u(
                                                                                    t
                                                                                        ? `Sending…`
                                                                                        : `Send reply`,
                                                                                ),
                                                                                1,
                                                                            ),
                                                                        ],
                                                                    ),
                                                                    _: 2,
                                                                },
                                                                1032,
                                                                [`disabled`],
                                                            ),
                                                        ],
                                                    ),
                                                    _: 1,
                                                },
                                                8,
                                                [`action`],
                                            ),
                                        ]),
                                        _: 1,
                                    }),
                                ]),
                                _: 1,
                            }),
                        ]),
                    ],
                    64,
                )
            );
        },
    });
export { I as default };
