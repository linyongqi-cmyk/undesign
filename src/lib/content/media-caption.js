// Shared rules for media text. The front end, the local editor and the Puck
// conversions all read captions and image link labels through this module so a
// single default, unit and validation rule applies to every media component.
import { validExternalUrl } from './free-media.js';
import { imageHoverFields } from './image-hover.js';

const mediaCaptionDefaultGap = 4;
export const mediaCaptionMinGap = 0;
export const mediaCaptionMaxGap = 120;

const clampGap = (value) => Math.min(mediaCaptionMaxGap, Math.max(mediaCaptionMinGap, Math.round(value)));

export function mediaCaptionSettings(value) {
  const gap = Number(value?.gap);
  return {
    position: value?.position === 'top' ? 'top' : 'bottom',
    gap: Number.isFinite(gap) ? clampGap(gap) : mediaCaptionDefaultGap,
  };
}

// The caption rendered outside a media viewport; null when there is no text,
// so an empty caption leaves no blank space behind.
export function mediaCaption(source, locale = 'ja') {
  const enText = typeof source?.captionEn === 'string' ? source.captionEn.trim() : '';
  const jaText = typeof source?.caption === 'string' ? source.caption.trim() : '';
  const useEn = locale === 'en' && Boolean(enText);
  const text = useEn ? enText : jaText;
  if (!text) return null;
  return { text, fallback: locale === 'en' && !useEn, ...mediaCaptionSettings(source?.captionSettings) };
}

// Persisted caption fields for one media item. The text stays in `caption`
// (legacy data already uses it); position and gap live in `captionSettings`
// and are only written when they differ from the defaults.
export function mediaCaptionFields(source) {
  const caption = typeof source?.caption === 'string' ? source.caption : '';
  const captionEn = typeof source?.captionEn === 'string' ? source.captionEn : '';
  const settings = mediaCaptionSettings(source?.captionSettings);
  return {
    caption,
    ...(captionEn ? { captionEn } : {}),
    ...(source?.captionSettings !== undefined && (settings.position !== 'bottom' || settings.gap !== mediaCaptionDefaultGap) ? { captionSettings: settings } : {}),
  };
}

// A clickable label inside the visible image viewport. Invalid text or a
// non-HTTPS address removes the label instead of producing a broken link.
export function imageLinkLabel(image, locale = 'ja') {
  const jaText = typeof image?.linkLabel?.text === 'string' ? image.linkLabel.text.trim() : '';
  const enText = typeof image?.linkLabel?.textEn === 'string' ? image.linkLabel.textEn.trim() : '';
  const text = locale === 'en' && enText ? enText : jaText;
  const href = validExternalUrl(image?.linkLabel?.href);
  if (!text || !href) return null;
  return { text, ...(enText ? { textEn: enText } : {}), href, newTab: image.linkLabel.newTab !== false };
}

function imageLinkFields(image) {
  const jaText = typeof image?.linkLabel?.text === 'string' ? image.linkLabel.text.trim() : '';
  const enText = typeof image?.linkLabel?.textEn === 'string' ? image.linkLabel.textEn.trim() : '';
  const href = validExternalUrl(image?.linkLabel?.href);
  if ((!jaText && !enText) || !href) return {};
  return {
    linkLabel: {
      text: jaText || enText,
      ...(enText ? { textEn: enText } : {}),
      href,
      newTab: image.linkLabel.newTab !== false,
    },
  };
}

// One image's persisted fields, shared by every conversion path.
export function imageData(image) {
  if (!image || typeof image !== 'object') return { src: '', alt: '', caption: '' };
  return {
    src: image.src || '',
    alt: image.alt || '',
    ...(typeof image.altEn === 'string' && image.altEn !== '' ? { altEn: image.altEn } : {}),
    ...(typeof image.photographyDescription === 'string' ? { photographyDescription: image.photographyDescription } : {}),
    ...(typeof image.photographyDescriptionEn === 'string' && image.photographyDescriptionEn !== '' ? { photographyDescriptionEn: image.photographyDescriptionEn } : {}),
    ...mediaCaptionFields(image),
    ...imageLinkFields(image),
    ...(image.cropAspect ? { cropAspect: image.cropAspect } : {}),
    ...(image.cropScale ? { cropScale: image.cropScale } : {}),
    ...(image.cropPosition ? { cropPosition: image.cropPosition } : {}),
    ...(image.mobileCropAspect ? { mobileCropAspect: image.mobileCropAspect } : {}),
    ...(image.mobileCropScale ? { mobileCropScale: image.mobileCropScale } : {}),
    ...(image.mobileCropPosition ? { mobileCropPosition: image.mobileCropPosition } : {}),
    ...imageHoverFields(image),
  };
}
