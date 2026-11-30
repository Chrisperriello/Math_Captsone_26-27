import unittest

import numpy as np

from lib.filters import (
    center_of_mass,
    freq_response,
    group_delay,
    group_delay_from_phase,
    hma_taps,
    per_zero_group_delay,
    sma,
    wma,
)


class FilterTests(unittest.TestCase):
    def test_01_sma_delay(self):
        frequencies = np.linspace(0, np.pi, 4001)
        for length in range(2, 9):
            delay = group_delay(sma(length), frequencies)
            valid = delay[np.isfinite(delay)]
            expected = (length - 1) / 2
            print(f"\nSMA {length}: DC {delay[0]:.6f}, max error {max(abs(valid - expected)):.3g}")
            np.testing.assert_allclose(valid, expected, atol=1e-12)

    def test_02_center_of_mass(self):
        rng = np.random.default_rng(47)
        for length in (3, 7, 11):
            h = rng.uniform(0.1, 1.0, size=length)
            delay = group_delay(h, 0)
            expected = center_of_mass(h)
            print(f"\nLength {length}: DC delay {delay:.9f}, center {expected:.9f}")
            np.testing.assert_allclose(delay, expected, atol=1e-12)

    def test_03_wma_delay(self):
        lengths = np.arange(2, 11)
        measured = [float(group_delay(wma(length), 0)) for length in lengths]
        print(f"\nWMA DC delays (2 through 10): {np.round(measured, 6)}")
        np.testing.assert_allclose(measured, (lengths - 1) / 3, atol=1e-12)

    def test_04_equal_magnitude_different_delay(self):
        w = np.linspace(-np.pi, np.pi, 1001)
        a, b = [1, 0.5], [0.5, 1]
        error = np.max(np.abs(np.abs(freq_response(a, w)) - np.abs(freq_response(b, w))))
        delays = [float(group_delay(h, 0)) for h in (a, b)]
        print(f"\nTwo-tap magnitude max gap {error:.3g}, DC delays {np.round(delays, 6)}")
        self.assertLess(error, 1e-12)
        np.testing.assert_allclose(delays, [1 / 3, 2 / 3], atol=1e-12)

    def test_05_real_tap_reversal(self):
        rng = np.random.default_rng(29)
        w = np.linspace(-np.pi, np.pi, 1001)
        for length in (3, 7, 11):
            h = rng.normal(size=length)
            a, b = np.abs(freq_response(h, w)), np.abs(freq_response(h[::-1], w))
            print(f"\nLength {length}: reversal magnitude max gap {np.max(np.abs(a - b)):.3g}")
            np.testing.assert_allclose(a, b, atol=1e-12)

    def test_06_different_magnitudes(self):
        gains = [abs(freq_response(h, np.pi / 2)) for h in ([1, 1, 0], [1, 0, 1])]
        print(f"\nMagnitudes at π/2: {gains[0]:.9f}, {gains[1]:.3g}")
        np.testing.assert_allclose(gains, [np.sqrt(2), 0], atol=1e-12)

    def test_07_sma_crossover(self):
        cross = 2 * np.arccos(1 / 4)
        w = cross + np.array([-1e-3, 0, 1e-3])
        a, b = np.abs(freq_response(sma(2), w)), np.abs(freq_response(sma(3), w))
        print(f"\nCrossing {cross:.9f} rad/sample, gains {a[1]:.9f}, {b[1]:.9f}")
        self.assertAlmostEqual(a[1], b[1], places=12)
        self.assertGreater(a[0], b[0])
        self.assertLess(a[2], b[2])

    def test_08_paired_delays(self):
        w = np.linspace(-np.pi, np.pi, 4001)
        combined = group_delay([1, 2], w) + group_delay([2, 1], w)
        print(f"\nPaired-delay max error {np.max(np.abs(combined - 1)):.3g}")
        np.testing.assert_allclose(combined, 1, atol=1e-12)

    def test_09_zero_delay_means(self):
        w = np.linspace(-np.pi, np.pi, 8192, endpoint=False)
        measured = [np.nanmean(per_zero_group_delay(rho, 0, w)) for rho in (0.5, 1, 2)]
        print(f"\nPer-zero mean delays: {np.round(measured, 12)}")
        self.assertTrue(np.isnan(per_zero_group_delay(1, 0, 0)))
        self.assertTrue(np.isnan(per_zero_group_delay(1, np.pi, -np.pi)))
        np.testing.assert_allclose(measured, [0, 0.5, 1], atol=1e-12)

    def test_10_fast_wma(self):
        w = 2 * np.pi / 5
        measured = [(float(group_delay(wma(n), w)), abs(freq_response(wma(n), w))) for n in (6, 3)]
        print(f"\nFast WMA (delay, gain), N=6 then N=3: {np.round(measured, 6)}")
        np.testing.assert_allclose(measured, [[-1.18, 0.23], [0.35, 0.63]], atol=0.01)

    def test_11_overshoot(self):
        signal = [0, 1, 2, 3, 3, 3, 3]
        output = np.convolve([1.5, 0, -0.5], signal)[: len(signal)]
        print(f"\nOvershoot example: {output}")
        np.testing.assert_array_equal(output, [0, 1.5, 3, 4, 3.5, 3, 3])

    def test_12_group_delay_methods(self):
        w = np.linspace(-np.pi, np.pi, 4001)
        errors = []
        for h in (sma(8), wma(3), wma(6), hma_taps(16)):
            exact, numerical = group_delay(h, w), group_delay_from_phase(h, w)
            both = np.isfinite(exact) & np.isfinite(numerical)
            errors.append(float(np.max(np.abs(exact[both] - numerical[both]))))
        print(f"\nMax method difference: {max(errors):.9g} samples")
        self.assertLess(max(errors), 2e-5)

    def test_13_hma_rounding_and_gain(self):
        lengths = [len(hma_taps(n)) for n in (2, 7, 8, 15, 16)]
        gains = [hma_taps(n).sum() for n in (2, 7, 8, 15, 16)]
        print(f"\nHMA lengths {lengths}, DC gains {np.round(gains, 9)}")
        self.assertEqual(lengths, [2, 9, 10, 18, 19])
        np.testing.assert_allclose(gains, 1, atol=1e-12)
