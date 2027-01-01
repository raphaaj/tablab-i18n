# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```sh
# Install (pnpm 12)
pnpm install                 # install dependencies

# Test
pnpm test                    # run all tests (Vitest)
pnpm test <path>             # run single test file, e.g. pnpm test tests/helpers/build-localizer.test.ts
pnpm run test:coverage       # tests + coverage report

# Type check, lint & format
pnpm run typecheck           # tsc on src + tests (Vitest does not check types)
pnpm run lint                # ESLint (src + tests)
pnpm run lint:fix            # ESLint with auto-fix
pnpm run prettier:check      # check formatting
pnpm run prettier:write      # apply formatting

# Build
pnpm run build               # compile via tsdown → lib/
pnpm run validate:package    # pack, then check with publint and attw (build first)

# Release (maintainer only, see docs/releasing.md)
pnpm run release:version <v>  # bump, commit and tag; pushing the tag stages the package on npm
```

## Architecture

The package replaces the failure messages of tablab's failed write results with localized ones. tablab (2.x) is a peer dependency and provides the write results, the failure reasons, and the description factory.

- `src/index.ts`: public API. Exports `localizeEnUs`, `localizePtBr`, `localize` (a record of localizers keyed by locale), and the `Locale` and `Localizer` types.
- `src/helpers/build-localizer.ts`: `buildLocalizer(templateProvider)` returns a `Localizer`, a function that takes write results and updates each `failureMessage` in place, including those of child results. Results that succeeded or whose failure reason is not one of tablab's `InvalidInstructionReason` values keep their message.
- `src/providers/<locale>/`: one message template provider per locale, mapping each `InvalidInstructionReason` to a message, or to a function that builds one from the failure data.

To add a locale, add its provider, then build its localizer in `src/index.ts`, export it, and add it to `Locale` and `localize`. Cover the provider in `tests/providers/`, and list the locale in the README.

## Build output

tsdown (`tsdown.config.ts`) bundles `src/index.ts` into `lib/` as ESM only, compiled to ES2022:

- `index.es.mjs`: the package entry point.
- `index.es.min.mjs`: minified bundle for browsers and CDNs, also exported as `tablab-i18n/lib/index.es.min.mjs`.
- `index.d.ts`: type declarations shared by both bundles.

Both bundles import tablab instead of containing it; tsdown keeps peer dependencies external. Re-export types from `src/index.ts` with the `type` modifier; the build fails without it. tsdown is pinned to an exact version and its updates are never merged automatically. See `docs/adr/0001-ship-esm-only.md` for why there is no CommonJS, UMD, or IIFE output.

## Agent skills

### Issue tracker

Issues and specs are tracked in GitHub Issues (`raphaaj/tablab-i18n`) via the `gh` CLI. See `docs/agents/issue-tracker.md`.

### Triage labels

Default vocabulary: `needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`. See `docs/agents/triage-labels.md`.

### Domain docs

Single-context: one `GLOSSARY.md` and `docs/adr/` at the repo root. See `docs/agents/domain.md`.
