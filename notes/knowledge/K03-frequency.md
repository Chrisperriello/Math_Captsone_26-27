# K03. Frequency ω

**In plain words.** ω is how fast a wave turns, in radians per sample. A wave that repeats every P samples has ω = 2π/P.

**What we know**

| ω | period | what it looks like |
|---|---|---|
| 0 | infinite | constant |
| 2π/50 | 50 samples | the slow trend in my test signal |
| 2π/5 | 5 samples | the fast wiggle in my test signal |
| π | 2 samples | +1, −1, +1, ... (the fastest possible) |

- Bigger ω means faster: the angle advances more per sample (π/4 takes 8 samples per cycle, π/2 takes 4).
- e^{j(ω+2π)n} = e^{jωn} for integer n, so only an interval of length 2π matters, [−π, π). That's aliasing: 2π − 0.1 is really −0.1, slow and turning backward.
- Negative ω is rotation the other way. Real signals contain +ω and −ω equally, so real plots are mirror images; read [0, π].
- Walking along ω from −π to π is walking once around the unit circle, at the point e^{jω}. "Near a zero" means "at a frequency close to that zero's angle."
- For signals on ℤ the frequency domain is functions on one circle, S¹. For ℂ^N it's the N points 2πk/N on that circle.

**How I got there**
- Nov 2 (Set2 #2): I said a larger ω slows the wave down. Counting samples per cycle fixed it.
- Nov 11 (8a): "periodic functions on maybe a sphere or 4-dimensional circles?" → one ordinary circle. "So the difference between finite and infinite is just renaming frequency and angle?" → no: what changes is which angles are allowed (N points vs the whole circle).
- Nov 19: "what is w shape like a function" → ω isn't a function; it's the input (the x-axis). H, φ, and τ are the functions of ω.
