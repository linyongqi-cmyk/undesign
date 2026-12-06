import { imageCropMobileAttrs } from './mobile-override.js';
import type { ContentImage } from './types';

export function cropFrameStyle(image: ContentImage, { includeMobile = true } = {}): string | undefined {
  const desktop = image.cropAspect ? `aspect-ratio:${image.cropAspect} / 1;overflow:hidden` : '';
  const mobile = includeMobile ? (imageCropMobileAttrs(image).styleFragment || '') : '';
  return [desktop, mobile].filter(Boolean).join(';') || undefined;
}

export function cropFrameMobileAttrs(image: ContentImage) {
  return imageCropMobileAttrs(image).attrs;
}

export function cropImageStyle(image: ContentImage): string {
  return `object-position:${image.cropPosition || 'center'};transform:scale(${image.cropScale || 1});${image.cropAspect ? 'height:100%;max-height:none;object-fit:cover' : ''}`;
}
