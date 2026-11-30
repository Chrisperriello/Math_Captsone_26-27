"""Render the remaining Phase 4 PNGs from the repository root."""

import argparse
from pathlib import Path

import matplotlib.pyplot as plt
import numpy as np

from figures.src.dirichlet_kernel import comparison_plot, verify
from figures.src.plot_revised import SAMPLES, dft, filter_moving_average, get_data
from lib.filters import (
    MAGNITUDE_FLOOR, freq_response, group_delay, per_zero_group_delay, sma, wma,
)

OUT = Path(__file__).resolve().parents[1] / "out"
W = np.linspace(0, np.pi, 4001)
BLUE, ORANGE, GREEN = "#1d5f9b", "#b45309", "#18735c"


def layout(title, rows=1, cols=1, size=(9, 5), caption=None):
    fig, axes = plt.subplots(rows, cols, figsize=size, squeeze=False, layout="constrained")
    fig.suptitle(title, fontsize=16, fontweight="bold")
    for ax in axes.flat:
        ax.grid(alpha=0.23)
    if caption:
        fig.supxlabel(caption, fontsize=9)
    return fig, axes


def frequency_axis(ax):
    ax.set(xlim=(0, np.pi), xlabel="Frequency (rad/sample)")
    ax.set_xticks([0, np.pi / 2, np.pi], ["0", "π/2", "π"])


