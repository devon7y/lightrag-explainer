export default function HeroDiagram() {
  return (
    <div className="hero-diagram content-card" aria-hidden="true">
      <svg viewBox="0 0 760 520" role="img">
        <title>Overview diagram of the custom LightRAG system</title>
        <defs>
          <linearGradient id="heroGlow" x1="0%" x2="100%">
            <stop offset="0%" stopColor="#0d1b2a" />
            <stop offset="50%" stopColor="#102033" />
            <stop offset="100%" stopColor="#151f2d" />
          </linearGradient>
          <marker
            id="arrow"
            viewBox="0 0 10 10"
            refX="6"
            refY="5"
            markerWidth="7"
            markerHeight="7"
            orient="auto-start-reverse"
          >
            <path d="M 0 0 L 10 5 L 0 10 z" fill="#dfe8ff" />
          </marker>
        </defs>
        <rect x="18" y="18" width="724" height="484" rx="28" fill="url(#heroGlow)" />
        <rect x="54" y="82" width="160" height="114" rx="24" className="svg-node svg-paper" />
        <text x="134" y="120" className="svg-label">
          Paper PDFs
        </text>
        <text x="134" y="150" className="svg-sub">
          Abstracts, methods,
        </text>
        <text x="134" y="174" className="svg-sub">
          results, captions
        </text>

        <rect x="288" y="54" width="190" height="132" rx="26" className="svg-node svg-hpc" />
        <text x="383" y="98" className="svg-label">
          HPC build phase
        </text>
        <text x="383" y="126" className="svg-sub">
          Scientific chunking
        </text>
        <text x="383" y="150" className="svg-sub">
          Contextualization
        </text>
        <text x="383" y="174" className="svg-sub">
          Entity + relation extraction
        </text>

        <rect x="282" y="248" width="202" height="124" rx="26" className="svg-node svg-graph" />
        <text x="383" y="288" className="svg-label">
          LightRAG artifacts
        </text>
        <text x="383" y="316" className="svg-sub">
          Knowledge graph
        </text>
        <text x="383" y="340" className="svg-sub">
          Chunk store + vector stores
        </text>

        <rect x="548" y="196" width="150" height="90" rx="24" className="svg-node svg-sync" />
        <text x="623" y="232" className="svg-label">
          Sync
        </text>
        <text x="623" y="258" className="svg-sub">
          Move storage to PC
        </text>

        <rect x="522" y="330" width="188" height="122" rx="26" className="svg-node svg-pc" />
        <text x="616" y="370" className="svg-label">
          Gaming PC
        </text>
        <text x="616" y="398" className="svg-sub">
          Qdrant + local Octen
        </text>
        <text x="616" y="422" className="svg-sub">
          Live LightRAG query server
        </text>

        <rect x="54" y="300" width="168" height="104" rx="24" className="svg-node svg-user" />
        <text x="138" y="338" className="svg-label">
          Remote user
        </text>
        <text x="138" y="366" className="svg-sub">
          MCP client over
        </text>
        <text x="138" y="390" className="svg-sub">
          Tailscale
        </text>

        <line x1="214" y1="139" x2="288" y2="120" className="svg-line" />
        <line x1="383" y1="186" x2="383" y2="248" className="svg-line" />
        <line x1="484" y1="298" x2="548" y2="242" className="svg-line" />
        <line x1="622" y1="286" x2="618" y2="330" className="svg-line" />
        <line x1="222" y1="352" x2="522" y2="392" className="svg-line svg-line-dashed" />
      </svg>
      <p className="diagram-caption">
        The build phase and the live query phase are intentionally separated. Heavy corpus
        construction happens in batch on HPC nodes; fast day-to-day querying happens on the PC.
      </p>
    </div>
  )
}
