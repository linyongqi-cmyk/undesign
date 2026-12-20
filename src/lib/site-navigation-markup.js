import { normalizeLocale } from './content/locale.js';
import { uiCopy } from './content/ui-copy.js';

function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, (character) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  })[character]);
}

/** @param {{base?: string, routeBase?: string, active?: string, sections?: import('./content/types').Category[], expanded?: boolean, showAdminEntry?: boolean, locale?: import('./content/types').Locale, enHref?: string, jaHref?: string, showLangSwitch?: boolean}} options */
export function renderSiteNavigation({
  base = '/',
  routeBase = base,
  active = 'home',
  sections = [],
  expanded = false,
  showAdminEntry = false,
  locale = 'en',
  enHref = base,
  jaHref = `${base}ja/`,
  showLangSwitch = true,
} = {}) {
  const currentLocale = normalizeLocale(locale);
  const copy = uiCopy(currentLocale);
  const isWorks = sections.some((section) => section.slug === active);
  const worksExpanded = expanded || isWorks;
  const sectionLinks = sections.map((section) => (
    `<a class="nav-sublink${active === section.slug ? ' active' : ''}" href="${escapeHtml(`${routeBase}works/${section.slug}/`)}">${escapeHtml(section.title)}</a>`
  )).join('');

  const nextLocale = currentLocale === 'ja' ? 'en' : 'ja';
  const nextHref = nextLocale === 'ja' ? jaHref : enHref;
  const langToggle = showLangSwitch
    ? `<a class="nav-link nav-lang" data-lang-switch href="${escapeHtml(nextHref)}" hreflang="${nextLocale}" aria-label="${escapeHtml(copy.switchLanguageAria)}"><span class="nav-lang-option${currentLocale === 'en' ? ' active' : ''}" data-lang-option="en">EN</span><span class="nav-lang-sep" aria-hidden="true">/</span><span class="nav-lang-option${currentLocale === 'ja' ? ' active' : ''}" data-lang-option="ja">JP</span></a>`
    : '';

  return `<a class="brand" href="${escapeHtml(routeBase)}" aria-label="${escapeHtml(copy.homeAria)}" translate="no"><img class="brand-logo" src="${escapeHtml(`${base}images/brand/logo.svg`)}" alt="" width="196" height="87" /></a>
    <nav aria-label="${escapeHtml(copy.mainNavAria)}">
      <a class="nav-link${active === 'home' ? ' active' : ''}" href="${escapeHtml(routeBase)}">HOME</a>
      <a class="nav-link${active === 'about' ? ' active' : ''}" href="${escapeHtml(`${routeBase}about/`)}">ABOUT</a>
      <div class="nav-group${isWorks ? ' active' : ''}">
        <button class="nav-link nav-works" type="button" aria-expanded="${worksExpanded}" aria-controls="works-submenu">WORKS</button>
        <div class="nav-submenu-reveal" id="works-submenu"${worksExpanded ? '' : ' inert'}>
          <div class="nav-submenu">${sectionLinks}</div>
        </div>
      </div>
      <a class="nav-link${active === 'contact' ? ' active' : ''}" href="${escapeHtml(`${routeBase}contact/`)}">CONTACT</a>
      ${langToggle}
    </nav>
    ${showAdminEntry ? '<a class="admin-entry" href="/admin/" target="_blank" rel="noreferrer">管理内容 ↗</a>' : ''}`;
}
