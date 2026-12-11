const BaseJSDOMEnvironment = require('@jest/environment-jsdom-abstract').default

module.exports = class JsdomEnvironment extends BaseJSDOMEnvironment {
  constructor(config, context) {
    // required here, not at the top: a transformIgnorePatterns anchored on
    // <rootDir>/node_modules lets Jest babel-transform the hoisted jsdom while this file loads
    super(config, context, require('jsdom'))
  }
}
