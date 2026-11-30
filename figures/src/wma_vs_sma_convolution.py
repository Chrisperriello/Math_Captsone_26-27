"""Convolve 3-, 4-, 5-, and 6-point WMA windows with the noisy signal.

Uses the same signal and seed as plot_revised.py and the filter definitions
from wma_vs_sma.py. Run normally to view, or export with:
    python wma_vs_sma_convolution.py --save-dir figures --no-show
"""

import argparse
from pathlib import Path

import matplotlib.pyplot as plt
import numpy as np

from plot_revised import SAMPLES, get_data
from problem_6d import apply_filter
from wma_vs_sma import WIDTHS, WMA_COLOR, weighted_moving_average_taps
from scrollable_plot import show_scrollable


def make_plots() -> plt.Figure:
    """Compare four causal WMA convolutions on one shared noisy input."""
    x = get_data(SAMPLES, rng=np.random.default_rng(7))
    n = np.arange(SAMPLES)
    fig, axes = plt.subplots(
        len(WIDTHS), 1, figsize=(13, 11), sharex=True, sharey=True,
        layout="constrained",
    )
    fig.suptitle("Convolution with the noisy signal from plot_revised.py")

    for ax, width in zip(axes, WIDTHS):
        ax.plot(n, x, color="gray", alpha=0.45, linewidth=0.8, label="Noisy input")
        taps = weighted_moving_average_taps(width)
        ax.plot(
            n, apply_filter(x, taps, 0), linewidth=1.3,
            color=WMA_COLOR, label=f"{width}-point WMA",
        )
        ax.set(title=f"{width}-point WMA", ylabel="Amplitude", xlim=(0, 150))
        ax.legend(loc="upper right", ncols=2)
        ax.grid(alpha=0.3)

    axes[-1].set_xlabel("Sample n (first 150 of 500 shown)")
    return fig


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--save-dir", type=Path, help="Export the convolution figure as a PNG")
    parser.add_argument("--no-show", action="store_true", help="Skip the browser viewer")
    args = parser.parse_args()
    plt.switch_backend("Agg")  # The browser viewer handles display.
    fig = make_plots()
    if args.save_dir is not None:
        args.save_dir.mkdir(parents=True, exist_ok=True)
        fig.savefig(args.save_dir / "wma_convolution.png", dpi=160)
    if args.no_show:
        plt.close("all")
    else:
        show_scrollable(fig, "WMA: convolution with the noisy signal")
        plt.close(fig)


if __name__ == "__main__":
    main()
