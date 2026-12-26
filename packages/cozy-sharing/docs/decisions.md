# Decisions

Decisions taken on cozy-sharing, oldest first. Append only: a decision that changes gets a new entry that replaces the old one and cites it. Entry format: the `twake-decisions` skill of [linagora/twake-guidelines](https://github.com/linagora/twake-guidelines/blob/main/skills/twake-decisions/SKILL.md).

Categories: UX, UI, Product, Architecture, Infra, Tech.

## 2026-12-11, \[Tech] Tests run on jsdom 31

- Decision: the Jest tests of cozy-sharing run on jsdom 31, through the environment `jest-environment-jsdom.js` at the repo root, which replaces `jest-environment-jsdom` (it bundles jsdom 26).
- Decided by: Crash-- (CTO), Paseo session, 2026-12-11.
- Why: jsdom 31 is faster than jsdom 26 and closer to what browsers do.
- Scope: cozy-sharing, all its specs; the environment is shared by the packages that run DOM tests in the monorepo.

## 2026-12-17, \[Product] The share dialog does not open the native share sheet

- Decision: on mobile, the link bar passes the public link on with "Copy link"; no button opens the share sheet of the phone (`navigator.share`).
- Decided by: Bob Podvalnyi (PO), [linagora/twake-drive#4737](https://github.com/linagora/twake-drive/issues/4737).
- Why: "Copy link" is the main action of the bar and takes most of its width.
- Scope: mobile, every dialog that shows the link bar (`ShareByLink`).

## 2026-12-21, \[UI] The empty members card does not fill the free height

- Decision: on mobile, the card shown when nobody is invited gets its height from its padding, close to the 226px of the mockup; it does not stretch to fill the free height of the dialog.
- Decided by: JF-Cozy, [linagora/cozy-libs#3290](https://github.com/linagora/cozy-libs/pull/3290).
- Why: filling the height needs a layout mechanism through every level of the dialog, for little visual gain.
- Scope: mobile, share dialogs with the members empty state; the card itself is `EmptyMembers` in cozy-ui.

## 2026-12-26, \[UX] A contact suggestion shows an address once

- Decision: under its name, a suggested contact shows its instance address, else its primary email, else "-"; there is no second line when it would repeat the name.
- Decided by: an agent session (Claude Code), on Crash-- (CTO)'s request to fix the subtitle, 2026-12-26.
- Why: a contact without a known instance is recognised by the email that gets the invitation.
- Scope: desktop and mobile, the suggestions of the share dialog (`makeMemberFromContact`).
