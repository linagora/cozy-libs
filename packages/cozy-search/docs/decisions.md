# Decisions

Decisions taken on cozy-search, oldest first. Append only: a decision that changes gets a new entry that replaces the old one and cites it. Entry format: the `twake-decisions` skill of [linagora/twake-guidelines](https://github.com/linagora/twake-guidelines/blob/main/skills/twake-decisions/SKILL.md).

Categories: UX, UI, Product, Architecture, Infra, Tech.

## 2026-11-30, \[Tech] Any failed stack search falls back on DataProxy

- Decision: when the stack search fails, whatever the error, the search uses DataProxy; only a 403 or a 404 stops asking the stack until the page is reloaded.
- Decided by: JF-Cozy (reviewer), [review](https://github.com/linagora/cozy-libs/pull/3253#discussion_r4741026431) and [503](https://github.com/linagora/cozy-libs/pull/3253#discussion_r4741026478)
- Why: the apps without the permission on all the files get a 403 and DataProxy works for them; a 503 also comes from one failed request. The cost is one more request per search on the stacks where search is not configured.
- Scope: `useFetchResult`, `searchFiles`; `DataProxyProvider` of cozy-dataproxy-lib, so that the menu keeps loading while DataProxy starts.

## 2026-12-01, \[Tech] The stack is asked only when files are searched

- Decision: the search asks the stack when `searchOptions.doctypes` is empty or has `io.cozy.files`, and DataProxy otherwise.
- Decided by: JF-Cozy (reviewer), [review](https://github.com/linagora/cozy-libs/pull/3253#discussion_r4751057073)
- Why: the stack finds only files, so a search on the contacts only got files.
- Scope: `useFetchResult`

## 2026-12-01, \[Architecture] The apps choose the stack search, the libs read no flag for it

- Decision: the search asks the stack only with `searchOptions.stackSearch`, off by default; the apps set it from their feature flag, and cozy-search and cozy-bar read no flag for it.
- Decided by: shepilov (author), [PR](https://github.com/linagora/cozy-libs/pull/3253)
- Why: an instance whose files are not indexed gets an empty answer and not an error, so the fallbacks on DataProxy do not cover it; and an upgrade of the lib must not change the search of an app.
- Scope: `AssistantDesktop`, `SearchDialog`, `useFetchResult`; `BarComponent` of cozy-bar, which gives its `searchOptions` to the search.

## 2026-12-11, \[Tech] Tests run on jsdom 31

- Decision: the Jest tests of cozy-search run on jsdom 31, through the environment `jest-environment-jsdom.js` at the repo root, which replaces `jest-environment-jsdom` (it bundles jsdom 26).
- Decided by: Crash-- (CTO), Paseo session, 2026-12-11.
- Why: jsdom 31 is faster than jsdom 26 and closer to what browsers do.
- Scope: cozy-search, all its specs; the environment is shared by the packages that run DOM tests in the monorepo.

## 2026-12-17, \[UX] A file found by its text shows its snippet under its folder

- Decision: the search results show the snippet the stack returns in `meta.highlights` under the folder of the hit, on 2 lines at most, with the matched words in the primary color. A hit found by its name only, or by DataProxy, has no snippet.
- Decided by: shepilov (author), as in the search page of Drive ([twake-drive#4735](https://github.com/linagora/twake-drive/pull/4735)).
- Why: a file found by a word of its text has nothing in its name or folder that matches; the snippet says why it is there. The stack sends plain text with ranges in UTF-16 code units, the unit of JavaScript strings, so the results render text and never HTML from a file.
- Scope: `normalizeStackHit`, `useFetchResult`, `ResultMenuContent`, `ResultMenuItem`, `ResultMenuItemSnippet`; the desktop search bar and `SearchDialog`, in the apps that set `searchOptions.stackSearch`.
