# K13. The z-transform, the ROC, poles, and partial fractions (FSP 3.5.1 and 3.5.2)

**In plain words.** The z-transform is the DTFT with the "stay on the unit circle" rule removed. Where the sum converges (the region of convergence, ROC) tells you which way in time the sequence runs. That's where causality becomes a picture.

**What we know**

(1) X(z) = Σ_n x_n z^{−n}    (on z = e^{jω} it's the DTFT, if the unit circle is in the ROC)
(2) on the circle |z| = r, X is the DTFT of r^{−n} x_n
(3) zⁿ is an eigensequence of convolution, with eigenvalue H(z) = Σ_k h_k z^{−k}
(4) one formula, two sequences:  1/(1 − αz⁻¹) = αⁿ uₙ if |z| > |α|;  = −αⁿ u_{−n−1} if |z| < |α|
(5) FIR: H(z) = Σ_{k=0}^{M} h_k z^{−k} = h₀ Π_{k=1}^{M} (1 − z_k z⁻¹),  ROC |z| > 0

- The ROC is a ring r₁ < |z| < r₂, because convergence only depends on |z| (|e^{−jωn}| = 1). Future terms (n ≥ 0) use powers of 1/z and like big |z|; past terms use powers of z and like small |z|.
- Right-sided (causal) → outside a circle. Left-sided → inside a circle. Two-sided → a ring. Finite support → the whole plane except possibly 0 and ∞. ∞ is in the ROC exactly when the sequence is causal. The ROC never contains a pole. Always state the ROC with the formula.
- uₙ keeps n ≥ 0 (present and future); u_{−n−1} keeps n ≤ −1 (the past). Every n is in exactly one of them.
- z⁻¹ is the delay operator: x_{n−n₀} ↔ z^{−n₀} X(z).
- Rational H = B(z)/A(z): zeros are the roots of B (drawn ○), poles the roots of A (drawn ×). An FIR filter's hidden denominator z^M is M poles at 0, which is why its ROC is |z| > 0. For FIR filters (all moving averages, the HMA) everything interesting is in the zeros.
- Partial fractions is adding fractions run backward (use w = z⁻¹ so it looks like calc II). Cover-up: multiply by one factor and plug in its pole; every other term has a factor that's 0 there, so it drops out. Then each term's direction in time is decided separately: ROC outside that pole → right-sided; inside → left-sided. Sorting the poles by size just names the possible ROC regions. Cancel common factors first (a cancelled pole was never really a pole).
- Example 3.21: (1 − z⁻¹)/[(1 − 2z⁻¹)(1 − 3z⁻¹)] = −1/(1 − 2z⁻¹) + 2/(1 − 3z⁻¹). Three ROCs give three sequences. In 2 < |z| < 3 the two terms run in opposite directions: −2ⁿuₙ − 2·3ⁿ u_{−n−1}.
- Geometric series aren't a special case. By the fundamental theorem of algebra every polynomial factors into degree-1 pieces, so partial fractions turns any rational X(z) into one-pole pieces, and each piece is a geometric series. Each pole is one exponential mode pⁿ: |p| < 1 decays, |p| > 1 blows up, near the circle it lingers (and lingering past is lag for a smoother).
- The EMA y_n = α x_n + (1−α) y_{n−1} has h_n = α(1−α)ⁿ uₙ: one pole, at 1 − α.
- Causal and stable ⟹ the ROC contains the unit circle and everything outside it ⟹ H(z) is analytic for |z| ≥ 1. This is the discrete cousin of Paley-Wiener (Garrett, Remark 1.2: where a signal lives in time controls where its transform is analytic).

**How I got there**
- Nov 2: Garrett's notes were too heavy ("how do I still not understand this or how to use it, I'm on z-transform"). Kept only Theorem 1.1 and Remark 1.2, which turned into the support-versus-ROC table above.
- Nov 16: notes for 3.5.1 and 3.5.2. Then "I feel like I'm missing some jump pieces that are hurting my learning": partial fractions, ROC inside vs outside, "the u stuff," poles being sorted, the cancelling step → Steps 0 to 7 built up from the geometric series. Then "what is the z-plane, I'm still stuck at chopping up X(z), and why does this all matter, does it only work because we restricted it to geometric series?" → the z-plane is the complex plane with the DTFT living on the unit circle; partial fractions shown forward then backward; geometric series as the building blocks.

**Self-checks**
- X(z) = 3/(1 − (1/2)z⁻¹) + 1/(1 − 4z⁻¹) with ROC 1/2 < |z| < 4: write x_n term by term.
- Split 1/[(1 − w)(1 − 2w)] into A/(1 − w) + B/(1 − 2w).
- Rewrite the 3.4.4 all-pass (e^{−jω} − α*)/(1 − αe^{−jω}) with z in place of e^{jω}. Find its pole and zero and compare their positions to the unit circle.
- A filter you can run is causal (so where is its ROC?) and has a DTFT (so the unit circle is in the ROC). What do those two facts force about its poles?
- Redo (1, 1/2) vs (1/2, 1) with z-transforms.

**Thesis link.** The factored form h₀ Π(1 − z_k z⁻¹) turns "lag versus magnitude" into "where do the zeros sit relative to the unit circle."
