# K08. A smoother's lag = τ(0) = center of mass of the taps

**In plain words.** Traders' "lag" asks: if the price climbs in a straight line, how far behind does the average trail? The answer is where the weights balance, measured in samples back.

**What we know**

(1) feed x[n] = n into a filter with Σh = 1:  y[n] = Σ_m h[m](n − m) = n − Σ_m m·h[m]
(2) lag = Σ_m m·h[m] = τ(0)    (center of mass of the weights; group delay at DC)
(3) SMA_N: lag = (N−1)/2.  WMA_N (w_k = (N−k)/S, S = N(N+1)/2, k = 0..N−1): lag = (N−1)/3

- 3-point: SMA 1 sample, WMA 2/3. Small-angle check: φ_WMA ≈ −ω + ω/3 = −(2/3)ω, so τ ≈ 2/3.
- N = 3, 4, 5, 6: WMA lags 0.67, 1, 1.33, 1.67; SMA lags 1, 1.5, 2, 2.5. At equal length the WMA lags about (N−1)/6 less.
- h = [1, 0, 0] has lag 0 and does no smoothing at all. Lag and smoothing pull against each other, and that tension is the thesis.
- With all weights positive, the lag stays between 0 and N−1. Negative weights can push it below 0 (K09).
- The Zakamulin & Giner handbook measures lag only this way (phase delay at zero frequency), so it can't see how lag changes with frequency.

**How I got there**
- Aug 31: the handbook's formula τ_phase(0) = Σk·h_k / Σh_k looked scary. "Am I gonna understand that?" Yes: it's a weighted mean in new symbols.
- Nov 11: I computed τ_WMA(0) = −2/3. Sign error: the minus in τ = −dφ/dω flips it to +2/3.
- Nov 15 (lesson Step 4): I worked out on my own that the WMA lags less because newer data gets weighted more.

**Figures.** The left edge (ω = 0) of every group delay panel.

**Thesis link.** τ(0) is the single "lag" number traders quote. The thesis looks at the whole curve τ(ω).
