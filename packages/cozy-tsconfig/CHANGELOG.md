# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

# [3.0.0](https://github.com/linagora/cozy-libs/compare/cozy-tsconfig@2.0.2...cozy-tsconfig@3.0.0) (2026-12-16)


### Features

* **cozy-tsconfig:** Add the library and app presets ([463e54e](https://github.com/linagora/cozy-libs/commit/463e54eadb3a7933129141d7688f0fe7d9f8baad))
* **cozy-tsconfig:** Do not check side-effect imports ([45e994e](https://github.com/linagora/cozy-libs/commit/45e994e39739656a25035785c63b71aa022ea149))
* **cozy-tsconfig:** Use the automatic JSX runtime ([88d07a8](https://github.com/linagora/cozy-libs/commit/88d07a89aef58c6732ed5306af12ffc3cf40079b))


### BREAKING CHANGES

* **cozy-tsconfig:** the base config sets `jsx` to `react-jsx`. It
needs the types of `react/jsx-runtime`, which `@types/react` 16.9
does not have. A project compiled with the classic runtime extends
`cozy-tsconfig/library` or sets `jsx` to `react`.

Assisted-by: LLM
* **cozy-tsconfig:** cozy-tsconfig requires TypeScript 5.6 or later, the
first version that knows `noUncheckedSideEffectImports`. An older
version stops on the unknown option.

Assisted-by: LLM





## [2.0.2](https://github.com/linagora/cozy-libs/compare/cozy-tsconfig@2.0.1...cozy-tsconfig@2.0.2) (2026-11-25)


### Bug Fixes

* Point each package to linagora/cozy-libs in its repository field ([b4e81eb](https://github.com/linagora/cozy-libs/commit/b4e81eb479c2a61263f9c41dade3d459cad28d4b))
* Point the homepage and bugs fields to linagora/cozy-libs ([5c377b8](https://github.com/linagora/cozy-libs/commit/5c377b838f838611fae3f6ba7fcc6b5e0773ba54))





## [2.0.1](https://github.com/cozy/cozy-libs/compare/cozy-tsconfig@2.0.0...cozy-tsconfig@2.0.1) (2026-11-23)

**Note:** Version bump only for package cozy-tsconfig





# [2.0.0](https://github.com/cozy/cozy-libs/compare/cozy-tsconfig@1.9.0...cozy-tsconfig@2.0.0) (2026-04-09)

### Features

- **cozy-tsconfig:** Remove declarationDir and outDir ([84c7ffc](https://github.com/cozy/cozy-libs/commit/84c7ffcba2ae30a7e705319f1f2ba8fbd0179d00))

### BREAKING CHANGES

- **cozy-tsconfig:** You must define `declarationDir` and `outDir` in `compilerOptions` manually

# [1.9.0](https://github.com/cozy/cozy-libs/compare/cozy-tsconfig@1.8.1...cozy-tsconfig@1.9.0) (2026-04-09)

### Features

- Update tsconfig to avoid deprecation warning ([b1184f8](https://github.com/cozy/cozy-libs/commit/b1184f881b086a790ffe1f0b92b8111e4e0dc347))

## 1.8.1 (2024-11-06)

### Bug Fixes

- Rename cozy-dataproxy to cozy-dataproxy-lib ([635d421](https://github.com/cozy/cozy-libs/commit/635d421045fc0374ca88cd68ec4941c95c40a0dd))

# 1.8.0 (2024-11-06)

### Features

- Upgrade cozy-client and cozy-pouch-link ([67f5241](https://github.com/cozy/cozy-libs/commit/67f5241754e0472a991dad3e5fafd0b1c5edb9c6)), closes [cozy/cozy-client#1553](https://github.com/cozy/cozy-client/issues/1553) [cozy/cozy-client#1556](https://github.com/cozy/cozy-client/issues/1556)

# 1.7.0 (2024-11-06)

### Features

- **cozy-devtools:** Remove logs and use hook to get `client` ([df87cf5](https://github.com/cozy/cozy-libs/commit/df87cf500edacae42c55c4bbf710fa2e55ea8ba3))

# 1.6.0 (2024-11-06)

### Features

- **cozy-devtools:** Add first version to test providers ([5689640](https://github.com/cozy/cozy-libs/commit/568964008bb657dfaf8038ac2d9fa3dca8d3eb1c))

## 1.5.1 (2024-11-05)

**Note:** Version bump only for package cozy-tsconfig

# 1.5.0 (2024-10-30)

### Features

- Update deps for cozy-viewer ([b2e103a](https://github.com/cozy/cozy-libs/commit/b2e103a1280182881ae1133860c0a09650271920))

# 1.4.0 (2024-10-30)

### Features

- Download file on mobile viewer on press ([3c38062](https://github.com/cozy/cozy-libs/commit/3c38062e2c83d5b8f7d0065323c18d45b5ce9564))

# 1.3.0 (2024-10-25)

### Features

- **Viewer:** Replace Encrypted provider by cozy-ui one ([aa81d02](https://github.com/cozy/cozy-libs/commit/aa81d02f0a70de8044f704cbd895b1d54c9f38b8))

## 1.2.2 (2024-10-23)

**Note:** Version bump only for package cozy-tsconfig

## 1.2.1 (2024-10-16)

**Note:** Version bump only for package cozy-tsconfig

# [1.2.0](https://github.com/cozy/cozy-libs/compare/cozy-tsconfig@1.1.0...cozy-tsconfig@1.2.0) (2023-02-21)

### Features

- **cozy-tsconfig:** Add `dist` as default outDir/declarationDir ([03a11d5](https://github.com/cozy/cozy-libs/commit/03a11d578465132f40ca771e92235f3770cc1f2f))

# 1.1.0 (2023-02-20)

### Features

- Add cozy-tsconfig lib ([f9107ef](https://github.com/cozy/cozy-libs/commit/f9107efdfb3933a52146377806f72ad47c9fadc3))
