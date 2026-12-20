export const DEFAULT_LOCALE = 'en';
export const SUPPORTED_LOCALES = ['en', 'ja'];
export const PLEX_EN_JP_STACK = '"IBM Plex Sans","IBM Plex Sans JP","Yu Gothic",sans-serif';
export const PLEX_SC_STACK = '"IBM Plex Sans","IBM Plex Sans SC","PingFang SC",sans-serif';
export const ENGLISH_FONT_STACK = PLEX_EN_JP_STACK;

export function normalizeLocale(locale) {
  return locale === 'ja' ? 'ja' : 'en';
}

export function localeRouteBase(base = '/', locale = DEFAULT_LOCALE) {
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  return normalizeLocale(locale) === 'ja' ? `${normalizedBase}ja/` : normalizedBase;
}

export function localeAlternatePaths(pathname = '/', base = '/') {
  const basePrefix = (base || '/').replace(/\/$/, '');
  const raw = String(pathname || '/').replace(/\/index\.html$/, '/');
  const sitePath = basePrefix && (raw === basePrefix || raw.startsWith(`${basePrefix}/`))
    ? (raw.slice(basePrefix.length) || '/')
    : raw;
  const isJa = sitePath === '/ja' || sitePath.startsWith('/ja/');
  const stripped = (isJa ? sitePath.slice(3) : sitePath).replace(/\/$/, '') || '/';
  const suffix = stripped === '/' ? '/' : `${stripped}/`;
  return {
    locale: isJa ? 'ja' : 'en',
    routePath: stripped,
    enPath: `${basePrefix}${suffix}`,
    jaPath: `${basePrefix}/ja${suffix}`,
  };
}

export function pickText(jaValue, enValue, locale = DEFAULT_LOCALE) {
  if (normalizeLocale(locale) === 'en' && typeof enValue === 'string' && enValue.trim()) {
    return enValue;
  }
  return typeof jaValue === 'string' ? jaValue : '';
}

export function pickParagraphs(jaValue, enValue, locale = DEFAULT_LOCALE) {
  if (
    normalizeLocale(locale) === 'en'
    && Array.isArray(enValue)
    && enValue.some((item) => typeof item === 'string' && item.trim())
  ) {
    return enValue;
  }
  return Array.isArray(jaValue) ? jaValue : [];
}

export function localizedTextFont(presetFont = 'ibm-plex-sans-jp', { locale = DEFAULT_LOCALE, articleLanguage = '', research = false } = {}) {
  const fonts = {
    'system-sans': 'Arial,"Yu Gothic",sans-serif',
    'system-serif': 'Georgia,"Yu Mincho",serif',
    'ibm-plex-sans': PLEX_EN_JP_STACK,
    'ibm-plex-sans-jp': PLEX_EN_JP_STACK,
    'ibm-plex-sans-sc': PLEX_SC_STACK,
    'noto-sans-jp': PLEX_EN_JP_STACK,
    'noto-sans-sc': PLEX_SC_STACK,
    inter: PLEX_EN_JP_STACK,
    monospace: 'monospace',
  };
  if (articleLanguage === 'zh') return PLEX_SC_STACK;
  if (articleLanguage === 'ja') return PLEX_EN_JP_STACK;
  if (normalizeLocale(locale) === 'en' && !research) {
    if (presetFont === 'system-serif' || presetFont === 'monospace') return fonts[presetFont];
    return PLEX_EN_JP_STACK;
  }
  return fonts[presetFont] || PLEX_EN_JP_STACK;
}

export function localizedTextAlign(presetAlign = 'left', { locale = DEFAULT_LOCALE, articleLanguage = '' } = {}) {
  if (normalizeLocale(locale) === 'en' && articleLanguage !== 'zh' && presetAlign === 'justify') {
    return 'left';
  }
  return presetAlign || 'left';
}

export function localizeImage(image, locale = DEFAULT_LOCALE) {
  if (!image || typeof image === 'string' || normalizeLocale(locale) !== 'en') return image;
  const linkLabel = image.linkLabel && typeof image.linkLabel === 'object'
    ? { ...image.linkLabel, text: pickText(image.linkLabel.text, image.linkLabel.textEn, locale) }
    : image.linkLabel;
  return {
    ...image,
    alt: pickText(image.alt, image.altEn, locale),
    caption: pickText(image.caption, image.captionEn, locale),
    ...(image.photographyDescription !== undefined || image.photographyDescriptionEn !== undefined
      ? { photographyDescription: pickText(image.photographyDescription, image.photographyDescriptionEn, locale) }
      : {}),
    ...(linkLabel !== undefined ? { linkLabel } : {}),
  };
}

function localizeMediaCompositionItem(item, locale) {
  if (!item || typeof item !== 'object') return item;
  if (item.kind === 'image') return { ...item, image: localizeImage(item.image, locale) };
  if (item.kind === 'imageCarousel') {
    return {
      ...item,
      images: (item.images || []).map((image) => localizeImage(image, locale)),
      caption: pickText(item.caption, item.captionEn, locale),
    };
  }
  if (item.kind === 'content') return { ...item, block: localizeBlock(item.block, locale) };
  return item;
}

