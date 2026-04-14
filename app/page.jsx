import ArchitectureStepper from './components/architecture-stepper'
import ContextWindowSimulator from './components/context-window-simulator'
import CorpusChunking from './components/corpus-chunking'
import GraphLayer from './components/graph-layer'
import HeroDiagram from './components/hero-diagram'
import RetrievalModes from './components/retrieval-modes'
import SectionNav from './components/section-nav'
import {
  clusterLlmCards,
  embeddingCards,
  graphFacts,
  hallucinationCards,
  ragEvolutionCards,
  references,
  sectionLinks,
} from './content'

function ReferenceBlock({ entries }) {
  if (!entries?.length) return null

  return (
    <footer
      className={`reference-block ${entries.length > 2 ? 'reference-block-split' : ''}`}
      aria-label="References"
    >
      <p className="reference-label">References</p>
      <ul className="reference-list">
        {entries.map((entry) => (
          <li key={entry}>{entry}</li>
        ))}
      </ul>
    </footer>
  )
}

export default function Page() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <SectionNav items={sectionLinks} />

      <main id="main" className="slides">
        <section id="top" className="slide slide-hero">
          <div className="slide-shell hero-layout">
            <div className="hero-copy">
              <p className="eyebrow">Custom Westbury Deployment</p>
              <h1>How our custom LightRAG system turns papers into a living knowledge map</h1>
              <p className="site-lead">
                This presentation explains why retrieval is necessary, how the Westbury corpus is
                processed, and how the current query stack is split between Alliance HPC
                preprocessing and a home-PC runtime service.
              </p>

              <div className="chip-row" aria-label="Presentation highlights">
                <span className="chip chip-user">Hallucination</span>
                <span className="chip chip-sync">Context windows</span>
                <span className="chip chip-hpc">HPC preprocessing</span>
                <span className="chip chip-pc">Runtime retrieval</span>
              </div>
            </div>

            <HeroDiagram />

            <div className="primer-grid primer-grid-hero">
              <article className="content-card">
                <h3>Motivation</h3>
                <p>Language models still produce unsupported answers when evidence is missing.</p>
              </article>
              <article className="content-card">
                <h3>Representation</h3>
                <p>The system stores chunks, vectors, entities, relations, and a graph that reconnects them.</p>
              </article>
              <article className="content-card">
                <h3>Deployment</h3>
                <p>Corpus construction runs on HPCs; live query-time retrieval runs on a home PC.</p>
              </article>
            </div>
          </div>
        </section>

        <section id="hallucinations" className="slide">
          <div className="slide-shell">
            <div className="section-heading">
              <p className="eyebrow">1. Hallucination and External Evidence</p>
              <h2>Language models still produce unsupported answers when evidence is missing</h2>
              <p>
                Retrieval is a response to this failure mode. If the model does not reliably have
                the answer, the system needs a way to fetch the relevant evidence rather than
                relying on parametric memory alone.
              </p>
            </div>

            <div className="detail-grid">
              {hallucinationCards.map((card) => (
                <article key={card.title} className="content-card">
                  <h3>{card.title}</h3>
                  <p>{card.body}</p>
                </article>
              ))}
            </div>

            <p className="closing-note">
              In practice, the system addresses hallucination by supplying external evidence instead
              of asking the model to infer unsupported facts from memory.
            </p>

            <ReferenceBlock entries={references.hallucinations} />
          </div>
        </section>

        <section id="context-window" className="slide">
          <div className="slide-shell">
            <div className="section-heading">
              <p className="eyebrow">2. Context-Window Limits</p>
              <h2>A context window cannot hold an entire literature archive</h2>
              <p>
                Every model has a finite context window. System instructions, chat history, the
                question, and background documents all compete for the same token budget.
              </p>
            </div>

            <ContextWindowSimulator />
          </div>
        </section>

        <section id="rag-evolution" className="slide">
          <div className="slide-shell">
            <div className="section-heading">
              <p className="eyebrow">3. Retrieval-Augmented Generation</p>
              <h2>RAG combines retrieval with generation instead of relying on model memory alone</h2>
              <p>
                Classical information retrieval found documents. RAG adds generation on top of
                retrieval, and current systems often combine lexical search, dense retrieval,
                reranking, graph-based retrieval, and agentic orchestration.
              </p>
            </div>

            <div className="flow-grid">
              {ragEvolutionCards.map((card) => (
                <article key={card.title} className="content-card">
                  <h3>{card.title}</h3>
                  <p>{card.body}</p>
                </article>
              ))}
            </div>

            <p className="closing-note">
              RAG is therefore better understood as a family of retrieval strategies than as a
              single fixed architecture.
            </p>

            <ReferenceBlock entries={references.ragEvolution} />
          </div>
        </section>

        <section id="chunking" className="slide">
          <div className="slide-shell">
            <div className="section-heading">
              <p className="eyebrow">4. Document Chunking</p>
              <h2>The corpus must be segmented into retrieval units before it can be indexed</h2>
              <p>
                In this presentation the example corpus is Chris Westbury&apos;s archive: roughly
                1,400 academic papers and books. The chunking policy differs by document type.
              </p>
            </div>

            <CorpusChunking />

            <ReferenceBlock entries={references.chunking} />
          </div>
        </section>

        <section id="cluster-llm" className="slide">
          <div className="slide-shell">
            <div className="section-heading">
              <p className="eyebrow">5. Chunk Processing</p>
              <h2>HPC preprocessing adds context, keywords, entities, and relations to each chunk</h2>
              <p>
                The Westbury ingest path does more than split text. It contextualizes each chunk,
                extracts structured facts, and writes the graph and vector indices used later at
                query time.
              </p>
            </div>

            <div className="flow-grid">
              {clusterLlmCards.map((card) => (
                <article key={card.title} className="content-card">
                  <span className="step-badge step-badge-warm">{card.step}</span>
                  <h3>{card.title}</h3>
                  <p>{card.body}</p>
                </article>
              ))}
            </div>

            <p className="closing-note">
              Relation keywords become part of the relationship index, and analogous keywords
              extracted from the query later guide query-time retrieval.
            </p>

            <ReferenceBlock entries={references.chunkProcessing} />
          </div>
        </section>

        <section id="embedding-stack" className="slide">
          <div className="slide-shell">
            <div className="section-heading">
              <p className="eyebrow">6. Chunk Embedding</p>
              <h2>Embedding supports semantic retrieval, but the external agent receives a compressed answer</h2>
              <p>
                The external AI agent does not query the vector database directly. It asks the
                query service, and the query service returns a compressed answer after completing
                retrieval inside the Westbury stack.
              </p>
            </div>

            <div className="gateway-grid">
              <article className="content-card">
                <h3>Role of the embedding model</h3>
                <div className="embedding-card-stack">
                  {embeddingCards.map((card) => (
                    <div key={card.title} className="pc-stack-item">
                      <strong>{card.title}</strong>
                      <span>{card.body}</span>
                    </div>
                  ))}
                </div>
              </article>

              <article className="content-card gateway-flow">
                <h3>Why the returned answer is summarized</h3>
                <div className="gateway-strip">
                  <span className="path-node path-node-user">External AI agent</span>
                  <span className="path-arrow">→</span>
                  <span className="path-node path-node-user">MCP server</span>
                  <span className="path-arrow">→</span>
                  <span className="path-node path-node-sync">Query server</span>
                  <span className="path-arrow">→</span>
                  <span className="path-node path-node-hpc">Qdrant + graph</span>
                  <span className="path-arrow">→</span>
                  <span className="path-node path-node-pc">`gpt-5-mini` summary</span>
                </div>
                <p>
                  Inside the service, retrieval may gather enough evidence to consume a very large
                  context window. OpenAI&apos;s current model documentation lists a 400,000-token
                  context window for <code>gpt-5-mini</code>, so the service uses that space
                  internally and returns a much shorter distilled answer to the calling agent.
                </p>
                <p className="closing-note compact-note">
                  The external agent therefore receives a summary of the evidence rather than the
                  full evidence packet itself.
                </p>
              </article>
            </div>

            <ReferenceBlock entries={references.embedding} />
          </div>
        </section>

        <section id="graph-layer" className="slide">
          <div className="slide-shell">
            <div className="section-heading">
              <p className="eyebrow">7. Knowledge-Graph Retrieval</p>
              <h2>The knowledge graph reconnects entities, relations, and source chunks</h2>
              <p>
                In this system, the graph component is a LightRAG knowledge graph rather than a
                separately trained graph neural network.
              </p>
            </div>

            <div className="pc-grid graph-slide-grid">
              <GraphLayer />

              <article className="content-card graph-facts-card">
                <h3>How it works with vector search</h3>
                <div className="graph-fact-grid">
                  {graphFacts.map((fact) => (
                    <div key={fact.label} className="pc-stack-item">
                      <strong>{fact.label}</strong>
                      <span>{fact.body}</span>
                    </div>
                  ))}
                </div>
              </article>
            </div>

            <ReferenceBlock entries={references.graph} />
          </div>
        </section>

        <section id="retrieval" className="slide">
          <div className="slide-shell">
            <div className="section-heading">
              <p className="eyebrow">8. Query-Time Retrieval Modes</p>
              <h2>Query mode determines which stores are searched and how evidence is merged</h2>
              <p>
                Before the system searches, a lightweight query-analysis step extracts low-level and
                high-level keywords. Those cues determine whether retrieval should act like entity
                lookup, theme search, raw chunk search, or some combination of all three.
              </p>
            </div>

            <RetrievalModes />

            <ReferenceBlock entries={references.retrieval} />
          </div>
        </section>

        <section id="hardware" className="slide">
          <div className="slide-shell">
            <div className="section-heading">
              <p className="eyebrow">9. Current System Architecture</p>
              <h2>The current deployment is split between Alliance HPCs and a home PC</h2>
              <p>
                Build-time chunking, contextualization, extraction, and bulk index creation happen
                on the HPC side. Live query embedding and graph-guided retrieval happen on the
                gaming PC, and remote agents reach that PC through a thin MCP server over HTTP.
              </p>
            </div>

            <ArchitectureStepper />

            <ReferenceBlock entries={references.hardware} />
          </div>
        </section>
      </main>
    </>
  )
}
