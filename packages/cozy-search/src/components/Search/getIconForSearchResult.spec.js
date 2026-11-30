import { FileTypeNote } from '@linagora/twake-icons'

import IconDocs from './Icons/DocsIcon'
import { getDriveMimeTypeIcon } from './getIconForSearchResult'

describe('getDriveMimeTypeIcon', () => {
  it.each([
    ['a.cozy-note', FileTypeNote],
    ['a.docs-note', IconDocs]
  ])('finds the icon of %s without metadata', (name, icon) => {
    const mime = 'text/vnd.cozy.note+markdown'
    expect(getDriveMimeTypeIcon({ type: 'file', name, mime })).toBe(icon)
  })
})
