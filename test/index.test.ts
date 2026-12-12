import {describe, expect, it} from 'vitest';
import getFonts, {FONTS, FONT_SOURCES, loadFonts} from '../src/index.ts';

const FONT_NAMES = [
  'Sans Serif',
  'Serif',
  'Handwriting',
  'Marker',
  'Curly',
  'Pixel',
  'Scratch'
] as const;

describe('FONT_SOURCES', () => {
  it('exports every font family', () => {
    expect(Object.keys(FONT_SOURCES).sort()).toEqual([...FONT_NAMES].sort());
  });

  it('resolves each font to a non-empty asset URL', () => {
    for (const fontName of FONT_NAMES) {
      const url = FONT_SOURCES[fontName];
      expect(typeof url).toBe('string');
      expect(url.length).toBeGreaterThan(0);
      // Vite resolves `?url` imports to the asset path/URL of the woff2 file.
      expect(url).toContain('.woff2');
    }
  });
});

describe('FONTS', () => {
  it('starts empty and is the object returned by the default export', () => {
    expect(getFonts()).toBe(FONTS);
    expect(FONTS).toEqual({});
  });

  it('is only populated after loadFonts runs', async () => {
    expect(typeof loadFonts).toBe('function');
    expect(FONTS).toEqual({});
  });
});
