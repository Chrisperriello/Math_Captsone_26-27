# K15. Minimum phase, all-pass, the lag floor, and Bode (stated now, formal reading next)

**In plain words.** Any real-time filter can be rebuilt as two filters in a row: the fastest filter that smooths that much, then a pure timing filter that changes no sizes. The timing filter can only add delay. So nothing with the same smoothing beats the fastest one. Bode's relation computes the fastest one's phase from the magnitude alone.

**Status.** Stated, and checked on the two-tap and three-tap examples. The proofs come in FSP 3.5.3 and 3.5.4 (next) and Garrett (December).

**What we know**

(1) H = H_min · H_ap,  |H_ap| = 1    (every causal stable filter)
(2) φ = φ_min + φ_ap  ⟹  τ = τ_min + τ_ap
(3) τ_ap(ω) ≥ 0    (a causal stable all-pass only delays; a theorem, taken on trust for now)
(4) τ(ω) ≥ τ_min(ω) at every ω    ← the lag floor
(5) excess lag of a filter = τ(ω) − τ_min(ω) ≥ 0    (the benchmark number)

- Glossary (from "define every last thing"): causal = uses only present and past, h[n] = 0 for n < 0. Stable = bounded in, bounded out; here Σ|h[n]| < ∞. Multiplying frequency responses = running one filter after the other. All-pass = multiplies every frequency's size by 1, so it does zero smoothing and only shifts timing (the one-sample delay is the simplest one). Minimum-phase filter = the one with the same |H| and the least delay; concrete test (3.5.3): its zeros are inside the unit circle.
- Why (2): multiplying complex numbers adds their angles; take −d/dω of both sides.
- Examples: (2/3, 1/3) is minimum phase and (1/3, 2/3) is it times the all-pass in K11(3). (3, 2, 1) is minimum phase; (1, 2, 3) wastes lag.
- All-pass filters I know: pure delay e^{−jωk}; first-order (e^{−jω} − α*)/(1 − αe^{−jω}) with |α| < 1, which is causal, IIR, and has nonlinear phase (FSP 3.4.4, Fig 3.13). The only finite-length all-pass filters are pure delays (FSP 3.6, Ex 3.27). So when an FIR filter like the HMA is split into minimum phase times all-pass, the all-pass part is generally IIR (poles at the reflected zeros).
- Bode gain-phase relation, in words: φ_min is minus the conjugate function (circular Hilbert transform) of log|H|. Operationally: write log|H| as a cosine series; the conjugate function turns each cos(nω) into sin(nω); with our e^{−jωk} convention, φ_min picks up a minus sign. Intuition: the phase at ω is driven by whether the gain is rising or falling near ω. We use log|H| because logs turn the product H_min · H_ap into a sum.
- The formula shown on Nov 11 (NOT for publication until I check the sign against Garrett):
  φ_min(ω) = −(1/2π) p.v.∫_{−π}^{π} log|H(θ)| cot((ω − θ)/2) dθ
  "p.v." (principal value) = cut a tiny window around θ = ω where cot blows up, integrate the rest, shrink the window to zero. The weight cot((ω − θ)/2) is big near θ = ω and flips sign as θ crosses ω.
- Where in FSP: 3.4.4 (linear phase and all-pass, pp. 227 to 233, read); 3.5.3 (spectral factorization and the minimum-phase solution, Corollary 3.14, Example 3.25, about p. 247, next); 3.5.4 (poles and zeros of all-pass filters, from p. 249). FSP's index has no "minimum phase" entry. Paley-Wiener, Bode, and group delay don't appear in FSP at all.
- Readable outside sources for after 3.5: Peter Kabal's McGill report "Minimum-Phase & All-Pass Filters"; Julius O. Smith's online pages on minimum-phase filters (minimum-phase signals are "minimum-delay" signals).

**How I got there**
- Aug 31: the plain version: a smoothing piece with the least delay, times a pure-delay piece that shrinks nothing. "Factor a filter, find an all-pass part, and you've proven it lags more than it needs to."
- Oct 21: I pushed back on being handed the zero-reflection factorization before reading anything: "I didn't even attempt to read this; all I'm asking is how to read it to be prepared in a good time frame."
- Nov 11: "Paley-Wiener isn't the only thing we need to know, I found the Bode gain-phase relation; give me the equations and topics from the book" → the four-equation checklist and the FSP locations. Then "define every last thing of this" → the glossary above.

**Self-check.** Using log(1 + u) = u − u²/2 + u³/3 − ..., check the cosine-to-sine rule (and its sign) on h = (1, a) with 0 < a < 1, whose phase you already know.

**Thesis link.** This is the theorem the expository half builds to, and (5) is the number the applied half measures.
