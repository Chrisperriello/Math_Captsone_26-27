# K11. Same magnitude, different lag (Set0 Problem 9 in miniature)

**In plain words.** Reverse a filter's taps and it smooths exactly the same but lags differently. So the magnitude response doesn't determine the filter, and among all filters with the same magnitude, one has the least lag.

**What we know**

(1) h = (1, 1/2), g = (1/2, 1):  |H|² = 5/4 + cos ω for both;  τ(0) = 1/3 vs 2/3
(2) normalized h_a = (2/3, 1/3), h_b = (1/3, 2/3):  |H|² = 5/9 + (4/9) cos ω for both;  τ(0) = 1/3 vs 2/3
(3) H_b = H_a · H_ap,  H_ap(ω) = (1 + 2e^{−jω}) / (2 + e^{−jω}),  |H_ap| = 1
(4) [1, a] vs [a, 1] (0 < a < 1):  |H|² = 1 + a² + 2a cos ω for both;  τ(0) = a/(1+a) vs 1/(1+a)
(5) (3, 2, 1)/6 vs (1, 2, 3)/6:  same |H|;  τ(0) = 2/3 vs 4/3

- In (3) the top and bottom of H_ap both have squared size 5 + 4cos ω, so |H_ap| = 1. It's the all-pass that adds the extra 1/3 sample at DC.
- In (4) the lag ratio is 1/a, which grows without bound as a → 0 while the magnitudes stay matched.
- Same |H| does NOT mean "shifted copies." A shift slides the list without reordering it; reversal flips the order. On ℤ no shift turns (2/3, 1/3) into (1/3, 2/3). (In ℂ² a cyclic shift happens to do it, a length-2 accident; cyclic shifts of (3, 2, 1) never give (1, 2, 3).) State filters by index, h[0] = 2/3, h[1] = 1/3, to avoid the confusion.
- Shifts also keep |H|: H₁ = (1/3)(2cos ω + 1)e^{−jω} is the causal 3-point SMA; H₂ = (1/3)(2cos ω + 1) is the centered one (no phase, needs one future sample); H₃ = (1/3)(2cos ω + 1)e^{jω} needs two future samples. Only H₁ is causal.
- One line for Gabe: "Magnitude determines h only up to things like reversal, not just shifts, and among those choices the minimum-phase one has the least delay."

**Why.** |H|² only sees the autocorrelation (K12), and reversal doesn't change the autocorrelation.

**How I got there**
- Oct 21: a 30-minute pre-meeting task (this two-tap pair) used group delay before I'd read 3.4. I said "idek what this is, I'm not there in the reading" and "I'd want to learn through the textbook, why would you make me go after something I don't have yet." The plan was rebuilt: read 3.4.1 to 3.4.4 first, then do the example with the book open.
- Nov 11: "if |H₁| = |H₂|, must they differ by a shift?" I said yes (thinking 3, 2, 1 and 1, 2, 3 were shifts) → the order argument. Then "shift h_a left and it becomes h_b" → an index table showed shifting slides the list without reordering; my intuition came from wraparound in ℂ^N. Then "so h_a = (0, 2/3, 1/3), not (2/3, 1/3)?" → same signal, just showing an extra 0 slot; write filters by index. I asked for an explained example to work through with Gabe → (2) and (3).
- Nov 19: the [1, 2] vs [2, 1] version with the phase written out (K10).

**Figures.** B6 (same |H|, different τ).

**Thesis link.** This is Set0 Problem 9 ("if two filters have the same magnitude response, must they have the same effect on a signal?"), which Gabe planted as the last problem of the first set with "we will return to this question later." December writeup.
