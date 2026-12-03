import {
  FileTypeAudio,
  FileTypeBin,
  FileTypeCode,
  FileTypeImage,
  FileTypePdf,
  FileTypeSheet,
  FileTypeSlide,
  FileTypeText,
  FileTypeVideo,
  FileTypeZip
} from '@linagora/twake-icons'

const iconsBySubType = {
  audio: FileTypeAudio,
  bin: FileTypeBin,
  code: FileTypeCode,
  image: FileTypeImage,
  pdf: FileTypePdf,
  slide: FileTypeSlide,
  sheet: FileTypeSheet,
  text: FileTypeText,
  video: FileTypeVideo,
  zip: FileTypeZip
}

const mappingMimetypeSubtype = {
  word: 'text',
  text: 'text',
  zip: 'zip',
  pdf: 'pdf',
  spreadsheet: 'sheet',
  excel: 'sheet',
  sheet: 'sheet',
  presentation: 'slide',
  powerpoint: 'slide'
}

export const getFileIcon = file => {
  const subtype =
    mappingMimetypeSubtype[file.class] || mappingMimetypeSubtype.text
  return iconsBySubType[subtype]
}
