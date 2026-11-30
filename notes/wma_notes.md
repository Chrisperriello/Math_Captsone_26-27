# Reading the WMA charts

The response charts and convolution charts now use only weighted moving
averages. The four filters are:

- 3-point WMA: `[3, 2, 1] / 6`
- 4-point WMA: `[4, 3, 2, 1] / 10`
- 5-point WMA: `[5, 4, 3, 2, 1] / 15`
- 6-point WMA: `[6, 5, 4, 3, 2, 1] / 21`

The first and largest weight multiplies the current sample. The other weights
multiply successively older samples. Every filter sums to one, so it preserves
a constant signal after the startup samples.

Run `.venv/bin/python wma_vs_sma.py` to view magnitude, phase, and group delay.
Run `.venv/bin/python wma_vs_sma_convolution.py` to view each WMA convolved with
the noisy signal from `plot_revised.py`. Both commands open the scrollable
browser viewer. Add `--save-dir figures --no-show` to save a PNG instead.

In the magnitude charts, a value near 1 means that frequency passes through;
a value near 0 means it is strongly removed. The red markers show the two
sinusoidal frequencies in the noisy input. Phase shows the phase shift at each
frequency, and group delay shows the local delay in samples.

In the convolution charts, gray is the original noisy input and blue is the
WMA result. Increasing the number of points generally smooths more and adds
more lag. The same seeded noisy input is used for all four filters so the
results can be compared directly.
