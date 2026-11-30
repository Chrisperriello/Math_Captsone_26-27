"""Plot a finite complex exponential sum (the Dirichlet kernel).

For fixed theta and B, this script compares the direct numerical sum

    E(theta, B, omega) = sum(exp(i*k*(theta - omega)), k=-B,...,B)

with its closed form.  Run with ``--sliders`` for an interactive theta/B view.
"""

from __future__ import annotations

import argparse

import matplotlib.pyplot as plt
from matplotlib.lines import Line2D
from matplotlib.widgets import Slider
import numpy as np
import numpy.typing as npt


DEFAULT_B_VALUES = (5, 20, 100)
DEFAULT_POINTS = 4000


def exponential_sum(
    theta: float, B: int, omega: npt.ArrayLike
) -> npt.NDArray[np.complex128]:
    """Evaluate E(theta, B, omega) directly using NumPy broadcasting."""
    if B < 1:
        raise ValueError("B must be a positive integer")

    omega_array = np.asarray(omega, dtype=float)
    k = np.arange(-B, B + 1)
    return np.exp(1j * np.multiply.outer(theta - omega_array, k)).sum(axis=-1)


def closed_form(
    theta: float, B: int, omega: npt.ArrayLike
) -> npt.NDArray[np.float64]:
    """Evaluate sin((2B+1)x/2) / sin(x/2), including removable limits.

    Wrapping x = theta - omega first handles every point congruent to zero
    modulo 2*pi, not just omega == theta.
    """
    if B < 1:
        raise ValueError("B must be a positive integer")

    omega_array = np.asarray(omega, dtype=float)
    delta = (theta - omega_array + np.pi) % (2 * np.pi) - np.pi
    denominator = np.sin(delta / 2)
    numerator = np.sin((2 * B + 1) * delta / 2)

    result = np.empty_like(delta)
    at_peak = np.isclose(delta, 0.0, rtol=0.0, atol=1e-14)
    np.divide(numerator, denominator, out=result, where=~at_peak)
    result[at_peak] = 2 * B + 1
    return result


def verify(theta: float, B_values: tuple[int, ...], points: int) -> None:
    """Print the peak values and direct-vs-closed-form errors."""
    omega = np.linspace(-np.pi, np.pi, points)
    for B in B_values:
        peak = exponential_sum(theta, B, np.array([theta]))[0]
        direct = exponential_sum(theta, B, omega)
        exact = closed_form(theta, B, omega)
        max_error = np.max(np.abs(direct.real - exact))
        max_imaginary = np.max(np.abs(direct.imag))
        print(
            f"B={B:3d}: E(theta)={peak.real:.0f}{peak.imag:+.0f}j "
            f"(expected {2 * B + 1}); "
            f"max formula error={max_error:.3e}, "
            f"max |Im(E)|={max_imaginary:.3e}"
        )


def comparison_plot(
    theta: float, B_values: tuple[int, ...], points: int
) -> plt.Figure:
    """Create raw and normalized comparison plots for several B values."""
    omega = np.linspace(-np.pi, np.pi, points)
    fig, (raw_axis, normalized_axis) = plt.subplots(2, 1, figsize=(11, 8), sharex=True)

    for B in B_values:
        numerical = np.abs(exponential_sum(theta, B, omega))
        formula = np.abs(closed_form(theta, B, omega))

        (line,) = raw_axis.plot(omega, numerical, label=f"B={B}")
        raw_axis.plot(omega, formula, "--", color=line.get_color(), linewidth=1)
        normalized_axis.plot(
            omega, numerical / (2 * B + 1), color=line.get_color(), label=f"B={B}"
        )

    for axis in (raw_axis, normalized_axis):
        axis.axvline(theta, linestyle=":", color="black", alpha=0.7)
        axis.grid(alpha=0.25)

    style_keys = [
        Line2D([], [], color="gray", label="direct sum"),
        Line2D([], [], color="gray", linestyle="--", label="closed form"),
        Line2D([], [], color="black", linestyle=":", label=r"$\omega=\theta$"),
    ]
    value_legend = raw_axis.legend(title="Bandwidth", loc="upper right")
    raw_axis.add_artist(value_legend)
    raw_axis.legend(handles=style_keys, loc="upper left")
    raw_axis.set_ylabel(r"$|E_{\theta,B}(\omega)|$")
    raw_axis.set_title(rf"Finite exponential sum, $\theta={theta:.3f}$")

    normalized_axis.legend(title="Bandwidth", loc="upper right")
    normalized_axis.set_xlabel(r"$\omega$")
    normalized_axis.set_ylabel(r"$|E_{\theta,B}(\omega)|/(2B+1)$")
    normalized_axis.set_xlim(-np.pi, np.pi)
    normalized_axis.set_xticks(
        [-np.pi, -np.pi / 2, 0, np.pi / 2, np.pi],
        [r"$-\pi$", r"$-\pi/2$", "0", r"$\pi/2$", r"$\pi$"],
    )
    fig.tight_layout()
    return fig


