import PropTypes from 'prop-types'
import React from 'react'

import Typography from 'cozy-ui/transpiled/react/Typography'

/**
 * Renders the text of a paywall. Its translations only use paragraphs,
 * separated by a blank line, and **bold**: no markdown renderer for them.
 */
const PaywallContent = ({ content }) =>
  content.split(/\n\s*\n/).map((paragraph, index) => (
    <Typography key={index} variant="body1" className="u-mb-1">
      {paragraph
        .trim()
        // The capturing group makes split keep the bold texts, between the
        // texts around them: the parts at odd indexes are the bold ones
        .split(/\*\*(.+?)\*\*/)
        .map((part, partIndex) =>
          partIndex % 2 === 1 ? <strong key={partIndex}>{part}</strong> : part
        )}
    </Typography>
  ))

PaywallContent.propTypes = {
  content: PropTypes.string.isRequired
}

export default PaywallContent
