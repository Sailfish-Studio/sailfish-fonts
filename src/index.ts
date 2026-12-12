/// <reference path="./vite-assets.d.ts" />
/**
 * Font loading for Sailfish renderers.
 *
 * The woff2 files are imported through Vite asset queries (`?url`) so any Vite
 * consumer can resolve them. At runtime the URLs are fetched into data URIs and
 * injected into a `<style>` element as `@font-face` rules. `loadFonts` only
 * resolves once the fonts are actually available for text measurement — the SVG
 * renderer relies on this (otherwise the first frame measures text with a
 * fallback font and clips shapes).
 *
 * @module @sailfish/fonts
 */
import SansSerifUrl from './NotoSans-Medium.woff2?url';
import SerifUrl from './SourceSerifPro-Regular.woff2?url';
import HandwritingUrl from './handlee-regular.woff2?url';
import MarkerUrl from './Knewave.woff2?url';
import CurlyUrl from './Griffy-Regular.woff2?url';
import PixelUrl from './Grand9K-Pixel.woff2?url';
import ScratchUrl from './ScratchSavers_b2.woff2?url';

/** Canonical font families understood by Sailfish renderers. */
export type FontName =
  | 'Sans Serif'
  | 'Serif'
  | 'Handwriting'
  | 'Marker'
  | 'Curly'
  | 'Pixel'
  | 'Scratch';

/** Asset URL of every bundled font, keyed by font family. */
export const FONT_SOURCES: Readonly<Record<FontName, string>> = {
  'Sans Serif': SansSerifUrl,
  'Serif': SerifUrl,
  'Handwriting': HandwritingUrl,
  'Marker': MarkerUrl,
  'Curly': CurlyUrl,
  'Pixel': PixelUrl,
  'Scratch': ScratchUrl
};

/** `@font-face` CSS rules produced by {@link loadFonts}, keyed by font family. */
export const FONTS: Record<string, string> = {};

const FONT_NAMES = Object.keys(FONT_SOURCES) as FontName[];

const readAsDataUrl = (blob: Blob): Promise<string> => new Promise((resolve, reject) => {
  const reader = new FileReader();
  reader.onload = () => {
    if (typeof reader.result === 'string') {
      resolve(reader.result);
    } else {
      reject(new Error('Could not read font as a data URI'));
    }
  };
  reader.onerror = () => reject(new Error('Could not read font as a data URI'));
  reader.readAsDataURL(blob);
});

const fetchFonts = async (): Promise<void> => {
  await Promise.all(FONT_NAMES.map(async fontName => {
    try {
      const response = await fetch(FONT_SOURCES[fontName]);
      if (!response.ok) {
        throw new Error(`Cannot load font: ${fontName} (invalid HTTP response)`);
      }
      const url = await readAsDataUrl(await response.blob());
      FONTS[fontName] = `@font-face{font-family:"${fontName}";src:url("${url}");}`;
    } catch (error) {
      console.error(error);
    }
  }));
};

const addFontsToDocument = (): void => {
  if (document.getElementById('scratch-font-styles')) {
    return;
  }
  let css = '';
  for (const fontName of FONT_NAMES) {
    const fontCss = FONTS[fontName];
    if (fontCss) {
      css += fontCss;
    }
  }
  const style = document.createElement('style');
  style.id = 'scratch-font-styles';
  style.textContent = css;
  document.body.insertBefore(style, document.body.firstChild);
};

const waitForFontsToLoad = (): Promise<unknown[]> => {
  const promises: Promise<unknown>[] = [];
  if (document.fonts && document.fonts.load) {
    for (const fontName of Object.keys(FONTS)) {
      promises.push(document.fonts.load(`12px ${fontName}`));
    }
  }
  return Promise.all(promises);
};

/**
 * Fetch the bundled fonts, inject their `@font-face` rules into the document and
 * wait until they can be measured.
 */
export const loadFonts = (): Promise<void> => fetchFonts()
  .then(() => {
    addFontsToDocument();
    return waitForFontsToLoad();
  })
  .then(() => undefined)
  .catch(error => {
    console.error(error);
  });

/** The font manager calls this to read the currently registered `@font-face` CSS. */
const getFonts = (): Record<string, string> => FONTS;

export default getFonts;
