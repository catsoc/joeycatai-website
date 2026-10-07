(() => {
  const root = document.documentElement;
  const themeButton = document.getElementById('theme-toggle');
  const themeDarkLabel = themeButton?.dataset.labelDark ?? '';
  const themeLightLabel = themeButton?.dataset.labelLight ?? '';

  function updateThemeLabel() {
    themeButton?.setAttribute(
      'aria-label',
      root.classList.contains('dark') ? themeLightLabel : themeDarkLabel,
    );
  }

  updateThemeLabel();
  if (themeButton) themeButton.hidden = false;

  themeButton?.addEventListener('click', () => {
    const isDark = root.classList.toggle('dark');
    try {
      localStorage.setItem('theme', isDark ? 'dark' : 'light');
    } catch {
      // The current page still changes theme when storage is unavailable.
    }
    updateThemeLabel();
  });

  const menuButton = document.getElementById('mobile-menu-button');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileOpenLabel = menuButton?.dataset.labelOpen ?? '';
  const mobileCloseLabel = menuButton?.dataset.labelClose ?? '';

  function setMenuOpen(open) {
    menuButton?.setAttribute('aria-expanded', String(open));
    menuButton?.setAttribute('aria-label', open ? mobileCloseLabel : mobileOpenLabel);
    if (mobileMenu) mobileMenu.hidden = !open;
  }

  setMenuOpen(false);
  if (menuButton) menuButton.hidden = false;

  menuButton?.addEventListener('click', () => {
    setMenuOpen(menuButton.getAttribute('aria-expanded') !== 'true');
  });

  const header = menuButton?.closest('.site-header');
  header?.addEventListener('keydown', (event) => {
    if (event instanceof KeyboardEvent && event.key === 'Escape' && !mobileMenu?.hidden) {
      event.preventDefault();
      setMenuOpen(false);
      menuButton?.focus();
    }
  });

  header?.addEventListener('focusout', (event) => {
    const nextTarget = event instanceof FocusEvent ? event.relatedTarget : null;
    if (!(nextTarget instanceof Node) || !header.contains(nextTarget)) setMenuOpen(false);
  });

  document.addEventListener('click', (event) => {
    if (event.target instanceof Node && !header?.contains(event.target)) setMenuOpen(false);
  });

  window.matchMedia('(min-width: 48rem)').addEventListener('change', (event) => {
    if (!event.matches) return;
    const focusWasInMenu = mobileMenu?.contains(document.activeElement);
    const focusWasOnTrigger = document.activeElement === menuButton;
    setMenuOpen(false);
    if (focusWasInMenu || focusWasOnTrigger) {
      const target = header?.querySelector('.desktop-nav a[aria-current="page"]')
        ?? header?.querySelector('.brand-link');
      target?.focus();
    }
  });
})();
