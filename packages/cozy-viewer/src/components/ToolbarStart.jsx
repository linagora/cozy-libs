import PropTypes from 'prop-types'

/**
 * What the toolbar shows before the name of the file, such as the logo of the
 * app that opens the viewer.
 */
const ToolbarStart = ({ children }) => children ?? null

ToolbarStart.displayName = 'ToolbarStart'

ToolbarStart.propTypes = {
  children: PropTypes.node
}

export default ToolbarStart
