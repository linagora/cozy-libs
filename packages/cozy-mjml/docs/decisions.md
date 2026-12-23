# Decisions

Decisions taken on cozy-mjml, oldest first. Append only: a decision that changes gets a new entry that replaces the old one and cites it. Entry format: the `twake-decisions` skill of [linagora/twake-guidelines](https://github.com/linagora/twake-guidelines/blob/main/skills/twake-decisions/SKILL.md).

Categories: UX, UI, Product, Architecture, Infra, Tech.

## 2026-12-22, \[Product] The email footer help link points to Twake Academy

- Decision: the "Help & support" link of the email footer points to Twake Academy, `https://twake-academy.twake.app/fr/` in French and `https://twake-academy.twake.app/en/` otherwise, not to the support.twake.app help center.
- Decided by: Zoé Bellot, in a Claude Code session on 2026-12-22, answering the review question "Is it really a support link ?" on [linagora/cozy-libs#3267](https://github.com/linagora/cozy-libs/pull/3267).
- Why: Twake Academy has a French version, while the support.twake.app help center is in English only.
- Scope: desktop and mobile, the footer of every email built with `mj-footer`.

## 2026-12-22, \[Product] The email footer terms of use link is always in English

- Decision: the "Legal" link of the email footer points to `https://twake.app/en/terms-of-use/` whatever the locale of the email.
- Decided by: Zoé Bellot, in a Claude Code session on 2026-12-22, answering the review question "No locale for terms of use?" on [linagora/cozy-libs#3267](https://github.com/linagora/cozy-libs/pull/3267).
- Why: twake.app has no French terms of use, `https://twake.app/fr/terms-of-use/` redirects to the English page.
- Scope: desktop and mobile, the footer of every email built with `mj-footer`.
