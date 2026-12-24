import PropTypes from 'prop-types'
import React from 'react'

import { useClient } from 'cozy-client'
import ListItem from 'cozy-ui/transpiled/react/ListItem'
import ListItemIcon from 'cozy-ui/transpiled/react/ListItemIcon'
import ListItemText from 'cozy-ui/transpiled/react/ListItemText'
import Typography from 'cozy-ui/transpiled/react/Typography'
import { useI18n } from 'twake-i18n'

import { DEFAULT_DISPLAY_NAME } from '../../helpers/recipients'
import withLocales from '../../hoc/withLocales'
import { getDisplayName } from '../../models'
import { MemberAvatarWrapper } from '../Avatar/MemberAvatarWrapper'
import MemberRecipientStatus from './MemberRecipientStatus'

/**
 * @param {{ recipient?: import('../../../types').SharingRecipient, isOwner?: boolean, [prop: string]: any }} props
 */
const MemberRecipientLite = ({ recipient, isOwner, ...props }) => {
  const { t } = useI18n()
  const client = useClient()

  const recipientOwner = recipient.status === 'owner'
  const isMe =
    (isOwner && recipientOwner) || recipient.instance === client.options.uri

  return (
    <ListItem size="small" ellipsis>
      <ListItemIcon>
        <MemberAvatarWrapper size="m" recipient={recipient} {...props} />
      </ListItemIcon>
      <ListItemText
        primary={
          isMe
            ? t('Share.recipients.you')
            : getDisplayName(recipient, t(DEFAULT_DISPLAY_NAME))
        }
        secondary={
          <MemberRecipientStatus
            status={recipient.status}
            isMe={isMe}
            instance={recipient.instance}
            email={recipient.email}
            name={recipient.name || recipient.public_name}
            typographyProps={{ noWrap: true }}
          />
        }
      />
      <Typography className="u-flex-shrink-0" variant="body2">
        {recipientOwner
          ? t(`Share.status.${recipient.status}`)
          : t(`Share.type.${recipient.type ?? 'one-way'}`)}
      </Typography>
    </ListItem>
  )
}

MemberRecipientLite.propTypes = {
  recipient: PropTypes.object,
  isOwner: PropTypes.bool
}

export default withLocales(MemberRecipientLite)
