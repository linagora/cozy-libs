module.exports = {
  testPathIgnorePatterns: ['node_modules', 'dist'],
  testEnvironment: '<rootDir>/../../jest-environment-jsdom.js',
  testEnvironmentOptions: {
    url: 'http://localhost/'
  },
  moduleFileExtensions: ['js', 'jsx', 'json', 'ts', 'tsx'],
  moduleDirectories: ['src', 'node_modules'],
  moduleNameMapper: {
    '^cozy-client$': '<rootDir>/node_modules/cozy-client/dist/index.js',
    '^cozy-client/dist/types$':
      '<rootDir>/node_modules/cozy-client/dist/types.js'
  },
  transformIgnorePatterns: ['node_modules/(?!(cozy-ui)'],
  transform: {
    '^.+\\.(ts|tsx|js|jsx)?$': 'babel-jest'
  },
  globals: {
    __ALLOW_HTTP__: false,
    cozy: {}
  },
  setupFilesAfterEnv: ['jest-canvas-mock']
}
