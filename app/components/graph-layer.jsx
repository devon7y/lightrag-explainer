'use client'

import { useState } from 'react'

const stages = {
  build: {
    title: 'Graph construction',
    description:
      'During ingest, chunk-level entity and relation extraction is merged into shared nodes and edges. Repeated mentions collapse into one graph representation instead of remaining isolated inside separate chunks.',
    active: ['chunk', 'entity', 'relation', 'graph'],
  },
  traverse: {
    title: 'Graph traversal',
    description:
      'At query time, vector search proposes candidate entities or relations. The graph then expands outward to connected concepts instead of trusting a single vector hit.',
    active: ['query', 'entity', 'relation', 'graph'],
  },
  evidence: {
    title: 'Evidence recovery',
    description:
      'The graph stores source chunk IDs, so the system can move from concepts back to the original passages that mentioned them and pass those passages to the answer model.',
    active: ['graph', 'chunks', 'answer'],
  },
}

export default function GraphLayer() {
  const [stage, setStage] = useState('traverse')
  const current = stages[stage]

  return (
    <div className="interactive-panel graph-layer-panel">
      <div className="button-row" role="group" aria-label="Graph layer stages">
        {Object.entries(stages).map(([key, value]) => (
          <button
            key={key}
            type="button"
            className={key === stage ? 'is-active' : ''}
            onClick={() => setStage(key)}
            aria-pressed={key === stage}
          >
            {value.title}
          </button>
        ))}
      </div>

      <div className="interactive-copy">
        <h3>{current.title}</h3>
        <p>{current.description}</p>
      </div>

      <div className="graph-board content-card" aria-hidden="true">
        <div className={`graph-node graph-node-query ${current.active.includes('query') ? 'is-active' : ''}`}>Query</div>
        <div className={`graph-node graph-node-chunk ${current.active.includes('chunk') ? 'is-active' : ''}`}>Chunks</div>
        <div className={`graph-node graph-node-entity ${current.active.includes('entity') ? 'is-active' : ''}`}>Entities</div>
        <div className={`graph-node graph-node-relation ${current.active.includes('relation') ? 'is-active' : ''}`}>Relations</div>
        <div className={`graph-node graph-node-core ${current.active.includes('graph') ? 'is-active' : ''}`}>Knowledge graph</div>
        <div className={`graph-node graph-node-sources ${current.active.includes('chunks') ? 'is-active' : ''}`}>Source chunk IDs</div>
        <div className={`graph-node graph-node-answer ${current.active.includes('answer') ? 'is-active' : ''}`}>Answer context</div>
        <span className="graph-edge edge-a" />
        <span className="graph-edge edge-b" />
        <span className="graph-edge edge-c" />
        <span className="graph-edge edge-d" />
        <span className="graph-edge edge-e" />
      </div>
    </div>
  )
}
