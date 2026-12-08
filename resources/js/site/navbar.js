// Mobile hamburger menu.
// The button's aria-expanded / aria-label tell screen readers whether the menu is open,
// Escape closes it, and focus moves into the menu when it opens and back to the button when it closes.
export function navbar() {
    const hamburger = document.querySelector('.hamburger');
    const menu = document.querySelector('.hamburger-dropdown');
    const header = document.querySelector('.header');

    if (!hamburger || !menu || !header) {
        console.warn('Navbar elements not found');
        return;
    }

    const isOpen = () => menu.classList.contains('open');

    function openMenu() {
        menu.classList.add('open', 'slide-out');
        hamburger.classList.add('X');
        hamburger.setAttribute('aria-expanded', 'true');
        hamburger.setAttribute('aria-label', 'Close menu');

        // move keyboard focus to the first link so the menu can be used right away
        menu.querySelector('a')?.focus();

        menu.addEventListener(
            'animationend',
            () => {
                document.addEventListener('click', docClick);
            },
            { once: true },
        );
    }

    function closeMenu({ returnFocus = false } = {}) {
        if (!isOpen()) {
            return;
        }

        menu.classList.remove('slide-out');
        menu.classList.add('slide-back');
        hamburger.classList.remove('X');
        hamburger.setAttribute('aria-expanded', 'false');
        hamburger.setAttribute('aria-label', 'Open menu');
        document.removeEventListener('click', docClick);

        menu.addEventListener(
            'animationend',
            () => {
                menu.classList.remove('open', 'slide-back');
            },
            { once: true },
        );

        if (returnFocus) {
            hamburger.focus();
        }
    }

    // clicking anywhere outside the menu closes it
    function docClick(e) {
        if (!menu.contains(e.target) && !hamburger.contains(e.target)) {
            closeMenu();
        }
    }

    hamburger.addEventListener('click', (e) => {
        e.stopPropagation();

        if (isOpen()) {
            closeMenu();
        } else {
            openMenu();
        }
    });

    // Escape closes the menu and puts focus back on the button
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && isOpen()) {
            closeMenu({ returnFocus: true });
        }
    });

    // tabbing out of the menu (past the last link) closes it
    menu.addEventListener('focusout', (e) => {
        if (
            isOpen() &&
            !menu.contains(e.relatedTarget) &&
            e.relatedTarget !== hamburger
        ) {
            closeMenu();
        }
    });
}
