# K17. Prior art and novelty

**In plain words.** The theory is old. Pointing it at trading filters as a benchmark is what's open.

**What we know**
- *The Ultimate Moving Average Handbook* (Zakamulin & Giner, Springer 2025) is the most complete treatment of moving averages, including a reduced-lag chapter (pp. 311 to 347, Hull MA and the zero-lag family) and a DSP chapter (pp. 349 to 402).
- My text search of it: 0 hits for "minimum phase," "all-pass," "Bode," "Paley," "Hardy," and "group delay." Control check: "phase" 142 hits and "transfer function" 29, so the conversion worked and the zeros are real.
- Their lag is phase delay at zero frequency only. Two gaps: no minimum-phase bound, and no frequency-dependent lag.
- Adjacent work, different object: John Ehlers (transfer functions and group delay computed filter by filter; calls the tradeoff "a law" but never derives a bound); Wildi & McElroy's accuracy-timeliness-smoothness trilemma (Int. J. Forecasting 2019; an error decomposition, not a minimum-phase bound); the macro filtering literature (Baxter-King, Christiano-Fitzgerald, Hodrick-Prescott phase shift); control and physics texts state the bound cleanly (Seron, Braslavsky & Goodwin 1997; Bechhoefer 2011) but never for trading filters.
- Safe wording only (A2).

**How I got there.** Aug 31: "make sure this claim is true," "the claim of this is new and not saturated," "just give it to me simply, has it been done?", "just as simple as possible, what has changed and why?" A deep search, then my own grep on the converted book, then the control check. I called out being sent "from paper to paper"; the fix was one action at a time (check the one book, then email Gabe).
