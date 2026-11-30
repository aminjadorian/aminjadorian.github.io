import { profile } from "../data/profile"

function GitHubIcon() {
    return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.71.5.1.68-.22.68-.49 0-.24-.01-1.05-.01-1.91-2.78.62-3.37-1.21-3.37-1.21-.45-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.63.07-.63 1 .07 1.53 1.05 1.53 1.05.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.64-1.37-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.27 2.75 1.05A9.3 9.3 0 0 1 12 6.96c.85 0 1.71.12 2.51.35 1.91-1.32 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.81-4.57 5.06.36.32.68.95.68 1.91 0 1.38-.01 2.49-.01 2.83 0 .27.18.59.69.49A10.12 10.12 0 0 0 22 12.23C22 6.58 17.52 2 12 2Z" />
        </svg>
    )
}

function LinkedInIcon() {
    return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M5.22 7.55H2.5V21.5h2.72V7.55ZM3.86 2.5A1.86 1.86 0 1 0 3.86 6.22 1.86 1.86 0 0 0 3.86 2.5ZM21.5 13.53c0-4.15-2.21-6.08-5.16-6.08-2.38 0-3.45 1.31-4.04 2.23V7.55H9.58V21.5h2.72v-6.91c0-1.82.35-3.59 2.61-3.59 2.23 0 2.26 2.09 2.26 3.71v6.79h2.72l.61-7.97Z" />
        </svg>
    )
}

function MailIcon() {
    return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M3 5h18a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Zm9 8.1L20.1 7H3.9l8.1 6.1Zm0 2.1L3 8.75V17h18V8.75l-9 6.45Z" />
        </svg>
    )
}

export default function Contact() {
    return (
        <section id="contact" className="contact-section">
            <div className="contact-container">
                <div className="contact-content">
                    <h2 className="contact-heading">
                        Get In <span>Touch</span>
                    </h2>
                    <p className="contact-description">
                        Based in {profile.location}. Contact me about engineering
                        opportunities, collaboration, or a technical conversation.
                    </p>
                    <a
                        className="contact-button"
                        href={`mailto:${profile.email}`}
                    >
                        Email Me →
                    </a>
                    <p className="contact-details">
                        <a href={`mailto:${profile.email}`}>{profile.email}</a>
                        <a href={`tel:${profile.phone.replaceAll(" ", "")}`}>{profile.phone}</a>
                    </p>
                </div>

                <div className="contact-socials" aria-label="Social profiles">
                    <a
                        className="social-link"
                        href={profile.socialLinks.github}
                        target="_blank"
                        rel="noreferrer"
                        aria-label="GitHub"
                    >
                        <GitHubIcon />
                    </a>
                    <a
                        className="social-link"
                        href={profile.socialLinks.linkedin}
                        target="_blank"
                        rel="noreferrer"
                        aria-label="LinkedIn"
                    >
                        <LinkedInIcon />
                    </a>
                    <a
                        className="social-link"
                        href={`mailto:${profile.email}`}
                        aria-label="Email"
                    >
                        <MailIcon />
                    </a>
                </div>
            </div>
        </section>
    )
}
