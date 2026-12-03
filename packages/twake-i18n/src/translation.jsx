import Polyglot from 'node-polyglot'

import { DEFAULT_LANG } from '.'

export let _polyglot

/**
 * Keeps the texts of overrides, keyed by their dotted path: nested objects are
 * flattened the way Polyglot.extend does, and a value that is neither a string
 * nor an object is left out with a warning.
 *
 * @param {object} overrides - Texts by key, nested or dotted
 * @param {string} [prefix] - Path of overrides in the phrases
 * @returns {Record<string, string>}
 */
const flattenOverrides = (overrides, prefix = '') =>
  Object.entries(overrides).reduce((texts, [key, value]) => {
    const path = prefix ? `${prefix}.${key}` : key
    if (typeof value === 'string') {
      texts[path] = value
    } else if (value && typeof value === 'object' && !Array.isArray(value)) {
      Object.assign(texts, flattenOverrides(value, path))
    } else {
      // eslint-disable-next-line no-console
      console.warn(`The override of "${path}" is not a text, left out`)
    }
    return texts
  }, {})

/**
 * Replaces texts of a Polyglot instance by the ones of a deployment, so that
 * it can use its own wording without a build.
 *
 * @param {object} polyglot - The Polyglot instance to change
 * @param {object} [overrides] - Texts by key, nested or dotted (`{ 'calendar.team': 'Unit calendars' }`)
 * @returns {object} The Polyglot instance
 */
export const applyOverrides = (polyglot, overrides) => {
  if (overrides && typeof overrides === 'object' && !Array.isArray(overrides)) {
    polyglot.extend(flattenOverrides(overrides))
  }
  return polyglot
}

export const initTranslation = (
  lang,
  dictRequire,
  context,
  defaultLang = DEFAULT_LANG,
  overrides
) => {
  _polyglot = new Polyglot({
    phrases: dictRequire(defaultLang),
    locale: defaultLang
  })

  // Load global locales
  if (lang && lang !== defaultLang) {
    try {
      const dict = dictRequire(lang)
      _polyglot.extend(dict)
      _polyglot.locale(lang)
    } catch (_e) {
      // eslint-disable-next-line no-console
      console.warn(`The dict phrases for "${lang}" can't be loaded`)
    }
  }

  // Load context locales
  if (context) {
    try {
      const dict = dictRequire(lang, context)
      _polyglot.extend(dict)
    } catch (_e) {
      // eslint-disable-next-line no-console
      console.warn(`The context ${context} cannot be loaded for lang ${lang}`)
    }
  }

  // Load the texts of the deployment last: they replace every other one
  applyOverrides(_polyglot, overrides?.[lang || defaultLang])

  return _polyglot
}

export const extend = (dict, polyglot) => (polyglot || _polyglot)?.extend(dict)
