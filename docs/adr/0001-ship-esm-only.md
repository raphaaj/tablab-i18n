# Ship an ESM-only package for tablab 2.x

tablab-i18n 1.0.1 shipped CommonJS, ESM, UMD, and IIFE bundles, each with a minified variant, and one declaration file marked as ESM. CommonJS consumers therefore got incorrect types. tablab 2.0.0 dropped every format except ESM, and with them the `Tablab` global that the UMD and IIFE bundles here read. From 2.0.0 this package makes the same choice: one ESM bundle, one minified ESM bundle for browsers, and the declarations they share. Both bundles import tablab instead of containing it, and the peer range accepts only tablab `^2.0.0`. Every supported Node version (24 and later) can load ES modules with `require`, so a second format would add packaging work without serving a supported runtime.

## Considered Options

- **Publish both CommonJS and ESM.** This needs a second declaration file and serves no supported Node version that ESM does not.
- **Keep UMD and IIFE for browsers.** These bundles cannot work with tablab 2.x, which no longer provides the `Tablab` global.
- **Copy tablab into the minified bundle.** Browser pages would not need an import map, but they would download tablab twice, and the copy could differ from the version the page uses.
- **Accept tablab 1.x as well.** This would mean testing each release against two major versions. tablab-i18n 1.0.1 still supports tablab 1.x.

## Consequences

- `require('tablab-i18n')` still works, but it returns an ES module namespace object. The `exports` map uses the `default` condition because an `import` condition would make `require` fail.
- CommonJS TypeScript projects that set `module` to `node16` or `node18` get a compile error, and must change it to `node20` or `nodenext`.
- Browser pages without a bundler need an import map that tells the browser where to find tablab.
- Tools that cannot load ES modules, pages that use the `TablabI18n` global, and projects on tablab 1.x must migrate or stay on 1.0.1.
- The bundles keep their 1.0.1 file names, so CDN URLs that point to the ESM files keep their paths after an upgrade.
- `attw` runs with its `esm-only` profile, which ignores the CommonJS resolution warnings that this decision causes.
