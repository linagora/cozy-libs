import { fireEvent, render, screen } from '@testing-library/react'
import React from 'react'

import { createMockClient } from 'cozy-client'

import AppLike from '../../../test/AppLike'
import { ExtraAvatar } from './ExtraAvatar'

describe('ExtraAvatar', () => {
  it('lists the extra recipients on hover', async () => {
    render(
      <AppLike client={createMockClient({})}>
        <ExtraAvatar extraRecipients={['Lyn Webster', 'Mitch Young']} />
      </AppLike>
    )

    fireEvent.mouseOver(screen.getByText('+2'))

    expect(await screen.findByText('Lyn Webster')).toBeInTheDocument()
    expect(screen.getByText('Mitch Young')).toBeInTheDocument()
  })
})
