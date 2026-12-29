# Combination Cabinet Register

A local finite-mathematics cabinet for choosing unordered subsets of distinct fictional specimens A through H. Inspect exact counts, the full lexicographic catalogue, selected index and complement. No random events or probabilities are involved.

![Original specimen drawer illustration](site/art/register.svg)

[Open the cabinet](https://brajesh31-dev.github.io/combination-cabinet-register/) · [Model](docs/MODEL.md) · [Sources](docs/PROVENANCE.md) · [Accessibility](docs/ACCESSIBILITY.md) · [Testing](docs/TESTING.md)

## Explore an exact selection
Select n distinct specimens from 2 through8, subset size k from zero through n, and a zero-based subset index. Every subset contains k distinct ordered labels in increasing alphabetic order; the *selection* itself is unordered. The full catalogue is sorted lexicographically by these canonical representations. The drawer shows every available specimen, labeling chosen and omitted tiles. The complement identifies omitted elements and its index within the lexicographic catalogue of (n−k)-subsets. Selection index always refers to the current catalogue, never an item sequence or probability.

| n | k | Index | Chosen | Count |
|---:|---:|---:|---|---:|
| 5 | 2 | 3 | A E | 10 |
| 8 | 4 | 69 | E F G H | 70 |
| 6 | 0 | 0 | Empty | 1 |
| 6 | 6 | 0 | A B C D E F | 1 |

Changing n clamps k to the valid range; changing n or k clamps the index if needed. Invalid typed values cannot apply and the applied drawer and catalogue remain. Apply adopts a distinct valid draft; Undo restores the previous applied selection and Reset returns to the initial drawer. Presets are draft-only until Apply. The full 70-subset maximum is manageable and complete; no arbitrary sampling.

## Exact model
The number of k-subsets of n distinct elements is C(n,k). The Pascal recurrence initializes row[0]=1 and for each step updates descending row entries by row[j]+=row[j−1]. This gives an exact integer count. Enumeration recursively extends an increasing prefix with each permissible next index, producing every subset once in lexicographic order. Complement is the set of indices not selected. In the complementary lexicographic catalogue, its index equals count−1−original index for these fixed-size subset lists. The independent test enumerates all bitmasks and explicitly sorts them to verify the actual implementation; complement-twice restores the original.

```mermaid
flowchart TD
 A[Draft n, k, index] --> B{Valid bounded integers?}
 B -- No --> C[Applied catalogue retained]
 B -- Yes --> D[Pascal count]
 B -- Yes --> E[Increasing-prefix enumeration]
 E --> F[Selected subset and complement]
 D --> G[Draft receipt]
 F --> G
 G --> H[Apply distinct snapshot]
 H --> I[Applied drawer and full catalogue]
 I --> J[Undo or reset]
```

## Run and verify
Serve static site directory over HTTP; runtime is dependency-free. Node24 npm test covers all n=2..8, k=0..n, 508 valid indexed subsets, independently generated bitmask lists, exact counts, complement rank and involution, invalid bounds, clamping and history. The hosted browser workflow verifies actual drawer labels, complete catalogue rows, numeric receipts, selected row, native keyboard/touch, narrow-screen layout and zero/full subset cases. These are intended gates until actual hosted evidence is recorded.

## Boundaries
Official NIST [Digital Library of Mathematical Functions §26.3](https://dlmf.nist.gov/26.3) provides binomial coefficient factual context. No tables, artwork, prose or code copied. Original examples and specimens are fictional. NASA Space Apps Create Your Own Challenge is broad educational inspiration only, not an entry, affiliation or official solution. No real data, probability models, betting, randomized selection, uploads, persistence, external runtime or audio.

See [security](SECURITY.md), [contributing](CONTRIBUTING.md), [support](SUPPORT.md) and [notice](NOTICE.md). Public source availability does not grant a distribution license.
