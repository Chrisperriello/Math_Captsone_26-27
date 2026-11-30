# K12. Autocorrelation ↔ |H|²: why magnitude can't see lag

**In plain words.** Slide a copy of the filter over itself, multiply whatever lines up, and add. That list (the autocorrelation) is the magnitude response in disguise, and it carries no phase information. Reversed filters have the same autocorrelation, so the same |H|, but different lag.

**What we know**

(1) r_n = Σ_k h_k h*_{k−n}    (FSP 3.17; for real h drop the conjugate)
(2) h = (1, 1/2):  shift 0: 1·1 + (1/2)(1/2) = 5/4;  shift ±1: (1/2)·1 = 1/2;  shift ±2: 0.  So r = (1/2, 5/4, 1/2)
(3) backwards filter: h̃_n = h*_{−n},  with frequency response H̃(ω) = H*(ω)
(4) r = h ∗ h̃    (pre-flip, so convolution's own flip undoes it)
(5) R(ω) = H(ω) · H*(ω) = |H(ω)|²    (convolution theorem)
(6) phase cancels:  |H|e^{jφ} · |H|e^{−jφ} = |H|²
(7) check:  R(ω) = 5/4 + (1/2)e^{jω} + (1/2)e^{−jω} = 5/4 + cos ω = |1 + (1/2)e^{−jω}|²

- r₀ = Σ|h_k|² is the energy, and it's always the biggest value (every entry gets multiplied by itself; squares can't cancel).
- Why (3): reversing time turns e^{−jωn} into e^{+jωn}; flipping the sign of the exponent is conjugation. For complex h the * on the entries handles the rest.
- g = (1/2, 1) has the same r (shift 0: 1/4 + 1 = 5/4; shift 1: 1·(1/2) = 1/2), so the same smoothing, and a different lag.
- Wiener-Khinchin (random signals, FSP 3.8, eq. 3.242): a noisy price series has infinite energy, so use the statistical autocorrelation R_x[n] = E[x_k x*_{k−n}]. Its DTFT is the power spectral density (how the power spreads over frequency). A filter multiplies the input's power spectrum by |H|². So how much noise a filter removes depends only on |H|², never on phase.
- FSP Ex 3.5: the length-3 unit-norm box has the triangular autocorrelation (1/3, 2/3, 1, 2/3, 1/3).
- Preview of 3.5.3 (my next reading): spectral factorization recovers every h with a given r by factoring and choosing which zeros go inside vs outside the circle; all inside is the minimum-phase solution (Corollary 3.14).

**How I got there**
- Oct 21 (3.2 notes): autocorrelation was flagged as the bridge to Problem 9.
- Nov 19 (Gabe's question): I wrote r_n = Σ h[k] h*[n−k]. That's h ∗ h*, whose transform is H(ω)H*(−ω), not |H|². The right index order is h_{k−n}. "You are really gonna have to explain this" → sliding tables with numbers. "What are H tilde and H*?" → the conjugate, versus the response of the backwards filter, shown to be the same expression. "Make stuff more simple, give background, rewrite and label" → a numbered build from complex numbers as arrows up to (13) in that chat.

**Thesis link.** Smoothing is a magnitude property; lag is a phase property. That separation is why "minimum lag for a given magnitude" is a well-posed question.

**Self-checks**
- Compute r for h = (1, 1). Then predict |H(ω)|² without computing H.
- At ω = π/2, multiply (1 − j/2)(1 + j/2) and compare with 5/4 + cos(π/2).
