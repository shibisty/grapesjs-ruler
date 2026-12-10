/**
 * `editor.Ruler` in GrapesJS's `Editor` type. Kept out of the JSR package (JSR does not allow
 * changing other packages' types); the npm types load it: the build adds `import './augment'`
 * to dist/index.d.ts (scripts/augment-dts.mjs).
 */
import type { RulerApi } from './index';

declare module 'grapesjs' {
  interface Editor {
    Ruler?: RulerApi;
  }
}
