# Figures

### C1. SMA and WMA frequency responses

- **Figure** [c1_sma_wma_responses.png](./out/c1_sma_wma_responses.png)
- **Script** [compare_responses.py](./src/compare_responses.py). Lengths 3–6, 4,001 frequencies on [0, π].
- **In plain words** Each column compares two causal averages of the same length. The magnitude row shows what passes, the phase row shows each tone’s angular shift, and the delay row shows the local timing. Phase and group delay are masked where |H| < 0.01.
- **Numbers to check** At 2π/50, gains range from 0.977 to 0.996, consistent with the expected near-unity gain. At 2π/5, the WMA gains are **0.626, 0.425, 0.284, 0.234** for lengths 3–6 (prompt estimates 0.62, 0.43, 0.27, 0.24). The matching SMA gains are 0.539, 0.250, 0, 0.167. The first SMA zeros lie at 2π/N with computed residuals at most 1.39 × 10⁻¹⁶. The SMA phase has straight segments with slope −(N−1)/2 and π steps, and the WMA phase approaches 0 at π. The SMA delays are 1, 1.5, 2, 2.5 samples. The WMA DC delays are 0.667, 1, 1.333, 1.667. On the sampled negative-delay regions, the largest WMA gains by width are 0.471, 0.425, 0.400, 0.384.
- **Scope** Comparison of these eight filters. The minimum-phase floor is a separate benchmark.
- **Concept** K05, K06, K08, K09, K10.
- **Status** Done.
- **Safe for website** Yes.

### C2. SMA and WMA time-domain outputs

- **Figure** [c2_sma_wma_convolution.png](./out/c2_sma_wma_convolution.png)
- **Script** [compare_convolution.py](./src/compare_convolution.py). Lengths 3–6, 500 samples from the original generator, first 150 shown. Gaussian noise standard deviation 0.1, seed 7.
- **In plain words** Both averages follow the slow swing in the same noisy input. The five-tap SMA cancels the period-5 sinusoid and the six-tap SMA leaves a small ripple. Shading marks the first N−1 output samples, which use zero padding.
- **Numbers to check** Input noise RMS was 0.094570. At DC the WMA leads the matching SMA by 0.333, 0.500, 0.667, and 0.833 samples, matching (N−1)/6. In a steady-state check feeding only the period-5 sinusoid of amplitude 0.5, the output amplitudes were 3.88 × 10⁻¹⁷ (five taps) and 0.083333 (six taps). The six-tap gain is 0.166667, matching the expected 0.17. The noisy trace still has residual noise.
- **Scope** One seeded input with two sinusoidal components and visible startup transients.
- **Concept** K05, K08.
- **Status** Done.
- **Safe for website** Yes.

### C3. Three-tap SMA and WMA

- **Figure** [c3_three_tap_delay.png](./out/c3_three_tap_delay.png)
- **Script** [compare_responses.py](./src/compare_responses.py). Use --detail. Length 3, 2,001 frequencies on [−π, π].
- **In plain words** Same support, different lag. The WMA has less delay near zero and its delay varies with frequency. The π steps at ±2π/3 mark SMA sign flips. Phase and group delay are masked where |H| < 0.01.
- **Numbers to check** The SMA masks 22 points and the WMA masks 0. The WMA minimum gain is 0.272166. At 2π/5 the WMA passes 0.626 and the SMA 0.539 (prompt estimates 0.62 and 0.53). The SMA delay is 1 sample off the mask. The WMA starts at +0.667 samples at DC and reaches −1.061 on the sampled grid. The copied helper returned three 1/3 taps and its negative-exponent response matched the new implementation pointwise. The exact and phase-derived delays agreed within 4.95 × 10⁻¹⁰ samples on the masked comparison grid using local differences. The earlier audit reported about 0.00002 samples with its numerical setup.
- **Scope** Comparison of two causal three-tap filters in frequency. Negative group delay concerns the timing of narrowband envelopes.
- **Concept** K05, K06, K07, K08, K09.
- **Status** Done.
- **Safe for website** Yes.

### C4. SMA magnitude by window length

- **Figure** [c4_sma_magnitudes.png](out/c4_sma_magnitudes.png)
- **Script and parameters** [explanatory_figures.py](src/explanatory_figures.py), ID `c4`. 2, 3, and 6 taps over [0, π]. Magnitude at one or more frequencies.
- **What to look for** Three lengths show how nulls and sidelobes move with window length. The 2- and 3-tap curves cross at 2.636232 rad/sample, and gains at the marked nulls are at most 2.69 × 10⁻¹⁶.
- **Concept** K05.
- **Status** Done.
- **Website export** Pending review.

