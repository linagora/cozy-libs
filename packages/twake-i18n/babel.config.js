module.exports = {
  presets: ['cozy-app'],
  env: {
    transpilation: {
      // The dist stays CommonJS, but keeps import(): the bundler of an app
      // makes a chunk of each locale only loaded on demand
      presets: [
        [
          'cozy-app',
          {
            presetEnv: {
              exclude: ['transform-typeof-symbol', 'proposal-dynamic-import']
            }
          }
        ]
      ],
      ignore: ['**/*.spec.jsx', '**/*.spec.js', '**/*.spec.tsx', '**/*.spec.ts']
    },
    test: {
      presets: [['cozy-app', { transformRuntime: { helpers: true } }]]
    }
  },
  plugins: [['inline-json-import', {}]],
  ignore: ['examples/**/*', '**/*.md', '**/*.styl', '**/*.json', '**/*.snap']
}
