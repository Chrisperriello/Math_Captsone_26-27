# K02. The finite case: Fourier basis, convolution theorem, and why ℂ^N has no lag floor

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
