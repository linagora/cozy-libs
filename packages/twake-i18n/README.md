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
