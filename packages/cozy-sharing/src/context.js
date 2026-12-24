import React from 'react'
/**
 * Value of the sharing context: the state of SharingProvider, and the
 * `contactsSuggestEnabled` prop it was given
 *
 * @typedef {import('./SharingProvider').SharingProvider['state'] & { contactsSuggestEnabled?: boolean }} SharingContextValue
 */

/** @type {React.Context<SharingContextValue>} */
const SharingContext = React.createContext()

export default SharingContext
