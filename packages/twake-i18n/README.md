# Twake-i18n

Provides everything to deal with translation

## Overrides

A deployment can replace texts of the application with its own wording, without a build, through the `overrides` prop of `I18n`: per language, the texts to show instead of the ones of the dictionaries, keyed by their dotted path or as nested objects of the same shape.

```jsx
<I18n
  lang={lang}
  dictRequire={lang => locales[lang]}
  overrides={{
    fr: { 'calendar.team': "Calendriers d'unité" },
    en: { calendar: { team: 'Unit calendars' } }
  }}
>
  <App />
</I18n>
```

- The overrides of the current language are applied last, after the dictionary of the language and of the context: they replace every other text with the same key. An override must use the same `%{interpolation}` names as the text it replaces: `t` fills only the names the caller gives, so a renamed one shows as is.
- A value that is neither a string nor an object is left out, with a warning in the console.
- The texts that libraries add later with `useExtendI18n` do not replace them.
- Ignored when a `polyglot` instance is given. `applyOverrides(polyglot, overridesOfOneLanguage)` applies them to an instance of your own.

Where the overrides come from is up to the application, for example a script of the deployment loaded before the bundle that sets `window.I18N_OVERRIDES`.

## Dictionaries loaded on demand

A library that ships dictionaries in several languages should not put them
all in the bundle of an app that uses one. It registers them with
`registerLocales`, the default language as an object, the others as
functions importing them, and passes the returned function to `I18n` as its
`dictRequire`:

```js
import { I18n, registerLocales } from 'twake-i18n'

import en from '../locales/en.json'

const dictRequire = registerLocales({
  en,
  fr: () => import(/* webpackChunkName: "locale-fr-json" */ '../locales/fr.json')
})

const WithLocales = ({ lang, children }) => (
  <I18n lang={lang} dictRequire={dictRequire}>
    {children}
  </I18n>
)
```

Name the chunk of each import `locale-<lang>-json`: the bundler then loads the
dictionaries of a language, from every library, together, with the app's own
if it uses that name. The `import()` makes a chunk only in the ES modules a
bundler reads: a library publishing CommonJS also publishes them in the
`module` field of its package.json, as twake-i18n does.

An app awaits `loadRegisteredLocales(lang)` before its first render, so that
the libraries show their texts in that language at once:

```js
import { loadRegisteredLocales } from 'twake-i18n'

await loadRegisteredLocales(lang)
root.render(<App lang={lang} />)
```

Without it, an `I18n` loads the dictionaries of its language itself and
renders again once they are there; until then, the texts of the libraries are
in the default language. The dates formatted by `f` follow the same rule: the
date-fns locales other than English are loaded with the dictionaries.
