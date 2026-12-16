# Decisions

Decisions taken on cozy-minilog, oldest first. Append only: a decision that changes gets a new entry that replaces the old one and cites it. Entry format: the `twake-decisions` skill of [linagora/twake-guidelines](https://github.com/linagora/twake-guidelines/blob/main/skills/twake-decisions/SKILL.md).

Categories: UX, UI, Product, Architecture, Infra, Tech.

## 2026-12-16, \[Tech] The typings are built with TypeScript 6

- Decision: cozy-minilog builds its declaration files with TypeScript 6, not 7, as long as its sources are prototype-style JavaScript and its typings are generated from them.
- Decided by: zatteo (reviewer), [review comment](https://github.com/linagora/cozy-libs/pull/3285#issuecomment-7763626965)
- Why: TypeScript 7 no longer reads this style of JavaScript: the generated typings lose the `Filter` and `Transform` classes and `Minilog.enable`, `disable`, `suggest`, `end` and `unpipe`.
- Scope: cozy-minilog; the rule of `renovate.json` at the repo root keeps its `typescript` below 7.
