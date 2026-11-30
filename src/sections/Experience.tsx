import { useEffect, useRef, useState } from "react"

type ExperienceItem = {
  id: string
  organization: string
  role: string
  period: string
  location?: string
  responsibilities: string[]
}

const experiences: ExperienceItem[] = [
  {
    id: "neue-step",
    organization: "Neue Step",
    role: "Senior Software Engineer (AI & Backend)",
    period: "August 2026 - Present",
    location: "Yerevan, Armenia · Hybrid",
    responsibilities: [
      "Architecting Enterprise Support Copilot, a multi-tenant AI support platform on .NET 10 and SQL Server for natural-language incident investigation with traceable citations.",
      "Building a document ingestion pipeline with structure-aware chunking, versioning, embeddings, and native SQL Server vector search.",
      "Implementing hybrid retrieval (BM25 + dense vector search with RRF and reranking) and grounded generation.",
      "Developing custom C# MCP servers with Tools, Resources, and Prompts, plus tenant isolation, authentication, authorization, and controlled backend access.",
      "Structuring the system as a Modular Monolith using Onion Architecture and Vertical Slices, with Docker, OpenTelemetry, xUnit, and Testcontainers.",
      "Accelerating delivery with AI coding agents, MCP automation, and AI-assisted code review and testing.",
    ],
  },
  {
    id: "pars-tasmim",
    organization: "Pars Tasmim",
    role: "Senior Software Engineer",
    period: "Apr 2025 - Jul 2026",
    responsibilities: [
      "Drove modernization of a legacy .NET 4.6 SOA platform into distributed microservices, shaping service boundaries, communication patterns, and data ownership across a seven-person engineering team.",
      "Led backend delivery for three backend and two frontend engineers, owning task decomposition, technical planning, mentoring, code reviews, and pull-request approvals.",
      "Managed client-reported incidents in the legacy platform, prioritizing by severity and business impact, investigating root causes, and implementing fixes.",
      "Designed and implemented multi-tenant Authentication, Survey, Reporting, Outbound, and Frontline services with ASP.NET Core, PostgreSQL, MongoDB, RabbitMQ, MassTransit, Hangfire, and Ocelot API Gateway.",
      "Implemented synchronous HTTP/gRPC and asynchronous RabbitMQ workflows using Saga, Outbox, idempotency, retries, scheduled messages, and eventual consistency.",
      "Built a multilingual survey engine and large-scale response pipeline; optimized MongoDB queries, indexing, and caching to increase throughput from approximately 25 TPS to 300 TPS.",
      "Optimized reporting over 500K+ records through query/index optimization and caching; introduced distributed caching, correlation IDs, and centralized error handling.",
      "Established unit, integration, and BDD testing, plus Serilog, Grafana, health checks, Docker, and GitLab CI; built Adapter/Proxy endpoints for legacy compatibility.",
    ],
  },
  {
    id: "jobbser",
    organization: "Jobbser",
    role: "Back-End Developer",
    period: "Nov 2024 - Apr 2025",
    location: "UK & Ireland · Remote",
    responsibilities: [
      "Implemented authentication and backend endpoints following Clean Architecture, with unit tests for core functionality.",
      "Introduced Redis caching through the Decorator Pattern and dependency injection for selected repositories, and optimized password hashing for performance and security.",
    ],
  },
  {
    id: "muufree",
    organization: "MuuFree",
    role: "Senior .NET Developer | Backend Lead",
    period: "Apr 2022 - Nov 2024",
    location: "Wuppertal, Germany · Remote",
    responsibilities: [
      "Designed and led the backend architecture of a production system using ASP.NET Core, Clean Architecture, DDD, CQRS, MediatR, and a rich domain model.",
      "Led two backend developers and coordinated with frontend, database, and DevOps engineers, owning technical decisions, code reviews, and delivery.",
      "Designed JWT authentication with refresh tokens, role/permission-based authorization, and Google/Apple login; built REST APIs with pagination, filtering, sorting, validation, and rate limiting.",
      "Built reusable Result Pattern and validation pipelines, centralized ProblemDetails error handling, and Redis caching; integrated payment gateways via the Strategy Pattern.",
      "Implemented PostgreSQL data access with schema and index optimization, plus xUnit, Shouldly, and Moq tests; Dockerized the application and contributed to GitHub Actions CI/CD.",
      "Contributed to a human-body scanning and posture-assessment system using OpenCV for image processing.",
    ],
  },
  {
    id: "atrin-vira-technology",
    organization: "Atrin Vira Technology",
    role: "Back-End Developer",
    period: "May 2017 - Feb 2022",
    responsibilities: [
      "Developed backend features for a science and technology park management platform and an employee management system, from requirements through delivery.",
      "Designed and developed a programming tutorial platform; joined recurring customer meetings to clarify requirements, scope work, and plan delivery phases.",
    ],
  },
]

