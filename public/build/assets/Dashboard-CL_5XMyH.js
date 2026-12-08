import {
    F as e,
    J as t,
    K as n,
    Sn as r,
    Ut as i,
    Y as a,
    Yt as o,
    i as s,
    it as c,
    lr as l,
    nt as u,
    or as d,
    r as f,
    rr as p,
    tt as m,
} from './dist-BMYo8rjt.js';
import { a as h } from './app-CBkVokgF.js';
import {
    a as g,
    i as _,
    n as v,
    r as y,
    t as b,
} from './CardTitle-B5c2N9B_.js';
var x = {
        class: `flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4`,
    },
    S = { class: `grid auto-rows-min gap-4 sm:grid-cols-2 xl:grid-cols-4` },
    C = { class: `grid gap-4 xl:grid-cols-2` },
    w = { key: 0, class: `text-sm text-muted-foreground` },
    T = { key: 1, class: `divide-y` },
    E = [`src`],
    D = { key: 1, class: `size-12 shrink-0 rounded-md bg-muted` },
    O = { class: `min-w-0 flex-1` },
    k = { class: `truncate font-medium` },
    A = { class: `text-sm text-muted-foreground` },
    j = { class: `flex shrink-0 gap-4 text-sm` },
    M = [`href`],
    N = { key: 0, class: `text-sm text-muted-foreground` },
    P = { key: 1, class: `divide-y` },
    F = { class: `min-w-0 flex-1` },
    I = { class: `flex items-baseline justify-between gap-4` },
    L = { class: `shrink-0 text-sm text-muted-foreground` },
    R = { class: `truncate text-sm text-muted-foreground` },
    z = c({
        layout: { breadcrumbs: [{ title: `Dashboard`, href: h() }] },
        __name: `Dashboard`,
        props: { stats: {}, latestBlogs: {}, latestContacts: {} },
        setup(c) {
            let h = (e) =>
                new Date(e).toLocaleDateString(`en-CA`, {
                    year: `numeric`,
                    month: `long`,
                    day: `numeric`,
                });
            return (z, B) => (
                i(),
                a(
                    e,
                    null,
                    [
                        u(p(f), { title: `Dashboard` }),
                        n(`div`, x, [
                            n(`div`, S, [
                                u(p(g), null, {
                                    default: r(() => [
                                        u(p(v), null, {
                                            default: r(() => [
                                                u(p(y), null, {
                                                    default: r(() => [
                                                        ...(B[0] ||= [
                                                            m(
                                                                `Published posts`,
                                                                -1,
                                                            ),
                                                        ]),
                                                    ]),
                                                    _: 1,
                                                }),
                                                u(
                                                    p(b),
                                                    { class: `text-3xl` },
                                                    {
                                                        default: r(() => [
                                                            m(
                                                                l(
                                                                    c.stats
                                                                        .published,
                                                                ),
                                                                1,
                                                            ),
                                                        ]),
                                                        _: 1,
                                                    },
                                                ),
                                            ]),
                                            _: 1,
                                        }),
                                    ]),
                                    _: 1,
                                }),
                                u(p(g), null, {
                                    default: r(() => [
                                        u(p(v), null, {
                                            default: r(() => [
                                                u(p(y), null, {
                                                    default: r(() => [
                                                        ...(B[1] ||= [
                                                            m(
                                                                `Drafts & scheduled`,
                                                                -1,
                                                            ),
                                                        ]),
                                                    ]),
                                                    _: 1,
                                                }),
                                                u(
                                                    p(b),
                                                    { class: `text-3xl` },
                                                    {
                                                        default: r(() => [
                                                            m(
                                                                l(
                                                                    c.stats
                                                                        .unpublished,
                                                                ),
                                                                1,
                                                            ),
                                                        ]),
                                                        _: 1,
                                                    },
                                                ),
                                            ]),
                                            _: 1,
                                        }),
                                    ]),
                                    _: 1,
                                }),
                                u(p(g), null, {
                                    default: r(() => [
                                        u(p(v), null, {
                                            default: r(() => [
                                                u(p(y), null, {
                                                    default: r(() => [
                                                        ...(B[2] ||= [
                                                            m(
                                                                `Images & videos`,
                                                                -1,
                                                            ),
                                                        ]),
                                                    ]),
                                                    _: 1,
                                                }),
                                                u(
                                                    p(b),
                                                    { class: `text-3xl` },
                                                    {
                                                        default: r(() => [
                                                            m(
                                                                l(
                                                                    c.stats
                                                                        .media,
                                                                ),
                                                                1,
                                                            ),
                                                        ]),
                                                        _: 1,
                                                    },
                                                ),
                                            ]),
                                            _: 1,
                                        }),
                                    ]),
                                    _: 1,
                                }),
                                u(p(g), null, {
                                    default: r(() => [
                                        u(p(v), null, {
                                            default: r(() => [
                                                u(p(y), null, {
                                                    default: r(() => [
                                                        ...(B[3] ||= [
                                                            m(
                                                                `Unread messages`,
                                                                -1,
                                                            ),
                                                        ]),
                                                    ]),
                                                    _: 1,
                                                }),
                                                u(
                                                    p(b),
                                                    { class: `text-3xl` },
                                                    {
                                                        default: r(() => [
                                                            u(
                                                                p(s),
                                                                {
                                                                    href: `/admin/contacts`,
                                                                    class: `hover:underline`,
                                                                },
                                                                {
                                                                    default: r(
                                                                        () => [
                                                                            m(
                                                                                l(
                                                                                    c
                                                                                        .stats
                                                                                        .unreadMessages,
                                                                                ),
                                                                                1,
                                                                            ),
                                                                        ],
                                                                    ),
                                                                    _: 1,
                                                                },
                                                            ),
                                                        ]),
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
                            n(`div`, C, [
                                u(p(g), null, {
                                    default: r(() => [
                                        u(p(v), null, {
                                            default: r(() => [
                                                u(p(b), null, {
                                                    default: r(() => [
                                                        ...(B[4] ||= [
                                                            m(
                                                                `Latest blog posts`,
                                                                -1,
                                                            ),
                                                        ]),
                                                    ]),
                                                    _: 1,
                                                }),
                                                u(p(y), null, {
                                                    default: r(() => [
                                                        (B[6] ||= m(
                                                            ` The 5 most recently created posts, including drafts. `,
                                                            -1,
                                                        )),
                                                        u(
                                                            p(s),
                                                            {
                                                                href: `/admin/blogs`,
                                                                class: `underline`,
                                                            },
                                                            {
                                                                default: r(
                                                                    () => [
                                                                        ...(B[5] ||=
                                                                            [
                                                                                m(
                                                                                    `See all posts`,
                                                                                    -1,
                                                                                ),
                                                                            ]),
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
                                        u(p(_), null, {
                                            default: r(() => [
                                                c.latestBlogs.length
                                                    ? (i(),
                                                      a(`ul`, T, [
                                                          (i(!0),
                                                          a(
                                                              e,
                                                              null,
                                                              o(
                                                                  c.latestBlogs,
                                                                  (o) => (
                                                                      i(),
                                                                      a(
                                                                          `li`,
                                                                          {
                                                                              key: o.id,
                                                                              class: `flex items-center gap-4 py-3`,
                                                                          },
                                                                          [
                                                                              o.thumbnail
                                                                                  ? (i(),
                                                                                    a(
                                                                                        `img`,
                                                                                        {
                                                                                            key: 0,
                                                                                            src: o.thumbnail,
                                                                                            alt: ``,
                                                                                            class: `size-12 shrink-0 rounded-md object-cover`,
                                                                                        },
                                                                                        null,
                                                                                        8,
                                                                                        E,
                                                                                    ))
                                                                                  : (i(),
                                                                                    a(
                                                                                        `div`,
                                                                                        D,
                                                                                    )),
                                                                              n(
                                                                                  `div`,
                                                                                  O,
                                                                                  [
                                                                                      n(
                                                                                          `p`,
                                                                                          k,
                                                                                          l(
                                                                                              o.title,
                                                                                          ),
                                                                                          1,
                                                                                      ),
                                                                                      n(
                                                                                          `p`,
                                                                                          A,
                                                                                          [
                                                                                              o.is_published &&
                                                                                              o.published_at
                                                                                                  ? (i(),
                                                                                                    a(
                                                                                                        e,
                                                                                                        {
                                                                                                            key: 0,
                                                                                                        },
                                                                                                        [
                                                                                                            m(
                                                                                                                ` Published ` +
                                                                                                                    l(
                                                                                                                        h(
                                                                                                                            o.published_at,
                                                                                                                        ),
                                                                                                                    ),
                                                                                                                1,
                                                                                                            ),
                                                                                                        ],
                                                                                                        64,
                                                                                                    ))
                                                                                                  : o.published_at
                                                                                                    ? (i(),
                                                                                                      a(
                                                                                                          e,
                                                                                                          {
                                                                                                              key: 1,
                                                                                                          },
                                                                                                          [
                                                                                                              m(
                                                                                                                  ` Scheduled for ` +
                                                                                                                      l(
                                                                                                                          h(
                                                                                                                              o.published_at,
                                                                                                                          ),
                                                                                                                      ),
                                                                                                                  1,
                                                                                                              ),
                                                                                                          ],
                                                                                                          64,
                                                                                                      ))
                                                                                                    : (i(),
                                                                                                      a(
                                                                                                          e,
                                                                                                          {
                                                                                                              key: 2,
                                                                                                          },
                                                                                                          [
                                                                                                              m(
                                                                                                                  `Draft`,
                                                                                                              ),
                                                                                                          ],
                                                                                                          64,
                                                                                                      )),
                                                                                          ],
                                                                                      ),
                                                                                  ],
                                                                              ),
                                                                              n(
                                                                                  `div`,
                                                                                  j,
                                                                                  [
                                                                                      o.is_published
                                                                                          ? (i(),
                                                                                            a(
                                                                                                `a`,
                                                                                                {
                                                                                                    key: 0,
                                                                                                    href: `/blog/${o.slug}`,
                                                                                                    target: `_blank`,
                                                                                                    class: `underline`,
                                                                                                },
                                                                                                ` View `,
                                                                                                8,
                                                                                                M,
                                                                                            ))
                                                                                          : t(
                                                                                                ``,
                                                                                                !0,
                                                                                            ),
                                                                                      u(
                                                                                          p(
                                                                                              s,
                                                                                          ),
                                                                                          {
                                                                                              href: `/admin/blogs/${o.id}/edit`,
                                                                                              class: `underline`,
                                                                                          },
                                                                                          {
                                                                                              default:
                                                                                                  r(
                                                                                                      () => [
                                                                                                          ...(B[7] ||=
                                                                                                              [
                                                                                                                  m(
                                                                                                                      ` Edit `,
                                                                                                                      -1,
                                                                                                                  ),
                                                                                                              ]),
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
                                                                          ],
                                                                      )
                                                                  ),
                                                              ),
                                                              128,
                                                          )),
                                                      ]))
                                                    : (i(),
                                                      a(
                                                          `p`,
                                                          w,
                                                          ` No blog posts yet. `,
                                                      )),
                                            ]),
                                            _: 1,
                                        }),
                                    ]),
                                    _: 1,
                                }),
                                u(p(g), null, {
                                    default: r(() => [
                                        u(p(v), null, {
                                            default: r(() => [
                                                u(p(b), null, {
                                                    default: r(() => [
                                                        ...(B[8] ||= [
                                                            m(
                                                                `Recent messages`,
                                                                -1,
                                                            ),
                                                        ]),
                                                    ]),
                                                    _: 1,
                                                }),
                                                u(p(y), null, {
                                                    default: r(() => [
                                                        (B[10] ||= m(
                                                            ` The 5 newest contact form messages. `,
                                                            -1,
                                                        )),
                                                        u(
                                                            p(s),
                                                            {
                                                                href: `/admin/contacts`,
                                                                class: `underline`,
                                                            },
                                                            {
                                                                default: r(
                                                                    () => [
                                                                        ...(B[9] ||=
                                                                            [
                                                                                m(
                                                                                    `See all messages`,
                                                                                    -1,
                                                                                ),
                                                                            ]),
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
                                        u(p(_), null, {
                                            default: r(() => [
                                                c.latestContacts.length
                                                    ? (i(),
                                                      a(`ul`, P, [
                                                          (i(!0),
                                                          a(
                                                              e,
                                                              null,
                                                              o(
                                                                  c.latestContacts,
                                                                  (e) => (
                                                                      i(),
                                                                      a(
                                                                          `li`,
                                                                          {
                                                                              key: e.id,
                                                                          },
                                                                          [
                                                                              u(
                                                                                  p(
                                                                                      s,
                                                                                  ),
                                                                                  {
                                                                                      href: `/admin/contacts/${e.id}`,
                                                                                      class: `flex items-start gap-3 py-3`,
                                                                                  },
                                                                                  {
                                                                                      default:
                                                                                          r(
                                                                                              () => [
                                                                                                  n(
                                                                                                      `span`,
                                                                                                      {
                                                                                                          class: d(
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
                                                                                                  n(
                                                                                                      `div`,
                                                                                                      F,
                                                                                                      [
                                                                                                          n(
                                                                                                              `div`,
                                                                                                              I,
                                                                                                              [
                                                                                                                  n(
                                                                                                                      `p`,
                                                                                                                      {
                                                                                                                          class: d(
                                                                                                                              [
                                                                                                                                  `truncate`,
                                                                                                                                  {
                                                                                                                                      'font-semibold':
                                                                                                                                          !e.is_read,
                                                                                                                                  },
                                                                                                                              ],
                                                                                                                          ),
                                                                                                                      },
                                                                                                                      l(
                                                                                                                          e.name,
                                                                                                                      ),
                                                                                                                      3,
                                                                                                                  ),
                                                                                                                  n(
                                                                                                                      `span`,
                                                                                                                      L,
                                                                                                                      l(
                                                                                                                          h(
                                                                                                                              e.created_at,
                                                                                                                          ),
                                                                                                                      ),
                                                                                                                      1,
                                                                                                                  ),
                                                                                                              ],
                                                                                                          ),
                                                                                                          n(
                                                                                                              `p`,
                                                                                                              R,
                                                                                                              l(
                                                                                                                  e.preview,
                                                                                                              ),
                                                                                                              1,
                                                                                                          ),
                                                                                                      ],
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
                                                                      )
                                                                  ),
                                                              ),
                                                              128,
                                                          )),
                                                      ]))
                                                    : (i(),
                                                      a(
                                                          `p`,
                                                          N,
                                                          ` No messages yet. `,
                                                      )),
                                            ]),
                                            _: 1,
                                        }),
                                    ]),
                                    _: 1,
                                }),
                            ]),
                        ]),
                    ],
                    64,
                )
            );
        },
    });
export { z as default };
