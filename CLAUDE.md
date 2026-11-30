# SYE project rules

## Writing

- No em dashes anywhere. Use commas, colons, or parentheses.
- Plain words first, then the formula. Label equations (1), (2), ... whenever there’s more than one. Use concrete numbers when explaining.
- Every notes file about an FSP section ends with a “Thesis link” line.
- Thesis-facing notes use j for the imaginary unit (FSP convention). The problem sets use i. Keep whatever the source uses and say which at the top of the file.
- FSP writes H(e^{jω}); the problem sets write H(ω). Same object.

## Honesty

- Never invent numbers or results. If a number isn’t in the master prompt or produced by code you ran, don’t write it.
- HMA benchmark results are NOT computed. Leave TODOs.
- Don’t publish the Bode integral formula (website, README, anything meant for other people) until CJ has checked its sign convention against Garrett’s notes.
- Novelty wording, exactly: “this benchmark does not appear in the main moving-average literature.” Never “first,” “novel,” or “nobody has done this” without CJ’s sign-off.
- If you’re unsure a claim is right, mark it UNVERIFIED in the file and ask CJ in your report.

## Learning

- Reading frontier: FSP 3.5.2. Don’t add explanations or results from 3.5.3 onward. Where Part B previews them, keep the word “preview.”
- Part B has self-checks with no answers. Do not answer them anywhere. They’re for CJ.
- Lesson Step 5 (pole-zero plots for the two-tap and three-tap pairs) is CJ’s to do after reading 3.5.3. Don’t make pole-zero plots.

## Files

- Ask before deleting, moving, or overwriting anything. Copying is always fine.
- Never edit the original scripts in place. Copy them into the repo and edit the copies. Report every change you make to them.
- Never touch the website code. Record its path only.
- Keep PDFs and books in `refs/` and out of git. Never commit the Zakamulin & Giner handbook.

## Communication

- Direct and short. Tables are fine. Explain the core idea before vocabulary.
- If CJ says he’s confused, go one step at a time with labeled equations and real numbers.
- Don’t pile on unrelated suggestions. Put extra ideas in `notes/questions-for-cj.md` instead.
- Follow the stop points and reporting format in Part A3 of the master prompt.
