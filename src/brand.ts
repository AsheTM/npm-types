/**
 * `T` tagged with a `Name`, so two types with the same shape can't be mixed up.
 * A branded value is still a `T`; a plain `T` must be cast to get the brand.
 *
 * The brand is a type-only `__brand` key: it does not exist at runtime. A string key (not a `unique symbol`)
 * keeps the ESM and CommonJS copies of this type the same.
 *
 * @example
 * ```ts
 * type UserId = Brand<string, 'UserId'>;
 * type OrderId = Brand<string, 'OrderId'>;
 *
 * const userId = 'u-1' as UserId;
 * const text: string = userId; // allowed
 * const orderId: OrderId = userId; // error
 * const other: UserId = 'u-2'; // error
 * ```
 */
export type Brand<T, Name extends string> = T & { readonly __brand: Name };
