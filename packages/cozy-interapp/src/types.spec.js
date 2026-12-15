import { spawnSync } from 'child_process'
import fs from 'fs'
import path from 'path'

const root = path.join(__dirname, '..')
// TypeScript 7 exports its package.json, not its binary
const packageFile = require.resolve('typescript/package.json')
const tsc = path.join(path.dirname(packageFile), require(packageFile).bin.tsc)
const options = [
  '--ignoreConfig',
  '--strict',
  '--noEmit',
  '--module',
  'esnext',
  '--moduleResolution',
  'bundler',
  '--target',
  'es2020',
  '--lib',
  'es2020,dom',
  '--pretty',
  'false'
]

// The errors of a client written against index.d.ts
const typeErrors = source => {
  // One file per process: Jest runs this spec in several workers
  const file = path.join(root, `client-check-${process.pid}.ts`)
  fs.writeFileSync(file, source)
  try {
    const { stdout } = spawnSync(process.execPath, [tsc, ...options, file], {
      encoding: 'utf8'
    })
    return stdout.split('\n').filter(line => /error TS\d+/.test(line))
  } finally {
    fs.unlinkSync(file)
  }
}

describe('index.d.ts', () => {
  it('types a client and a service', () => {
    expect(
      typeErrors(`
        import Intents, { type StartedIntent } from './index'

        const intents = new Intents({
          fetch: (method, path, body) => Promise.resolve({ method, path, body })
        })
        const started: StartedIntent = intents
          .create('PICK', 'io.cozy.files', { multiple: true })
          .start(document.body, {
            readyTimeout: 30000,
            title: 'Pick a file',
            className: 'u-w-100',
            focus: false,
            onServiceReady: () => undefined,
            onResult: (result: unknown) => result
          })
        started.sendData({ multiple: false })
        started.then(doc => doc).finally(() => started.stop())

        new Intents({
          client: { stackClient: { fetchJSON: (method: string) => Promise.resolve(method) } }
        })
      `)
    ).toEqual([])

    expect(
      typeErrors(`
        import { Intents } from './index'

        const intents = new Intents({ fetch: () => Promise.resolve(null) })
        void intents.createService()
        // The call of the README
        void intents
          .createService(null, window, { requireFrameAncestors: true })
          .then(service => {
            service.onData(data => data)()
            service.sendResult({ text: 'hello' })
            service.terminate({ id: '1' })
          })
      `)
    ).toEqual([])
  })

  it('refuses an unknown option', () => {
    expect(
      typeErrors(`
        import Intents from './index'

        new Intents({ fetch: () => Promise.resolve(null) })
          .create('PICK', 'io.cozy.files')
          .start(document.body, { readyTimout: 30000 })
      `)
    ).toHaveLength(1)
  })
})
