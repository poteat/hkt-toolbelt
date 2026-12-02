import { Kind, NaturalNumber, Type } from '..'

/**
 * `_$product` is a type-level function that returns the product of a list of natural numbers.
 *
 * @template T - The list of natural numbers.
 *
 * @example
 * ```ts
 * type T0 = List._$product<[2, 3, 4]> // 24
 * ```
 */
export type _$product<
  T extends number[],
  Acc extends number = 1
> = T extends [infer Head extends number, ...infer Tail extends number[]]
  ? _$product<Tail, NaturalNumber._$multiply<Acc, Head>>
  : Acc

/**
 * `Product` is a type-level function that returns the product of a list of natural numbers.
 *
 * @example
 * ```ts
 * type T0 = $<List.Product, [2, 3, 4]> // 24
 * ```
 */
export interface Product extends Kind.Kind {
  f(x: Type._$cast<this[Kind._], number[]>): _$product<typeof x>
}
