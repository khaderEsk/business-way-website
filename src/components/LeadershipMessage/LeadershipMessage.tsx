
import { useEffect, useRef, useState } from "react";
import "./LeadershipMessage.css";

export default function LeadershipMessage() {
    const sectionRef = useRef<HTMLElement>(null);
    const [visible, setVisible] = useState(false);
    const [typedMessage, setTypedMessage] = useState("");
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
            { threshold: 0.12 }
        );

        observer.observe(element);

        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        if (!visible) return;

        const fullMessage = `At Business Gate Holding, our journey has always been driven by ambition, resilience, and a belief in the power of meaningful connections.

We believe that strong businesses are built on trust, strategic partnerships, and the courage to explore new opportunities. Across every sector in which we operate, our commitment remains focused on creating sustainable value and connecting markets.

As we continue to expand our presence and strengthen our international relationships, we remain dedicated to building a business ecosystem that supports growth, inspires innovation, and creates lasting impact for generations to come.`;

        let index = 0;

        const typingInterval = setInterval(() => {
            index++;

            setTypedMessage(fullMessage.slice(0, index));

            if (index >= fullMessage.length) {
                clearInterval(typingInterval);
            }
        }, 5);

        return () => clearInterval(typingInterval);
    }, [visible]);

    return (
        <section
            className={`leadership-section ${visible ? "leadership-visible" : ""}`}
            ref={sectionRef}
            id="leadership"
        >
            <div className="leadership-orb leadership-orb-one" />
            <div className="leadership-orb leadership-orb-two" />

            <div className="leadership-container">
                <div className="leadership-topline">
                    <span className="leadership-eyebrow">
                        <span />
                        A MESSAGE FROM OUR LEADERSHIP
                    </span>
                    <span className="leadership-index">LEADERSHIP / 01</span>
                </div>

                <div className="leadership-layout">
                    {/* Image side */}
                    <div className="leadership-visual">
                        <div className="leadership-image-frame">
                            <img
                                src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=90"
                                alt="Modern architecture representing leadership and vision"
                                loading="lazy"
                            />

                            <div className="leadership-image-overlay" />

                            <div className="leadership-image-caption">
                                <span className="caption-line" />
                                <span>VISION. LEADERSHIP. LEGACY.</span>
                            </div>
                        </div>

                        <div className="leadership-image-stamp">
                            <span>BG</span>
                            <small>BUSINESS GATE<br />HOLDING</small>
                        </div>

                        <div className="leadership-visual-note">
                            <span className="visual-note-number">01</span>
                            <span>BUILDING<br />WHAT'S NEXT</span>
                        </div>
                    </div>

                    {/* Message side */}
                    <div className="leadership-content">
                        <div className="leadership-heading">
                            <span className="leadership-small-label">THE CEO'S MESSAGE</span>

                            <h2>
                                Leadership Is
                                <br />
                                <em>About Building</em>
                                <br />
                                the Future.
                            </h2>
                        </div>

                        <div className="leadership-quote">
                            <span className="quote-mark">“</span>
                            <p>
                                True success is not measured only by what we build today,
                                but by the opportunities we create for tomorrow.
                            </p>
                        </div>

                        <div className="leadership-message-text">
                            <p className="typing-message">
                                {typedMessage}
                                <span className="typing-message-cursor" />
                            </p>
                        </div>

                        <div className="leadership-signature">
                            <div className="signature-line" />
                            <div className="signature-details">
                                <h3>Kassouma</h3>
                                <span>FOUNDER & CEO</span>
                                <small>BUSINESS GATE HOLDING</small>
                            </div>

                            <div className="signature-symbol">BG</div>
                        </div>
                    </div>
                </div>

                <div className="leadership-bottom">
                    <span>ONE VISION. MULTIPLE INDUSTRIES. GLOBAL IMPACT.</span>
                    <span className="leadership-bottom-line" />
                    <span>BUSINESS GATE HOLDING</span>
                </div>
            </div>
        </section>
    );
}
