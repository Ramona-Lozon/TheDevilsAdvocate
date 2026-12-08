import {
    F as e,
    J as t,
    Sn as n,
    Ut as r,
    Y as i,
    it as a,
    kt as o,
    n as s,
    nt as c,
    q as l,
    r as u,
    rr as d,
    tt as f,
} from './dist-BMYo8rjt.js';
import { t as p } from './button-Biq5J756.js';
import { s as m } from './app-CBkVokgF.js';
import { t as h } from './TextLink-DJ99aYdd.js';
import { t as g } from './Spinner-QFbI7aZh.js';
import { t as _ } from './verification-BOcn3HIw.js';
var v = {
        key: 0,
        class: `mb-4 text-center text-sm font-medium text-green-600`,
    },
    y = a({
        layout: {
            title: `Email verification`,
            description: `Please verify your email address by clicking on the link we just emailed to you.`,
        },
        __name: `VerifyEmail`,
        props: { status: {} },
        setup(a) {
            return (y, b) => (
                r(),
                i(
                    e,
                    null,
                    [
                        c(d(u), { title: `Email verification` }),
                        a.status === `verification-link-sent`
                            ? (r(),
                              i(
                                  `div`,
                                  v,
                                  ` A new verification link has been sent to the email address you provided during registration. `,
                              ))
                            : t(``, !0),
                        c(
                            d(s),
                            o(d(_).form(), { class: `space-y-6 text-center` }),
                            {
                                default: n(({ processing: e }) => [
                                    c(
                                        d(p),
                                        { disabled: e, variant: `secondary` },
                                        {
                                            default: n(() => [
                                                e
                                                    ? (r(), l(d(g), { key: 0 }))
                                                    : t(``, !0),
                                                (b[0] ||= f(
                                                    ` Resend verification email `,
                                                    -1,
                                                )),
                                            ]),
                                            _: 2,
                                        },
                                        1032,
                                        [`disabled`],
                                    ),
                                    c(
                                        h,
                                        {
                                            href: d(m)(),
                                            as: `button`,
                                            class: `mx-auto block text-sm`,
                                        },
                                        {
                                            default: n(() => [
                                                ...(b[1] ||= [
                                                    f(` Log out `, -1),
                                                ]),
                                            ]),
                                            _: 1,
                                        },
                                        8,
                                        [`href`],
                                    ),
                                ]),
                                _: 1,
                            },
                            16,
                        ),
                    ],
                    64,
                )
            );
        },
    });
export { y as default };