export default function Experience() {
  const [selectedExperience, setSelectedExperience] = useState<ExperienceItem | null>(null)
  const dialogRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (selectedExperience && !dialog.open) {
      dialog.showModal()
    } else if (!selectedExperience && dialog.open) {
      dialog.close()
    }
  }, [selectedExperience])

  return (
    <section id="experience" className="experience-section">
      <div className="experience-layout">
        <div className="experience-timeline">
          <h2 className="experience-heading">
            Work <span className="highlight">Experience</span>
          </h2>
          <p className="experience-subtitle">
            Select a role to view responsibilities and achievements.
          </p>

          <div className="timeline-container">
            {experiences.map((exp) => (
              <article key={exp.id} className="experience-item">
                <div className="timeline-marker" aria-hidden="true" />
                <button
                  type="button"
                  className="experience-trigger"
                  onClick={() => setSelectedExperience(exp)}
                  aria-haspopup="dialog"
                >
                  <span className="experience-details">
                    <span className="organization">{exp.organization}</span>
                    <span className="role">{exp.role}</span>
                    <span className="meta">
                      <span>{exp.period}</span>
                      {exp.location && (
                        <>
                          <span className="separator" aria-hidden="true">·</span>
                          <span>{exp.location}</span>
                        </>
                      )}
                    </span>
                    <span className="experience-more">View details →</span>
                  </span>
                </button>
              </article>
            ))}
          </div>
        </div>

        <aside className="impact-card" aria-label="Professional focus">
          <div className="impact-chart" aria-hidden="true">
            <div className="bar bar-1" />
            <div className="bar bar-2" />
            <div className="bar bar-3" />
            <div className="bar bar-4" />
          </div>
          <div className="impact-main">
            <span className="impact-value">Backend + AI</span>
            <span className="impact-label">Architecture · Distributed Systems · RAG</span>
          </div>
        </aside>
      </div>

      <dialog
        ref={dialogRef}
        className="experience-dialog"
        aria-labelledby="experience-dialog-title"
        aria-describedby="experience-dialog-description"
        onClose={() => setSelectedExperience(null)}
      >
        {selectedExperience && (
          <div className="experience-dialog-content">
            <button
              type="button"
              className="experience-dialog-close"
              onClick={() => setSelectedExperience(null)}
              aria-label="Close experience details"
            >
              ×
            </button>
            <p className="experience-dialog-eyebrow">{selectedExperience.period}</p>
            <h3 id="experience-dialog-title">{selectedExperience.organization}</h3>
            <p className="experience-dialog-role">{selectedExperience.role}</p>
            {selectedExperience.location && (
              <p className="experience-dialog-location">{selectedExperience.location}</p>
            )}
            <p id="experience-dialog-description" className="experience-dialog-description">
              Responsibilities and achievements
            </p>
            <ul className="experience-dialog-responsibilities">
              {selectedExperience.responsibilities.map((responsibility) => (
                <li key={responsibility}>{responsibility}</li>
              ))}
            </ul>
          </div>
        )}
      </dialog>
    </section>
  )
}
