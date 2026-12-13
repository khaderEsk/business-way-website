
import { useEffect, useState } from "react";
import {
    Sun,
    Moon,
    Menu,
    X,
    ArrowUpRight,
} from "lucide-react";

import "./Navbar.css";

interface NavbarProps {
    theme: "light" | "dark";
    onToggleTheme: () => void;
}

const navLinks = [
    { label: "Home", href: "#home" },
    { label: "About Us", href: "#about" },
    { label: "Our Vision", href: "#vision" },
    { label: "Our Leadership", href: "#Leadership" },
    { label: "Our Companies", href: "#companies" },
];

function Navbar({ theme, onToggleTheme }: NavbarProps) {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 40);
        };

        window.addEventListener("scroll", handleScroll);

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    useEffect(() => {
        document.body.style.overflow = menuOpen ? "hidden" : "";

        return () => {
            document.body.style.overflow = "";
        };
    }, [menuOpen]);

    return (
        <header className={`executive-header ${scrolled ? "scrolled" : ""}`}>

            <div className="executive-header-inner">

                {/* LOGO */}
                <a
                    href="#home"
                    className="executive-brand"
                    onClick={() => setMenuOpen(false)}
                >
                    <img
                        src="/logos/business-way-logo.png"
                        alt="Business Way Holding"
                    />
                </a>

                {/* DESKTOP NAVIGATION */}
                <nav className={`executive-nav ${menuOpen ? "open" : ""}`}>

                    <div className="mobile-nav-title">
                        <span>BUSINESS WAY</span>
                        <small>HOLDING GROUP</small>
                    </div>

                    {navLinks.map((link, index) => (
                        <a
                            href={link.href}
                            key={link.label}
                            className="executive-nav-link"
                            onClick={() => setMenuOpen(false)}
                        >
                            
                            {link.label}

                            <span className="executive-nav-line" />
                        </a>
                    ))}

                    <a
                        href="#contact"
                        className="mobile-contact-link"
                        onClick={() => setMenuOpen(false)}
                    >
                        LET'S TALK <ArrowUpRight size={17} />
                    </a>
                </nav>

                {/* RIGHT ACTIONS */}
                <div className="executive-actions">

                    <button
                        className="executive-theme"
                        onClick={onToggleTheme}
                        aria-label="Toggle theme"
                    >
                        {theme === "dark" ? (
                            <Sun size={18} />
                        ) : (
                            <Moon size={18} />
                        )}
                    </button>

                    <a href="#contact" className="executive-contact">
                        <span>LET'S TALK</span>
                        <ArrowUpRight size={17} />
                    </a>

                    <button
                        className="executive-menu"
                        onClick={() => setMenuOpen(!menuOpen)}
                        aria-label="Toggle menu"
                        aria-expanded={menuOpen}
                    >
                        {menuOpen ? <X size={23} /> : <Menu size={23} />}
                    </button>

                </div>

            </div>
        </header>
    );
}

export default Navbar;
