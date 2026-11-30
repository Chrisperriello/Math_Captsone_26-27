"""Interactive comparison of a signal, a moving-average filter, and their DFTs."""

from functools import lru_cache

import matplotlib.pyplot as plt
from matplotlib.widgets import Slider
import numpy as np
import numpy.typing as npt


SAMPLES = 500
INITIAL_WIDTH = 11
MAX_WIDTH = 500


def get_data(
    num_samples: int, rng: np.random.Generator | None = None
) -> npt.NDArray[np.float64]:
    """Create the noisy two-frequency signal used in the demonstration."""
    if num_samples <= 0:
        raise ValueError("num_samples must be positive")

    if rng is None:
        rng = np.random.default_rng()

    n = np.arange(num_samples)
    noise = rng.normal(loc=0.0, scale=0.1, size=num_samples)
    return np.sin(2 * np.pi * n / 50) + 0.5 * np.sin(2 * np.pi * n / 5) + noise


@lru_cache(maxsize=None)
def _dft_matrix(size: int) -> npt.NDArray[np.complex128]:
    """Cache the DFT matrix so slider updates remain responsive."""
    indices = np.arange(size)
    return np.exp(-2j * np.pi * np.outer(indices, indices) / size)


def dft(data: npt.ArrayLike) -> npt.NDArray[np.complex128]:
    """Compute the discrete Fourier transform directly from its definition."""
    values = np.asarray(data)
    if values.ndim != 1:
        raise ValueError("data must be one-dimensional")
    if values.size == 0:
        raise ValueError("data must not be empty")
    return _dft_matrix(values.size) @ values


def uniform_h(width: int, length: int) -> npt.NDArray[np.float64]:
    """Return the impulse response of a causal moving-average filter."""
    if not 1 <= width <= length:
        raise ValueError("width must be between 1 and length")

    h = np.zeros(length)
    h[:width] = 1.0 / width
    return h


def filter_moving_average(
    data: npt.ArrayLike, width: int
) -> npt.NDArray[np.float64]:
    """Apply the causal moving-average window, with zero padding at the start."""
    values = np.asarray(data, dtype=float)
    h = uniform_h(width, values.size)
    return np.convolve(values, h, mode="full")[: values.size]


def make_plot(samples: int = SAMPLES) -> tuple[plt.Figure, Slider]:
    """Build the plots and connect the window-width slider."""
    if samples <= 0:
        raise ValueError("samples must be positive")

    # A fixed seed makes every slider position compare the same noisy signal.
    y = get_data(samples, rng=np.random.default_rng(7))
    x = np.arange(samples)
    y_hat = dft(y)

    max_width = min(MAX_WIDTH, samples)
    initial_width = min(INITIAL_WIDTH, max_width)
    h = uniform_h(initial_width, samples)
    smoothed = filter_moving_average(y, initial_width)
    smoothed_hat = dft(smoothed)
    h_hat = dft(h)

    fig, axes = plt.subplots(2, 3, figsize=(14, 9))
    fig.suptitle("Moving-average window and its DFT")

    axes[0, 0].plot(x, y, linewidth=0.8)
    axes[0, 0].set(title="Raw signal", xlabel="n", ylabel="y[n]")

    axes[0, 1].plot(x, np.abs(y_hat), linewidth=0.8)
    axes[0, 1].set(title="|DFT{y}|", xlabel="frequency bin k", ylabel="magnitude")

    (h_line,) = axes[0, 2].plot(x, h, marker="o", markersize=3, linewidth=1)
    axes[0, 2].set(
        title=f"Window h (width {initial_width})",
        xlabel="n",
        ylabel="h[n]",
        xlim=(-1, max_width + 2),
    )

    (smoothed_line,) = axes[1, 0].plot(x, smoothed, linewidth=0.8)
    axes[1, 0].set(
        title=f"Smoothed signal (width {initial_width})",
        xlabel="n",
        ylabel="(y * h)[n]",
    )

    (smoothed_dft_line,) = axes[1, 1].plot(x, np.abs(smoothed_hat), linewidth=0.8)
    axes[1, 1].set(
        title="|DFT{smoothed signal}|",
        xlabel="frequency bin k",
        ylabel="magnitude",
    )

    (h_dft_line,) = axes[1, 2].plot(x, np.abs(h_hat), linewidth=0.8)
    axes[1, 2].set(
        title=f"|DFT{{h}}| (width {initial_width})",
        xlabel="frequency bin k",
        ylabel="magnitude",
    )

    fig.tight_layout(rect=(0, 0.09, 1, 0.96))
    slider_axis = fig.add_axes((0.20, 0.035, 0.60, 0.025))
    width_slider = Slider(
        ax=slider_axis,
        label="Window width",
        valmin=1,
        valmax=max_width,
        valinit=initial_width,
        valstep=1,
        valfmt="%0.0f",
    )

    def update_width(value: float) -> None:
        width = int(value)
        new_h = uniform_h(width, samples)
        new_smoothed = filter_moving_average(y, width)

        h_line.set_ydata(new_h)
        smoothed_line.set_ydata(new_smoothed)
        smoothed_dft_line.set_ydata(np.abs(dft(new_smoothed)))
        h_dft_line.set_ydata(np.abs(dft(new_h)))

        axes[0, 2].set_title(f"Window h (width {width})")
        axes[1, 0].set_title(f"Smoothed signal (width {width})")
        axes[1, 2].set_title(f"|DFT{{h}}| (width {width})")

        # Rescale only the plots whose values change with the slider.
        for axis in (axes[0, 2], axes[1, 0], axes[1, 1], axes[1, 2]):
            axis.relim()
            axis.autoscale_view(scalex=False, scaley=True)
        fig.canvas.draw_idle()

    width_slider.on_changed(update_width)
    return fig, width_slider


def main() -> None:
    # Keep references alive while the GUI is open; Matplotlib widgets otherwise
    # may be garbage-collected and stop responding.
    _fig, _width_slider = make_plot()
    plt.show()


if __name__ == "__main__":
    main()
