import { render, screen } from '@testing-library/react'
import React from 'react'

import { useInstanceInfo } from 'cozy-client'
import { I18n } from 'twake-i18n'

import StorageProgress from './StorageProgress'

jest.mock('cozy-client', () => ({
  ...jest.requireActual('cozy-client'),
  useInstanceInfo: jest.fn()
}))

const diskUsage = { data: { used: '10000000000', quota: '50000000000' } }

const setup = instanceInfo => {
  useInstanceInfo.mockReturnValue({ isLoaded: true, ...instanceInfo })
  render(
    <I18n dictRequire={() => ({})} lang="en">
      <StorageProgress />
    </I18n>
  )
}

const progress = () => screen.getByRole('progressbar')

describe('StorageProgress', () => {
  it('shows what is left of the personal limit', () => {
    setup({
      diskUsage,
      personalUsage: { data: { used: '360000000', quota: '400000000' } }
    })

    expect(screen.getByText('0.04 GB available')).toBeInTheDocument()
    expect(progress()).toHaveAttribute('aria-valuenow', '90')
  })

  it.each([
    ['without personal usage', { diskUsage, personalUsage: {} }],
    ['with a cozy-client that does not return it', { diskUsage }]
  ])('shows what is left of the disk quota %s', (_, instanceInfo) => {
    setup(instanceInfo)

    expect(screen.getByText('40.00 GB available')).toBeInTheDocument()
    expect(progress()).toHaveAttribute('aria-valuenow', '20')
  })

  it('shows no figures until the personal usage is loaded', () => {
    setup({ isLoaded: false, diskUsage, personalUsage: {} })

    expect(screen.getByText('Storage')).toBeInTheDocument()
    expect(screen.queryByText(/GB/)).not.toBeInTheDocument()
    expect(screen.queryByRole('progressbar')).not.toBeInTheDocument()
  })

  it('shows only the usage when the member has no limit', () => {
    setup({ diskUsage, personalUsage: { data: { used: '360000000' } } })

    expect(screen.getByText('0.36 GB used')).toBeInTheDocument()
    expect(screen.queryByRole('progressbar')).not.toBeInTheDocument()
  })

  it('shows nothing left when the usage is over the limit', () => {
    setup({
      diskUsage,
      personalUsage: { data: { used: '600000000', quota: '400000000' } }
    })

    expect(screen.getByText('0.00 GB available')).toBeInTheDocument()
    expect(progress()).toHaveAttribute('aria-valuenow', '100')
  })
})
