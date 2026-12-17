import {
  normalizeStackHit,
  resetStackSearchAvailability,
  searchFilesOnStack
} from './searchFiles'

const makeClient = search => ({
  collection: () => ({ search }),
  getStackClient: () => ({ uri: 'https://alice.cozy.example' }),
  getInstanceOptions: () => ({ subdomain: 'flat' })
})

describe('normalizeStackHit', () => {
  const client = makeClient()

  it('links an own file to its folder in Drive', () => {
    const res = normalizeStackHit(client, {
      _id: 'f1',
      type: 'file',
      name: 'Report.pdf',
      mime: 'application/pdf',
      dir_id: 'd1',
      path: '/Documents/Report.pdf'
    })
    expect(res).toMatchObject({
      slug: 'drive',
      title: 'Report.pdf',
      subTitle: '/Documents',
      url: 'https://alice-drive.cozy.example/#/folder/d1/file/f1',
      secondaryUrl: 'https://alice-drive.cozy.example/#/folder/d1',
      snippet: null
    })
    expect(res.doc._type).toBe('io.cozy.files')
  })

  it('keeps the snippet of a hit found by its text', () => {
    const highlight = { text: 'Sales invoices', ranges: [[6, 8]] }
    const res = normalizeStackHit(client, {
      _id: 'f1',
      type: 'file',
      name: 'Notes.txt',
      dir_id: 'd1',
      path: '/Notes.txt',
      meta: { highlights: [highlight] }
    })
    expect(res.snippet).toEqual(highlight)
  })

  it('links a shared drive folder to the shared drive route', () => {
    const res = normalizeStackHit(client, {
      _id: 'd2',
      type: 'directory',
      name: 'Specs',
      dir_id: 'd1',
      path: '/Team/Specs',
      driveId: 's1'
    })
    expect(res.url).toBe('https://alice-drive.cozy.example/#/shareddrive/s1/d2')
    expect(res.secondaryUrl).toBe(
      'https://alice-drive.cozy.example/#/shareddrive/s1/d1'
    )
    expect(res.doc.driveId).toBe('s1')
    expect(res.subTitle).toBe('/Team')
  })

  it('links the shortcuts, notes and OnlyOffice files like DataProxy', () => {
    const link = file => normalizeStackHit(client, file).url
    const shortcut = {
      _id: 'f1',
      type: 'file',
      class: 'shortcut',
      dir_id: 'd1',
      path: '/a.url'
    }
    expect(link(shortcut)).toBe(
      'https://alice-drive.cozy.example/#/external/f1'
    )
    expect(link({ ...shortcut, driveId: 's1' })).toBe(
      'https://alice-drive.cozy.example/#/external/s1/f1'
    )

    const note = {
      _id: 'f2',
      type: 'file',
      name: 'a.cozy-note',
      dir_id: 'd1',
      path: '/a.cozy-note'
    }
    expect(link(note)).toBe('https://alice-drive.cozy.example/#/note/f2')
    expect(link({ ...note, driveId: 's1' })).toBe(
      'https://alice-drive.cozy.example/#/note/s1/f2'
    )

    const sheet = {
      _id: 'f3',
      type: 'file',
      name: 'a.xlsx',
      class: 'spreadsheet',
      dir_id: 'd1',
      path: '/a.xlsx'
    }
    expect(link(sheet)).toBe(
      'https://alice-drive.cozy.example/#/onlyoffice/f3?redirectLink=drive%23%2Ffolder%2Fd1'
    )
  })
})

describe('searchFilesOnStack', () => {
  beforeEach(() => {
    resetStackSearchAvailability()
  })

  it('returns the normalized hits', async () => {
    const search = jest.fn().mockResolvedValue({
      data: [
        { _id: 'f1', type: 'file', name: 'a.txt', dir_id: 'd1', path: '/a.txt' }
      ]
    })
    const results = await searchFilesOnStack(makeClient(search), 'a')
    expect(search).toHaveBeenCalledWith('a', { limit: 20 })
    expect(results).toHaveLength(1)
    expect(results[0].title).toBe('a.txt')
  })

  it.each([403, 404])(
    'returns null and stops asking the stack after a %s',
    async status => {
      const search = jest.fn().mockRejectedValue({ status })
      const client = makeClient(search)
      expect(await searchFilesOnStack(client, 'a')).toBe(null)
      expect(await searchFilesOnStack(client, 'b')).toBe(null)
      expect(search).toHaveBeenCalledTimes(1)
    }
  )

  it('returns null after a 503, and asks the stack on the next search', async () => {
    const search = jest
      .fn()
      .mockRejectedValueOnce({ status: 503 })
      .mockResolvedValue({ data: [] })
    const client = makeClient(search)
    expect(await searchFilesOnStack(client, 'a')).toBe(null)
    expect(await searchFilesOnStack(client, 'b')).toEqual([])
  })

  it('returns null when cozy-client has no search method', async () => {
    expect(await searchFilesOnStack(makeClient(undefined), 'a')).toBe(null)
  })

  it('throws the other errors', async () => {
    const search = jest.fn().mockRejectedValue({ status: 500 })
    await expect(searchFilesOnStack(makeClient(search), 'a')).rejects.toEqual({
      status: 500
    })
  })
})
