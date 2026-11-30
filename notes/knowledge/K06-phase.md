# K06. Phase: the time shift

**In plain words.** Write H(ω) = |H(ω)| e^{jφ(ω)}. The size says how much a wave survives; the angle says how far it gets slid in time. A pure delay changes no sizes at all; it only rotates each frequency by an amount proportional to ω. So lag lives entirely in the phase, specifically in how steeply the phase falls as ω grows.

**What we know**

(1) pure delay by k samples: y[n] = x[n−k] ⟹ H(ω) = e^{−jωk}, |H| = 1, φ(ω) = −kω    (straight line, slope −k)
(2) time-shift property: x[n−n₀] ↔ e^{−jωn₀} X(e^{jω})    (FSP 3.4.3)
(3) one-sample delay (Set2 7b): e^{−jω} · e^{jωn} = e^{jω(n−1)}    (the same wave, one sample later)
(4) symmetric causal taps (h[n] = h[L−1−n]): H(ω) = r(ω) e^{−jω(L−1)/2}, r real ⟹ delay (L−1)/2 at every frequency
(5) half-angle trick: (1/2)(1 + e^{−jω}) = e^{−jω/2} cos(ω/2) ⟹ |H| = cos(ω/2), φ = −ω/2 (half a sample)
(6) 3-point WMA (3, 2, 1)/6: H(ω) = e^{−jω} [ ((2/3)cos ω + 1/3) + j (1/3) sin ω ]
(7) φ_WMA(ω) = −ω + arctan( sin ω / (2cos ω + 1) ),  while φ_SMA(ω) = −ω

- H(π) = −1 for the one-sample delay is a rotation by π, not a loss: |H| = 1.
- Linear phase (a straight line) means every frequency is delayed by the same amount, so the output is an undistorted, delayed copy. The causal SMA lags exactly (L−1)/2 at every frequency.
- Half-angle trick, the rule: factor out the exponential at the midpoint of the exponents. The leftover is a symmetric pair, which Euler turns into a cosine.
- Three taps have exactly linear phase iff the outer weights match (h[0] = h[2]); then the sine terms cancel. The WMA's unequal outer weights leave a (1/3) sin ω behind, so its phase bends and its delay depends on ω.
- The angle of a complex number a + jb is arctan(b/a): imaginary over real. In code use atan2, because plain arctan puts the angle in the wrong quadrant when a < 0 (for example [1, 2] once |ω| > 2π/3).
- Phase plots have two kinds of jumps. Jumps of 2π are wrapping (np.unwrap removes them). Jumps of π happen where H passes through zero and its real amplitude changes sign; they're genuine but they're not delay. Mask where |H| ≈ 0.
- Magnitude can't see phase: shifts (factors e^{∓jω}) and reversals change the phase and leave |H| alone.

**Why the delay is in the slope.** A delay of d multiplies frequency ω by e^{−jωd}, whose angle is −ωd. The phase gets more negative in proportion to ω, and the proportionality constant is the delay. When the phase isn't a straight line, the local slope plays that role (K07).

**How I got there**
- Aug 31: "transfer function" explained as two numbers per frequency: how much the wave shrinks (gain) and how far it shifts (phase).
- Nov 2 (Set2 5): "how did you go from (1/2)(1 + e^{−iω}) to (1/2)e^{−iω/2}(e^{iω/2} + e^{−iω/2})?" → write each term as e^{−iω/2} times something; −ω/2 is the midpoint of the exponents 0 and −ω. I asked for the direct answer when guiding wasn't helping.
- Nov 11 (7b iii): "I have no clue how to interpret that" → feed a pure tone in and combine the exponents: it's the same wave one step later. Magnitude scales; phase shifts in time.
- Nov 11 (WMA, piece by piece): e^{−2iω}/e^{−iω} = e^{−iω} (I first wrote e^{−1}); the imaginary part is (1/2 − 1/6) sin ω; "no clue how to do arctan writing" → the angle of a point, tan θ = b/a; I had the fraction flipped.
- Nov 11: I guessed the WMA's delay changes with ω "because it uses periodic functions and the small-angle approximation breaks down." Changing with ω was right; the real reason is the unequal outer weights (the SMA has cos ω in it too, and its delay is constant). I also had the small-angle facts swapped: sin ω ≈ ω and cos ω ≈ 1.
- Nov 15 (lesson Step 1): asked for cleaner equation formatting (display math instead of inline e^{} strings).
- Nov 19 (my Figure 2): the SMA's phase is a straight line with π jumps at its zeros. The WMA's phase is curved and continuous (no zeros on the circle) and comes back to 0 at ±π because H(π) = Σ w_k(−1)^k is a positive real number.

**Figures.** Middle row of C1, middle panel of C3, B1.

**Thesis link.** Smoothing is magnitude; lag is phase. The thesis question: for a fixed magnitude, how small can the phase-induced delay be?
