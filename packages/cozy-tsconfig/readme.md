<h1 align="center"><a href="https://cozy.io/"><img alt="Cozy" src="https://cozy.io/fr/images/cozy-logo-name-horizontal-blue.svg"></a>&nbsp;TypeScript Configuration</h1>

<p align="center">
  <a href="https://www.npmjs.com/package/cozy-tsconfig" target="_blank"><img alt="npm" src="https://img.shields.io/npm/v/cozy-tsconfig"></a>
  <a href="https://github.com/cozy/cozy-libs/blob/feat--Add-cozy-tsconfig-lib/LICENSE"><img alt="GitHub" src="https://img.shields.io/github/license/cozy/cozy-libs"></a>
</p>

> Shared [TypeScript config](https://www.typescriptlang.org/docs/handbook/tsconfig-json.html) for Cozy projects.

## 🖥️ Install

```sh
yarn add --dev cozy-tsconfig
```

*This config requires TypeScript 5.6 or later*

## 📦 What's included by default

- \[x] `strict` mode is enabled.
- \[x] Only emit declaration files, no transpiling, you need Babel or another transpiler to do that.
- \[x] JavaScript files are not ignored, meaning automatic declaration files *will* be emitted for them.
- \[x] `jsx` is supported. It is set to `react-jsx`, the automatic runtime, and to `react` in the library preset.
- \[x] Imports made for their side effect, such as `import './index.styl'`, are not checked: the bundler resolves them.

## 🚀 Usage

The package provides three configurations:

| Extends                 | For                                        | Paths it sets                                                                 |
| ----------------------- | ------------------------------------------ | ----------------------------------------------------------------------------- |
| `cozy-tsconfig/app`     | an application compiled by a bundler       | `@/*` is `src/*`, `node_modules` and `build` are excluded                     |
| `cozy-tsconfig/library` | a library that emits its declaration files | `src` is included, declarations go from `src` (`rootDir`) to `dist`           |
| `cozy-tsconfig`         | anything else                              | none, only the compiler options: provide `include` and the directories yourself |

The presets write their paths with `${configDir}`, the directory of the project that extends them, so your `tsconfig.json` does not repeat them.

### An application

Create a `tsconfig.json` file in the root of your project:

```json
{
  "extends": "cozy-tsconfig/app"
}
```

TypeScript only checks the types and emits nothing, the bundler compiles the code. Rsbuild reads the `@/*` alias from this file.<br/>

`jsx` is set to `react-jsx`, the automatic runtime. Its types come with `@types/react` 16.14 or later: with an older version, every TSX file gets the error `TS7016` on `react/jsx-runtime`. Upgrade `@types/react`, or go back to the classic runtime if your bundler compiles with it:

```json
{
  "extends": "cozy-tsconfig/app",
  "compilerOptions": {
    "jsx": "react"
  }
}
```

Playwright reads `paths` from your `tsconfig.json` as well, but it does not replace `${configDir}` (checked with Playwright 1.64). With the preset alone, a spec that reaches a module imported through `@/*` fails with `Cannot find module` and its tests are not listed. If your application has Playwright specs, write the alias in your own `tsconfig.json`:

```json
{
  "extends": "cozy-tsconfig/app",
  "compilerOptions": {
    "paths": {
      "@/*": ["./src/*"]
    }
  }
}
```

`paths` is replaced as a whole when you define it. To add an alias, repeat the one of the preset:

```json
{
  "extends": "cozy-tsconfig/app",
  "compilerOptions": {
    "paths": {
      "@/*": ["./src/*"],
      "@/test/*": ["./test/*"]
    }
  }
}
```

You can then check your codebase in your CI/CD pipeline:

```json
{
  "scripts": {
    "typecheck": "yarn tsc"
  }
}
```

### A library

Create a `tsconfig.json` file in the root of your project:

```json
{
  "extends": "cozy-tsconfig/library"
}
```

The files of `src` are checked and their declaration files are emitted to `dist`. `jsx` is set to `react`, the classic runtime, which is what Babel compiles with `babel-preset-cozy-app`.<br/>

You can use the following scripts to build your project and your declarations in sequence:

```json
{
  "scripts": {
    "build": "yarn build:js && yarn build:types",
    "build:js": "babel ./src -d ./dist",
    "build:types": "yarn tsc"
  }
}
```

As mentionned earlier, TypeScript will not transpile your code, so you need to use another tool to do that. In this example, we used Babel to transpile our code.<br/>

Do not forget to update your `package.json` accordingly. You need to point to the `dist` directory for the `main` field, and to the `dist/index.d.ts` file for the `types` field.

```json
{
  "name": "my-cozy-package",
  "version": "1.0.0",
  "main": "dist/index.js",
  "types": "dist/index.d.ts"
}
```

### A library that also typechecks its tests

The test files are not part of the public API of your library: they must be typechecked, but must not get declaration files. Use two files.<br/>

`tsconfig.json`, read by your IDE, includes the tests. They are outside `src`, so `rootDir` moves to the root of the project:

```json
{
  "extends": "cozy-tsconfig/library",
  "include": ["src/**/*", "tests"],
  "compilerOptions": {
    "rootDir": ".",
    "types": ["jest"]
  }
}
```

`tsconfig-build.json` emits the declaration files, for `src` only and without the test files:

```json
{
  "extends": "./tsconfig.json",
  "include": ["src/**/*"],
  "exclude": [
    "**/*.spec.js",
    "**/*.spec.jsx",
    "**/*.spec.ts",
    "**/*.spec.tsx",
    "**/*.test.js",
    "**/*.test.jsx",
    "**/*.test.ts",
    "**/*.test.tsx"
  ],
  "compilerOptions": {
    "rootDir": "./src"
  }
}
```

The build script then uses this file: `"build:types": "yarn tsc -p tsconfig-build.json"`.

### Overriding the configuration

If the provided configuration file don't exactly fit your needs, you can override it.<br/>

For example, if you want to disable strict mode, you can do:

```json
{
  "extends": "cozy-tsconfig/library",
  "compilerOptions": {
    "strict": false
  }
}
```

Please refer to the [TypeScript documentation](https://www.typescriptlang.org/docs/handbook/tsconfig-json.html) for more information.

### Global types

TypeScript 6 and later no longer include every `@types` package of `node_modules`. List the ones whose globals you use, for instance the test globals:

```json
{
  "extends": "cozy-tsconfig/app",
  "compilerOptions": {
    "types": ["jest", "node"]
  }
}
```

## 💡 Recommendations

- Keep [eslint-config-cozy-app](https://github.com/cozy/cozy-libs/blob/master/packages/eslint-config-cozy-app/README.md) as up-to-date as possible. While it's not a direct dependency of this package, it's recommended to use it to keep your codebase consistent with the rest of the Cozy ecosystem. It will add a lot of TypeScript checks to your codebase that aren't handled by TypeScript itself.

- Don't hesitate to start adding TypeScript files to a 100% JavaScript project. It's a great way to start using TypeScript without having to rewrite everything at once. You can also start by adding TypeScript files to your tests, as they are not part of the public API of your library and won't be transpiled.

- If you struggle with typings errors, you can use the `@ts-expect-error`, `@ts-ignore` or even `@ts-nocheck` directives to ignore them on a line/file basis. Please refer to the [TypeScript documentation](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-3-9.html#-ts-expect-error-comments) for more information. Alternatively, you can use the `@ts-check` directive to enable typechecking for a file, and disable it for the rest of the project by adding `"checkJs": false` to your `tsconfig.json` file. Ultimately, try to fix the errors, as they are there for a reason, but practically, each project will have its own needs so it's up to you to decide what's best for it.

- For pure TypeScript files, it is recommended to fix every type error and stick to strict mode, otherwise it defeats the purpose of using TypeScript in the first place.

## 📝 License

Copyright © 2023 [Cozy.io](https://cozy.io/).<br/>

This project is [MIT](https://github.com/cozy/cozy-libs/blob/feat--Add-cozy-tsconfig-lib/packages/cozy-tsconfig/readme.md) licensed.
