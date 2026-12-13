
import {
    ArrowUpRight,
    ArrowDown,
    Building2,
    TrendingUp,
    Globe2,
} from "lucide-react";

import "./Hero.css";

const indicators = [
    { value: "2025", label: "Year Established", icon: Building2 },
    { value: "1.35B", label: "Trade Value", icon: TrendingUp },
    { value: "300+", label: "Employees", icon: Globe2 },
];

function Hero() {
    return (
        <section className="hero-section" id="home">

            {/* Full Background */}
            <div className="hero-background">
                <img
                    src="/images/hero-background.jpg"
                    alt="Business Way Holding Headquarters"
                />
            </div>

            {/* Cinematic Overlay */}
            <div className="hero-overlay" />
            <div className="hero-glow" />

            {/* Main Content */}
            <div className="hero-container">

                <div className="hero-content">

                    <div className="hero-eyebrow">
                        <span className="eyebrow-line" />
                        <span>BUSINESS WAY HOLDING</span>
                        <span className="eyebrow-year">EST. 2025</span>
                    </div>

                    <h1 className="hero-title">
                        Building
                        <br />
                        Tomorrow.
                        <br />
                        <span className="title-light">
                            Investing in
                        </span>
                        <br />
                        <span className="hero-highlight">
                            Progress.
                        </span>
                    </h1>

                    <div className="hero-title-decoration">
                        <span />
                        <span />
                    </div>

                    <p className="hero-description">
                        A vision beyond business.
                        <br />
                        Business Way Holding is committed to driving
                        economic renewal through strategic investment,
                        operational excellence, and sustainable
                        business development.
                    </p>

                    <div className="hero-buttons">

                        <a href="#about" className="hero-primary-btn">
                            <span>DISCOVER OUR GROUP</span>
                            <ArrowUpRight size={19} />
                        </a>

                        <a href="#companies" className="hero-secondary-btn">
                            EXPLORE OUR COMPANIES
                        </a>

                    </div>

                    <div className="hero-scroll">
                        <div className="scroll-icon">
                            <ArrowDown size={16} />
                        </div>
                        <span>SCROLL TO DISCOVER</span>
                    </div>

                </div>

            </div>

            {/* Bottom Indicators */}
            <div className="hero-indicators">

                <div className="indicators-intro">
                    <span>BUSINESS WAY</span>
                    <p>
                        Driven by vision.
                        <br />
                        Defined by excellence.
                    </p>
                </div>

                {indicators.map((item) => {
                    const Icon = item.icon;

                    return (
                        <div className="indicator-item" key={item.label}>
                            <div className="indicator-icon">
                                <Icon size={19} />
                            </div>

                            <div className="indicator-content">
                                <span className="indicator-value">
                                    {item.value}
                                </span>
                                <span className="indicator-label">
                                    {item.label}
                                </span>
                            </div>
                        </div>
                    );
                })}

                <div className="indicator-decoration">
                    <span>BW</span>
                    <span>HOLDING</span>
                </div>

            </div>

        </section>
    );
}

export default Hero;
