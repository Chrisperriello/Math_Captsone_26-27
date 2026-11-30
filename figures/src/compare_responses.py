"""Rebuild C1 or C3 from the repo root with python -m figures.src.compare_responses."""

import argparse
from pathlib import Path

import matplotlib.pyplot as plt
import numpy as np

from lib.filters import MAGNITUDE_FLOOR, freq_response, group_delay, sma, wma

OUT = Path(__file__).resolve().parents[1] / "out"
COLORS = {"SMA": "#b45309", "WMA": "#1d5f9b"}
FAST_AND_SLOW = (2 * np.pi / 50, 2 * np.pi / 5)


def make_figure(detail=False):
    """Compare causal averages with matched lengths."""
    widths = (3,) if detail else (3, 4, 5, 6)
    w = np.linspace(-np.pi, np.pi, 2001) if detail else np.linspace(0, np.pi, 4001)
    fig, axes = plt.subplots(
        3, len(widths), sharex=True, sharey="row", squeeze=False,
        figsize=(9, 8) if detail else (16, 8), layout="constrained",
    )
    fig.suptitle(
        "Same support, different lag" if detail else "Simple and weighted moving averages",
        fontsize=16, fontweight="bold",
    )
    for column, length in enumerate(widths):
        magnitude_ax, phase_ax, delay_ax = axes[:, column]
        for label, taps in (("SMA", sma(length)), ("WMA", wma(length))):
            response = freq_response(taps, w)
            magnitude = np.abs(response)
            phase = np.angle(response)
            phase[magnitude < MAGNITUDE_FLOOR] = np.nan
            for ax, values in (
                (magnitude_ax, magnitude), (phase_ax, phase), (delay_ax, group_delay(taps, w))
            ):
                ax.plot(w, values, label=label, color=COLORS[label], lw=1.7)
        magnitude_ax.set_title(f"{length} taps")
        magnitude_ax.set_ylim(0, 1.08)
        for ax in axes[:, column]:
            ax.axhline(0, color="0.6", lw=0.6, zorder=0)
            ax.grid(alpha=0.22)
            for frequency in FAST_AND_SLOW:
                ax.axvline(frequency, color="#b91c1c", lw=0.85, ls="--", alpha=0.72)
        for frequency, label in zip(FAST_AND_SLOW, (r"$2\pi/50$", r"$2\pi/5$")):
            magnitude_ax.text(frequency, 1.05, label, color="#991b1b", va="top")
        if detail:
            magnitude_ax.legend(loc="upper right", frameon=False)
            delay_ax.set_xticks(
                [-np.pi, -np.pi / 2, 0, np.pi / 2, np.pi],
                [r"$-\pi$", r"$-\pi/2$", "0", r"$\pi/2$", r"$\pi$"],
            )
        else:
            delay_ax.set_xticks([0, np.pi / 2, np.pi], ["0", r"$\pi/2$", r"$\pi$"])
        delay_ax.set_xlim(w[0], w[-1])
        delay_ax.set_xlabel("Frequency (rad/sample)")
    if not detail:
        axes[0, -1].legend(loc="upper right", frameon=False)
    for ax, label in zip(axes[:, 0], ("Magnitude", "Phase (rad)", "Group delay (samples)")):
        ax.set_ylabel(label)
    caption = "Phase and group delay masked where |H| < 0.01."
    if detail:
        caption += " The SMA’s π phase steps at ±2π/3 mark sign flips."
    fig.supxlabel(caption, fontsize=10)
    return fig


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--detail", action="store_true", help="Build the two-sided three-tap figure")
    parser.add_argument("--output", type=Path)
    args = parser.parse_args()
    default = "c3_three_tap_delay.png" if args.detail else "c1_sma_wma_responses.png"
    output = args.output or OUT / default
    output.parent.mkdir(parents=True, exist_ok=True)
    fig = make_figure(args.detail)
    fig.savefig(output, dpi=160)
    plt.close(fig)


if __name__ == "__main__":
    main()