def c4():
    fig, axes = layout("SMA magnitude by window length")
    ax = axes[0, 0]
    for d, color in zip((2, 3, 6), (BLUE, ORANGE, GREEN)):
        ax.plot(W, np.abs(freq_response(sma(d), W)), color=color, label=f"{d} taps")
        zeros = 2 * np.pi * np.arange(1, d // 2 + 1) / d
        gains = np.abs(freq_response(sma(d), zeros))
        ax.scatter(zeros, gains, color=color, s=20, clip_on=False)
        print(f"C4 d={d}: zero locations {zeros.round(8)}, max residual {max(gains):.3g}")
    ax.axvline(2 * np.arccos(1 / 4), ls="--", color="0.35", label="2- and 3-tap crossing")
    ax.set_ylabel("Magnitude")
    ax.legend(frameon=False)
    frequency_axis(ax)
    return fig


def c5():
    theta, widths = 1.0, (5, 20, 100)
    verify(theta, widths, 4000)
    null_widths = [4 * np.pi / (2 * b + 1) for b in widths]
    print(f"C5 first-null widths: {np.round(null_widths, 6)}")
    fig = comparison_plot(theta, widths, 4000)
    peak_axis = fig.axes[0]
    colors = [line.get_color() for line in peak_axis.lines[0:6:2]]
    for b, color in zip(widths, colors):
        peak_axis.scatter(theta, 2 * b + 1, color=color, s=18, zorder=5)
    return fig


def c6():
    n = np.arange(SAMPLES)
    x = get_data(SAMPLES, rng=np.random.default_rng(7))
    signal = np.sin(2 * np.pi * n / 50) + 0.5 * np.sin(2 * np.pi * n / 5)
    spectrum = np.abs(dft(signal))
    bins = np.argsort(spectrum)[-4:]
    np.testing.assert_array_equal(np.sort(bins), [10, 100, 400, 490])
    np.testing.assert_allclose(spectrum[[10, 100, 400, 490]], [250, 125, 125, 250])
    print(f"C6 noiseless bins [10, 100, 400, 490]: {spectrum[[10, 100, 400, 490]].round(6)}")
    fig, axes = layout("The noisy two-tone experiment", 4, 2, (12, 9),
                      "Causal averaging uses zero padding at startup. The DFT uses all 500 output samples.")
    for row, length in enumerate((1, 3, 5, 11)):
        y = filter_moving_average(x, length)
        magnitude = np.abs(dft(y))
        print(f"C6 {length} taps: plotted bin magnitudes {magnitude[[10, 100]].round(6)}")
        axes[row, 0].plot(n[:150], y[:150], color=BLUE)
        axes[row, 0].set(ylabel="Amplitude", title="Noisy input" if length == 1 else f"{length}-tap SMA",
                         ylim=(-1.7, 1.7))
        axes[row, 1].plot(n[:251], magnitude[:251], color=ORANGE)
        for k in (10, 100):
            axes[row, 1].axvline(k, color="0.45", ls="--", lw=0.8)
        axes[row, 1].set(ylabel="DFT magnitude", ylim=(0, 270), xlim=(0, 250))
    axes[-1, 0].set_xlabel("Sample")
    axes[-1, 1].set_xlabel("Bin (nonnegative frequencies)")
    return fig


def b1():
    fig, axes = layout("A three-sample delay", 3, size=(9, 8),
                      caption="Phase mask threshold: |H| < 0.01. The magnitude is one everywhere.")
    n = np.arange(36)
    axes[0, 0].plot(n, np.cos(2 * np.pi * n / 12), label="Input", color=BLUE)
    axes[0, 0].plot(n, np.cos(2 * np.pi * (n - 3) / 12), label="Delayed", color=ORANGE)
    axes[0, 0].set(xlabel="Sample", ylabel="Amplitude")
    axes[0, 0].legend(frameon=False)
    h = [0, 0, 0, 1]
    response = freq_response(h, W)
    phase = np.unwrap(np.angle(response))
    axes[1, 0].plot(W, np.abs(response), color=BLUE)
    axes[1, 0].set(ylabel="Magnitude", ylim=(0, 1.1))
    axes[2, 0].plot(W, phase, color=ORANGE)
    axes[2, 0].set_ylabel("Unwrapped phase (rad)")
    for ax in axes[1:, 0]:
        frequency_axis(ax)
    print(f"B1 max magnitude error {max(abs(abs(response)-1)):.3g}; phase slope {np.polyfit(W, phase, 1)[0]:.9f}")
    return fig


def b2():
    fig, axes = layout("Where the wave packet peaks", 1, 2, (11, 4.5),
                      "Envelopes are scaled to the same peak height.")
    n = np.linspace(120, 280, 16001)
    omega = 2 * np.pi / 5
    envelope = np.exp(-0.5 * ((n - 200) / 25) ** 2)
    for ax, length, color in zip(axes.flat, (3, 6), (BLUE, ORANGE)):
        h = wma(length)
        k = np.arange(length)
        delayed_envelopes = np.exp(-0.5 * ((n[:, None] - k - 200) / 25) ** 2)
        output = np.abs(delayed_envelopes @ (h * np.exp(-1j * omega * k)))
        peak = n[np.argmax(output)]
        print(f"B2 {length} taps: envelope peak {peak:.2f}, delay {group_delay(h, omega):.6f}")
        ax.plot(n, envelope, ls="--", color="0.4", label="Input")
        ax.plot(n, output / output.max(), color=color, label=f"{length}-tap WMA")
        ax.axvline(200, color="0.45", ls="--")
        ax.axvline(peak, color=color)
        ax.set(xlim=(194, 206), ylim=(0.96, 1.003), xlabel="Sample", ylabel="Normalized envelope",
               title=f"Output peak at {peak:.2f}")
        ax.legend(frameon=False, loc="lower left")
    return fig


def b3():
    fig, axes = layout("Effective weights in a six-tap WMA", 1, 2, (10, 4),
                      "Bar heights are projected onto the output phase, before division by 21.")
    h = wma(6)
    k = np.arange(h.size)
    for ax, period in zip(axes.flat, (50, 5)):
        omega = 2 * np.pi / period
        phase = np.angle(freq_response(h, omega))
        effective = 21 * h * np.cos(-omega * k - phase)
        print(f"B3 period {period}: {effective.round(3)}, weighted lag {(k @ effective / effective.sum()):.6f}")
        ax.bar(k, effective, color=np.where(effective >= 0, BLUE, ORANGE))
        ax.axhline(0, color="0.4", lw=0.8)
        ax.set(title=f"Period {period}", xlabel="Lag k", ylabel="Effective weight", xticks=k, ylim=(-3.5, 6.5))
    return fig


def b4():
    fig, axes = layout("An extrapolating filter overshoots", 1, 2, (10, 4))
    x = np.array([0, 1, 2, 3, 3, 3, 3])
    for ax, h, title in zip(axes.flat, ([1.5, 0, -0.5], wma(3)), ("Extrapolating taps", "Three-tap WMA")):
        y = np.convolve(x, h)[:x.size]
        print(f"B4 {title}: {y.round(6)}")
        ax.plot(x, "o--", color="0.45", label="Input")
        ax.plot(y, "o-", color=BLUE, label="Output")
        ax.set(title=title, xlabel="Sample", ylabel="Amplitude", ylim=(-0.2, 4.3))
        ax.legend(frameon=False)
    return fig


def b5():
    fig, axes = layout("Delay contributed by one zero",
                      caption="Delay masked where the magnitude of the individual factor is below 0.01.")
    ax = axes[0, 0]
    full = np.linspace(-np.pi, np.pi, 8192, endpoint=False)
    for rho, color in zip((0.5, 1, 2), (BLUE, ORANGE, GREEN)):
        delay = per_zero_group_delay(rho, np.pi, W)
        factor_gain = np.abs(1 - rho * np.exp(-1j * (W - np.pi)))
        delay[factor_gain < MAGNITUDE_FLOOR] = np.nan
        average = np.nanmean(per_zero_group_delay(rho, np.pi, full))
        if abs(average) < 1e-12:
            average = 0.0
        print(f"B5 radius {rho}: mean delay {average:.9f}")
        ax.plot(W, delay, color=color, label=f"ρ = {rho:g}, mean {average:g}")
        if rho != 1:
            ax.axhline(average, color=color, lw=0.8, ls=":")
    ax.set_ylabel("Group delay contribution (samples)")
    frequency_axis(ax)
    ax.legend(frameon=False)
    return fig


def b6():
    fig, axes = layout("Equal magnitude, different delay", 2, 2, (10, 7),
                      "Group delay masked where |H| < 0.01.")
    for column, pair in enumerate((((2/3, 1/3), (1/3, 2/3)), ((1, 2), (2, 1)))):
        first, second = pair
        gains = [np.abs(freq_response(h, W)) for h in pair]
        delays = [group_delay(h, W) for h in pair]
        print(f"B6 {pair}: max magnitude difference {max(abs(gains[0]-gains[1])):.3g}, "
              f"DC delays {delays[0][0]:.6f}, {delays[1][0]:.6f}, sum error {max(abs(delays[0]+delays[1]-1)):.3g}")
        for ax, curves, label in zip(axes[:, column], (gains, delays), ("Magnitude", "Group delay (samples)")):
            ax.plot(W, curves[0], color=BLUE, label=str(first) if column else "(2/3, 1/3)")
            ax.plot(W, curves[1], "--", color=ORANGE, label=str(second) if column else "(1/3, 2/3)")
            ax.set_ylabel(label)
            ax.legend(frameon=False)
            frequency_axis(ax)
        axes[0, column].set_title("Normalized taps" if column == 0 else "Unnormalized taps")
    return fig


def b7():
    fig, axes = layout("Autocorrelation records tap overlap", 2, size=(9, 7))
    h = np.array([1, 0.5])
    shifts = np.arange(-2, 3)
    indices = np.arange(h.size)
    products = []
    for shift in shifts:
        shifted = indices - shift
        overlap = (shifted >= 0) & (shifted < h.size)
        products.append(h[indices[overlap]] * h[shifted[overlap]])
    r = np.array([p.sum() for p in products])
    axes[0, 0].bar(shifts, r, color=BLUE)
    for shift, value, terms in zip(shifts, r, products):
        label = " + ".join(f"{term:g}" for term in terms) if terms.size else "0"
        axes[0, 0].text(shift, value + 0.05, label, ha="center")
    axes[0, 0].set(xlabel="Shift", ylabel="Sum of products", xticks=shifts, ylim=(0, 1.55))
    spectrum = np.exp(-1j * np.outer(W, shifts)) @ r
    magnitude_squared = np.abs(freq_response(h, W)) ** 2
    print(f"B7 overlaps {r}, max spectral error {max(abs(spectrum - magnitude_squared)):.3g}")
    axes[1, 0].plot(W, spectrum.real, color=BLUE, label="Transform of autocorrelation")
    axes[1, 0].plot(W, magnitude_squared, "--", color=ORANGE, label="Magnitude squared")
    axes[1, 0].legend(frameon=False)
    frequency_axis(axes[1, 0])
    return fig


def b8():
    fig, axes = layout("Which average attenuates more?", 1, 2, (11, 4.4))
    cross = 2 * np.arccos(1 / 4)
    band = np.linspace(np.pi / 2, np.pi, 4001)
    for length, color in zip((2, 3), (BLUE, ORANGE)):
        h = sma(length)
        axes[0, 0].plot(W, np.abs(freq_response(h, W)), color=color, label=f"{length} taps")
        power = np.abs(freq_response(h, W)) ** 2
        power_band = np.abs(freq_response(h, band)) ** 2
        energy = np.trapezoid(power_band, band)
        print(f"B8 {length} taps: band energy {energy:.9f}, crossing gain {abs(freq_response(h, cross)):.9f}")
        axes[0, 1].plot(W, power, color=color, label=f"{length} taps, area {energy:.3f}")
        axes[0, 1].fill_between(band, power_band, color=color, alpha=0.21)
    axes[0, 0].axvline(cross, color="0.4", ls="--")
    axes[0, 0].set(ylabel="Magnitude", title=f"Crossing at {cross:.3f} rad/sample")
    axes[0, 1].set(ylabel="Magnitude squared", title="Band energy from π/2 to π")
    for ax in axes.flat:
        frequency_axis(ax)
        ax.legend(frameon=False)
    return fig


FIGURES = {
    "c4": (c4, "sma_magnitudes"), "c5": (c5, "finite_exponential_sum"),
    "c6": (c6, "noisy_signal_dft"), "b1": (b1, "phase_shift"),
    "b2": (b2, "wave_packet"), "b3": (b3, "effective_weights"),
    "b4": (b4, "overshoot"), "b5": (b5, "per_zero_delay"),
    "b6": (b6, "equal_magnitude"), "b7": (b7, "autocorrelation"),
    "b8": (b8, "sma_crossover"),
}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("figures", nargs="*", metavar="ID", help=", ".join(FIGURES))
    parser.add_argument("--output-dir", type=Path, default=OUT)
    args = parser.parse_args()
    unknown = set(args.figures) - FIGURES.keys()
    if unknown:
        parser.error(f"unknown figure IDs: {', '.join(sorted(unknown))}")
    args.output_dir.mkdir(parents=True, exist_ok=True)
    for key in args.figures or FIGURES:
        render, name = FIGURES[key]
        fig = render()
        fig.savefig(args.output_dir / f"{key}_{name}.png", dpi=160)
        plt.close(fig)


if __name__ == "__main__":
    main()
