import React from 'react'

import SharingContext from './context'

/**
 * @param {{ docId: string, driveId?: string, children: (sharing: { hasWriteAccess: boolean, isShared: any, isSharedByMe: boolean, isSharedWithMe: boolean, recipients: import('../types').SharingRecipient[], link: boolean, onFileDelete: Function, onLeave: Function }) => React.ReactNode }} props - `children` is a function, called with the state of the sharing of the document
 */
export const SharedDocument = ({ docId, children, driveId }) => (
  <SharingContext.Consumer>
    {({
      hasWriteAccess,
      byDocId,
      isOwner,
      getRecipients,
      getSharingLink,
      refresh,
      revokeSelf
    } = {}) =>
      children({
        hasWriteAccess: hasWriteAccess(docId, driveId),
        isShared: byDocId !== undefined && byDocId[docId],
        isSharedByMe: byDocId !== undefined && byDocId[docId] && isOwner(docId),
        isSharedWithMe:
          byDocId !== undefined && byDocId[docId] && !isOwner(docId),
        recipients: getRecipients(docId),
        link: getSharingLink(docId) !== null,
        onFileDelete: refresh,
        onLeave: revokeSelf
      })
    }
  </SharingContext.Consumer>
)
