import {
  FileTypeFiles,
  FileTypeImage,
  FileTypeNote,
  FileTypePdf,
  FileTypeSheet,
  FileTypeSlide,
  FileTypeText,
  FileTypeZip
} from '@linagora/twake-icons'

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

  it.each([
    ['Report.DOCX', FileTypeText],
    ['a.xlsx', FileTypeSheet],
    ['a.pptx', FileTypeSlide],
    ['a.pdf', FileTypePdf],
    ['a.zip', FileTypeZip],
    ['a.png', FileTypeImage],
    ['a.unknownext', FileTypeFiles]
  ])('finds the icon of %s from its name when it has no mime', (name, icon) => {
    const mime = 'application/octet-stream'
    expect(getDriveMimeTypeIcon({ type: 'file', name, mime })).toBe(icon)
  })
})
