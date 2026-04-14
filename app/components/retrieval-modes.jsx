'use client'

import { useState } from 'react'

const retrievalModes = {
  naive: {
    title: 'Naive mode',
    description:
      'Search raw chunk vectors directly, skip graph reasoning, then synthesize an answer from the retrieved text.',
    activeStores: ['chunks', 'sources', 'llm'],
    facts: {
      best: 'Fast, plain chunk retrieval.',
      searches: 'Direct chunk vectors only.',
      tradeoff: 'Cheaper, but it ignores graph-guided evidence recovery.',
      keywords: 'Uses the full question embedding directly.',
    },
  },
  local: {
    title: 'Local mode',
    description:
      'Start from specific entities or details, search entity vectors, then use the graph to pull back the chunks that mentioned those concepts.',
    activeStores: ['entities', 'graph', 'sources', 'llm'],
    facts: {
      best: 'Specific entities, papers, authors, or concepts.',
      searches: '`entities_vdb` plus graph-linked chunks.',
      tradeoff: 'Sharper for detail questions, but less suited to broad cross-paper themes.',
      keywords: 'Driven by low-level query keywords.',
    },
  },
  global: {
    title: 'Global mode',
    description:
      'Start from broader themes and relation descriptions, then use the graph to find the chunks that support those wider patterns.',
    activeStores: ['relationships', 'graph', 'sources', 'llm'],
    facts: {
      best: 'Themes, trends, and broad synthesis questions.',
      searches: '`relationships_vdb` plus graph-linked chunks.',
      tradeoff: 'Good thematic reach, but less targeted when the question is highly specific.',
      keywords: 'Driven by high-level query keywords.',
    },
  },
  hybrid: {
    title: 'Hybrid mode',
    description:
      'Combine entity-centric and relation-centric retrieval, merge the results, then recover the supporting chunks through the graph.',
    activeStores: ['entities', 'relationships', 'graph', 'sources', 'llm'],
    facts: {
      best: 'Most everyday research questions.',
      searches: '`entities_vdb` and `relationships_vdb`, then the graph.',
      tradeoff: 'More work than local or naive, but usually better balanced.',
      keywords: 'Uses both low-level and high-level query keywords.',
    },
  },
  mix: {
    title: 'Mix mode',
    description:
      'Use hybrid graph retrieval plus direct chunk-vector retrieval, so the final context includes both graph-guided and raw text evidence.',
    activeStores: ['entities', 'relationships', 'chunks', 'graph', 'sources', 'llm'],
    facts: {
      best: 'Maximum retrieval coverage.',
      searches: 'Entity, relation, and chunk vectors together.',
      tradeoff: 'Most expensive mode, but it can surface complementary evidence.',
      keywords: 'Uses both keyword families plus direct chunk search.',
    },
  },
}

const storeLabels = {
  entities: {
    title: 'entities_vdb',
    body: 'Entity descriptions embedded for concept-centric local search.',
  },
  relationships: {
    title: 'relationships_vdb',
    body: 'Relation descriptions embedded for broader thematic search.',
  },
  chunks: {
    title: 'chunks_vdb',
    body: 'Chunk embeddings for direct raw-text retrieval.',
  },
  graph: {
    title: 'Knowledge graph',
    body: 'Nodes and edges that connect concepts back to source evidence.',
  },
  sources: {
    title: 'Source chunks',
    body: 'The passages assembled into the final answer context.',
  },
  llm: {
    title: 'Answer model',
    body: '`gpt-5-mini` writes the final response from the assembled context.',
  },
}

export default function RetrievalModes() {
  const [mode, setMode] = useState('hybrid')
  const current = retrievalModes[mode]

  return (
    <div className="interactive-panel">
      <div className="button-row" role="group" aria-label="Retrieval modes">
        {Object.keys(retrievalModes).map((key) => (
          <button
            key={key}
            type="button"
            className={key === mode ? 'is-active' : ''}
            onClick={() => setMode(key)}
            aria-pressed={key === mode}
          >
            {key}
          </button>
        ))}
      </div>

      <div className="interactive-copy" aria-live="polite">
        <h3>{current.title}</h3>
        <p>{current.description}</p>
      </div>

      <div className="keyword-strip">
        <span className="keyword-chip keyword-chip-high">High-level keywords → themes</span>
        <span className="keyword-chip keyword-chip-low">Low-level keywords → entities</span>
        <span className="keyword-chip keyword-chip-mode">{current.facts.keywords}</span>
      </div>

      <div className="store-grid">
        {Object.entries(storeLabels).map(([key, value]) => (
          <article
            key={key}
            className={`store-card ${current.activeStores.includes(key) ? 'is-active' : ''}`}
          >
            <h3>{value.title}</h3>
            <p>{value.body}</p>
          </article>
        ))}
      </div>

      <dl className="mode-facts">
        <div>
          <dt>Best for</dt>
          <dd>{current.facts.best}</dd>
        </div>
        <div>
          <dt>Searches</dt>
          <dd>{current.facts.searches}</dd>
        </div>
        <div>
          <dt>Tradeoff</dt>
          <dd>{current.facts.tradeoff}</dd>
        </div>
      </dl>
    </div>
  )
}
