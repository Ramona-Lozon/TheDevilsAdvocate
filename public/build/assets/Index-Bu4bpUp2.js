import {
    F as e,
    J as t,
    K as n,
    Sn as r,
    Ut as i,
    Xt as a,
    Y as o,
    Yt as s,
    dr as c,
    i as l,
    it as u,
    kt as d,
    lr as f,
    nt as p,
    or as m,
    q as h,
    r as g,
    rr as _,
    tt as v,
} from './dist-BMYo8rjt.js';
import { t as y } from './utils-BqVolN9w.js';
import { a as b, n as x, t as S } from './button-Biq5J756.js';
import { o as C } from './shared-C16swrWB.js';
var w = u({
        __name: `Badge`,
        props: {
            asChild: { type: Boolean },
            as: {},
            variant: {},
            class: { type: [Boolean, null, String, Object, Array] },
        },
        setup(e) {
            let t = e,
                n = C(t, `class`);
            return (o, s) => (
                i(),
                h(
                    _(x),
                    d(
                        {
                            'data-slot': `badge`,
                            class: _(y)(_(T)({ variant: e.variant }), t.class),
                        },
                        _(n),
                    ),
                    { default: r(() => [a(o.$slots, `default`)]), _: 3 },
                    16,
                    [`class`],
                )
            );
        },
    }),
    T = b(
        `inline-flex items-center justify-center rounded-full border px-2 py-0.5 text-xs font-medium w-fit whitespace-nowrap shrink-0 [&>svg]:size-3 gap-1 [&>svg]:pointer-events-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive transition-[color,box-shadow] overflow-hidden`,
        {
            variants: {
                variant: {
                    default: `border-transparent bg-primary text-primary-foreground [a&]:hover:bg-primary/90`,
                    secondary: `border-transparent bg-secondary text-secondary-foreground [a&]:hover:bg-secondary/90`,
                    destructive: `border-transparent bg-destructive text-white [a&]:hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 dark:bg-destructive/60`,
                    outline: `text-foreground [a&]:hover:bg-accent [a&]:hover:text-accent-foreground`,
                },
            },
            defaultVariants: { variant: `default` },
        },
    ),
    E = { class: `flex flex-col gap-4 p-4` },
    D = { class: `flex flex-wrap items-center justify-between gap-4` },
    O = { 'aria-label': `Message folders`, class: `flex gap-2` },
    k = { key: 0, class: `text-sm text-muted-foreground` },
    A = { key: 1, class: `text-sm text-muted-foreground` },
    j = { key: 2, class: `divide-y rounded-xl border` },
    M = { class: `min-w-0 flex-1` },
    N = { class: `flex items-baseline justify-between gap-4` },
    P = { class: `font-normal text-muted-foreground` },
    F = { class: `shrink-0 text-sm text-muted-foreground` },
    I = { class: `truncate text-sm text-muted-foreground` },
    L = { key: 0, class: `mt-1 text-xs text-muted-foreground` },
    R = { key: 1, class: `mt-1 text-xs text-muted-foreground` },
    z = { key: 3, 'aria-label': `Pages`, class: `flex flex-wrap gap-1` },
    B = [`innerHTML`],
    V = [`innerHTML`],
    H = u({
        layout: {
            breadcrumbs: [{ title: `Messages`, href: `/admin/contacts` }],
        },
        __name: `Index`,
        props: { contacts: {}, folder: {}, unreadCount: {}, spamCount: {} },
        setup(a) {
            let u = a,
                d = (e) =>
                    new Date(e).toLocaleDateString(`en-CA`, {
                        year: `numeric`,
                        month: `short`,
                        day: `numeric`,
                    });
            function y() {
                confirm(
                    `Permanently delete all ${u.spamCount} spam messages? This can't be undone.`,
                ) && c.delete(`/admin/contacts/spam`);
            }
            return (c, u) => (
                i(),
                o(
                    e,
                    null,
                    [
                        p(
                            _(g),
                            {
                                title:
                                    a.folder === `spam` ? `Spam` : `Messages`,
                            },
                            null,
                            8,
                            [`title`],
                        ),
                        n(`div`, E, [
                            (u[3] ||= n(
                                `h1`,
                                { class: `text-xl font-semibold` },
                                `Messages`,
                                -1,
                            )),
                            n(`div`, D, [
                                n(`nav`, O, [
                                    p(
                                        _(l),
                                        {
                                            href: `/admin/contacts`,
                                            class: m([
                                                `flex items-center gap-2 rounded-md border px-3 py-1.5 text-sm`,
                                                {
                                                    'bg-muted font-semibold':
                                                        a.folder === `inbox`,
                                                },
                                            ]),
                                            'aria-current':
                                                a.folder === `inbox`
                                                    ? `page`
                                                    : void 0,
                                        },
                                        {
                                            default: r(() => [
                                                (u[0] ||= v(` Inbox `, -1)),
                                                a.unreadCount
                                                    ? (i(),
                                                      h(
                                                          _(w),
                                                          {
                                                              key: 0,
                                                              variant: `destructive`,
                                                          },
                                                          {
                                                              default: r(() => [
                                                                  v(
                                                                      f(
                                                                          a.unreadCount,
                                                                      ) +
                                                                          ` unread`,
                                                                      1,
                                                                  ),
                                                              ]),
                                                              _: 1,
                                                          },
                                                      ))
                                                    : t(``, !0),
                                            ]),
                                            _: 1,
                                        },
                                        8,
                                        [`class`, `aria-current`],
                                    ),
                                    p(
                                        _(l),
                                        {
                                            href: `/admin/contacts?folder=spam`,
                                            class: m([
                                                `flex items-center gap-2 rounded-md border px-3 py-1.5 text-sm`,
                                                {
                                                    'bg-muted font-semibold':
                                                        a.folder === `spam`,
                                                },
                                            ]),
                                            'aria-current':
                                                a.folder === `spam`
                                                    ? `page`
                                                    : void 0,
                                        },
                                        {
                                            default: r(() => [
                                                (u[1] ||= v(` Spam `, -1)),
                                                a.spamCount
                                                    ? (i(),
                                                      h(
                                                          _(w),
                                                          {
                                                              key: 0,
                                                              variant: `secondary`,
                                                          },
                                                          {
                                                              default: r(() => [
                                                                  v(
                                                                      f(
                                                                          a.spamCount,
                                                                      ),
                                                                      1,
                                                                  ),
                                                              ]),
                                                              _: 1,
                                                          },
                                                      ))
                                                    : t(``, !0),
                                            ]),
                                            _: 1,
                                        },
                                        8,
                                        [`class`, `aria-current`],
                                    ),
                                ]),
                                a.folder === `spam` && a.spamCount
                                    ? (i(),
                                      h(
                                          _(S),
                                          {
                                              key: 0,
                                              variant: `destructive`,
                                              size: `sm`,
                                              onClick: y,
                                          },
                                          {
                                              default: r(() => [
                                                  ...(u[2] ||= [
                                                      v(` Empty spam `, -1),
                                                  ]),
                                              ]),
                                              _: 1,
                                          },
                                      ))
                                    : t(``, !0),
                            ]),
                            a.folder === `spam`
                                ? (i(),
                                  o(
                                      `p`,
                                      k,
                                      ` Messages the site flagged as likely spam. Open one and choose "Not spam" to move it to the inbox. `,
                                  ))
                                : t(``, !0),
                            a.contacts.data.length
                                ? (i(),
                                  o(`ul`, j, [
                                      (i(!0),
                                      o(
                                          e,
                                          null,
                                          s(
                                              a.contacts.data,
                                              (e) => (
                                                  i(),
                                                  o(`li`, { key: e.id }, [
                                                      p(
                                                          _(l),
                                                          {
                                                              href: `/admin/contacts/${e.id}`,
                                                              class: `flex items-start gap-3 p-4 transition-colors hover:bg-muted/50`,
                                                          },
                                                          {
                                                              default: r(() => [
                                                                  n(
                                                                      `span`,
                                                                      {
                                                                          class: m(
                                                                              [
                                                                                  `mt-2 size-2 shrink-0 rounded-full`,
                                                                                  e.is_read
                                                                                      ? `bg-transparent`
                                                                                      : `bg-red-600`,
                                                                              ],
                                                                          ),
                                                                      },
                                                                      null,
                                                                      2,
                                                                  ),
                                                                  n(`div`, M, [
                                                                      n(
                                                                          `div`,
                                                                          N,
                                                                          [
                                                                              n(
                                                                                  `p`,
                                                                                  {
                                                                                      class: m(
                                                                                          [
                                                                                              `truncate`,
                                                                                              {
                                                                                                  'font-semibold':
                                                                                                      !e.is_read,
                                                                                              },
                                                                                          ],
                                                                                      ),
                                                                                  },
                                                                                  [
                                                                                      v(
                                                                                          f(
                                                                                              e.name,
                                                                                          ) +
                                                                                              ` `,
                                                                                          1,
                                                                                      ),
                                                                                      n(
                                                                                          `span`,
                                                                                          P,
                                                                                          ` <` +
                                                                                              f(
                                                                                                  e.email,
                                                                                              ) +
                                                                                              `> `,
                                                                                          1,
                                                                                      ),
                                                                                  ],
                                                                                  2,
                                                                              ),
                                                                              n(
                                                                                  `span`,
                                                                                  F,
                                                                                  f(
                                                                                      d(
                                                                                          e.created_at,
                                                                                      ),
                                                                                  ),
                                                                                  1,
                                                                              ),
                                                                          ],
                                                                      ),
                                                                      n(
                                                                          `p`,
                                                                          I,
                                                                          f(
                                                                              e.preview,
                                                                          ),
                                                                          1,
                                                                      ),
                                                                      a.folder ===
                                                                          `spam` &&
                                                                      e.spam_reason
                                                                          ? (i(),
                                                                            o(
                                                                                `p`,
                                                                                L,
                                                                                ` Flagged: ` +
                                                                                    f(
                                                                                        e.spam_reason,
                                                                                    ),
                                                                                1,
                                                                            ))
                                                                          : t(
                                                                                ``,
                                                                                !0,
                                                                            ),
                                                                      e.replies_count
                                                                          ? (i(),
                                                                            o(
                                                                                `p`,
                                                                                R,
                                                                                ` Replied (` +
                                                                                    f(
                                                                                        e.replies_count,
                                                                                    ) +
                                                                                    `) `,
                                                                                1,
                                                                            ))
                                                                          : t(
                                                                                ``,
                                                                                !0,
                                                                            ),
                                                                  ]),
                                                              ]),
                                                              _: 2,
                                                          },
                                                          1032,
                                                          [`href`],
                                                      ),
                                                  ])
                                              ),
                                          ),
                                          128,
                                      )),
                                  ]))
                                : (i(),
                                  o(`p`, A, [
                                      a.folder === `spam`
                                          ? (i(),
                                            o(
                                                e,
                                                { key: 0 },
                                                [v(`No spam. Nice.`)],
                                                64,
                                            ))
                                          : (i(),
                                            o(
                                                e,
                                                { key: 1 },
                                                [
                                                    v(
                                                        ` No messages yet. Messages sent through the website's contact form will appear here. `,
                                                    ),
                                                ],
                                                64,
                                            )),
                                  ])),
                            a.contacts.last_page > 1
                                ? (i(),
                                  o(`nav`, z, [
                                      (i(!0),
                                      o(
                                          e,
                                          null,
                                          s(
                                              a.contacts.links,
                                              (t) => (
                                                  i(),
                                                  o(
                                                      e,
                                                      { key: t.label },
                                                      [
                                                          t.url
                                                              ? (i(),
                                                                h(
                                                                    _(l),
                                                                    {
                                                                        key: 0,
                                                                        href: t.url,
                                                                        class: m(
                                                                            [
                                                                                `rounded-md border px-3 py-1 text-sm`,
                                                                                {
                                                                                    'bg-muted font-semibold':
                                                                                        t.active,
                                                                                },
                                                                            ],
                                                                        ),
                                                                        'preserve-scroll': ``,
                                                                    },
                                                                    {
                                                                        default:
                                                                            r(
                                                                                () => [
                                                                                    n(
                                                                                        `span`,
                                                                                        {
                                                                                            innerHTML:
                                                                                                t.label,
                                                                                        },
                                                                                        null,
                                                                                        8,
                                                                                        B,
                                                                                    ),
                                                                                ],
                                                                            ),
                                                                        _: 2,
                                                                    },
                                                                    1032,
                                                                    [
                                                                        `href`,
                                                                        `class`,
                                                                    ],
                                                                ))
                                                              : (i(),
                                                                o(
                                                                    `span`,
                                                                    {
                                                                        key: 1,
                                                                        class: `rounded-md border px-3 py-1 text-sm text-muted-foreground`,
                                                                        innerHTML:
                                                                            t.label,
                                                                    },
                                                                    null,
                                                                    8,
                                                                    V,
                                                                )),
                                                      ],
                                                      64,
                                                  )
                                              ),
                                          ),
                                          128,
                                      )),
                                  ]))
                                : t(``, !0),
                        ]),
                    ],
                    64,
                )
            );
        },
    });
export { H as default };
