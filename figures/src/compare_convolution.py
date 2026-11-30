"""Rebuild C2 from the repo root with python -m figures.src.compare_convolution."""

import argparse
from pathlib import Path

import matplotlib.pyplot as plt
import numpy as np

from figures.src.compare_responses import COLORS, OUT
from figures.src.plot_revised import SAMPLES, get_data
from lib.filters import sma, wma


def make_figure():
    """Apply both causal filters to the original seeded noisy signal."""
    signal = get_data(SAMPLES, rng=np.random.default_rng(7))
    samples = np.arange(150)
    fig, axes = plt.subplots(4, 1, sharex=True, sharey=True, figsize=(13, 9), layout="constrained")
    fig.suptitle("Moving averages on the same noisy input", fontsize=16, fontweight="bold")
    for width, ax in enumerate(axes, start=3):
        ax.axvspan(0, width - 1, color="0.9", zorder=0)
        ax.plot(samples, signal[samples], color="0.6", alpha=0.65, lw=1, label="Noisy input")
        for label, taps in (("SMA", sma(width)), ("WMA", wma(width))):
            output = np.convolve(signal, taps)
            ax.plot(samples, output[samples], color=COLORS[label], lw=1.5, label=label)
        ax.set(title=f"{width} taps", ylabel="Amplitude", xlim=(0, 149))
        ax.grid(alpha=0.22)
    axes[0].legend(loc="upper right", ncols=3, frameon=False)
    axes[-1].set_xlabel("Sample")
    fig.supxlabel("Shading ends at the first sample with a full filter window.", fontsize=10)
    return fig


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--output", type=Path, default=OUT / "c2_sma_wma_convolution.png")
    args = parser.parse_args()
    args.output.parent.mkdir(parents=True, exist_ok=True)
    fig = make_figure()
    fig.savefig(args.output, dpi=160)
    plt.close(fig)


if __name__ == "__main__":
    main()