### C5. Finite exponential sum

- **Figure** [c5_finite_exponential_sum.png](out/c5_finite_exponential_sum.png)
- **Script and parameters** [explanatory_figures.py](src/explanatory_figures.py), ID `c5`. B = 5, 20, 100. Raw and peak-normalized magnitudes of finite sums.
- **What to look for** At θ = 1 the peak heights are 11, 41, and 201. The distances between the first nulls are 1.142397, 0.306497, and 0.062519 rad/sample. The largest error between the direct sum and closed form is 7.403 × 10⁻¹³.
- **Concept** K04.
- **Status** Done.
- **Website export** Pending review.

### C6. Noisy signal and DFT

- **Figure** [c6_noisy_signal_dft.png](out/c6_noisy_signal_dft.png)
- **Script and parameters** [explanatory_figures.py](src/explanatory_figures.py), ID `c6`. 500 samples, Gaussian noise standard deviation 0.1, seed 7. Same zero-padded causal filter as plot_revised.py.
- **What to look for** The noiseless input puts magnitudes 250, 125, 125, and 250 in bins 10, 100, 400, and 490 as predicted in the retrospective. In the noisy run, bin 100 drops from 124.848 in the input to 66.973, 0.307, and 11.648 for widths 3, 5, and 11. The small five-tap residual includes zero-padded startup effects.
- **Concept** K05.
- **Status** Done.
- **Website export** Pending review.

### B1. Phase as a shift

- **Figure** [b1_phase_shift.png](out/b1_phase_shift.png)
- **Script and parameters** [explanatory_figures.py](src/explanatory_figures.py), ID `b1`. Period-12 sinusoid and a pure delay.
- **What to look for** The second wave is a three-sample delay of the first. Magnitude stays at one within 2.22 × 10⁻¹⁶, and the unwrapped phase slope is −3. Phase mask threshold |H| < 0.01.
- **Concept** K06.
- **Status** Done.
- **Website export** Pending review.

### B2. Wave packet peaks

- **Figure** [b2_wave_packet.png](out/b2_wave_packet.png)
- **Script and parameters** [explanatory_figures.py](src/explanatory_figures.py), ID `b2`. Period-5 carrier, Gaussian σ = 25. Each envelope is normalized by its own peak.
- **What to look for** The input peaks at 200. The three-tap WMA peaks at 200.34 and the six-tap WMA at 198.84, matching the prior examples. At the carrier the exact delays are +0.344503 and −1.179585 samples.
- **Concept** K09.
- **Status** Done.
- **Website export** Pending review.

### B3. Effective weights

- **Figure** [b3_effective_weights.png](out/b3_effective_weights.png)
- **Script and parameters** [explanatory_figures.py](src/explanatory_figures.py), ID `b3`. Six-tap WMA, projected relative to the output phase and shown at the scale of the unnormalized taps.
- **What to look for** The period-50 projections are 5.870, 4.983, 3.996, 2.958, 1.914, 0.913. At period 5, the projections are 4.279, 4.436, −0.659, −2.967, −0.893, 0.713. Their weighted lags are +1.651253 and −1.179585 samples.
- **Concept** K09.
- **Status** Done.
- **Website export** Pending review.

### B4. Overshoot

- **Figure** [b4_overshoot.png](out/b4_overshoot.png)
- **Script and parameters** [explanatory_figures.py](src/explanatory_figures.py), ID `b4`. Seven-sample ramp-to-plateau example.
- **What to look for** The extrapolating output is 0, 1.5, 3, 4, 3.5, 3, 3, exactly as expected. The three-tap WMA rises to the plateau from below and peaks at 3.
- **Concept** K09.
- **Status** Done.
- **Website export** Pending review.

### B5. One zero’s delay

- **Figure** [b5_per_zero_delay.png](out/b5_per_zero_delay.png)
- **Script and parameters** [explanatory_figures.py](src/explanatory_figures.py), ID `b5`. Frequency-domain preview of the contribution of an individual zero.
- **What to look for** At θ = π, the full-circle averages for radii 0.5, 1, and 2 are 0, 0.5, and 1 sample. The plot masks delay where the factor magnitude is below 0.01. The mean at radius 1 excludes the singular point.
- **Concept** K10 preview.
- **Status** Done.
- **Website export** Pending review.

