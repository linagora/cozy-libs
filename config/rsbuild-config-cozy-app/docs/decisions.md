# Decisions

Decisions taken on rsbuild-config-cozy-app, oldest first. Append only: a decision that changes gets a new entry that replaces the old one and cites it. Entry format: the `twake-decisions` skill of [linagora/twake-guidelines](https://github.com/linagora/twake-guidelines/blob/main/skills/twake-decisions/SKILL.md).

Categories: UX, UI, Product, Architecture, Infra, Tech.

## 2026-12-01, \[Tech] The @rsbuild/core peer minimum follows the tested version

- Decision: the `@rsbuild/core` peer dependency starts at the version in the package's dev dependencies (`>= 2.3.7` today), and both move together.
- Decided by: zatteo, 2026-12-01, in [linagora/cozy-libs#3265](https://github.com/linagora/cozy-libs/pull/3265)
- Why: every app that upgrades the config also gets the Rsbuild version the config is built and tested against.
- Scope: `package.json` of rsbuild-config-cozy-app; raising the minimum is a breaking change for the apps.

## 2026-12-08, \[Infra] Each service builds to one self-contained file

- Decision: the `services` environment disables chunk splitting, so each service in `build/services` is a single file with no `require` of a sibling chunk.
- Decided by: zatteo, 2026-12-08, after Rsbuild 2 split the services of Home 1.95.0 and Drive 1.112.0 into shared chunks that failed in production with `MODULE_NOT_FOUND`.
- Why: cozy-stack copies only the file declared for the service into its work directory, as `index.js`.
- Scope: the `services` environment of `getRsbuildConfig`, for every app built with `hasServices`.
