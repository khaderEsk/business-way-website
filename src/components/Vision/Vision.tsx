
import { useEffect, useRef, useState } from "react";
import "./Vision.css";

const visionPillars = [
  {
    number: "01",
    title: "Global Reach",
    description:
      "Connecting markets and opportunities across the Middle East, Europe and Asia.",
    icon: "◎",
  },
  {
    number: "02",
    title: "Sustainable Growth",
    description:
      "Building long-term value through responsible investment and strategic development.",
    icon: "↗",
  },
  {
    number: "03",
    title: "Future Innovation",
    description:
      "Embracing new ideas and evolving business opportunities to shape tomorrow.",
    icon: "✧",
  },
];

export default function Vision() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="vision"
      ref={sectionRef}
      className={`vision-section ${visible ? "vision-visible" : ""}`}
    >
      <div className="vision-container">

        {/* Section Intro */}
        <div className="vision-intro vision-reveal">
          <span className="vision-eyebrow">
            <span />
            OUR VISION
            <span />
          </span>

          <h2>
            A Vision Beyond
            <br />
            <em>Boundaries.</em>
          </h2>

          <p>
            We envision a future where ambition meets opportunity,
            businesses grow together, and strategic connections
            create lasting impact across global markets.
          </p>
        </div>

        {/* Vision Image */}
        <div className="vision-showcase vision-reveal">
          <img
            className="vision-main-image"
            src="https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=2000&q=90"
            alt="Modern global city architecture"
          />

          <div className="vision-image-overlay" />

          <div className="vision-image-caption">
            <span>OUR AMBITION</span>
            <h3>
              Building Today.
              <br />
              Shaping Tomorrow.
            </h3>
          </div>

          <div className="vision-floating-card">
            <span className="floating-icon">✦</span>
            <div>
              <strong>Think Beyond</strong>
              <p>Creating opportunities without limits.</p>
            </div>
          </div>

          <div className="vision-image-label">
            <span className="label-dot" />
            A FUTURE BUILT ON OPPORTUNITY
          </div>
        </div>

        {/* Vision Statement */}
        <div className="vision-statement vision-reveal">
          <div className="statement-label">
            <span>01</span>
            <p>OUR LONG-TERM ASPIRATION</p>
          </div>

          <div className="statement-content">
            <h3>
              To become a leading force in
              <span> shaping a stronger, more connected business future.</span>
            </h3>

            <p>
              Our vision is to build a diversified and internationally
              connected business ecosystem, expanding across strategic
              markets while contributing to sustainable economic
              development. Through strong partnerships, forward-thinking
              leadership and continuous growth, we aim to connect
              opportunities between the Middle East, Europe and Asia.
            </p>
          </div>
        </div>

        {/* Vision Pillars */}
        <div className="vision-pillars">
          {visionPillars.map((pillar, index) => (
            <article
              className="vision-pillar vision-reveal"
              key={pillar.number}
              style={{ transitionDelay: `${index * 120}ms` }}
            >
              <div className="pillar-top">
                <span className="pillar-number">{pillar.number}</span>
                <span className="pillar-icon">{pillar.icon}</span>
              </div>

              <div className="pillar-divider" />

              <h3>{pillar.title}</h3>
              <p>{pillar.description}</p>

              <span className="pillar-bottom-line" />
            </article>
          ))}
        </div>

        {/* Closing Message */}
        <div className="vision-closing vision-reveal">
          <div className="closing-decoration">✦</div>

          <p>
            THE FUTURE IS NOT SOMETHING WE WAIT FOR.
          </p>

          <h3>
            It's Something We
            <span> Build Together.</span>
          </h3>

          <div className="closing-line" />
        </div>

      </div>
    </section>
  );
}
