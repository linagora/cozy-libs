import { fireEvent, render, screen } from '@testing-library/react'
import React from 'react'
import { BarLike } from 'test/lib/BarLike'

import { createMockClient, useInstanceInfo } from 'cozy-client'

import UserMenu from './index'

jest.mock('cozy-client', () => ({
  ...jest.requireActual('cozy-client'),
  useInstanceInfo: jest.fn()
}))

const diskUsage = { data: { used: '10000000000', quota: '50000000000' } }

const setup = usages => {
  useInstanceInfo.mockReturnValue({
    isLoaded: true,
    instance: { data: { public_name: 'Alice', email: 'alice@example.com' } },
    context: { data: {} },
    ...usages
  })
  const client = createMockClient({
    clientOptions: { uri: 'http://cozy.localhost:8080' }
  })
  render(
    <BarLike client={client}>
      <UserMenu isSettingsAppInstalled showEmailDomainChip={false} />
    </BarLike>
  )
  fireEvent.click(screen.getByTestId('user-menu-button'))
}

describe('UserMenu', () => {
  it('shows what is left of the personal limit', () => {
    setup({
      diskUsage,
      personalUsage: { data: { used: '360000000', quota: '400000000' } }
    })

    expect(screen.getByText('0.04 GB available')).toBeInTheDocument()
  })

  it.each([
    ['without personal usage', { diskUsage, personalUsage: {} }],
    ['with a cozy-client that does not return it', { diskUsage }]
  ])('shows what is left of the disk quota %s', (_, usages) => {
    setup(usages)

    expect(screen.getByText('40 GB available')).toBeInTheDocument()
  })

  it('shows only the usage when the member has no limit', () => {
    setup({ diskUsage, personalUsage: { data: { used: '360000000' } } })

    expect(screen.getByText('0.36 GB used')).toBeInTheDocument()
  })

  it('shows nothing left when the usage is over the limit', () => {
    setup({
      diskUsage,
      personalUsage: { data: { used: '600000000', quota: '400000000' } }
    })

    expect(screen.getByText('0 GB available')).toBeInTheDocument()
  })
})
