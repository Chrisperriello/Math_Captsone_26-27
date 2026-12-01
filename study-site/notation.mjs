const escape = text => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const structures = {
  frac: ['mfrac', 2], sup: ['msup', 2], sub: ['msub', 2], sqrt: ['msqrt', 1],
  under: ['munder', 2], bounds: ['munderover', 3], over: ['mover', 2],
};

// The only inputs are the equations authored below, not the Markdown or user queries.
function render(source) {
  let pos = 0;
  function row(nested = false) {
    const children = [];
    while (pos < source.length) {
      if (source[pos] === '}' && nested) {
        pos++;
        return '<mrow>' + children.join('') + '</mrow>';
      }
      const input = source.slice(pos);
      const command = input.match(/^\\([a-z]+)\{/);
      if (command) {
        const structure = structures[command[1]];
        if (!structure) throw Error('Unknown MathML shorthand: ' + command[1]);
        const [tag, count] = structure;
        pos += command[0].length - 1;
        const args = [];
        for (let i = 0; i < count; i++) {
          if (source[pos++] !== '{') throw Error('Missing argument in ' + source);
          args.push(row(true));
        }
        const attributes = tag === 'mover' ? ' accent="true"' : '';
        children.push('<' + tag + attributes + '>' + args.join('') + '</' + tag + '>');
      } else {
        const token = input.match(/^\d+(?:\.\d+)?|^(?:atan2|cos|sin|log|Re|mod|SMA|WMA|HMA|min|ap|rev)|^./u)?.[0];
        if (!token) throw Error('Unexpected line break');
        pos += token.length;
        if (/\s/u.test(token)) continue;
        if ('{}\\'.includes(token)) throw Error('Unexpected markup in ' + source);
        const tag = /^\d/.test(token) ? 'mn' : /^\p{L}/u.test(token) ? 'mi' : 'mo';
        const attrs = tag === 'mi' && token.length > 1 ? ' mathvariant="normal"' : '';
        children.push('<' + tag + attrs + '>' + escape(token) + '</' + tag + '>');
      }
    }
    if (nested) throw Error('Unclosed argument in ' + source);
    return '<mrow>' + children.join('') + '</mrow>';
  }
  return '<math xmlns="http://www.w3.org/1998/Math/MathML" display="block">' + row() + '</math>';
}

// The labels match the numbered source notes. A label can contain more than one display.
const formulas = {
  K01: [
    [String.raw`y[n]=\under{∑}{m}h[m]x[n−m]`, 'Discrete convolution of h and x.'],
  ],
  K02: [
    [String.raw`\sub{e}{k}[n]=\sup{e}{2πikn/N}, k=0,…,N−1`, 'Unnormalized Fourier basis. This problem-set section uses i.'],
    [String.raw`(Sx)[n]=x[(n−1)mod N], S\sub{e}{k}=\sup{e}{−2πik/N}\sub{e}{k}`],
    ['FS=SF', 'Shift invariance means the two operations commute.'],
    [String.raw`F(\sub{e}{k})=\sub{λ}{k}\sub{e}{k}`],
    [String.raw`\sub{F}{h}(\sub{e}{k})=\over{h}{^}[k]\sub{e}{k}`],
    [String.raw`\over{(x∗h)}{^}[k]=\over{x}{^}[k]\over{h}{^}[k]`, 'Here ∗ is circular convolution.'],
  ],
  K04: [
    [String.raw`H(ω)=\under{∑}{k}h[k]\sup{e}{−jωk}`, 'H(ω) is shorthand for the unit-circle response.'],
    [String.raw`(h∗\sub{x}{ω})[n]=H(ω)\sub{x}{ω}[n], \sub{x}{ω}[n]=\sup{e}{jωn}`],
    [[String.raw`X(\sup{e}{jω})=\under{∑}{n∈ℤ}x[n]\sup{e}{−jωn}`, String.raw`x[n]=\frac{1}{2π}\bounds{∫}{−π}{π}X(\sup{e}{jω})\sup{e}{jωn}dω`], 'Forward and inverse DTFT.'],
  ],
  K05: [
    [String.raw`H(0)=\under{∑}{k}h[k]`, 'Unit DC gain preserves a constant input.'],
    [String.raw`| \sub{H}{N}(ω) |=| \frac{sin(Nω/2)}{N sin(ω/2)} |`, 'For N ≥ 2. Use the limit 1 at integer multiples of 2π.'],
  ],
  K06: [
    [String.raw`y[n]=x[n−k], H(ω)=\sup{e}{−jωk}, |H(ω)|=1, φ(ω)=−kω`, 'Unwrapped phase for a pure delay.'],
    [String.raw`x[n−\sub{n}{0}]↔\sup{e}{−jω\sub{n}{0}}X(\sup{e}{jω})`],
    [String.raw`\sup{e}{−jω}\sup{e}{jωn}=\sup{e}{jω(n−1)}`],
    [String.raw`H(ω)=A(ω)\sup{e}{−jω(L−1)/2}, \sub{τ}{g}(ω)=\frac{L−1}{2}`, 'For symmetric real taps, A is real and the group-delay statement applies where H is nonzero.'],
    [String.raw`\frac{1}{2}(1+\sup{e}{−jω})=\sup{e}{−jω/2}cos(ω/2), |H(ω)|=|cos(ω/2)|`, 'For −π < ω < π the cosine is positive and the phase is −ω/2.'],
    [String.raw`\sub{H}{WMA}(ω)=\sup{e}{−jω}[\frac{1+2cos ω}{3}+j\frac{sin ω}{3}]`],
    [String.raw`\sub{φ}{WMA}(ω)=−ω+atan2(sin ω,1+2cos ω) (mod 2π)`, 'The three-tap SMA phase equals −ω where 1 + 2 cos ω is positive. It differs by π modulo 2π where that factor is negative.'],
  ],
  K07: [
    [String.raw`\sub{τ}{g}(ω)=−\frac{dφ}{dω}`, 'Differentiate a locally continuous phase where H is nonzero. This approximates the envelope shift of a narrowband packet.'],
    [String.raw`\sub{τ}{p}(ω)=−\frac{φ(ω)}{ω}`, 'Choose a phase branch and use nonzero frequency.'],
    [String.raw`\sub{τ}{g}(ω)=Re[\frac{\under{∑}{k} k h[k]\sup{e}{−jωk}}{H(ω)}]`],
    [String.raw`\sub{τ}{g}(ω)≈−\frac{Δφ}{Δω}`, 'Unwrap the phase locally and mask numerical values near response zeros.'],
  ],
  K08: [
    [String.raw`y[n]=\under{∑}{k}h[k](n−k)=n−\under{∑}{k}k h[k]`, 'Ramp input x[n] = n and unit-sum taps.'],
    [String.raw`\sub{τ}{g}(0)=\under{∑}{k}k h[k]`, 'This is the tap center of mass for unit-sum taps.'],
    [String.raw`\sub{τ}{SMA}(0)=\frac{N−1}{2}, \sub{τ}{WMA}(0)=\frac{N−1}{3}`],
  ],
  K09: [
    ['y[n]≈x(n−τ)≈x(n)−τ x′(n)', 'First-order approximation for a smoothly varying signal or envelope.'],
    [String.raw`h=(2,−1), y[n]=x[n]+(x[n]−x[n−1]), \sub{τ}{g}(0)=−1`],
    [String.raw`h=(1.5,0,−0.5), y[n]=x[n]+\frac{x[n]−x[n−2]}{2}, \sub{τ}{g}(0)=−1`],
    ['(0,1,2,3,3,3,3)→(0,1.5,3,4,3.5,3,3)', 'Input and output of the filter in (3) with zero padding at startup.'],
  ],
  K10: [
    [String.raw`H(z)=\sub{w}{0}\bounds{∏}{m=1}{M}(1−\sub{z}{m}\sup{z}{−1})`],
    [String.raw`|H(ω)|=|\sub{w}{0}|\bounds{∏}{m=1}{M}|\sup{e}{jω}−\sub{z}{m}|`],
    [String.raw`\sub{τ}{g}(ω)=\under{∑}{m}\sub{τ}{m}(ω)`, 'Factor contributions add wherever the response is nonzero.'],
    [String.raw`\sub{τ}{m}(ω)=\frac{\sup{ρ}{2}−ρ cos(ω−θ)}{1+\sup{ρ}{2}−2ρ cos(ω−θ)}`],
    [String.raw`\sub{τ}{m}(θ)=−\frac{ρ}{1−ρ},\sub{τ}{m}(θ+π)=\frac{ρ}{1+ρ}`, 'The first expression excludes ρ = 1.'],
  ],
  K11: [
    [String.raw`h=(1,\frac{1}{2}), g=(\frac{1}{2},1), \sup{|H(ω)|}{2}=\sup{|G(ω)|}{2}=\frac{5}{4}+cos ω`, 'DC delays are 1/3 and 2/3 samples, respectively.'],
    [String.raw`\sub{h}{a}=(\frac{2}{3},\frac{1}{3}), \sub{h}{b}=(\frac{1}{3},\frac{2}{3})`, 'Their common squared magnitude is 5/9 + (4/9) cos ω.'],
    [String.raw`\sub{H}{b}=\sub{H}{a}\sub{H}{ap}, \sub{H}{ap}(ω)=\frac{1+2\sup{e}{−jω}}{2+\sup{e}{−jω}}`, 'The all-pass factor has unit magnitude.'],
    [String.raw`\sup{|H(ω)|}{2}=1+\sup{a}{2}+2a cos ω`, 'For [1, a] and [a, 1] with 0 < a < 1, the DC delays are a/(1+a) and 1/(1+a).'],
    [String.raw`\frac{(3,2,1)}{6},\frac{(1,2,3)}{6}`, 'These two filters have equal magnitude and DC delays of 2/3 and 4/3 samples.'],
  ],
  K12: [
    [String.raw`r[n]=\under{∑}{k}h[k]\over{h[k−n]}{¯}`, 'Conjugate the shifted copy.'],
    [String.raw`h=(1,\frac{1}{2}), r[0]=\frac{5}{4}, r[±1]=\frac{1}{2}, r[±2]=0`, 'At shift zero the squared taps add. At either shift of one, only their product remains.'],
    [String.raw`\sub{h}{rev}[n]=\over{h[−n]}{¯}, \sub{H}{rev}(ω)=\over{H(ω)}{¯}`],
    [String.raw`r=h∗\sub{h}{rev}`],
    [String.raw`R(ω)=H(ω)\over{H(ω)}{¯}=\sup{|H(ω)|}{2}`],
    [String.raw`|H|\sup{e}{jφ}|H|\sup{e}{−jφ}=\sup{|H|}{2}`],
    [String.raw`R(ω)=\frac{5}{4}+cos ω`],
  ],
  K13: [
    [String.raw`X(z)=\under{∑}{n}x[n]\sup{z}{−n}`],
    [String.raw`X(r\sup{e}{jω})=\under{∑}{n}x[n]\sup{r}{−n}\sup{e}{−jωn}`, 'Use a radius inside the region of convergence.'],
    [String.raw`H(z)=\under{∑}{k}h[k]\sup{z}{−k}`, 'Eigenvalue for the input zⁿ when the sum exists.'],
    [String.raw`X(z)=\frac{1}{1−α\sup{z}{−1}}`, 'For |z| > |α| this is the transform of αⁿu[n]. For |z| < |α| it is the transform of −αⁿu[−n−1], assuming α ≠ 0.'],
    [String.raw`H(z)=\bounds{∑}{k=0}{M}h[k]\sup{z}{−k}`, 'A causal FIR with a nonzero tap at some positive lag has ROC |z| > 0.'],
  ],
  K14: [
    [String.raw`\bounds{∫}{−π}{π}log m(ω)dω>−∞`, 'Discrete-time feasibility condition under study for a nonnegative square-integrable magnitude m. Verify the exact theorem and citation before use.'],
    ['h(t)=0 (t<0)', 'Continuous-time support condition. The corresponding transform statement uses a Hardy space on the half-plane set by the Fourier sign convention.'],
    [String.raw`\bounds{∫}{−∞}{∞}\frac{|log m(ω)|}{1+\sup{ω}{2}}dω<∞`, 'Continuous-time criterion under study. Verify the hypotheses before citing it.'],
  ],
  K15: [
    [String.raw`H=\sub{H}{min}\sub{H}{ap}, |\sub{H}{ap}|=1`, 'Factorization preview for the causal stable rational filters under discussion.'],
    [String.raw`φ=\sub{φ}{min}+\sub{φ}{ap} (mod 2π)`],
    [String.raw`\sub{τ}{ap}(ω)≥0`],
    [String.raw`\sub{τ}{g}(ω)≥\sub{τ}{min}(ω)`, 'Compare at frequencies where group delay is defined.'],
    [String.raw`Δτ(ω)=\sub{τ}{g}(ω)−\sub{τ}{min}(ω)`, 'The benchmark quantity.'],
  ],
  K16: [
    [String.raw`\sub{HMA}{n}(x)=\sub{WMA}{s}(2\sub{WMA}{m}(x)−\sub{WMA}{n}(x))`, 'Provisional implementation uses m = floor(n/2) and s = round(√n).'],
    [String.raw`\sub{H}{HMA}(z)=\sub{W}{s}(z)[2\sub{W}{m}(z)−\sub{W}{n}(z)]`],
  ],
};

export const equations = Object.fromEntries(Object.entries(formulas).map(([id, items]) => [
  id, items.map(([formula, note]) => ({markup: [].concat(formula).map(render).join(''), note}))
]));
