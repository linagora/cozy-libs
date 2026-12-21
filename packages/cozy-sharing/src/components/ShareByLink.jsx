import cx from 'classnames'
import PropTypes from 'prop-types'
import React, { useEffect, useReducer, useRef, useState } from 'react'

import { Icon, Check, Discuss, EmailOpen, Link } from '@linagora/twake-icons'
import { models, useClient, useQuery, hasQueryBeenLoaded } from 'cozy-client'
import Button from 'cozy-ui/transpiled/react/Buttons'
import { useAlert } from 'cozy-ui/transpiled/react/providers/Alert'
import useBreakpoints from 'cozy-ui/transpiled/react/providers/Breakpoints'
import { makeStyles } from 'cozy-ui/transpiled/react/styles'
import { useI18n } from 'twake-i18n'

import { useSharingContext } from '../hooks/useSharingContext'
import { buildAppsQuery } from '../queries/queries'
import { ShareRestrictionModal } from './ShareRestrictionModal/ShareRestrictionModal'
import {
  copyToClipboard,
  createSharingLink
} from './ShareRestrictionModal/helpers'

const COPIED_DURATION = 2000

const useStyles = makeStyles({
  roundButton: {
    aspectRatio: '1'
  }
})

const findAppUrl = ({ apps, slug }) => {
  const app = models.applications.isInstalled(apps, { slug })
  if (!app) return null
  return models.applications.getUrl(app) ?? null
}

const ShareByLink = ({
  link,
  document,
  documentType,
  isAutoOpenSettings = false
}) => {
  const { t } = useI18n()
  const { isMobile } = useBreakpoints()
  const classes = useStyles()
  const { showAlert } = useAlert()
  const client = useClient()
  const { shareByLink, getOwner, getSharingById } = useSharingContext()
  const [isGenerating, setIsGenerating] = useState(false)
  const [isCopied, setCopied] = useState(false)
  const copiedTimeout = useRef(null)

  const appsQuery = buildAppsQuery()
  const appsResult = useQuery(appsQuery.definition, appsQuery.options)
  const apps = hasQueryBeenLoaded(appsResult) ? appsResult.data : []
  const mailUrl = findAppUrl({ apps, slug: 'mail' })
  const chatUrl = findAppUrl({ apps, slug: 'chat' })
  const hasMailApp = mailUrl !== null
  const hasChatApp = chatUrl !== null
  const hasAppButtons = hasMailApp || hasChatApp
  const buttonSize = isMobile ? 'large' : 'medium'
  const roundButtonClassName = cx(
    classes.roundButton,
    'u-miw-auto u-ph-0 u-bdrs-circle'
  )

  const [isEditDialogOpen, toggleEditDialogOpen] = useReducer(
    state => !state,
    false
  )

  useEffect(() => () => clearTimeout(copiedTimeout.current), [])

  const showGenericError = () => {
    showAlert({
      message: t(`${documentType}.share.error.generic`),
      severity: 'error',
      variant: 'filled'
    })
  }

  const showCopied = () => {
    clearTimeout(copiedTimeout.current)
    setCopied(true)
    copiedTimeout.current = setTimeout(() => setCopied(false), COPIED_DURATION)
  }

  const handleGenerateLink = async () => {
    setIsGenerating(true)
    try {
      return await createSharingLink({
        client,
        file: document,
        documentType,
        shareByLink,
        getOwner,
        getSharingById,
        t,
        showAlert,
        password: '',
        ttl: undefined,
        editingRights: 'readOnly'
      })
    } catch (_error) {
      return null
    } finally {
      setIsGenerating(false)
    }
  }

  const copyLink = async () => {
    if (link) {
      const isLinkCopied = await copyToClipboard({
        value: link,
        t,
        showAlert,
        isSuccessAlertShown: false
      })
      if (isLinkCopied) showCopied()
      return
    }
    // Safari: the clipboard API must be invoked synchronously within the
    // click handler, so we pass the pending link to `copyToClipboard`.
    // The resolved URL is captured here so we can branch on success after
    // the copy has completed, without re-awaiting the promise.
    let generatedLink = null
    const isLinkCopied = await copyToClipboard({
      value: handleGenerateLink().then(generated => {
        generatedLink = generated
        if (!generated) throw new Error('link-generation-failed')
        return generated
      }),
      t,
      showAlert,
      isSuccessAlertShown: false
    })
    if (!generatedLink) {
      showGenericError()
      return
    }
    if (isLinkCopied) showCopied()
    if (isAutoOpenSettings) {
      toggleEditDialogOpen()
    }
  }

  return (
    <div
      className={cx('u-w-100 u-flex u-flex-items-center u-g-half', {
        'u-flex-justify-end': !hasAppButtons
      })}
    >
      <Button
        className="u-flex-grow-1-s"
        label={
          isCopied
            ? t(`${documentType}.share.shareByLink.copiedButton`)
            : t(`${documentType}.share.shareByLink.copy`)
        }
        color={isCopied ? 'success' : undefined}
        size={buttonSize}
        startIcon={<Icon icon={isCopied ? Check : Link} />}
        onClick={copyLink}
        busy={isGenerating}
      />
      {hasAppButtons && (
        <div className="u-ml-auto u-flex u-flex-items-center">
          {hasMailApp && (
            <Button
              component="a"
              href={mailUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t('Share.publicAccess.sendByEmail')}
              className={roundButtonClassName}
              classes={{ label: 'u-flex u-w-auto' }}
              style={{ borderColor: 'var(--borderMainColor)' }}
              variant="secondary"
              size={buttonSize}
              label={<Icon icon={EmailOpen} color="var(--primaryTextColor)" />}
            />
          )}
          {hasChatApp && (
            <Button
              component="a"
              href={chatUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t('Share.publicAccess.sendByChat')}
              className={cx(roundButtonClassName, {
                'u-ml-half': hasMailApp
              })}
              classes={{ label: 'u-flex u-w-auto' }}
              style={{ borderColor: 'var(--borderMainColor)' }}
              variant="secondary"
              size={buttonSize}
              label={<Icon icon={Discuss} color="var(--primaryTextColor)" />}
            />
          )}
        </div>
      )}
      {isEditDialogOpen && (
        <ShareRestrictionModal file={document} onClose={toggleEditDialogOpen} />
      )}
    </div>
  )
}

ShareByLink.propTypes = {
  link: PropTypes.string,
  document: PropTypes.object.isRequired,
  documentType: PropTypes.string.isRequired,
  isAutoOpenSettings: PropTypes.bool
}

export default ShareByLink
