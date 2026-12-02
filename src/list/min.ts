import { Kind, Number as Num, Type } from '..'

/**
 * `_$min` is a type-level function that returns the minimum number in a list.
 *
 * @template T - The list of numbers.
 *
 * @example
 * ```ts
 * type T0 = List._$min<[3, 1, 2]> // 1
 * ```
 */
export type _$min<
  T extends number[],
  Acc extends number = never
> = T extends [infer Head extends number, ...infer Tail extends number[]]
  ? [Acc] extends [never]
    ? _$min<Tail, Head>
    : Num._$compare<Head, Acc> extends -1
      ? _$min<Tail, Head>
      : _$min<Tail, Acc>
  : Acc

/**
 * `Min` is a type-level function that returns the minimum number in a list.
 *
 * @example
 * ```ts
 * type T0 = $<List.Min, [3, 1, 2]> // 1
 * ```
 */
export interface Min extends Kind.Kind {
  f(x: Type._$cast<this[Kind._], number[]>): _$min<typeof x>
}
