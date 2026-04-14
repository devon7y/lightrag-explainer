'use client'

import { useState } from 'react'

const chunkerModes = {
  naive: {
    title: 'Naive token chunking',
    description:
      'This is easier to implement, but boundaries often cut across sections, captions, and references. The result is cheaper structure and noisier evidence.',
    points: [
      'Boundaries are cheap to compute, but they ignore scientific structure.',
      'Captions and references often get mixed into chunks that should be about prose.',
      'Good retrieval becomes harder because the chunk itself is less coherent.',
    ],
  },
  scientific: {
    title: 'Custom scientific chunker',
    description:
      'The custom chunker tries to preserve meaningful boundaries: sections first, then paragraphs, then sentences, while excluding low-value back matter when appropriate.',
    points: [
      'Section-aware splits reduce accidental mixing between abstract, methods, results, and references.',
      'Sentence-aware overlap stays useful without leaking across unrelated sections.',
      'Captions, page furniture, and acknowledgements are handled more deliberately, which improves downstream extraction quality.',
    ],
  },
}

export default function ChunkerComparison() {
  const [mode, setMode] = useState('naive')
  const current = chunkerModes[mode]

  return (
    <div className="interactive-panel">
      <div className="button-row" role="group" aria-label="Chunking comparison">
        {Object.entries(chunkerModes).map(([key, value]) => (
          <button
            key={key}
            type="button"
            className={key === mode ? 'is-active' : ''}
            onClick={() => setMode(key)}
            aria-pressed={key === mode}
          >
            {value.title}
          </button>
        ))}
      </div>

      <div className="interactive-copy" aria-live="polite">
        <h3>{current.title}</h3>
        <p>{current.description}</p>
      </div>

      <div className="comparison-grid">
        <article className="content-card">
          <h3>Sample paper excerpt</h3>
          <div className="paper-strip">
            <span className="paper-fragment paper-fragment-abstract">Abstract</span>
            <span className="paper-fragment paper-fragment-body">Introduction</span>
            <span className="paper-fragment paper-fragment-caption">Figure 1 caption</span>
            <span className="paper-fragment paper-fragment-body">Methods</span>
            <span className="paper-fragment paper-fragment-body">Results</span>
            <span className="paper-fragment paper-fragment-refs">References</span>
          </div>
        </article>

        <article className="content-card">
          <h3>Chunk view</h3>
          {mode === 'naive' ? (
            <div className="chunk-stack">
              <div className="chunk-card chunk-card-naive">
                <span className="chunk-label">Chunk 1</span>
                <p>Abstract plus start of introduction.</p>
              </div>
              <div className="chunk-card chunk-card-naive">
                <span className="chunk-label">Chunk 2</span>
                <p>Introduction, caption, and methods get mixed together.</p>
              </div>
              <div className="chunk-card chunk-card-naive">
                <span className="chunk-label">Chunk 3</span>
                <p>Results bleed into references.</p>
              </div>
            </div>
          ) : (
            <div className="chunk-stack">
              <div className="chunk-card chunk-card-scientific">
                <span className="chunk-label">Chunk 1</span>
                <p>Abstract stays intact.</p>
              </div>
              <div className="chunk-card chunk-card-scientific">
                <span className="chunk-label">Chunk 2</span>
                <p>Introduction stays with introduction.</p>
              </div>
              <div className="chunk-card chunk-card-scientific">
                <span className="chunk-label">Chunk 3</span>
                <p>Figure caption is isolated.</p>
              </div>
              <div className="chunk-card chunk-card-scientific">
                <span className="chunk-label">Chunk 4</span>
                <p>Methods and results stay section-aware; references can be excluded.</p>
              </div>
            </div>
          )}
        </article>
      </div>

      <ul className="bullet-list">
        {current.points.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>
    </div>
  )
}
