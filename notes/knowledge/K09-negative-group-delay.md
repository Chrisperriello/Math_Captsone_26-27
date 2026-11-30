# K09. Negative group delay: extrapolation, not prediction

**In plain words.** Negative group delay means the envelope comes out early. The filter isn't seeing the future. It takes today's value and adds the recent trend. That works while the trend continues and overshoots when the trend stops.

**What we know**

(1) delay as a shift: y[n] ≈ x(n − τ);  Taylor: x(n − τ) ≈ x[n] − τ·slope[n]
    τ > 0: today minus some trend = behind (lag).  τ < 0: today plus |τ|·slope = ahead (extrapolation)
(2) h = (2, −1):  y[n] = x[n] + (x[n] − x[n−1]),  τ(0) = −1
(3) h = (1.5, 0, −0.5):  y[n] = x[n] + (x[n] − x[n−2])/2 = today + 1·slope,  τ(0) = −1
(4) overshoot with (3): price 0, 1, 2, 3, 3, 3, 3 → output 0, 1.5, 3, 4, 3.5, 3, 3

- In (4) the output reaches 4 on the last climbing sample even though the price never goes above 3, and it's still above the price on the first flat sample. A smoother can't know a trend ended until it sees flat data, so anything that runs ahead of the trend has to overshoot when it stops.
- Filter (3) isn't really a smoother: |H| = 1 at DC but 2 at π/2 (it amplifies mid-frequency noise). Its delay is −1 at ω = 0 and ω = π and rises to +0.5 at π/2. Its zeros are ±1/√3, inside the circle, so its delay averages 0 (K10).
- Causality check: feed in an impulse or a step at n = 0. A causal filter's output is exactly 0 before n = 0, whatever τ says. Negative group delay only moves smooth envelopes, never the start of a new event.
- Why a WMA, with all positive weights, still goes negative at some frequencies: at those frequencies the older samples are about half a cycle out of phase with now. A positive weight on a flipped sample acts like a negative weight. **Effective weight = weight × the wave's value at that lag.** Each weight is used exactly once; nothing is counted twice.
- It takes two things at once: the window reaches back about half a cycle, and real weight still sits on those half-cycle-old samples (while the newest weight still dominates).
- Numbers. At 2π/5 each step back is 1/5 of a cycle (72°). Effective weights measured against the output wave:

| case | effective weights e_k (k = 0, 1, ...) | τ | \|H\| |
|---|---|---|---|
| 6-point WMA at 2π/50 | 5.9, 5.0, 4.0, 3.0, 1.9, 0.9 (all agree) | +1.65 | 0.98 |
| 3-point WMA at 2π/5 | 2.25, 1.72, −0.22 (only the lightest sample disagrees) | +0.35 | 0.63 |
| 6-point WMA at 2π/5 | 4.28, 4.44, −0.66, −2.97, −0.89, 0.71 (k = 3 sits at 171°) | −1.18 | 0.23 |

  For the last row: Σe = 4.91, Σk·e = −5.79, so τ = −5.79 / 4.91 = −1.18.
- Simpler snapshot (today is a peak): at k = 0..5 the wave is at +1, 0.31, −0.81, −0.81, 0.31, +1. Weights 6..1 times those: 6, 1.55, −3.24, −2.43, 0.62, 1. The samples 2 and 3 back sit in the trough, so their positive weights pull the output down.
- Simulation (a packet at 2π/5 whose size peaks at n = 200): the 3-point WMA's output peaks at 200.34 (0.34 late, 63% of the wave left); the 6-point WMA's output peaks at 198.84 (1.16 early, 23% left). Matches τ = +0.35 and −1.18, using only past samples.
- The negative regions sit where |H| is small. The flipped samples that create the extrapolation also cancel the wave. Same cause: standing near a zero (K10). For the 3-point WMA the dip is about −1.05 near ±0.7π; the explorer at ω₀ = 2 shows τ ≈ −0.85 where |H| is only about 0.27 to 0.3.
- The WMA's group delay averages to exactly 0 over [−π, π): ∫τ dω = φ(−π) − φ(π) = 0, since its phase is 0 at both ends. The positive hump near DC is paid back by the negative dips.
- **HMA tradeoff (for my notes):** lower lag while a trend continues, paid for with overshoot when the trend reverses. Its 2·WMA(n/2) − WMA(n) step is a deliberate negative weight on the slower average.

**How I got there**
- Nov 14 and 15: "what does a negative group delay mean here? Would that not mean it's not causal, or predicting the future?" → envelope extrapolation, and the impulse/step test settles causality. The explorer widget was built for this.
- Nov 15 (lesson): for (1.5, 0, −0.5) I asked "in the future?" → yes in the sense of running ahead, by extrapolating. I predicted 4 for the output after the climb stops (right). I described the cost as "it can overshoot trends and make you think you're not at the top while the real price is." That's the cost side; the benefit is less lag while the trend lasts.
- Nov 19: "why are these negative where they are negative?" → averaging to zero plus the zeros. "Make it simpler, background, label equations" → the numbered build. "When we talk about negative delay it means predicting by extrapolating, but where does the math and the concept come together?" → the Taylor bridge (1). "Why do those specific frequencies give negative while 0 lags?" → flipped samples. "Use the 6-point at 2π/50 vs 2π/5 and the 3-point" → the table and the simulation. "I'm confused on the whole angle stuff; did k = 3 get extra weight because we went past that angle twice?" → the angle is just where in its cycle the wave was; each weight is used once; effective weight is weight times value. "Is positive or negative group delay the future-looking one?" → negative, because output ≈ input at time n − τ.

**Figures.** W4 explorer, bottom rows of C1 and C3, B2 wave packet, B3 effective weights, B4 overshoot.

**Thesis link.** The HMA buys its low lag exactly this way. The floor (K15) says how low the lag can go for a given |H|, and the benchmark measures where the HMA sits.
