import { generateWebLink, models } from 'cozy-client'

const FILES_DOCTYPE = 'io.cozy.files'
const SEARCH_LIMIT = 20

let isStackSearchUnavailable = false

/**
 * Searches the files with the stack (POST /files/search).
 *
 * @param {import('cozy-client').default} client - cozy client
 * @param {string} searchValue - the searched text
 * @returns {Promise<Array<object>|null>} the results, in the DataProxy shape, or null when the stack cannot search
 */
export const searchFilesOnStack = async (client, searchValue) => {
  const collection = client.collection(FILES_DOCTYPE)
  if (isStackSearchUnavailable || typeof collection.search !== 'function') {
    return null
  }
  try {
    const { data } = await collection.search(searchValue, {
      limit: SEARCH_LIMIT
    })
    return data.map(file => normalizeStackHit(client, file))
  } catch (err) {
    // 403: no permission on the whole doctype, 404: the stack has no search route
    if (err?.status === 403 || err?.status === 404) {
      isStackSearchUnavailable = true
      return null
    }
    // search is not configured, or failed on this request
    if (err?.status === 503) {
      return null
    }
    throw err
  }
}

const makeDriveLink = (client, hash) =>
  generateWebLink({
    cozyUrl: client.getStackClient().uri,
    slug: 'drive',
    subDomainType: client.getInstanceOptions().subdomain,
    hash,
    pathname: '',
    searchParams: []
  })

const makeFolderHash = (driveId, folderId) =>
  driveId ? `/shareddrive/${driveId}/${folderId}` : `/folder/${folderId}`

const makeOpenHash = file => {
  const { _id: id, dir_id: dirId, driveId } = file
  const drivePrefix = driveId ? `${driveId}/` : ''
  const parentHash = makeFolderHash(driveId, dirId)

  if (file.type === 'directory') return makeFolderHash(driveId, id)
  if (models.file.isShortcut(file)) return `/external/${drivePrefix}${id}`
  if (file.name?.endsWith('.cozy-note')) {
    // Drive opens the note on the instance that created it
    return `/note/${drivePrefix}${id}`
  }
  if (!driveId && models.file.shouldBeOpenedByOnlyOffice(file)) {
    return `/onlyoffice/${id}?redirectLink=${encodeURIComponent(`drive#${parentHash}`)}`
  }
  return `${parentHash}/file/${id}`
}

/**
 * Turns a hit of the stack search into a result in the DataProxy shape.
 *
 * shortcut: the hits have no metadata, so a note is found by its name, and a
 * Nextcloud entry opens as a shortcut; add the fields to the hits if they need
 * the exact checks.
 *
 * @param {import('cozy-client').default} client - cozy client
 * @param {object} file - a hit of FileCollection.search
 * @returns {object} the result, with the snippet of its text when it was found
 * by its text
 */
export const normalizeStackHit = (client, file) => ({
  doc: { ...file, _type: FILES_DOCTYPE },
  slug: 'drive',
  title: file.name,
  // The folder of the item, as DataProxy shows it
  subTitle: file.path.slice(0, file.path.lastIndexOf('/')) || '/',
  url: makeDriveLink(client, makeOpenHash(file)),
  secondaryUrl: makeDriveLink(
    client,
    makeFolderHash(file.driveId, file.dir_id)
  ),
  snippet: file.meta?.highlights?.[0] ?? null
})

// For the tests
export const resetStackSearchAvailability = () => {
  isStackSearchUnavailable = false
}
