import { Kind, Type, Union } from '..'

/**
 * `_$keys` is a type-level function that returns the keys of an object as a tuple.
 *
 * @template T - The object to extract keys from.
 *
 * @example
 * ```ts
 * type T0 = Object._$keys<{ a: 1; b: 2 }> // ['a', 'b']
 * ```
 */
export type _$keys<T extends Record<string, unknown>> = Union._$toList<keyof T>

/**
 * `Keys` is a type-level function that returns the keys of an object as a tuple.
 *
 * @example
 * ```ts
 * type T0 = $<Object.Keys, { a: 1; b: 2 }> // ['a', 'b']
 * ```
 */
export interface Keys extends Kind.Kind {
  f(x: Type._$cast<this[Kind._], Record<string, unknown>>): _$keys<typeof x>
}
