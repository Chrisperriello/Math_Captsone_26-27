export const chapters = [
  {
    id: 'starting-question',
    period: 'August–September',
    title: 'What does smoothing do?',
    summary: 'A noisy price series made the question concrete. Averaging showed that smoothing has a timing cost and gave me a way to measure what got through.',
    turn: 'I started with noisy price data and a moving average. To turn the idea into a thesis, I needed to say exactly what the average keeps and what “late” means.',
    steps: [
      {
        title: 'Think in taps',
        text: [
          'Take three equally weighted taps at lags 0, 1, and 2. On the prices 10, 12, 11, 13, 15, the first complete windows give 11, 12, and 13. Each output combines the current value and the previous two. A centered window would need the next sample as well, which a live filter only receives later.',
          'Writing the average as convolution made the time order explicit. The index n tells me which output I am computing. The index m counts how far back the tap at h[m] reaches. In a causal filter, taps at negative lags are zero.',
        ],
        equation: ['K01', 1],
      },
      {
        title: 'Give the filter a signal I can check',
        text: [
          'In the Set0 experiment I could build the input from a slow sinusoid, a fast one, and added noise. I knew in advance where the two tones should appear in the DFT. That gave me a prediction to check against the output.',
          'The five-tap average covers one full cycle of the period-five sinusoid and cancels that component in steady state. Noise still remains. The plot gave me a question I could measure. Which frequencies survive, and by how much?',
        ],
        figures: ['C6'],
      },
    ],
    notebook: [12, 1, 38, 40],
    concepts: ['K00', 'K01', 'K03', 'K18'],
    sources: [['Question log §2', 'Notes.md'], ['September retrospective, Set0 experiment', 'Notes_GPT.md'], ['Original thesis idea', 'notes/source/Idea 1.md']],
    nextQuestion: 'Why does a weighted sum of time samples act separately on each frequency?',
  },
  {
    id: 'fourier-coordinates',
    period: 'September–October',
    title: 'Why tones stay separate',
    summary: 'The finite convolution proof turned a picture of crossing wires into a precise claim. In Fourier coordinates, each tone gets its own multiplier.',
    turn: 'When the shift operator appeared in Set1, I kept asking why it was there. Working backward from the theorem showed which part of the proof the shift was doing.',
    steps: [
      {
        title: 'Use the shift to isolate one direction',
        text: [
          'A circular shift moves a finite signal one place to the right and wraps the last sample to the first. A Fourier vector comes back as the same vector times a complex number. Each frequency index in one period has a distinct shift eigenvalue.',
          'If F commutes with the shift S, then shifting F(e_k) multiplies it by the same eigenvalue that shifts e_k. Expand F(e_k) in the Fourier basis. Distinct eigenvalues force every coefficient except the kth to vanish, so F(e_k) is a multiple of e_k. That is the step that makes F diagonal in this basis.',
        ],
        equation: ['K02', 2],
        labs: ['W1', 'W2'],
      },
      {
        title: 'Find the multiplier and keep track of N',
        text: [
          'For convolution, substituting a pure tone and reindexing the sum pulls the whole tone outside it. The sum left behind is the DFT of the taps at that bin. The multiplier is already in the definition.',
          'My last sticking point was why the inner product of a Fourier vector with itself turned into N. The DFT here uses N entries of modulus one, so the squared length is N. The expansion divides by N, and taking the kth inner product multiplies by N. The factors cancel in the last line of the convolution theorem.',
        ],
        equation: ['K02', 6],
      },
      {
        title: 'See what wraparound hides',
        text: [
          'This proof explains why magnitude fixes the size of each multiplier while leaving its angle free. A circular shift preserves magnitude and can wrap around. The ordinary distinction between a sample that already arrived and one that is still ahead only enters when I move to sequences indexed by all integers.',
        ],
      },
    ],
    notebook: [57, 26, 48, 52, 56],
    concepts: ['K02', 'K18'],
    sources: [['Question log §§3, 5–6 and 9.21', 'Notes.md'], ['FSP §3.6 study note', 'notes/fsp/3.6.md']],
    nextQuestion: 'How do the N Fourier bins turn into the response of a filter on a real-time stream?',
  },
  {
    id: 'frequency-response',
    period: 'October–November',
    title: 'What passes through a filter?',
    summary: 'The DTFT carried the pure-tone idea to streams. Magnitude made it possible to say exactly which average suppresses a frequency more.',
    turn: 'I had used the DFT before I could say what made it different from the DTFT. Set2 made me keep track of the output time n, the frequency ω, and which one belongs to the response.',
    steps: [
      {
        title: 'Go from bins to a continuous frequency',
        text: [
          'On an integer-indexed stream a pure tone can have any angular frequency ω, measured in radians per sample. The same tone comes out multiplied by H(ω). There is no output index on H: all the n dependence is still in the tone.',
          'For finite taps, the DTFT gives a continuous, 2π-periodic curve. Evaluating that curve at the N equally spaced frequencies gives the N-point DFT of those taps when they are represented in N samples. The continuous curve lets me see a zero or a phase change between the bins.',
        ],
        equation: ['K04', 2],
        figures: ['C5'],
      },
      {
        title: 'Define what it means to suppress more',
        text: [
          'The magnitude |H(ω)| is the output amplitude divided by the input amplitude for a tone at ω. Smaller gain means more attenuation at that frequency. For a whole band under equal input power weighting, I can compare the integral of |H(ω)|².',
          'In Set2 I thought the three-tap average must always suppress the fast end better because it hits a zero first. Its first zero is at 2π/3, but its last lobe rises again. The two-tap average wins from about 0.84π to π, while the three-tap lets less power through over the full band from π/2 to π.',
        ],
        equation: ['K05', 2],
        figures: ['B8', 'C2'],
      },
    ],
    notebook: [71, 61, 63, 65, 82],
    concepts: ['K03', 'K04', 'K05'],
    sources: [['Question log §§7, 12 and 13.1–13.3', 'Notes.md'], ['FSP §3.4.4 study note', 'notes/fsp/3.4.4.md']],
    nextQuestion: 'If the gain tells me what survives, which part of the response tells me when it arrives?',
  },
  {
    id: 'reading-delay',
    period: 'November 11–19',
    title: 'Read delay in the phase',
    summary: 'The phase slope measures the motion of a narrowband envelope. The SMA and WMA comparisons show why that motion can change with frequency.',
    turn: 'I kept losing the minus sign and mixing up the fast wiggles with the slow bump around them. A pure delay gave me the sign. A packet made it clear what was moving.',
    steps: [
      {
        title: 'Separate the wiggles from the envelope',
        text: [
          'A wave packet is a fast oscillation, the carrier, multiplied by a slowly changing amplitude, the envelope. Phase delay describes the carrier’s shift at a frequency using a chosen phase branch. Group delay describes the local timing of its envelope. It is minus the slope of the unwrapped phase where the response is nonzero.',
          'Check the sign on a three-sample delay: its phase falls three radians for every one-radian increase in ω, so its group delay is +3 samples. For a narrow packet and a response that changes smoothly over its band, the local slope gives the approximate envelope shift.',
        ],
        equation: ['K07', 1],
        labs: ['W5'],
        figures: ['B1'],
      },
      {
        title: 'The weight pattern sets the slow-trend lag',
        text: [
          'On a ramp x[n] = n, an average with weights summing to one returns n minus the weighted average of its tap lags. That is also the group delay at zero frequency, often called DC.',
          'The three-tap simple moving average (SMA) places equal weight at lags 0, 1, and 2, so its lag is one sample. The weighted moving average (WMA) puts more weight on the present, so its DC lag is 2/3. Its asymmetry bends the phase, which means its group delay changes with frequency. At 2π/5 the gain is 0.626 for the WMA and 0.539 for the SMA.',
        ],
        equation: ['K08', 2],
        figures: ['C3'],
      },
      {
        title: 'An earlier peak can still be causal',
        text: [
          'At a period-five carrier, the six-tap WMA shifts the peak of the smooth packet earlier. The fixed taps still use only the current and older samples. Several older samples are far enough around the carrier cycle that their projections along the output point backward. That changes the effective weighted lag at this frequency.',
          'Switch to an impulse in the explorer to test the time ordering. Output before the impulse is exactly zero. The ramp-to-plateau example shows a consequence of extrapolation: a filter that extends a continuing climb can overshoot when the input levels off.',
        ],
        equation: ['K09', 3],
        labs: ['W4'],
        figures: ['B2', 'B3', 'B4'],
      },
    ],
    notebook: [89, 69, 72, 81, 99],
    concepts: ['K06', 'K07', 'K08', 'K09'],
    sources: [['Question log §§13.14–13.17, 17 and 21.4–21.13', 'Notes.md'], ['SMA/WMA calculation notes', 'notes/sma_vs_wma_notes.md']],
    nextQuestion: 'Can I change the timing while keeping every gain exactly the same?',
  },
  {
    id: 'same-magnitude',
    period: 'November 11–19',
    title: 'Same smoothing, different lag',
    summary: 'Reversing two taps gives a fair comparison for Set0 Problem 9. Both magnitudes agree at every frequency, while the timing curves differ.',
    turn: 'I first thought two equal-magnitude filters had to be shifted copies. Writing down the tap at each index exposed the mistake: a shift keeps the tap order, and the example reverses it.',
    steps: [
      {
        title: 'Hold the entire magnitude curve fixed',
        text: [
          'Put (2/3, 1/3) at lags (0, 1). Then reverse the taps at those same lags. Both filters are causal, and both have squared magnitude 5/9 + (4/9) cos ω. At DC their delays are 1/3 and 2/3 sample. The magnitudes match at every frequency, so the difference in timing survives a fair comparison.',
          'This is where the project moves beyond comparing an SMA and a WMA. Those filters can preserve different amounts of a frequency. Here the comparison deliberately fixes every gain.',
        ],
        equation: ['K11', 2],
        figures: ['B6'],
      },
      {
        title: 'Read the same result from overlapping taps',
        text: [
          'At lag n, autocorrelation slides a copy of the taps by n, multiplies overlapping pairs with one copy conjugated, and adds them. It is convolution with the conjugate-reversed filter. For real taps, a full reversal preserves those overlap totals.',
          'Taking the DTFT gives H(ω) times its complex conjugate, which is |H(ω)|². The angles cancel. This explains why the overlap table can recover every gain while losing the phase information that distinguishes the two tap orders.',
        ],
        equation: ['K12', 5],
        figures: ['B7'],
      },
    ],
    notebook: [87, 40, 74, 98],
    concepts: ['K11', 'K12'],
    sources: [['Question log §§13.23–13.26 and 20', 'Notes.md'], ['Set0 Problem 9 outline', 'writeups/set0-p9/outline.md']],
    nextQuestion: 'If the same smoothing leaves room for different delays, what is the least delay a causal filter can achieve?',
  },
  {
    id: 'lag-floor',
    period: 'November onward',
    title: 'Where the lag floor comes from',
    summary: 'The z-transform exposes the geometry behind the comparison. Feasibility, minimum phase, and the excess delay each answer a different question.',
    turn: 'The two-tap example showed there was a gap. To turn a smaller observed delay into a proven minimum, I needed to see what causality lets me change while the magnitude stays fixed.',
    steps: [
      {
        title: 'Leave the unit circle to see the zeros',
        text: [
          'The DTFT evaluates the z-transform on the unit circle when that circle lies in the region of convergence. The region matters because a rational expression can describe different sequences on different regions. Causality fixes the time direction and gives an exterior region for a causal rational filter.',
          'For the finite filters in the comparison, factoring the polynomial in z⁻¹ splits the response into contributions from individual zeros. A zero and its reciprocal conjugate have the same angle and reciprocal radii. A zero at twice the radius of the unit circle reflects to half the radius. Their distance profiles around the circle differ by a constant factor, which a gain rescaling absorbs.',
        ],
        equation: ['K13', 3],
      },
      {
        title: 'Ask which gain curves are possible',
        text: [
          'The discrete-time Paley–Wiener condition asks whether a proposed nonzero square-integrable magnitude can come from a causal finite-energy sequence. The integral of its log magnitude must stay above −∞. A whole band of exact zeros fails. An isolated null such as the SMA’s can pass because its logarithmic singularity is integrable.',
          'I initially thought a whole band and a single zero were the same problem because log 0 is −∞ in both cases. The integral measures the area near the zero. The area under log x from 0 to 1 is −1 even though the curve drops without bound at the endpoint.',
        ],
        equation: ['K14', 1],
      },
      {
        title: 'Compare with the minimum-phase response',
        text: [
          'The theory preview in my notes gives the next step. For an FIR filter, reflect outside zeros inward, retain shared unit-circle nulls, and remove any pure delay to construct the least-delay response with that magnitude. The remaining factor is all-pass. Its gain is one, and its group delay is nonnegative. Phase slopes add in a cascade, so that extra delay is the gap above the floor wherever delay is defined.',
          'The Bode gain–phase relation gives a second route from log magnitude to minimum-phase angle under the appropriate hypotheses. My reading notes keep the sign check open.',
        ],
        equation: ['K15', 4],
        figures: ['B5'],
      },
    ],
    notebook: [97, 86, 87, 90, 92, 93, 96],
    concepts: ['K10', 'K13', 'K14', 'K15'],
    sources: [
      ['Question log §§12.32–12.33, 13.18–13.22, 13.27–13.28 and 19', 'Notes.md'],
      ['FSP §3.5.3 study note', 'notes/fsp/3.5.3.md'],
      ['FSP §3.5.4 study note', 'notes/fsp/3.5.4.md'],
      ['Clausen and Müller, discrete-time Paley–Wiener criterion', 'https://www.audiolabs-erlangen.de/content/05_fau/professor/00_mueller/03_publications/2003_ClausenMueller_DigitalSignalProcessing_CourseNotes.pdf#page=194'],
      ['Kabal, minimum-phase and all-pass filters §5.1', 'https://www.mmsp.ece.mcgill.ca/Documents/Reports/2011/KabalR2011a.pdf#page=13'],
    ],
    nextQuestion: 'How much room is left between a real moving average and its own minimum-phase benchmark?',
  },
  {
    id: 'hull-benchmark',
    period: 'Thesis application',
    title: 'Benchmark the Hull Moving Average',
    summary: 'The case study brings the original price-smoothing question back. The HMA is measured against the least-delay filter that preserves its exact magnitude.',
    turn: 'The HMA became the case study because its fast-minus-slow construction makes the lag tradeoff visible. The thesis asks how much of its timing comes from its particular tap design.',
    steps: [
      {
        title: 'Follow the construction',
        text: [
          'Double the faster WMA, subtract the slower WMA, and smooth their difference with a short WMA. The subtraction gives older observations negative weights. That can move the ramp lag closer to zero and can also send the output past a sharp turning point.',
          'The step response in the explorer makes that overshoot visible. It is a check on how the HMA behaves in time. The fixed-magnitude benchmark requires its frequency response as well.',
        ],
        equation: ['K16', 1],
        labs: ['W4'],
      },
      {
        title: 'Make a like-for-like measurement',
        text: [
          'Choose and document the window rounding, write the resulting HMA taps, and form the corresponding minimum-phase filter. Verify that their magnitude curves agree, then plot the difference between their group delays in samples. Mark frequencies where the response vanishes and delay is undefined.',
          'Report the gap near zero frequency for slow trends and across the usable band alongside the gain. The notebook works out why this comparison is possible. The rounding convention and numerical HMA gap are still open in the project record.',
        ],
        equation: ['K15', 5],
      },
    ],
    notebook: [92, 89, 97, 99],
    concepts: ['K15', 'K16', 'K17'],
    sources: [['Question log §§2.5–2.7, 17.9–17.12 and 22', 'Notes.md'], ['Thesis outline', 'writeups/thesis/main.tex']],
    nextQuestion: null,
  },
];