def slider_plot(theta: float, B: int, points: int) -> tuple[plt.Figure, Slider, Slider]:
    """Create an interactive plot controlled by theta and B sliders."""
    omega = np.linspace(-np.pi, np.pi, points)
    magnitude = np.abs(exponential_sum(theta, B, omega))

    fig, axis = plt.subplots(figsize=(11, 6))
    fig.subplots_adjust(bottom=0.23)
    (sum_line,) = axis.plot(omega, magnitude, label="direct sum")
    (formula_line,) = axis.plot(
        omega, np.abs(closed_form(theta, B, omega)), "--", label="closed form"
    )
    peak_line = axis.axvline(theta, linestyle=":", color="black", label=r"$\omega=\theta$")
    axis.set(
        xlim=(-np.pi, np.pi),
        ylim=(0, 1.05 * (2 * B + 1)),
        xlabel=r"$\omega$",
        ylabel=r"$|E_{\theta,B}(\omega)|$",
        title=rf"Finite exponential sum: $\theta={theta:.3f}$, $B={B}$",
    )
    axis.grid(alpha=0.25)
    axis.legend()

    theta_axis = fig.add_axes((0.18, 0.11, 0.68, 0.035))
    B_axis = fig.add_axes((0.18, 0.05, 0.68, 0.035))
    theta_slider = Slider(theta_axis, r"$\theta$", -np.pi, np.pi, valinit=theta)
    B_slider = Slider(B_axis, "B", 1, 100, valinit=B, valstep=1, valfmt="%0.0f")

    def update(_value: float) -> None:
        new_theta = theta_slider.val
        new_B = int(B_slider.val)
        sum_line.set_ydata(np.abs(exponential_sum(new_theta, new_B, omega)))
        formula_line.set_ydata(np.abs(closed_form(new_theta, new_B, omega)))
        peak_line.set_xdata([new_theta, new_theta])
        axis.set_ylim(0, 1.05 * (2 * new_B + 1))
        axis.set_title(
            rf"Finite exponential sum: $\theta={new_theta:.3f}$, $B={new_B}$"
        )
        fig.canvas.draw_idle()

    theta_slider.on_changed(update)
    B_slider.on_changed(update)
    return fig, theta_slider, B_slider


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--theta", type=float, default=1.0, help="theta in [-pi, pi]")
    parser.add_argument(
        "--points", type=int, default=DEFAULT_POINTS, help="number of omega grid points"
    )
    parser.add_argument(
        "--sliders", action="store_true", help="show an interactive theta/B plot"
    )
    parser.add_argument(
        "--no-show", action="store_true", help="run checks without opening a plot"
    )
    return parser.parse_args()


def main() -> None:
    args = parse_args()
    if not -np.pi <= args.theta <= np.pi:
        raise ValueError("theta must lie in [-pi, pi]")
    if args.points < 2:
        raise ValueError("points must be at least 2")

    verify(args.theta, DEFAULT_B_VALUES, args.points)
    if args.no_show:
        return

    if args.sliders:
        # Keep widget references alive until the window closes.
        _fig, _theta_slider, _B_slider = slider_plot(args.theta, B=20, points=args.points)
    else:
        comparison_plot(args.theta, DEFAULT_B_VALUES, args.points)
    plt.show()


if __name__ == "__main__":
    main()
