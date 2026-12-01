# Project status

- **Current phase** | Phase 7 local study-site preview ready.
- **Done** | Added the [repo tour](START_HERE.md), eight-figure reading path, [research website captions](site-exports/captions.md), and [local study-site preview](study-site/README.md).
- **Waiting on CJ** | Review the study site and decide its audience before publication.
- **Open questions** | See [questions-for-cj.md](notes/questions-for-cj.md).
- **Last commit hash** | Run `git rev-parse --short HEAD` from this repo.
- **Study site** | 19 searchable concepts with recall cards, related questions, notes, figures, and widgets. Superlite returned incomplete coverage. [Study site plan](notes/plan.md#after-the-repo-handoff)
- **Reports** | [Phase 1 inventory](reports/2026-11-26-phase1.md), [Phase 2 scaffold](reports/2026-11-29-phase2.md), [Phase 3 notes](reports/2026-11-29-phase3.md), and [Phase 4 code and figures](reports/2026-11-29-phase4.md).
- **Latest reports** | [Phase 5 concept index, timeline, and plan](reports/2026-11-29-phase5.md) · [Phase 6 handoff](reports/2026-11-29-phase6.md).
- **Study-site report** | [Phase 7 local preview](reports/2026-11-29-phase7.md).

## Plan updates from the learning retrospective

[Notes_GPT.md](Notes_GPT.md) adds September examples and textbook pointers. Keep its labels for reconstructed explanations and unresolved items when citing it.

- **Phase 3, study notes.** Use the eight-sample DFT example, the circular-shift proof, and the inner-product convention where they support the existing FSP notes. In the Set0 Problem 9 material, identify the identity-versus-shift example as a reconstructed circular example. Keep the reversed-tap example from K11 for the causal comparison. Preserve the original `Notes.md` question log, the reading cutoff, and all open exercises.
- **Phase 4, figures.** Use the retrospective’s noiseless DFT bin predictions as an independent check for the existing Set0 experiment. Record the noise settings from the actual script and label them as implementation choices. `plot_revised.py` uses Gaussian noise with standard deviation 0.1 and seed 7 in its plotted example.
- **Phase 5, concept index and timeline.** Incorporated the September 2–20 questions on vector spaces, operators, Fourier coordinates, convolution, and adjoints. Used the original question log’s entries 17 and 21 for the later negative-group-delay learning record and preserved the uncertainty about independently completed proofs.

The research plan still compares the HMA with the minimum-phase filter at the same magnitude response. The retrospective’s broader design questions belong in the research background.
