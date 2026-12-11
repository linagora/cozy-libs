# Decisions

Decisions taken on cozy-dataproxy-lib, oldest first. Append only: a decision that changes gets a new entry that replaces the old one and cites it. Entry format: the `twake-decisions` skill of [linagora/twake-guidelines](https://github.com/linagora/twake-guidelines/blob/main/skills/twake-decisions/SKILL.md).

Categories: UX, UI, Product, Architecture, Infra, Tech.

## 2026-12-01, \[Tech] DataProxy has 10 seconds to start

- Decision: `dataProxyServicesAvailable` is `undefined` while DataProxy starts, and `false` when its iframe is not ready after 10 seconds; it becomes `true` again if the iframe is ready later.
- Decided by: JF-Cozy (reviewer), [timeout](https://github.com/linagora/cozy-libs/pull/3253#discussion_r4751057063) and [breaking change](https://github.com/linagora/cozy-libs/pull/3253#discussion_r4750902469)
- Why: without a limit, what waits for DataProxy waits forever when its iframe fails; a slow one must still work.
- Scope: `DataProxyProvider`, except in the Flagship app, which has no iframe.

## 2026-12-11, \[Tech] Tests run on jsdom 31

- Decision: the Jest tests of cozy-dataproxy-lib run on jsdom 31, through the environment `jest-environment-jsdom.js` at the repo root, which replaces `jest-environment-jsdom` (it bundles jsdom 26).
- Decided by: Crash-- (CTO), Paseo session, 2026-12-11.
- Why: jsdom 31 is faster than jsdom 26 and closer to what browsers do.
- Scope: cozy-dataproxy-lib, all its specs; the environment is shared by the packages that run DOM tests in the monorepo.
