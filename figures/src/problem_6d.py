"""Problem 6(d): apply the 2-point and 3-point moving averages to

    x[n] = sin(2 pi n / 50) + (1/2) sin(2 pi n / 5) + eps[n]

and plot the original and filtered signals together, next to each filter's
|H(omega)| with the signal's two frequencies marked.

Reuses the signal and window from plot_revised.py and the frequency responses
from frequency_response.py.
"""

import matplotlib.pyplot as plt
import numpy as np
import numpy.typing as npt

from frequency_response import three_point_average, two_point_average
from plot_revised import SAMPLES, get_data, uniform_h


# Each filter is (taps, start), meaning h[start + j] = taps[j].
FILTERS = {
    "2-point avg  (h[0] = h[1] = 1/2)": (uniform_h(2, 2), 0, two_point_average),
    "3-point avg  (h[-1] = h[0] = h[1] = 1/3)": (uniform_h(3, 3), -1, three_point_average),
}

# The two pure frequencies in the signal, in radians per sample.
SIGNAL_FREQUENCIES = {"2π/50": 2 * np.pi / 50, "2π/5": 2 * np.pi / 5}


def apply_filter(
    x: npt.ArrayLike, taps: npt.ArrayLike, start: int
) -> npt.NDArray[np.float64]:
    """Return (h * x)[n] for n = 0, ..., len(x) - 1, treating x as 0 outside.

    np.convolve indexes taps from 0, so full[k] = (h * x)[k + start].
    """
    values = np.asarray(x, dtype=float)
    full = np.convolve(values, taps, mode="full")
    offset = max(-start, 0)
    padded = np.concatenate([np.zeros(max(start, 0)), full, np.zeros(offset)])
    return padded[offset : offset + values.size]


def main() -> None:
    x = get_data(SAMPLES, rng=np.random.default_rng(7))
    n = np.arange(SAMPLES)
    omega = np.linspace(-np.pi, np.pi, 2000)

    fig, axes = plt.subplots(
        len(FILTERS), 2, figsize=(14, 8), gridspec_kw={"width_ratios": [2, 1]}
    )
    fig.suptitle("Problem 6(d): moving averages on the noisy two-frequency signal")

    for row, (name, (taps, start, H)) in zip(axes, FILTERS.items()):
        time_ax, freq_ax = row

        time_ax.plot(n, x, linewidth=0.8, alpha=0.5, label="original x[n]")
        time_ax.plot(n, apply_filter(x, taps, start), linewidth=1.2, label="filtered (h * x)[n]")
        time_ax.set(title=name, xlabel="n", xlim=(0, 150))
        time_ax.legend(loc="upper right")
        time_ax.grid(alpha=0.3)

        freq_ax.plot(omega, np.abs(H(omega)))
        for label, w in SIGNAL_FREQUENCIES.items():
            freq_ax.axvline(w, color="red", linestyle="--", linewidth=0.8)
            freq_ax.text(w, 1.05, label, color="red", ha="center")
        freq_ax.set(
            xlim=(0, np.pi),
            ylim=(0, 1.15),
            xlabel=r"$\omega$",
            ylabel=r"$|H(\omega)|$",
        )
        freq_ax.set_xticks(
            [0, np.pi / 2, np.pi], ["0", r"$\pi/2$", r"$\pi$"]
        )
        freq_ax.grid(alpha=0.3)

    fig.tight_layout()
    plt.show()


if __name__ == "__main__":
    main()
