'use client'

import { useState } from 'react'

const architectureSteps = {
  build: {
    title: 'Alliance HPC preprocessing',
    description:
      'Alliance cluster jobs handle the batch preprocessing phase before live querying begins.',
    cards: ['build'],
    items: ['chunking', 'extraction', 'build-storage'],
  },
  sync: {
    title: 'Storage transfer',
    description:
      'Once the graph, chunk caches, and vector data exist, the storage snapshot is moved to the home PC so the live service can load it without rerunning the full build.',
    cards: ['sync'],
    items: ['graphml', 'vectors', 'sync-storage'],
  },
  query: {
    title: 'Home-PC query service',
    description:
      'The home PC keeps the live query stack resident: question embeddings on the GPU, graph-guided retrieval in RAM, and final answer synthesis with gpt-5-mini.',
    cards: ['query'],
    items: ['query-server', 'octen', 'answer', 'cpu'],
  },
}

export default function ArchitectureStepper() {
  const [step, setStep] = useState('build')
  const current = architectureSteps[step]

  return (
    <div className="interactive-panel">
      <div className="button-row" role="group" aria-label="Architecture walkthrough">
        {Object.entries(architectureSteps).map(([key, value]) => (
          <button
            key={key}
            type="button"
            className={key === step ? 'is-active' : ''}
            onClick={() => setStep(key)}
            aria-pressed={key === step}
          >
            {value.title}
          </button>
        ))}
      </div>

      <div className="interactive-copy" aria-live="polite">
        <h3>{current.title}</h3>
        <p>{current.description}</p>
      </div>

      <div className="lane-grid">
        <article className={`lane-card ${current.cards.includes('build') ? 'is-emphasized' : ''}`}>
          <p className="lane-tag lane-tag-hpc">HPC lane</p>
          <h3>Batch corpus construction</h3>
          <ul className="lane-list">
            <li className={current.items.includes('chunking') ? 'is-active' : ''}>
              Structure-aware chunking and contextualization run in batch.
            </li>
            <li className={current.items.includes('extraction') ? 'is-active' : ''}>
              Multiple vLLM endpoints extract entities, relations, and keywords.
            </li>
            <li className={current.items.includes('build-storage') ? 'is-active' : ''}>
              LightRAG writes chunk stores, graph data, and build-time vectors.
            </li>
          </ul>
        </article>

        <article className={`lane-card lane-card-sync ${current.cards.includes('sync') ? 'is-emphasized' : ''}`}>
          <p className="lane-tag lane-tag-sync">Storage handoff</p>
          <h3>Artifact transfer</h3>
          <ul className="lane-list">
            <li className={current.items.includes('graphml') ? 'is-active' : ''}>
              GraphML, KV stores, and chunk caches are preserved.
            </li>
            <li className={current.items.includes('vectors') ? 'is-active' : ''}>
              Qdrant collections can be rebuilt or migrated if needed.
            </li>
            <li className={current.items.includes('sync-storage') ? 'is-active' : ''}>
              A storage snapshot is copied to the home PC.
            </li>
          </ul>
        </article>

        <article className={`lane-card ${current.cards.includes('query') ? 'is-emphasized' : ''}`}>
          <p className="lane-tag lane-tag-pc">Gaming-PC lane</p>
          <h3>Live query service</h3>
          <ul className="lane-list">
            <li className={current.items.includes('query-server') ? 'is-active' : ''}>
              `query_server.py` and Qdrant serve the live stack on `8001` and `6333`.
            </li>
            <li className={current.items.includes('octen') ? 'is-active' : ''}>
              A 4070 Ti with 12 GB VRAM handles live Octen embeddings on `8000`.
            </li>
            <li className={current.items.includes('cpu') ? 'is-active' : ''}>
              CPU-side RAM (~36 GB) holds the live graph layer and retrieval state.
            </li>
            <li className={current.items.includes('answer') ? 'is-active' : ''}>
              `gpt-5-mini` writes the answer returned through MCP over HTTP.
            </li>
          </ul>
        </article>
      </div>
    </div>
  )
}
