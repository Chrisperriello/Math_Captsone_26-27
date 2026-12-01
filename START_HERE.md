# Start here

CJ’s thesis asks how much delay a real-time filter can avoid for a fixed magnitude response, and how the Hull Moving Average compares with that minimum. For a refresher, start with a question in the [concept index](notes/concept-index.md). Each entry records the sticking point, the explanation that helped, and links to the relevant math.

## Reading order

1. Read the [thesis overview](notes/knowledge/K00-thesis-overview.md) for the question and proof plan.
2. Review [finite Fourier analysis and convolution](notes/knowledge/K02-finite-fourier-and-convolution.md), then follow the [DTFT](notes/knowledge/K04-dtft-and-frequency-response.md), [magnitude](notes/knowledge/K05-magnitude.md), and [phase](notes/knowledge/K06-phase.md) notes.
3. Read [group delay](notes/knowledge/K07-group-and-phase-delay.md) and [negative group delay](notes/knowledge/K09-negative-group-delay.md) alongside the figures below. Try the packet and impulse presets in the [group-delay explorer](figures/widgets/w4_group_delay_explorer.html).
4. Use [equal magnitude and different lag](notes/knowledge/K11-same-magnitude-different-lag.md) and [autocorrelation](notes/knowledge/K12-autocorrelation.md) to return to the [Set0 Problem 9 outline](writeups/set0-p9/outline.md).
5. Review [z-transform and convergence](notes/fsp/3.5.1.md) and [inverse z-transform](notes/fsp/3.5.2.md). Continue with [the current plan](notes/plan.md) when ready for §3.5.3. Section §3.6 was read earlier.

## Eight figures in order

| Figure | What to look for |
|---|---|
| 1. [C6, noisy signal and DFT](figures/out/c6_noisy_signal_dft.png) | Find the two input frequencies and see how their heights change under averaging. |
| 2. [B8, SMA crossover](figures/out/b8_sma_crossover.png) | Compare attenuation at one frequency with attenuation over an entire band. |
| 3. [B1, phase as a shift](figures/out/b1_phase_shift.png) | Watch a three-sample delay leave magnitude at one and give the phase slope −3. |
| 4. [C3, three-tap SMA and WMA](figures/out/c3_three_tap_delay.png) | Read gain, phase, and group delay for two averages with the same support. |
| 5. [B2, wave-packet peaks](figures/out/b2_wave_packet.png) | Follow the envelope peaks to see what positive and negative delay look like. |
| 6. [B4, overshoot](figures/out/b4_overshoot.png) | See what happens when a causal filter extrapolates and the input stops rising. |
| 7. [B6, equal magnitude and different delay](figures/out/b6_equal_magnitude.png) | Compare the timing curves for filters with identical magnitude responses. |
| 8. [B7, autocorrelation overlap](figures/out/b7_autocorrelation.png) | See why the tap overlap determines the squared magnitude in the worked example. |

The [figure catalog](figures/FIGURES.md) has all 14 generated PNGs, five interactive widgets, and the measurements for each.

## Where things live

| Path | Contents |
|---|---|
| `notes/` | The concept index, timeline, plan, question log, FSP section notes, and K00–K18. |
| `figures/` | Python sources, original and generated PNGs, standalone HTML widgets, and figure cards. |
| `lib/`, `tests/` | Shared filter code, numerical checks, and placeholders for later research. |
| `problem-sets/`, `writeups/` | Folders for worked solutions and outlines for Problem 9 and the thesis. |
| `refs/` | Local textbook and problem-set PDFs, plus the reference index. Git ignores the PDFs. |
| `reports/` | The phase-by-phase work record and verification results. |
| `site-exports/` | Three approved captions for the public research website. |

## Regenerate the figures

Run from the repo root with Python, NumPy, and Matplotlib. The first block regenerates the 14 cataloged PNGs. It can replace those generated PNGs when rerun.

```sh
python3 -m unittest discover -s tests -v
python3 -m figures.src.compare_responses
python3 -m figures.src.compare_convolution
python3 -m figures.src.compare_responses --detail
python3 -m figures.src.explanatory_figures
```

Use `--output` on either comparison module or `--output-dir` on the explanatory module to write to a separate location. The earlier WMA-only scripts also support `--save-dir` and `--no-show`. Open the five HTML files directly in a browser. Browser layout review is still open.

The [separate study-site plan](notes/plan.md#after-the-repo-handoff) describes the interactive search and Superlite chat review. The [status page](STATUS.md) records the remaining review items.
