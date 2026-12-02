import { Kind, NaturalNumber, Type } from '..'

/**
 * `_$sum` is a type-level function that returns the sum of a list of natural numbers.
 *
 * @template T - The list of natural numbers.
 *
 * @example
 * ```ts
 * type T0 = List._$sum<[1, 2, 3]> // 6
 * ```
 */
export type _$sum<
  T extends number[],
  Acc extends number = 0
> = T extends [infer Head extends number, ...infer Tail extends number[]]
  ? _$sum<Tail, NaturalNumber._$add<Acc, Head>>
  : Acc

/**
 * `Sum` is a type-level function that returns the sum of a list of natural numbers.
 *
 * @example
 * ```ts
 * type T0 = $<List.Sum, [1, 2, 3]> // 6
 * ```
 */
export interface Sum extends Kind.Kind {
  f(x: Type._$cast<this[Kind._], number[]>): _$sum<typeof x>
}
