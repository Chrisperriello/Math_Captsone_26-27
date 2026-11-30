# Concept index

Gabe asked for a record of what I found confusing and what made it click. The September retrospective includes partial transcripts and reconstructions. The November learning record draws on the dated question log. [Question log](question-log.md) · [September retrospective](../Notes_GPT.md)

## Topic index

| Topic | Entry | Chat date (2026) | Knowledge |
|---|---|---|---|
| Adjoints and unitarity | [Index swap, product reversal, and preservation of energy](#sep-20-adjoints) | Sep 20 | [K02](knowledge/K02-finite-fourier-and-convolution.md), [K18](knowledge/K18-spaces-and-notation.md) |
| Autocorrelation | [Index order, conjugation, and overlap tables](#chat-20) | Nov 19 | [K12](knowledge/K12-autocorrelation.md) |
| Causality and Paley-Wiener | [Support, feasible magnitudes, and zeros on a frequency interval](#chat-12) | Nov 2 and 11 | [K13](knowledge/K13-z-transform-and-roc.md), [K14](knowledge/K14-paley-wiener.md) |
| Convolution theorem | [Shift invariance, eigenvectors, and scalar frequency multipliers](#chat-6) | Oct 5 and 12 | [K02](knowledge/K02-finite-fourier-and-convolution.md) |
| Convolution theorem | [How circular convolution acts separately on each tone](#sep-20-convolution) | Sep 20 | [K02](knowledge/K02-finite-fourier-and-convolution.md) |
| DFT and DTFT | [Transform on a periodic block versus transform on integer time](#chat-7) | Oct 18 and 21 | [K04](knowledge/K04-dtft-and-frequency-response.md) |
| DFT bins | [Fixed frequency versus output bin and the normalized basis](#sep-12-dft) | Sep 12–20 | [K02](knowledge/K02-finite-fourier-and-convolution.md), [K03](knowledge/K03-frequency.md), [K04](knowledge/K04-dtft-and-frequency-response.md) |
| Equal magnitude | [Circular shift and causal tap reversal as separate examples](#sep-20-convolution) | Sep 20 and Nov 11 | [K11](knowledge/K11-same-magnitude-different-lag.md) |
| Frequency | [Radians per sample and the unit circle](#chat-12) | Nov 2 and 11 | [K03](knowledge/K03-frequency.md) |
| Group delay | [Carrier and envelope, phase slope, and lag at zero](#chat-17) | Nov 15 | [K06](knowledge/K06-phase.md), [K07](knowledge/K07-group-and-phase-delay.md), [K08](knowledge/K08-lag-and-center-of-mass.md) |
| Inner-product convention | [Linearity, conjugation, orthogonality, and norms](#sep-02-inner-product) | Sep 2 | [K18](knowledge/K18-spaces-and-notation.md) |
| Minimum phase and Bode | [All-pass factor and glossary for the planned lag floor](#chat-13) | Nov 11 | [K15](knowledge/K15-minimum-phase-all-pass-and-bode.md), [K16](knowledge/K16-hull-moving-average.md) |
| Moving-average magnitude | [Pointwise crossover, band attenuation, and SMA zeros](#chat-13) | Nov 11 | [K05](knowledge/K05-magnitude.md) |
| Negative group delay | [Envelope advance, effective weights, and causal impulse response](#chat-21) | Nov 15 and 19 | [K09](knowledge/K09-negative-group-delay.md), [K10](knowledge/K10-zeros-and-delay.md), [K16](knowledge/K16-hull-moving-average.md) |
| Operator norm | [Largest stretch of a unit input](#sep-08-operator) | Sep 8 | [K02](knowledge/K02-finite-fourier-and-convolution.md), [K05](knowledge/K05-magnitude.md) |
| Prior art | [Handbook search and control check](#chat-2) | Aug 31 | [K17](knowledge/K17-prior-art.md) |
| Sequence spaces and notation | [Three summability tests and the meaning of the star](#chat-9) | Oct 21 and 25 | [K18](knowledge/K18-spaces-and-notation.md) |
| Shift operator | [Circular wraparound and the Fourier eigenvectors](#sep-12-shift) | Sep 12–14 | [K02](knowledge/K02-finite-fourier-and-convolution.md) |
| Signal experiment | [Cycle counts, DFT bin predictions, and smoothing](#sep-20-experiment) | Sep 20 | [K05](knowledge/K05-magnitude.md) |
| Thesis framing | [From classical theory to a fixed-magnitude benchmark](#chat-2) | Aug 31 | [K00](knowledge/K00-thesis-overview.md) |
| Vector spaces and span | [Objects, scalar field, closure, and finite linear combinations](#sep-02-spaces) | Sep 2–3 | [K02](knowledge/K02-finite-fourier-and-convolution.md), [K18](knowledge/K18-spaces-and-notation.md) |
| Vector-space dimension | [Basis, independence, and the range of a matrix](#sep-02-basis) | Sep 2–6 | [K02](knowledge/K02-finite-fourier-and-convolution.md) |
| z-transform and ROC | [Poles, support, and partial fractions](#chat-19) | Nov 16 | [K13](knowledge/K13-z-transform-and-roc.md) |

## September entries added from the retrospective

<a id="sep-02-spaces"></a>

### Sep 2–3, FSP §2.2.1, retrospective 1–9

- **Stuck** What makes an object a vector, why subspaces contain the origin, and how to read span.
- **Clicked** Pointwise vector operations and the line through the origin gave concrete models. Several closure arguments were reconstructed.
- **Knowledge** [K02](knowledge/K02-finite-fourier-and-convolution.md), [K18](knowledge/K18-spaces-and-notation.md)
- **Thesis link** Treat signals as vectors before changing coordinates.

<a id="sep-02-basis"></a>

### Sep 2–6, FSP §2.2.1, retrospective 10–15

- **Stuck** Independence versus basis, polynomial degree versus dimension, and the ambient space for a matrix’s image.
- **Clicked** Count free coefficients and distinguish the map from the set of outputs. The record includes CJ’s matrix-versus-subspace distinction and reconstructed proofs.
- **Knowledge** [K02](knowledge/K02-finite-fourier-and-convolution.md)
- **Thesis link** Explains why a finite set of Fourier tones can span the signal space.

<a id="sep-02-inner-product"></a>

### Sep 2, FSP §§2.2.2–2.2.4, retrospective 16–17

- **Stuck** Which argument gets conjugated and what a norm measures.
- **Clicked** The book is linear in its first argument. Norms quantify signal size and orthogonality measures zero inner product. The individual tests are reconstructed.
- **Knowledge** [K18](knowledge/K18-spaces-and-notation.md)
- **Thesis link** Fixes the conjugation convention for Fourier coefficients and autocorrelation.

<a id="sep-08-operator"></a>

### Sep 8, FSP §2.3.3, retrospective 18

- **Stuck** What the supremum in an operator norm means.
- **Clicked** CJ’s two-dimensional calculation reaches 4. In this example the greatest stretch is attained by a unit input.
- **Knowledge** [K02](knowledge/K02-finite-fourier-and-convolution.md), [K05](knowledge/K05-magnitude.md)
- **Thesis link** Connects operator size to the largest frequency gain for circular convolution.

<a id="sep-12-shift"></a>

### Sep 12–14, FSP §3.6.1, retrospective 19–21

- **Stuck** Wraparound, fixed versus running indices, and the normalization of Fourier vectors.
- **Clicked** A circular delay scales a Fourier tone by a phase. The reconstructed proof keeps the frequency index fixed and sums over sample indices.
- **Knowledge** [K02](knowledge/K02-finite-fourier-and-convolution.md)
- **Thesis link** Supplies the eigenvector relation behind the convolution theorem.

<a id="sep-12-dft"></a>

### Sep 12–14 and 20, FSP §3.6.1, retrospective 22–30

- **Stuck** What the hat means, why the spike moves, and why the half-amplitude tone changes its height.
- **Clicked** CJ placed the eight-sample spike at bin 2 and generalized it to the input frequency modulo the length. The two-tone example separates location from magnitude.
- **Knowledge** [K02](knowledge/K02-finite-fourier-and-convolution.md), [K03](knowledge/K03-frequency.md), [K04](knowledge/K04-dtft-and-frequency-response.md)
- **Thesis link** Gives a small independent check on how DFT bins represent frequencies.

<a id="sep-20-convolution"></a>

### Sep 20, FSP §§3.3.3 and 3.6, retrospective 31–33 and 37–38

- **Stuck** What the hatted convolution equation means and whether equal magnitude determines the output.
- **Clicked** A tone is scaled by its own multiplier. The circular identity-versus-shift example is reconstructed. [K11](knowledge/K11-same-magnitude-different-lag.md) supplies the causal reversed-tap example.
- **Knowledge** [K02](knowledge/K02-finite-fourier-and-convolution.md), [K05](knowledge/K05-magnitude.md), [K11](knowledge/K11-same-magnitude-different-lag.md)
- **Thesis link** Connects gain and phase to Set0 Problem 9 while distinguishing circular and causal settings.

<a id="sep-20-experiment"></a>

### Sep 20, Set0 Problem 8, retrospective 34–36

- **Stuck** How to turn two periods and a noise term into a finite experiment.
- **Clicked** CJ worked out the sample indices and cycle counts. The spectral-bin predictions are reconstructed and were checked against C6.
- **Knowledge** [K05](knowledge/K05-magnitude.md)
- **Thesis link** Shows how to verify the presence and attenuation of known frequencies.

<a id="sep-20-adjoints"></a>

### Sep 20, Assignment discussion, retrospective 39–44

- **Stuck** Transpose indexing, why the adjoint reverses multiplication, and what unitarity preserves.
- **Clicked** CJ identified the index swap and connected norm preservation to inner products. Several proofs were reconstructed, and the probability interpretation remains conditional on amplitudes.
- **Knowledge** [K02](knowledge/K02-finite-fourier-and-convolution.md), [K18](knowledge/K18-spaces-and-notation.md)
- **Thesis link** Explains why the normalized DFT preserves energy.

## Original chat-by-chat index

<a id="chat-1"></a>

### Aug 8, "Project context setup"
- Which book is the spine. Plan was built on Stein & Shakarchi → Gabe named FSP, so FSP is the spine ([K00](knowledge/K00-thesis-overview.md)).

<a id="chat-2"></a>

### Aug 31, "Planning a quantitative research path for grad school"
- "So I have to prove an unproven thesis?" → No; classical theory, my part is the benchmark ([K00](knowledge/K00-thesis-overview.md)).
- Has it been done? → deep search, my grep, control check ([K17](knowledge/K17-prior-art.md)).
- Filter, transfer function, gain-phase, all-pass factorization ("idk what this means, am I cooked?") → the numeric 3-day average; two numbers per frequency ([K01](knowledge/K01-filters.md), [K06](knowledge/K06-phase.md), [K15](knowledge/K15-minimum-phase-all-pass-and-bode.md)).
- "How do I get the pure idea so I know where to start?" → the wall ([K00](knowledge/K00-thesis-overview.md)).
- Paley-Wiener: statement, why I need it, how it connects to complex analysis → rigidity ([K14](knowledge/K14-paley-wiener.md)).
- "You're sending me from paper to paper" → one action at a time ([K17](knowledge/K17-prior-art.md)).
- Why call him "G"? He signed an email that way; I call him Gabe.

<a id="chat-3"></a>

### Sep 27, "Organizing notes from previous conversations"
- How to put 2.5.5 into notes for my project → Toeplitz / lower triangular / diagonal framing ([K02](knowledge/K02-finite-fourier-and-convolution.md)).
- Which problems to do → all of Set0 including the convolution theorem challenge; quantum set 11 to 16 and 18 to 23, each right before the Set0 problem it supports; traps: conjugate slot and the letter S ([K02](knowledge/K02-finite-fourier-and-convolution.md), [K18](knowledge/K18-spaces-and-notation.md)).

<a id="chat-4"></a>

### Oct 5, "Convolution theorem proof outline"
- "Am I ready for Set1?" (yes/no only, no content) → yes, after 3.3.3 and Set0 #2 and #3; do it before 3.6 so 3.6 doesn't spoil it.

<a id="chat-5"></a>

### Oct 5, "Understanding DFT notation and syntax"
- Missing hats in the theorem; k and ℓ live in {0, ..., N−1}; 1(a) needs the mod N step; shift-invariance wording ("independent of shifting," "doubling each index"); why the scalar pulls out (linearity); 1(d) circular reasoning caught, then the tones explanation; eigenvectors aren't unique; where ĥ came from; entries vs vectors; 2(d) Fourier coordinates; "prove" vs "conceptual" ([K02](knowledge/K02-finite-fourier-and-convolution.md)).

<a id="chat-6"></a>

### Oct 12, "Proving the convolution theorem"
- Why S appears when the theorem doesn't mention it (work backward); what ℓ is; convolution letter conventions; numbers vs vectors; ⟨e_k, e_k⟩ = N vs 1; dividing equal numbers gives 1 ([K02](knowledge/K02-finite-fourier-and-convolution.md)).

<a id="chat-7"></a>

### Oct 18, "Section 3.6 note-taking guidance"
- What is the DTFT? I'd skipped 3.4 ([K04](knowledge/K04-dtft-and-frequency-response.md)). Ex 3.27: sparse DFT samples can fake all-pass or linear phase, so zero-pad ([K04](knowledge/K04-dtft-and-frequency-response.md), [K15](knowledge/K15-minimum-phase-all-pass-and-bode.md)).

<a id="chat-8"></a>

### Oct 19, "Building an academic research showcase website"

no concepts (site context; I dropped the resume placeholders).

<a id="chat-9"></a>

### Oct 21, "Optimal approach to foundations of signal processing"
- 2.1 took 2.5 hours for 8 pages → three-pass method, timer, Chapter at a glance, Quick reference (Part F).
- The * symbol; notation overload; "too much filler, define the notation" → symbol table ([K18](knowledge/K18-spaces-and-notation.md)).
- NotebookLM → only for pass-3 lookups and quiz questions, verify notation, never instead of working the examples.
- Does my first problem set fit the thesis? → Problem 9 is the thesis; 2.5.5 reinstated, 3.6 pulled forward ([K02](knowledge/K02-finite-fourier-and-convolution.md), [K11](knowledge/K11-same-magnitude-different-lag.md)).
- Why read 3.6 before 3.2 and 3.4 → my problem sets live in ℂ^N ([K02](knowledge/K02-finite-fourier-and-convolution.md)).
- "How does this reading lead to the theorem?" → the ℂ^N degeneracy ([K02](knowledge/K02-finite-fourier-and-convolution.md)).
- A two-tap task before reading 3.4 → "learn through the textbook" ([K11](knowledge/K11-same-magnitude-different-lag.md)).
- LSI ([K01](knowledge/K01-filters.md)); 3.4.1 notes ([K04](knowledge/K04-dtft-and-frequency-response.md)); L² norm and finite energy ([K04](knowledge/K04-dtft-and-frequency-response.md)); j ([K18](knowledge/K18-spaces-and-notation.md)); DFT vs DTFT ([K04](knowledge/K04-dtft-and-frequency-response.md)).

<a id="chat-10"></a>

### Oct 25, "ℓ¹, ℓ² and L∞ spaces"
- Definitions didn't land → three tests ([K18](knowledge/K18-spaces-and-notation.md)).

<a id="chat-11"></a>

### Oct 26, "Website session update prompt"

no concepts.

<a id="chat-12"></a>

### Nov 2, "Required pre-reading"
- Notes for 3.4.2 to 3.4.4 (usable, not condensed) ([K04](knowledge/K04-dtft-and-frequency-response.md) to [K06](knowledge/K06-phase.md)).
- Signals on ℤ (market data, (1+i)n); shift direction; where the spike of Sδ goes; what bigger ω does; "go to 0" vs "are 0"; "diverges" vs "= ∞"; δ ∗ x; why averaging smooths ([K01](knowledge/K01-filters.md), [K03](knowledge/K03-frequency.md)).
- H(ω)[n] (drop the n); "phase space" vs frequency domain; h ∗ f_k = ĥ[k] f_k; zoom-out on 4(c) ([K04](knowledge/K04-dtft-and-frequency-response.md)).
- The half-angle step; H(π) = −1 is a rotation ([K06](knowledge/K06-phase.md)).
- Garrett's notes → support in time vs ROC ([K13](knowledge/K13-z-transform-and-roc.md), [K14](knowledge/K14-paley-wiener.md)).
- Future-looking vs past-looking filter and the criterion ([K14](knowledge/K14-paley-wiener.md)).

<a id="chat-13"></a>

### Nov 11, "3-point vs 2-point filter comparison"
- 6(c) pointwise vs aggregate ([K05](knowledge/K05-magnitude.md)). 7(b) interpretation ([K06](knowledge/K06-phase.md)). 8(a) a circle, not a sphere; finite vs infinite ([K03](knowledge/K03-frequency.md)). Why |e^{−iωk}| = 1 ([K04](knowledge/K04-dtft-and-frequency-response.md)). WMA phase pieces, arctan, the sign of group delay, the small-angle swap, why the delay varies ([K06](knowledge/K06-phase.md) to [K08](knowledge/K08-lag-and-center-of-mass.md)). "I don't really know how to read this graph" → panel by panel (C3). Time pressure: "make sure you're aware of the time I need." H₁/H₂/H₃ and Paley-Wiener ([K11](knowledge/K11-same-magnitude-different-lag.md), [K14](knowledge/K14-paley-wiener.md)). "Where tf did y[n] come from?" → y = h ∗ x. How PW connects to the minimum-lag benchmark ([K14](knowledge/K14-paley-wiener.md)). A single zero vs an interval ([K14](knowledge/K14-paley-wiener.md)). Same |H| ⟹ shift? ([K11](knowledge/K11-same-magnitude-different-lag.md)). Bode, then "define every last thing" ([K15](knowledge/K15-minimum-phase-all-pass-and-bode.md)).

<a id="chat-14"></a>

### Nov 11, "Defining |H| from textbook"
- |H| in FSP's notation; the SMA's |H| = 1 only at DC; permutations of [a, b, c] ([K05](knowledge/K05-magnitude.md)).

<a id="chat-15"></a>

### Nov 11, "Website update prompt request"

no concepts (site rules: j convention, no em dashes, HMA section untouched, Bode formula unpublished).

<a id="chat-16"></a>

### Nov 14, "Reading plan and group delay study"
- What my figures show: Set2 #6 and #8 are magnitude only; the wma_vs_sma panels; π jumps are sign flips; the negative dip near ω ≈ 2 is extrapolation of a smooth envelope (lesson Step 3), not a bug ([K06](knowledge/K06-phase.md), [K09](knowledge/K09-negative-group-delay.md), Part C).

<a id="chat-17"></a>

### Nov 15, "Negative group delay in causal filters"
- Negative delay and causality; the explorer ([K09](knowledge/K09-negative-group-delay.md)). Videos vs a lesson → no video series covers this chain; a step-by-step lesson instead. Steps 1, 2, 4 ([K06](knowledge/K06-phase.md) to [K08](knowledge/K08-lag-and-center-of-mass.md)). Envelope and carrier ([K07](knowledge/K07-group-and-phase-delay.md)). The second phase-delay computation wasn't helping → dropped ([K07](knowledge/K07-group-and-phase-delay.md)). (1.5, 0, −0.5) and its overshoot; the HMA tradeoff in my words ([K09](knowledge/K09-negative-group-delay.md), [K16](knowledge/K16-hull-moving-average.md)).

<a id="chat-18"></a>

### Nov 15, "Downloading FSP on new computer"
- The project copy was corrupted; a fresh copy from the authors' site (free, Creative Commons). Check about 677 pages and about 12.5 MB.

<a id="chat-19"></a>

### Nov 16, "Notes for 3.5.1"
- 3.5.1 and 3.5.2 notes; the missing jump pieces (partial fractions, ROC inside vs outside, u, sorting poles, cancelling); the z-plane; why it matters; geometric series as building blocks ([K13](knowledge/K13-z-transform-and-roc.md)).

<a id="chat-20"></a>

### Nov 19, "Autocorrelation and Wiener-Khinchin theorem"
- Index order h_{k−n}; sliding tables; H̃ vs H*; the labeled build; Wiener-Khinchin ([K12](knowledge/K12-autocorrelation.md)).

<a id="chat-21"></a>

### Nov 19, "Pulling local math plot files"
- Temp-folder file:// paths can't be opened from a chat; upload them or copy into the repo. Figures 1 and 2 explained (C1, C2). Why negative where negative; the arrow picture; ω isn't a function; the Taylor bridge; flipped samples; 6-point vs 3-point numbers and the simulation; the angle and effective-weight confusion; which sign is future-looking; (1.5, 0, −0.5); [1, 2] by hand ([K09](knowledge/K09-negative-group-delay.md), [K10](knowledge/K10-zeros-and-delay.md)).

<a id="chat-22"></a>

### Nov 22, "Week off project planning summary"
- The week plan (Part F) and Gabe's concept index request (this part).

The retrospective’s entries 45–49 describe later research with incomplete transcripts. For negative group delay, the November 15 and 19 chats and question-log entries 17 and 21 document the envelope and impulse explanations. They leave independent completion of any reconstruction open.

## Add a new entry

Record the date, source or exercise, what you were stuck on, what clicked, the relevant K-section, and one sentence connecting it to the thesis. Mark reconstructed reasoning and unresolved exercises when they arise.
