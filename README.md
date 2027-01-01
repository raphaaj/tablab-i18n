# tablab-i18n <!-- omit in toc -->

[![npm](https://img.shields.io/npm/l/tablab-i18n)](LICENSE)
[![npm](https://img.shields.io/npm/v/tablab-i18n)](https://www.npmjs.com/package/tablab-i18n)
[![npm](https://img.shields.io/npm/dt/tablab-i18n)](https://www.npmjs.com/package/tablab-i18n)
[![Coverage Status](https://coveralls.io/repos/github/raphaaj/tablab-i18n/badge.svg?branch=main)](https://coveralls.io/github/raphaaj/tablab-i18n?branch=main)
[![CI](https://github.com/raphaaj/tablab-i18n/actions/workflows/ci.yml/badge.svg)](https://github.com/raphaaj/tablab-i18n/actions/workflows/ci.yml)

Internationalized messages for [tablab](https://github.com/raphaaj/tablab)'s failed write results.

## Table of Content <!-- omit in toc -->

- [Supported locales](#supported-locales)
- [Install](#install)
  - [Requirements](#requirements)
  - [Loading in a browser](#loading-in-a-browser)
- [Usage](#usage)
- [License](#license)

## Supported locales

| Locale |  Language  | Localization Function |
| :----: | :--------: | :-------------------: |
| en-US  |  English   |    `localizeEnUs`     |
| pt-BR  | Portuguese |    `localizePtBr`     |

## Install

tablab-i18n works together with [tablab](https://github.com/raphaaj/tablab), so install both. With [node](https://nodejs.org/en/) installed, run

```shell
npm install tablab-i18n tablab
```

or, with [pnpm](https://pnpm.io/),

```shell
pnpm add tablab-i18n tablab
```

### Requirements

tablab-i18n supports Node 24 and later, and tablab 2.x. It is published only as an ES module, compiled to ES2022, and includes its TypeScript types.

If you are upgrading from 1.0.1, use tablab 1.x, or need CommonJS, UMD or IIFE bundles, see the [changelog](CHANGELOG.md#migrating-from-101).

### Loading in a browser

To use tablab-i18n without a build step, load the minified bundles from a CDN. tablab-i18n imports tablab by name, so the page needs an [import map](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/script/type/importmap) that tells the browser where to find it. Place the import map before the module script:

```html
<pre id="messages"></pre>

<script type="importmap">
  {
    "imports": {
      "tablab": "https://cdn.jsdelivr.net/npm/tablab@2/lib/index.es.min.mjs",
      "tablab-i18n": "https://cdn.jsdelivr.net/npm/tablab-i18n@2/lib/index.es.min.mjs"
    }
  }
</script>

<script type="module">
  import { Parser, Tab } from 'tablab';
  import { localizePtBr } from 'tablab-i18n';

  const tab = new Tab();
  const parser = new Parser();

  const writeResults = parser
    .parseAll('0-1')
    .map((parsedInstruction) => parsedInstruction.writeOnTab(tab));

  localizePtBr(writeResults);

  document.getElementById('messages').textContent = writeResults
    .map((writeResult) => writeResult.failureMessage)
    .join('\n');
</script>
```

## Usage

The lib exposes the `localize` object and all the localization functions individually.

A localization function is responsible for localizing a collection of write results. It must be called with an array of write result objects. For each object, if it is a failed write result with a failure reason identifier defined by the lib [tablab](https://github.com/raphaaj/tablab), its failure message will be updated according to the given locale. Otherwise, the write result object will be kept unchanged.

The `localize` object maps a [supported locale](#supported-locales) to its corresponding localization function. Below is an example of how the `localize` object can be used to localize a collection of write results:

```js
import { Parser, Tab } from 'tablab';
import { localize } from 'tablab-i18n';

const instructions = '0-1';

const tab = new Tab();
const parser = new Parser();

const writeResults = parser
  .parseAll(instructions)
  .map((parsedInstruction) => parsedInstruction.writeOnTab(tab));

const locale = 'en-US'; // any supported locale
localize[locale](writeResults); // localize the failure message of all failed write results
```

Below is an example of how a specific localization function can be used to localize a collection of write results:

```js
import { Parser, Tab } from 'tablab';
import { localizeEnUs } from 'tablab-i18n';

const instructions = '0-1';

const tab = new Tab();
const parser = new Parser();

const writeResults = parser
  .parseAll(instructions)
  .map((parsedInstruction) => parsedInstruction.writeOnTab(tab));

localizeEnUs(writeResults); // localize the failure message of all failed write results (en-US)
```

## License

[MIT](LICENSE)
