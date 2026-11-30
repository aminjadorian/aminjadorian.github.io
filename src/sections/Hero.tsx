import type { HeroProps } from "../types/HeroType"

export default function Hero({ name, role, description, image, skills }: HeroProps) {
    return (
        <section id="home" className="hero-container">
            <div className="content-grid">
                <div className="hero-content">

                    <h1>
                        Hi, I'm <span className="highlight">{name}</span>
                    </h1>

                    <h2>{role}</h2>

                    <p className="description">
                        {description}
                    </p>

                    <div className="button-group">
                        <a href="#experience" className="btn-primary">
                            View My Experience →
                        </a>
                        <a href="#contact" className="btn-secondary">
                            Contact Me
                        </a>
                    </div>

                    <div className="skills-list">
                        {skills.map((skill) => (
                            <div key={skill} className="skill-badge">
                                <span aria-hidden="true" className="skill-dot" />
                                {skill}
                            </div>
                        ))}
                    </div>
                </div>

                <div className="image-wrapper">
                    <div className="image-glow" />
                    <img
                        src={image}
                        alt={`${name}'s profile`}
                        className="profile-image"
                    />
                </div>
            </div>
        </section>
    )
}
