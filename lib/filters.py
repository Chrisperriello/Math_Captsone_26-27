"""Shared FIR filter conventions.

H(ω) = Σ_k h[k] exp(−jωk), with ω in radians per sample.
The first tap multiplies today's sample, the next tap yesterday's.
Use [0, π] for real-filter plots by default. Group delay is measured
in samples and masked where |H| < 1e-2.
"""

from math import isqrt
from operator import index

import numpy as np

MAGNITUDE_FLOOR = 1e-2


def _length(length, minimum=1):
    length = index(length)
    if length < minimum:
        raise ValueError(f"length must be at least {minimum}")
    return length


def _taps(h):
    h = np.asarray(h)
    if h.ndim != 1 or h.size == 0:
        raise ValueError("taps must be a nonempty one-dimensional array")
    return h


def sma(length):
    """Return normalized equal weights."""
    length = _length(length)
    return np.full(length, 1.0 / length)


def wma(length):
    """Return decreasing weights, with the largest weight at lag zero."""
    weights = np.arange(_length(length), 0, -1, dtype=float)
    return weights / weights.sum()


def hma_taps(n):
    """Return HMA taps using floor(n/2) and the nearest integer to sqrt(n)."""
    n = _length(n, minimum=2)
    root = isqrt(n)
    smooth_length = root + (n > root * (root + 1))
    difference = -wma(n)
    difference[: n // 2] += 2 * wma(n // 2)
    return np.convolve(wma(smooth_length), difference)


def freq_response(h, w):
    """Evaluate the response at a scalar or array of frequencies."""
    h = _taps(h)
    return np.exp(-1j * np.multiply.outer(np.asarray(w), np.arange(h.size))) @ h


def group_delay_from_phase(h, w):
    """Differentiate locally unwrapped phase without crossing response zeros."""
    h = _taps(h)
    w = np.asarray(w, dtype=float)
    step = 1e-5 / max(h.size - 1, 1)
    frequencies = w[..., None] + step * np.arange(-1, 2)
    response = freq_response(h, frequencies)
    phase = np.unwrap(np.angle(response), axis=-1)
    delay = (phase[..., 0] - phase[..., 2]) / (2 * step)
    return np.where(np.all(np.abs(response) >= MAGNITUDE_FLOOR, axis=-1), delay, np.nan)


def group_delay(h, w):
    """Return exact group delay and check it against the phase derivative."""
    h = _taps(h)
    response = freq_response(h, w)
    numerator = freq_response(np.arange(h.size) * h, w)
    ratio = np.full_like(response, np.nan)
    np.divide(numerator, response, out=ratio, where=np.abs(response) >= MAGNITUDE_FLOOR)
    exact = ratio.real
    numerical = group_delay_from_phase(h, w)
    comparable = np.isfinite(exact) & np.isfinite(numerical)
    np.testing.assert_allclose(exact[comparable], numerical[comparable], rtol=2e-5, atol=2e-6)
    return exact


def center_of_mass(h):
    """Return the lag-weighted sum divided by the tap sum."""
    h = _taps(h)
    total = h.sum()
    if total == 0:
        raise ValueError("center of mass is undefined when the taps sum to zero")
    return np.arange(h.size) @ h / total


def zeros(h):
    """Return the roots of the tap polynomial for numerical checks."""
    return np.roots(_taps(h))


def per_zero_group_delay(rho, theta, w):
    """Return one zero's contribution, leaving its unit-circle singularity undefined."""
    w = np.asarray(w, dtype=float)
    angle = (w - theta + np.pi) % (2 * np.pi) - np.pi
    half_chord_squared = 2 * np.sin(angle / 2) ** 2
    denominator = (1 - rho) ** 2 + 2 * rho * half_chord_squared
    numerator = rho * ((rho - 1) + half_chord_squared)
    return np.divide(numerator, denominator, out=np.full_like(w, np.nan), where=denominator > 0)


def minimum_phase_from_magnitude(*args, **kwargs):
    """TODO: Part F, minimum-phase construction after the formal reading."""
    raise NotImplementedError


def bode_phase(*args, **kwargs):
    """TODO: Part F, verify the Bode sign convention before implementation."""
    raise NotImplementedError


def hma_benchmark(*args, **kwargs):
    """TODO: Part F, HMA benchmark after the minimum-phase construction."""
    raise NotImplementedError
