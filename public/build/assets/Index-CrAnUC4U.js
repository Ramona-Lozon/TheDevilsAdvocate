import {
    F as e,
    K as t,
    Sn as n,
    Ut as r,
    Y as i,
    Yt as a,
    i as o,
    it as s,
    lr as c,
    nt as l,
    r as u,
    rr as d,
    tt as f,
} from './dist-BMYo8rjt.js';
var p = { class: `flex flex-col gap-4 p-4` },
    m = { class: `divide-y rounded-xl border` },
    h = { class: `font-medium` },
    g = { class: `text-sm text-muted-foreground` },
    _ = s({
        layout: {
            breadcrumbs: [{ title: `Blog posts`, href: `/admin/blogs` }],
        },
        __name: `Index`,
        props: { blogs: {} },
        setup(s) {
            return (_, v) => (
                r(),
                i(
                    e,
                    null,
                    [
                        l(d(u), { title: `Blog posts` }),
                        t(`div`, p, [
                            (v[1] ||= t(
                                `h1`,
                                { class: `text-xl font-semibold` },
                                `Blog posts`,
                                -1,
                            )),
                            t(`ul`, m, [
                                (r(!0),
                                i(
                                    e,
                                    null,
                                    a(
                                        s.blogs,
                                        (e) => (
                                            r(),
                                            i(
                                                `li`,
                                                {
                                                    key: e.id,
                                                    class: `flex items-center justify-between p-4`,
                                                },
                                                [
                                                    t(`div`, null, [
                                                        t(
                                                            `p`,
                                                            h,
                                                            c(e.title),
                                                            1,
                                                        ),
                                                        t(
                                                            `p`,
                                                            g,
                                                            c(
                                                                e.published_at
                                                                    ? `Published ${e.published_at.slice(0, 10)}`
                                                                    : `Draft`,
                                                            ),
                                                            1,
                                                        ),
                                                    ]),
                                                    l(
                                                        d(o),
                                                        {
                                                            href: `/admin/blogs/${e.id}/edit`,
                                                            class: `underline`,
                                                        },
                                                        {
                                                            default: n(() => [
                                                                ...(v[0] ||= [
                                                                    f(
                                                                        ` Edit `,
                                                                        -1,
                                                                    ),
                                                                ]),
                                                            ]),
                                                            _: 1,
                                                        },
                                                        8,
                                                        [`href`],
                                                    ),
                                                ],
                                            )
                                        ),
                                    ),
                                    128,
                                )),
                            ]),
                        ]),
                    ],
                    64,
                )
            );
        },
    });
export { _ as default };
