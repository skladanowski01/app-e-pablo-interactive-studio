"use client"

interface LogoKolaTlo {
    aktywneSzukanie?: boolean;
}

export default function LogoKolaTlo ({
    aktywneSzukanie = false,
}: LogoKolaTlo) {
    return (
        <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden rounded-2xl"
        >
            <svg
                viewBox="0 0 360 360"
                focusable="false"
                className={`h-[300px] w-[300px] transition-all duration-700 sm:h-[360px] sm:w-[360px] ${
                    aktywneSzukanie ? "scale-105 opacity-25" : "scale-100 opacity-15"
                }`} 
                fill="none"
            >
                <defs>
                <linearGradient id="szmaragdKoloA" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#2effb5" stopOpacity="0.95" />
                    <stop offset="55%" stopColor="#10b981" stopOpacity="0.45" />
                    <stop offset="100%" stopColor="#2effb5" stopOpacity="0.1" />
                </linearGradient>

                <linearGradient id="szmaragdKoloB" x1="100%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#a7f3d0" stopOpacity="0.85" />
                    <stop offset="50%" stopColor="#2effb5" stopOpacity="0.35" />
                    <stop offset="100%" stopColor="#065f46" stopOpacity="0.15" />
                </linearGradient>  
                </defs>

                {/* Pierścień 1 */}
                <g
                    className="kolo-animacja"
                    style={{
                        transformOrigin: "180px 180px",
                        animation: `obrotKola ${aktywneSzukanie ? "14s" : "26s"} linear infinite`,
                    }}
                >
                    <ellipse
                        cx="180"
                        cy="180"
                        rx="132"
                        ry="64"
                        transform="rotate(-24 180 180)"
                        stroke="url(#szmaragdKolaA)"
                    />
                    <ellipse
                        cx="180"
                        cy="180"
                        rx="126"
                        ry="58"
                        transform="rotate(-24 180 180)"
                        stroke="#e4e4e7"
                        strokeOpacity="0.22"
                        strokeWidth="1.5"
                    />
                </g>

                {/* Pierścień 2 */}
                <g
                    className="kolo-animacja"
                    style={{
                        transformOrigin: "180px 180px",
                        animation: `obrotKola ${aktywneSzukanie ? "18s" : "34s"} linear infinite`
                    }}
                >
                    <ellipse
                        cx="180"
                        cy="180"
                        rx="132"
                        ry="64"
                        transform="rotate(36 180 180)"
                        stroke="url(#szmaragdKoloB)"
                        strokeWidth="6.5"
                    />
                </g>

                {/* Pierścień 3 */}
                <g
                    className="kolo-animacja"
                    style={{
                        transformOrigin: "180px 180px",
                        animation: `obrotKola ${aktywneSzukanie ? "11s" : "22s"} linear infinite`
                    }}
                >
                    <ellipse
                        cx="180"
                        cy="180"
                        rx="124"
                        ry="56"
                        transform="rotate(78 180 180)"
                        stroke="url(#szmaragdKoloA)"
                        strokeWidth="5.5"
                    />
                </g>

                {/* Pierścień 4 */}
                <g
                    className="kolo-animacja"
                    style={{
                        transformOrigin: "180px 180px",
                        animation: `obrotKolo ${aktywneSzukanie ? "20s" : "38s"} linear infinite reverse`
                    }}
                >
                    <ellipse
                        cx="180"
                        cy="180"
                        rx="118"
                        ry="52"
                        transform="rotate(-62 180 180)"
                        stroke="url(#szmaragdKoloB)"
                        strokeWidth="5"
                    />
                </g>

                <style>
                    {`
                        @keyframes obrotKola {
                            from { transform: rotate(0deg); }
                            to { transform: rotate(360deg); }
                        }
                        @media (prefers-reduced-motion: reduce) {
                            .kolo-animacja {
                                animation: none !important;
                            }
                        }
                    `}
                </style>
            </svg>
        </div>
    )
}