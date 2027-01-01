import React, { useLayoutEffect, useState } from 'react'
import { createPortal } from 'react-dom'

import { useClient } from 'cozy-client'
import CozyTheme from 'cozy-ui-plus/dist/providers/CozyTheme'

import {
  getAppName,
  getAppNamePrefix,
  getAppSlug,
  getDefaultIcon,
  getUserActionRequired,
  APP_SELECTOR
} from '../dom'
import Bar from './Bar'
import { useBarContext } from './BarProvider'
import { PlatformBanners } from './PlatformBanners'

const createBarElement = wrapperId => {
  const barNode = document.createElement('div')
  barNode.setAttribute('id', wrapperId)
  barNode.setAttribute('role', 'banner')
  barNode.classList.add(`coz-target--browser`)
  return barNode
}

const createWrapperAndAppendToBody = wrapperId => {
  const barNode = createBarElement(wrapperId)
  const appNode = document.querySelector(APP_SELECTOR)
  if (!appNode) {
    // eslint-disable-next-line no-console
    console.warn(
      `Cozy-bar is looking for a "${APP_SELECTOR}" tag that contains your application and can't find it :'(… The BAR is now disabled`
    )
    return null
  }

  document.body.insertBefore(barNode, appNode)
  document.body.classList.add('has-banner')

  return barNode
}

function ReactPortal({
  children,
  wrapperElement,
  setWrapperElement,
  wrapperId = 'cozy-bar'
}) {
  useLayoutEffect(() => {
    let element = document.getElementById(wrapperId)

    let systemCreated = false

    // if element is not found with wrapperId or wrapperId is not provided,
    // create and append to body
    if (!element) {
      systemCreated = true
      element = createWrapperAndAppendToBody(wrapperId)
    }

    setWrapperElement(element)

    return () => {
      // delete the programatically created element
      if (systemCreated && element.parentNode) {
        element.parentNode.removeChild(element)
      }
    }
  }, [setWrapperElement, wrapperId])

  // wrapperElement state will be null on the very first render.
  if (wrapperElement === null) return null

  return createPortal(children, wrapperElement)
}

/**
 * @typedef {object} BarComponentProps
 * @property {string} [appName] - Read from the page by default, as the other `app*` props and `iconPath`
 * @property {string} [appNamePrefix]
 * @property {string} [appSlug]
 * @property {string} [iconPath]
 * @property {boolean} [isPublic] - Forced on the `/public` paths
 * @property {Function} [onLogOut]
 * @property {React.ReactNode} [appIcon] - A URL or an element
 * @property {React.ReactNode} [appTextIcon] - A URL or an element
 * @property {{ enabled?: boolean, [option: string]: any }} [searchOptions]
 * @property {{ [component: string]: object }} [componentsProps] - Props given to the components of the bar, by name
 */

/**
 * @param {BarComponentProps} props
 */
const BarComponent = ({
  appName = getAppName(),
  appNamePrefix = getAppNamePrefix(),
  appSlug = getAppSlug(),
  iconPath = getDefaultIcon(),
  isPublic = false,
  onLogOut,
  appIcon,
  appTextIcon,
  searchOptions = { enabled: true },
  componentsProps = {}
}) => {
  const barContext = useBarContext()
  const { barSearch, barLeft, barCenter, barRight } = barContext || {}

  const [wrapperElement, setWrapperElement] = useState(null)

  const cozyClient = useClient()

  // Force public mode in `/public` URLs
  let isPublicForce = !isPublic && /^\/public/.test(window.location.pathname)

  const options = {
    appName,
    appNamePrefix,
    appSlug,
    cozyClient,
    iconPath,
    isPublic: isPublicForce || isPublic,
    onLogOut,
    userActionRequired: getUserActionRequired(),
    appIcon,
    appTextIcon,
    searchOptions,
    componentsProps,
    onDrawer: visible => {
      // eslint-disable-next-line react-hooks/immutability
      wrapperElement.dataset.visible = visible
    }
  }

  const cozyThemeProps = componentsProps?.CozyTheme || {}

  return (
    <>
      <ReactPortal
        wrapperElement={wrapperElement}
        setWrapperElement={setWrapperElement}
      >
        <CozyTheme {...cozyThemeProps} ignoreCozySettings={options.isPublic}>
          <Bar
            {...options}
            barSearch={barSearch}
            barLeft={barLeft}
            barCenter={barCenter}
            barRight={barRight}
          />
        </CozyTheme>
      </ReactPortal>
      {!options.isPublic && (
        <CozyTheme {...cozyThemeProps}>
          <PlatformBanners />
        </CozyTheme>
      )}
    </>
  )
}

export { BarComponent }
