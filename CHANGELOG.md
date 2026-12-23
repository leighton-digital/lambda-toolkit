# [1.6.0](https://github.com/leighton-digital/lambda-toolkit/compare/v1.5.0...v1.6.0) (2026-12-23)

### Bug Fixes

* **avs-2391:** fix linting ([df1f6ee](https://github.com/leighton-digital/lambda-toolkit/commit/df1f6eec4720081324a4173933d1e8b7a0954866))
* **avs-2391:** upgrade dependencies, fix md broken links ([d81312d](https://github.com/leighton-digital/lambda-toolkit/commit/d81312d733994fb71aeb087a45b09bc6b1bab5d2))

### Features

* upgrade dependencies ([cdab46d](https://github.com/leighton-digital/lambda-toolkit/commit/cdab46da4d360f249c480d89ca60af634401e343))

# [1.5.0](https://github.com/leighton-digital/lambda-toolkit/compare/v1.4.1...v1.5.0) (2026-09-10)


### Bug Fixes

* **types:** snapshot require.cache before require to avoid flaky test ([ac5e9f1](https://github.com/leighton-digital/lambda-toolkit/commit/ac5e9f14bc42dc7ec6034f760bec9bb3297a326f))


### Features

* **types:** add sub-path entrypoints for types and update documentation ([13b9c62](https://github.com/leighton-digital/lambda-toolkit/commit/13b9c623a4a083d32a1122758f7942ffe9174b1f))

## [1.4.1](https://github.com/leighton-digital/lambda-toolkit/compare/v1.4.0...v1.4.1) (2026-03-18)

# [1.4.0](https://github.com/leighton-digital/lambda-toolkit/compare/v1.3.1...v1.4.0) (2026-03-05)


### Features

* change peer dependencies for midy ([d7b591c](https://github.com/leighton-digital/lambda-toolkit/commit/d7b591c41a26a4ba6e1ea952ffd3a9a3a10eebb6))

## [1.3.1](https://github.com/leighton-digital/lambda-toolkit/compare/v1.3.0...v1.3.1) (2026-02-16)

# [1.3.0](https://github.com/leighton-digital/lambda-toolkit/compare/v1.2.2...v1.3.0) (2026-02-16)


### Bug Fixes

* add ignore dep for commit analyzer in knip config ([c87d271](https://github.com/leighton-digital/lambda-toolkit/commit/c87d2716dde7fb4ecf73c1b8c1f93c31e7c4ebe8))
* add missing dependency ([af878cf](https://github.com/leighton-digital/lambda-toolkit/commit/af878cf02ae625be039031b919e7e7fc928f9f3a))
* add missing dependency conventional-changelog-conventionalcommits ([d595f76](https://github.com/leighton-digital/lambda-toolkit/commit/d595f76b621cf9010991d1babaf98cf4d4d81071))


### Features

* make dependabot commit with bumpable commit messages ([13f02d5](https://github.com/leighton-digital/lambda-toolkit/commit/13f02d5118d6c9768a2de874d8938949014ed943))
* undo changes to dependabot yml ([5579959](https://github.com/leighton-digital/lambda-toolkit/commit/5579959228205c6bd7d61ef368cb823105fc2697))

# [1.2.0](https://github.com/leighton-digital/lambda-toolkit/compare/v1.1.3...v1.2.0) (2025-12-15)


### Bug Fixes

* add missing dependency for semantic-release ([69109ef](https://github.com/leighton-digital/lambda-toolkit/commit/69109ef784b2a1a4f936b9f32c0d80cd4656bd79))
* move @types/aws-lambda and @types/http-errors to dependencies ([13c93fe](https://github.com/leighton-digital/lambda-toolkit/commit/13c93fe072c2184af8285411e27b589f2ce90c77))
* update @types/aws-lambda to peer dependency version 8.10.159 ([104af7e](https://github.com/leighton-digital/lambda-toolkit/commit/104af7ec13edf97afaa3710175701644ca053491))
* update dependencies and improve documentation in README and index files ([9ac856c](https://github.com/leighton-digital/lambda-toolkit/commit/9ac856cef10e6fb119d7c77303111ec5b00701c6))
* update zod and aws-lambda types to peer dependencies ([5c1be6c](https://github.com/leighton-digital/lambda-toolkit/commit/5c1be6cec6bf9338d4f899a392582938c5ea81c3))


### Features

* add knip to find unused dependencies ([0f93112](https://github.com/leighton-digital/lambda-toolkit/commit/0f931124a31389e061a4cd14fd3067c3b6401636))
* change ./SECURITY.md to remove email address ([9810542](https://github.com/leighton-digital/lambda-toolkit/commit/981054201735689bf2a7c78800b1ddbd80bdbb79))
* ensure knip only checks for unused dependencies ([fd2d56a](https://github.com/leighton-digital/lambda-toolkit/commit/fd2d56acf9b752e2de87119330cc71e94dbb83f0))
* improve workflow efficiency ([94f75f1](https://github.com/leighton-digital/lambda-toolkit/commit/94f75f10f485a6548f61450d1a48b6ca08872a98))
* update dependabot configuration ([ddc8303](https://github.com/leighton-digital/lambda-toolkit/commit/ddc8303dfdbbb71e10ace1febca327b53f8f72ce))

## [1.1.3](https://github.com/leighton-digital/lambda-toolkit/compare/v1.1.2...v1.1.3) (2025-10-29)


### Bug Fixes

* adds esm export ([cdeae87](https://github.com/leighton-digital/lambda-toolkit/commit/cdeae876d26bb1d5542d24cddd7a4065277c698b))
* update main and types paths in package.json ([6108b51](https://github.com/leighton-digital/lambda-toolkit/commit/6108b51d0becdf3372213ce84227855bf297f4bb))

## [1.1.2](https://github.com/leighton-digital/lambda-toolkit/compare/v1.1.1...v1.1.2) (2025-10-22)


### Bug Fixes

* downgrade aws-lambda-powertools and middy dependencies to compatible versions ([c37f828](https://github.com/leighton-digital/lambda-toolkit/commit/c37f828b634ed96875797aa121f32b4cc9ac9351))
* unpins peer dependencies, moves middy to peer dependency, sets powertools to same versions ([6477624](https://github.com/leighton-digital/lambda-toolkit/commit/647762471c0c5c00703fbc7ca72345a318834fe8))
* update installation and testing instructions to use pnpm ([2fd73f1](https://github.com/leighton-digital/lambda-toolkit/commit/2fd73f1b82d233d3988b028e867dd22c0d31573f))

## [1.1.1](https://github.com/leighton-digital/lambda-toolkit/compare/v1.1.0...v1.1.1) (2025-10-21)


### Bug Fixes

* added types and errors as exports in the main index file ([03a6dd0](https://github.com/leighton-digital/lambda-toolkit/commit/03a6dd03f4309ff21b441a2a65b38de0c8b28f90))
* added types and errors as exports in the main index file ([2d34d4e](https://github.com/leighton-digital/lambda-toolkit/commit/2d34d4e597fcb302d0b7c1618e6083e07bc3b331))
* fixing the main deployment and docusaurus package versions ([5b876d5](https://github.com/leighton-digital/lambda-toolkit/commit/5b876d5cfa9bb6dd62fb11a861a83071b5ab991e))

# [1.1.0](https://github.com/leighton-digital/lambda-toolkit/compare/v1.0.0...v1.1.0) (2025-10-10)


### Bug Fixes

* correct the logo url ([044fd7e](https://github.com/leighton-digital/lambda-toolkit/commit/044fd7e29bb560b5f759aa92dc32b17c68d4773f))


### Features

* clean up documentation images and menus ([be7ee32](https://github.com/leighton-digital/lambda-toolkit/commit/be7ee32c5d08c031624e4b33933b62bbc0798031))

# 1.0.1 (2025-10-10)


### Features

* initial commit ([c01e62e](https://github.com/leighton-digital/lambda-toolkit/commit/c01e62e4187fe9062006a1bf464004e6eb9bcd32))
