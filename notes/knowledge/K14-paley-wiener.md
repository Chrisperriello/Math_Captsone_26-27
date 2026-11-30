# K14. Paley-Wiener: which magnitudes a causal filter can have

**In plain words.** Before asking "how little lag?", ask "is this smoothing shape possible at all for a real-time filter?" Paley-Wiener says yes, as long as |H| isn't exactly zero on a whole band. Zeros at single points are fine.

**What we know**

(1) discrete form: a magnitude |H(ω)| belongs to some causal filter ⟺ ∫_{−π}^{π} log|H(ω)| dω > −∞
(2) continuous form (Aug 31): for h in L²(ℝ), h(t) = 0 for t < 0 ⟺ H extends holomorphically to a half-plane (H is in the Hardy space H²)
(3) continuous criterion: ∫ |log|H(ω)|| / (1 + ω²) dω < ∞

- My Set2 notes write (1) as ∫|log|H|| dω < ∞; for |H| in L² these say the same thing. Check Garrett's exact hypotheses before writing the thesis version.
- Isolated zeros are fine, because the integral measures area, not height: ∫₀¹ log x dx = −1 even though log 0 = −∞. The causal 3-point SMA has |H| = 0 at 2π/3 and obviously exists.
- A zero on an interval kills it: −∞ over a positive width. No causal brick-wall lowpass. No causal filter that removes exactly 200 to 400 Hz and passes everything else.
- It tests a magnitude, not a filter. δ[n−1] (a delay) and δ[n+1] (an advance) both have |H| = 1, so that magnitude passes; one filter is causal and one isn't. The criterion only promises that *some* causal filter has the magnitude (in fact the minimum-phase one). Causality lives in the phase, or in the z-domain, in the ROC.
- Its job in the thesis: gatekeeper, not calculator. It also makes the Bode integral meaningful (log|H| has to be integrable), and "a perfect cutoff filter can't be causal" is the thesis's impossibility result.
- The complex-analysis connection (what to say to Gabe): holomorphic functions are rigid; you can't change one in one place without the rest following, and the real part determines the imaginary part. Paley-Wiener says a real-time filter is such a function. So fix how much it smooths and the lag is constrained. Rigidity is the bridge.
- Naming trap: a different "Paley-Wiener theorem" (compact support ↔ entire functions of exponential type) comes up first in searches. Search "Paley-Wiener causality criterion" or "Hardy space half-plane."
- Not in FSP. Source: Garrett's notes (only Theorem 1.1 and Remark 1.2 needed right now; the distribution machinery isn't).

**How I got there**
- Aug 31: "what is the statement of Paley-Wiener?"; "why do I need it?" (testing only ever finds the best filter you tried; a floor needs a proof); "my teacher is asking how this connects, idk what to say" → rigidity.
- Nov 2: "why does a purely future-looking filter fail the criterion but the purely past one doesn't, if |H| is the same?" → it doesn't fail; the criterion classifies magnitudes, not filters.
- Nov 11: I insisted on finishing Paley-Wiener before going back to plotting. "Where tf did y[n] come from, and you haven't even brought up the criterion" → y = h ∗ x, plus a roadmap. "How does this connect to calculating minimum lag with industry filters and measuring if they're wasteful?" → three links: is it possible (Paley-Wiener), what's the fastest (minimum phase), how far off is the real filter (benchmark). I said a single zero breaks it because log 0 = −∞ → area vs height. Then for a zero on an interval I said it goes to −∞ (right). That became the answer to the 200 to 400 Hz part.

**Thesis link.** The opening theorem of the expository half; it guarantees the floor exists.
