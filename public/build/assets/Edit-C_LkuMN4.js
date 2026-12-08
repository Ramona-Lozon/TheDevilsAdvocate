import {
    F as e,
    J as t,
    K as n,
    Ut as r,
    Y as i,
    Yt as a,
    it as o,
    lr as s,
    nt as c,
    r as l,
    rr as u,
    tt as d,
} from './dist-BMYo8rjt.js';
var f = { class: `flex flex-col gap-6 p-4` },
    p = { class: `text-xl font-semibold` },
    m = [`src`, `alt`],
    h = { class: `mb-2 text-sm text-muted-foreground` },
    g = { key: 0 },
    _ = { class: `whitespace-pre-line` },
    v = { key: 1, class: `text-sm text-muted-foreground` },
    y = { class: `text-sm text-muted-foreground` },
    b = o({
        layout: {
            breadcrumbs: [{ title: `Blog posts`, href: `/admin/blogs` }],
        },
        __name: `Edit`,
        props: { blog: {}, media: {} },
        setup(o) {
            let b = o,
                x = (e) => `/${e.desktop_path ?? e.original_path}`;
            return (S, C) => (
                r(),
                i(
                    e,
                    null,
                    [
                        c(u(l), { title: `Edit: ${b.blog.title}` }, null, 8, [
                            `title`,
                        ]),
                        n(`div`, f, [
                            n(`h1`, p, s(o.blog.title), 1),
                            o.blog.hero_image
                                ? (r(),
                                  i(
                                      `img`,
                                      {
                                          key: 0,
                                          src: x(o.blog.hero_image),
                                          alt: o.blog.hero_image.alt,
                                          class: `max-h-48 w-fit rounded-lg`,
                                      },
                                      null,
                                      8,
                                      m,
                                  ))
                                : t(``, !0),
                            (r(!0),
                            i(
                                e,
                                null,
                                a(
                                    o.blog.sections,
                                    (e) => (
                                        r(),
                                        i(
                                            `section`,
                                            {
                                                key: e.id,
                                                class: `rounded-xl border p-4`,
                                            },
                                            [
                                                n(`p`, h, [
                                                    d(
                                                        ` Section ` +
                                                            s(e.position) +
                                                            ` `,
                                                        1,
                                                    ),
                                                    e.image
                                                        ? (r(),
                                                          i(
                                                              `span`,
                                                              g,
                                                              ` · image: ` +
                                                                  s(
                                                                      e.image
                                                                          .name,
                                                                  ) +
                                                                  ` (` +
                                                                  s(
                                                                      e.image_position,
                                                                  ) +
                                                                  `) `,
                                                              1,
                                                          ))
                                                        : t(``, !0),
                                                ]),
                                                n(`p`, _, s(e.content), 1),
                                            ],
                                        )
                                    ),
                                ),
                                128,
                            )),
                            o.blog.links.length
                                ? (r(),
                                  i(
                                      `p`,
                                      v,
                                      ` Links: ` +
                                          s(
                                              o.blog.links
                                                  .map((e) => e.label)
                                                  .join(`, `),
                                          ),
                                      1,
                                  ))
                                : t(``, !0),
                            n(
                                `p`,
                                y,
                                s(o.media.length) +
                                    ` images available in the media library. `,
                                1,
                            ),
                        ]),
                    ],
                    64,
                )
            );
        },
    });
export { b as default };
