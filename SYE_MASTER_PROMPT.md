# SYE MASTER PROMPT: CJ Perriello, Math Honors Thesis (SYE)

**How to use this file (CJ):** put this file in an empty folder where the repo should live. Open Claude Code (desktop) in that folder and say: "Read SYE_MASTER_PROMPT.md completely, then do Step 0." The agent works in six phases and stops after each one with a report. Reply "go" to continue, or answer its questions first.

**What's inside**
- Part A: instructions for the agent (rules, how it reports back to me, phases, layout, code)
- Part B: knowledge base K00 to K18: what we know, why it's true, how I got there, figures, self-checks
- Part C: figures: what exists, what each one shows (with numbers to check), what to build, what not to build
- Part D: concept index, chat by chat (what I didn't understand and what made it click)
- Part E: timeline
- Part F: plan, open items, questions for Gabe

Sources: the 22 Claude chats in my "Math sye" project (Aug 8 to Nov 22, 2026), FSP (Vetterli, Kovačević, Goyal, *Foundations of Signal Processing*, 2014), and problem sets Set0, Set1, Set2.

---

# PART A: INSTRUCTIONS FOR THE AGENT

## A0. Step 0 (do this first, then STOP)
Read this entire file. Then reply with:
1. One paragraph: what you understand the job to be.
2. The six phases, one line each.
3. Anything here that looks contradictory, or that you can't do on this machine.
4. Your questions for me.

Then STOP and wait for "go". Don't create, copy, or move anything yet.

## A1. The job
I'm CJ (Christopher) Perriello, senior math major at St. Lawrence University. This repo is for my math honors thesis (SYE) with advisor Gabriel Dorfsman-Hopkins (I call him Gabe). You will:
- find my scattered files (scripts, plots, PDFs, notes) and organize them into one git repo,
- turn the knowledge base in Part B into notes files I can study from,
- make every figure reproducible from a script, and explain every figure back to me,
- set up the concept index Gabe asked for (Part D), the timeline (Part E), and the plan (Part F),
- keep me in the loop the entire time (section A3). This matters as much as the files.

## A2. Rules (copy these into CLAUDE.md)

**Writing**
- No em dashes anywhere. Use commas, colons, or parentheses.
- Plain words first, then the formula. Label equations (1), (2), ... whenever there's more than one. Use concrete numbers when explaining.
- Every notes file about an FSP section ends with a "Thesis link" line.
- Thesis-facing notes use j for the imaginary unit (FSP convention). The problem sets use i. Keep whatever the source uses and say which at the top of the file.
- FSP writes H(e^{jω}); the problem sets write H(ω). Same object.

**Honesty**
- Never invent numbers or results. If a number isn't in this file or produced by code you ran, don't write it.
- HMA benchmark results are NOT computed. Leave TODOs.
- Don't publish the Bode integral formula (website, README, anything meant for other people) until I've checked its sign convention against Garrett's notes.
- Novelty wording, exactly: "this benchmark does not appear in the main moving-average literature." Never "first," "novel," or "nobody has done this" without my sign-off.
- If you're unsure a claim is right, mark it UNVERIFIED in the file and ask me in your report.

**My learning (important)**
- My reading frontier is FSP 3.5.2. Don't add explanations or results from 3.5.3 onward. Where Part B previews them, keep the word "preview."
- Part B has "Self-checks" with no answers. Do not answer them anywhere. They're for me.
- Lesson Step 5 (pole-zero plots for the two-tap and three-tap pairs) is mine to do after I read 3.5.3. Don't make pole-zero plots.

**Files**
- Ask before deleting, moving, or overwriting anything. Copying is always fine.
- Never edit my original scripts in place. Copy them into the repo and edit the copies. Report every change you make to them.
- Never touch my website code. Record its path only.
- Keep PDFs and books in refs/ and out of git. Never commit the Zakamulin & Giner handbook.

**How to talk to me**
- Direct and short. Tables are fine. Explain the core idea before vocabulary.
- If I say I'm confused, go one step at a time with labeled equations and real numbers.
- Don't pile on unrelated suggestions. Put extra ideas in notes/questions-for-cj.md instead.

## A3. Reporting: keep me in the loop

**A3.1 Stop points.** Every phase ends with a report and a STOP. Don't start the next phase until I reply "go." Inside long phases, send a short progress note at natural checkpoints (after each script, after each figure, after each batch of notes files).

**A3.2 Report format.** Use these headers every time:

```
REPORT: Phase <n>, <name>  (<date>)
1. Done: what I did, every file created / copied / changed (paths)
2. Found: what I discovered (tables where useful)
3. What this means for you: plain-language explanation, linked to Part B (K-numbers)
4. Problems: anything that failed, looked wrong, or couldn't be found
5. Decisions needed: numbered questions, yes/no where possible
6. Next: exactly what I'll do in the next phase if you say go
```

**A3.3 Where reports live.** Save each report as reports/<YYYY-MM-DD>-phase<n>.md. Keep STATUS.md at the repo root current: current phase, done, waiting on CJ, open questions, last commit hash. Keep notes/questions-for-cj.md as a running list; remove items once I answer.

**A3.4 Explain-back requirements**
- **Every script you find:** what it computes, its parameters, what it plots, whether it runs, which K-section it supports, and any convention issue (sign of the exponent, normalization, masking, imports).
- **Every figure you generate:** a figure card (A6.4), included in the report.
- **Every knowledge file you write:** three lines: what it covers, the one idea to remember, anything you couldn't verify or place.
- **Every test run:** pass or fail per test, with the actual numbers.
- **Any difference** between my own notes and Part B: quote both and ask which to keep.

**A3.5 End of every session** (even mid-phase), finish with:
- What you now have (3 to 6 bullets)
- What's still open
- What I need from you

## A4. Phases

**Phase 1: Inventory**
Search home, Desktop, Downloads, Documents, iCloud Drive, and /private/var/folders/*/*/T/ for:
- Scripts: wma_vs_sma.py; problem_6d.py; problem_6e.py; plot_revised.py; the 3-point WMA vs SMA three-panel script (it imports frequency_response from problem_6e.py, SIGNAL_FREQUENCIES from problem_6d.py, and uniform_h from plot_revised.py; the file name may differ); any Set2 #6 script (2-point, 3-point, d-point |H|, possibly with a slider); any Set2 8(d) script (|E_θ,B(ω)|); any Set0 #8 script (sin(2πn/50) + 0.5 sin(2πn/5) + noise, moving averages, DFT magnitude).
- Plots: plots.html inside math-plots-* temp folders. Known: math-plots-nipm7kxa and math-plots-ebglh2aw, under /private/var/folders/tp/l468hkdn021dpqgcq9y4qhnw0000gn/T/. **Copy these into a _staging/ folder immediately** (macOS clears temp folders). This is the only action allowed in Phase 1.
- PDFs: FSP_v1.1_2014.pdf (a good copy is about 677 pages, about 12.5 MB; an older copy was corrupted, so check the page count), Set0.pdf, Set1.pdf (the convolution theorem set), Set2.pdf, the quantum computing set (possibly named Set1Better.pdf), Garrett's Paley-Wiener notes.
- My website code (site: https://cj-perriello-research.christopherjperriell.chatgpt.site/). Path only.
- Any notes I've saved for FSP sections (markdown, text, exports, scans).

Report: a table (path, size, modified date, what it is, proposed destination), the script explain-backs (A3.4), and a list of what you expected but didn't find.

**Phase 2: Scaffold**
Create the layout in A5. git init, .gitignore, README.md (thesis in plain words from K00), CLAUDE.md (A2 rules plus "reading frontier: FSP 3.5.2"), STATUS.md, reports/, notes/questions-for-cj.md. Copy (don't move) the files you found into place. Report the tree and the first commit.

**Phase 3: Knowledge base and notes**
- Split Part B into notes/knowledge/K00-<slug>.md through K18-<slug>.md, one file per section. Keep the text; you may fix formatting, not meaning.
- Create notes/fsp/ files (list in A5). If I already have notes for a section, keep mine on top and put Part B's matching content under a heading "From the knowledge base."
- Report the three-line summary for each file, plus conflicts with my notes.

**Phase 4: Code and figures**
- Build lib/filters.py and tests (A6). Run the tests. Report the numbers.
- Port my scripts into figures/src (copies), make them save into figures/out, regenerate, and compare against Part C's numbers to check.
- Build the Part C figures marked BUILD and the widgets marked REBUILD.
- One figure card per figure. **Stop after the first three figures** for a check-in, then continue.

**Phase 5: Concept index, timeline, plan**
- notes/concept-index.md from Part D, plus a topic-sorted table (topic, entry, chat date, K-section).
- notes/timeline.md (Part E) and notes/plan.md (Part F).
- Report the five open items most worth my time this week.

**Phase 6: Tour and handoff**
- START_HERE.md: reading order of the repo, what each folder is for, the eight figures that best explain the thesis (in order), and how to regenerate everything.
- site-exports/: two-sentence captions for figures marked safe for the website in Part C.
- Final report with A3.5 and the questions for Gabe from Part F.

## A5. Layout

**Later plan update:** Phase 7 adds a separate interactive study site after the Phase 6 handoff. See [the updated plan](notes/plan.md#after-the-repo-handoff) for the search experience, Superlite chat review, and publication decision.

```
sye/
  README.md               plain-language thesis (K00) + how to regenerate figures
  START_HERE.md           written in Phase 6
  CLAUDE.md               rules (A2) + reading frontier
  STATUS.md               live dashboard
  reports/                one file per report
  notes/
    knowledge/            K00 ... K18 (Part B)
    fsp/                  2.5.5, 3.2, 3.3.3, 3.4.1, 3.4.2, 3.4.3, 3.4.4, 3.5.1, 3.5.2,
                          3.5.3 (TODO), 3.5.4 (TODO), 3.6
    concept-index.md      Part D + topic table
    timeline.md           Part E
    plan.md               Part F
    questions-for-cj.md
  problem-sets/
    set0/ set1/ set2/ quantum/    my writeups (statements live in refs/)
  writeups/
    set0-p9/              December deliverable skeleton
    thesis/               LaTeX skeleton
  figures/
    src/  out/  widgets/
    FIGURES.md            catalog of figure cards
  lib/filters.py
  tests/test_filters.py
  site-exports/
  refs/                   PDFs (gitignored) + README.md with citations
```

.gitignore: refs/*.pdf, refs/*.epub, .venv/, __pycache__/, .DS_Store, _staging/

**Writeup skeletons (headings and two-line purpose comments only, no content)**
- writeups/thesis/: 1 Smoothing forces lag (the wall); 2 The finite case and why it's degenerate; 3 Frequency response, phase, group delay; 4 The z-transform, zeros, all-pass, minimum phase; 5 Paley-Wiener and Bode; 6 The HMA against its minimum-phase floor; 7 Conclusion.
- writeups/set0-p9/: The question; A two-tap counterexample; Why magnitude can't see reversal (autocorrelation); Where causality and zeros enter; What's left for the thesis.

## A6. Code and figures

**A6.1 Conventions** (put them in lib/filters.py's docstring)
- H(ω) = Σ_k h[k] e^{−jωk}. ω in radians per sample. Plot real filters on [0, π].
- h[0] multiplies today's sample, h[1] yesterday's, and so on.
- Group delay in samples. Mask where |H| < 1e-2 and say so in every caption.

**A6.2 lib/filters.py**
- sma(L): L taps of 1/L
- wma(L): weights L, L−1, ..., 1 divided by L(L+1)/2
- hma_taps(n): taps of WMA_{√n} applied to (2·WMA_{n/2} − WMA_n). Document the rounding you use for √n and n/2 and ask me to confirm it.
- freq_response(h, w)
- group_delay(h, w): two ways, with an assert that they agree away from zeros of H: (a) minus the numerical derivative of the unwrapped phase; (b) the exact formula τ(ω) = Re[ Σ_k k·h[k]·e^{−jωk} / H(ω) ].
- center_of_mass(h) = Σ k·h[k] / Σ h[k]
- zeros(h): roots of the tap polynomial (for checks only; no pole-zero plots)
- per_zero_group_delay(rho, theta, w) = (ρ² − ρ cos(ω−θ)) / (1 + ρ² − 2ρ cos(ω−θ))
- Stubs only, each with a TODO pointing to Part F: minimum_phase_from_magnitude, bode_phase, hma_benchmark.

**A6.3 tests/test_filters.py** (print the numbers; they go in the report)
1. SMA_L group delay = (L−1)/2 away from zeros, L = 2 to 8.
2. τ(0) = center_of_mass(h) for random taps.
3. WMA_N τ(0) = (N−1)/3, N = 2 to 10.
4. (1, 1/2) and (1/2, 1): identical |H|; τ(0) = 1/3 and 2/3.
5. Reversing real taps preserves |H| (random taps).
6. [1, 1, 0] vs [1, 0, 1] at ω = π/2: |H| = √2 vs 0.
7. 2-point vs 3-point SMA |H| cross at ω = 2·arccos(1/4) ≈ 2.636.
8. [1, 2] and [2, 1]: group delays add to exactly 1 at every ω.
9. Per-zero group delay averaged over [−π, π): 0 for ρ = 0.5; 1/2 for ρ = 1 (away from ω = θ); 1 for ρ = 2.
10. 6-point WMA at ω = 2π/5: τ ≈ −1.18, |H| ≈ 0.23. 3-point WMA there: τ ≈ +0.35, |H| ≈ 0.63.
11. h = (1.5, 0, −0.5) on input 0, 1, 2, 3, 3, 3, 3 gives 0, 1.5, 3, 4, 3.5, 3, 3.
12. The two group delay methods agree (report the max difference).

**A6.4 Figure card** (one per figure, in FIGURES.md and in the report)

```
Figure: <file in figures/out>
Script: <figures/src/...> (parameters)
In plain words: <2 to 3 sentences: what you see>
Numbers to check: <expected values from Part C> vs <what the run produced>
What it does NOT show: <for example: magnitude plots say nothing about lag>
Concept: <K-sections>
Status: done / needs CJ / planned
Safe for website: yes / no (no if it uses 3.5.3+ material or HMA benchmark results)
```

---

# PART B: KNOWLEDGE BASE

Each section has the same parts: **In plain words**, **What we know** (labeled equations), **Why**, **How I got there** (the chats, what I was stuck on, what made it click), **Figures**, **Thesis link**, and sometimes **Self-checks** (no answers, on purpose). Dates are Claude chats in my "Math sye" project. Problem-set material keeps i for the imaginary unit; everything else uses j.

## K00. The thesis on one page

**In plain words.** Any filter that smooths a price series in real time has to lag behind it, because it can only use past data. For a given amount of smoothing there is a minimum possible lag: a floor ("the wall"). The thesis works out that floor from classical math and measures how far real trading filters, mainly the Hull Moving Average (HMA), sit above it. Lag above the floor is wasted: delay that buys no extra smoothing.

**Two halves**
1. Expository: rebuild the classical theory (Paley-Wiener, the Bode gain-phase relation, minimum-phase / all-pass factorization, Hardy spaces) from the assigned texts, mainly FSP.
2. Applied: benchmark the HMA (and possibly other named filters) against the floor.

**Is it new?** The theory is classical (1930s and 40s). Using the floor as a benchmark for trading filters is what hasn't been done (K17).

**The chain** (each link needs the one before it)

| # | Link | Where | Status |
|---|---|---|---|
| 1 | A filter is convolution with its taps | K01 | done |
| 2 | Pure waves come out of a filter unchanged in shape, only scaled; the scale is H(ω) | K02, K04 | done |
| 3 | Magnitude = how much survives (smoothing); phase = how far it shifts (lag) | K05, K06 | done |
| 4 | Group delay turns phase into "samples late"; a smoother's lag = group delay at ω = 0 = center of mass of the taps | K07, K08 | done |
| 5 | Group delay can go negative: extrapolation, not prediction | K09 | done |
| 6 | Zeros control delay: each zero inside the unit circle averages 0 delay, on it 1/2, outside 1 | K10 | done (preview of 3.5) |
| 7 | One magnitude can come with different lags, because \|H\|² only sees the autocorrelation | K11, K12 | done |
| 8 | z-transform: causality becomes a statement about the region of convergence | K13 | 3.5.1-3.5.2 done |
| 9 | Paley-Wiener: which magnitudes a causal filter can have at all | K14 | concept done; Garrett in Dec |
| 10 | Minimum-phase / all-pass split: τ = τ_min + τ_ap with τ_ap ≥ 0, so τ ≥ τ_min. Bode computes φ_min from \|H\| | K15 | stated; FSP 3.5.3-3.5.4 next |
| 11 | HMA benchmark: τ_HMA against τ_min for the same \|H\| | K16 | not started (winter break) |

**Why the finite case isn't enough.** In ℂ^N there is no causality, so there is no floor (K02). The thesis needs infinite sequences.

**How I got there**
- Apr 25 to May 18, 2026 (emails): I asked Gabe about an SYE; he suggested Fourier theory, FFTs, and signal processing ("complex analysis in action," nice visualizations). I committed; he linked FSP.
- Aug 8: chose Fourier over quantum computing. I caught that a reading plan had pushed Stein & Shakarchi over the book Gabe actually named; FSP became the spine.
- Aug 31: three candidate spines (causality and analyticity, time-frequency localization, wavelets); picked causality and analyticity. I asked "so is this an unproven thesis I'm supposed to prove?" No: the theory is settled textbook math, and my contribution is pointing it at trading filters. I asked for the idea "dumbed down," then with no terms at all, and got the wall picture. I couldn't stand behind the first email draft to Gabe (too many terms I didn't know), so it was rewritten in plain language with a line admitting I was still learning the vocabulary.
- Oct 21: for a meeting I needed to say how the reading leads to the theorem. The ℂ^N degeneracy argument (K02) became the bridge.

## K01. What a filter is

**In plain words.** A filter builds a new series by combining recent values of the old one with fixed weights. A 3-day moving average on prices 10, 12, 11, 13, 15 gives 11, 12, 13. That's a filter.

**What we know**

(1) y[n] = Σ_m h[m] x[n−m]    (convolution: y = h ∗ x)

- h is the list of taps, also called the impulse response: feed in δ and h comes out.
- LSI (linear shift-invariant) is FSP's name for what other books call LTI. Linear plus shift-invariant forces the system to be convolution with some h (FSP 3.3.3). "LSI system," "filter," and "convolution with h" are one object.
- Causal: h[m] = 0 for m < 0, so y[n] only uses x[n], x[n−1], .... That's the only kind you can run on live data.
- Set2 #3 examples: h = δ gives δ ∗ x = x (identity). h[1] = 1 (all else 0) gives x[n−1], the shift S, a one-sample delay. h[0] = h[1] = 1/2 gives (x[n] + x[n−1])/2. The centered 3-point average (1/3 at m = −1, 0, 1) gives (x[n+1] + x[n] + x[n−1])/3: no lag, but it needs the future value x[n+1], so it's not causal.
- A signal on ℤ needs a value at every integer. A recorded price series gets defined as 0 (or held constant) outside its window.

**Why averaging smooths (Set2 3e).** Test the two extremes. A constant passes through unchanged. The fastest possible signal, (−1)^n, is wiped out, because each sample cancels its neighbor. Slow things survive, fast things cancel. (That's H(0) = 1 and H(π) = 0 before we had the notation.)

**How I got there**
- Aug 31: "idk what this means either, am I cooked?" about "a rule that combines recent values." The 3-day average with real numbers made it click.
- Nov 2 (Set2): I described the shift as "hopping off the first term and shifting everything up." On ℤ nothing falls off, and S moves the signal later (right): (Sx)[n] = x[n−1]. One sample of delay is one sample of lag. I first put the spike of Sδ at n = −1; plugging into the definition put it at n = 1.
- Nov 2: for δ ∗ x I said "0 unless n = 0." The fix was separating the sum index m from the time n: only the m = 0 term survives, and it gives x[n] at every n.
- Wording fixes: terms outside a finite support "are 0," not "go to 0"; a sum that blows up "diverges," it doesn't "= ∞."
- Set2 3(f): the 2-point average is centered at n − 1/2 (half a sample of lag); the centered 3-point has no lag but needs the future. My first concrete look at the smoothing / lag / causality tradeoff.

**Thesis link.** Causality is the constraint everything else is about.

## K02. The finite case: Fourier basis, convolution theorem, and why ℂ^N has no lag floor

**In plain words.** In a finite world where vectors of length N wrap around, pure tones are special: delaying a tone just rotates it. So any operation that "doesn't care when the signal starts" can only scale each tone, never mix tones. Convolution is that kind of operation, so in tone coordinates convolution is plain multiplication.

**What we know** (Set0, Set1, FSP 2.5.5, 3.3.3, 3.6; problem-set notation with i)

(1) e_k[n] = e^{2πikn/N}, k = 0, ..., N−1    (Fourier vectors, unnormalized)
(2) (Sx)[n] = x[n−1] (indices mod N), and S e_k = μ_k e_k with μ_k = e^{−2πik/N}
(3) F is shift invariant ⟺ FS = SF    ("delaying the input just delays the output")
(4) every shift-invariant linear F is diagonal in the Fourier basis: F(e_k) = λ_k e_k
(5) F_h(x) = x ∗ h is linear and shift invariant, and F_h(e_k) = ĥ[k] e_k
(6) Convolution Theorem: (x ∗ h)^[k] = x̂[k] ĥ[k]

- Matrix view (FSP 2.5.5): shift invariance = constant along diagonals (Toeplitz; circulant when it wraps). Causality = lower triangular. In the Fourier basis the matrix is diagonal, with the frequency response on the diagonal. The DFT diagonalizes every circulant matrix (FSP 3.6).
- ⟨e_k, e_k⟩ = N for the unnormalized vectors (N entries of size 1). The orthonormal basis is e_k/√N (Set0 3e). The DFT x̂[k] = Σ_n x[n] e^{−2πikn/N} = ⟨x, e_k⟩ matches the unnormalized vectors, so a 1/N shows up when you expand x and cancels at the end.

**Why (the Set1 proof chain)**
- 1(a) The μ_k are distinct: μ_k = μ_ℓ ⟹ e^{−2πi(k−ℓ)/N} = 1 ⟹ k ≡ ℓ (mod N) ⟹ k = ℓ, because both are in {0, ..., N−1}. The middle step is the real one: e^{iθ} repeats every 2π, so "solving" only gives congruence, and the range finishes it.
- 1(c) S(F e_k) = F(S e_k) (shift invariance) = F(μ_k e_k) = μ_k F(e_k) (F is linear). So F(e_k) is either 0 or an eigenvector of S with eigenvalue μ_k.
- 1(d) The only vectors S scales by μ_k are multiples of e_k. Write any vector as a mix of tones. S scales each tone by its own number, and all the numbers are different (1a), so only pure tone k can come out scaled by μ_k. Therefore F(e_k) = λ_k e_k: F never mixes tones.
- 2(c) F_h(e_k)[n] = Σ_m e^{2πikm/N} h[n−m]. Rename j = n − m (mod N, so j still runs over 0..N−1 once each), split the exponential, pull e_k[n] out of the sum. What's left is Σ_j h[j] e^{−2πikj/N}, which is the DFT formula with the counting letter renamed: ĥ[k].
- 3 Write x = (1/N) Σ_ℓ x̂[ℓ] e_ℓ. Convolve both sides (linearity), use (5), then take the inner product with e_k. Only ℓ = k survives (⟨e_ℓ, e_k⟩ = N if ℓ = k, else 0), so (x ∗ h)^[k] = x̂[k] ĥ[k].
- Shortcut intuition: convolution is built out of shifts, x ∗ h = Σ_m h[m] S^m x, and shifts are diagonal in the Fourier basis.

**Why ℂ^N is degenerate (the bridge to the thesis, Oct 21).** In ℂ^N a filter is fully described by its diagonal ĥ[k] = |ĥ[k]| e^{iθ[k]}. Fixing the magnitude response fixes every |ĥ[k]| and leaves every phase θ[k] free, and lag lives in the phase. But circular convolution wraps around, so there's no past versus future: no causality. Nothing stops you from choosing phases that make lag zero. The question is well posed but has no floor. Causality only means something on ℤ, which is why the reading moves to ℓ²(ℤ), the DTFT, and the z-transform. In matrix language: causality is a condition in the standard basis (lower triangular), magnitude is a condition in the Fourier basis (sizes of the diagonal entries), and the thesis is about how those two limit each other. Wraparound breaks lower-triangularity, so the clean finite diagonalization doesn't settle the causal case.

**How I got there**
- Sep 27: 2.5.5 notes rebuilt around the thesis (Toeplitz, lower triangular, diagonal). Two traps between problem sets: Set0 and FSP conjugate the second slot of ⟨·,·⟩ while the quantum set conjugates the first; S is the shift in Set0 but the phase gate diag(1, i) in the quantum set.
- Oct 5 (Set1 parts): the pasted theorem had lost its hats (without hats it falsely says convolution is entrywise multiplication in time). 1(a) felt trivial; the hidden step was the congruence mod N. Say "congruent mod N," not "multiples of each other." For shift invariance I first wrote "independent of shifting" (that would be F(Sx) = F(x)) and "doubling each index" (fails; doubling each entry passes); swapping the first and last entries fails (N = 3, x = (1, 0, 0)). In 1(c) the scalar comes out because F is linear, not because μ_k is a number (entrywise squaring commutes with S but isn't linear). In 1(d) I caught an explanation that used "S is diagonal," which is the thing being proved; the tones explanation worked, and an N = 2 example was "way too confusing." Eigenvectors are never unique; they come as whole lines. In 2(c): "how do I know it's ĥ, you just sprung that" → match the leftover sum to the DFT definition. F_h(e_k)[n] = ĥ[k] e_k[n] (entries) and F_h(e_k) = ĥ[k] e_k (vectors) say the same thing; don't mix them. In 2(d) I was "completely lost" → Fourier coordinates are "how much of each e_k" (same house, address vs GPS) plus the wiring diagram. "Prove" asks for math; "what does it mean / think about" asks for a concept.
- Oct 12 (Problem 3): "the theorem doesn't mention S, so why is S there?" → start from the theorem and work backward; everything reduces to fact (5), and S is just the tool for proving (5). Also: ℓ is a second counting letter because k is taken; x[n]h[m−n] and x[m]h[n−m] are the same pattern; x̂[ℓ] is a number with no entries, so (a·y) ∗ h = a·(y ∗ h); dividing two equal numbers gives 1, not 0; ⟨e_k, e_k⟩ = N vs 1 is unnormalized vs normalized. I stopped the explanation at Step 1 because I wanted to build the proof myself, one step at a time.
- Oct 21: the degeneracy argument became my answer to "how does this lead to the theorem?"

**Figures.** W1 shift-invariance commuting square; W2 convolution wiring, time vs Fourier (Part C).

**Thesis link.** The finite case shows that magnitude leaves phase free. Only causality on ℤ makes phase cost something.

## K03. Frequency ω

**In plain words.** ω is how fast a wave turns, in radians per sample. A wave that repeats every P samples has ω = 2π/P.

**What we know**

| ω | period | what it looks like |
|---|---|---|
| 0 | infinite | constant |
| 2π/50 | 50 samples | the slow trend in my test signal |
| 2π/5 | 5 samples | the fast wiggle in my test signal |
| π | 2 samples | +1, −1, +1, ... (the fastest possible) |

- Bigger ω means faster: the angle advances more per sample (π/4 takes 8 samples per cycle, π/2 takes 4).
- e^{j(ω+2π)n} = e^{jωn} for integer n, so only an interval of length 2π matters, [−π, π). That's aliasing: 2π − 0.1 is really −0.1, slow and turning backward.
- Negative ω is rotation the other way. Real signals contain +ω and −ω equally, so real plots are mirror images; read [0, π].
- Walking along ω from −π to π is walking once around the unit circle, at the point e^{jω}. "Near a zero" means "at a frequency close to that zero's angle."
- For signals on ℤ the frequency domain is functions on one circle, S¹. For ℂ^N it's the N points 2πk/N on that circle.

**How I got there**
- Nov 2 (Set2 #2): I said a larger ω slows the wave down. Counting samples per cycle fixed it.
- Nov 11 (8a): "periodic functions on maybe a sphere or 4-dimensional circles?" → one ordinary circle. "So the difference between finite and infinite is just renaming frequency and angle?" → no: what changes is which angles are allowed (N points vs the whole circle).
- Nov 19: "what is w shape like a function" → ω isn't a function; it's the input (the x-axis). H, φ, and τ are the functions of ω.

## K04. The DTFT and the frequency response H(ω)

**In plain words.** Feed a pure wave e^{jωn} into any filter and the same wave comes out, multiplied by one complex number. That number, as a function of ω, is the frequency response H(ω), and it tells you everything the filter does.

**What we know**

(1) H(ω) = Σ_k h[k] e^{−jωk}    (FSP writes H(e^{jω}))
(2) h ∗ e^{jωn} = H(ω) e^{jωn}    (e^{jωn} is an eigensequence of every LSI system; H(ω) is its eigenvalue; FSP 3.4.1)
(3) DTFT: X(e^{jω}) = Σ_{n∈ℤ} x[n] e^{−jωn};  inverse: x[n] = (1/2π) ∫_{−π}^{π} X(e^{jω}) e^{jωn} dω

- It's the DFT formula with ℤ in place of {0, ..., N−1} and continuous ω in place of integer k. DFT: finite in, N numbers out. DTFT: infinite in, a function on [−π, π) out. The DFT of a length-N sequence is the DTFT sampled at ω = 2πk/N (Set2 4d). The FFT is a fast algorithm for the DFT, not a different transform.
- Existence (FSP 3.4.2). Finite support: always exists (it's a finite sum). x in ℓ¹: exists at every ω and is continuous, because |x[k] e^{−jωk}| = |x[k]| and Σ|x[k]| < ∞ (absolute convergence; the bound doesn't depend on ω, so convergence is uniform). x in ℓ² only: converges in mean square; can fail at single points (the sinc at ω = π/2); Gibbs overshoot of about 9% that narrows but never shrinks. No decay at all (x = 1): converges nowhere, but writing 2πδ(ω) with the Dirac delta works as bookkeeping because the inverse formula gives x back.
- |e^{−jωk}| = 1 because θ = −ωk is real and cos²θ + sin²θ = 1. It's a point on the unit circle.
- FSP's norm on L²([−π, π)) has no 1/2π, so Parseval reads ‖X‖² = 2π‖x‖² and F/√(2π) is unitary.
- Properties I use (FSP 3.4.3): time shift x[n−n₀] ↔ e^{−jωn₀} X; convolution ↔ product; Σh = H(0); real x gives even |X| and odd phase; autocorrelation ↔ |X|²; Parseval.

**How I got there**
- Oct 18: right after 3.6 I asked "what is DTFT" and found out I had skipped 3.4.
- Oct 21: 3.4.1 notes (the DTFT is the eigenvalue of convolution) and 3.4.2 notes. "What does L²([−π, π)) norm mean?" → then "make it super duper simple": square the curve, and the area under it is an actual number, not infinity ("the paint runs out"). j is just i. DFT vs DTFT table.
- Nov 2: notes for 3.4.2, 3.4.3, 3.4.4. I asked for usable notes, not condensed shorthand, but not padded either. Set2 #4: I wrote H(ω)[n]; drop the [n], since H has no n, which is exactly why it can be an eigenvalue. I called ĥ[k] "the filter in the phase space" → "frequency domain." And h ∗ f_k isn't f_k, it's ĥ[k] f_k. I asked to stop calculating and get a zoom-out of where 4(c) was going.
- Nov 11 (Set2 8b, 8c, 8e): the sum might not exist because it can diverge (x = 1 gives X(0) = 1 + 1 + ...); finite support makes it a finite sum; ℓ¹ proof by absolute convergence. I asked why |e^{−iωk}| = 1.

**Thesis link.** Every FIR filter, the HMA included, is in ℓ¹, so its H is continuous and its magnitude and phase are well defined. The ideal brick-wall lowpass has a sinc impulse response: not in ℓ¹, two-sided, not causal. Sharp, discontinuous "ideal" responses are unavailable to filters you can run.

## K05. Magnitude |H(ω)|: how much survives

**In plain words.** |H(ω)| is the factor a wave's size gets multiplied by at frequency ω. 1 means it passes untouched; 0 means it's deleted. Smoothing is a statement about |H| at high frequencies.

**What we know**

(1) H(0) = Σ h[k]    (DC gain; smoothers are normalized to H(0) = 1 so a flat price stays flat)
(2) SMA of length N: |H(ω)| = |sin(Nω/2) / (N sin(ω/2))|

- The SMA's |H| equals 1 only at ω = 0. Its zeros sit at ω = 2πk/N (cycles that fit the window exactly average to nothing). Between zeros the sidelobes leak some high frequency through.
- 2-point vs 3-point causal SMA: |H₂| = |cos(ω/2)|, |H₃| = |1 + 2cos ω|/3. They cross at ω* = 2·arccos(1/4) ≈ 0.84π. The 3-point attenuates more on (0, ω*); the 2-point attenuates more on (ω*, π], where the 3-point's sidelobe climbs back to 1/3 and the 2-point reaches its zero at π. Over the band [π/2, π], the 3-point lets through about a quarter of the energy (∫|H|² ≈ 0.08 vs 0.29).
- More averaging isn't automatically more smoothing. At 2π/5, the 5-point SMA's zero lands exactly on the wiggle and deletes it, while the 6-point SMA's zero moved to 2π/6 and about 0.17 of the wiggle leaks back.
- The WMA never reaches zero, so it passes more of the fast wiggle than an SMA of the same length: at 2π/5 about 0.62, 0.43, 0.27, 0.24 for N = 3, 4, 5, 6 (the 3-point SMA passes about 0.53).
- For real taps [a, b, c]: |H|² = a² + b² + c² + 2(ab + bc) cos ω + 2ac cos 2ω. It depends on which taps are neighbors, so permutations don't all share |H|. Reversal does ([c, b, a]), so the 6 permutations pair up by which tap sits in the middle. All permutations agree at ω = 0. Counterexample: [1, 1, 0] gives |H| = 2|cos(ω/2)|, [1, 0, 1] gives 2|cos ω|; at π/2 that's √2 vs 0.

**Why reversal keeps |H|.** |H|² only contains the sum of squares and the products of taps that are the same distance apart. That list is the autocorrelation (K12), and reversing the taps doesn't change it.

**How I got there**
- Nov 11 (Set2 6c): I argued the 3-point gets rid of high frequencies better because its zero comes earlier (2π/3). Right in part; "does the answer depend on frequency?" pushed me to find the crossing. Then I asked whether the 2-point is "better at suppressing higher oscillating frequencies like it asks": pointwise near π yes, as a whole band no. "Suppresses more effectively" just means "smaller |H| at that ω."
- Nov 11 (|H| chat): "but what about the SMA |H| being 1?" → only at ω = 0. "Do permutations of [a b c] have the same |H|?" → no, only reversals.
- Nov 14: my Set2 #6 figures show magnitude only. They say nothing about lag, which is exactly the gap Set2 7(c) points at and the thesis is about.
- Nov 19: reading my Figure 2 (the N = 5 coincidence and the WMA's leakage).

**Figures.** C4 (Set2 #6), top row of C1, ripple sizes in C2, B8.

**Thesis link.** |H| is the thing we hold fixed. Everything about lag is invisible in it.

## K06. Phase: the time shift

**In plain words.** Write H(ω) = |H(ω)| e^{jφ(ω)}. The size says how much a wave survives; the angle says how far it gets slid in time. A pure delay changes no sizes at all; it only rotates each frequency by an amount proportional to ω. So lag lives entirely in the phase, specifically in how steeply the phase falls as ω grows.

**What we know**

(1) pure delay by k samples: y[n] = x[n−k] ⟹ H(ω) = e^{−jωk}, |H| = 1, φ(ω) = −kω    (straight line, slope −k)
(2) time-shift property: x[n−n₀] ↔ e^{−jωn₀} X(e^{jω})    (FSP 3.4.3)
(3) one-sample delay (Set2 7b): e^{−jω} · e^{jωn} = e^{jω(n−1)}    (the same wave, one sample later)
(4) symmetric causal taps (h[n] = h[L−1−n]): H(ω) = r(ω) e^{−jω(L−1)/2}, r real ⟹ delay (L−1)/2 at every frequency
(5) half-angle trick: (1/2)(1 + e^{−jω}) = e^{−jω/2} cos(ω/2) ⟹ |H| = cos(ω/2), φ = −ω/2 (half a sample)
(6) 3-point WMA (3, 2, 1)/6: H(ω) = e^{−jω} [ ((2/3)cos ω + 1/3) + j (1/3) sin ω ]
(7) φ_WMA(ω) = −ω + arctan( sin ω / (2cos ω + 1) ),  while φ_SMA(ω) = −ω

- H(π) = −1 for the one-sample delay is a rotation by π, not a loss: |H| = 1.
- Linear phase (a straight line) means every frequency is delayed by the same amount, so the output is an undistorted, delayed copy. The causal SMA lags exactly (L−1)/2 at every frequency.
- Half-angle trick, the rule: factor out the exponential at the midpoint of the exponents. The leftover is a symmetric pair, which Euler turns into a cosine.
- Three taps have exactly linear phase iff the outer weights match (h[0] = h[2]); then the sine terms cancel. The WMA's unequal outer weights leave a (1/3) sin ω behind, so its phase bends and its delay depends on ω.
- The angle of a complex number a + jb is arctan(b/a): imaginary over real. In code use atan2, because plain arctan puts the angle in the wrong quadrant when a < 0 (for example [1, 2] once |ω| > 2π/3).
- Phase plots have two kinds of jumps. Jumps of 2π are wrapping (np.unwrap removes them). Jumps of π happen where H passes through zero and its real amplitude changes sign; they're genuine but they're not delay. Mask where |H| ≈ 0.
- Magnitude can't see phase: shifts (factors e^{∓jω}) and reversals change the phase and leave |H| alone.

**Why the delay is in the slope.** A delay of d multiplies frequency ω by e^{−jωd}, whose angle is −ωd. The phase gets more negative in proportion to ω, and the proportionality constant is the delay. When the phase isn't a straight line, the local slope plays that role (K07).

**How I got there**
- Aug 31: "transfer function" explained as two numbers per frequency: how much the wave shrinks (gain) and how far it shifts (phase).
- Nov 2 (Set2 5): "how did you go from (1/2)(1 + e^{−iω}) to (1/2)e^{−iω/2}(e^{iω/2} + e^{−iω/2})?" → write each term as e^{−iω/2} times something; −ω/2 is the midpoint of the exponents 0 and −ω. I asked for the direct answer when guiding wasn't helping.
- Nov 11 (7b iii): "I have no clue how to interpret that" → feed a pure tone in and combine the exponents: it's the same wave one step later. Magnitude scales; phase shifts in time.
- Nov 11 (WMA, piece by piece): e^{−2iω}/e^{−iω} = e^{−iω} (I first wrote e^{−1}); the imaginary part is (1/2 − 1/6) sin ω; "no clue how to do arctan writing" → the angle of a point, tan θ = b/a; I had the fraction flipped.
- Nov 11: I guessed the WMA's delay changes with ω "because it uses periodic functions and the small-angle approximation breaks down." Changing with ω was right; the real reason is the unequal outer weights (the SMA has cos ω in it too, and its delay is constant). I also had the small-angle facts swapped: sin ω ≈ ω and cos ω ≈ 1.
- Nov 15 (lesson Step 1): asked for cleaner equation formatting (display math instead of inline e^{} strings).
- Nov 19 (my Figure 2): the SMA's phase is a straight line with π jumps at its zeros. The WMA's phase is curved and continuous (no zeros on the circle) and comes back to 0 at ±π because H(π) = Σ w_k(−1)^k is a positive real number.

**Figures.** Middle row of C1, middle panel of C3, B1.

**Thesis link.** Smoothing is magnitude; lag is phase. The thesis question: for a fixed magnitude, how small can the phase-induced delay be?

## K07. Group delay vs phase delay (envelope vs carrier)

**In plain words.** A wave packet is a fast wiggle (the carrier) inside a slow swell-and-fade outline (the envelope, which says *when* the signal is big). A filter can move these two by different amounts. Group delay is how far the envelope moves; phase delay is how far the wiggles move. For lag, the envelope is what matters.

**What we know**

(1) group delay: τ_g(ω) = −dφ/dω    (samples the envelope is late)
(2) phase delay: τ_p(ω) = −φ(ω)/ω    (samples the carrier is late)
(3) exact formula: τ(ω) = Re[ Σ_k k·h[k]·e^{−jωk} / H(ω) ]
(4) numerically: τ = −gradient(unwrap(angle(H)), ω), masked where |H| ≈ 0

- Worked example: |H| = 1 and φ(ω) = −2ω − π/2. Then τ_g = 2 at every frequency. At ω₀ = π/2, τ_p = (3π/2)/(π/2) = 3: the constant −π/2 is a quarter cycle, and at period 4 a quarter cycle is 1 sample.
- For a pure delay the two are equal. A constant phase offset splits them.
- Formula (3) reads as a center of mass of the weights after each weight is rotated by its frequency. At ω = 0 nothing rotates and it's the ordinary center of mass (K08).
- My 3-point WMA script's numerical group delay matched the exact formula to about 0.00002 samples (checked Nov 11).
- Group delay is a statement about narrowband, slowly varying envelopes. Make the packet short (small σ in the explorer) and the measured envelope shift drifts away from τ.
- Note definitions: **Carrier**: the fast oscillation cos(ω₀n), tracked by its peaks and zero crossings. **Envelope**: the slow outline along the tops of the carrier's peaks. **Signal**: x[n] = A[n] cos(ω₀n), with A changing slowly compared to the carrier.

**How I got there**
- Nov 15 (lesson Step 2): "idk what swelling fading envelope means or even an envelope" → a picture of a wiggle inside a bump, then the vocabulary. I asked for note definitions of wiggle and envelope. I answered the phase-delay question at π/2 with 2 (that's the envelope's shift; the wiggles shift 3). Then I asked "is this really helping, making me do these computations?" Honest answer: that one, not much; phase delay barely matters for the thesis. We moved on.
- Nov 11: audit of my three-panel script confirmed the group delay was right.

**Figures.** W4 explorer, W5 carrier and envelope, bottom rows of C1 and C3.

**Thesis link.** Group delay is the thesis's dependent variable: the lag at each frequency.

## K08. A smoother's lag = τ(0) = center of mass of the taps

**In plain words.** Traders' "lag" asks: if the price climbs in a straight line, how far behind does the average trail? The answer is where the weights balance, measured in samples back.

**What we know**

(1) feed x[n] = n into a filter with Σh = 1:  y[n] = Σ_m h[m](n − m) = n − Σ_m m·h[m]
(2) lag = Σ_m m·h[m] = τ(0)    (center of mass of the weights; group delay at DC)
(3) SMA_N: lag = (N−1)/2.  WMA_N (w_k = (N−k)/S, S = N(N+1)/2, k = 0..N−1): lag = (N−1)/3

- 3-point: SMA 1 sample, WMA 2/3. Small-angle check: φ_WMA ≈ −ω + ω/3 = −(2/3)ω, so τ ≈ 2/3.
- N = 3, 4, 5, 6: WMA lags 0.67, 1, 1.33, 1.67; SMA lags 1, 1.5, 2, 2.5. At equal length the WMA lags about (N−1)/6 less.
- h = [1, 0, 0] has lag 0 and does no smoothing at all. Lag and smoothing pull against each other, and that tension is the thesis.
- With all weights positive, the lag stays between 0 and N−1. Negative weights can push it below 0 (K09).
- The Zakamulin & Giner handbook measures lag only this way (phase delay at zero frequency), so it can't see how lag changes with frequency.

**How I got there**
- Aug 31: the handbook's formula τ_phase(0) = Σk·h_k / Σh_k looked scary. "Am I gonna understand that?" Yes: it's a weighted mean in new symbols.
- Nov 11: I computed τ_WMA(0) = −2/3. Sign error: the minus in τ = −dφ/dω flips it to +2/3.
- Nov 15 (lesson Step 4): I worked out on my own that the WMA lags less because newer data gets weighted more.

**Figures.** The left edge (ω = 0) of every group delay panel.

**Thesis link.** τ(0) is the single "lag" number traders quote. The thesis looks at the whole curve τ(ω).

## K09. Negative group delay: extrapolation, not prediction

**In plain words.** Negative group delay means the envelope comes out early. The filter isn't seeing the future. It takes today's value and adds the recent trend. That works while the trend continues and overshoots when the trend stops.

**What we know**

(1) delay as a shift: y[n] ≈ x(n − τ);  Taylor: x(n − τ) ≈ x[n] − τ·slope[n]
    τ > 0: today minus some trend = behind (lag).  τ < 0: today plus |τ|·slope = ahead (extrapolation)
(2) h = (2, −1):  y[n] = x[n] + (x[n] − x[n−1]),  τ(0) = −1
(3) h = (1.5, 0, −0.5):  y[n] = x[n] + (x[n] − x[n−2])/2 = today + 1·slope,  τ(0) = −1
(4) overshoot with (3): price 0, 1, 2, 3, 3, 3, 3 → output 0, 1.5, 3, 4, 3.5, 3, 3

- In (4) the output reaches 4 on the last climbing sample even though the price never goes above 3, and it's still above the price on the first flat sample. A smoother can't know a trend ended until it sees flat data, so anything that runs ahead of the trend has to overshoot when it stops.
- Filter (3) isn't really a smoother: |H| = 1 at DC but 2 at π/2 (it amplifies mid-frequency noise). Its delay is −1 at ω = 0 and ω = π and rises to +0.5 at π/2. Its zeros are ±1/√3, inside the circle, so its delay averages 0 (K10).
- Causality check: feed in an impulse or a step at n = 0. A causal filter's output is exactly 0 before n = 0, whatever τ says. Negative group delay only moves smooth envelopes, never the start of a new event.
- Why a WMA, with all positive weights, still goes negative at some frequencies: at those frequencies the older samples are about half a cycle out of phase with now. A positive weight on a flipped sample acts like a negative weight. **Effective weight = weight × the wave's value at that lag.** Each weight is used exactly once; nothing is counted twice.
- It takes two things at once: the window reaches back about half a cycle, and real weight still sits on those half-cycle-old samples (while the newest weight still dominates).
- Numbers. At 2π/5 each step back is 1/5 of a cycle (72°). Effective weights measured against the output wave:

| case | effective weights e_k (k = 0, 1, ...) | τ | \|H\| |
|---|---|---|---|
| 6-point WMA at 2π/50 | 5.9, 5.0, 4.0, 3.0, 1.9, 0.9 (all agree) | +1.65 | 0.98 |
| 3-point WMA at 2π/5 | 2.25, 1.72, −0.22 (only the lightest sample disagrees) | +0.35 | 0.63 |
| 6-point WMA at 2π/5 | 4.28, 4.44, −0.66, −2.97, −0.89, 0.71 (k = 3 sits at 171°) | −1.18 | 0.23 |

  For the last row: Σe = 4.91, Σk·e = −5.79, so τ = −5.79 / 4.91 = −1.18.
- Simpler snapshot (today is a peak): at k = 0..5 the wave is at +1, 0.31, −0.81, −0.81, 0.31, +1. Weights 6..1 times those: 6, 1.55, −3.24, −2.43, 0.62, 1. The samples 2 and 3 back sit in the trough, so their positive weights pull the output down.
- Simulation (a packet at 2π/5 whose size peaks at n = 200): the 3-point WMA's output peaks at 200.34 (0.34 late, 63% of the wave left); the 6-point WMA's output peaks at 198.84 (1.16 early, 23% left). Matches τ = +0.35 and −1.18, using only past samples.
- The negative regions sit where |H| is small. The flipped samples that create the extrapolation also cancel the wave. Same cause: standing near a zero (K10). For the 3-point WMA the dip is about −1.05 near ±0.7π; the explorer at ω₀ = 2 shows τ ≈ −0.85 where |H| is only about 0.27 to 0.3.
- The WMA's group delay averages to exactly 0 over [−π, π): ∫τ dω = φ(−π) − φ(π) = 0, since its phase is 0 at both ends. The positive hump near DC is paid back by the negative dips.
- **HMA tradeoff (for my notes):** lower lag while a trend continues, paid for with overshoot when the trend reverses. Its 2·WMA(n/2) − WMA(n) step is a deliberate negative weight on the slower average.

**How I got there**
- Nov 14 and 15: "what does a negative group delay mean here? Would that not mean it's not causal, or predicting the future?" → envelope extrapolation, and the impulse/step test settles causality. The explorer widget was built for this.
- Nov 15 (lesson): for (1.5, 0, −0.5) I asked "in the future?" → yes in the sense of running ahead, by extrapolating. I predicted 4 for the output after the climb stops (right). I described the cost as "it can overshoot trends and make you think you're not at the top while the real price is." That's the cost side; the benefit is less lag while the trend lasts.
- Nov 19: "why are these negative where they are negative?" → averaging to zero plus the zeros. "Make it simpler, background, label equations" → the numbered build. "When we talk about negative delay it means predicting by extrapolating, but where does the math and the concept come together?" → the Taylor bridge (1). "Why do those specific frequencies give negative while 0 lags?" → flipped samples. "Use the 6-point at 2π/50 vs 2π/5 and the 3-point" → the table and the simulation. "I'm confused on the whole angle stuff; did k = 3 get extra weight because we went past that angle twice?" → the angle is just where in its cycle the wave was; each weight is used once; effective weight is weight times value. "Is positive or negative group delay the future-looking one?" → negative, because output ≈ input at time n − τ.

**Figures.** W4 explorer, bottom rows of C1 and C3, B2 wave packet, B3 effective weights, B4 overshoot.

**Thesis link.** The HMA buys its low lag exactly this way. The floor (K15) says how low the lag can go for a given |H|, and the benchmark measures where the HMA sits.

## K10. Zeros control delay (preview of FSP 3.5)

**In plain words.** Factor the filter's polynomial into one piece per zero. Each piece adds its own delay curve. A zero inside the unit circle gives back, on average, all the delay it adds (average 0). A zero on the circle adds a steady 1/2. A zero outside adds 1 on average. So the least lag for a given magnitude means putting every zero inside.

**What we know**

(1) H(z) = w₀ (1 − z₁z⁻¹)(1 − z₂z⁻¹) ⋯,  and on the circle z = e^{jω}
(2) |H(ω)| = w₀ × (distance from e^{jω} to z₁) × (distance to z₂) × ⋯    (small near a zero)
(3) τ(ω) = τ₁(ω) + τ₂(ω) + ⋯    (angles of a product add, so delays add)
(4) one zero at radius ρ, angle θ:  τᵢ(ω) = (ρ² − ρ cos(ω−θ)) / (1 + ρ² − 2ρ cos(ω−θ))
(5) at ω = θ: τᵢ = −ρ/(1 − ρ) (inside zero: negative, very negative near the circle);  at ω = θ + π: τᵢ = ρ/(1 + ρ)

| zero location | what the arrow from the zero to e^{jω} does as you walk the circle | average delay from that zero |
|---|---|---|
| inside | turns once | 0 |
| on the circle | turns at exactly half speed (inscribed angle theorem) | 1/2 at every ω |
| outside | wobbles back, net zero turn | 1 |

- SMA: all N−1 zeros sit on the circle (the Nth roots of unity except 1), so τ = (N−1)·(1/2), flat. Those zeros are also its |H| notches.
- WMA: decreasing weights put every zero strictly inside the circle (Eneström-Kakeya theorem). So the WMA is minimum phase, its average delay is 0, and its negative dips are the bookkeeping. The 3-point WMA's zeros are the roots of 3z² + 2z + 1: ρ = 1/√3 ≈ 0.58, θ ≈ ±0.7π.
- [1, 2]: zero at −2 (outside). τ = (4 + 2cos ω)/(5 + 4cos ω): 2/3 at DC, 2 at π, average 1, never negative.
- [2, 1]: zero at −1/2 (inside). τ = (1 + 2cos ω)/(5 + 4cos ω): 1/3 at DC, negative near π.
- Both have |H|² = 5 + 4cos ω, and their two delays add to exactly 1 at every ω.

**How I got there.** Nov 19 (explaining my Figure 2; "why negative where negative"; "simpler, with labels"; then [1, 2] by hand). Back on Oct 21 I'd pushed back when a zero-reflection formula was thrown at me before I'd read anything ("stop teaching me concepts like..."), so this waited until after 3.4.

**Figures.** B5 per-zero delay curves. Not pole-zero plots (that's my Step 5).

**Thesis link.** "Zeros inside = least delay for that |H|" is the minimum-phase idea seen through group delay. FSP 3.5.3 and 3.5.4 make it formal.

## K11. Same magnitude, different lag (Set0 Problem 9 in miniature)

**In plain words.** Reverse a filter's taps and it smooths exactly the same but lags differently. So the magnitude response doesn't determine the filter, and among all filters with the same magnitude, one has the least lag.

**What we know**

(1) h = (1, 1/2), g = (1/2, 1):  |H|² = 5/4 + cos ω for both;  τ(0) = 1/3 vs 2/3
(2) normalized h_a = (2/3, 1/3), h_b = (1/3, 2/3):  |H|² = 5/9 + (4/9) cos ω for both;  τ(0) = 1/3 vs 2/3
(3) H_b = H_a · H_ap,  H_ap(ω) = (1 + 2e^{−jω}) / (2 + e^{−jω}),  |H_ap| = 1
(4) [1, a] vs [a, 1] (0 < a < 1):  |H|² = 1 + a² + 2a cos ω for both;  τ(0) = a/(1+a) vs 1/(1+a)
(5) (3, 2, 1)/6 vs (1, 2, 3)/6:  same |H|;  τ(0) = 2/3 vs 4/3

- In (3) the top and bottom of H_ap both have squared size 5 + 4cos ω, so |H_ap| = 1. It's the all-pass that adds the extra 1/3 sample at DC.
- In (4) the lag ratio is 1/a, which grows without bound as a → 0 while the magnitudes stay matched.
- Same |H| does NOT mean "shifted copies." A shift slides the list without reordering it; reversal flips the order. On ℤ no shift turns (2/3, 1/3) into (1/3, 2/3). (In ℂ² a cyclic shift happens to do it, a length-2 accident; cyclic shifts of (3, 2, 1) never give (1, 2, 3).) State filters by index, h[0] = 2/3, h[1] = 1/3, to avoid the confusion.
- Shifts also keep |H|: H₁ = (1/3)(2cos ω + 1)e^{−jω} is the causal 3-point SMA; H₂ = (1/3)(2cos ω + 1) is the centered one (no phase, needs one future sample); H₃ = (1/3)(2cos ω + 1)e^{jω} needs two future samples. Only H₁ is causal.
- One line for Gabe: "Magnitude determines h only up to things like reversal, not just shifts, and among those choices the minimum-phase one has the least delay."

**Why.** |H|² only sees the autocorrelation (K12), and reversal doesn't change the autocorrelation.

**How I got there**
- Oct 21: a 30-minute pre-meeting task (this two-tap pair) used group delay before I'd read 3.4. I said "idek what this is, I'm not there in the reading" and "I'd want to learn through the textbook, why would you make me go after something I don't have yet." The plan was rebuilt: read 3.4.1 to 3.4.4 first, then do the example with the book open.
- Nov 11: "if |H₁| = |H₂|, must they differ by a shift?" I said yes (thinking 3, 2, 1 and 1, 2, 3 were shifts) → the order argument. Then "shift h_a left and it becomes h_b" → an index table showed shifting slides the list without reordering; my intuition came from wraparound in ℂ^N. Then "so h_a = (0, 2/3, 1/3), not (2/3, 1/3)?" → same signal, just showing an extra 0 slot; write filters by index. I asked for an explained example to work through with Gabe → (2) and (3).
- Nov 19: the [1, 2] vs [2, 1] version with the phase written out (K10).

**Figures.** B6 (same |H|, different τ).

**Thesis link.** This is Set0 Problem 9 ("if two filters have the same magnitude response, must they have the same effect on a signal?"), which Gabe planted as the last problem of the first set with "we will return to this question later." December writeup.

## K12. Autocorrelation ↔ |H|²: why magnitude can't see lag

**In plain words.** Slide a copy of the filter over itself, multiply whatever lines up, and add. That list (the autocorrelation) is the magnitude response in disguise, and it carries no phase information. Reversed filters have the same autocorrelation, so the same |H|, but different lag.

**What we know**

(1) r_n = Σ_k h_k h*_{k−n}    (FSP 3.17; for real h drop the conjugate)
(2) h = (1, 1/2):  shift 0: 1·1 + (1/2)(1/2) = 5/4;  shift ±1: (1/2)·1 = 1/2;  shift ±2: 0.  So r = (1/2, 5/4, 1/2)
(3) backwards filter: h̃_n = h*_{−n},  with frequency response H̃(ω) = H*(ω)
(4) r = h ∗ h̃    (pre-flip, so convolution's own flip undoes it)
(5) R(ω) = H(ω) · H*(ω) = |H(ω)|²    (convolution theorem)
(6) phase cancels:  |H|e^{jφ} · |H|e^{−jφ} = |H|²
(7) check:  R(ω) = 5/4 + (1/2)e^{jω} + (1/2)e^{−jω} = 5/4 + cos ω = |1 + (1/2)e^{−jω}|²

- r₀ = Σ|h_k|² is the energy, and it's always the biggest value (every entry gets multiplied by itself; squares can't cancel).
- Why (3): reversing time turns e^{−jωn} into e^{+jωn}; flipping the sign of the exponent is conjugation. For complex h the * on the entries handles the rest.
- g = (1/2, 1) has the same r (shift 0: 1/4 + 1 = 5/4; shift 1: 1·(1/2) = 1/2), so the same smoothing, and a different lag.
- Wiener-Khinchin (random signals, FSP 3.8, eq. 3.242): a noisy price series has infinite energy, so use the statistical autocorrelation R_x[n] = E[x_k x*_{k−n}]. Its DTFT is the power spectral density (how the power spreads over frequency). A filter multiplies the input's power spectrum by |H|². So how much noise a filter removes depends only on |H|², never on phase.
- FSP Ex 3.5: the length-3 unit-norm box has the triangular autocorrelation (1/3, 2/3, 1, 2/3, 1/3).
- Preview of 3.5.3 (my next reading): spectral factorization recovers every h with a given r by factoring and choosing which zeros go inside vs outside the circle; all inside is the minimum-phase solution (Corollary 3.14).

**How I got there**
- Oct 21 (3.2 notes): autocorrelation was flagged as the bridge to Problem 9.
- Nov 19 (Gabe's question): I wrote r_n = Σ h[k] h*[n−k]. That's h ∗ h*, whose transform is H(ω)H*(−ω), not |H|². The right index order is h_{k−n}. "You are really gonna have to explain this" → sliding tables with numbers. "What are H tilde and H*?" → the conjugate, versus the response of the backwards filter, shown to be the same expression. "Make stuff more simple, give background, rewrite and label" → a numbered build from complex numbers as arrows up to (13) in that chat.

**Thesis link.** Smoothing is a magnitude property; lag is a phase property. That separation is why "minimum lag for a given magnitude" is a well-posed question.

**Self-checks**
- Compute r for h = (1, 1). Then predict |H(ω)|² without computing H.
- At ω = π/2, multiply (1 − j/2)(1 + j/2) and compare with 5/4 + cos(π/2).

## K13. The z-transform, the ROC, poles, and partial fractions (FSP 3.5.1 and 3.5.2)

**In plain words.** The z-transform is the DTFT with the "stay on the unit circle" rule removed. Where the sum converges (the region of convergence, ROC) tells you which way in time the sequence runs. That's where causality becomes a picture.

**What we know**

(1) X(z) = Σ_n x_n z^{−n}    (on z = e^{jω} it's the DTFT, if the unit circle is in the ROC)
(2) on the circle |z| = r, X is the DTFT of r^{−n} x_n
(3) zⁿ is an eigensequence of convolution, with eigenvalue H(z) = Σ_k h_k z^{−k}
(4) one formula, two sequences:  1/(1 − αz⁻¹) = αⁿ uₙ if |z| > |α|;  = −αⁿ u_{−n−1} if |z| < |α|
(5) FIR: H(z) = Σ_{k=0}^{M} h_k z^{−k} = h₀ Π_{k=1}^{M} (1 − z_k z⁻¹),  ROC |z| > 0

- The ROC is a ring r₁ < |z| < r₂, because convergence only depends on |z| (|e^{−jωn}| = 1). Future terms (n ≥ 0) use powers of 1/z and like big |z|; past terms use powers of z and like small |z|.
- Right-sided (causal) → outside a circle. Left-sided → inside a circle. Two-sided → a ring. Finite support → the whole plane except possibly 0 and ∞. ∞ is in the ROC exactly when the sequence is causal. The ROC never contains a pole. Always state the ROC with the formula.
- uₙ keeps n ≥ 0 (present and future); u_{−n−1} keeps n ≤ −1 (the past). Every n is in exactly one of them.
- z⁻¹ is the delay operator: x_{n−n₀} ↔ z^{−n₀} X(z).
- Rational H = B(z)/A(z): zeros are the roots of B (drawn ○), poles the roots of A (drawn ×). An FIR filter's hidden denominator z^M is M poles at 0, which is why its ROC is |z| > 0. For FIR filters (all moving averages, the HMA) everything interesting is in the zeros.
- Partial fractions is adding fractions run backward (use w = z⁻¹ so it looks like calc II). Cover-up: multiply by one factor and plug in its pole; every other term has a factor that's 0 there, so it drops out. Then each term's direction in time is decided separately: ROC outside that pole → right-sided; inside → left-sided. Sorting the poles by size just names the possible ROC regions. Cancel common factors first (a cancelled pole was never really a pole).
- Example 3.21: (1 − z⁻¹)/[(1 − 2z⁻¹)(1 − 3z⁻¹)] = −1/(1 − 2z⁻¹) + 2/(1 − 3z⁻¹). Three ROCs give three sequences. In 2 < |z| < 3 the two terms run in opposite directions: −2ⁿuₙ − 2·3ⁿ u_{−n−1}.
- Geometric series aren't a special case. By the fundamental theorem of algebra every polynomial factors into degree-1 pieces, so partial fractions turns any rational X(z) into one-pole pieces, and each piece is a geometric series. Each pole is one exponential mode pⁿ: |p| < 1 decays, |p| > 1 blows up, near the circle it lingers (and lingering past is lag for a smoother).
- The EMA y_n = α x_n + (1−α) y_{n−1} has h_n = α(1−α)ⁿ uₙ: one pole, at 1 − α.
- Causal and stable ⟹ the ROC contains the unit circle and everything outside it ⟹ H(z) is analytic for |z| ≥ 1. This is the discrete cousin of Paley-Wiener (Garrett, Remark 1.2: where a signal lives in time controls where its transform is analytic).

**How I got there**
- Nov 2: Garrett's notes were too heavy ("how do I still not understand this or how to use it, I'm on z-transform"). Kept only Theorem 1.1 and Remark 1.2, which turned into the support-versus-ROC table above.
- Nov 16: notes for 3.5.1 and 3.5.2. Then "I feel like I'm missing some jump pieces that are hurting my learning": partial fractions, ROC inside vs outside, "the u stuff," poles being sorted, the cancelling step → Steps 0 to 7 built up from the geometric series. Then "what is the z-plane, I'm still stuck at chopping up X(z), and why does this all matter, does it only work because we restricted it to geometric series?" → the z-plane is the complex plane with the DTFT living on the unit circle; partial fractions shown forward then backward; geometric series as the building blocks.

**Self-checks**
- X(z) = 3/(1 − (1/2)z⁻¹) + 1/(1 − 4z⁻¹) with ROC 1/2 < |z| < 4: write x_n term by term.
- Split 1/[(1 − w)(1 − 2w)] into A/(1 − w) + B/(1 − 2w).
- Rewrite the 3.4.4 all-pass (e^{−jω} − α*)/(1 − αe^{−jω}) with z in place of e^{jω}. Find its pole and zero and compare their positions to the unit circle.
- A filter you can run is causal (so where is its ROC?) and has a DTFT (so the unit circle is in the ROC). What do those two facts force about its poles?
- Redo (1, 1/2) vs (1/2, 1) with z-transforms.

**Thesis link.** The factored form h₀ Π(1 − z_k z⁻¹) turns "lag versus magnitude" into "where do the zeros sit relative to the unit circle."

## K14. Paley-Wiener: which magnitudes a causal filter can have

**In plain words.** Before asking "how little lag?", ask "is this smoothing shape possible at all for a real-time filter?" Paley-Wiener says yes, as long as |H| isn't exactly zero on a whole band. Zeros at single points are fine.

**What we know**

(1) discrete form: a magnitude |H(ω)| belongs to some causal filter ⟺ ∫_{−π}^{π} log|H(ω)| dω > −∞
(2) continuous form (Aug 31): for h in L²(ℝ), h(t) = 0 for t < 0 ⟺ H extends holomorphically to a half-plane (H is in the Hardy space H²)
(3) continuous criterion: ∫ |log|H(ω)|| / (1 + ω²) dω < ∞

- My Set2 notes write (1) as ∫|log|H|| dω < ∞; for |H| in L² these say the same thing. Check Garrett's exact hypotheses before writing the thesis version.
- Isolated zeros are fine, because the integral measures area, not height: ∫₀¹ log x dx = −1 even though log 0 = −∞. The causal 3-point SMA has |H| = 0 at 2π/3 and obviously exists.
- A zero on an interval kills it: −∞ over a positive width. No causal brick-wall lowpass. No causal filter that removes exactly 200 to 400 Hz and passes everything else.
- It tests a magnitude, not a filter. δ[n−1] (a delay) and δ[n+1] (an advance) both have |H| = 1, so that magnitude passes; one filter is causal and one isn't. The criterion only promises that *some* causal filter has the magnitude (in fact the minimum-phase one). Causality lives in the phase, or in the z-domain, in the ROC.
- Its job in the thesis: gatekeeper, not calculator. It also makes the Bode integral meaningful (log|H| has to be integrable), and "a perfect cutoff filter can't be causal" is the thesis's impossibility result.
- The complex-analysis connection (what to say to Gabe): holomorphic functions are rigid; you can't change one in one place without the rest following, and the real part determines the imaginary part. Paley-Wiener says a real-time filter is such a function. So fix how much it smooths and the lag is constrained. Rigidity is the bridge.
- Naming trap: a different "Paley-Wiener theorem" (compact support ↔ entire functions of exponential type) comes up first in searches. Search "Paley-Wiener causality criterion" or "Hardy space half-plane."
- Not in FSP. Source: Garrett's notes (only Theorem 1.1 and Remark 1.2 needed right now; the distribution machinery isn't).

**How I got there**
- Aug 31: "what is the statement of Paley-Wiener?"; "why do I need it?" (testing only ever finds the best filter you tried; a floor needs a proof); "my teacher is asking how this connects, idk what to say" → rigidity.
- Nov 2: "why does a purely future-looking filter fail the criterion but the purely past one doesn't, if |H| is the same?" → it doesn't fail; the criterion classifies magnitudes, not filters.
- Nov 11: I insisted on finishing Paley-Wiener before going back to plotting. "Where tf did y[n] come from, and you haven't even brought up the criterion" → y = h ∗ x, plus a roadmap. "How does this connect to calculating minimum lag with industry filters and measuring if they're wasteful?" → three links: is it possible (Paley-Wiener), what's the fastest (minimum phase), how far off is the real filter (benchmark). I said a single zero breaks it because log 0 = −∞ → area vs height. Then for a zero on an interval I said it goes to −∞ (right). That became the answer to the 200 to 400 Hz part.

**Thesis link.** The opening theorem of the expository half; it guarantees the floor exists.

## K15. Minimum phase, all-pass, the lag floor, and Bode (stated now, formal reading next)

**In plain words.** Any real-time filter can be rebuilt as two filters in a row: the fastest filter that smooths that much, then a pure timing filter that changes no sizes. The timing filter can only add delay. So nothing with the same smoothing beats the fastest one. Bode's relation computes the fastest one's phase from the magnitude alone.

**Status.** Stated, and checked on the two-tap and three-tap examples. The proofs come in FSP 3.5.3 and 3.5.4 (next) and Garrett (December).

**What we know**

(1) H = H_min · H_ap,  |H_ap| = 1    (every causal stable filter)
(2) φ = φ_min + φ_ap  ⟹  τ = τ_min + τ_ap
(3) τ_ap(ω) ≥ 0    (a causal stable all-pass only delays; a theorem, taken on trust for now)
(4) τ(ω) ≥ τ_min(ω) at every ω    ← the lag floor
(5) excess lag of a filter = τ(ω) − τ_min(ω) ≥ 0    (the benchmark number)

- Glossary (from "define every last thing"): causal = uses only present and past, h[n] = 0 for n < 0. Stable = bounded in, bounded out; here Σ|h[n]| < ∞. Multiplying frequency responses = running one filter after the other. All-pass = multiplies every frequency's size by 1, so it does zero smoothing and only shifts timing (the one-sample delay is the simplest one). Minimum-phase filter = the one with the same |H| and the least delay; concrete test (3.5.3): its zeros are inside the unit circle.
- Why (2): multiplying complex numbers adds their angles; take −d/dω of both sides.
- Examples: (2/3, 1/3) is minimum phase and (1/3, 2/3) is it times the all-pass in K11(3). (3, 2, 1) is minimum phase; (1, 2, 3) wastes lag.
- All-pass filters I know: pure delay e^{−jωk}; first-order (e^{−jω} − α*)/(1 − αe^{−jω}) with |α| < 1, which is causal, IIR, and has nonlinear phase (FSP 3.4.4, Fig 3.13). The only finite-length all-pass filters are pure delays (FSP 3.6, Ex 3.27). So when an FIR filter like the HMA is split into minimum phase times all-pass, the all-pass part is generally IIR (poles at the reflected zeros).
- Bode gain-phase relation, in words: φ_min is minus the conjugate function (circular Hilbert transform) of log|H|. Operationally: write log|H| as a cosine series; the conjugate function turns each cos(nω) into sin(nω); with our e^{−jωk} convention, φ_min picks up a minus sign. Intuition: the phase at ω is driven by whether the gain is rising or falling near ω. We use log|H| because logs turn the product H_min · H_ap into a sum.
- The formula shown on Nov 11 (NOT for publication until I check the sign against Garrett):
  φ_min(ω) = −(1/2π) p.v.∫_{−π}^{π} log|H(θ)| cot((ω − θ)/2) dθ
  "p.v." (principal value) = cut a tiny window around θ = ω where cot blows up, integrate the rest, shrink the window to zero. The weight cot((ω − θ)/2) is big near θ = ω and flips sign as θ crosses ω.
- Where in FSP: 3.4.4 (linear phase and all-pass, pp. 227 to 233, read); 3.5.3 (spectral factorization and the minimum-phase solution, Corollary 3.14, Example 3.25, about p. 247, next); 3.5.4 (poles and zeros of all-pass filters, from p. 249). FSP's index has no "minimum phase" entry. Paley-Wiener, Bode, and group delay don't appear in FSP at all.
- Readable outside sources for after 3.5: Peter Kabal's McGill report "Minimum-Phase & All-Pass Filters"; Julius O. Smith's online pages on minimum-phase filters (minimum-phase signals are "minimum-delay" signals).

**How I got there**
- Aug 31: the plain version: a smoothing piece with the least delay, times a pure-delay piece that shrinks nothing. "Factor a filter, find an all-pass part, and you've proven it lags more than it needs to."
- Oct 21: I pushed back on being handed the zero-reflection factorization before reading anything: "I didn't even attempt to read this; all I'm asking is how to read it to be prepared in a good time frame."
- Nov 11: "Paley-Wiener isn't the only thing we need to know, I found the Bode gain-phase relation; give me the equations and topics from the book" → the four-equation checklist and the FSP locations. Then "define every last thing of this" → the glossary above.

**Self-check.** Using log(1 + u) = u − u²/2 + u³/3 − ..., check the cosine-to-sine rule (and its sign) on h = (1, a) with 0 < a < 1, whose phase you already know.

**Thesis link.** This is the theorem the expository half builds to, and (5) is the number the applied half measures.

## K16. The Hull Moving Average (HMA)

**In plain words.** The HMA takes a fast WMA, doubles it, subtracts a slow WMA (an extrapolation step), then smooths the result with a short WMA. It's sold as a low-lag smoother. It is low-lag on continuing trends, and it overshoots at turning points.

**What we know**

(1) HMA_n(x) = WMA_{√n}( 2·WMA_{n/2}(x) − WMA_n(x) )
(2) H_HMA(z) = W_{√n}(z) · [ 2W_{n/2}(z) − W_n(z) ]

- The 2·WMA_{n/2} − WMA_n step puts negative weight on older data, which moves the center of mass forward (K08, K09).
- Costs: overshoot at reversals (W4 explorer, Step input) and extra noise. Zakamulin & Giner frame low lag from negative weights as costing accuracy; practitioner sources describe the overshoot only qualitatively.
- The HMA is FIR, so H_HMA(z) is a polynomial in z⁻¹ with zeros you can compute. Where those zeros sit relative to the unit circle, and how far τ_HMA sits above τ_min, is the benchmark. NOT COMPUTED. Rounding of √n and n/2 is a convention to fix and state.

**How I got there.** Aug 31 (chosen as the case study; advice to make the HMA the whole applied half rather than an eight-filter survey). Oct 21 (transfer function written down). Nov 15 (the tradeoff, in my own words).

**Thesis link.** The applied half. Lesson Step 7, over winter break.

## K17. Prior art and novelty

**In plain words.** The theory is old. Pointing it at trading filters as a benchmark is what's open.

**What we know**
- *The Ultimate Moving Average Handbook* (Zakamulin & Giner, Springer 2025) is the most complete treatment of moving averages, including a reduced-lag chapter (pp. 311 to 347, Hull MA and the zero-lag family) and a DSP chapter (pp. 349 to 402).
- My text search of it: 0 hits for "minimum phase," "all-pass," "Bode," "Paley," "Hardy," and "group delay." Control check: "phase" 142 hits and "transfer function" 29, so the conversion worked and the zeros are real.
- Their lag is phase delay at zero frequency only. Two gaps: no minimum-phase bound, and no frequency-dependent lag.
- Adjacent work, different object: John Ehlers (transfer functions and group delay computed filter by filter; calls the tradeoff "a law" but never derives a bound); Wildi & McElroy's accuracy-timeliness-smoothness trilemma (Int. J. Forecasting 2019; an error decomposition, not a minimum-phase bound); the macro filtering literature (Baxter-King, Christiano-Fitzgerald, Hodrick-Prescott phase shift); control and physics texts state the bound cleanly (Seron, Braslavsky & Goodwin 1997; Bechhoefer 2011) but never for trading filters.
- Safe wording only (A2).

**How I got there.** Aug 31: "make sure this claim is true," "the claim of this is new and not saturated," "just give it to me simply, has it been done?", "just as simple as possible, what has changed and why?" A deep search, then my own grep on the converted book, then the control check. I called out being sent "from paper to paper"; the fix was one action at a time (check the one book, then email Gabe).

## K18. Spaces and notation

- **Sequence spaces as tests.** ℓ^∞: ceiling test (bounded). ℓ²: energy test (Σ|x_n|² finite; this is the Hilbert space with an inner product). ℓ¹: total-size test (Σ|x_n| finite). ℓ¹ ⊂ ℓ² ⊂ ℓ^∞. The list 1, 1/2, 1/3, ... passes the ceiling and energy tests (Σ1/n² ≈ 1.64) and fails total size (harmonic series). Lᵖ: the same tests with "area under the curve" instead of "add up the list." On ℝ the Lᵖ spaces don't nest.
- **Notation.** j = i (engineering; i is reserved for current). * on a number means conjugate; on a vector it means conjugate transpose. FSP typeface: bold lowercase = vector, italic lowercase = scalar, italic capital = space or set, blackboard bold = number system. In ℂ^N, ℂ^ℤ, ℂ^ℝ the superscript is the index set. In ⟨·,·⟩ the dots are empty slots.
- **Conventions that bite.** Set0 and FSP conjugate the second slot; the quantum set conjugates the first. S = shift (Set0) vs phase gate (quantum). Unnormalized vs normalized Fourier basis (⟨e_k, e_k⟩ = N vs 1). Box window 1/√n₀ (unit norm) vs moving average 1/n₀ (unit DC gain). Kronecker δ_n (a sequence) vs Dirac δ(ω) (a distribution). FSP's DFT uses W_N = e^{−j2π/N}. FSP's L² norm on [−π, π) has no 1/2π.

**How I got there.** Oct 21: "what does the * mean over x and y"; "I'm having a lot of trouble in 2.2 with notation and italics"; "you wrote so much filler, I'm asking you to define the notation" → the symbol table. Oct 25: "what is ℓ¹, 2, inf, and L spaces" → "I still really don't know what they are or mean" → the three tests.

**Self-check.** Which of the three tests does x_n = 1/√n pass?

---

# PART C: FIGURES

Use the figure card (A6.4) for every one. "Numbers to check" are what earlier runs or hand calculations gave; compare your run against them and report any mismatch.

## Existing figures (find, copy, regenerate)

**C1. wma_vs_sma.py, "Figure 2": frequency responses** (one of the two plots.html files)
- Layout: columns N = 3, 4, 5, 6 (WMA vs SMA of the same length); rows |H|, phase, group delay; red lines at 2π/50 (the slow trend to keep) and 2π/5 (the fast wiggle to remove).
- Numbers to check: both filters pass about 1 at 2π/50. SMA zeros at 2πk/N, and for N = 5 the first zero lands exactly on 2π/5. WMA never reaches 0; at 2π/5 it passes about 0.62, 0.43, 0.27, 0.24. SMA phase is a straight line of slope −(N−1)/2 with π jumps at its zeros; WMA phase is curved, continuous, and back to 0 at ±π. Group delay: SMA flat at 1, 1.5, 2, 2.5; WMA peaks at DC at 0.67, 1, 1.33, 1.67 and goes negative only where |H| is small.
- Doesn't show: the floor. Concepts: K05, K06, K08, K09, K10. Website: yes.

**C2. "Figure 1": the same filters in time** (the other plots.html)
- The test signal from problem_6d.py (slow 2π/50 plus fast 2π/5; check whether noise is added) through WMA and SMA for N = 3 to 6.
- What to see: the trend survives with a lag, and the WMA trails less (about (N−1)/6 samples less, easiest to see at the peaks for N = 6). The leftover period-5 ripple matches |H| at 2π/5. The 5-point SMA is perfectly smooth (its zero sits on the wiggle). The 6-point SMA is less smooth than the 5-point (about 0.17 leaks through). The first N samples are startup transient.
- Concepts: K05, K08. Website: yes.

**C3. Three-panel 3-point WMA (3, 2, 1)/6 vs causal 3-point SMA** (the script that imports problem_6e, problem_6d, plot_revised)
- Masks |H| < 1e-2 (about 22 points near ±2π/3 for the SMA; none for the WMA, whose smallest |H| is about 0.27). The SMA's phase steps by π at ±2π/3: a sign flip, not delay (say so in the caption).
- Numbers to check: at 2π/5, WMA about 0.62 vs SMA about 0.53. Delay: SMA flat at 1; WMA +2/3 at DC, dropping and going negative at high ω. If the WMA reads −2/3 at DC, the exponent sign is flipped. Confirm uniform_h(3, 3) returns [1/3, 1/3, 1/3] and that frequency_response uses e^{−iωk}. Audited Nov 11: matches the exact formula to about 0.00002 samples.
- Website: yes. Requested Nov 11 for the Demonstrations section with the caption "Same support, different lag: the WMA is less delayed at low frequency, but its delay varies with frequency," noting the masking.

**C4. Set2 #6 plots** (2-point, 3-point, d-point |H|, maybe with a slider)
- Magnitude only: zeros at 2πk/d, sidelobes, 2-point vs 3-point crossing at 2·arccos(1/4). Nothing about lag. K05.

**C5. Set2 8(d): |E_θ,B(ω)|**, with E_θ,B(ω) = Σ_{k=−B}^{B} e^{ik(θ−ω)}
- A spike at ω = θ of height exactly 2B + 1 that gets narrower as B grows: the picture of why the DTFT of a pure frequency tends to a Dirac delta (FSP 3.4.2). Off the lag path. K04.

**C6. Set0 #8 experiment**: sin(2πn/50) + 0.5 sin(2πn/5) + noise, N ≥ 500, moving averages of several widths, DFT magnitude before and after. Shows which frequencies smoothing removes. K05.

## REBUILD as standalone HTML in figures/widgets (they only existed inside chats)

**W1. Shift-invariance commuting square.** Panels x → Sx → F(Sx) and x → F(x) → S(F(x)). Dropdown: "convolve with a 3-wide average" or "swap first and last entries." Button: new random x. With convolution the dots sit on the bars every time; with the swap they fall off. K02.

**W2. Convolution wiring: ordinary entries vs Fourier coordinates.** Left: each output entry wired to three neighboring inputs with wraparound (wires cross; banded matrix that wraps). Right: each output amount of e_k wired only to its own input amount times ĥ[k] (straight wires; diagonal matrix). K02.

**W3. FSP chapters 3 and 4 side by side.** 3.2↔4.2, 3.3↔4.3, 3.4↔4.4, 3.6↔4.5, 3.8↔4.6; 3.5, 3.7, 3.9 have no partner. Reading aid.

**W4. Group delay explorer.**
- Controls: filter (WMA, SMA, HMA), length N from 2 to 12, input (wave packet, step, impulse), carrier ω₀, envelope width σ (defaults N = 3, ω₀ = 2.00, σ = 12).
- Panels: |H| on [0, π]; τ on [0, π] with the negative region shaded; time domain showing input and output envelopes with their centers marked.
- Readouts: τ(ω₀), |H(ω₀)|, and the measured envelope shift (for step or impulse: the largest |output| before n = 0, which must be 0).
- Use the exact τ formula. HMA taps: WMA_{round(√N)} convolved with (2·WMA_{floor(N/2)} − WMA_N).
- Put these experiments on the page: (1) WMA, N = 3, ω₀ ≈ 2: τ ≈ −0.85 and the output envelope sits left of the input's. (2) Shrink σ: the measured shift drifts away from τ (group delay is a narrowband idea). (3) Impulse: the output is just the taps, and nothing appears before n = 0 for any filter. (4) HMA, then Step: overshoot; its τ near DC is lower than the WMA's. (5) SMA: τ flat at (N−1)/2, never early.
- Concepts: K07, K09.

**W5. Carrier and envelope.** cos(2n) inside a Gaussian bump (σ = 12), with the bump drawn as a dashed outline. K07.

## BUILD (new explanatory figures from material I've already covered)

- **B1. Phase is a shift.** A wave and its 3-sample delay; |H| = 1 flat; phase line −3ω. K06.
- **B2. Wave packet through 3-point vs 6-point WMA at 2π/5.** Gaussian envelope with σ = 25 peaking at n = 200; output envelopes rescaled to the same height. Expected envelope peaks about 200.34 and 198.84. K09.
- **B3. Effective weights.** Bars for the 6-point WMA at 2π/50 vs 2π/5 (values in K09). K09.
- **B4. Overshoot.** h = (1.5, 0, −0.5) on 0, 1, 2, 3, 3, 3, 3 (expected 0, 1.5, 3, 4, 3.5, 3, 3), next to a 3-point WMA on the same input. K09.
- **B5. One zero's delay.** Curves for ρ = 0.5, 1, 2 at θ = π with their averages (0, 1/2, 1) marked. K10.
- **B6. Same |H|, different τ.** Overlaid |H| (identical) and τ(ω) for (2/3, 1/3) vs (1/3, 2/3), and for [1, 2] vs [2, 1] (delays add to 1). K10, K11.
- **B7. Autocorrelation slide.** h = (1, 1/2) at shifts 0, ±1, ±2 with the products shown, plus R(ω) and |H|² overlaid (they coincide). K12.
- **B8. 2-point vs 3-point |H|.** Crossing at 2·arccos(1/4) marked, the band [π/2, π] shaded with its two energies. K05.

## DO NOT BUILD (leave placeholders)
- Pole-zero plots of any kind (my lesson Step 5, after FSP 3.5.3).
- Any minimum-phase construction from |H|, or any Bode computation.
- The HMA vs minimum-phase floor figure (Step 7).

---

# PART D: CONCEPT INDEX (chat by chat)

Gabe asked for a running record of concepts I didn't understand and how I came to understand them. Format: **Stuck** → **Clicked** (K-section). New entries going forward: date, source (FSP section, problem, figure, or chat), stuck, clicked, K-link, thesis link.

**Aug 8, "Project context setup"**
- Which book is the spine. Plan was built on Stein & Shakarchi → Gabe named FSP, so FSP is the spine (K00).

**Aug 31, "Planning a quantitative research path for grad school"**
- "So I have to prove an unproven thesis?" → No; classical theory, my part is the benchmark (K00).
- Has it been done? → deep search, my grep, control check (K17).
- Filter, transfer function, gain-phase, all-pass factorization ("idk what this means, am I cooked?") → the numeric 3-day average; two numbers per frequency (K01, K06, K15).
- "How do I get the pure idea so I know where to start?" → the wall (K00).
- Paley-Wiener: statement, why I need it, how it connects to complex analysis → rigidity (K14).
- "You're sending me from paper to paper" → one action at a time (K17).
- Why call him "G"? He signed an email that way; I call him Gabe.

**Sep 27, "Organizing notes from previous conversations"**
- How to put 2.5.5 into notes for my project → Toeplitz / lower triangular / diagonal framing (K02).
- Which problems to do → all of Set0 including the convolution theorem challenge; quantum set 11 to 16 and 18 to 23, each right before the Set0 problem it supports; traps: conjugate slot and the letter S (K02, K18).

**Oct 5, "Convolution theorem proof outline"**
- "Am I ready for Set1?" (yes/no only, no content) → yes, after 3.3.3 and Set0 #2 and #3; do it before 3.6 so 3.6 doesn't spoil it.

**Oct 5, "Understanding DFT notation and syntax"**
- Missing hats in the theorem; k and ℓ live in {0, ..., N−1}; 1(a) needs the mod N step; shift-invariance wording ("independent of shifting," "doubling each index"); why the scalar pulls out (linearity); 1(d) circular reasoning caught, then the tones explanation; eigenvectors aren't unique; where ĥ came from; entries vs vectors; 2(d) Fourier coordinates; "prove" vs "conceptual" (K02).

**Oct 12, "Proving the convolution theorem"**
- Why S appears when the theorem doesn't mention it (work backward); what ℓ is; convolution letter conventions; numbers vs vectors; ⟨e_k, e_k⟩ = N vs 1; dividing equal numbers gives 1 (K02).

**Oct 18, "Section 3.6 note-taking guidance"**
- What is the DTFT? I'd skipped 3.4 (K04). Ex 3.27: sparse DFT samples can fake all-pass or linear phase, so zero-pad (K04, K15).

**Oct 19, "Building an academic research showcase website"**: no concepts (site context; I dropped the resume placeholders).

**Oct 21, "Optimal approach to foundations of signal processing"**
- 2.1 took 2.5 hours for 8 pages → three-pass method, timer, Chapter at a glance, Quick reference (Part F).
- The * symbol; notation overload; "too much filler, define the notation" → symbol table (K18).
- NotebookLM → only for pass-3 lookups and quiz questions, verify notation, never instead of working the examples.
- Does my first problem set fit the thesis? → Problem 9 is the thesis; 2.5.5 reinstated, 3.6 pulled forward (K02, K11).
- Why read 3.6 before 3.2 and 3.4 → my problem sets live in ℂ^N (K02).
- "How does this reading lead to the theorem?" → the ℂ^N degeneracy (K02).
- A two-tap task before reading 3.4 → "learn through the textbook" (K11).
- LSI (K01); 3.4.1 notes (K04); L² norm and finite energy (K04); j (K18); DFT vs DTFT (K04).

**Oct 25, "ℓ¹, ℓ² and L∞ spaces"**
- Definitions didn't land → three tests (K18).

**Oct 26, "Website session update prompt"**: no concepts.

**Nov 2, "Required pre-reading"**
- Notes for 3.4.2 to 3.4.4 (usable, not condensed) (K04 to K06).
- Signals on ℤ (market data, (1+i)n); shift direction; where the spike of Sδ goes; what bigger ω does; "go to 0" vs "are 0"; "diverges" vs "= ∞"; δ ∗ x; why averaging smooths (K01, K03).
- H(ω)[n] (drop the n); "phase space" vs frequency domain; h ∗ f_k = ĥ[k] f_k; zoom-out on 4(c) (K04).
- The half-angle step; H(π) = −1 is a rotation (K06).
- Garrett's notes → support in time vs ROC (K13, K14).
- Future-looking vs past-looking filter and the criterion (K14).

**Nov 11, "3-point vs 2-point filter comparison"**
- 6(c) pointwise vs aggregate (K05). 7(b) interpretation (K06). 8(a) a circle, not a sphere; finite vs infinite (K03). Why |e^{−iωk}| = 1 (K04). WMA phase pieces, arctan, the sign of group delay, the small-angle swap, why the delay varies (K06 to K08). "I don't really know how to read this graph" → panel by panel (C3). Time pressure: "make sure you're aware of the time I need." H₁/H₂/H₃ and Paley-Wiener (K11, K14). "Where tf did y[n] come from?" → y = h ∗ x. How PW connects to the minimum-lag benchmark (K14). A single zero vs an interval (K14). Same |H| ⟹ shift? (K11). Bode, then "define every last thing" (K15).

**Nov 11, "Defining |H| from textbook"**
- |H| in FSP's notation; the SMA's |H| = 1 only at DC; permutations of [a, b, c] (K05).

**Nov 11, "Website update prompt request"**: no concepts (site rules: j convention, no em dashes, HMA section untouched, Bode formula unpublished).

**Nov 14, "Reading plan and group delay study"**
- What my figures show: Set2 #6 and #8 are magnitude only; the wma_vs_sma panels; π jumps are sign flips; the negative dip near ω ≈ 2 is extrapolation of a smooth envelope (lesson Step 3), not a bug (K06, K09, Part C).

**Nov 15, "Negative group delay in causal filters"**
- Negative delay and causality; the explorer (K09). Videos vs a lesson → no video series covers this chain; a step-by-step lesson instead. Steps 1, 2, 4 (K06 to K08). Envelope and carrier (K07). The second phase-delay computation wasn't helping → dropped (K07). (1.5, 0, −0.5) and its overshoot; the HMA tradeoff in my words (K09, K16).

**Nov 15, "Downloading FSP on new computer"**
- The project copy was corrupted; a fresh copy from the authors' site (free, Creative Commons). Check about 677 pages and about 12.5 MB.

**Nov 16, "Notes for 3.5.1"**
- 3.5.1 and 3.5.2 notes; the missing jump pieces (partial fractions, ROC inside vs outside, u, sorting poles, cancelling); the z-plane; why it matters; geometric series as building blocks (K13).

**Nov 19, "Autocorrelation and Wiener-Khinchin theorem"**
- Index order h_{k−n}; sliding tables; H̃ vs H*; the labeled build; Wiener-Khinchin (K12).

**Nov 19, "Pulling local math plot files"**
- Temp-folder file:// paths can't be opened from a chat; upload them or copy into the repo. Figures 1 and 2 explained (C1, C2). Why negative where negative; the arrow picture; ω isn't a function; the Taylor bridge; flipped samples; 6-point vs 3-point numbers and the simulation; the angle and effective-weight confusion; which sign is future-looking; (1.5, 0, −0.5); [1, 2] by hand (K09, K10).

**Nov 22, "Week off project planning summary"**
- The week plan (Part F) and Gabe's concept index request (this part).

---

# PART E: TIMELINE

- Apr 25 and 28, 2026: asked Gabe about an SYE; he suggested Fourier theory, FFTs, signal processing.
- May 18: committed to Fourier; Gabe linked FSP.
- Aug 8: Fourier over quantum; FSP is the spine.
- Aug 31: chose the causality / lag-floor spine; the wall; prior-art search and handbook grep; plain-language email to Gabe; Paley-Wiener explained.
- Sep 27: 2.5.5 notes around the thesis; Set0 plus selected quantum problems.
- Oct 5: Set1 (convolution theorem), parts 1(a) to 2(d).
- Oct 12: Set1 Problem 3 proof rebuilt step by step.
- Oct 18: 3.6 notes; discovered 3.4 was skipped.
- Oct 19: website context file.
- Oct 21: page counts and the three-pass method; notation; 3.2 notes; meeting prep (ℂ^N degeneracy); 3.4.1 and 3.4.2.
- Oct 25: ℓᵖ spaces. Oct 26: website update.
- Nov 2: 3.4.2 to 3.4.4 notes; Set2 #1 to #5; 8(d) plan; Garrett; future vs past filter.
- Nov 11: Set2 #6 to #8; WMA vs SMA group delay; Paley-Wiener and Bode; |H| questions; website update.
- Nov 14: reading plan to winter break; what my figures show.
- Nov 15: group delay lesson Steps 1 to 4; fresh FSP download.
- Nov 16: 3.5.1 and 3.5.2 notes.
- Nov 19: autocorrelation to |H|²; negative group delay deep dive and simulation; [1.5, 0, −0.5] and [1, 2].
- Nov 22: week plan; concept index requested.

**Reading done:** FSP Chapter 2 through 2.5.5 (2.5.3 and 2.5.4 cut), 3.2, 3.3 (through 3.3.3), 3.4.1 to 3.4.4, 3.5.1 and 3.5.2, 3.6. **Problem sets:** Set0, Set1, Set2 all worked through with Gabe in a meeting; selected quantum problems.

---

# PART F: PLAN, OPEN ITEMS, QUESTIONS

## Group delay lesson
1 phase as delay (done); 2 group vs phase delay (done); 3 negative group delay and causality (done); 4 lag = center of mass (done); 5 same |H|, different lag on pole-zero plots (after 3.5.3); 6 how magnitude fixes the minimum lag: Paley-Wiener and Bode (Garrett); 7 the HMA's lag gap (winter break).

## Next steps (from the Nov 22 plan)
1. FSP 3.5.3 (pp. 240 to 249). Close read: pole-zero plots, the convolution property, Theorem 3.13, spectral factorization, Corollary 3.14, Example 3.25. Skim Examples 3.21 and 3.22. Notes with a thesis link.
2. Self-check: redo (1, 1/2) vs (1/2, 1) with z-transforms.
3. Get the plots.html files out of the temp folder and into the repo (this repo setup does it).
4. FSP 3.5.4 (pp. 249 to 252): stability, linear phase, all-pass.
5. Lesson Step 5: pole-zero plots for (2/3, 1/3) vs (1/3, 2/3) and (3, 2, 1) vs (1, 2, 3). Start the Set0 Problem 9 writeup (same question).
6. Post the WMA vs SMA figures to the website (my website agent builds from a prompt).
7. Ask Gabe whether FSP 3.7 to 3.9 can be cut or deferred (not on the lag path).

Dependencies: 3.5.3 before Step 5. 3.5.4 before finishing P9. Garrett (Paley-Wiener, Bode) before Step 6. Step 6 and FSP 4.5 before Step 7.

Later: Nov 30 to Dec 6: 3.5.4, Step 5, start P9. Dec 7 to 13: Garrett, Step 6, finish P9. Winter break: FSP 4.5 (pp. 380 to 395), then 4.4; Step 7. Constraint: grad applications are due in December; if squeezed, push Garrett into break, not 3.5.4 or P9. Reading method: three passes (no-stop pass at about 25 minutes per subsection, worked examples, then question marks only).

## Open self-checks (answers deliberately not written anywhere)
K12: r for (1, 1) and its |H|²; the ω = π/2 product. K13: the two-pole sequence; 1/[(1 − w)(1 − 2w)]; the all-pass pole and zero; causal plus DTFT implies what about poles; (1, 1/2) vs (1/2, 1) with z. K15: the Bode sign rule on (1, a). K18: which tests 1/√n passes.

## Loose ends
- Confirm the Set2 status on the website (the last update said "worked through Problem 8").
- Check the Bode formula's sign against Garrett before anything goes public.
- Write down Garrett's exact Paley-Wiener hypotheses.
- Fix the HMA rounding convention (√n and n/2).

## Questions for Gabe
1. Can FSP 3.7 to 3.9 be cut or deferred?
2. Should the Set0 P9 writeup open with the ℂ^N degeneracy as motivation?
3. Which reference should I use for Bode (and its sign convention)? Is there a second source besides Garrett?
4. Should I prove Paley-Wiener or state and cite it (are Hardy spaces within reach)?
5. Is the HMA alone the right scope for the applied half, or does he want a small benchmark table of several filters?
