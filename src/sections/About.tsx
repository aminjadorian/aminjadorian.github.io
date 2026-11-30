export default function About() {
  return (
    <section id="about" className="about-section">
      <div className="about-grid">
        <div className="about-content">
          <h2 className="about-heading">
            About <span className="highlight">Me</span>
          </h2>
          <p className="about-description">
            I'm a Senior Software Engineer based in Yerevan, Armenia, specializing
            in backend architecture, distributed systems, and AI engineering. I
            build scalable software and work across modern AI technologies,
            including retrieval-augmented generation and MCP.
          </p>
          <a className="btn-primary" href="#contact">Get in touch</a>
        </div>
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-value">Backend</div>
            <div className="stat-label">Architecture</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">Distributed</div>
            <div className="stat-label">Systems</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">AI</div>
            <div className="stat-label">RAG / MCP</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">Yerevan</div>
            <div className="stat-label">Armenia</div>
          </div>
        </div>
      </div>
    </section>
  )
}
