import PropTypes from 'prop-types'
import React from 'react'

import Avatar from 'cozy-ui/transpiled/react/Avatar'
import Tooltip from 'cozy-ui/transpiled/react/Tooltip'

import { TooltipRecipientList } from '../Tooltip'

const ExtraAvatar = ({ className, size, extraRecipients = [] }) => (
  <Tooltip
    placement="bottom"
    title={<TooltipRecipientList recipientNames={extraRecipients} />}
  >
    <span className="u-db">
      <Avatar className={className} size={size} color="none" border innerBorder>
        {`+${Math.min(extraRecipients.length, 99)}`}
      </Avatar>
    </span>
  </Tooltip>
)

ExtraAvatar.propTypes = {
  extraRecipients: PropTypes.arrayOf(PropTypes.string),
  size: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  className: PropTypes.string
}

ExtraAvatar.defaultProps = {
  extraRecipients: [],
  size: 'm'
}

export { ExtraAvatar }
