# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.4.0] - 2026-12-08

### Changed

- `KebabCase`, `SnakeCase` and `CamelCase` split an acronym from the next word, and `CamelCase` also splits on lowercase → uppercase changes, like `KebabCase` ([#52](https://github.com/AsheTM/npm-types/issues/52)):

  | Type | Before | Now |
  |------|--------|-----|
  | `KebabCase<'XMLHttpRequest'>` | `'xmlhttp-request'` | `'xml-http-request'` |
  | `SnakeCase<'APIKey'>` | `'apikey'` | `'api_key'` |
  | `CamelCase<'XMLHttpRequest'>` | `'xMLHttpRequest'` | `'xmlHttpRequest'` |
  | `CamelCase<'getHTTPResponse'>` | `'getHTTPResponse'` | `'getHttpResponse'` |
  | `CamelCase<'userID'>` | `'userID'` | `'userId'` |

## [1.3.3] - 2026-12-05

### Fixed

- `DeepPartial`, `DeepReadonly`, `DeepRequired` and `DeepMutable` keep `unknown` and `any` as they are. Before, `unknown` became `{}`, which rejects `null` and `undefined` ([#49](https://github.com/AsheTM/npm-types/issues/49)).

## [1.3.2] - 2026-12-03

### Fixed

- `Brand<T, Name>`: a branded type from a CommonJS project (`require`, `.d.cts`) now matches the same branded type from an ESM project. The brand key is a string (`__brand`) instead of a `unique symbol`, which each copy declared on its own. A `Brand` from 1.3.0 or 1.3.1 does not match one from 1.3.2 if both versions are installed ([#45](https://github.com/AsheTM/npm-types/issues/45)).
- `npm run build` works when the repository path has a space, and on Windows ([#46](https://github.com/AsheTM/npm-types/issues/46)).

## [1.3.1] - 2026-11-16

### Fixed

- CommonJS TypeScript projects (`module: node16`, or `nodenext` before TypeScript 5.8) can import the types: CommonJS declarations (`.d.cts`) for the `require` condition of `exports` ([#41](https://github.com/AsheTM/npm-types/issues/41)).

## [1.3.0] - 2026-11-13

### Added

- `LiteralUnion<T, Base>`, `Merge<A, B>`, `StrictOmit<T, K>` ([#33](https://github.com/AsheTM/npm-types/issues/33)).
- `OptionalKeys<T>`, `RequiredKeys<T>`, `Entries<T>` ([#34](https://github.com/AsheTM/npm-types/issues/34)).
- `Tuple<T, N>` (TypeScript 4.1+) ([#35](https://github.com/AsheTM/npm-types/issues/35)).
- CI on GitHub Actions: type checks and TypeScript 3.7 – latest compat on every PR ([#29](https://github.com/AsheTM/npm-types/issues/29)).
- README badges ([#31](https://github.com/AsheTM/npm-types/issues/31)).

## [1.2.0] - 2026-11-13

### Added

- `Paths<T>`, `PathValue<T, P>` (TypeScript 4.1+) ([#23](https://github.com/AsheTM/npm-types/issues/23)).
- `CamelCase<S>`, `KebabCase<S>`, `SnakeCase<S>` (TypeScript 4.1+) ([#24](https://github.com/AsheTM/npm-types/issues/24)).
- `typesVersions`: TypeScript 3.7 – 4.0 keeps the 1.1 types, TypeScript 4.1+ gets every type ([#22](https://github.com/AsheTM/npm-types/issues/22)).

## [1.1.0] - 2026-11-13

### Added

- `Prettify<T>`, `PartialBy<T, K>`, `RequiredBy<T, K>` ([#12](https://github.com/AsheTM/npm-types/issues/12)).
- `RequireAtLeastOne<T, K>`, `RequireExactlyOne<T, K>` ([#13](https://github.com/AsheTM/npm-types/issues/13)).
- `DeepRequired<T>`, `DeepMutable<T>` ([#14](https://github.com/AsheTM/npm-types/issues/14)).
- JSON types: `JsonPrimitive`, `JsonValue`, `JsonObject`, `JsonArray` ([#15](https://github.com/AsheTM/npm-types/issues/15)).
- `UnionToIntersection<U>`, `SplitKeys<T>` ([#16](https://github.com/AsheTM/npm-types/issues/16)).

## [1.0.0] - 2026-11-13

### Added

- Nullability types: `Nullable<T>`, `Maybe<T>` ([#3](https://github.com/AsheTM/npm-types/issues/3)).
- Array types: `NonEmptyArray<T>`, `ArrayItem<T>` ([#3](https://github.com/AsheTM/npm-types/issues/3)).
- Object types: `ValueOf<T>`, `KeysOfType<T, V>`, `Mutable<T>` ([#4](https://github.com/AsheTM/npm-types/issues/4)).
- Deep types: `DeepPartial<T>`, `DeepReadonly<T>` (arrays, tuples, `Map`, `Set`; built-in objects kept as they are) ([#5](https://github.com/AsheTM/npm-types/issues/5)).
- Branded types: `Brand<T, Name>` ([#4](https://github.com/AsheTM/npm-types/issues/4)).
- Types only, ESM, `"sideEffects": false`, no runtime dependencies; TypeScript 3.7 or later (optional peer dependency) ([#2](https://github.com/AsheTM/npm-types/issues/2)).
- MIT license ([#10](https://github.com/AsheTM/npm-types/issues/10)).
