interface LogoProps {
  className?: string;
  iconOnly?: boolean;
  light?: boolean;
}

export default function Logo({ className = "", iconOnly = false, light = false }: LogoProps) {
  const darkText = light ? "#FFFFFF" : "#1C1210";

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={iconOnly ? "0 0 40 40" : "0 0 172 40"}
      fill="none"
      className={className}
      aria-label="RestoBoost"
    >
      <defs>
        <linearGradient id="rb-bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#9B2A5E" />
          <stop offset="100%" stopColor="#5C1538" />
        </linearGradient>
        <linearGradient id="rb-shine" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="rgba(255,255,255,0.15)" />
          <stop offset="100%" stopColor="rgba(255,255,255,0)" />
        </linearGradient>
      </defs>

      {/* ── Icon mark: rounded square ── */}
      <rect width="40" height="40" rx="10" fill="url(#rb-bg)" />
      <rect width="40" height="20" rx="10" fill="url(#rb-shine)" />

      {/* ── Cloche (dome) ── */}
      {/* Dome arc */}
      <path
        d="M10 28 Q10 14 20 12 Q30 14 30 28"
        stroke="white"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />
      {/* Plate base line */}
      <line x1="8" y1="28" x2="32" y2="28" stroke="white" strokeWidth="2" strokeLinecap="round" />

      {/* ── Arrow rising from top of dome ── */}
      <line x1="20" y1="11" x2="20" y2="5" stroke="#D4A574" strokeWidth="2" strokeLinecap="round" />
      <polyline
        points="17,8 20,5 23,8"
        stroke="#D4A574"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* ── Wordmark ── */}
      {!iconOnly && (
        <text
          x="52"
          y="26"
          fontFamily="'Sora', 'DM Sans', system-ui, sans-serif"
          fontWeight="700"
          fontSize="20"
          letterSpacing="-0.6"
        >
          <tspan fill={darkText}>Resto</tspan>
          <tspan fill="#8B2252">Boost</tspan>
        </text>
      )}
    </svg>
  );
}
