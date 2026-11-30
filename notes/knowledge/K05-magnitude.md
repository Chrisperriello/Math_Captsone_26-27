# K05. Magnitude |H(ω)|: how much survives

**In plain words.** |H(ω)| is the factor a wave's size gets multiplied by at frequency ω. 1 means it passes untouched; 0 means it's deleted. Smoothing is a statement about |H| at high frequencies.

**What we know**

(1) H(0) = Σ h[k]    (DC gain; smoothers are normalized to H(0) = 1 so a flat price stays flat)
(2) SMA of length N: |H(ω)| = |sin(Nω/2) / (N sin(ω/2))|

- The SMA's |H| equals 1 only at ω = 0. Its zeros sit at ω = 2πk/N (cycles that fit the window exactly average to nothing). Between zeros the sidelobes leak some high frequency through.
- 2-point vs 3-point causal SMA: |H₂| = |cos(ω/2)|, |H₃| = |1 + 2cos ω|/3. They cross at ω* = 2·arccos(1/4) ≈ 0.84π. The 3-point attenuates more on (0, ω*); the 2-point attenuates more on (ω*, π], where the 3-point's sidelobe climbs back to 1/3 and the 2-point reaches its zero at π. Over the band [π/2, π], the 3-point lets through about a quarter of the energy (∫|H|² ≈ 0.08 vs 0.29).
- More averaging isn't automatically more smoothing. At 2π/5, the 5-point SMA's zero lands exactly on the wiggle and deletes it, while the 6-point SMA's zero moved to 2π/6 and about 0.17 of the wiggle leaks back.
- The WMA never reaches zero, so it passes more of the fast wiggle than an SMA of the same length: at 2π/5 about 0.62, 0.43, 0.27, 0.24 for N = 3, 4, 5, 6 (the 3-point SMA passes about 0.53).
- For real taps [a, b, c]: |H|² = a² + b² + c² + 2(ab + bc) cos ω + 2ac cos 2ω. It depends on which taps are neighbors, so permutations don't all share |H|. Reversal does ([c, b, a]), so the 6 permutations pair up by which tap sits in the middle. All permutations agree at ω = 0. Counterexample: [1, 1, 0] gives |H| = 2|cos(ω/2)|, [1, 0, 1] gives 2|cos ω|; at π/2 that's √2 vs 0.

**Why reversal keeps |H|.** |H|² only contains the sum of squares and the products of taps that are the same distance apart. That list is the autocorrelation (K12), and reversing the taps doesn't change it.

**How I got there**
- Nov 11 (Set2 6c): I argued the 3-point gets rid of high frequencies better because its zero comes earlier (2π/3). Right in part; "does the answer depend on frequency?" pushed me to find the crossing. Then I asked whether the 2-point is "better at suppressing higher oscillating frequencies like it asks": pointwise near π yes, as a whole band no. "Suppresses more effectively" just means "smaller |H| at that ω."
- Nov 11 (|H| chat): "but what about the SMA |H| being 1?" → only at ω = 0. "Do permutations of [a b c] have the same |H|?" → no, only reversals.
- Nov 14: my Set2 #6 figures show magnitude only. They say nothing about lag, which is exactly the gap Set2 7(c) points at and the thesis is about.
- Nov 19: reading my Figure 2 (the N = 5 coincidence and the WMA's leakage).

**Figures.** C4 (Set2 #6), top row of C1, ripple sizes in C2, B8.

**Thesis link.** |H| is the thing we hold fixed. Everything about lag is invisible in it.
