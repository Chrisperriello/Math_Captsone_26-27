# Research website captions

### C1. Simple and weighted moving averages by length

For the same number of taps, the weighted moving average has less delay at low frequencies, and the two filters attenuate the faster oscillation by different amounts. Phase and group delay are masked where the response magnitude is below 0.01. [Figure](../figures/out/c1_sma_wma_responses.png)

### C2. Moving averages on the same noisy input

The simple and weighted averages both retain the slow swing in the signal. Once its window fills, the five-tap simple average cancels the period-five sinusoid while some random noise remains visible. [Figure](../figures/out/c2_sma_wma_convolution.png)

### C3. Same support, different lag

The three-tap weighted moving average has less delay at low frequencies, and its delay varies with frequency. The simple average’s π phase steps mark sign flips, and phase and group delay are masked where the response magnitude is below 0.01. [Figure](../figures/out/c3_three_tap_delay.png)
