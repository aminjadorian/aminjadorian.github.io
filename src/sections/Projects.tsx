type Project = {
  id: string
  title: string
  description: string
  technologies: string[]
  preview: "copilot" | "trade" | "bunker"
  githubUrl: string
}

const GITHUB_PROFILE_URL = "https://github.com/YOUR_GITHUB_USERNAME"

const projects: Project[] = [
  {
    id: "enterprise-support-copilot",
    title: "Enterprise Support Copilot",
    description:
      "RAG-powered support assistant for incident triage, escalation, and customer conversation analysis.",
    technologies: [".NET 10", "RAG", "SQL Server"],
    preview: "copilot",
    githubUrl: GITHUB_PROFILE_URL,
  },
  {
    id: "trade-intelligence-platform",
    title: "Trade Intelligence Platform",
    description:
      "AI code analysis and trade insights for global markets.",
    technologies: [".NET 10", "PostgreSQL", "AI"],
    preview: "trade",
    githubUrl: GITHUB_PROFILE_URL,
  },
  {
    id: "bunker-survival-game",
    title: "Bunker Survival Game",
    description:
      "2D strategy game concept with bunker survival gameplay.",
    technologies: ["C#", "Unity", "Game Dev"],
    preview: "bunker",
    githubUrl: GITHUB_PROFILE_URL,
  },
]

function CopilotPreview() {
  return (
    <div className="project-preview project-preview-copilot" aria-hidden="true">
      <div className="copilot-sidebar">
        <span />
        <span />
        <span />
      </div>
      <div className="copilot-main">
        <div className="copilot-toolbar">
          <span />
          <span />
          <span />
        </div>
        <div className="copilot-grid">
          <span />
          <span />
          <span />
          <span />
        </div>
        <div className="copilot-table">
          <span />
          <span />
          <span />
        </div>
      </div>
    </div>
  )
}

function TradePreview() {
  return (
    <div className="project-preview project-preview-trade" aria-hidden="true">
      <div className="trade-sidebar">
        <span />
        <span />
        <span />
      </div>
      <div className="trade-main">
        <div className="trade-metrics">
          <span />
          <span />
          <span />
        </div>
        <div className="trade-chart">
          <span className="chart-line chart-line-a" />
          <span className="chart-line chart-line-b" />
        </div>
      </div>
    </div>
  )
}

function BunkerPreview() {
  return (
    <div className="project-preview project-preview-bunker" aria-hidden="true">
      <div className="bunker-map">
        <span className="bunker-road road-a" />
        <span className="bunker-road road-b" />
        <span className="bunker-building building-a" />
        <span className="bunker-building building-b" />
        <span className="bunker-building building-c" />
        <span className="bunker-marker" />
      </div>
    </div>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="projects-section">
      <div className="projects-container">
        <header className="projects-header">
          <div>
            <h2 className="projects-heading">
              Featured <span>Projects</span>
            </h2>
            <p className="projects-subtitle">
              Some of my recent and notable projects.
            </p>
          </div>

          <a
            className="projects-view-all"
            href={GITHUB_PROFILE_URL}
            target="_blank"
            rel="noreferrer"
          >
            View All Projects →
          </a>
        </header>

        <div className="projects-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.id}>
              {project.preview === "copilot" && <CopilotPreview />}
              {project.preview === "trade" && <TradePreview />}
              {project.preview === "bunker" && <BunkerPreview />}

              <div className="project-card-content">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>

                <div className="project-tags" aria-label="Technologies used">
                  {project.technologies.map((technology) => (
                    <span className="project-tag" key={technology}>
                      {technology}
                    </span>
                  ))}
                </div>

                <a
                  className="project-link"
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`View ${project.title} on GitHub`}
                >
                  View GitHub →
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
