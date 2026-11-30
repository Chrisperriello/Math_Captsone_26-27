# K16. The Hull Moving Average (HMA)

**In plain words.** The HMA takes a fast WMA, doubles it, subtracts a slow WMA (an extrapolation step), then smooths the result with a short WMA. It's sold as a low-lag smoother. It is low-lag on continuing trends, and it overshoots at turning points.

**What we know**

(1) HMA_n(x) = WMA_{√n}( 2·WMA_{n/2}(x) − WMA_n(x) )
(2) H_HMA(z) = W_{√n}(z) · [ 2W_{n/2}(z) − W_n(z) ]

- The 2·WMA_{n/2} − WMA_n step puts negative weight on older data, which moves the center of mass forward (K08, K09).
- Costs: overshoot at reversals (W4 explorer, Step input) and extra noise. Zakamulin & Giner frame low lag from negative weights as costing accuracy; practitioner sources describe the overshoot only qualitatively.
- The HMA is FIR, so H_HMA(z) is a polynomial in z⁻¹ with zeros you can compute. Where those zeros sit relative to the unit circle, and how far τ_HMA sits above τ_min, is the benchmark. NOT COMPUTED. Rounding of √n and n/2 is a convention to fix and state.

**How I got there.** Aug 31 (chosen as the case study; advice to make the HMA the whole applied half rather than an eight-filter survey). Oct 21 (transfer function written down). Nov 15 (the tradeoff, in my own words).

**Thesis link.** The applied half. Lesson Step 7, over winter break.
