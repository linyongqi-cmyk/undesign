import { sortPhotographyGalleryVisualOrder } from './photography-gallery-layout.js';
import { uiCopy } from './ui-copy.js';

let activePhotographyLightbox = null;

export function nextPhotographyImageIndex(index, direction, count) {
  if (!Number.isInteger(count) || count <= 1) return 0;
  return ((Math.trunc(index) + Math.sign(direction) + count) % count + count) % count;
}

function resolveImageUrl(src, baseUrl) {
  if (/^(?:blob:|data:|https?:\/\/|\/\/)/i.test(src)) return src;
  return `${baseUrl}${String(src || '').replace(/^\/+/, '')}`;
}

function descriptionText(value) {
  return typeof value === 'string' && value.trim() ? value : '';
}

function measureFrame(item, selector) {
  const element = item.element;
  const frame = element?.matches?.(selector) ? element : element?.querySelector?.(selector);
  if (!frame) return null;
  const rect = frame.getBoundingClientRect();
  return { top: rect.top, left: rect.left };
}

function visualOrder(items, selector) {
  const positions = items.map((item) => {
    const position = measureFrame(item, selector);
    return position ? { id: item.id, ...position } : null;
  }).filter(Boolean);
  const orderedIds = sortPhotographyGalleryVisualOrder(positions);
  return orderedIds.length === items.length ? orderedIds : items.map((item) => item.id);
}

function applyTextStyle(element, style = {}) {
  for (const [name, value] of Object.entries(style)) {
    if (name.startsWith('--') && ['string', 'number'].includes(typeof value)) element.style.setProperty(name, String(value));
  }
}

