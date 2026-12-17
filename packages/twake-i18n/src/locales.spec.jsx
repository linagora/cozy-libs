/* eslint-disable no-console */
import { act, render, screen } from '@testing-library/react'
import React from 'react'

import I18n, { useI18n } from './I18n'
import { registerLocales } from './locales'

// A registry of its own for each test, the React ones aside
const loadModules = () => {
  let modules
  jest.isolateModules(() => {
    modules = { locales: require('./locales') }
  })
  return modules
}

const deferred = () => {
  let resolvePromise
  const promise = new Promise(resolve => {
    resolvePromise = resolve
  })
  return { promise, resolve: resolvePromise }
}

describe('registered locales', () => {
  beforeEach(() => {
    jest.spyOn(console, 'warn').mockImplementation(() => {})
  })

  afterEach(() => {
    console.warn.mockRestore()
  })

  it('gives the dictionaries given as objects at once', () => {
    const { locales } = loadModules()

    const dictRequire = locales.registerLocales({
      en: { hello: 'Hello' },
      fr: () => Promise.resolve({ hello: 'Bonjour' })
    })

    expect(dictRequire('en')).toEqual({ hello: 'Hello' })
    expect(dictRequire('fr')).toEqual({})
  })

  it('imports a dictionary when its language is loaded', async () => {
    const { locales } = loadModules()
    const importFr = jest.fn(() => Promise.resolve({ hello: 'Bonjour' }))
    const importDe = jest.fn(() => Promise.resolve({ hello: 'Hallo' }))

    const dictRequire = locales.registerLocales({
      en: { hello: 'Hello' },
      fr: importFr,
      de: importDe
    })
    await locales.loadRegisteredLocales('fr', 'en')
    await locales.loadRegisteredLocales('fr')

    expect(dictRequire('fr')).toEqual({ hello: 'Bonjour' })
    expect(importFr).toHaveBeenCalledTimes(1)
    expect(importDe).not.toHaveBeenCalled()
  })

  it('reads the default export of an imported module', async () => {
    const { locales } = loadModules()

    const dictRequire = locales.registerLocales({
      fr: () => Promise.resolve({ default: { hello: 'Bonjour' } })
    })
    await locales.loadRegisteredLocales('fr')

    expect(dictRequire('fr')).toEqual({ hello: 'Bonjour' })
  })

  it('loads the languages already requested for a library registered later', async () => {
    const { locales } = loadModules()
    await locales.loadRegisteredLocales('fr')
    const listener = jest.fn()
    locales.subscribeToRegisteredLocales(listener)

    const dictRequire = locales.registerLocales({
      fr: () => Promise.resolve({ hello: 'Bonjour' })
    })
    await locales.loadRegisteredLocales('fr')

    expect(dictRequire('fr')).toEqual({ hello: 'Bonjour' })
    expect(listener).toHaveBeenCalledTimes(1)
  })

  it('tries again a dictionary that failed to load', async () => {
    const { locales } = loadModules()
    const importFr = jest
      .fn()
      .mockRejectedValueOnce(new Error('offline'))
      .mockResolvedValueOnce({ hello: 'Bonjour' })

    const dictRequire = locales.registerLocales({ fr: importFr })
    await locales.loadRegisteredLocales('fr')

    expect(dictRequire('fr')).toEqual({})

    await locales.loadRegisteredLocales('fr')

    expect(dictRequire('fr')).toEqual({ hello: 'Bonjour' })
  })

  it('renders an I18n again once the dictionaries of its language are loaded', async () => {
    const fr = deferred()
    const dictRequire = registerLocales({
      en: { hello: 'Hello' },
      fr: () => fr.promise
    })
    const Hello = () => {
      const { t } = useI18n()
      return <p>{t('hello')}</p>
    }

    render(
      <I18n lang="fr" dictRequire={dictRequire}>
        <Hello />
      </I18n>
    )

    expect(screen.getByText('Hello')).toBeInTheDocument()

    await act(async () => {
      fr.resolve({ hello: 'Bonjour' })
      await fr.promise
    })

    expect(screen.getByText('Bonjour')).toBeInTheDocument()
  })
})
