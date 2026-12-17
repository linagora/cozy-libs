module.exports = {
  presets: ['cozy-app'],
  env: {
    transpilation: {
      ignore: ['**/*.spec.jsx', '**/*.spec.js', '**/*.spec.tsx', '**/*.spec.ts']
    },
    // Bundlers read the ES modules of the "module" field: their import() of
    // each locale becomes a chunk loaded on demand. The CommonJS of "main",
    // for Node and Jest, turns it into a deferred require.
    'transpilation-esm': {
      presets: [['cozy-app', { presetEnv: { modules: false } }]],
      ignore: ['**/*.spec.jsx', '**/*.spec.js', '**/*.spec.tsx', '**/*.spec.ts']
    },
    test: {
      presets: [['cozy-app', { transformRuntime: { helpers: true } }]]
    }
  },
  plugins: [['inline-json-import', {}]],
  ignore: ['examples/**/*', '**/*.md', '**/*.styl', '**/*.json', '**/*.snap']
}
