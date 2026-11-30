# K04. The DTFT and the frequency response H(ω)

**In plain words.** Feed a pure wave e^{jωn} into any filter and the same wave comes out, multiplied by one complex number. That number, as a function of ω, is the frequency response H(ω), and it tells you everything the filter does.

**What we know**

(1) H(ω) = Σ_k h[k] e^{−jωk}    (FSP writes H(e^{jω}))
(2) h ∗ e^{jωn} = H(ω) e^{jωn}    (e^{jωn} is an eigensequence of every LSI system; H(ω) is its eigenvalue; FSP 3.4.1)
(3) DTFT: X(e^{jω}) = Σ_{n∈ℤ} x[n] e^{−jωn};  inverse: x[n] = (1/2π) ∫_{−π}^{π} X(e^{jω}) e^{jωn} dω

- It's the DFT formula with ℤ in place of {0, ..., N−1} and continuous ω in place of integer k. DFT: finite in, N numbers out. DTFT: infinite in, a function on [−π, π) out. The DFT of a length-N sequence is the DTFT sampled at ω = 2πk/N (Set2 4d). The FFT is a fast algorithm for the DFT, not a different transform.
- Existence (FSP 3.4.2). Finite support: always exists (it's a finite sum). x in ℓ¹: exists at every ω and is continuous, because |x[k] e^{−jωk}| = |x[k]| and Σ|x[k]| < ∞ (absolute convergence; the bound doesn't depend on ω, so convergence is uniform). x in ℓ² only: converges in mean square; can fail at single points (the sinc at ω = π/2); Gibbs overshoot of about 9% that narrows but never shrinks. No decay at all (x = 1): converges nowhere, but writing 2πδ(ω) with the Dirac delta works as bookkeeping because the inverse formula gives x back.
- |e^{−jωk}| = 1 because θ = −ωk is real and cos²θ + sin²θ = 1. It's a point on the unit circle.
- FSP's norm on L²([−π, π)) has no 1/2π, so Parseval reads ‖X‖² = 2π‖x‖² and F/√(2π) is unitary.
- Properties I use (FSP 3.4.3): time shift x[n−n₀] ↔ e^{−jωn₀} X; convolution ↔ product; Σh = H(0); real x gives even |X| and odd phase; autocorrelation ↔ |X|²; Parseval.

**How I got there**
- Oct 18: right after 3.6 I asked "what is DTFT" and found out I had skipped 3.4.
- Oct 21: 3.4.1 notes (the DTFT is the eigenvalue of convolution) and 3.4.2 notes. "What does L²([−π, π)) norm mean?" → then "make it super duper simple": square the curve, and the area under it is an actual number, not infinity ("the paint runs out"). j is just i. DFT vs DTFT table.
- Nov 2: notes for 3.4.2, 3.4.3, 3.4.4. I asked for usable notes, not condensed shorthand, but not padded either. Set2 #4: I wrote H(ω)[n]; drop the [n], since H has no n, which is exactly why it can be an eigenvalue. I called ĥ[k] "the filter in the phase space" → "frequency domain." And h ∗ f_k isn't f_k, it's ĥ[k] f_k. I asked to stop calculating and get a zoom-out of where 4(c) was going.
- Nov 11 (Set2 8b, 8c, 8e): the sum might not exist because it can diverge (x = 1 gives X(0) = 1 + 1 + ...); finite support makes it a finite sum; ℓ¹ proof by absolute convergence. I asked why |e^{−iωk}| = 1.

**Thesis link.** Every FIR filter, the HMA included, is in ℓ¹, so its H is continuous and its magnitude and phase are well defined. The ideal brick-wall lowpass has a sinc impulse response: not in ℓ¹, two-sided, not causal. Sharp, discontinuous "ideal" responses are unavailable to filters you can run.
