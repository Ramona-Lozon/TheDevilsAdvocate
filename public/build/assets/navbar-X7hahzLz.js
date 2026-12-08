function e() {
    let e = document.querySelector(`.hamburger`),
        t = document.querySelector(`.hamburger-dropdown`),
        n = document.querySelector(`.header`);
    if (!e || !t || !n) {
        console.warn(`Navbar elements not found`);
        return;
    }
    let r = () => t.classList.contains(`open`);
    function i() {
        (t.classList.add(`open`, `slide-out`),
            e.classList.add(`X`),
            e.setAttribute(`aria-expanded`, `true`),
            e.setAttribute(`aria-label`, `Close menu`),
            t.querySelector(`a`)?.focus(),
            t.addEventListener(
                `animationend`,
                () => {
                    document.addEventListener(`click`, o);
                },
                { once: !0 },
            ));
    }
    function a({ returnFocus: n = !1 } = {}) {
        r() &&
            (t.classList.remove(`slide-out`),
            t.classList.add(`slide-back`),
            e.classList.remove(`X`),
            e.setAttribute(`aria-expanded`, `false`),
            e.setAttribute(`aria-label`, `Open menu`),
            document.removeEventListener(`click`, o),
            t.addEventListener(
                `animationend`,
                () => {
                    t.classList.remove(`open`, `slide-back`);
                },
                { once: !0 },
            ),
            n && e.focus());
    }
    function o(n) {
        !t.contains(n.target) && !e.contains(n.target) && a();
    }
    (e.addEventListener(`click`, (e) => {
        (e.stopPropagation(), r() ? a() : i());
    }),
        document.addEventListener(`keydown`, (e) => {
            e.key === `Escape` && r() && a({ returnFocus: !0 });
        }),
        t.addEventListener(`focusout`, (n) => {
            r() && !t.contains(n.relatedTarget) && n.relatedTarget !== e && a();
        }));
}
export { e as t };
