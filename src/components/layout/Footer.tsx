const footerLinks = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Experience", href: "#experience" },
    { label: "Contact", href: "#contact" },
]

export default function Footer() {
    return (
        <footer className="footer">
            <div className="footer-inner">
                <a className="footer-brand" href="#home" aria-label="Amin portfolio home">
                    Amin
                </a>

                <p className="footer-copyright">
                    © {new Date().getFullYear()} Amin Jadorian. All rights reserved.
                </p>

                <nav className="footer-nav" aria-label="Footer navigation">
                    {footerLinks.map((link) => (
                        <a key={link.label} href={link.href}>
                            {link.label}
                        </a>
                    ))}
                </nav>
            </div>
        </footer>
    )
}
