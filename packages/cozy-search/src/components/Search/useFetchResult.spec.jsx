import { act, renderHook } from '@testing-library/react-hooks/dom'

import { useClient } from 'cozy-client'
import { useDataProxy } from 'cozy-dataproxy-lib'

import { searchFilesOnStack } from './searchFiles'
import { useFetchResult } from './useFetchResult'

jest.mock('cozy-client', () => ({ useClient: jest.fn() }))
jest.mock('cozy-dataproxy-lib', () => ({ useDataProxy: jest.fn() }))
jest.mock('react-router-dom', () => ({ useNavigate: () => jest.fn() }))
jest.mock('./getIconForSearchResult', () => ({
  getIconForSearchResult: () => ({ type: 'component' })
}))
jest.mock('./searchFiles', () => ({ searchFilesOnStack: jest.fn() }))

const stack = { stackSearch: true }

const result = title => ({
  doc: { _id: title },
  slug: 'drive',
  title,
  subTitle: '/',
  url: 'https://drive.example/#/folder/x'
})

describe('useFetchResult', () => {
  beforeEach(() => {
    useClient.mockReturnValue({ appMetadata: { slug: 'drive' } })
    searchFilesOnStack.mockReset()
  })

  it('uses the stack search without DataProxy', async () => {
    const dataProxy = { dataProxyServicesAvailable: false, search: jest.fn() }
    useDataProxy.mockReturnValue(dataProxy)
    const snippet = { text: 'the report of May', ranges: [[4, 6]] }
    searchFilesOnStack.mockResolvedValue([{ ...result('Report.pdf'), snippet }])

    const { result: hook, waitFor } = renderHook(() =>
      useFetchResult('rep', stack)
    )
    await waitFor(() => expect(hook.current.isLoading).toBe(false))

    expect(hook.current.results.map(r => r.primary)).toEqual(['Report.pdf'])
    expect(hook.current.results[0].snippet).toEqual(snippet)
    expect(dataProxy.search).not.toHaveBeenCalled()
  })

  it('falls back on DataProxy, once it is ready', async () => {
    searchFilesOnStack.mockResolvedValue(null)
    let dataProxy = { dataProxyServicesAvailable: false, search: jest.fn() }
    useDataProxy.mockImplementation(() => dataProxy)

    const {
      result: hook,
      rerender,
      waitFor
    } = renderHook(() => useFetchResult('rep', stack))
    await waitFor(() => expect(hook.current.isLoading).toBe(false))
    expect(hook.current.results).toEqual([])

    dataProxy = {
      dataProxyServicesAvailable: true,
      search: jest.fn().mockResolvedValue([result('Local.pdf')])
    }
    rerender()
    await waitFor(() =>
      expect(hook.current.results?.map(r => r.primary)).toEqual(['Local.pdf'])
    )
    expect(dataProxy.search).toHaveBeenCalledWith('rep', {})
  })

  it('keeps loading while DataProxy is starting', async () => {
    searchFilesOnStack.mockResolvedValue(null)
    let dataProxy = { dataProxyServicesAvailable: undefined, search: jest.fn() }
    useDataProxy.mockImplementation(() => dataProxy)

    const {
      result: hook,
      rerender,
      waitFor
    } = renderHook(() => useFetchResult('rep', stack))
    await waitFor(() => expect(hook.current.results).toEqual([]))
    expect(hook.current.isLoading).toBe(true)

    dataProxy = { dataProxyServicesAvailable: false, search: jest.fn() }
    rerender()
    expect(hook.current.isLoading).toBe(false)
  })

  it('falls back on DataProxy when the stack search fails', async () => {
    searchFilesOnStack.mockRejectedValue({ status: 403 })
    const dataProxy = {
      dataProxyServicesAvailable: true,
      search: jest.fn().mockResolvedValue([result('Local.pdf')])
    }
    useDataProxy.mockReturnValue(dataProxy)

    const { result: hook, waitFor } = renderHook(() =>
      useFetchResult('rep', stack)
    )
    await waitFor(() =>
      expect(hook.current.results?.map(r => r.primary)).toEqual(['Local.pdf'])
    )
  })

  it('does not ask the stack without stackSearch', async () => {
    const dataProxy = {
      dataProxyServicesAvailable: true,
      search: jest.fn().mockResolvedValue([result('Local.pdf')])
    }
    useDataProxy.mockReturnValue(dataProxy)

    const { result: hook, waitFor } = renderHook(() => useFetchResult('rep'))
    await waitFor(() =>
      expect(hook.current.results?.map(r => r.primary)).toEqual(['Local.pdf'])
    )
    expect(searchFilesOnStack).not.toHaveBeenCalled()
  })

  it.each([
    [{ doctypes: ['io.cozy.contacts'] }, 'Local.pdf'],
    [{ doctypes: ['io.cozy.contacts', 'io.cozy.files'] }, 'Report.pdf'],
    [{ doctypes: [] }, 'Report.pdf']
  ])('asks the stack only for files: %j', async (searchOptions, expected) => {
    searchFilesOnStack.mockResolvedValue([result('Report.pdf')])
    useDataProxy.mockReturnValue({
      dataProxyServicesAvailable: true,
      search: jest.fn().mockResolvedValue([result('Local.pdf')])
    })

    const { result: hook, waitFor } = renderHook(() =>
      useFetchResult('rep', { ...stack, ...searchOptions })
    )
    await waitFor(() =>
      expect(hook.current.results?.map(r => r.primary)).toEqual([expected])
    )
  })

  it('keeps the last search when an older one answers late', async () => {
    useDataProxy.mockReturnValue({ dataProxyServicesAvailable: false })
    let answerRep
    searchFilesOnStack.mockImplementation((client, value) =>
      value === 'rep'
        ? new Promise(resolve => (answerRep = resolve))
        : Promise.resolve([result('Report.pdf')])
    )

    const {
      result: hook,
      rerender,
      waitFor
    } = renderHook(({ value }) => useFetchResult(value, stack), {
      initialProps: { value: 'rep' }
    })
    rerender({ value: 'report' })
    await waitFor(() =>
      expect(hook.current.results?.map(r => r.primary)).toEqual(['Report.pdf'])
    )

    await act(async () => answerRep([result('Rep.pdf')]))
    expect(hook.current.results.map(r => r.primary)).toEqual(['Report.pdf'])
    expect(searchFilesOnStack).toHaveBeenCalledTimes(2)
  })

  it('does not render forever without a search', () => {
    useDataProxy.mockReturnValue({ dataProxyServicesAvailable: false })
    let renders = 0

    renderHook(() => {
      if (++renders > 10) throw new Error('Too many renders')
      return useFetchResult('')
    })

    expect(renders).toBe(1)
  })
})
