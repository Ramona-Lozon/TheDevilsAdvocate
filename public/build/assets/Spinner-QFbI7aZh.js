import { Ut as e, it as t, or as n, q as r, rr as i } from './dist-BMYo8rjt.js';
import { t as a } from './utils-BqVolN9w.js';
import { l as o } from './app-CBkVokgF.js';
var s = t({
    __name: `Spinner`,
    props: { class: { type: [Boolean, null, String, Object, Array] } },
    setup(t) {
        let s = t;
        return (t, c) => (
            e(),
            r(
                i(o),
                {
                    role: `status`,
                    'aria-label': `Loading`,
                    class: n(i(a)(`size-4 animate-spin`, s.class)),
                },
                null,
                8,
                [`class`],
            )
        );
    },
});
export { s as t };
