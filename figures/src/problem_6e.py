"""Problem 6(e): a d-point moving average with an adjustable start.

The filter is h[m] = 1/d for m = s, ..., s + d - 1 and 0 otherwise. Drag the
sliders to change d (number of points) and s (first index of the support),
and watch the filter, |H(omega)|, the phase, and the filtered signal update.

Reuses the signal and window from plot_revised.py and the filtering and
signal frequencies from problem_6d.py.
"""

import matplotlib.pyplot as plt
from matplotlib.widgets import Slider
import numpy as np
import numpy.typing as npt

from plot_revised import SAMPLES, get_data, uniform_h
from problem_6d import SIGNAL_FREQUENCIES, apply_filter


MAX_D = 20
S_RANGE = (-20, 5)
INITIAL_D = 3
INITIAL_S = -1


def frequency_response(
    taps: npt.ArrayLike, start: int, omega: npt.ArrayLike
) -> npt.NDArray[np.complex128]:
    """H(omega) = sum_m h[m] e^{-i omega m}, with h[start + j] = taps[j]."""
    taps = np.asarray(taps)
    m = start + np.arange(taps.size)
    return np.exp(-1j * np.outer(omega, m)) @ taps


def main() -> None:
    x = get_data(SAMPLES, rng=np.random.default_rng(7))
    n = np.arange(SAMPLES)
    omega = np.linspace(-np.pi, np.pi, 2000)

    fig = plt.figure(figsize=(15, 9))
    grid = fig.add_gridspec(2, 3, bottom=0.17, hspace=0.35)
    taps_ax = fig.add_subplot(grid[0, 0])
    mag_ax = fig.add_subplot(grid[0, 1])
    phase_ax = fig.add_subplot(grid[0, 2])
    time_ax = fig.add_subplot(grid[1, :])

    taps_ax.set(xlabel="m", ylabel="h[m]", xlim=(S_RANGE[0] - 1, S_RANGE[1] + MAX_D))
    taps_ax.axvline(0, color="gray", linewidth=0.8)
    taps_ax.grid(alpha=0.3)

    (mag_line,) = mag_ax.plot(omega, np.zeros_like(omega))
    mag_ax.set(xlim=(-np.pi, np.pi), ylim=(0, 1.15), xlabel=r"$\omega$", ylabel=r"$|H(\omega)|$")
    (phase_line,) = phase_ax.plot(omega, np.zeros_like(omega))
    phase_ax.set(
        xlim=(-np.pi, np.pi),
        ylim=(-np.pi - 0.2, np.pi + 0.2),
        xlabel=r"$\omega$",
        ylabel=r"phase $\phi(\omega)$",
    )
    for ax in (mag_ax, phase_ax):
        for label, w in SIGNAL_FREQUENCIES.items():
            ax.axvline(w, color="red", linestyle="--", linewidth=0.8)
        ax.set_xticks(
            [-np.pi, -np.pi / 2, 0, np.pi / 2, np.pi],
            [r"$-\pi$", r"$-\pi/2$", "0", r"$\pi/2$", r"$\pi$"],
        )
        ax.grid(alpha=0.3)
    for label, w in SIGNAL_FREQUENCIES.items():
        mag_ax.text(w, 1.05, label, color="red", ha="center")

    time_ax.plot(n, x, linewidth=0.8, alpha=0.5, label="original x[n]")
    (filtered_line,) = time_ax.plot(n, x, linewidth=1.2, label="filtered (h * x)[n]")
    time_ax.set(xlabel="n", xlim=(0, 150))
    time_ax.legend(loc="upper right")
    time_ax.grid(alpha=0.3)

    d_slider = Slider(
        fig.add_axes((0.2, 0.07, 0.6, 0.03)), "d (points)", 1, MAX_D,
        valinit=INITIAL_D, valstep=1, valfmt="%0.0f",
    )
    s_slider = Slider(
        fig.add_axes((0.2, 0.03, 0.6, 0.03)), "s (start)", *S_RANGE,
        valinit=INITIAL_S, valstep=1, valfmt="%0.0f",
    )

    stems = None

    def update(_value=None) -> None:
        nonlocal stems
        d, s = int(d_slider.val), int(s_slider.val)
        taps = uniform_h(d, d)
        m = s + np.arange(d)
        H = frequency_response(taps, s, omega)

        if stems is not None:
            stems.remove()
        stems = taps_ax.stem(m, taps)
        taps_ax.set_ylim(0, 1.1)
        taps_ax.set_title(f"h: support m = {s}, ..., {s + d - 1}")

        mag_line.set_ydata(np.abs(H))
        phase_line.set_ydata(np.angle(H))
        mag_ax.set_title(f"|H(ω)|, d = {d}")
        phase_ax.set_title(f"phase, s = {s}")

        filtered_line.set_ydata(apply_filter(x, taps, s))
        time_ax.set_title(f"{d}-point average starting at s = {s}")
        fig.canvas.draw_idle()

    d_slider.on_changed(update)
    s_slider.on_changed(update)
    update()
    plt.show()


if __name__ == "__main__":
    main()
