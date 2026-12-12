# @sailfish/fonts

Fonts for Sailfish SVG rendering. The woff2 files are shipped as Vite assets and
loaded into `@font-face` rules at runtime.

## Usage

```js
import {loadFonts} from '@sailfish/fonts';

// Fetches the fonts, injects `@font-face` rules and waits until they are ready
// to be measured. Call this once before rendering text.
await loadFonts();
```

The package publishes TypeScript sources and resolves its fonts with Vite asset
queries (`?url`), so it must be consumed through a Vite-based bundler (or a
bundler with equivalent asset query support).

- `FONT_SOURCES`: immutable map of font family name to asset URL
- `FONTS`: map of font family name to the generated `@font-face` CSS rule
- `loadFonts()`: load and register the bundled fonts
- default export `getFonts()`: returns the same `FONTS` object
- `FontName`: union of the bundled font family names

## Fonts

| Family | File |
| --- | --- |
| Sans Serif | `NotoSans-Medium.woff2` |
| Serif | `SourceSerifPro-Regular.woff2` |
| Handwriting | `handlee-regular.woff2` |
| Marker | `Knewave.woff2` |
| Curly | `Griffy-Regular.woff2` |
| Pixel | `Grand9K-Pixel.woff2` |
| Scratch | `ScratchSavers_b2.woff2` |

## Development

```bash
bun install
bun run typecheck
bun run test
bun run lint
```

## License

The fonts are licensed under the SIL Open Font License, see [OFL.txt](OFL.txt).
The package code is MIT licensed, see [LICENSE.txt](LICENSE.txt).
