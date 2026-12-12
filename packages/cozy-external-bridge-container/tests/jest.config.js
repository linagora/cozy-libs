// Sync object
/** @type {import('@jest/types').Config.InitialOptions} */
const config = {
  testEnvironment: '<rootDir>/../../jest-environment-jsdom.js',
  rootDir: '../',
  testMatch: ['./**/*.spec.{ts,tsx,js}']
}

module.exports = config
