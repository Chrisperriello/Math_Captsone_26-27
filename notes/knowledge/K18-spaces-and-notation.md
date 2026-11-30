# K18. Spaces and notation

- **Sequence spaces as tests.** ℓ^∞: ceiling test (bounded). ℓ²: energy test (Σ|x_n|² finite; this is the Hilbert space with an inner product). ℓ¹: total-size test (Σ|x_n| finite). ℓ¹ ⊂ ℓ² ⊂ ℓ^∞. The list 1, 1/2, 1/3, ... passes the ceiling and energy tests (Σ1/n² ≈ 1.64) and fails total size (harmonic series). Lᵖ: the same tests with "area under the curve" instead of "add up the list." On ℝ the Lᵖ spaces don't nest.
- **Notation.** j = i (engineering; i is reserved for current). * on a number means conjugate; on a vector it means conjugate transpose. FSP typeface: bold lowercase = vector, italic lowercase = scalar, italic capital = space or set, blackboard bold = number system. In ℂ^N, ℂ^ℤ, ℂ^ℝ the superscript is the index set. In ⟨·,·⟩ the dots are empty slots.
- **Conventions that bite.** Set0 and FSP conjugate the second slot; the quantum set conjugates the first. S = shift (Set0) vs phase gate (quantum). Unnormalized vs normalized Fourier basis (⟨e_k, e_k⟩ = N vs 1). Box window 1/√n₀ (unit norm) vs moving average 1/n₀ (unit DC gain). Kronecker δ_n (a sequence) vs Dirac δ(ω) (a distribution). FSP's DFT uses W_N = e^{−j2π/N}. FSP's L² norm on [−π, π) has no 1/2π.

**How I got there.** Oct 21: "what does the * mean over x and y"; "I'm having a lot of trouble in 2.2 with notation and italics"; "you wrote so much filler, I'm asking you to define the notation" → the symbol table. Oct 25: "what is ℓ¹, 2, inf, and L spaces" → "I still really don't know what they are or mean" → the three tests.

**Self-check.** Which of the three tests does x_n = 1/√n pass?
