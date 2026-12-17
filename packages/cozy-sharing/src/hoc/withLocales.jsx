import React from 'react'

import { I18n, getI18n, registerLocales, translate } from 'twake-i18n'

import en from '../../locales/en.json'

// Only English is in the bundle of the app, the other languages are loaded
// on demand (registerLocales of twake-i18n)
/* eslint-disable import/no-unresolved */
const dictRequire = registerLocales({
  en,
  de: () =>
    import(/* webpackChunkName: "locale-de-json" */ '../../locales/de.json'),
  es: () =>
    import(/* webpackChunkName: "locale-es-json" */ '../../locales/es.json'),
  fr: () =>
    import(/* webpackChunkName: "locale-fr-json" */ '../../locales/fr.json'),
  it: () =>
    import(/* webpackChunkName: "locale-it-json" */ '../../locales/it.json'),
  ru: () =>
    import(/* webpackChunkName: "locale-ru-json" */ '../../locales/ru.json'),
  vi: () =>
    import(/* webpackChunkName: "locale-vi-json" */ '../../locales/vi.json')
})
/* eslint-enable import/no-unresolved */

export const getActionsI18n = () => getI18n(undefined, dictRequire)

/**
 * Adds cozy-sharing translations in the React context
 *
 * @param {Function} Component - React component
 */
const withLocales = Component =>
  translate()(({ t, f, lang, ...props }) => {
    return (
      <I18n dictRequire={dictRequire} lang={lang}>
        <Component {...props} />
      </I18n>
    )
  })

export default withLocales
