const menuLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>('.site-header nav a'))
  .map((link) => ({ link, url: new URL(link.href) }));

function updateActiveLink() {
  const currentPath = location.pathname.replace(/\/$/, '');
  const pageLinks = menuLinks.filter(({ url }) =>
    url.origin === location.origin && url.pathname.replace(/\/$/, '') === currentPath
  );
  const active = pageLinks.find(({ url }) => url.hash === location.hash)
    ?? pageLinks.find(({ url }) => !url.hash);

  for (const entry of menuLinks) {
    if (entry === active) {
      entry.link.setAttribute('aria-current', entry.url.hash ? 'location' : 'page');
    } else {
      entry.link.removeAttribute('aria-current');
    }
  }
}

updateActiveLink();
window.addEventListener('hashchange', updateActiveLink);

const header = document.querySelector<HTMLElement>('.site-header');
const menuToggle = header?.querySelector<HTMLButtonElement>('.menu-toggle');

if (header && menuToggle) {
  const practice = header.querySelector<HTMLDetailsElement>('.practice-menu');
  const closePractice = () => {
    if (practice) practice.open = false;
  };
  const closeMenu = () => {
    closePractice();
    menuToggle.setAttribute('aria-expanded', 'false');
  };

  menuToggle.addEventListener('click', () => {
    const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
    if (isOpen) closeMenu();
    else menuToggle.setAttribute('aria-expanded', 'true');
  });

  header.addEventListener('click', (event) => {
    if (event.target instanceof Element && event.target.closest('a')) closeMenu();
  });
  header.addEventListener('focusout', (event) => {
    if (!(event.relatedTarget instanceof Node)) return;
    if (!practice?.contains(event.relatedTarget)) closePractice();
    if (!header.contains(event.relatedTarget)) closeMenu();
  });
  document.addEventListener('pointerdown', (event) => {
    if (!(event.target instanceof Node)) return;
    if (!practice?.contains(event.target)) closePractice();
    if (!header.contains(event.target)) closeMenu();
  });
  header.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    if (practice?.open) {
      closePractice();
      practice.querySelector('summary')?.focus();
    } else if (menuToggle.getAttribute('aria-expanded') === 'true') {
      closeMenu();
      menuToggle.focus();
    }
  });
  matchMedia('(max-width: 1024px)').addEventListener('change', closeMenu);
  header.setAttribute('data-menu-ready', '');
}
