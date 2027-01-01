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
pnpm run build               # compile via Rollup → lib/
```

## Agent skills

### Issue tracker

Issues and specs are tracked in GitHub Issues (`raphaaj/tablab-i18n`) via the `gh` CLI. See `docs/agents/issue-tracker.md`.

### Triage labels

Default vocabulary: `needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`. See `docs/agents/triage-labels.md`.

### Domain docs

Single-context: one `GLOSSARY.md` and `docs/adr/` at the repo root. See `docs/agents/domain.md`.
