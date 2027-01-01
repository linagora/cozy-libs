import React from 'react'

import SharingContext from './context'

/**
 * @param {{ children: (sharings: { refresh: () => Promise<void> }) => React.ReactNode }} props - `children` is a function, called with what refreshes the sharings
 */
export const RefreshableSharings = ({ children }) => (
  <SharingContext.Consumer>
    {({ refresh }) =>
      children({
        refresh
      })
    }
  </SharingContext.Consumer>
)
