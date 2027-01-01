# Changelog

All notable changes to this project will be documented in this file.

## [2.0.0] - (Unreleased)

tablab-i18n is now an ES module package for tablab 2.x and Node 24 and later. The public API and the localized messages are the same as in 1.0.1, so only your tablab version and how you load the package may need to change.

### Breaking changes

- tablab 2.x is required. tablab 1.x is no longer supported.
- Node 24 or later is required.
- The bundles are compiled to ES2022 instead of ES2015. To support older environments, transpile tablab-i18n in your own build.
- The CommonJS, UMD and IIFE bundles were removed, and with them the `TablabI18n` global. The package now contains only an ES module, `lib/index.es.mjs`, and its minified version, `lib/index.es.min.mjs`.

### Fixed

- Type resolution: the package now lists its types first, and they describe the ES module that is actually loaded. In 1.0.1, `require` loaded a CommonJS bundle whose types were marked as an ES module.

### Migrating from 1.0.1

Version 1.0.1 remains available on npm and CDNs for tablab 1.x. If you need tablab 1.x, an older Node version or one of the removed formats, stay on it with `npm install tablab-i18n@1.0.1 tablab@1.0.0`.

Otherwise, upgrade both packages together with `npm install tablab-i18n@2 tablab@2`. tablab 2.0.0 has similar breaking changes, described in [its changelog](https://github.com/raphaaj/tablab/blob/main/CHANGELOG.md).

**If you use `import`**, your code does not need to change:

```js
import { localize } from 'tablab-i18n';
```

**If you use `require`**, it still works on the supported Node versions, which can load ES modules with it:

```js
const { localize } = require('tablab-i18n');
```

Tools that cannot load ES modules with `require` need to be updated or stay on 1.0.1.

**If you use TypeScript in a CommonJS project** with `module` set to `node16` or `node18`, change it to `nodenext` (TypeScript 5.8 or later) or `node20` (TypeScript 5.9 or later). With the old values, TypeScript reports an error when a CommonJS file loads an ES module. Other `module` settings, such as `commonjs`, do not need to change.

**If you use a script tag**, replace the UMD or IIFE bundles and the `Tablab` and `TablabI18n` globals with an import map and a module script. The import map is required because tablab-i18n imports tablab by name:

```html
<!-- Before -->
<script src="https://cdn.jsdelivr.net/npm/tablab@1.0.0/lib/index.global.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/tablab-i18n@1.0.1/lib/index.global.min.js"></script>
<script>
  const tab = new Tablab.Tab();
  const { localize } = TablabI18n;
</script>

<!-- After -->
<script type="importmap">
  {
    "imports": {
      "tablab": "https://cdn.jsdelivr.net/npm/tablab@2/lib/index.es.min.mjs",
      "tablab-i18n": "https://cdn.jsdelivr.net/npm/tablab-i18n@2/lib/index.es.min.mjs"
    }
  }
</script>
<script type="module">
  import { Tab } from 'tablab';
  import { localize } from 'tablab-i18n';

  const tab = new Tab();
</script>
```

To keep using the globals, make sure that both URLs include the version, as in the first example. A URL without a version loads the latest release, which no longer has that file.

## [1.0.1] - (2024-11-03)

### Bug Fixes

* **deps-peer:** update peer dependency of tablab from version 1.0.0-alpha.5 to 1.0.0 ([8189b90](https://github.com/raphaaj/tablab-i18n/commit/8189b90227fb2f313de60d4c88049d26f3f19d46))

## [1.0.0] - (2024-11-03)

First release.
