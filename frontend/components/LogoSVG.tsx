interface LogoSVGProps {
  size?: number;
}

export default function LogoSVG({ size = 32 }: LogoSVGProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 512 512"
      width={size}
      height={size}
      style={{ borderRadius: size * 0.22, display: "block" }}
    >
      <defs>
        <filter id="og" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur in="SourceGraphic" stdDeviation="18" result="blur"/>
          <feColorMatrix in="blur" type="matrix"
            values="0.6 0 0.9 0 0.1 0 0 0 0 0 0.8 0 1 0 0.2 0 0 0 1 0" result="cb"/>
          <feMerge><feMergeNode in="cb"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
        <radialGradient id="bg" cx="42%" cy="35%" r="65%">
          <stop offset="0%"   stopColor="#c084fc"/>
          <stop offset="45%"  stopColor="#7c3aed"/>
          <stop offset="100%" stopColor="#3b0764"/>
        </radialGradient>
        <linearGradient id="sh" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"   stopColor="#ffffff" stopOpacity="0.55"/>
          <stop offset="55%"  stopColor="#ffffff" stopOpacity="0.08"/>
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0"/>
        </linearGradient>
        <linearGradient id="cg" x1="0" y1="0" x2="0.3" y2="1">
          <stop offset="0%"   stopColor="#ffffff" stopOpacity="0.28"/>
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0.07"/>
        </linearGradient>
        <linearGradient id="cg2" x1="0.1" y1="0" x2="0.4" y2="1">
          <stop offset="0%"   stopColor="#ffffff" stopOpacity="0.22"/>
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0.05"/>
        </linearGradient>
        <linearGradient id="ag" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%"   stopColor="#f0abfc"/>
          <stop offset="100%" stopColor="#ffffff"/>
        </linearGradient>
        <clipPath id="clip">
          <rect x="24" y="24" width="464" height="464" rx="110" ry="110"/>
        </clipPath>
      </defs>

      <rect x="24" y="24" width="464" height="464" rx="110" ry="110" fill="url(#bg)" filter="url(#og)"/>

      <g clipPath="url(#clip)">
        {/* Back card */}
        <g transform="rotate(-7, 256, 256)">
          <rect x="148" y="148" width="165" height="210" rx="18" fill="url(#cg2)"
            stroke="rgba(255,255,255,0.25)" strokeWidth="1.5"/>
          <path d="M275 148 L313 186 L275 186 Z" fill="rgba(255,255,255,0.12)"
            stroke="rgba(255,255,255,0.2)" strokeWidth="1"/>
          <line x1="168" y1="216" x2="295" y2="216" stroke="rgba(255,255,255,0.18)" strokeWidth="5" strokeLinecap="round"/>
          <line x1="168" y1="238" x2="280" y2="238" stroke="rgba(255,255,255,0.13)" strokeWidth="5" strokeLinecap="round"/>
          <line x1="168" y1="260" x2="288" y2="260" stroke="rgba(255,255,255,0.13)" strokeWidth="5" strokeLinecap="round"/>
        </g>

        {/* Front card */}
        <g transform="rotate(6, 256, 256)">
          <rect x="196" y="155" width="165" height="210" rx="18" fill="url(#cg)"
            stroke="rgba(255,255,255,0.35)" strokeWidth="1.5"/>
          <path d="M323 155 L361 193 L323 193 Z" fill="rgba(255,255,255,0.18)"
            stroke="rgba(255,255,255,0.3)" strokeWidth="1"/>
          <line x1="216" y1="224" x2="342" y2="224" stroke="rgba(255,255,255,0.30)" strokeWidth="5" strokeLinecap="round"/>
          <line x1="216" y1="246" x2="328" y2="246" stroke="rgba(255,255,255,0.20)" strokeWidth="5" strokeLinecap="round"/>
          <line x1="216" y1="268" x2="336" y2="268" stroke="rgba(255,255,255,0.20)" strokeWidth="5" strokeLinecap="round"/>
          <line x1="216" y1="290" x2="310" y2="290" stroke="rgba(255,255,255,0.15)" strokeWidth="5" strokeLinecap="round"/>
        </g>

        {/* Merge arrows */}
        <g filter="url(#og)">
          <path d="M176 338 Q176 388 226 388 L256 388" fill="none" stroke="url(#ag)" strokeWidth="11" strokeLinecap="round"/>
          <path d="M336 338 Q336 388 286 388 L256 388" fill="none" stroke="url(#ag)" strokeWidth="11" strokeLinecap="round"/>
          <line x1="256" y1="388" x2="256" y2="422" stroke="white" strokeWidth="11" strokeLinecap="round"/>
          <path d="M238 408 L256 428 L274 408" fill="none" stroke="white" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round"/>
        </g>

        {/* Glass sheen */}
        <rect x="24" y="24" width="464" height="220" rx="110" fill="url(#sh)" opacity="0.9"/>
        <rect x="32" y="32" width="448" height="448" rx="104" fill="none"
          stroke="rgba(255,255,255,0.18)" strokeWidth="1.5"/>
      </g>
    </svg>
  );
}
