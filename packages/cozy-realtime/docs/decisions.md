# Decisions

Decisions taken on cozy-realtime, oldest first. Append only: a decision that changes gets a new entry that replaces the old one and cites it. Entry format: the `twake-decisions` skill of [linagora/twake-guidelines](https://github.com/linagora/twake-guidelines/blob/main/skills/twake-decisions/SKILL.md).

Categories: UX, UI, Product, Architecture, Infra, Tech.

## 2026-12-03, \[Architecture] Stop cancels the current realtime run

- Decision: `stop()` cancels the current run's pending connection work and retry timers; a subsequent `start()` or subscription starts a fresh run.
- Decided by: doubleface, confirmed in direct coordination on 2026-12-03.
- Why: A delayed retry must not open a socket after its owner has cleaned up the realtime instance.
- Scope: `cozy-realtime`, for both standard and shared-drive connections. The realtime plugin also calls `stop()` on logout, including when there are no document subscriptions.
