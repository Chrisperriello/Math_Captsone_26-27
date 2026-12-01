# Fourier Study Desk

Open [the local preview](dist/index.html) in a browser from this checkout. To rebuild it, run from the repository root:

```sh
node study-site/build.mjs
```

The preview runs from a local file and uses no server or third-party dependencies. Keep the generated page in `study-site/dist/` so its links can reach the figures, HTML widgets, and notes in this repository. The build assembles the notes, timeline, concept topics, and question-log headings. Edit `guides.json` for the short recall cards and their sources.

The numbered study equations use native MathML, with their source numbers retained. Edit `notation.mjs` for the display equations and `study-text.mjs` for site-specific mathematical clarifications. The original note is linked from each concept page.

## Source coverage

The first version uses the repo’s dated question log for the recall cards. Its concept index includes additional September retrospective material, with reconstructed items labeled there. Superlite searches for group delay, autocorrelation, the convolution theorem, and z-transforms surfaced the current planning thread. An earlier-date search did not surface a relevant math chat in the returned records. The connector reported incomplete coverage, so additional original conversations may still be available elsewhere.

The preview is intended for local review. The repository’s nine open self-checks remain unanswered.
