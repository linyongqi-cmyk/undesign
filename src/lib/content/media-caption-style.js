import { PLEX_EN_JP_STACK, PLEX_SC_STACK } from './locale.js';

// Map site typography presets to the shared CSS variables used by captions and image text.
export function mediaCaptionStyle(preset = {}, language = '') {
  const fonts = {
    'ibm-plex-sans': PLEX_EN_JP_STACK,
    'ibm-plex-sans-jp': PLEX_EN_JP_STACK,
    'ibm-plex-sans-sc': PLEX_SC_STACK,
    inter: PLEX_EN_JP_STACK,
    'system-sans': 'Arial,"Yu Gothic",sans-serif',
    'system-serif': 'Georgia,"Yu Mincho",serif',
    'noto-sans-jp': PLEX_EN_JP_STACK,
    'noto-sans-sc': PLEX_SC_STACK,
    monospace: 'monospace',
  };
  const isEnglish = language === 'en';
  const font = language === 'zh'
    ? PLEX_SC_STACK
    : language === 'ja'
      ? PLEX_EN_JP_STACK
      : isEnglish
        ? (preset.fontFamily === 'system-serif' || preset.fontFamily === 'monospace' ? fonts[preset.fontFamily] : PLEX_EN_JP_STACK)
        : fonts[preset.fontFamily] || PLEX_EN_JP_STACK;
  const textAlign = isEnglish && preset.textAlign === 'justify' ? 'left' : preset.textAlign || 'left';
  return {
    '--text-font': font,
    '--text-size': `${Number(preset.fontSize) || 14}px`,
    '--text-weight': preset.fontWeight || 300,
    '--text-color': preset.color || '#555555',
    '--text-line-height': preset.lineHeight || 1.8,
    '--text-letter-spacing': `${Number(preset.letterSpacing) || 0}px`,
    '--text-align': textAlign,
    '--text-decoration': preset.textDecoration || 'none',
    '--text-style': preset.fontStyle || 'normal',
    '--text-transform': preset.textTransform || 'none',
    '--text-writing-mode': preset.writingMode || 'horizontal-tb',
    '--text-indent': `${Number(preset.textIndent) || 0}px`,
    '--text-padding': `${Number(preset.paddingTop) || 0}px ${Number(preset.paddingRight) || 0}px ${Number(preset.paddingBottom) || 0}px ${Number(preset.paddingLeft) || 0}px`,
  };
}

// Keep the photography description's earlier note size while sharing paragraph typography settings.
export function photographyLightboxStyle(typography = {}, locale = '') {
  const style = mediaCaptionStyle(typography.paragraph, locale === 'en' ? 'en' : '');
  const previousFontSize = Number(typography.note?.fontSize);
  style['--text-size'] = `${previousFontSize > 0 ? previousFontSize : 12}px`;
  return style;
}
