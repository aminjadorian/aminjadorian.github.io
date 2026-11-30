type SkillGroup = {
  id: string
  title: string
  skills: string[]
}

const skillGroups: SkillGroup[] = [
  {
    id: "backend",
    title: "Backend",
    skills: [
      "C#",
      ".NET 10",
      "ASP.NET Core",
      "Web API",
      "Minimal APIs",
      ".NET Framework 4.x",
      "EF Core",
      "Dapper",
      "Advanced Dependency Injection (Decorator, Strategy, Options patterns)",
    ],
  },
  {
    id: "architecture",
    title: "Architecture",
    skills: [
      "Onion / Clean Architecture",
      "Modular Monolith",
      "Vertical Slice",
      "Microservices",
      "Event-Driven Architecture",
      "DDD",
      "CQRS",
      "SOLID",
      "Design Patterns",
    ],
  },
  {
    id: "ai-engineering",
    title: "AI Engineering",
    skills: [
      "RAG",
      "LLM Integration",
      "Document Ingestion",
      "Structure-aware Chunking",
      "Embeddings",
      "Vector Search",
      "Hybrid Retrieval (BM25 + Dense, RRF)",
      "Reranking",
      "Grounded Generation",
      "Prompt Engineering",
      "Sampling Parameters",
    ],
  },
  {
    id: "ai-assisted-engineering",
    title: "AI-assisted Engineering",
    skills: [
      "AI Coding Agents",
      "Agent Workflows",
      "MCP-based Automation",
      "AI-assisted Code Review and Testing",
    ],
  },
  {
    id: "mcp",
    title: "MCP",
    skills: [
      "Custom MCP Servers in C#",
      "Tools",
      "Resources",
      "Prompts",
      "stdio transport",
      "Streamable HTTP transport",
    ],
  },
  {
    id: "data",
    title: "Data",
    skills: [
      "SQL Server (including Vector Search)",
      "PostgreSQL",
      "MongoDB",
      "Redis",
      "Multi-tenant Database Design",
      "Query Optimization",
      "Indexing",
      "Caching",
    ],
  },
  {
    id: "security",
    title: "Security",
    skills: [
      "JWT",
      "OAuth",
      "LDAPS",
      "Authentication",
      "Authorization",
      "Secure API Design",
      "Multi-tenant Data Isolation",
    ],
  },
  {
    id: "messaging",
    title: "Messaging",
    skills: [
      "RabbitMQ",
      "MassTransit",
      "Hangfire",
      "Saga",
      "Outbox",
      "Idempotency",
      "Retries",
      "Eventual Consistency",
    ],
  },
  {
    id: "cloud-quality",
    title: "Cloud & Quality",
    skills: [
      "Azure",
      "Docker",
      "GitLab CI",
      "GitHub Actions",
      "Linux",
      "xUnit",
      "Testcontainers",
      "Integration Testing",
      "BDD",
      "TDD",
      "OpenTelemetry",
      "Serilog",
      "Grafana",
      "Health Checks",
    ],
  },
  {
    id: "additional",
    title: "Additional",
    skills: ["Python", "FastAPI", "Node.js", "Angular", "React", "TypeScript"],
  },
]

export default function Skills() {
  return (
    <section id="skills" className="skills-section">
      <div className="skills-container">
        <header className="skills-header">
          <div className="skills-title-group">
            <p className="skills-eyebrow">Technical toolkit</p>
            <h2 className="skills-heading">
              Skills &amp; <span className="highlight">Expertise</span>
            </h2>
          </div>
          <div className="skills-summary">
            <p>
              Backend architecture, distributed systems, and AI engineering,
              supported by a broad production toolkit.
            </p>
            <div className="skills-stats" aria-label="Experience summary">
              <span><strong>9+</strong> years</span>
              <span><strong>{skillGroups.length}</strong> skill areas</span>
            </div>
          </div>
        </header>

        <div className="skill-groups">
          {skillGroups.map((group, index) => (
            <details className="skill-category" key={group.id}>
              <summary className="skill-category-summary">
                <span className="skill-group-index" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="skill-category-heading">
                  <span className="skill-group-title">{group.title}</span>
                  <span className="skill-group-count">
                    {group.skills.length} skills
                  </span>
                </span>
                <span className="skill-category-chevron" aria-hidden="true" />
                <span className="skill-category-preview">
                  {group.skills.slice(0, 3).join(" · ")}
                  {group.skills.length > 3 && (
                    <span className="skill-preview-more">
                      +{group.skills.length - 3} more
                    </span>
                  )}
                </span>
              </summary>

              <ul className="skill-list" aria-label={`${group.title} skills`}>
                {group.skills.map((skill) => (
                  <li className="skill-item" key={skill}>
                    {skill}
                  </li>
                ))}
              </ul>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
