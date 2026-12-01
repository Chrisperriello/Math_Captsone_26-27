const edits = {
  K00: [
    ['Any filter that smooths', '**In plain words.** For the causal filters in this thesis, the question is how small group delay can be when the full magnitude response is held fixed. The applied benchmark compares the Hull Moving Average (HMA) with that floor.'],
  ],
  K03: [
    ['Real signals contain +ω', '- For real signals, the responses at opposite frequencies are complex conjugates. Their magnitudes are equal and their phases are opposite modulo 2π wherever the response is nonzero.'],
  ],
  K04: [
    ['real x gives even |X| and odd phase', null, 'real x gives even magnitude and opposite phase modulo 2π away from zeros'],
    ['its magnitude and phase are well defined', null, 'its magnitude is well defined everywhere and its phase is defined where the response is nonzero'],
  ],
  K05: [
    ["The SMA's |H| equals 1 only", '- For an SMA with N ≥ 2, the gain is one at multiples of 2π. Its zeros are at 2πk/N for k = 1, …, N−1 within one period. Sidelobes fall between the zeros.'],
    ['The WMA never reaches zero', '- At 2π/5, the verified WMA gains for 3–6 taps are 0.626, 0.425, 0.284, and 0.234. The three-tap SMA gain is 0.539.'],
  ],
  K06: [
    ['Linear phase (a straight line)', '- Linear phase gives a constant group delay on intervals where the response is nonzero. The magnitude can still vary by frequency and reshape the signal.'],
    ['Three taps have exactly linear phase iff', '- Equal outer weights give a symmetric three-tap filter. The WMA’s unequal outer weights leave a sine term and yield a frequency-dependent group delay.'],
    ['The angle of a complex number a + jb', '- The angle of a + jb is atan2(b, a) for a nonzero complex number. This form identifies the quadrant.'],
  ],
  K09: [
    ['Negative group delay means the envelope', '**In plain words.** Negative group delay can move the peak of a smooth narrowband envelope earlier. A causal filter can do this by reshaping the signal using the samples already available. An impulse still produces zero output before it arrives.'],
    ["A smoother can't know a trend ended", '- In (4) the output reaches 4 while the input reaches 3. It stays above the input for one sample after the climb stops. This is the overshoot in this example.'],
  ],
  K10: [
    ['So the least lag for a given magnitude means putting every zero inside.', null, 'This is part of the minimum-phase preview. A magnitude with a null retains that null.'],
    ['so τ = (N−1)·(1/2), flat', null, 'so τ = (N−1)/2 wherever the response is nonzero'],
  ],
  K12: [
    ["and it's always the biggest value", null, 'and every autocorrelation value has magnitude at most r₀'],
    ['Wiener-Khinchin (random signals', '- Wiener–Khinchin (FSP §3.8) relates the autocorrelation of a wide-sense stationary process to its power spectrum. When a power spectral density exists, filtering multiplies it by the filter’s squared magnitude.'],
  ],
  K13: [
    ['Right-sided (causal) →', '- For rational transforms, a right-sided sequence has an exterior ROC, a left-sided sequence an interior ROC, and a two-sided sequence an annular ROC. Right-sided sequences can start at any finite index. Causal sequences start at zero or later.'],
    ['H(z) is analytic for |z| ≥ 1', '- For a causal absolutely summable sequence the response is analytic for |z| > 1 and continuous up to the unit circle. Analyticity through that circle requires additional conditions.'],
  ],
  K14: [
    ["Paley-Wiener says yes, as long as", '**In plain words.** The feasibility condition involves the integral of the log magnitude. A whole band of zeros makes that integral diverge to −∞. An isolated zero can be allowed when the logarithmic singularity is integrable.'],
    ['Isolated zeros are fine,', '- An isolated zero with integrable log magnitude is allowed. The three-tap SMA provides an example.'],
    ["Not in FSP. Source: Garrett's notes", '- Garrett’s notes are a reference for compact support and Fourier-transform growth. The discrete-time magnitude criterion needs its own source.'],
    ["it guarantees the floor exists", '**Thesis link.** Feasibility is the first step. The delay comparison also requires the minimum-phase argument.'],
  ],
  K15: [
    ['Any real-time filter can be rebuilt', '**In plain words.** This preview considers the stable causal rational filters used in the thesis. The magnitude-preserving all-pass part contributes additional group delay at frequencies where delay is defined.'],
    ['The formula shown on Nov 11', '- The draft Bode formula and its sign are an open check. See the original source note for the draft.'],
    ['φ_min(ω) =', ''],
    ['"p.v." (principal value)', ''],
  ],
};

export function studyText(id, markdown) {
  return markdown.split('\n').map(line => {
    const edit = edits[id]?.find(([match]) => line.includes(match));
    if (!edit) return line;
    const [match, whole, replacement] = edit;
    return whole ?? line.replace(match, replacement);
  }).join('\n');
}
