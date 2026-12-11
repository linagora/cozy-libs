import '@testing-library/jest-dom'
import { render, screen } from '@testing-library/react'
import React from 'react'

import DemoProvider from '../providers/DemoProvider'
import ShareModalProvider from '../providers/ShareModalProvider'
import ViewerByFile from './ViewerByFile'
import ViewerControls from './ViewerControls'

jest.mock('../ViewersByFile/AudioViewer', () => () => <div>AudioViewer</div>)
jest.mock('cozy-sharing', () => ({
  ...jest.requireActual('cozy-sharing'),
  useSharingContext: () => ({ isOwner: () => true })
}))

describe('Toolbar', () => {
  const file = {
    _id: 'audio',
    class: 'audio',
    mime: 'audio/mp3',
    name: 'sample.mp3'
  }

  const setup = ({ children } = {}) => {
    render(
      <DemoProvider withContainer file={file}>
        <ShareModalProvider>
          <ViewerControls
            onClose={() => {}}
            hasPrevious={false}
            hasNext={false}
            onPrevious={() => {}}
            onNext={() => {}}
            toolbarProps={{
              showToolbar: true,
              showClose: false,
              showFilePath: false,
              toolbarRef: undefined
            }}
            showNavigation={false}
          >
            {children}
            <ViewerByFile file={file} onClose={() => {}} />
          </ViewerControls>
        </ShareModalProvider>
      </DemoProvider>
    )
  }

  it('ignores children that are not elements, as a conditional render leaves', () => {
    setup({ children: [0, 'text'] })

    expect(screen.getByRole('heading')).toBeInTheDocument()
  })
})
