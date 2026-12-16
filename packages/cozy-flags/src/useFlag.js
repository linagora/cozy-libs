import { useState, useEffect } from 'react'

import flag from './flag'

/**
 * Returns the value of a flag, and renders the component again when the flag
 * changes
 *
 * @template T
 * @param {string} name - Name of the flag
 * @returns {T} Value of the flag
 */
export default function useFlag(name) {
  const [flagValue, setFlag] = useState(flag(name))
  useEffect(() => {
    const handleChange = changed => {
      if (changed === name) {
        setFlag(flag(name))
      }
    }
    flag.store.on('change', handleChange)
    return () => {
      flag.store.removeListener('change', handleChange)
    }
  }, [setFlag, name])
  return flagValue
}
