"""Plot causal WMA windows of lengths 3, 4, 5, and 6.

For width d, the WMA weights are d, d-1, ..., 1, normalized to sum to one.
The first tap multiplies the current sample. Plots show magnitude, phase, and
group delay. For convolution with the noisy signal, run
wma_vs_sma_convolution.py.

Run normally for a scrollable browser viewer, or export with:
    python wma_vs_sma.py --save-dir figures --no-show
"""

import argparse
from pathlib import Path

import matplotlib.pyplot as plt
import numpy as np

from problem_6d import SIGNAL_FREQUENCIES
from problem_6e import frequency_response
from scrollable_plot import show_scrollable


WIDTHS = (3, 4, 5, 6)
ZERO_TOLERANCE = 1e-2
WMA_COLOR = "tab:blue"


def weighted_moving_average_taps(width: int) -> np.ndarray:
    """Return normalized causal WMA taps, newest sample first."""
    if width <= 0:
        raise ValueError("width must be positive")
    weights = np.arange(width, 0, -1, dtype=float)
    return weights / weights.sum()


def make_plots() -> plt.Figure:
    """Build the magnitude, phase, and group delay comparisons."""
    omega = np.linspace(-np.pi, np.pi, 4001)

    response_fig, axes = plt.subplots(
        3, len(WIDTHS), figsize=(17, 10), sharex=True, sharey="row",
        layout="constrained",
    )
    response_fig.suptitle("Weighted moving averages with 3, 4, 5, and 6 points")

    for col, width in enumerate(WIDTHS):
        mag_ax, phase_ax, delay_ax = axes[:, col]
        taps = weighted_moving_average_taps(width)
        mag_ax.set_title(
            f"{width}-point WMA: "
            + "["
            + ", ".join(str(value) for value in range(width, 0, -1))
            + f"]/{int(width * (width + 1) / 2)}"
        )

        H = frequency_response(taps, 0, omega)
        undefined = np.abs(H) < ZERO_TOLERANCE
        phase = np.unwrap(np.angle(H))
        phase -= phase[omega.size // 2]  # Anchor phase at H(0) = 1.
        phase[undefined] = np.nan

        # -Im(H'/H) = Re(sum m*h[m]*exp(-i*w*m) / H).
        moment_response = frequency_response(np.arange(width) * taps, 0, omega)
        ratio = np.full_like(H, np.nan)
        np.divide(moment_response, H, out=ratio, where=~undefined)
        tau = ratio.real

        mag_ax.plot(omega, np.abs(H), color=WMA_COLOR)
        phase_ax.plot(omega, phase, color=WMA_COLOR)
        delay_ax.plot(omega, tau, color=WMA_COLOR)

        mag_ax.set(ylim=(0, 1.15))
        delay_ax.set(xlim=(-np.pi, np.pi), xlabel=r"$\omega$ (radians/sample)")
        delay_ax.set_xticks(
            [-np.pi, -np.pi / 2, 0, np.pi / 2, np.pi],
            [r"$-\pi$", r"$-\pi/2$", "0", r"$\pi/2$", r"$\pi$"],
        )
        for ax in (mag_ax, phase_ax, delay_ax):
            for w in SIGNAL_FREQUENCIES.values():
                ax.axvline(w, color="red", linestyle="--", linewidth=0.8)
            ax.axhline(0, color="gray", linewidth=0.8)
            ax.grid(alpha=0.3)
        for label, w in SIGNAL_FREQUENCIES.items():
            mag_ax.text(w, 1.05, label, color="red", ha="center", fontsize=9)

    axes[0, 0].set_ylabel(r"Magnitude $|H(\omega)|$")
    axes[1, 0].set_ylabel(r"Unwrapped phase $\phi(\omega)$ (radians)")
    axes[2, 0].set_ylabel(r"Group delay $\tau(\omega)$ (samples)")
    return response_fig


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--save-dir", type=Path, help="Export the response figure as a PNG")
    parser.add_argument("--no-show", action="store_true", help="Skip the browser viewer")
    args = parser.parse_args()
    plt.switch_backend("Agg")  # The browser viewer handles display.
    response_fig = make_plots()
    if args.save_dir is not None:
        args.save_dir.mkdir(parents=True, exist_ok=True)
        response_fig.savefig(args.save_dir / "wma_responses.png", dpi=160)
    if args.no_show:
        plt.close("all")
    else:
        show_scrollable(response_fig, "WMA: magnitude, phase, and group delay")
        plt.close(response_fig)


if __name__ == "__main__":
    main()
