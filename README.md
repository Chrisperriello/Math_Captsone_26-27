# Smoothing and lag in real-time filters

CJ Perriello’s math honors thesis at St. Lawrence University, advised by Gabriel Dorfsman-Hopkins.

A moving average can smooth a noisy price series using the current sample and earlier samples. How much delay can a real-time filter avoid if it has to keep exactly the same amount of each frequency? The thesis explains how to find the minimum possible group delay for a fixed magnitude response and plans to measure how the Hull Moving Average compares with that minimum.

## Fourier Study Desk

The local study site follows the thesis through seven chapters, from the first moving-average experiment to the planned Hull Moving Average benchmark. It includes 14 explained figures, an interactive comparison of filters with the same gain and different delays, 19 searchable concepts, and an index of all 99 handwritten notebook pages. [Study site guide](study-site/README.md)

Build the preview from the repository root with Node.js.

```sh
node study-site/build.mjs
```

Open [the generated preview](study-site/dist/index.html) in a browser. Poppler renders the inline scans when the original notebook PDF is available next to the repository. The study site guide shows how to supply the PDF from another location.

## Repository

- `notes/` holds study notes and source notes. `Notes.md` is the original chat-by-chat question log.
- `figures/src/` holds Python scripts. `figures/out/` holds the saved reference plots.
- `problem-sets/` and `writeups/` are for worked solutions and drafts. The assigned PDFs live locally in `refs/`.
- `reports/` records each phase. See [Start here](START_HERE.md) for the reading order and [STATUS.md](STATUS.md) for the current checkpoint.

## Run the current figure scripts

Use Python with NumPy and Matplotlib installed. Run these commands from the repository root to render the current WMA-only figures into a separate output folder:

```sh
python3 figures/src/wma_vs_sma.py --save-dir figures/out/regenerated --no-show
python3 figures/src/wma_vs_sma_convolution.py --save-dir figures/out/regenerated --no-show
```

To regenerate the first three SMA/WMA comparisons, also from the repository root:

```sh
python3 -m figures.src.compare_responses
python3 -m figures.src.compare_convolution
python3 -m figures.src.compare_responses --detail
```

These commands generate C1, C2, and C3 in `figures/out/`. To render C4–C6 and B1–B8, run `python3 -m figures.src.explanatory_figures` from the repository root.

Open the standalone HTML files in `figures/widgets/` to use the interactive controls. The [figure catalog](figures/FIGURES.md) links to each plot and widget and records its numeric checks.
