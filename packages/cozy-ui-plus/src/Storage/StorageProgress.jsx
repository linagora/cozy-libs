import React from 'react'

import { Icon, Cloud } from '@linagora/twake-icons'
import { useInstanceInfo } from 'cozy-client'
import { makeDiskInfos } from 'cozy-client/dist/models/instance'
import LinearProgress from 'cozy-ui/transpiled/react/LinearProgress'
import Typography from 'cozy-ui/transpiled/react/Typography'
import { useI18n, useExtendI18n } from 'twake-i18n'

import { locales } from './locales'

/**
 * Show remaining disk space with a progress bar
 */
const StorageProgress = () => {
  useExtendI18n(locales)
  const { t } = useI18n()

  const { isLoaded, diskUsage, personalUsage } = useInstanceInfo()

  const usage = personalUsage?.data ?? diskUsage.data
  const { humanDiskQuota, humanDiskUsage, percentUsage } = makeDiskInfos(
    usage?.used,
    usage?.quota
  )
  const hasNoLimit = personalUsage?.data && !personalUsage.data.quota

  return (
    <>
      <div className="u-flex u-flex-items-center">
        <Icon
          className="u-mr-half"
          icon={Cloud}
          size={24}
          color="var(--iconTextColor)"
        />
        <Typography variant="caption">{t('Storage.title')}</Typography>
      </div>
      {isLoaded && !hasNoLimit && (
        <LinearProgress
          className="u-mv-half"
          variant="determinate"
          value={Math.min(parseInt(percentUsage), 100)}
        />
      )}
      {isLoaded && (
        <Typography variant="caption">
          {hasNoLimit
            ? t('Storage.used', { smart_count: humanDiskUsage })
            : t('Storage.availability', {
                smart_count: Math.max(
                  humanDiskQuota - humanDiskUsage,
                  0
                ).toFixed(2)
              })}
        </Typography>
      )}
    </>
  )
}

export default StorageProgress
