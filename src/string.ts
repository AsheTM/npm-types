// TypeScript 4.1+ only (template literal types): not exported from `legacy.ts`.
// One recursion step per character, so TypeScript 4.1–4.4 handles strings of about 40 characters.

type Delimiter = '_' | '-' | ' ';

// What came before the current character
type State = 'start' | 'lower' | 'upper' | 'delimiter';

// A lowercase letter, a digit or any other character that has no uppercase
type IsLower<C extends string> = C extends Lowercase<C> ? true : false;

// A lowercase letter (not a digit): the next word starts at the capital before it (`XMLHttp` → `xml-http`)
type NextIsLowerLetter<Rest extends string> = Rest extends `${infer N}${string}`
  ? N extends Uppercase<N>
    ? false
    : true
  : false;

// A new word starts after a delimiter, on a lowercase → uppercase change, or at the last capital of an acronym
type StartsWord<C extends string, Before extends State, Rest extends string> = Before extends 'delimiter'
  ? true
  : IsLower<C> extends true
    ? false
    : Before extends 'lower'
      ? true
      : Before extends 'upper'
        ? NextIsLowerLetter<Rest>
        : false;

// The output for one character. An empty `Separator` means camelCase: a new word starts with a capital.
type Piece<C extends string, Before extends State, Rest extends string, Separator extends string> = C extends Delimiter
  ? ''
  : StartsWord<C, Before, Rest> extends true
    ? Separator extends ''
      ? Uppercase<C>
      : `${Separator}${Lowercase<C>}`
    : Lowercase<C>;

type NextState<C extends string, Before extends State> = C extends Delimiter
  ? Before extends 'start'
    ? 'start'
    : 'delimiter'
  : IsLower<C> extends true
    ? 'lower'
    : 'upper';

type Separate<S extends string, Separator extends string, Result extends string = '', Before extends State = 'start'> =
  S extends `${infer C}${infer Rest}`
    ? Separate<Rest, Separator, `${Result}${Piece<C, Before, Rest, Separator>}`, NextState<C, Before>>
    : Result;

/**
 * `S` in kebab-case. Words are split on `_`, `-`, spaces, lowercase → uppercase changes and before the
 * last capital of an acronym (`XMLHttp`).
 * `string` stays `string`.
 *
 * Needs TypeScript 4.1+ (about 40 characters on TypeScript 4.1–4.4).
 *
 * @example
 * ```ts
 * type A = KebabCase<'userId'>; // 'user-id'
 * type B = KebabCase<'USER_ID'>; // 'user-id'
 * type C = KebabCase<'UserID'>; // 'user-id'
 * type D = KebabCase<'XMLHttpRequest'>; // 'xml-http-request'
 * ```
 */
export type KebabCase<S extends string> = string extends S ? string : Separate<S, '-'>;

/**
 * `S` in snake_case. Words are split on `_`, `-`, spaces, lowercase → uppercase changes and before the
 * last capital of an acronym (`XMLHttp`).
 * `string` stays `string`.
 *
 * Needs TypeScript 4.1+ (about 40 characters on TypeScript 4.1–4.4).
 *
 * @example
 * ```ts
 * type A = SnakeCase<'userId'>; // 'user_id'
 * type B = SnakeCase<'user-name id'>; // 'user_name_id'
 * ```
 */
export type SnakeCase<S extends string> = string extends S ? string : Separate<S, '_'>;

/**
 * `S` in camelCase. Words are split like `KebabCase`, then lowercased and joined, with an uppercase first
 * letter from the second word.
 * `string` stays `string`.
 *
 * Needs TypeScript 4.1+ (about 40 characters on TypeScript 4.1–4.4).
 *
 * @example
 * ```ts
 * type A = CamelCase<'user_id'>; // 'userId'
 * type B = CamelCase<'USER_ID'>; // 'userId'
 * type C = CamelCase<'user-name id'>; // 'userNameId'
 * type D = CamelCase<'getHTTPResponse'>; // 'getHttpResponse'
 * ```
 */
export type CamelCase<S extends string> = string extends S ? string : Separate<S, ''>;
