# K07. Group delay vs phase delay (envelope vs carrier)

**In plain words.** A wave packet is a fast wiggle (the carrier) inside a slow swell-and-fade outline (the envelope, which says *when* the signal is big). A filter can move these two by different amounts. Group delay is how far the envelope moves; phase delay is how far the wiggles move. For lag, the envelope is what matters.

**What we know**

(1) group delay: τ_g(ω) = −dφ/dω    (samples the envelope is late)
(2) phase delay: τ_p(ω) = −φ(ω)/ω    (samples the carrier is late)
(3) exact formula: τ(ω) = Re[ Σ_k k·h[k]·e^{−jωk} / H(ω) ]
(4) numerically: τ = −gradient(unwrap(angle(H)), ω), masked where |H| ≈ 0

- Worked example: |H| = 1 and φ(ω) = −2ω − π/2. Then τ_g = 2 at every frequency. At ω₀ = π/2, τ_p = (3π/2)/(π/2) = 3: the constant −π/2 is a quarter cycle, and at period 4 a quarter cycle is 1 sample.
- For a pure delay the two are equal. A constant phase offset splits them.
- Formula (3) reads as a center of mass of the weights after each weight is rotated by its frequency. At ω = 0 nothing rotates and it's the ordinary center of mass (K08).
- My 3-point WMA script's numerical group delay matched the exact formula to about 0.00002 samples (checked Nov 11).
- Group delay is a statement about narrowband, slowly varying envelopes. Make the packet short (small σ in the explorer) and the measured envelope shift drifts away from τ.
- Note definitions: **Carrier**: the fast oscillation cos(ω₀n), tracked by its peaks and zero crossings. **Envelope**: the slow outline along the tops of the carrier's peaks. **Signal**: x[n] = A[n] cos(ω₀n), with A changing slowly compared to the carrier.

**How I got there**
- Nov 15 (lesson Step 2): "idk what swelling fading envelope means or even an envelope" → a picture of a wiggle inside a bump, then the vocabulary. I asked for note definitions of wiggle and envelope. I answered the phase-delay question at π/2 with 2 (that's the envelope's shift; the wiggles shift 3). Then I asked "is this really helping, making me do these computations?" Honest answer: that one, not much; phase delay barely matters for the thesis. We moved on.
- Nov 11: audit of my three-panel script confirmed the group delay was right.

**Figures.** W4 explorer, W5 carrier and envelope, bottom rows of C1 and C3.

**Thesis link.** Group delay is the thesis's dependent variable: the lag at each frequency.