function localizeFreeSizeItem(item, locale) {
  if (!item || typeof item !== 'object') return item;
  if (item.kind === 'image') return { ...item, image: localizeImage(item.image, locale) };
  if (item.kind === 'imageCarousel') {
    return {
      ...item,
      images: (item.images || []).map((image) => localizeImage(image, locale)),
      caption: pickText(item.caption, item.captionEn, locale),
    };
  }
  if (item.kind === 'localVideo' || item.kind === 'videoEmbed') {
    return { ...item, caption: pickText(item.caption, item.captionEn, locale) };
  }
  if (item.kind === 'sourceCard') {
    return {
      ...item,
      text: pickText(item.text, item.textEn, locale),
      linkText: pickText(item.linkText, item.linkTextEn, locale),
      caption: pickText(item.caption, item.captionEn, locale),
    };
  }
  if (item.kind === 'component') return { ...item, block: localizeBlock(item.block, locale) };
  return item;
}

export function localizeBlock(block, locale = DEFAULT_LOCALE) {
  if (!block || typeof block !== 'object' || normalizeLocale(locale) !== 'en') return block;
  switch (block.kind) {
    case 'paragraph':
    case 'richText':
    case 'note':
      return { ...block, text: pickParagraphs(block.text, block.textEn, locale) };
    case 'subheading':
    case 'internalLink':
    case 'externalLink':
      return { ...block, text: pickText(block.text, block.textEn, locale) };
    case 'quote':
      return { ...block, quote: pickText(block.quote, block.quoteEn, locale) };
    case 'link':
      return { ...block, linkLabel: pickText(block.linkLabel, block.linkLabelEn, locale) };
    case 'specifications':
      return {
        ...block,
        ...(Array.isArray(block.items)
          ? {
            items: block.items.map((item) => ({
              ...item,
              label: pickText(item.label, item.labelEn, locale),
              value: pickText(item.value, item.valueEn, locale),
            })),
          }
          : {}),
      };
    case 'sourceCard':
      return {
        ...block,
        text: pickText(block.text, block.textEn, locale),
        linkText: pickText(block.linkText, block.linkTextEn, locale),
        caption: pickText(block.caption, block.captionEn, locale),
      };
    case 'imageWithCaption':
      return { ...block, image: localizeImage(block.image, locale) };
    case 'imagePair':
      return { ...block, images: (block.images || []).map((image) => localizeImage(image, locale)) };
    case 'imageCarousel':
      return {
        ...block,
        images: (block.images || []).map((image) => localizeImage(image, locale)),
        caption: pickText(block.caption, block.captionEn, locale),
      };
    case 'localVideo':
    case 'videoEmbed':
      return { ...block, caption: pickText(block.caption, block.captionEn, locale) };
    case 'wideMedia':
      return {
        ...block,
        items: (block.items || []).map((image) => localizeImage(image, locale)),
        caption: pickText(block.caption, block.captionEn, locale),
      };
    case 'componentGroup':
      return { ...block, items: (block.items || []).map((item) => localizeBlock(item, locale)) };
    case 'layoutGroup':
      return {
        ...block,
        items: (block.items || []).map((item) => localizeBlock(item, locale)),
        ...(Array.isArray(block.sideItems)
          ? { sideItems: block.sideItems.map((item) => localizeBlock(item, locale)) }
          : {}),
      };
    case 'mediaComposition':
      return {
        ...block,
        ...(Array.isArray(block.columns)
          ? { columns: block.columns.map((column) => ({ ...column, items: (column.items || []).map((item) => localizeMediaCompositionItem(item, locale)) })) }
          : {}),
        ...(Array.isArray(block.items)
          ? { items: block.items.map((item) => localizeMediaCompositionItem(item, locale)) }
          : {}),
      };
    case 'freeSizeGroup':
      return { ...block, items: (block.items || []).map((item) => localizeFreeSizeItem(item, locale)) };
    default:
      return block;
  }
}

export function localizeWork(work, locale = DEFAULT_LOCALE) {
  if (!work || typeof work !== 'object' || normalizeLocale(locale) !== 'en') return work;
  return {
    ...work,
    title: pickText(work.title, work.titleEn, locale),
    type: pickText(work.type, work.typeEn, locale),
    description: pickText(work.description, work.descriptionEn, locale),
    seoTitle: pickText(work.seoTitle, work.seoTitleEn, locale),
    seoDescription: pickText(work.seoDescription, work.seoDescriptionEn, locale),
    ...(Array.isArray(work.gallery) ? { gallery: work.gallery.map((item) => localizeImage(item, locale)) } : {}),
    ...(Array.isArray(work.sections) ? { sections: work.sections.map((block) => localizeBlock(block, locale)) } : {}),
    ...(Array.isArray(work.leftSections) ? { leftSections: work.leftSections.map((block) => localizeBlock(block, locale)) } : {}),
    ...(Array.isArray(work.photographyGallery2Sections)
      ? { photographyGallery2Sections: work.photographyGallery2Sections.map((block) => localizeBlock(block, locale)) }
      : {}),
  };
}

export function localizeAbout(profile, locale = DEFAULT_LOCALE) {
  if (!profile || typeof profile !== 'object') return profile;
  if (normalizeLocale(locale) !== 'en') return profile;
  return {
    ...profile,
    facts: (profile.facts || []).map((fact) => ({
      ...fact,
      period: pickText(fact.period, fact.periodEn, locale),
      text: pickText(fact.text, fact.textEn, locale),
    })),
    biographyEn: pickParagraphs(profile.biographyJa, profile.biographyEn, locale),
  };
}
