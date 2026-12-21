import { render } from '@testing-library/react'
import React from 'react'

import PaywallContent from './PaywallContent'

describe('PaywallContent', () => {
  it('renders paragraphs and bold texts', () => {
    const { container } = render(
      <PaywallContent
        content={'You can add **5 papers** or **more**.\n\nChange your plan.'}
      />
    )

    const paragraphs = container.querySelectorAll('p')
    expect(paragraphs).toHaveLength(2)
    expect(paragraphs[0].innerHTML).toBe(
      'You can add <strong>5 papers</strong> or <strong>more</strong>.'
    )
    expect(paragraphs[1].textContent).toBe('Change your plan.')
  })

  it('separates paragraphs by a blank line holding spaces', () => {
    const { container } = render(
      <PaywallContent content={'Your disk is full.  \n  \nChange your plan.'} />
    )

    const paragraphs = container.querySelectorAll('p')
    expect(paragraphs).toHaveLength(2)
    expect(paragraphs[0].textContent).toBe('Your disk is full.')
    expect(paragraphs[1].textContent).toBe('Change your plan.')
  })

  it('renders a text without formatting as one paragraph', () => {
    const { container } = render(
      <PaywallContent content="Your disk is full." />
    )

    const paragraphs = container.querySelectorAll('p')
    expect(paragraphs).toHaveLength(1)
    expect(paragraphs[0].innerHTML).toBe('Your disk is full.')
  })
})
