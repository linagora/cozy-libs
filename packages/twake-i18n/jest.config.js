module.exports = {
  testEnvironmentOptions: {
    url: 'http://localhost/'
  },
  moduleFileExtensions: ['js', 'jsx', 'json', 'ts', 'tsx'],
  setupFilesAfterEnv: ['./test/jestsetup.js', 'jest-canvas-mock'],
  moduleDirectories: ['src', 'node_modules'],
  testPathIgnorePatterns: ['node_modules', 'dist'],
  testEnvironment: '<rootDir>/../../jest-environment-jsdom.js',
  transform: {
    '^.+\\.(ts|tsx|js|jsx)?$': 'babel-jest'
  }
}
