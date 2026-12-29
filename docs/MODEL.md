# Deterministic subset model

n is an integer2–8, k integer0–n, index integer0..C(n,k)−1. A tile is a distinct index0..n−1 with display letter A..H. A selection is an unordered set represented by an increasing index array. The recursive enumerator walks candidate next elements in ascending order while leaving enough unused larger indices to complete k. Empty prefix is returned once for k=0. Full set occurs once for k=n.

Count uses Pascal recurrence on a one-dimensional array; for each n step, iterate j descending so the previous row's values are not overwritten too early. The independently generated bitmask oracle does not use the production enumeration or Pascal. It enumerates every binary mask, filters by population k and sorts lexicographically. All counts and index operations are exact bounded integers.

Complement includes every available index not chosen. The complement index is looked up in a separately enumerated n−k catalogue. Its reverse-index invariant is additionally checked against the independent oracle, and complement twice returns the original subset. No probability, sample weighting or random selection.

Draft n changes clamp k and then index. Draft k changes clamp index when k is valid; invalid k or index typed directly blocks Apply. Valid distinct snapshots enter bounded history32; Undo restores prior snapshot and draft; Reset clears all. The drawer, complete table and complement receipt are derived only from applied state, except separate draft drawer and receipt.
