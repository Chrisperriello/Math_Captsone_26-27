# Fourier Study Desk

Open [the local preview](dist/index.html) in a browser from this checkout. The research path follows seven questions from the first moving-average experiment to the planned Hull Moving Average benchmark. The figure guide explains how to read each plot. The original concept notes, equations, and interactive demos are available alongside the chapters.

Rebuild the preview from the repository root.

```sh
node study-site/build.mjs
```

The preview runs from a local file without a server. Keep it in `study-site/dist/` so its links can reach the figures, HTML demos, and notes in this repository.

The build looks for `2026-12-06 21-26.pdf` next to the repository. With Poppler's `pdftoppm` available, it generates and caches all 99 page previews in the ignored output folder. Pass the location of the same PDF as the first argument if it has moved. Without the PDF, the page index and explanatory notes still work.

## Source coverage

The narrative draws on the original [question log](../Notes.md), the [September retrospective](../Notes_GPT.md), and the handwritten notebook. Page numbers follow the scan order. Relevant excerpts from the prior Superlite study-site conversation confirmed the audience and the offline, interactive format. Superlite provided partial transcript coverage.

Edit `story.mjs` for the chapters, `notebook.mjs` for the page guide, and `figures.mjs` for plot commentary. The concept reference continues to use `guides.json`, `notation.mjs`, and `study-text.mjs`. The HMA benchmark and the nine self-checks are open research and study work.
