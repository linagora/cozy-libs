import React from 'react'

import { CozyProvider } from 'cozy-client'
import DumbDemoProvider from 'cozy-ui/transpiled/react/providers/DemoProvider'

const defaultClient = {
  plugins: {
    realtime: {
      subscribe: () => {},
      unsubscribe: () => {},
      unsubscribeAll: () => {}
    }
  },
  getStackClient: () => ({
    uri: 'https://cozy.io/'
  }),
  getInstanceOptions: () => ({
    subdomain: ''
  })
}

/**
 * @param {{ client?: object, children?: React.ReactNode, [prop: string]: any }} props - Without a client, a minimal fake one is provided; the other props go to the demo provider of cozy-ui
 */
const DemoProvider = ({ client, children, ...props }) => {
  return (
    <CozyProvider client={client || defaultClient}>
      <DumbDemoProvider {...props}>{children}</DumbDemoProvider>
    </CozyProvider>
  )
}

export default DemoProvider
