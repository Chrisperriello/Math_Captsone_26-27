"""Problem 6(a): plot |H(omega)| for the filters from Problem 5.

Each filter's frequency response is its own function, using

    H(omega) = sum_m h[m] e^{-i omega m}.

Run the script, click a filter on the left to switch between them, and drag
the slider to move omega between -pi and pi.
"""

import matplotlib.pyplot as plt
from matplotlib.widgets import RadioButtons, Slider
import numpy as np


def identity(omega):
    """5(a): h[0] = 1  ->  H(omega) = 1."""
    return np.ones_like(omega, dtype=complex)


def shift(omega):
    """5(b): h[1] = 1  ->  H(omega) = e^{-i omega}."""
    return np.exp(-1j * omega)


def two_point_average(omega):
    """5(c): h[0] = h[1] = 1/2  ->  H(omega) = (1 + e^{-i omega}) / 2."""
    return (1 + np.exp(-1j * omega)) / 2


def three_point_average(omega):
    """5(d): h[-1] = h[0] = h[1] = 1/3  ->  H(omega) = (e^{i omega} + 1 + e^{-i omega}) / 3."""
    return (np.exp(1j * omega) + 1 + np.exp(-1j * omega)) / 3


FILTERS = {
    "(a) identity": identity,
    "(b) shift": shift,
    "(c) 2-point avg": two_point_average,
    "(d) 3-point avg": three_point_average,
}


def main():
    omega = np.linspace(-np.pi, np.pi, 2000)
    first_name = next(iter(FILTERS))

    fig, ax = plt.subplots(figsize=(10, 5))
    fig.subplots_adjust(left=0.3, bottom=0.2)
    (line,) = ax.plot(omega, np.abs(FILTERS[first_name](omega)))
    ax.set(
        xlim=(-np.pi, np.pi),
        ylim=(0, 1.1),
        xlabel=r"$\omega$",
        ylabel=r"$|H(\omega)|$",
        title=first_name,
    )
    ax.set_xticks(
        [-np.pi, -np.pi / 2, 0, np.pi / 2, np.pi],
        [r"$-\pi$", r"$-\pi/2$", "0", r"$\pi/2$", r"$\pi$"],
    )
    ax.grid(alpha=0.3)

    (point,) = ax.plot([], [], "o", color="red")

    radio_ax = fig.add_axes((0.03, 0.4, 0.2, 0.25))
    radio = RadioButtons(radio_ax, list(FILTERS))
    slider_ax = fig.add_axes((0.3, 0.04, 0.6, 0.04))
    slider = Slider(slider_ax, r"$\omega$", -np.pi, np.pi, valinit=0)

    def update(_value=None):
        H = FILTERS[radio.value_selected]
        w = slider.val
        magnitude = abs(H(np.array([w]))[0])
        line.set_ydata(np.abs(H(omega)))
        point.set_data([w], [magnitude])
        ax.set_title(
            rf"{radio.value_selected}:   $\omega = {w:.3f}$,   $|H(\omega)| = {magnitude:.3f}$"
        )
        fig.canvas.draw_idle()

    radio.on_clicked(update)
    slider.on_changed(update)
    update()
    plt.show()


if __name__ == "__main__":
    main()
