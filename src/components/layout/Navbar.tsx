const navigationLinks = [
    {label: "Home", href: "#home"},
    {label: "About", href: "#about"},
    {label: "Experience", href: "#experience"},
    {label: "Contact", href: "#contact"}
]
export default function Navbar()
{
    return (
        <header className="navbar">
            <a href="#home" className="navbar-brand" aria-label="Amin portfolio home">
                Amin<span className="navbar-brand-accent">.</span>
            </a>

            <nav className="navbar-links" aria-label="Primary navigation">
                {navigationLinks.map((link) => (
                    <a
                        key={link.label}
                        href={link.href}
                        className={link.label === "Home" ? "active" : undefined}
                    >
                        {link.label}
                    </a>
                ))}
            </nav>
        </header>
    )
} 