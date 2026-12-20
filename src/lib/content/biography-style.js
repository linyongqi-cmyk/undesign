import { PLEX_EN_JP_STACK, PLEX_SC_STACK } from './locale.js';

const fontStacks = {
  'IBM Plex Sans': PLEX_EN_JP_STACK,
  'IBM Plex Sans JP': PLEX_EN_JP_STACK,
  'IBM Plex Sans SC': PLEX_SC_STACK,
  'ibm-plex-sans': PLEX_EN_JP_STACK,
  'ibm-plex-sans-jp': PLEX_EN_JP_STACK,
  'ibm-plex-sans-sc': PLEX_SC_STACK,
  inter: PLEX_EN_JP_STACK,
  'system-sans': 'Arial, sans-serif',
  'system-serif': 'Georgia, serif',
  'noto-sans-jp': PLEX_EN_JP_STACK,
  'Noto Sans JP': PLEX_EN_JP_STACK,
  'Noto Sans SC': PLEX_SC_STACK,
  monospace: 'monospace',
};

export function biographyTextStyle(profile, language) {
  const style = profile[`biographyStyle${language}`] || {};
  const defaultFont = language === 'Zh' ? 'IBM Plex Sans SC' : language === 'Ja' ? 'IBM Plex Sans JP' : 'IBM Plex Sans';
  const font = profile[`biographyFont${language}`] || defaultFont;
  return {
    'font-family': fontStacks[font] || `"${font}", sans-serif`,
    'font-size': style.fontSize ? `${Number(style.fontSize)}px` : undefined,
    'font-weight': style.fontWeight,
    'line-height': style.lineHeight,
    'letter-spacing': style.letterSpacing === undefined ? undefined : `${Number(style.letterSpacing)}px`,
    'text-align': language === 'En' && style.textAlign === 'justify' ? 'left' : style.textAlign,
    'text-decoration': style.textDecoration,
    'font-style': style.fontStyle,
    color: style.color,
    '--bio-paragraph-spacing': `${Number(style.paragraphSpacing ?? 12)}px`,
  };
}
