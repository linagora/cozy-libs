const libraries = []
const requestedLangs = new Set()
const listeners = new Set()
let version = 0

const notify = () => {
  version += 1
  listeners.forEach(listener => listener())
}

/**
 * @returns {number} A number that changes each time a dictionary is loaded
 */
export const getRegisteredLocalesVersion = () => version

const loadDictionary = (library, lang) => {
  const locale = library.locales[lang]
  if (typeof locale !== 'function' || library.dictionaries[lang]) {
    return Promise.resolve()
  }
  if (!library.pending[lang]) {
    library.pending[lang] = (async () => {
      try {
        const module = await locale()
        library.dictionaries[lang] = module.default ?? module
        notify()
      } catch (error) {
        // A later call tries again
        delete library.pending[lang]
        // eslint-disable-next-line no-console
        console.warn(`The dict phrases for "${lang}" can't be loaded`, error)
      }
    })()
  }
  return library.pending[lang]
}

/**
 * Registers the dictionaries of a library, so that it ships only the ones of
 * the languages an app uses.
 *
 * A dictionary given as a function is imported on demand: by
 * loadRegisteredLocales, or by the first I18n rendered in its language. Keep
 * the one of the default language as an object, as the texts shown until the
 * others are loaded. Name the chunk of each import `locale-<lang>-json`, so
 * that the bundler puts the dictionaries of a language in one chunk, with
 * the app's own if it uses the same name.
 *
 * @example
 * const dictRequire = registerLocales({ en, fr: () => import('./fr.json') })
 *
 * @param {Record<string, object | (() => Promise<object>)>} locales - Dictionaries by language, or functions importing them
 * @returns {(lang: string) => object} The dictRequire of I18n: the dictionary of a language once loaded, an empty one before
 */
export const registerLocales = locales => {
  const library = { locales, dictionaries: {}, pending: {} }
  for (const [lang, locale] of Object.entries(locales)) {
    if (typeof locale !== 'function') {
      library.dictionaries[lang] = locale
    }
  }
  libraries.push(library)
  requestedLangs.forEach(lang => loadDictionary(library, lang))

  return lang => library.dictionaries[lang] ?? {}
}

/**
 * Loads the dictionaries the libraries registered for these languages, and
 * the ones of the libraries registered later. Await it before the first
 * render, so that the libraries render in these languages at once.
 *
 * @param {...string} langs - Languages, like `fr`
 * @returns {Promise<void>} Resolved once loaded; a dictionary that fails to load is left out
 */
export const loadRegisteredLocales = async (...langs) => {
  langs.forEach(lang => requestedLangs.add(lang))
  await Promise.all(
    libraries.flatMap(library =>
      langs.map(lang => loadDictionary(library, lang))
    )
  )
}

/**
 * Calls a listener each time a registered dictionary is loaded.
 *
 * @param {() => void} listener - Called with no argument
 * @returns {() => void} Unsubscribes the listener
 */
export const subscribeToRegisteredLocales = listener => {
  listeners.add(listener)
  return () => listeners.delete(listener)
}
