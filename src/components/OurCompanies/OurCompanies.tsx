
import { useEffect, useRef, useState } from "react";
import "./OurCompanies.css";

type Company = {
    number: string;
    name: string;
    category: string;
    description: string;
    image: string;
    style: string;
    accent: string;
    view: string;
};



const companies: Company[] = [
    {
        number: "01",
        name: "GOLDEN CRYSTAL",
        category: "TRANSPORT & FREIGHT",
        description:
            "Advanced land transportation and freight solutions, connecting businesses and markets through reliable mobility services.",
        image:
            "https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&w=1400&q=85",
        style: "transport",
        accent: "Land Transportation",
        view: "#"
    },
    {
        number: "02",
        name: "GSH CARGO",
        category: "GLOBAL LOGISTICS",
        description:
            "International freight operations supported by strategic partnerships and an extensive network across global markets.",
        image:
            "https://images.unsplash.com/photo-1494412519320-aa613dfb7738?auto=format&fit=crop&w=1400&q=85",
        style: "cargo",
        accent: "Worldwide Freight",
        view: "#"
    },
    {
        number: "03",
        name: "Q CARGO",
        category: "LOGISTICS SOLUTIONS",
        description:
            "Integrated cargo and logistics capabilities designed to support the movement of goods across borders.",
        image:
            "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1400&q=85",
        style: "qcargo",
        accent: "Connected Supply Chains",
        view: "#"
    },
    {
        number: "04",
        name: "CRYSTAL SERVICES",
        category: "SUPPLY CHAIN & SERVICES",
        description:
            "Logistics support, storage facilities and operational services built around efficiency and dependable delivery.",
        image:
            "https://images.unsplash.com/photo-1580674285054-bed31e145f59?auto=format&fit=crop&w=1400&q=85",
        style: "crystal",
        accent: "Storage & Distribution",
        view: "https://crystal-cargo.com/en"
    },
    {
        number: "05",
        name: "STAR GATE",
        category: "TRAVEL & TOURISM",
        description:
            "Integrated travel, tourism and aviation solutions connecting people, businesses and destinations worldwide.",
        image:
            "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1400&q=85",
        style: "stargate",
        accent: "Connecting the World",
        view: "#"
    },
    {
        number: "06",
        name: "KASSOUMEH EXCHANGE",
        category: "FINANCIAL SERVICES",
        description:
            "Financial exchange and remittance services focused on supporting transactions and financial connectivity.",
        image:
            "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=1400&q=85",
        style: "finance",
        accent: "Financial Connectivity",
        view: "#"
    },
    {
        number: "07",
        name: "LEX INTERNATIONAL",
        category: "LEGAL CONSULTANCY",
        description:
            "Professional legal consultancy and international legal services supporting businesses and commercial operations.",
        image:
            "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=1400&q=85",
        style: "legal",
        accent: "Trusted Legal Expertise",
        view: "https://www.lexlawfirms.com/en",


    },

];

function CompanyCard({
    company,
    index,
}: {
    company: Company;
    index: number;
}) {
    return (
        <article
            className={`company-card company-${company.style}`}
            style={{ transitionDelay: `${index * 90}ms` }}
        >
            <div className="company-image">
                <img
                    src={company.image}
                    alt={`${company.name} - ${company.category}`}
                    loading="lazy"
                />
                <div className="company-image-shade" />

                <span className="company-number">{company.number}</span>
                <span className="company-image-label">{company.accent}</span>

                <div className="company-image-mark">
                    <span>{company.number}</span>
                    <span className="mark-line" />
                </div>
            </div>

            <div className="company-content">
                <span className="company-category">{company.category}</span>
                <h3>{company.name}</h3>
                <p>{company.description}</p>

                <a href={company.view} className="company-link" target="_blank" rel="noopener noreferrer">
                    <span>DISCOVER MORE</span>
                    <span className="company-arrow">↗</span>
                </a>
            </div>
        </article>
    );
}

export default function OurCompanies() {
    const sectionRef = useRef<HTMLElement>(null);
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const element = sectionRef.current;
        if (!element) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setVisible(true);
                    observer.disconnect();
                }
            },
            { threshold: 0.08 }
        );

        observer.observe(element);

        return () => observer.disconnect();
    }, []);

    return (
        <section
            className={`our-companies-section ${visible ? "companies-visible" : ""}`}
            ref={sectionRef}
            id="companies"
        >
            <div className="companies-background-glow" />

            <div className="companies-container">
                <div className="companies-heading">
                    <div className="companies-heading-left">
                        <span className="section-eyebrow">
                            <span className="eyebrow-line" />
                            OUR BUSINESS PORTFOLIO
                        </span>

                        <h2>
                            A Group of
                            <br />
                            <span>Distinctive Companies.</span>
                        </h2>
                    </div>

                    <div className="companies-heading-right">
                        <span className="heading-index">01 — 08</span>
                        <p>
                            A diversified portfolio of businesses, united by one vision:
                            creating opportunities, connecting markets and delivering
                            lasting value.
                        </p>
                    </div>
                </div>

                <div className="companies-featured">
                    <CompanyCard company={companies[0]} index={0} />
                    <CompanyCard company={companies[1]} index={1} />
                </div>

                <div className="companies-grid">
                    {companies.slice(2).map((company, index) => (
                        <CompanyCard
                            key={company.number}
                            company={company}
                            index={index + 2}
                        />
                    ))}
                </div>

                <div className="companies-footer">
                    <div className="footer-decoration">
                        <span />
                        <span />
                        <span />
                    </div>

                    <div>
                        <span className="footer-small-title">ONE GROUP. MANY POSSIBILITIES.</span>
                        <h3>Different Expertise. One Shared Vision.</h3>
                    </div>

                    <a href="#contact" className="companies-contact-link">
                        CONNECT WITH US <span>↗</span>
                    </a>
                </div>
            </div>
        </section>
    );
}
