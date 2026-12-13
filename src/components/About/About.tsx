
import { useEffect, useRef, useState } from "react";
import "./About.css";

const stats = [
    { value: "2025", label: "Year Established" },
    { value: "300+", label: "Dedicated Employees" },
    { value: "1.35B+", label: "Trade Value" },
    { value: "8+", label: "Business Ventures" },
];

const values = [
    {
        number: "01",
        title: "Integrity & Trust",
        description:
            "Building lasting relationships through transparency, honesty and accountability.",
        details:
            "Trust is the foundation of every successful relationship. We believe in conducting business with honesty, transparency, and accountability, ensuring that every decision reflects our commitment to the highest ethical standards.",
        points: [
            "Transparent business practices",
            "Honest and responsible communication",
            "Long-term relationships built on trust",
            "Accountability in every decision",
        ],
    },
    {
        number: "02",
        title: "Excellence & Execution",
        description:
            "Turning ambitious strategies into meaningful results through operational excellence.",
        details:
            "We pursue excellence in every aspect of our operations. Through disciplined execution, continuous improvement, and attention to detail, we transform ambitious ideas into measurable outcomes and lasting business value.",
        points: [
            "High standards across all operations",
            "Results-driven strategies",
            "Continuous improvement and innovation",
            "Commitment to quality and performance",
        ],
    },
    {
        number: "03",
        title: "Resilience & Adaptability",
        description:
            "Embracing change and finding opportunities in an evolving business environment.",
        details:
            "In a constantly changing global marketplace, resilience allows us to move forward with confidence. We adapt to new challenges, respond to emerging opportunities, and build strategies that support sustainable growth.",
        points: [
            "Adaptability to changing markets",
            "Proactive problem-solving",
            "Strategic thinking in challenging conditions",
            "Building sustainable business capabilities",
        ],
    },
    {
        number: "04",
        title: "Synergy & Collaboration",
        description:
            "Creating greater value through partnerships, shared expertise and collective growth.",
        details:
            "We believe that collaboration creates opportunities beyond what any individual business can achieve alone. By connecting expertise, resources, and partnerships across our companies, we create shared value and stronger outcomes.",
        points: [
            "Strong strategic partnerships",
            "Knowledge and expertise sharing",
            "Cooperation across business sectors",
            "Shared success and collective growth",
        ],
    },
];
export default function About() {
    const sectionRef = useRef<HTMLElement>(null);
    const [visible, setVisible] = useState(false);
    const [selectedValue, setSelectedValue] = useState<
        (typeof values)[number] | null
    >(null);
    useEffect(() => {
        const handleEscape = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                setSelectedValue(null);
            }
        };

        window.addEventListener("keydown", handleEscape);

        return () => {
            window.removeEventListener("keydown", handleEscape);
        };
    }, []);

    useEffect(() => {

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setVisible(true);
                    observer.disconnect();
                }
            },
            { threshold: 0.12 }
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => observer.disconnect();
    }, []);

    return (
        <section
            id="about"
            ref={sectionRef}
            className={`about-section ${visible ? "is-visible" : ""}`}
        >
            <div className="about-container">

                {/* Section Heading */}
                <div className="about-heading reveal">
                    <span className="about-eyebrow">
                        <span className="eyebrow-line" />
                        ABOUT BUSINESS WAY HOLDING
                    </span>

                    <h2>
                        More Than Business.
                        <br />
                        <span>Building a Better Future.</span>
                    </h2>

                    <p>
                        A diversified business group driven by vision,
                        strategic investment and a commitment to
                        sustainable growth.
                    </p>
                </div>

                {/* Main About Content */}
                <div className="about-main">

                    <div className="about-visual reveal">
                        <div className="about-image-main">
                            <img
                                src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=85"
                                alt="Modern corporate architecture"
                            />
                        </div>

                        <div className="about-image-small">
                            <img
                                src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=700&q=85"
                                alt="Modern business office"
                            />
                        </div>

                        <div className="about-experience-card">
                            <span className="experience-number">360°</span>
                            <span className="experience-text">
                                A Diversified
                                <br />
                                Business Vision
                            </span>
                        </div>

                        <div className="about-image-decoration" />
                    </div>

                    <div className="about-content reveal">
                        <span className="content-label">WHO WE ARE</span>

                        <h3>
                            Driven by Vision.
                            <br />
                            Defined by <span>Excellence.</span>
                        </h3>

                        <p>
                            Business Way Holding is a Syrian holding and
                            investment group established in 2025, bringing
                            together a diverse portfolio of businesses
                            across multiple industries.
                        </p>

                        <p>
                            Through strategic investment, strong leadership
                            and an integrated business ecosystem, we connect
                            expertise and opportunities across logistics,
                            transportation, tourism, healthcare, legal
                            services and international trade.
                        </p>

                        <p>
                            Our ambition goes beyond business growth.
                            We are committed to contributing to sustainable
                            economic development and creating long-term
                            value for our partners, clients and communities.
                        </p>

                        <a href="#businesses" className="about-button">
                            Discover Our Businesses
                            <span>↗</span>
                        </a>
                    </div>
                </div>

                {/* Statistics */}
                <div className="about-stats reveal">
                    {stats.map((stat, index) => (
                        <div className="stat-item" key={stat.label}>
                            <span className="stat-index">
                                0{index + 1}
                            </span>
                            <h3>{stat.value}</h3>
                            <p>{stat.label}</p>
                        </div>
                    ))}
                </div>

                {/* Vision & Mission */}
                <div className="about-purpose">
                    <div className="purpose-card reveal">
                        <span className="purpose-number">01 / OUR VISION</span>
                        <h3>Shaping Tomorrow.</h3>
                        <p>
                            To become a cornerstone of sustainable economic
                            development in Syria, creating opportunities
                            that connect local potential with global markets.
                        </p>
                    </div>

                    <div className="purpose-card purpose-dark reveal">
                        <span className="purpose-number">02 / OUR MISSION</span>
                        <h3>Turning Vision Into Value.</h3>
                        <p>
                            To contribute to rebuilding and diversifying
                            the Syrian economy through strategic investment,
                            responsible business management and sustainable
                            growth.
                        </p>
                    </div>
                </div>

                {/* Core Values */}
                <div className="values-heading reveal">
                    <span className="about-eyebrow">
                        <span className="eyebrow-line" />
                        WHAT DEFINES US
                    </span>
                    <h2>
                        Our Core <span>Values</span>
                    </h2>
                </div>


                <div className="values-grid">
                    {values.map((item, index) => (
                        <button
                            className={`value-card reveal value-card-view value-card-${index + 1}`}
                            key={item.number}
                            type="button"
                            onClick={() =>
                                setSelectedValue(
                                    selectedValue?.number === item.number ? null : item
                                )
                            }
                            aria-label={`Explore ${item.title}`}
                        >
                            <div className="value-card-top">
                                <span className="value-number">
                                    {item.number}
                                </span>
                                <span className="value-symbol">↗</span>
                            </div>

                            <span className="value-watermark">
                                {item.number}
                            </span>

                            <div className="value-card-content">
                                <span className="value-line" />

                                <span className="value-title">
                                    {item.title}
                                </span>

                                <span className="value-description">
                                    {item.description}
                                </span>
                            </div>

                            <div className="value-card-bottom">
                                <span>EXPLORE VALUE</span>
                                <span className="value-bottom-arrow">↗</span>
                            </div>
                        </button>
                    ))}
                </div>

                {selectedValue && (
                    <div
                        className="value-drawer-overlay"
                        onClick={() => setSelectedValue(null)}
                    >
                        <aside
                            className="value-drawer"
                            onClick={(e) => e.stopPropagation()}
                            role="dialog"
                            aria-modal="true"
                        >
                            <button
                                type="button"
                                className="value-drawer-close"
                                onClick={() => setSelectedValue(null)}
                                aria-label="Close details"
                            >
                                ×
                            </button>

                            <div className="drawer-content">
                                <span className="drawer-eyebrow">
                                    OUR CORE VALUES
                                </span>

                                <span className="drawer-number">
                                    {selectedValue.number}
                                </span>

                                <span className="drawer-line" />

                                <h2 id="value-drawer-title">
                                    {selectedValue.title}
                                </h2>

                                <p className="drawer-description">
                                    {selectedValue.details}
                                </p>

                                <div className="drawer-divider" />

                                <h3>What This Means to Us</h3>

                                <ul className="drawer-points">
                                    {selectedValue.points.map((point, index) => (
                                        <li key={index}>
                                            <span className="drawer-check">✦</span>
                                            {point}
                                        </li>
                                    ))}
                                </ul>

                                <div className="drawer-footer">
                                    BUSINESS GATE HOLDING
                                    <span>Building Trust. Creating Value.</span>
                                </div>
                            </div>
                        </aside>
                    </div>
                )}

            </div>
        </section >
    );
}
