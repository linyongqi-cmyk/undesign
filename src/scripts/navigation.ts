import { localeAlternatePaths } from '../lib/content/locale.js';
import { uiCopy } from '../lib/content/ui-copy.js';

function currentLocale() {
  return document.documentElement.lang === 'ja' ? 'ja' : 'en';
}

function closeMobileNavigation() {
  const sidebar = document.querySelector<HTMLElement>('.sidebar');
  const toggle = document.querySelector<HTMLButtonElement>('.mobile-menu-toggle');
  sidebar?.classList.remove('is-open');
  toggle?.setAttribute('aria-expanded', 'false');
  toggle?.setAttribute('aria-label', uiCopy(currentLocale()).openMenu);
}

function currentLangSwitchHash(routePath: string) {
  if (routePath === '/works/research') {
    const openResearchId = document.querySelector<HTMLDetailsElement>('.research-item[open]')?.dataset.researchId;
    return openResearchId ? `#${openResearchId}` : '';
  }
  return window.location.hash || '';
}

function syncLangSwitchHref(sidebar: HTMLElement | null) {
  const langSwitch = sidebar?.querySelector<HTMLAnchorElement>('[data-lang-switch]');
  if (!langSwitch) return;
  const base = sidebar?.dataset.base || '/';
  const { locale, routePath, enPath, jaPath } = localeAlternatePaths(window.location.pathname, base);
  const nextLocale = locale === 'ja' ? 'en' : 'ja';
  const targetPath = nextLocale === 'ja' ? jaPath : enPath;
  langSwitch.href = `${targetPath}${currentLangSwitchHash(routePath)}`;
  langSwitch.hreflang = nextLocale;
  langSwitch.setAttribute('aria-label', uiCopy(locale).switchLanguageAria);
  langSwitch.querySelectorAll<HTMLElement>('[data-lang-option]').forEach((option) => {
    option.classList.toggle('active', option.dataset.langOption === locale);
  });
}

function syncNavigationToUrl() {
  const sidebar = document.querySelector<HTMLElement>('.sidebar');
  const base = sidebar?.dataset.base || '/';
  const { routePath } = localeAlternatePaths(window.location.pathname, base);
  const workMatch = routePath.match(/^\/works\/([^/]+)(?:\/[^/]+)?$/);
  const active = routePath === '/' ? 'home' : routePath === '/about' ? 'about' : routePath === '/contact' ? 'contact' : workMatch?.[1] || '';
  document.querySelectorAll<HTMLAnchorElement>('.sidebar nav > .nav-link:not([data-lang-switch])').forEach((link) => {
    const { routePath: linkRoute } = localeAlternatePaths(new URL(link.href).pathname, base);
    const section = linkRoute === '/' ? 'home' : linkRoute === '/about' ? 'about' : linkRoute === '/contact' ? 'contact' : '';
    link.classList.toggle('active', section !== '' && section === active);
  });
  const group = document.querySelector<HTMLElement>('.nav-group');
  const worksToggle = group?.querySelector<HTMLButtonElement>('.nav-works');
  const submenu = group?.querySelector<HTMLElement>('#works-submenu');
  const isWorks = Boolean(workMatch);
  group?.classList.toggle('active', isWorks);
  worksToggle?.setAttribute('aria-expanded', String(isWorks));
  submenu?.toggleAttribute('inert', !isWorks);
  submenu?.querySelectorAll<HTMLAnchorElement>('.nav-sublink').forEach((link) => {
    const { routePath: linkRoute } = localeAlternatePaths(new URL(link.href).pathname, base);
    const slug = linkRoute.match(/^\/works\/([^/]+)$/)?.[1];
    link.classList.toggle('active', Boolean(slug && slug === active));
  });
  syncLangSwitchHref(sidebar);
}

document.addEventListener('click', (event) => {
  const target = event.target;
  if (!(target instanceof Element)) return;
  if (target.closest('[data-lang-switch]')) {
    syncLangSwitchHref(document.querySelector<HTMLElement>('.sidebar'));
  }
  const brandToggle = target.closest<HTMLAnchorElement>('.brand');
  if (brandToggle && document.querySelector('.home-hero') && window.matchMedia('(max-width: 1024px)').matches) {
    event.preventDefault();
    event.stopPropagation();
    event.stopImmediatePropagation();
    document.querySelector<HTMLElement>('.sidebar')?.classList.toggle('is-open');
  }
}, true);

document.addEventListener('click', (event) => {
  const target = event.target;
  if (!(target instanceof Element)) return;

  const worksToggle = target.closest<HTMLButtonElement>('.nav-works');
  if (worksToggle) {
    const expanded = worksToggle.getAttribute('aria-expanded') === 'true';
    worksToggle.setAttribute('aria-expanded', String(!expanded));
    document.querySelector<HTMLElement>('#works-submenu')?.toggleAttribute('inert', expanded);
  }

  const menuToggle = target.closest<HTMLButtonElement>('.mobile-menu-toggle');
  if (menuToggle) {
    const open = document.querySelector<HTMLElement>('.sidebar')?.classList.toggle('is-open') ?? false;
    const copy = uiCopy(currentLocale());
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? copy.closeMenu : copy.openMenu);
  }

  if (target.closest('.sidebar a')) closeMobileNavigation();
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeMobileNavigation();
});

document.addEventListener('astro:after-swap', () => {
  closeMobileNavigation();
  syncNavigationToUrl();
});
window.addEventListener('hashchange', () => {
  syncLangSwitchHref(document.querySelector<HTMLElement>('.sidebar'));
});
syncLangSwitchHref(document.querySelector<HTMLElement>('.sidebar'));
