# Decisions

Decisions taken on cozy-realtime, oldest first. Append only: a decision that changes gets a new entry that replaces the old one and cites it. Entry format: the `twake-decisions` skill of [linagora/twake-guidelines](https://github.com/linagora/twake-guidelines/blob/main/skills/twake-decisions/SKILL.md).

Categories: UX, UI, Product, Architecture, Infra, Tech.

## 2026-12-08, \[Architecture] Realtime lifecycle callback contract

- Decision: realtime event listeners, the socket factory and subscription handlers may call back into the realtime lifecycle, but logger methods, socket operations and observers attached by the socket provider must not reenter it.
- Decided by: doubleface (author), following JF-Cozy's [transport](https://github.com/linagora/cozy-libs/pull/3272#discussion_r4841744564) and [callback](https://github.com/linagora/cozy-libs/pull/3272#discussion_r4841746380) review.
- Why: providers can observe transport activity without changing which realtime run owns the event; lifecycle changes belong at the explicit callback boundaries.
- Scope: cozy-realtime, all platforms, including custom loggers and WebSocket adapters.

## 2026-12-11, \[Tech] Tests run on jsdom 31

- Decision: the Jest tests of cozy-realtime run on jsdom 31, through the environment `jest-environment-jsdom.js` at the repo root, which replaces `jest-environment-jsdom` (it bundles jsdom 26).
- Decided by: Crash-- (CTO), Paseo session, 2026-12-11.
- Why: jsdom 31 is faster than jsdom 26 and closer to what browsers do.
- Scope: cozy-realtime, all its specs; the environment is shared by the packages that run DOM tests in the monorepo.
