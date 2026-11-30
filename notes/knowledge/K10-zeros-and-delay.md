# K10. Zeros control delay (preview of FSP 3.5)

**In plain words.** Factor the filter's polynomial into one piece per zero. Each piece adds its own delay curve. A zero inside the unit circle gives back, on average, all the delay it adds (average 0). A zero on the circle adds a steady 1/2. A zero outside adds 1 on average. So the least lag for a given magnitude means putting every zero inside.

**What we know**

(1) H(z) = w₀ (1 − z₁z⁻¹)(1 − z₂z⁻¹) ⋯,  and on the circle z = e^{jω}
(2) |H(ω)| = w₀ × (distance from e^{jω} to z₁) × (distance to z₂) × ⋯    (small near a zero)
(3) τ(ω) = τ₁(ω) + τ₂(ω) + ⋯    (angles of a product add, so delays add)
(4) one zero at radius ρ, angle θ:  τᵢ(ω) = (ρ² − ρ cos(ω−θ)) / (1 + ρ² − 2ρ cos(ω−θ))
(5) at ω = θ: τᵢ = −ρ/(1 − ρ) (inside zero: negative, very negative near the circle);  at ω = θ + π: τᵢ = ρ/(1 + ρ)

| zero location | what the arrow from the zero to e^{jω} does as you walk the circle | average delay from that zero |
|---|---|---|
| inside | turns once | 0 |
| on the circle | turns at exactly half speed (inscribed angle theorem) | 1/2 at every ω |
| outside | wobbles back, net zero turn | 1 |

- SMA: all N−1 zeros sit on the circle (the Nth roots of unity except 1), so τ = (N−1)·(1/2), flat. Those zeros are also its |H| notches.
- WMA: decreasing weights put every zero strictly inside the circle (Eneström-Kakeya theorem). So the WMA is minimum phase, its average delay is 0, and its negative dips are the bookkeeping. The 3-point WMA's zeros are the roots of 3z² + 2z + 1: ρ = 1/√3 ≈ 0.58, θ ≈ ±0.7π.
- [1, 2]: zero at −2 (outside). τ = (4 + 2cos ω)/(5 + 4cos ω): 2/3 at DC, 2 at π, average 1, never negative.
- [2, 1]: zero at −1/2 (inside). τ = (1 + 2cos ω)/(5 + 4cos ω): 1/3 at DC, negative near π.
- Both have |H|² = 5 + 4cos ω, and their two delays add to exactly 1 at every ω.

**How I got there.** Nov 19 (explaining my Figure 2; "why negative where negative"; "simpler, with labels"; then [1, 2] by hand). Back on Oct 21 I'd pushed back when a zero-reflection formula was thrown at me before I'd read anything ("stop teaching me concepts like..."), so this waited until after 3.4.

**Figures.** B5 per-zero delay curves. Not pole-zero plots (that's my Step 5).

**Thesis link.** "Zeros inside = least delay for that |H|" is the minimum-phase idea seen through group delay. FSP 3.5.3 and 3.5.4 make it formal.
