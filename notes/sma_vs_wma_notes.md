# Reading the SMA and WMA comparisons

Run `.venv/bin/python wma_vs_sma.py` for magnitude, phase, and group delay.
Run `.venv/bin/python wma_vs_sma_convolution.py` for convolution with the noisy
signal. Add `--save-dir figures --no-show` to either command to save its figure.

Each script opens a local browser viewer with vertical and horizontal scrolling.
Use the zoom slider to adjust the size, and Shift + scroll to move sideways.

Each column in the response figure compares the same window length: 3, 4, 5,
or 6. Blue is WMA and orange is SMA. Each row in the convolution figure uses
these same colors, with the original noisy input in gray.

## What is being averaged?

Both filters are causal: they use the current sample and past samples. For a
window of length d,

- SMA uses h[k] = 1/d for k = 0, ..., d-1.
- WMA uses h[k] = (d-k)/(d(d+1)/2) for k = 0, ..., d-1.
- Convolution is y[n] = sum over k of h[k] x[n-k].

Thus the 4-point WMA is [4, 3, 2, 1]/10, the 5-point WMA is
[5, 4, 3, 2, 1]/15, and the 6-point WMA is [6, 5, 4, 3, 2, 1]/21.
The largest WMA weight multiplies the newest sample. Every window sums to one,
so a constant input is preserved after startup.

## Reading the three response graphs

**Magnitude, |H(omega)|:** A sinusoid at frequency omega has its amplitude
multiplied by this height. A height of 1 preserves it, 0.5 halves it, and 0
removes it. The red lines mark the two sinusoids in our input: 2*pi/50 is the
slow wave and 2*pi/5 is the fast ripple. Negative frequencies mirror positive
ones because the taps are real.

**Phase, phi(omega):** This is the phase shift, in radians, added to each
sinusoid. A negative phase near zero corresponds to lag. For a pure sinusoid,
the equivalent delay is -phi(omega)/omega, modulo a full period; phase itself
is not measured in samples. Phase branches can differ by multiples of 2*pi.
At a response zero, no sinusoid survives and its phase is undefined. The SMA's
phase jumps across its zeros are expected.

**Group delay, tau(omega) = -d phi/d omega:** This measures the local phase
slope and describes the delay of a narrow band envelope around that frequency.
SMA has constant group delay (d-1)/2 samples wherever its response is nonzero,
because its taps are symmetric. WMA's asymmetric weights give a curved phase
and frequency-dependent group delay. Near zero frequency, its delay is
(d-1)/3 samples, so the slow variation generally responds sooner than with SMA.
A negative WMA group delay at some frequencies does not mean it uses future
samples; this is a causal filter and attenuates and reshapes the input.

The script masks phase and group delay when |H| < 0.01. It computes group delay
directly from H and its derivative to avoid numerical spikes at SMA phase jumps.

## What to look for in the convolution plots

The shared input is
x[n] = sin(2*pi*n/50) + 0.5*sin(2*pi*n/5) + noise[n],
with noise standard deviation 0.1 and the same random seed (7) used in
plot_revised.py. All eight filters use the identical 500 input samples; the
plots zoom in on the first 150. No time shift is removed, so lag remains visible.

These gains predict the steady-state sinusoidal amplitudes in the outputs:

| Points | SMA slow gain | WMA slow gain | SMA fast gain | WMA fast gain |
| --- | --- | --- | --- | --- |
| 3 | 0.995 | 0.996 | 0.539 | 0.626 |
| 4 | 0.990 | 0.992 | 0.250 | 0.425 |
| 5 | 0.984 | 0.988 | 0.000 | 0.284 |
| 6 | 0.977 | 0.983 | 0.167 | 0.234 |

The input fast sinusoid has amplitude 0.5, so multiply the fast gain by 0.5
to predict its output amplitude. For example, the 5-point WMA leaves about
0.142 amplitude of fast ripple. The 5-point SMA averages one full period of
that sinusoid and cancels it exactly once its window is full. Random noise
remains, so its output will not be a perfectly smooth sine wave.

Larger windows reduce independent noise variance, but suppressing a particular
sinusoid is not monotonic in window length: the 6-point SMA leaves more of the
period-5 ripple than the 5-point SMA. For a fixed length, SMA suppresses white
noise more than this WMA; WMA emphasizes recent values and has less lag near
zero frequency. Both preserve most of the slow wave for these window lengths.

The first d-1 output samples use zeros for unavailable past input, so they are
startup transients. The saved output keeps samples n = 0, ..., 499 and omits
the convolution tail after the input ends.
