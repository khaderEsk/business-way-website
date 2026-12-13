import "./SectionWave.css";
interface SectionWaveProps {
    from: string;
    to: string;
    flip?: boolean;
}

function SectionWave({ from, to, flip = false }: SectionWaveProps) {
    return (
        <div
            className={`section-wave ${flip ? "flip" : ""}`}
            style={{
                background: `linear-gradient(to bottom, ${from}, ${to})`,
            }}
        >
            <svg
                viewBox="0 0 1440 120"
                preserveAspectRatio="none"
            >
                <path
                    d="M0,45 C240,110 480,0 720,55 C960,110 1200,10 1440,60 L1440,120 L0,120 Z"
                    fill={to}
                />
            </svg>
        </div>
    );
}

export default SectionWave;
