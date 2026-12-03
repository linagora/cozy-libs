import { render, fireEvent, screen } from '@testing-library/react'
import React, { useState } from 'react'

import I18n, { useI18n, createUseI18n } from '.'

const locales = { helloworld: 'Hello World !' }

const DumbI18nHelloWorld = ({ t, f, lang }) => (
  <div>
    {t('helloworld')}
    <br />
    {f('2020-01-06', 'D LLL', { useAdditionalDayOfYearTokens: true })}
    <br />
    {lang}
  </div>
)

const I18nHelloWorldHook = () => {
  const { t, f, lang } = useI18n()
  return <DumbI18nHelloWorld t={t} f={f} lang={lang} />
}

describe('new context api', () => {
  it('should provide t and f and lang through useI18n hook', () => {
    render(
      <I18n lang="en" dictRequire={() => locales}>
        <I18nHelloWorldHook />
      </I18n>
    )
    expect(
      screen.getByText('Hello World !', { exact: false })
    ).toBeInTheDocument()
    expect(screen.getByText('6 Jan', { exact: false })).toBeInTheDocument()
    expect(screen.getByText('en', { exact: false })).toBeInTheDocument()
  })
})

describe('use i18n with custom locales', () => {
  const locales = {
    en: {
      'hello-world': 'Hello world'
    },
    fr: {
      'hello-world': 'Bonjour le monde'
    }
  }
  const useI18n = createUseI18n(locales)
  const Child = () => {
    const { t } = useI18n()
    return <div>{t('hello-world')}</div>
  }
  const Parent = () => {
    const [lang, setLang] = useState('en')
    return (
      <>
        <button onClick={() => setLang('fr')}>switch to French</button>
        <I18n lang={lang} dictRequire={() => ({})}>
          <Child />
        </I18n>
      </>
    )
  }

  it('should work', () => {
    const root = render(<Parent />)
    const btn = root.getByText('switch to French')
    expect(root.getByText('Hello world')).toBeTruthy()
    fireEvent.click(btn)
    expect(root.getByText('Bonjour le monde')).toBeTruthy()
  })
})

describe('use i18n with custom locales and fallback to default', () => {
  const locales = {
    en: {
      'hello-world': 'Hello world',
      'how-are-you': 'How are you ?'
    },
    fr: {
      'hello-world': 'Bonjour le monde'
    }
  }
  const useI18n = createUseI18n(locales)
  const Child = () => {
    const { t } = useI18n()
    return (
      <div>
        <div>{t('hello-world')}</div>
        <div>{t('how-are-you')}</div>
      </div>
    )
  }
  const Parent = () => {
    return (
      <>
        <I18n lang="fr" dictRequire={() => ({})}>
          <Child />
        </I18n>
      </>
    )
  }

  it('should display missing key in default langage', () => {
    const root = render(<Parent />)
    expect(root.getByText('Bonjour le monde')).toBeInTheDocument()
    expect(root.getByText('How are you ?')).toBeInTheDocument()
  })
})

describe('overrides', () => {
  const dicts = {
    en: {
      calendar: { team: 'Team calendars', mine: 'My calendars' },
      greeting: 'Hello %{name}'
    },
    fr: {
      calendar: { team: "Calendriers d'équipe", mine: 'Mes calendriers' },
      greeting: 'Bonjour %{name}'
    }
  }
  const overrides = {
    fr: { 'calendar.team': "Calendriers d'unité" },
    en: { calendar: { team: 'Unit calendars' }, greeting: 'Hi %{name}' }
  }

  const Texts = () => {
    const { t } = useI18n()
    return (
      <ul>
        <li>{t('calendar.team')}</li>
        <li>{t('calendar.mine')}</li>
        <li>{t('greeting', { name: 'Alice' })}</li>
      </ul>
    )
  }

  const renderIn = (lang, overridesOfDeployment) =>
    render(
      <I18n
        lang={lang}
        dictRequire={l => dicts[l]}
        overrides={overridesOfDeployment}
      >
        <Texts />
      </I18n>
    )

  it('replaces a text given by its dotted key, keeping the others', () => {
    renderIn('fr', overrides)
    expect(screen.getByText("Calendriers d'unité")).toBeInTheDocument()
    expect(screen.getByText('Mes calendriers')).toBeInTheDocument()
    expect(screen.getByText('Bonjour Alice')).toBeInTheDocument()
  })

  it('replaces texts given as nested objects, with their interpolations', () => {
    renderIn('en', overrides)
    expect(screen.getByText('Unit calendars')).toBeInTheDocument()
    expect(screen.getByText('My calendars')).toBeInTheDocument()
    expect(screen.getByText('Hi Alice')).toBeInTheDocument()
  })

  it('applies only the overrides of the language', () => {
    renderIn('fr', { en: overrides.en })
    expect(screen.getByText("Calendriers d'équipe")).toBeInTheDocument()
    expect(screen.getByText('Bonjour Alice')).toBeInTheDocument()
  })

  it('shows the texts of the dictionaries without overrides', () => {
    renderIn('en', undefined)
    expect(screen.getByText('Team calendars')).toBeInTheDocument()
  })

  it('leaves out a value that is not a text, with a warning', () => {
    const warn = jest.spyOn(console, 'warn').mockImplementation(() => {})
    renderIn('en', { en: { 'calendar.team': 42, 'calendar.mine': 'Mine' } })
    expect(screen.getByText('Team calendars')).toBeInTheDocument()
    expect(screen.getByText('Mine')).toBeInTheDocument()
    expect(warn).toHaveBeenCalledWith(
      'The override of "calendar.team" is not a text, left out'
    )
    warn.mockRestore()
  })

  it('applies the overrides of the new language when the language changes', () => {
    const { rerender } = renderIn('en', overrides)
    expect(screen.getByText('Unit calendars')).toBeInTheDocument()
    rerender(
      <I18n lang="fr" dictRequire={l => dicts[l]} overrides={overrides}>
        <Texts />
      </I18n>
    )
    expect(screen.getByText("Calendriers d'unité")).toBeInTheDocument()
  })
})