/** @param {{items?: Array<{id?: string, src: string, alt?: string, aspect?: number, cropAspect?: number, cropScale?: number, cropPosition?: string, photographyDescription?: string, element?: HTMLElement}>, startId?: string, baseUrl?: string, descriptionStyle?: Record<string, string | number>, returnFocus?: HTMLElement, frameSelector?: string, locale?: 'en' | 'ja'}} options */
export function openPhotographyLightbox({
  items: sourceItems = [], startId, baseUrl = '/', descriptionStyle = {}, frameSelector, locale,
}) {
  if (typeof document === 'undefined' || !Array.isArray(sourceItems) || !sourceItems.length) return null;
  const effectiveLocale = locale || (document.documentElement.lang === 'ja' ? 'ja' : 'en');
  const labels = uiCopy(effectiveLocale).lightbox;
  activePhotographyLightbox?.close();

  const items = sourceItems.map((image, index) => ({
    ...image,
    id: String(image.id ?? `photography-image-${index}`),
  }));
  const orderedIds = visualOrder(items, frameSelector || '.photography-detail-image');
  const byId = new Map(items.map((item) => [item.id, item]));
  const orderedItems = orderedIds.map((id) => byId.get(id)).filter(Boolean);
  let currentIndex = Math.max(0, orderedItems.findIndex((item) => item.id === String(startId)));
  let descriptionExpanded = false;
  const backdrop = document.createElement('div');
  backdrop.className = 'photography-lightbox-backdrop';
  backdrop.setAttribute('aria-hidden', 'true');
  const dialog = document.createElement('div');
  dialog.className = 'photography-lightbox';
  dialog.dataset.photographyLightbox = '';
  dialog.tabIndex = -1;
  dialog.setAttribute('role', 'dialog');
  dialog.setAttribute('aria-modal', 'true');
  dialog.setAttribute('aria-label', labels.dialogAria);
  const closeButton = document.createElement('button');
  closeButton.type = 'button';
  closeButton.className = 'photography-lightbox-close';
  closeButton.setAttribute('aria-label', labels.closeAria);
  const closeIcon = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  closeIcon.setAttribute('viewBox', '0 0 24 24');
  closeIcon.setAttribute('aria-hidden', 'true');
  const closePathA = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  closePathA.setAttribute('d', 'M18 6 6 18');
  const closePathB = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  closePathB.setAttribute('d', 'm6 6 12 12');
  closeIcon.append(closePathA, closePathB);
  closeButton.append(closeIcon);
  const stage = document.createElement('div');
  stage.className = 'photography-lightbox-stage';
  const layout = document.createElement('div');
  layout.className = 'photography-lightbox-layout';
  const frame = document.createElement('div');
  frame.className = 'photography-lightbox-frame';
  const caption = document.createElement('div');
  caption.className = 'photography-lightbox-caption';
  const captionRow = document.createElement('div');
  captionRow.className = 'photography-lightbox-caption-row';
  const nextButton = document.createElement('button');
  nextButton.type = 'button';
  nextButton.className = 'photography-lightbox-image-button';
  nextButton.setAttribute('aria-label', labels.nextAria);
  const image = document.createElement('img');
  image.className = 'photography-lightbox-image';
  image.alt = '';
  const loading = document.createElement('span');
  loading.className = 'photography-lightbox-loading';
  loading.setAttribute('role', 'status');
  loading.textContent = labels.loading;
  const descriptionBody = document.createElement('div');
  descriptionBody.className = 'photography-lightbox-description-body';
  descriptionBody.hidden = true;
  const description = document.createElement('p');
  description.className = 'photography-lightbox-description text-style-paragraph';
  description.id = 'photography-lightbox-description';
  applyTextStyle(description, descriptionStyle);
  const descriptionTextNode = document.createElement('span');
  const readMoreButton = document.createElement('button');
  readMoreButton.type = 'button';
  readMoreButton.className = 'photography-lightbox-read-more';
  readMoreButton.textContent = labels.readMore;
  readMoreButton.hidden = true;
  description.append(descriptionTextNode, readMoreButton);
  const descriptionToggle = document.createElement('button');
  descriptionToggle.type = 'button';
  descriptionToggle.className = 'photography-lightbox-description-toggle';
  descriptionToggle.setAttribute('aria-label', labels.showDescription);
  descriptionToggle.setAttribute('aria-controls', description.id);
  descriptionToggle.setAttribute('aria-expanded', 'false');
  descriptionToggle.title = labels.showDescription;
  const descriptionIcon = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  descriptionIcon.setAttribute('viewBox', '0 0 24 24');
  descriptionIcon.setAttribute('aria-hidden', 'true');
  const descriptionArrow = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  descriptionArrow.setAttribute('d', 'M6 9l6 6 6-6');
  descriptionIcon.append(descriptionArrow);
  descriptionToggle.append(descriptionIcon);
  descriptionToggle.hidden = true;

  const reader = document.createElement('div');
  reader.className = 'photography-lightbox-reader';
  reader.dataset.open = 'false';
  const readerPanel = document.createElement('div');
  readerPanel.className = 'photography-lightbox-reader-panel';
  readerPanel.setAttribute('role', 'region');
  readerPanel.setAttribute('aria-label', labels.fullDescriptionAria);
  const sheetHandle = document.createElement('button');
  sheetHandle.type = 'button';
  sheetHandle.className = 'photography-lightbox-sheet-handle';
  sheetHandle.setAttribute('aria-label', labels.collapseDescription);
  sheetHandle.title = labels.collapseDescription;
  const readerText = document.createElement('p');
  readerText.className = 'photography-lightbox-reader-text text-style-paragraph';
  applyTextStyle(readerText, descriptionStyle);
  readerPanel.append(sheetHandle, readerText);
  reader.append(readerPanel);

  const loadError = document.createElement('span');
  loadError.className = 'photography-lightbox-error';
  loadError.setAttribute('role', 'status');
  loadError.hidden = true;
  frame.append(nextButton, loading, loadError);
  nextButton.append(image);
  descriptionBody.append(description);
  captionRow.append(descriptionToggle, descriptionBody);
  caption.append(captionRow);
  layout.append(frame, caption);
  stage.append(layout);
  dialog.append(closeButton, stage, reader);
  const scrollX = window.scrollX;
  const scrollY = window.scrollY;
  const syncBackdropBounds = () => {
    const top = scrollY - 180;
    const height = Math.max(window.innerHeight, window.screen?.height || 0, document.documentElement.clientHeight) + 360;
    backdrop.style.top = `${top}px`;
    backdrop.style.height = `${height}px`;
  };
  syncBackdropBounds();
  document.body.append(backdrop, dialog);

  const previousHtmlOverflow = document.documentElement.style.overflow;
  const previousBodyOverflow = document.body.style.overflow;
  let loadVersion = 0;
  let finished = false;
  let currentAspect = 1;
  document.documentElement.style.overflow = 'hidden';
  document.body.style.overflow = 'hidden';

  let fullDescriptionText = '';

  const syncReadMoreVisibility = () => {
    if (descriptionBody.hidden || !fullDescriptionText) {
      descriptionTextNode.textContent = fullDescriptionText;
      readMoreButton.hidden = true;
      return;
    }
    const style = getComputedStyle(description);
    const fontSize = parseFloat(style.fontSize) || 14;
    const lineHeight = parseFloat(style.lineHeight) || fontSize * 1.8;
    const maxThreeLines = Math.ceil(lineHeight * 3) + 2;
    descriptionTextNode.textContent = fullDescriptionText;
    readMoreButton.hidden = true;
    if (description.scrollHeight <= maxThreeLines) return;
    readMoreButton.hidden = false;
    let low = 0;
    let high = fullDescriptionText.length;
    let best = 0;
    while (low <= high) {
      const mid = (low + high) >> 1;
      const candidate = fullDescriptionText.slice(0, mid).trimEnd();
      descriptionTextNode.textContent = candidate ? `${candidate}… ` : '… ';
      if (description.scrollHeight <= maxThreeLines) {
        best = mid;
        low = mid + 1;
      } else {
        high = mid - 1;
      }
    }
    const finalText = fullDescriptionText.slice(0, best).trimEnd();
    descriptionTextNode.textContent = finalText ? `${finalText}… ` : '… ';
  };

  const setReaderOpen = (nextOpen) => {
    const open = Boolean(nextOpen) && Boolean(readerText.textContent);
    readerPanel.style.transform = '';
    readerPanel.style.transition = '';
    reader.dataset.open = String(open);
  };

  const resizeFrame = (aspect) => {
    const ratio = Number(aspect) > 0 ? Number(aspect) : 1;
    currentAspect = ratio;
    const hasDescription = !descriptionToggle.hidden;
    const isMobile = window.innerWidth <= 720;
    const descriptionWidth = isMobile ? '100%' : ratio > 1 ? '50%' : 'calc(100% - 24px)';
    const maxWidth = Math.max(120, window.innerWidth - 32);
    const captionReserve = hasDescription ? 108 : 0;
    const viewportHeight = stage.clientHeight || window.innerHeight;
    const maxHeight = Math.max(120, Math.min(viewportHeight * 0.7, viewportHeight - 76 - captionReserve));
    const width = Math.min(maxWidth, maxHeight * ratio);
    frame.style.width = `${width}px`;
    frame.style.height = `${width / ratio}px`;
    caption.style.width = `${width}px`;
    captionRow.style.width = descriptionWidth;
    syncReadMoreVisibility();
  };

  const preloadNext = () => {
    if (orderedItems.length < 2) return;
    const next = orderedItems[nextPhotographyImageIndex(currentIndex, 1, orderedItems.length)];
    const preloaded = new Image();
    preloaded.src = resolveImageUrl(next.src, baseUrl);
  };

  const showCurrent = () => {
    const item = orderedItems[currentIndex];
    if (!item) return;
    loadVersion += 1;
    const version = loadVersion;
    const cropAspect = Number(item.cropAspect) > 0 ? Number(item.cropAspect) : 0;
    image.style.objectPosition = item.cropPosition || 'center';
    image.style.transform = `scale(${Number(item.cropScale) || 1})`;
    image.style.objectFit = cropAspect ? 'cover' : 'contain';
    image.style.opacity = '0';
    image.alt = item.alt || '';
    image.removeAttribute('src');
    loading.hidden = false;
    loadError.hidden = true;
    fullDescriptionText = descriptionText(item.photographyDescription);
    descriptionTextNode.textContent = fullDescriptionText;
    readerText.textContent = fullDescriptionText;
    const hasDescription = Boolean(fullDescriptionText);
    const isDescriptionExpanded = hasDescription && descriptionExpanded;
    setReaderOpen(false);
    descriptionBody.hidden = !isDescriptionExpanded;
    descriptionToggle.hidden = !hasDescription;
    descriptionToggle.setAttribute('aria-expanded', String(isDescriptionExpanded));
    descriptionToggle.setAttribute('aria-label', isDescriptionExpanded ? labels.hideDescription : labels.showDescription);
    descriptionToggle.title = isDescriptionExpanded ? labels.hideDescription : labels.showDescription;
    descriptionArrow.setAttribute('d', isDescriptionExpanded ? 'M9 6l6 6-6 6' : 'M6 9l6 6 6-6');
    resizeFrame(cropAspect || item.aspect);
    nextButton.setAttribute('aria-label', orderedItems.length > 1 ? labels.nextAria : labels.currentAria);
    image.onload = () => {
      if (version !== loadVersion) return;
      if (!cropAspect && image.naturalWidth && image.naturalHeight) resizeFrame(image.naturalWidth / image.naturalHeight);
      loading.hidden = true;
      image.style.opacity = '1';
    };
    image.onerror = () => {
      if (version !== loadVersion) return;
      loading.hidden = true;
      loadError.textContent = labels.loadError;
      loadError.hidden = false;
    };
    image.src = resolveImageUrl(item.src, baseUrl);
    preloadNext();
  };

  let relayoutFrame = 0;
  const relayout = () => {
    relayoutFrame = 0;
    syncBackdropBounds();
    const currentId = orderedItems[currentIndex]?.id;
    const nextIds = visualOrder(items, frameSelector || '.photography-detail-image');
    const nextItems = nextIds.map((id) => byId.get(id)).filter(Boolean);
    orderedItems.splice(0, orderedItems.length, ...nextItems);
    currentIndex = Math.max(0, orderedItems.findIndex((item) => item.id === currentId));
    resizeFrame(currentAspect || orderedItems[currentIndex]?.cropAspect || orderedItems[currentIndex]?.aspect || (image.naturalWidth / image.naturalHeight));
  };
  const scheduleRelayout = () => {
    if (relayoutFrame) return;
    relayoutFrame = window.requestAnimationFrame(relayout);
  };

  const finish = () => {
    if (finished) return;
    finished = true;
    if (relayoutFrame) {
      window.cancelAnimationFrame(relayoutFrame);
      relayoutFrame = 0;
    }
    if (activePhotographyLightbox?.dialog === dialog) activePhotographyLightbox = null;
    window.removeEventListener('keydown', onKeydown, true);
    window.removeEventListener('resize', scheduleRelayout);
    document.removeEventListener('astro:before-swap', finish);
    backdrop.remove();
    dialog.remove();
    document.documentElement.style.overflow = previousHtmlOverflow;
    document.body.style.overflow = previousBodyOverflow;
    window.scrollTo(scrollX, scrollY);
  };
  const onKeydown = (event) => {
    if (finished || !dialog.isConnected || !['Escape', 'ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    if (event.key === 'Escape') {
      if (reader.dataset.open === 'true') setReaderOpen(false);
      else finish();
    } else if (reader.dataset.open !== 'true' && orderedItems.length > 1) {
      currentIndex = nextPhotographyImageIndex(currentIndex, event.key === 'ArrowRight' ? 1 : -1, orderedItems.length);
      showCurrent();
    }
  };

  const setDescriptionExpanded = (nextExpanded) => {
    if (descriptionToggle.hidden) return;
    descriptionExpanded = Boolean(nextExpanded);
    descriptionBody.hidden = !descriptionExpanded;
    descriptionToggle.setAttribute('aria-expanded', String(descriptionExpanded));
    descriptionToggle.setAttribute('aria-label', descriptionExpanded ? labels.hideDescription : labels.showDescription);
    descriptionToggle.title = descriptionExpanded ? labels.hideDescription : labels.showDescription;
    descriptionArrow.setAttribute('d', descriptionExpanded ? 'M9 6l6 6-6 6' : 'M6 9l6 6 6-6');
    syncReadMoreVisibility();
  };

  closeButton.addEventListener('click', finish);
  descriptionToggle.addEventListener('click', () => setDescriptionExpanded(!descriptionExpanded));
  readMoreButton.addEventListener('click', () => setReaderOpen(true));
  reader.addEventListener('click', (event) => { if (event.target === reader) setReaderOpen(false); });

  let dragStartY = 0;
  let dragStartTime = 0;
  let dragOffsetY = 0;
  let dragPointerId = null;
  let dragMoved = false;
  sheetHandle.addEventListener('pointerdown', (event) => {
    if (window.innerWidth > 1024 || reader.dataset.open !== 'true' || dragPointerId !== null) return;
    dragPointerId = event.pointerId;
    dragStartY = event.clientY;
    dragStartTime = performance.now();
    dragOffsetY = 0;
    dragMoved = false;
    readerPanel.style.transition = 'none';
    sheetHandle.setPointerCapture?.(event.pointerId);
  });
  sheetHandle.addEventListener('pointermove', (event) => {
    if (event.pointerId !== dragPointerId) return;
    const rawDy = event.clientY - dragStartY;
    if (Math.abs(rawDy) > 4) dragMoved = true;
    dragOffsetY = rawDy < 0 ? rawDy * 0.2 : rawDy;
    readerPanel.style.transform = `translateY(${dragOffsetY}px)`;
  });
  const endSheetDrag = (event) => {
    if (event.pointerId !== dragPointerId) return;
    dragPointerId = null;
    sheetHandle.releasePointerCapture?.(event.pointerId);
    const elapsed = Math.max(1, performance.now() - dragStartTime);
    const velocity = dragOffsetY / elapsed;
    const sheetHeight = readerPanel.getBoundingClientRect().height || 240;
    readerPanel.style.transition = '';
    readerPanel.style.transform = '';
    if (!dragMoved || dragOffsetY > sheetHeight * 0.4 || velocity > 0.45) {
      setReaderOpen(false);
    }
  };
  const cancelSheetDrag = (event) => {
    if (event.pointerId !== dragPointerId) return;
    dragPointerId = null;
    sheetHandle.releasePointerCapture?.(event.pointerId);
    readerPanel.style.transition = '';
    readerPanel.style.transform = '';
  };
  sheetHandle.addEventListener('pointerup', endSheetDrag);
  sheetHandle.addEventListener('pointercancel', cancelSheetDrag);
  nextButton.addEventListener('click', () => {
    if (orderedItems.length <= 1) return;
    currentIndex = nextPhotographyImageIndex(currentIndex, 1, orderedItems.length);
    showCurrent();
  });
  backdrop.addEventListener('click', finish);
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog || (event.target === stage && !frame.contains(event.target))) finish();
  });
  window.addEventListener('keydown', onKeydown, true);
  window.addEventListener('resize', scheduleRelayout, { passive: true });
  document.addEventListener('astro:before-swap', finish);
  activePhotographyLightbox = { dialog, close: finish };
  dialog.focus({ preventScroll: true });
  showCurrent();
  return { close: finish, dialog };
}
