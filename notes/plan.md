# Next steps

The documented reading frontier is FSP §3.5.2. Section §3.6 was read earlier for the finite Fourier work. The thesis compares the Hull Moving Average with the least group delay achievable for the same magnitude response. [Timeline](timeline.md) · [Thesis overview](knowledge/K00-thesis-overview.md)

## This week, November 30 to December 6

1. **Read FSP §3.5.3 first.** On pp. 240 to 249, focus on the convolution property, Theorem 3.13, spectral factorization, Corollary 3.14, and Example 3.25. Skim Examples 3.21 and 3.22. Finish the notes with a thesis link. [Reading placeholder](fsp/3.5.3.md)
2. **Try the two-tap z-transform self-check and do Lesson Step 5 yourself.** After §3.5.3, return to the reversed two-tap pair and make the pole-zero sketches for the two- and three-tap pairs listed in the master prompt. Keep track of where the proof or interpretation still feels uncertain. [Original self-checks](knowledge/K13-z-transform-and-roc.md)
3. **Read FSP §3.5.4.** Focus on stability, linear phase, and all-pass filters on pp. 249 to 252. This is the reading dependency for finishing Set0 Problem 9. [Reading placeholder](fsp/3.5.4.md)
4. **Start the Set0 Problem 9 writeup.** Set up the question, the equal-magnitude example, and the bridge through autocorrelation. Ask Gabe whether to lead with the finite circular case. [Writeup outline](../writeups/set0-p9/outline.md) · [Autocorrelation](knowledge/K12-autocorrelation.md)
5. **Get Gabe’s decisions on scope and sources.** Ask which sections of §§3.7–3.9 can wait and which reference to use for Bode and its sign convention. These answers determine where to spend the rest of the term’s reading time. See the full meeting list below.

Use the three-pass reading method from the November 22 plan. Read through once in about 25 minutes per subsection, work the examples, then return to the marked questions. If graduate applications pinch the schedule, protect §3.5.4 and the Problem 9 writeup. Garrett reading can move into the break.

## Lesson and research sequence

| Step | Work | Status or prerequisite |
|---|---|---|
| 1 | Phase as delay | Done |
| 2 | Group delay and phase delay | Done |
| 3 | Negative group delay and causality | Done |
| 4 | Lag at zero and tap center of mass | Done |
| 5 | Same magnitude and different delay in the pole-zero sketches | CJ’s exercise after §3.5.3 |
| 6 | How magnitude fixes the minimum lag | Read Garrett for the support argument and verify the discrete-time criterion and Bode source |
| 7 | Measure the HMA’s lag gap | After Step 6 and FSP §4.5. HMA benchmark stays open. |

**December 7 to 13.** Target the Garrett reading and Step 6, then finish Problem 9 once §3.5.4 is complete. If application deadlines crowd the week, move the Garrett reading and Step 6 into break.

**Winter break.** Read FSP §4.5 (pp. 380 to 395), then §4.4. Start the HMA benchmark once its prerequisites are met. Hold the magnitude response fixed and state the delay quantity being compared. [Minimum-phase preview](knowledge/K15-minimum-phase-all-pass-and-bode.md) · [HMA notes](knowledge/K16-hull-moving-average.md)

## Open exercises and project checks

- The nine existing self-checks are still open. Use the original exercise lists in [K12](knowledge/K12-autocorrelation.md), [K13](knowledge/K13-z-transform-and-roc.md), [K15](knowledge/K15-minimum-phase-all-pass-and-bode.md), and [K18](knowledge/K18-spaces-and-notation.md).
- Record the exact hypotheses of the Paley-Wiener result you use. Garrett’s linked notes address compact support and Fourier growth. The discrete-time magnitude criterion needs its own citation. Verify the Bode sign convention before publishing the formula. [Reference index](../refs/README.md)
- Confirm HMA rounding. The library and explorer provisionally use floor(n/2) and the closest integer to √n. [Open decisions](questions-for-cj.md)
- The two original temporary HTML viewers remain missing. C1–C3 now have reproducible PNGs for review. Phase 6 will prepare their captions. Posting and confirming the Set2 status on the website are still open. [Figure catalog](../figures/FIGURES.md)
- The five widgets passed checks of their JavaScript controls in a simulated browser DOM. A visual browser pass remains open. [Phase 4 report](../reports/2026-11-29-phase4.md)

## Questions for Gabe

1. Can FSP §§3.7–3.9 be cut or deferred?
2. Should the Set0 Problem 9 writeup open with the finite circular case and explain why it has no lag floor?
3. Which reference should I use for the Bode relation and its sign convention? Is there a source besides Garrett?
4. Should I prove Paley-Wiener or state and cite it? Are Hardy spaces within the scope of this thesis?
5. Is the HMA enough for the applied half, or should I add a small comparison table of other filters?

## After the repo handoff

Build a separate interactive study site for CJ to refresh his memory. The research website remains the short, public-facing overview for hiring and other readers. The study site is a separate deliverable with its own audience and navigation.

- Start with searchable questions and topics from the concept index. Let CJ find entries by textbook section, problem set, or concept.
- For each entry, show the original sticking point, what made the idea click, and links to the relevant study note, worked example, figure, or interactive widget.
- Review available Superlite chats for additional moments where CJ got stuck and the explanation that helped. Record the chat date and source when available. Keep direct evidence distinct from reconstructed reasoning and preserve the open exercises.
- Reuse the repository’s notes, figures, and widgets as the source material. Keep the first version local for CJ to review. Decide who may access it before publishing any material drawn from chats.

Phase 6 still delivers the repo tour and the three approved captions for the research website. The study site is Phase 7 and begins after a separate go-ahead.
