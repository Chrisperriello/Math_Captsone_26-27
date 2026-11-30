# Smoothing and lag in real-time filters

CJ Perriello’s math honors thesis at St. Lawrence University, advised by Gabriel Dorfsman-Hopkins.

A moving average can smooth a noisy price series using the current sample and earlier samples. How much delay can a real-time filter avoid if it has to keep exactly the same amount of each frequency? The thesis explains how to find the minimum possible group delay for a fixed magnitude response and plans to measure how the Hull Moving Average compares with that minimum.

## Repository

- `notes/` holds study notes and source notes. `Notes.md` is the original chat-by-chat question log.
- `figures/src/` holds Python scripts. `figures/out/` holds the saved reference plots.
- `problem-sets/` and `writeups/` are for worked solutions and drafts. The assigned PDFs live locally in `refs/`.
- `reports/` records each phase. See [STATUS.md](STATUS.md) for the current checkpoint.

## Run the current figure scripts

Use Python with NumPy and Matplotlib installed. Run these commands from the repository root to render the current WMA-only figures into a separate output folder:

```sh
python3 figures/src/wma_vs_sma.py --save-dir figures/out/regenerated --no-show
python3 figures/src/wma_vs_sma_convolution.py --save-dir figures/out/regenerated --no-show
```

The saved SMA/WMA comparisons in `figures/out/` provide visual references for Phase 4, when their comparison scripts will be rebuilt and checked.
