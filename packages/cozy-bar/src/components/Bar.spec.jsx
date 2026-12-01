import { render } from '@testing-library/react'
import React from 'react'
import { BarLike } from 'test/lib/BarLike'

import { createMockClient } from 'cozy-client'
import { useInstanceInfo, useQuery } from 'cozy-client'
import { shouldDisplayOffers } from 'cozy-client/dist/models/instance'
import { isFlagshipApp } from 'cozy-device-helper'
import { AssistantDesktop } from 'cozy-search'
import { useBreakpoints } from 'cozy-ui/transpiled/react/providers/Breakpoints'

import { Bar } from './Bar'

jest.mock('cozy-device-helper', () => ({
  ...jest.requireActual('cozy-device-helper'),
  isFlagshipApp: jest.fn()
}))

jest.mock('cozy-client', () => ({
  ...jest.requireActual('cozy-client'),
  useInstanceInfo: jest.fn(),
  useQuery: jest.fn(),
  RealTimeQueries: () => null
}))

jest.mock('cozy-client/dist/models/instance', () => ({
  ...jest.requireActual('cozy-client/dist/models/instance'),
  shouldDisplayOffers: jest.fn()
}))

jest.mock('cozy-ui/transpiled/react/providers/Breakpoints', () => ({
  ...jest.requireActual('cozy-ui/transpiled/react/providers/Breakpoints'),
  __esModule: true,
  useBreakpoints: jest.fn()
}))

jest.mock('cozy-search', () => ({ AssistantDesktop: jest.fn() }))

describe('Bar', () => {
  beforeEach(() => {
    jest.resetAllMocks()
    useBreakpoints.mockReturnValue({ isMobile: true })
    shouldDisplayOffers.mockReturnValue(false)
    useInstanceInfo.mockReturnValue({
      isLoaded: true,
      diskUsage: { data: { used: 0 } },
      instance: { data: {} },
      context: { data: {} }
    })
    useQuery.mockReturnValue({
      data: [],
      fetchStatus: 'loaded'
    })
  })

  afterEach(() => {
    isFlagshipApp.mockClear()
  })

  const setup = ({
    isPublic = false,
    searchOptions = { enabled: false }
  } = {}) => {
    const mockClient = createMockClient({
      clientOptions: {
        uri: 'http://cozy.localhost:8080'
      }
    })

    const result = render(
      <BarLike client={mockClient}>
        <Bar
          isPublic={isPublic}
          onDrawer={jest.fn()}
          searchOptions={searchOptions}
        />
      </BarLike>
    )

    return {
      ...result,
      client: mockClient
    }
  }

  it('should render the bar', () => {
    setup()
    expect(useQuery).toHaveBeenCalled()
  })

  it('names the apps and profile menu buttons', () => {
    const { getByRole } = setup()
    expect(getByRole('button', { name: 'Apps' })).toBeInTheDocument()
    expect(getByRole('button', { name: 'Profile' })).toBeInTheDocument()
  })

  it('gives the search options to the search', () => {
    useBreakpoints.mockReturnValue({ isMobile: false })
    AssistantDesktop.mockReturnValue(null)
    setup({ searchOptions: { enabled: true, stackSearch: true } })
    expect(AssistantDesktop.mock.calls[0][0].searchOptions).toEqual({
      stackSearch: true
    })
  })

  it('should not fetch apps if public', () => {
    setup({ isPublic: true })
    expect(useQuery).toHaveBeenCalledWith(
      expect.anything(),
      expect.objectContaining({ enabled: false })
    )
  })
})
