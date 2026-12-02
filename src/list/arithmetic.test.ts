import { $, List, Test } from '..'

type Arithmetic_Spec = [
  Test.Expect<$<List.Max, [1, 3, 2]>, 3>,
  Test.Expect<$<List.Max, []>, never>,
  Test.Expect<$<List.Min, [3, 1, 2]>, 1>,
  Test.Expect<$<List.Min, []>, never>,
  Test.Expect<$<List.Sum, [1, 2, 3, 4]>, 10>,
  Test.Expect<$<List.Sum, []>, 0>,
  Test.Expect<$<List.Product, [2, 3, 4]>, 24>,
  Test.Expect<$<List.Product, []>, 1>
]
