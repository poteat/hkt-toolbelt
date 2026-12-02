import { Kind, Number as Num, Type } from '..'

/**
 * `_$max` is a type-level function that returns the maximum number in a list.
 *
 * @template T - The list of numbers.
 *
 * @example
 * ```ts
 * type T0 = List._$max<[1, 3, 2]> // 3
 * ```
 */
export type _$max<
  T extends number[],
  Acc extends number = never
> = T extends [infer Head extends number, ...infer Tail extends number[]]
  ? [Acc] extends [never]
    ? _$max<Tail, Head>
    : Num._$compare<Head, Acc> extends 1
      ? _$max<Tail, Head>
      : _$max<Tail, Acc>
  : Acc

/**
 * `Max` is a type-level function that returns the maximum number in a list.
 *
 * @example
 * ```ts
 * type T0 = $<List.Max, [1, 3, 2]> // 3
 * ```
 */
export interface Max extends Kind.Kind {
  f(x: Type._$cast<this[Kind._], number[]>): _$max<typeof x>
}
