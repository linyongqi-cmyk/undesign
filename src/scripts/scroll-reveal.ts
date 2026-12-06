const REVEAL_SELECTOR = [
  '.site-main .work-card',
  '.site-main .portrait',
  '.site-main .detail-image',
  '.site-main .detail-image-pair > figure',
  '.site-main .detail-image-carousel',
  '.site-main .split-detail-image',
  '.site-main .article-detail-image',
  '.site-main .photography-detail-image',
  '.site-main [data-mobile-layout="scroll"]',
  '.site-main figure.detail-media-composition-item',
  '.site-main .detail-wide-media',
  '.site-main .free-size-media-frame',
  '.site-main .free-size-video',
  '.site-main .detail-video',
].join(', ');

const STAGGER_MS = 40;
const CLEANUP_MS = 700;

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let activeObserver: IntersectionObserver | null = null;

function cleanupObserver() {
  activeObserver?.disconnect();
  activeObserver = null;
}

function revealElement(el: HTMLElement, delay: number) {
  el.style.setProperty('--reveal-delay', `${delay}ms`);
  el.dataset.scrollReveal = 'visible';
  window.setTimeout(() => {
    if (el.dataset.scrollReveal !== 'visible') return;
    el.dataset.scrollReveal = 'done';
    el.style.removeProperty('--reveal-delay');
  }, CLEANUP_MS + delay);
}

function setupScrollReveal() {
  cleanupObserver();
  if (reducedMotion.matches || document.body.classList.contains('home-layout')) return;

  const targets = [...document.querySelectorAll<HTMLElement>(REVEAL_SELECTOR)].filter(
    (el) => !el.parentElement?.closest(REVEAL_SELECTOR) && el.dataset.scrollReveal !== 'done',
  );
  if (!targets.length) return;

  const viewportHeight = window.innerHeight || document.documentElement.clientHeight;
  const initialVisible: HTMLElement[] = [];
  const pending: HTMLElement[] = [];

  for (const el of targets) {
    el.dataset.scrollReveal = 'hidden';
    if (el.getBoundingClientRect().top < viewportHeight * 0.98) {
      initialVisible.push(el);
    } else {
      pending.push(el);
    }
  }

  if (initialVisible.length) {
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        initialVisible.forEach((el, index) => {
          revealElement(el, Math.min(index * STAGGER_MS, 240));
        });
      });
    });
  }

  if (!pending.length) return;

  activeObserver = new IntersectionObserver(
    (entries, observer) => {
      let batchIndex = 0;
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const el = entry.target as HTMLElement;
        observer.unobserve(el);
        revealElement(el, Math.min(batchIndex * STAGGER_MS, 200));
        batchIndex += 1;
      }
    },
    { threshold: 0.01, rootMargin: '0px 0px -24px 0px' },
  );

  for (const el of pending) {
    activeObserver.observe(el);
  }
}

setupScrollReveal();
document.addEventListener('astro:page-load', setupScrollReveal);
document.addEventListener('astro:before-swap', cleanupObserver);
