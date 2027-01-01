/* global __ENABLED_FLAGS__ */

import FlagSwitcher from './FlagSwitcher'
import connect from './connect'
import flag from './flag'
import useFlag from './useFlag'

const browserFlag = Object.assign(flag, { connect, FlagSwitcher, useFlag })

if (typeof __ENABLED_FLAGS__ !== 'undefined') {
  flag.enable(__ENABLED_FLAGS__)
}

export default browserFlag
