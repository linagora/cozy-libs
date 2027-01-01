# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

# [0.12.0](https://github.com/linagora/cozy-libs/compare/rsbuild-config-cozy-app@0.11.1...rsbuild-config-cozy-app@0.12.0) (2027-01-01)


### Bug Fixes

* **rsbuild-config-cozy-app:** Upgrade @rsbuild/plugin-stylus to 2.1.1 ([8f48b73](https://github.com/linagora/cozy-libs/commit/8f48b732275359c9d233f29309d5170bb735481d))
* **rsbuild-config-cozy-app:** Upgrade @rsbuild/plugin-svgr to 2.0.7 ([fa60118](https://github.com/linagora/cozy-libs/commit/fa6011871e068fa367bd291e752b9fd81559a56d))
* **rsbuild-config-cozy-app:** Upgrade to Rsdoctor 2.0.5 ([2093aa1](https://github.com/linagora/cozy-libs/commit/2093aa139109ea8f48af99b906e69d0bfb367fe9))


### Features

* **rsbuild-config-cozy-app:** Require @rsbuild/core 2.4.0 ([58d2470](https://github.com/linagora/cozy-libs/commit/58d2470de0bc60cf9248eb4e40177c9387e3f3e4))


### BREAKING CHANGES

* **rsbuild-config-cozy-app:** the @rsbuild/core peer dependency now starts at 2.4.0.
Apps must upgrade with `yarn up @rsbuild/core@^2.4.0` before upgrading
rsbuild-config-cozy-app.

Assisted-by: LLM





## [0.11.1](https://github.com/linagora/cozy-libs/compare/rsbuild-config-cozy-app@0.11.0...rsbuild-config-cozy-app@0.11.1) (2026-12-08)


### Bug Fixes

* **rsbuild-config-cozy-app:** Build each service as a single file ([4a2260f](https://github.com/linagora/cozy-libs/commit/4a2260fc1c51a91cb1a9d0b608822796cc0873b0))





# [0.11.0](https://github.com/linagora/cozy-libs/compare/rsbuild-config-cozy-app@0.10.1...rsbuild-config-cozy-app@0.11.0) (2026-12-01)


### Bug Fixes

* **rsbuild-config-cozy-app:** Upgrade @rsbuild/plugin-react to 2.1.1 ([1b69ade](https://github.com/linagora/cozy-libs/commit/1b69ade04dc9085a9308ba847422fbc8f3c97e30))
* **rsbuild-config-cozy-app:** Upgrade to Rsdoctor 2.0.4 ([f3eddbc](https://github.com/linagora/cozy-libs/commit/f3eddbce1e3467215f78b15550fe3e77a93254b2))


### Features

* **rsbuild-config-cozy-app:** Require @rsbuild/core 2.3.7 ([220a2ba](https://github.com/linagora/cozy-libs/commit/220a2bad6c390c921acd153fbf938db2ebfa633c))
* **rsbuild-config-cozy-app:** Upgrade rsbuild-plugin-ejs to 2.1.0 ([5379ce5](https://github.com/linagora/cozy-libs/commit/5379ce52621b70b65b0e0060b9c6462d202157a6))


### BREAKING CHANGES

* **rsbuild-config-cozy-app:** the @rsbuild/core peer dependency now starts at 2.3.7.
Apps must upgrade with `yarn up @rsbuild/core@^2.3.7` before upgrading
rsbuild-config-cozy-app.

Assisted-by: LLM





## [0.10.1](https://github.com/linagora/cozy-libs/compare/rsbuild-config-cozy-app@0.10.0...rsbuild-config-cozy-app@0.10.1) (2026-11-25)


### Bug Fixes

* Point each package to linagora/cozy-libs in its repository field ([b4e81eb](https://github.com/linagora/cozy-libs/commit/b4e81eb479c2a61263f9c41dade3d459cad28d4b))
* Point the homepage and bugs fields to linagora/cozy-libs ([5c377b8](https://github.com/linagora/cozy-libs/commit/5c377b838f838611fae3f6ba7fcc6b5e0773ba54))





# [0.10.0](https://github.com/cozy/cozy-libs/compare/rsbuild-config-cozy-app@0.9.0...rsbuild-config-cozy-app@0.10.0) (2026-10-26)

### Features

- **rsbuild-config-cozy-app:** Upgrade to Rsdoctor 2.0.1 ([8350f37](https://github.com/cozy/cozy-libs/commit/8350f370debe3ea10073e0c4887b86d8c895e875))

# [0.9.0](https://github.com/cozy/cozy-libs/compare/rsbuild-config-cozy-app@0.8.0...rsbuild-config-cozy-app@0.9.0) (2026-09-17)

### Features

- Do not force a cozy chunk ([ca807fa](https://github.com/cozy/cozy-libs/commit/ca807fa5645b75feaae23a8505e85aeb25fd8d88))
- Update to rsbuild 2.2.7 ([8bed013](https://github.com/cozy/cozy-libs/commit/8bed013304b7050240056338c0212ce5a45a3eb4))

### BREAKING CHANGES

- Update "@rsbuild/core": ">= 2.2.7" and add "core-js": ">= 3.50.0"

# [0.8.0](https://github.com/cozy/cozy-libs/compare/rsbuild-config-cozy-app@0.7.3...rsbuild-config-cozy-app@0.8.0) (2026-07-16)

### Features

- Watch @linagora/_ and twake-_ packages with rsbuild ([7db953d](https://github.com/cozy/cozy-libs/commit/7db953dd43ca6568271275b03fccad9acb1dfb7b))

## [0.7.3](https://github.com/cozy/cozy-libs/compare/rsbuild-config-cozy-app@0.7.2...rsbuild-config-cozy-app@0.7.3) (2026-07-15)

### Bug Fixes

- **rsbuild-config-cozy-app:** Use a 16-char hash for immutable assets ([da1c8bc](https://github.com/cozy/cozy-libs/commit/da1c8bcd9a48585eab24ca10c3bf4f558d544b68))

## [0.7.2](https://github.com/cozy/cozy-libs/compare/rsbuild-config-cozy-app@0.7.1...rsbuild-config-cozy-app@0.7.2) (2026-03-16)

**Note:** Version bump only for package rsbuild-config-cozy-app

## [0.7.1](https://github.com/cozy/cozy-libs/compare/rsbuild-config-cozy-app@0.7.0...rsbuild-config-cozy-app@0.7.1) (2026-02-05)

### Bug Fixes

- Fix rsbuild HMR ([a89d62c](https://github.com/cozy/cozy-libs/commit/a89d62c5fcca7cec8bc4339744fd20921535b1e8))

# [0.7.0](https://github.com/cozy/cozy-libs/compare/rsbuild-config-cozy-app@0.6.0...rsbuild-config-cozy-app@0.7.0) (2025-11-13)

### Features

- **rsbuild-config-cozy-app:** Enable polyfill of old API ([309f4ef](https://github.com/cozy/cozy-libs/commit/309f4efa7b5a5fdebdbe08b91028a6d7edf5c925))

# [0.6.0](https://github.com/cozy/cozy-libs/compare/rsbuild-config-cozy-app@0.5.0...rsbuild-config-cozy-app@0.6.0) (2025-09-08)

### Bug Fixes

- **rsbuild-config-cozy-app:** Watch cozy-\* packages when using rlink ([18f1f77](https://github.com/cozy/cozy-libs/commit/18f1f777103d6e8fe8e34db69ec9c0d9c3c4c94c))

### Features

- **rsbuild-config-cozy-app:** Update rsbuild dependencies ([dc053ad](https://github.com/cozy/cozy-libs/commit/dc053ad0b8f6f55fbb1d3f38af76fcb4b9b65001))

### BREAKING CHANGES

- **rsbuild-config-cozy-app:** You need to update `@rsbuild/core` >= 1.5.4

# [0.5.0](https://github.com/cozy/cozy-libs/compare/rsbuild-config-cozy-app@0.4.0...rsbuild-config-cozy-app@0.5.0) (2025-04-09)

### Features

- **rsbuild:** Add config for react-spring ([c13eab4](https://github.com/cozy/cozy-libs/commit/c13eab4b17934145db008d03b6531b85bb137879))

# [0.4.0](https://github.com/cozy/cozy-libs/compare/rsbuild-config-cozy-app@0.3.0...rsbuild-config-cozy-app@0.4.0) (2025-02-25)

### Features

- Display progressbar in dev mode ([490ed8e](https://github.com/cozy/cozy-libs/commit/490ed8e8de0a2197dedcf810e1606874ba1c8a0f))

# [0.3.0](https://github.com/cozy/cozy-libs/compare/rsbuild-config-cozy-app@0.2.1...rsbuild-config-cozy-app@0.3.0) (2025-02-11)

### Features

- Do not inject automatically static assets ([970ab0b](https://github.com/cozy/cozy-libs/commit/970ab0b0db465ef02b076d7bb83f4d33a7fefbc4))
- Import static images from cozy-ui and cozy-dataproxy-lib ([74da70a](https://github.com/cozy/cozy-libs/commit/74da70acda608c537f0970e70c80c86839dc438d))
- Import svg as React components with rsbuild ([aee3496](https://github.com/cozy/cozy-libs/commit/aee3496e75ae606daa7f0ddd6b93d2ffe9de4aea))

## [0.2.1](https://github.com/cozy/cozy-libs/compare/rsbuild-config-cozy-app@0.2.0...rsbuild-config-cozy-app@0.2.1) (2025-01-29)

### Bug Fixes

- Declare assetPrefixes for dev mode in shared Rsbuild configuration ([ed8a3e5](https://github.com/cozy/cozy-libs/commit/ed8a3e50dfa8b26d6af6cb8b7d09ef0944b15888))

# [0.2.0](https://github.com/cozy/cozy-libs/compare/rsbuild-config-cozy-app@0.1.2...rsbuild-config-cozy-app@0.2.0) (2025-01-15)

### Bug Fixes

- Disable `fastRefresh` in shared Rsbuild configuration ([e51382e](https://github.com/cozy/cozy-libs/commit/e51382e331e4256387f5ff0b485cba1122dfd8a3))

### Features

- Enable HMR on shared Rsbuild configuration ([160705b](https://github.com/cozy/cozy-libs/commit/160705b24d6e4ab8b6eccd3047dacaaae9cf7bc0))

## [0.1.2](https://github.com/cozy/cozy-libs/compare/rsbuild-config-cozy-app@0.1.1...rsbuild-config-cozy-app@0.1.2) (2024-11-29)

**Note:** Version bump only for package rsbuild-config-cozy-app

## [0.1.1](https://github.com/cozy/cozy-libs/compare/rsbuild-config-cozy-app@0.1.0...rsbuild-config-cozy-app@0.1.1) (2024-11-29)

### Bug Fixes

- Export all files inside package ([56618c5](https://github.com/cozy/cozy-libs/commit/56618c5308cb6b83226f5cc1e68897a3216ea562))

# 0.1.0 (2024-11-29)

### Features

- Add a shared Rsbuild configuration to build cozy application ([16be084](https://github.com/cozy/cozy-libs/commit/16be0844a8f9e10f626778c1fd4b3962a155545a))
