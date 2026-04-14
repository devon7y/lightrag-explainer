'use client'

import { useState } from 'react'

const modes = {
  papers: {
    title: 'Journal articles and conference papers',
    summary:
      'For papers, the chunker follows scientific structure first and token budgets second.',
    researchSignal:
      'Recent chunking evaluations report that structure-aware splitting remains highly competitive for retrieval, especially when chunk boundaries respect paragraphs and sentences.',
    rules: [
      'Split priority: section → paragraph → sentence → hard token split.',
      'Detect major sections such as abstract, methods, results, discussion, references.',
      'Preserve paragraph boundaries and use sentence-aware overlap inside the same section.',
      'Isolate captions and remove references and acknowledgements by default.',
    ],
    params: [
      ['Target chunk size', '800 tokens'],
      ['Maximum chunk size', '1000 tokens'],
      ['Minimum chunk size before rebalancing', '300 tokens'],
      ['Overlap added from the previous chunk', '150 tokens'],
      ['Exclude references section', 'Yes'],
      ['Exclude acknowledgements section', 'Yes'],
    ],
    fragments: [
      { label: 'Abstract', tone: 'abstract' },
      { label: 'Introduction', tone: 'body' },
      { label: 'Methods', tone: 'body' },
      { label: 'Figure 1 caption', tone: 'caption' },
      { label: 'Results', tone: 'body' },
      { label: 'References', tone: 'refs' },
    ],
    chunks: [
      'Chunk 1: abstract',
      'Chunk 2: introduction',
      'Chunk 3: methods',
      'Chunk 4: caption',
      'Chunk 5: results',
    ],
  },
  books: {
    title: 'Books and monographs',
    summary:
      'For books, the system uses larger chunks so argumentative context survives across denser prose.',
    researchSignal:
      'The Westbury book chunker treats edited handbooks and monographs differently, but in both cases it uses larger windows than the paper chunker.',
    rules: [
      'Detect Part, Division, Chapter, §-sections, and Roman numeral sections.',
      'Treat handbook chapters as independent units before chunking inside them.',
      'Exclude front matter and back matter such as contents, bibliography, index, and contributor notes.',
      'Use larger overlaps so a line of argument can survive across chunk boundaries.',
    ],
    params: [
      ['Target chunk size', '1000 tokens'],
      ['Maximum chunk size', '1500 tokens'],
      ['Minimum chunk size before rebalancing', '250 tokens'],
      ['Overlap added from the previous chunk', '200 tokens'],
      ['Exclude front matter', 'Yes'],
      ['Exclude back matter', 'Yes'],
    ],
    fragments: [
      { label: 'Part II', tone: 'abstract' },
      { label: 'Chapter 6', tone: 'body' },
      { label: '§14 Argument', tone: 'body' },
      { label: '§15 Argument', tone: 'body' },
      { label: 'Appendix', tone: 'caption' },
      { label: 'Index', tone: 'refs' },
    ],
    chunks: [
      'Chunk 1: chapter opening argument',
      'Chunk 2: section development',
      'Chunk 3: longer argumentative span',
      'Chunk 4: next section with overlap',
    ],
  },
}

export default function CorpusChunking() {
  const [mode, setMode] = useState('papers')
  const current = modes[mode]

  return (
    <div className="interactive-panel chunking-showcase">
      <div className="button-row" role="group" aria-label="Corpus chunking mode">
        {Object.entries(modes).map(([key, value]) => (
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

      <div className="interactive-copy">
        <h3>{current.title}</h3>
        <p>{current.summary}</p>
        <p className="token-note">
          All size values shown here are token counts, not word counts.
        </p>
      </div>

      <div className="chunking-layout">
        <article className="content-card">
          <h3>Structure model</h3>
          <div className="paper-strip">
            {current.fragments.map((item) => (
              <span
                key={item.label}
                className={`paper-fragment paper-fragment-${item.tone}`}
              >
                {item.label}
              </span>
            ))}
          </div>
          <div className="output-pill-grid">
            {current.chunks.map((chunk) => (
              <span key={chunk} className="output-pill">
                {chunk}
              </span>
            ))}
          </div>
        </article>

        <article className="content-card">
          <h3>Westbury configuration</h3>
          <div className="parameter-grid">
            {current.params.map(([label, value]) => (
              <div key={label} className="param-card">
                <span>{label}</span>
                <strong>{value}</strong>
              </div>
            ))}
          </div>

          <div className="research-callout">
            <h3>Why this design</h3>
            <p>{current.researchSignal}</p>
          </div>

          <ul className="bullet-list">
            {current.rules.map((rule) => (
              <li key={rule}>{rule}</li>
            ))}
          </ul>
        </article>
      </div>
    </div>
  )
}
