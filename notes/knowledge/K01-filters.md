# K01. What a filter is

**In plain words.** A filter builds a new series by combining recent values of the old one with fixed weights. A 3-day moving average on prices 10, 12, 11, 13, 15 gives 11, 12, 13. That's a filter.

**What we know**

(1) y[n] = Σ_m h[m] x[n−m]    (convolution: y = h ∗ x)

- h is the list of taps, also called the impulse response: feed in δ and h comes out.
- LSI (linear shift-invariant) is FSP's name for what other books call LTI. Linear plus shift-invariant forces the system to be convolution with some h (FSP 3.3.3). "LSI system," "filter," and "convolution with h" are one object.
- Causal: h[m] = 0 for m < 0, so y[n] only uses x[n], x[n−1], .... That's the only kind you can run on live data.
- Set2 #3 examples: h = δ gives δ ∗ x = x (identity). h[1] = 1 (all else 0) gives x[n−1], the shift S, a one-sample delay. h[0] = h[1] = 1/2 gives (x[n] + x[n−1])/2. The centered 3-point average (1/3 at m = −1, 0, 1) gives (x[n+1] + x[n] + x[n−1])/3: no lag, but it needs the future value x[n+1], so it's not causal.
- A signal on ℤ needs a value at every integer. A recorded price series gets defined as 0 (or held constant) outside its window.

**Why averaging smooths (Set2 3e).** Test the two extremes. A constant passes through unchanged. The fastest possible signal, (−1)^n, is wiped out, because each sample cancels its neighbor. Slow things survive, fast things cancel. (That's H(0) = 1 and H(π) = 0 before we had the notation.)

**How I got there**
- Aug 31: "idk what this means either, am I cooked?" about "a rule that combines recent values." The 3-day average with real numbers made it click.
- Nov 2 (Set2): I described the shift as "hopping off the first term and shifting everything up." On ℤ nothing falls off, and S moves the signal later (right): (Sx)[n] = x[n−1]. One sample of delay is one sample of lag. I first put the spike of Sδ at n = −1; plugging into the definition put it at n = 1.
- Nov 2: for δ ∗ x I said "0 unless n = 0." The fix was separating the sum index m from the time n: only the m = 0 term survives, and it gives x[n] at every n.
- Wording fixes: terms outside a finite support "are 0," not "go to 0"; a sum that blows up "diverges," it doesn't "= ∞."
- Set2 3(f): the 2-point average is centered at n − 1/2 (half a sample of lag); the centered 3-point has no lag but needs the future. My first concrete look at the smoothing / lag / causality tradeoff.

**Thesis link.** Causality is the constraint everything else is about.
