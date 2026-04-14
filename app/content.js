export const sectionLinks = [
  { id: 'hallucinations', label: 'Hallucination' },
  { id: 'context-window', label: 'Context Window' },
  { id: 'rag-evolution', label: 'RAG' },
  { id: 'chunking', label: 'Chunking' },
  { id: 'cluster-llm', label: 'Processing' },
  { id: 'embedding-stack', label: 'Embedding' },
  { id: 'graph-layer', label: 'Graph' },
  { id: 'retrieval', label: 'Retrieval' },
  { id: 'hardware', label: 'Architecture' },
]

export const hallucinationCards = [
  {
    title: 'Training rewards guessing under uncertainty',
    body: 'OpenAI’s analysis argues that standard evaluation schemes reward a correct guess more than an explicit statement of uncertainty, so models are pushed toward answering even when evidence is incomplete.',
  },
  {
    title: 'Some facts are weakly represented in parametric memory',
    body: 'Next-token prediction learns broad statistical regularities well, but arbitrary or low-frequency facts are harder to recover reliably from parameters alone.',
  },
  {
    title: 'Hallucination has measurable internal correlates',
    body: 'The H-Neurons paper reports that fewer than 0.1% of neurons can predict hallucination tendencies and links them to over-compliance patterns that appear during pretraining.',
  },
]

export const ragEvolutionCards = [
  {
    title: '1. Lexical retrieval',
    body: 'Classical retrieval relied on exact-term matching, including TF-IDF and BM25. These methods remain useful when specific terminology matters.',
  },
  {
    title: '2. Dense retrieval',
    body: 'Embedding models made semantic search practical, allowing systems to retrieve by approximate meaning rather than exact wording alone.',
  },
  {
    title: '3. Hybrid RAG',
    body: 'Modern RAG systems often combine lexical retrieval, semantic retrieval, reranking, and answer synthesis within the same pipeline.',
  },
  {
    title: '4. Graph and agentic systems',
    body: 'Recent systems add graph-based retrieval, memory layers, evaluation tools, and multi-step agents. RAGHub is a useful catalogue of that broader design space.',
  },
]

export const clusterLlmCards = [
  {
    step: 'A',
    title: 'Chunk contextualization',
    body: 'Following Anthropic’s contextual retrieval idea, each chunk receives a short document-aware preface before embedding. In the current Westbury v2 pipeline, the whole-document context passed into this step is capped at 120,000 tokens.',
  },
  {
    step: 'B',
    title: 'Entity extraction',
    body: 'A structured extraction prompt asks the LLM to return normalized entity names, entity types, and short descriptions for the current chunk.',
  },
  {
    step: 'C',
    title: 'Relation and keyword extraction',
    body: 'The same pass proposes binary relation edges, short relation descriptions, and keywords. Those keywords later support relation-centric retrieval and query analysis.',
  },
  {
    step: 'D',
    title: 'Merge and cache records',
    body: 'Repeated mentions are merged into shared graph records. LLM caching, retry/failover, endpoint validation, and resume-aware ingest make long HPC runs practical.',
  },
]

export const embeddingCards = [
  {
    title: 'Octen embedding',
    body: 'Octen-Embedding-8B-INT8 maps chunks, entities, relations, and live user questions into 4096-dimensional semantic vectors.',
  },
  {
    title: 'Evidence assembly',
    body: 'The query server embeds the question, retrieves evidence through Qdrant and the knowledge graph, and assembles a much larger evidence packet than an external agent should carry directly.',
  },
  {
    title: 'Answer compression',
    body: 'Instead of returning every retrieved chunk to the calling agent, the service has `gpt-5-mini` read that evidence and return a compressed answer, which preserves the calling agent’s own context window.',
  },
]

export const graphFacts = [
  {
    label: 'Construction',
    body: 'Chunk-level entity and relation extraction is merged into shared nodes and edges. Each edge stores descriptions, keywords, weights, and source chunk IDs.',
  },
  {
    label: 'Vector stage',
    body: 'Vector search first proposes candidate entities, relations, or chunks that are semantically close to the question.',
  },
  {
    label: 'Graph stage',
    body: 'The graph reconnects those candidates to neighboring concepts and to the original chunk IDs that supplied the evidence.',
  },
]

export const references = {
  hallucinations: [
    'OpenAI. (2025, September 5). Why language models hallucinate. https://openai.com/index/why-language-models-hallucinate/',
    'Gao, C., Chen, H., Xiao, C., Chen, Z., Liu, Z., & Sun, M. (2025). H-Neurons: On the existence, impact, and origin of hallucination-associated neurons in LLMs. arXiv. https://doi.org/10.48550/arXiv.2512.01797',
  ],
  ragEvolution: [
    'Lewis, P., Perez, E., Piktus, A., Petroni, F., Karpukhin, V., Goyal, N., Küttler, H., Lewis, M., Yih, W.-t., Rocktäschel, T., Riedel, S., & Kiela, D. (2020). Retrieval-augmented generation for knowledge-intensive NLP tasks. arXiv. https://doi.org/10.48550/arXiv.2005.11401',
    'Jang, A. (n.d.). RAGHub: A directory of tools for retrieval-augmented generation (RAG) [GitHub repository]. GitHub. https://github.com/Andrew-Jang/RAGHub',
  ],
  chunking: [
    'Zhou, Y., Wang, S., Koopman, B., & Zuccon, G. (2026). Beyond chunk-then-embed: A comprehensive taxonomy and evaluation of document chunking strategies for information retrieval. arXiv. https://doi.org/10.48550/arXiv.2602.16974',
    'Stäbler, M., Turnbull, S., Müller, T., Langdon, C., Marx-Gómez, J., & Köster, F. (2025). The impact of chunking strategies on domain-specific information retrieval in RAG systems. In 2025 IEEE International Conference on Omni-Layer Intelligent Systems (COINS) (pp. 1–6). IEEE. https://doi.org/10.1109/COINS65080.2025.11125724',
    'Westbury RAG project. (2026a). Westbury chunker and pipeline notes [Internal project documentation].',
    'Westbury RAG project. (2026b). book_chunker.py [Computer software].',
  ],
  chunkProcessing: [
    'Anthropic. (2024, September 19). Introducing contextual retrieval. https://www.anthropic.com/engineering/contextual-retrieval',
    'Westbury RAG project. (2026a). Westbury chunker and pipeline notes [Internal project documentation].',
  ],
  embedding: [
    'OpenAI. (n.d.). GPT-5 mini model. OpenAI API. https://platform.openai.com/docs/models/gpt-5-mini/',
    'Westbury RAG project. (2026c). Westbury RAG: Giving someone access via Tailscale [Internal project documentation].',
  ],
  graph: [
    'Westbury RAG project. (2026d). How LightRAG works [Internal project documentation].',
    'Westbury RAG project. (2026c). Westbury RAG: Giving someone access via Tailscale [Internal project documentation].',
  ],
  retrieval: [
    'Westbury RAG project. (2026d). How LightRAG works [Internal project documentation].',
  ],
  hardware: [
    'Westbury RAG project. (2026c). Westbury RAG: Giving someone access via Tailscale [Internal project documentation].',
  ],
}
