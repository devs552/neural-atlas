export const topics = [
  {
    slug: "machine-learning",
    title: "Machine learning",
    summary: "Generalisation, optimisation and the models behind tabular data.",
    sections: [
      { h: "Empirical risk minimisation", p: "Training picks parameters that minimise average loss on a sample, as a stand-in for expected loss on the true distribution. The difference between the two is the generalisation gap.", f: "θ* = argmin_θ (1/n) Σ L(f_θ(xᵢ), yᵢ) + λΩ(θ)" },
      { h: "Bias and variance", p: "For squared error, expected test error splits into bias², variance and irreducible noise. Very overparameterised models can show double descent: test error rises near the interpolation point, then falls again.", f: "E[(y − f̂)²] = bias² + variance + σ²" },
      { h: "Gradient boosting", p: "Trees are added one at a time, each fitted to the negative gradient of the loss. XGBoost and LightGBM add second-order information and regularisation, and remain strong baselines on tabular data.", f: "F_m(x) = F_{m−1}(x) + ν·h_m(x)" },
      { h: "Evaluation pitfalls", p: "Leakage is a common cause of inflated scores. Fit preprocessing on training folds only, split time series by time, and prefer precision-recall curves when positives are rare." },
      { h: "Feature engineering", p: "Useful features expose stable structure to a model. Encode categories deliberately, handle missing values explicitly, and transform skewed numeric values when the chosen model assumes a particular scale." },
      { h: "Cross-validation", p: "Cross-validation estimates performance by rotating held-out folds. Use stratified folds for class balance, grouped folds when examples share a source, and time-based folds for forecasting." },
      { h: "Calibration and explainability", p: "A classifier's probability should match observed frequency. Calibration curves and Brier score assess this, while permutation importance and SHAP describe which inputs move predictions." }
    ],
    exercises: [
      { q: "Which action most directly prevents preprocessing leakage?", options: ["Fit the scaler on the full dataset", "Fit the scaler on training folds only", "Remove the validation set"], answer: 1, explain: "Preprocessing parameters must be learned only from the training portion of each fold." },
      { q: "Which metric is often more informative for rare positives?", options: ["Accuracy", "Precision-recall AUC", "Training loss"], answer: 1, explain: "Precision-recall curves reveal performance on the minority class without being dominated by true negatives." },
      { q: "What does a regularisation term usually do?", options: ["Adds a penalty for complex parameters", "Creates extra training rows", "Makes labels more balanced"], answer: 0, explain: "Regularisation discourages large or complex parameter values and can improve generalisation." }
    ]
  },
  {
    slug: "generative-ai",
    title: "Generative AI",
    summary: "Transformers, diffusion, retrieval and alignment.",
    sections: [
      { h: "Self-attention", p: "Each token builds a query, key and value. Attention weights mix values by query-key similarity. Cost grows quadratically with sequence length, which motivates KV caching and FlashAttention.", f: "Attention(Q,K,V) = softmax(QKᵀ / √d_k) V" },
      { h: "Diffusion models", p: "Noise is added to data step by step, and a network learns to predict it. Sampling reverses the process. Latent diffusion runs in a compressed space to cut compute.", f: "L = E‖ε − ε_θ(√ᾱ_t x₀ + √(1−ᾱ_t) ε, t)‖²" },
      { h: "Retrieval-augmented generation", p: "Documents are chunked and embedded; the closest chunks to a query are added to the prompt. Hybrid search and reranking usually help. Measure retrieval quality separately from answer quality." },
      { h: "Tuning and alignment", p: "LoRA trains small low-rank updates to frozen weights. RLHF fits a reward model to human preferences, while DPO optimises directly on preference pairs.", f: "W' = W + (α/r)·BA" },
      { h: "Decoding and sampling", p: "Greedy decoding always chooses the most likely next token. Temperature changes probability sharpness, top-k restricts the candidate set, and nucleus sampling keeps the smallest set whose cumulative probability reaches a threshold." },
      { h: "Multimodal embeddings", p: "Vision-language encoders learn a shared space for images and text. Contrastive training pulls matched pairs together and pushes unrelated pairs apart, enabling retrieval and zero-shot classification." },
      { h: "Evaluation and safety", p: "Generation quality is multidimensional: evaluate factuality, relevance, instruction following, toxicity and latency. Adversarial prompts, red-team cases and grounded citations reveal failures that average benchmarks miss." }
    ],
    exercises: [
      { q: "What is the main role of a query in self-attention?", options: ["To encode the output vocabulary", "To select relevant keys and values", "To remove positional information"], answer: 1, explain: "A query is compared with keys to determine how much each value should contribute." },
      { q: "What does temperature control?", options: ["The number of retrieved documents", "The sharpness of the next-token distribution", "The size of the context window"], answer: 1, explain: "Lower temperature sharpens probabilities; higher temperature makes them more uniform." },
      { q: "Which metric belongs to retrieval quality?", options: ["Recall@k", "Perplexity", "Token count"], answer: 0, explain: "Recall@k measures whether relevant documents appear in the top-k retrieved results." }
    ]
  },
  {
    slug: "neural-networks",
    title: "Neural networks",
    summary: "Backpropagation, activations, normalisation and architectures.",
    sections: [
      { h: "Backpropagation", p: "The chain rule applied from the output layer backwards, reusing intermediate results so all gradients cost about as much as a few forward passes.", f: "δˡ = (Wˡ⁺¹)ᵀ δˡ⁺¹ ⊙ σ'(zˡ)" },
      { h: "Activations and initialisation", p: "ReLU and GELU reduce the vanishing gradients seen with sigmoid. He initialisation keeps signal variance stable in ReLU layers.", f: "Var(w) = 2 / n_in" },
      { h: "Normalisation and residuals", p: "Batch norm uses batch statistics; layer norm works per example and suits transformers. Residual connections give gradients a direct path through deep stacks.", f: "y = x + F(x)" },
      { h: "Optimisers", p: "AdamW keeps running estimates of gradient mean and variance and applies weight decay separately from the gradient step. Warmup followed by cosine decay is a common schedule." },
      { h: "Architectures", p: "CNNs share weights across space, RNNs across time, graph networks across edges, and transformers learn which positions to connect. Mixture-of-experts layers activate only some parameters per token." },
      { h: "Training stability", p: "Gradient clipping limits unstable update magnitudes, mixed precision reduces memory and improves throughput, and loss scaling preserves small gradients when using low-precision formats." },
      { h: "Scaling and parallelism", p: "Data parallelism replicates a model across workers, tensor parallelism splits individual operations, and pipeline parallelism splits layers. The best strategy depends on model size, bandwidth and accelerator topology." }
    ],
    exercises: [
      { q: "Why does backpropagation reuse intermediate values?", options: ["To make the model deterministic", "To compute gradients efficiently", "To increase the learning rate"], answer: 1, explain: "Saved forward-pass values let the chain rule calculate all parameter gradients without repeating the full computation." },
      { q: "Which normalisation works per example and suits transformers?", options: ["Batch normalisation", "Layer normalisation", "Dropout"], answer: 1, explain: "Layer normalisation computes statistics across a single example's features." },
      { q: "What is the main benefit of a residual connection?", options: ["It removes all nonlinearities", "It gives gradients a direct path through deep layers", "It automatically tunes the learning rate"], answer: 1, explain: "The identity path helps gradients flow through deep networks and makes optimisation easier." }
    ]
  }
];
