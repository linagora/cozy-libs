import PropTypes from 'prop-types'
import React from 'react'

import { ExtendableFab } from 'cozy-ui/transpiled/react/Fab'
import { useI18n } from 'twake-i18n'

import { getIconWithlabel, openExternalLink } from './helpers/sharings'
import withLocales from './hoc/withLocales'

const makeStyles = customStyle => {
  const { position, right, bottom, ...rest } = customStyle
  return {
    position: position ?? 'fixed',
    right: right ?? '1rem',
    bottom: bottom ?? '1rem',
    ...rest
  }
}

/**
 * OpenSharingLinkFabButton component renders a ExtendableFab button
 * that opens an link for Add/Synchronize/Create Cozy when clicked.
 *
 * `link` is the URL to be opened when the button is clicked,
 * `isSharingShortcutCreated` indicates if a sharing shortcut has been created
 * (default false) and `isShortLabel` displays a short label for the button.
 *
 * @param {{ link: string, isSharingShortcutCreated?: boolean, isShortLabel?: boolean, [prop: string]: any }} props - The props it does not use go to the ExtendableFab component.
 */
const OpenSharingLinkFabButton = ({
  link,
  isSharingShortcutCreated = false,
  isShortLabel,
  ...props
}) => {
  const { style = {}, ...rest } = props
  const { t } = useI18n()
  const fabStyles = makeStyles(style)

  const handleClick = () => {
    openExternalLink(link)
  }

  const { icon, label } = getIconWithlabel({
    link,
    isSharingShortcutCreated,
    isShortLabel,
    t
  })

  return (
    <ExtendableFab
      color="primary"
      label={label}
      style={fabStyles}
      icon={icon}
      follow={window}
      onClick={handleClick}
      {...rest}
    />
  )
}

OpenSharingLinkFabButton.propTypes = {
  link: PropTypes.string.isRequired,
  isSharingShortcutCreated: PropTypes.bool,
  isShortLabel: PropTypes.bool
}

export default withLocales(OpenSharingLinkFabButton)
