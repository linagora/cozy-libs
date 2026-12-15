# Decisions

Decisions taken on cozy-tsconfig, oldest first. Append only: a decision that changes gets a new entry that replaces the old one and cites it. Entry format: the `twake-decisions` skill of [linagora/twake-guidelines](https://github.com/linagora/twake-guidelines/blob/main/skills/twake-decisions/SKILL.md).

Categories: UX, UI, Product, Architecture, Infra, Tech.

## 2026-12-15, \[Architecture] Presets carry the paths of a project

- Decision: cozy-tsconfig ships two presets next to its base config, `cozy-tsconfig/library` and `cozy-tsconfig/app`, which set the paths of a project (`include`, `rootDir`, `declarationDir`, the `@/*` alias) with `${configDir}`.
- Decided by: zatteo, Claude Code session, 2026-12-15, applied in [#3285](https://github.com/linagora/cozy-libs/pull/3285).
- Why: every project repeated the same paths in its `tsconfig.json`, and the base config, made for libraries, had to be overridden by the applications.
- Scope: cozy-tsconfig; the packages of cozy-libs that emit declarations extend the library preset, the applications are meant to extend the app preset.
