
import "./Footer.css";

const navigation = [
    { label: "Home", href: "#home" },
    { label: "About Us", href: "#about" },
    { label: "Our Vision", href: "#vision" },
    { label: "Leadership", href: "#leadership" },
    { label: "Our Companies", href: "#companies" },
    { label: "Contact Us", href: "#contact" },
];

const companyLinks = [
    { label: "Golden Crystal", href: "#companies" },
    { label: "GSH Cargo", href: "#companies" },
    { label: "Q Cargo", href: "#companies" },
    { label: "Crystal Services", href: "#companies" },
    { label: "Star Gate", href: "#companies" },
    { label: "Kassoumeh", href: "#companies" },
    { label: "LEX International", href: "#companies" },
    { label: "Other Companies", href: "#companies" },
];

const CONTACT = {
    website: "YOUR_WEBSITE_URL",
    email: "YOUR_OFFICIAL_EMAIL",
    phone: "YOUR_PHONE_NUMBER",
    whatsapp: "YOUR_WHATSAPP_NUMBER",
    address: "YOUR_OFFICE_ADDRESS",
};

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="main-footer" id="footer">

            <div className="footer-glow footer-glow-one" />
            <div className="footer-glow footer-glow-two" />

            <div className="footer-container">

                {/* Top CTA */}
                <div className="footer-cta">
                    <div>
                        <span className="footer-eyebrow">
                            LET'S BUILD THE FUTURE
                        </span>

                        <h2>
                            Every Great Partnership
                            <br />
                            Starts With a <em>Conversation.</em>
                        </h2>
                    </div>

                    <a href="#contact" className="footer-cta-button">
                        Let's Talk
                        <span>↗</span>
                    </a>
                </div>

                <div className="footer-divider" />

                {/* Main Footer */}
                <div className="footer-grid">

                    {/* Brand */}
                    <div className="footer-brand">
                        <a href="#home" className="footer-logo">
                            <span className="footer-logo-mark">BG</span>

                            <span className="footer-logo-text">
                                <strong>BUSINESS GATE</strong>
                                <small>HOLDING</small>
                            </span>
                        </a>

                        <p className="footer-description">
                            A diversified business group connecting
                            markets, building strategic partnerships,
                            and creating sustainable opportunities
                            across industries and continents.
                        </p>

                        <a
                            href={CONTACT.website}
                            className="footer-website"
                            target="_blank"
                            rel="noreferrer"
                        >
                            <span>↗</span>
                            Visit Our Website
                        </a>
                    </div>

                    {/* Navigation */}
                    <div className="footer-column">
                        <h3>Explore</h3>

                        <ul>
                            {navigation.map((item) => (
                                <li key={item.label}>
                                    <a href={item.href}>
                                        <span>↗</span>
                                        {item.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Companies */}
                    <div className="footer-column">
                        <h3>Our Companies</h3>

                        <ul>
                            {companyLinks.map((company) => (
                                <li key={company.label}>
                                    <a href={company.href}>
                                        <span>↗</span>
                                        {company.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact */}
                    <div className="footer-column footer-contact">
                        <h3>Get In Touch</h3>

                        <a
                            href={`mailto:${CONTACT.email}`}
                            className="footer-contact-item"
                        >
                            <span className="footer-contact-icon">✉</span>
                            <span>
                                <small>Email Us</small>
                                <strong>{CONTACT.email}</strong>
                            </span>
                        </a>

                        <a
                            href={`tel:${CONTACT.phone}`}
                            className="footer-contact-item"
                        >
                            <span className="footer-contact-icon">☎</span>
                            <span>
                                <small>Call Us</small>
                                <strong>{CONTACT.phone}</strong>
                            </span>
                        </a>

                        <a
                            href={`https://wa.me/${CONTACT.whatsapp}`}
                            target="_blank"
                            rel="noreferrer"
                            className="footer-contact-item"
                        >
                            <span className="footer-contact-icon">◉</span>
                            <span>
                                <small>WhatsApp</small>
                                <strong>Chat With Us</strong>
                            </span>
                        </a>

                        <div className="footer-contact-item">
                            <span className="footer-contact-icon">⌖</span>
                            <span>
                                <small>Our Location</small>
                                <strong>{CONTACT.address}</strong>
                            </span>
                        </div>
                    </div>

                </div>

                {/* Social / Motto */}
                <div className="footer-middle">
                    <div className="footer-motto">
                        <span>BEYOND BUSINESS.</span>
                        <strong>BUILDING LEGACIES.</strong>
                    </div>

                    <div className="footer-socials">
                        <a href="#" aria-label="LinkedIn">in</a>
                        <a href="#" aria-label="Instagram">ig</a>
                        <a href="#" aria-label="Facebook">f</a>
                        <a href="#" aria-label="WhatsApp">w</a>
                    </div>
                </div>

                {/* Bottom */}
                <div className="footer-bottom">
                    <p>
                        © {currentYear} Business Gate Holding.
                        All Rights Reserved.
                    </p>

                    <div className="footer-bottom-links">
                        <a href="#privacy">Privacy Policy</a>
                        <span />
                        <a href="#terms">Terms & Conditions</a>
                    </div>

                    <a href="#home" className="footer-back-top">
                        BACK TO TOP
                        <span>↑</span>
                    </a>
                </div>

            </div>
        </footer>
    );
}
