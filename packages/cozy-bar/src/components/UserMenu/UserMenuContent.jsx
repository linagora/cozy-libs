import cx from 'classnames'
import useI18n from 'components/useI18n'
import React from 'react'

import {
  Icon,
  CloudRainbow,
  Company,
  FromUser,
  Logout,
  Right
} from '@linagora/twake-icons'
import { useClient } from 'cozy-client'
import { makeDiskInfos } from 'cozy-client/dist/models/instance'
import flag from 'cozy-flags'
import { useWebviewIntent } from 'cozy-intent'
import Divider from 'cozy-ui/transpiled/react/Divider'
import List from 'cozy-ui/transpiled/react/List'
import ListItem from 'cozy-ui/transpiled/react/ListItem'
import ListItemIcon from 'cozy-ui/transpiled/react/ListItemIcon'
import ListItemText from 'cozy-ui/transpiled/react/ListItemText'
import MidEllipsis from 'cozy-ui/transpiled/react/MidEllipsis'
import Typography from 'cozy-ui/transpiled/react/Typography'
import { useBreakpoints } from 'cozy-ui/transpiled/react/providers/Breakpoints'

import EmailDomainChip from './EmailDomainChip'
import AvatarMyself from './components/AvatarMyself'
import { getSettingsLink, logOut } from './helpers'

const UserMenuContent = ({
  onLogOut,
  instance,
  diskUsage,
  personalUsage,
  showEmailDomainChip,
  isSettingsAppInstalled,
  closeMenu
}) => {
  const webviewIntent = useWebviewIntent()

  const client = useClient()
  const { t } = useI18n()
  const { isMobile } = useBreakpoints()

  const {
    data: { public_name, email }
  } = instance

  const usage = personalUsage?.data ?? diskUsage.data
  const { humanDiskQuota, humanDiskUsage } = makeDiskInfos(
    usage.used,
    usage.quota
  )
  const hasNoLimit = personalUsage?.data && !personalUsage.data.quota

  const profileLink = getSettingsLink({ client, hash: 'menu' })
  const storageLink = getSettingsLink({ client, hash: 'storage' })

  const gutters = isMobile ? 'disabled' : undefined

  return (
    <div className={cx('user-menu-content', 'u-flex u-flex-column')}>
      <div className="u-flex u-flex-column u-flex-items-center u-mt-half u-ph-half">
        <AvatarMyself className="u-mb-half" />
        <Typography variant="h4">{public_name}</Typography>
        <Typography className="u-maw-100" variant="body2">
          <MidEllipsis className="u-mh-0 u-mv-auto" text={email} />
        </Typography>
      </div>
      {showEmailDomainChip && <EmailDomainChip />}
      <List className="u-pb-0">
        {isSettingsAppInstalled && (
          <ListItem
            button
            gutters={gutters}
            size="small"
            component="a"
            href={profileLink}
            onClick={closeMenu}
          >
            <ListItemIcon>
              <Icon icon={FromUser} />
            </ListItemIcon>
            <ListItemText primary={t('userMenu.manageProfile')} />
          </ListItem>
        )}
        {flag('cozy.b2b.enabled') && (
          <ListItem
            button
            gutters={gutters}
            size="small"
            component="a"
            href={flag('cozy.b2b.createBusinessAccountUrl')}
            onClick={closeMenu}
          >
            <ListItemIcon>
              <Icon icon={Company} />
            </ListItemIcon>
            <ListItemText primary={t('userMenu.createBusinessAccount')} />
          </ListItem>
        )}
        {isSettingsAppInstalled && (
          <ListItem
            button
            gutters={gutters}
            size="small"
            component="a"
            href={storageLink}
            onClick={closeMenu}
          >
            <ListItemIcon>
              <Icon icon={CloudRainbow} />
            </ListItemIcon>
            <ListItemText
              primary={t('userMenu.storage')}
              secondary={
                hasNoLimit
                  ? t('userMenu.storageUsed', Number(humanDiskUsage))
                  : t(
                      'userMenu.storageAvailable',
                      Number(
                        Math.max(humanDiskQuota - humanDiskUsage, 0).toFixed(2)
                      )
                    )
              }
            />
            <ListItemIcon>
              <Icon icon={Right} />
            </ListItemIcon>
          </ListItem>
        )}

        <Divider component="li" variant="inset" />

        <ListItem
          button
          gutters={gutters}
          size="small"
          onClick={() => logOut({ client, webviewIntent, onLogOut })}
          data-testid="user-menu-logout"
        >
          <ListItemIcon>
            <Icon icon={Logout} />
          </ListItemIcon>
          <ListItemText primary={t('userMenu.logOut')} />
        </ListItem>
      </List>
    </div>
  )
}

UserMenuContent.defaultProps = {
  showEmailDomainChip: true
}

export default UserMenuContent
