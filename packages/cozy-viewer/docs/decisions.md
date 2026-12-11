# Decisions

Decisions taken on cozy-viewer, oldest first. Append only: a decision that changes gets a new entry that replaces the old one and cites it. Entry format: the `twake-decisions` skill of [linagora/twake-guidelines](https://github.com/linagora/twake-guidelines/blob/main/skills/twake-decisions/SKILL.md).

Categories: UX, UI, Product, Architecture, Infra, Tech.

## 2026-12-11, \[Architecture] The toolbar takes a start slot

- Decision: a `ToolbarStart` child of the viewer is shown in the toolbar before the name of the file, after the back button, as `ToolbarButtons` is shown at its end. Without it the toolbar is unchanged.
- Decided by: agent, to be confirmed by Crash-- (CTO).
- Why: an app that opens the viewer outside its own layout, such as Drive answering an intent, has no bar of its own to show its logo; the toolbar had no place for content before the name.
- Scope: `Toolbar`, the `ToolbarStart` export.
