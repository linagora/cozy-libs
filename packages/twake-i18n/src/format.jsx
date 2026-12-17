import format from 'date-fns/format'
import formatDistanceToNow from 'date-fns/formatDistanceToNow'
import enLocale from 'date-fns/locale/en-GB'

import { DEFAULT_LANG } from '.'
import { registerLocales } from './locales'

let currentLocale

/* eslint-disable import/no-unresolved */
const dateFnsLocales = registerLocales({
  en: enLocale,
  de: () =>
    import(/* webpackChunkName: "locale-de-json" */ 'date-fns/locale/de'),
  es: () =>
    import(/* webpackChunkName: "locale-es-json" */ 'date-fns/locale/es'),
  fr: () =>
    import(/* webpackChunkName: "locale-fr-json" */ 'date-fns/locale/fr'),
  it: () =>
    import(/* webpackChunkName: "locale-it-json" */ 'date-fns/locale/it'),
  ru: () =>
    import(/* webpackChunkName: "locale-ru-json" */ 'date-fns/locale/ru'),
  vi: () =>
    import(/* webpackChunkName: "locale-vi-json" */ 'date-fns/locale/vi')
})
/* eslint-enable import/no-unresolved */

const SUPPORTED_LANGS = ['en', 'de', 'es', 'fr', 'it', 'ru', 'vi']

const getDateFnsLocale = lang => {
  if (!SUPPORTED_LANGS.includes(lang)) {
    throw new Error('Locale not found')
  }
  // English until the locale of the language is loaded
  const locale = dateFnsLocales(lang)
  return locale.formatDistance ? locale : enLocale
}

const getWarningMessage = lang =>
  `The "${lang}" locale isn't supported by date-fns or has not been included in the build. Check if you have configured a ContextReplacementPlugin that is too restrictive.`

export const provideDateFnsLocale = (userLang, defaultLang = DEFAULT_LANG) => {
  try {
    const userLocale = getDateFnsLocale(userLang)
    currentLocale = userLocale
    return userLocale
  } catch (_e) {
    // eslint-disable-next-line no-console
    console.warn(getWarningMessage(userLang))
  }

  try {
    const defaultLocale = getDateFnsLocale(defaultLang)
    currentLocale = defaultLocale
    return defaultLocale
  } catch (_err) {
    // eslint-disable-next-line no-console
    console.warn(getWarningMessage(defaultLang))
  }
}

export const initFormat =
  (userLang, defaultLang = DEFAULT_LANG) =>
  (date, formatStr, opts = {}) => {
    const locale = provideDateFnsLocale(userLang, defaultLang)
    const ensureDate = date && typeof date === 'string' ? new Date(date) : date

    try {
      return format(ensureDate, formatStr, { locale, ...opts })
    } catch (error) {
      // eslint-disable-next-line no-console
      console.error('Error in initFormat', error)
    }
  }

export const formatLocallyDistanceToNow = date => {
  return formatDistanceToNow(date, { locale: currentLocale })
}
