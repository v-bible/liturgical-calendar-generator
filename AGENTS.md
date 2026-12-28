# AGENTS.md: standing instructions for AI agents on liturgical-calendar-generator

A TypeScript library and CLI that generates Catholic liturgical calendars.
`README.md` covers usage.

## Layout

| Path                      | Contents                                          |
| ------------------------- | ------------------------------------------------- |
| `src/lib/`                | Calendar generation, colors, transfers, iCalendar |
| `src/bin/`, `src/impl.ts` | CLI                                               |
| `liturgical/`             | Calendar data per language                        |
| `locales/`                | Translations                                      |
| `scripts/`                | Build-time scripts                                |

## Conventions

- kebab-case file names. Import through the `@/` alias.
- No `eslint-disable` comments and no blanket `any`.
- Comments describe the code only. Do not cite documents, specs or tickets.
- Resolve bundled files from `PACKAGE_ROOT`, never the working directory.
- Use a translator per call (`i18n.getFixedT`); never change the shared
  language.
- Tests are Vitest, in `test/`.
- Commit messages follow Conventional Commits. `CHANGELOG.md` is generated.
- Run `pnpm check`, `pnpm build` and `pnpm check-exports` before a release, and
  report only what you ran.
