# K00. The thesis on one page

**In plain words.** Any filter that smooths a price series in real time has to lag behind it, because it can only use past data. For a given amount of smoothing there is a minimum possible lag: a floor ("the wall"). The thesis works out that floor from classical math and measures how far real trading filters, mainly the Hull Moving Average (HMA), sit above it. Lag above the floor is wasted: delay that buys no extra smoothing.

**Two halves**
1. Expository: rebuild the classical theory (Paley-Wiener, the Bode gain-phase relation, minimum-phase / all-pass factorization, Hardy spaces) from the assigned texts, mainly FSP.
2. Applied: benchmark the HMA (and possibly other named filters) against the floor.

**Is it new?** The theory is classical (1930s and 40s). Using the floor as a benchmark for trading filters is what hasn't been done (K17).

**The chain** (each link needs the one before it)

| # | Link | Where | Status |
|---|---|---|---|
| 1 | A filter is convolution with its taps | K01 | done |
| 2 | Pure waves come out of a filter unchanged in shape, only scaled; the scale is H(ω) | K02, K04 | done |
| 3 | Magnitude = how much survives (smoothing); phase = how far it shifts (lag) | K05, K06 | done |
| 4 | Group delay turns phase into "samples late"; a smoother's lag = group delay at ω = 0 = center of mass of the taps | K07, K08 | done |
| 5 | Group delay can go negative: extrapolation, not prediction | K09 | done |
| 6 | Zeros control delay: each zero inside the unit circle averages 0 delay, on it 1/2, outside 1 | K10 | done (preview of 3.5) |
| 7 | One magnitude can come with different lags, because \|H\|² only sees the autocorrelation | K11, K12 | done |
| 8 | z-transform: causality becomes a statement about the region of convergence | K13 | 3.5.1-3.5.2 done |
| 9 | Paley-Wiener: which magnitudes a causal filter can have at all | K14 | concept done; Garrett in Dec |
| 10 | Minimum-phase / all-pass split: τ = τ_min + τ_ap with τ_ap ≥ 0, so τ ≥ τ_min. Bode computes φ_min from \|H\| | K15 | stated; FSP 3.5.3-3.5.4 next |
| 11 | HMA benchmark: τ_HMA against τ_min for the same \|H\| | K16 | not started (winter break) |

**Why the finite case isn't enough.** In ℂ^N there is no causality, so there is no floor (K02). The thesis needs infinite sequences.

**How I got there**
- Apr 25 to May 18, 2026 (emails): I asked Gabe about an SYE; he suggested Fourier theory, FFTs, and signal processing ("complex analysis in action," nice visualizations). I committed; he linked FSP.
- Aug 8: chose Fourier over quantum computing. I caught that a reading plan had pushed Stein & Shakarchi over the book Gabe actually named; FSP became the spine.
- Aug 31: three candidate spines (causality and analyticity, time-frequency localization, wavelets); picked causality and analyticity. I asked "so is this an unproven thesis I'm supposed to prove?" No: the theory is settled textbook math, and my contribution is pointing it at trading filters. I asked for the idea "dumbed down," then with no terms at all, and got the wall picture. I couldn't stand behind the first email draft to Gabe (too many terms I didn't know), so it was rewritten in plain language with a line admitting I was still learning the vocabulary.
- Oct 21: for a meeting I needed to say how the reading leads to the theorem. The ℂ^N degeneracy argument (K02) became the bridge.
