'use client'

import { useMemo, useState } from 'react'

const windowPresets = [
  { id: '32k', label: '32k chat', value: 32000 },
  { id: '128k', label: '128k chat', value: 128000 },
  { id: '400k', label: '400k `gpt-5-mini`', value: 400000 },
]

const CHAT_OVERHEAD = 4200
const RETRIEVED_CHUNKS = 8
const TOKENS_PER_RETRIEVED_CHUNK = 800

function formatTokens(value) {
  return value.toLocaleString()
}

export default function ContextWindowSimulator() {
  const [docs, setDocs] = useState(12)
  const [tokensPerDoc, setTokensPerDoc] = useState(9000)
  const [windowId, setWindowId] = useState('128k')

  const preset = windowPresets.find((item) => item.id === windowId) ?? windowPresets[1]

  const data = useMemo(() => {
    const libraryTokens = docs * tokensPerDoc
    const totalTokens = CHAT_OVERHEAD + libraryTokens
    const usage = Math.min(totalTokens / preset.value, 1)
    const overflow = Math.max(totalTokens - preset.value, 0)
    const retrievedTokens = CHAT_OVERHEAD + RETRIEVED_CHUNKS * TOKENS_PER_RETRIEVED_CHUNK
    const docsThatFit = Math.max(Math.floor((preset.value - CHAT_OVERHEAD) / tokensPerDoc), 0)

    return {
      libraryTokens,
      totalTokens,
      usage,
      overflow,
      retrievedTokens,
      docsThatFit,
    }
  }, [docs, tokensPerDoc, preset.value])

  return (
    <div className="interactive-panel context-sim">
      <div className="simulator-layout">
        <div className="slider-stack">
          <div className="preset-row" role="group" aria-label="Model context window presets">
            {windowPresets.map((item) => (
              <button
                key={item.id}
                type="button"
                className={item.id === preset.id ? 'is-active' : ''}
                onClick={() => setWindowId(item.id)}
                aria-pressed={item.id === preset.id}
              >
                {item.label}
              </button>
            ))}
          </div>

          <label className="range-control">
            <span>Documents dropped into the chat</span>
            <strong>{docs}</strong>
            <input
              type="range"
              min="1"
              max="40"
              step="1"
              value={docs}
              onChange={(event) => setDocs(Number(event.target.value))}
            />
          </label>

          <label className="range-control">
            <span>Average tokens per document</span>
            <strong>{formatTokens(tokensPerDoc)}</strong>
            <input
              type="range"
              min="1000"
              max="20000"
              step="500"
              value={tokensPerDoc}
              onChange={(event) => setTokensPerDoc(Number(event.target.value))}
            />
          </label>

          <div className="window-metrics">
            <article className="content-card">
              <h3>Chat overhead</h3>
              <p>System prompt, instructions, history, and the user question already consume about {formatTokens(CHAT_OVERHEAD)} tokens.</p>
            </article>
            <article className="content-card">
              <h3>How many whole docs fit?</h3>
              <p>At this size, only about {data.docsThatFit} full documents fit before the window fills.</p>
            </article>
          </div>
        </div>

        <div className="window-board content-card">
          <h3>Simulated chat context usage</h3>
          <div className="window-bar" aria-hidden="true">
            <div className="window-segment window-segment-fixed" style={{ width: `${Math.min(CHAT_OVERHEAD / preset.value, 1) * 100}%` }} />
            <div className="window-segment window-segment-library" style={{ width: `${Math.max(data.usage - Math.min(CHAT_OVERHEAD / preset.value, 1), 0) * 100}%` }} />
            {data.overflow > 0 ? (
              <div className="window-segment window-segment-overflow" style={{ width: `${Math.min(data.overflow / preset.value, 0.32) * 100}%` }} />
            ) : null}
          </div>
          <dl className="sim-math">
            <div>
              <dt>Window size</dt>
              <dd>{formatTokens(preset.value)} tokens</dd>
            </div>
            <div>
              <dt>Total if pasted raw</dt>
              <dd>{formatTokens(data.totalTokens)} tokens</dd>
            </div>
            <div>
              <dt>Overflow</dt>
              <dd>{data.overflow > 0 ? `${formatTokens(data.overflow)} tokens` : 'None'}</dd>
            </div>
          </dl>

          <div className="comparison-note">
            <h3>What RAG does instead</h3>
            <p>
              Instead of pasting the whole library, retrieve only the relevant evidence. Eight
              retrieved chunks at 800 tokens each plus chat overhead is about{' '}
              {formatTokens(data.retrievedTokens)} tokens.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
