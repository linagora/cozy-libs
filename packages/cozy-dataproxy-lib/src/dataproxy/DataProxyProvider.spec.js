import { act, renderHook } from '@testing-library/react-hooks/dom'

import { useClient } from 'cozy-client'
import flag from 'cozy-flags'

import { DataProxyProvider, useDataProxy } from './DataProxyProvider'

jest.mock('comlink', () => ({
  windowEndpoint: jest.fn(),
  wrap: () => ({})
}))
jest.mock('cozy-client', () => ({ useClient: jest.fn() }))
jest.mock('cozy-device-helper', () => ({ isFlagshipApp: () => false }))
jest.mock('cozy-flags', () => jest.fn())
jest.mock('cozy-intent', () => ({ useWebviewIntent: () => undefined }))

const setup = fetchJSON => {
  useClient.mockReturnValue({ stackClient: { fetchJSON }, links: [] })
  return renderHook(() => useDataProxy().dataProxyServicesAvailable, {
    wrapper: DataProxyProvider
  })
}

describe('dataProxyServicesAvailable', () => {
  beforeEach(() => {
    flag.mockReturnValue(true)
  })

  it('is undefined until the intent has answered, then false without service', async () => {
    let answer
    const { result, waitFor } = setup(
      () => new Promise(resolve => (answer = resolve))
    )
    expect(result.current).toBe(undefined)

    answer({ data: { attributes: { services: [] } } })
    await waitFor(() => expect(result.current).toBe(false))
  })

  describe('with an intent', () => {
    const services = [{ href: 'https://dataproxy.cozy.example/' }]
    const fetchJSON = async () => ({ data: { attributes: { services } } })
    const wait = ms => act(async () => jest.advanceTimersByTime(ms))
    const sendReady = () =>
      act(async () => {
        window.dispatchEvent(
          new MessageEvent('message', {
            origin: 'https://dataproxy.cozy.example',
            data: { type: 'DATAPROXYMESSAGE', payload: 'READY' }
          })
        )
      })

    beforeEach(() => {
      jest.useFakeTimers()
      jest.spyOn(document, 'getElementById').mockReturnValue({})
    })

    afterEach(() => {
      jest.useRealTimers()
      jest.restoreAllMocks()
    })

    it('is undefined while the iframe loads, then true', async () => {
      const { result } = setup(fetchJSON)
      await wait(9000)
      expect(result.current).toBe(undefined)

      await sendReady()
      await wait(60000)
      expect(result.current).toBe(true)
    })

    it('is false when the iframe is not ready in time, until it is', async () => {
      const { result } = setup(fetchJSON)
      await wait(0)
      await wait(10000)
      expect(result.current).toBe(false)

      await sendReady()
      expect(result.current).toBe(true)
    })

    it('stays false when the provider gets new options after the timeout', async () => {
      useClient.mockReturnValue({ stackClient: { fetchJSON }, links: [] })
      const { result, rerender } = renderHook(
        () => useDataProxy().dataProxyServicesAvailable,
        { wrapper: DataProxyProvider, initialProps: { options: {} } }
      )
      await wait(0)
      await wait(10000)
      expect(result.current).toBe(false)

      rerender({ options: {} })
      await wait(0)
      expect(result.current).toBe(false)
    })
  })
})