### B6. Equal magnitude, different delay

- **Figure** [b6_equal_magnitude.png](out/b6_equal_magnitude.png)
- **Script and parameters** [explanatory_figures.py](src/explanatory_figures.py), ID `b6`. Two pairs of causal two-tap filters.
- **What to look for** The magnitude curves within each pair differ by at most 1.33 × 10⁻¹⁵. The normalized pair starts at 1/3 and 2/3 sample. The unnormalized pair’s delays sum to one within 8.88 × 10⁻¹⁶. Group delay mask threshold |H| < 0.01.
- **Concept** K10 preview, K11.
- **Status** Done.
- **Website export** Pending review.

### B7. Autocorrelation overlap

- **Figure** [b7_autocorrelation.png](out/b7_autocorrelation.png)
- **Script and parameters** [explanatory_figures.py](src/explanatory_figures.py), ID `b7`. The worked K12 example with taps (1, 1/2).
- **What to look for** The sums of overlapping products are 0, 0.5, 1.25, 0.5, 0 at shifts −2 through 2. The autocorrelation transform and the squared magnitude agree within 8.88 × 10⁻¹⁶.
- **Concept** K12.
- **Status** Done.
- **Website export** Pending review.

### B8. SMA crossover and high-frequency band

- **Figure** [b8_sma_crossover.png](out/b8_sma_crossover.png)
- **Script and parameters** [explanatory_figures.py](src/explanatory_figures.py), ID `b8`. Separates the gain at a single frequency from the area over a band.
- **What to look for** Both gains are 0.25 at the 2.636232 rad/sample crossing. The integrals of squared magnitude over [π/2, π] are 0.285398 and 0.079154 for the two- and three-tap averages, matching the rough 0.29 and 0.08 estimates.
- **Concept** K05.
- **Status** Done.
- **Website export** Pending review.

### W1. Shift-invariance commuting square

- **Figure** [w1_shift_invariance.html](widgets/w1_shift_invariance.html)
- **Script and parameters** Self-contained HTML. Six circular samples and two operations.
- **What to look for** The averaging filter gives identical outputs along both paths. The default vector with the endpoint swap gives a largest gap of 5.00. The random-input button redraws both paths.
- **Concept** K02.
- **Status** Done.
- **Website export** Pending review.

### W2. Convolution wiring

- **Figure** [w2_convolution_wiring.html](widgets/w2_convolution_wiring.html)
- **Script and parameters** Self-contained HTML. Six circular samples and a three-wide average.
- **What to look for** There are 18 wires in the time-domain diagram and six in Fourier coordinates. Selecting an output highlights three time-domain inputs and one Fourier input. At output 0, the time-domain neighbors are 0, 5, and 4.
- **Concept** K02.
- **Status** Done.
- **Website export** Pending review.

### W3. FSP Chapters 3 and 4 side by side

- **Figure** [w3_fsp_chapters.html](widgets/w3_fsp_chapters.html)
- **Script and parameters** Self-contained HTML. The chapter correspondences listed in the master prompt.
- **What to look for** Eight rows show five section pairs and three unpaired sections. Selecting §3.6 highlights §4.5 in the same row.
- **Concept** Reading guide.
- **Status** Done.
- **Website export** Pending review.

### W4. Group delay explorer

- **Figure** [w4_group_delay_explorer.html](widgets/w4_group_delay_explorer.html)
- **Script and parameters** Self-contained HTML. SMA, WMA, and HMA, lengths 2–12. Defaults are three-tap WMA, ω₀ = 2, σ = 12.
- **What to look for** At the default three-tap WMA setting, the readouts give delay −0.853 samples, gain 0.308, and envelope shift −0.824 samples. At σ = 2 the shift is −0.362 samples. The HMA step reaches 1.278 and settles at 1.000. For all 33 combinations of filter and length, the impulse output matched the taps exactly and the largest pre-event output was 0. Group delay and peak-shift readouts are masked where |H| < 0.01.
- **Concept** K07, K09.
- **Status** Done.
- **Website export** Pending review.

### W5. Carrier and envelope

- **Figure** [w5_carrier_envelope.html](widgets/w5_carrier_envelope.html)
- **Script and parameters** Self-contained HTML. Fixed carrier with adjustable Gaussian width.
- **What to look for** The dashed Gaussian bounds the packet with carrier cos(2n). The default width is σ = 12 samples. The slider also displays σ = 6 when selected.
- **Concept** K07.
- **Status** Done.
- **Website export** Pending review.
