export default function LogoSelection() {
  return (
    <div className="min-h-screen bg-[#F5EDE4] p-10 font-sans">
      <h1 className="text-2xl font-bold text-[#1C1210] mb-2">Sélection de logos — RestoBoost</h1>
      <p className="text-[#8C7B73] mb-12 text-sm">Choisissez le style qui vous convient le mieux</p>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

        {/* ── OPTION 1 : Fork arrow, carré bordeaux ── */}
        <LogoCard label="Option 1" desc="Icône fourchette-flèche, carré bordeaux">
          <svg viewBox="0 0 180 48" fill="none" className="h-12 w-auto">
            <defs>
              <linearGradient id="g1" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#8B2252"/><stop offset="1" stopColor="#5C1538"/></linearGradient>
            </defs>
            <rect width="48" height="48" rx="12" fill="url(#g1)"/>
            {/* Fork tines pointing UP like arrow */}
            <line x1="18" y1="10" x2="18" y2="19" stroke="white" strokeWidth="2" strokeLinecap="round"/>
            <line x1="24" y1="10" x2="24" y2="19" stroke="white" strokeWidth="2" strokeLinecap="round"/>
            <line x1="30" y1="10" x2="30" y2="19" stroke="white" strokeWidth="2" strokeLinecap="round"/>
            <path d="M18 19 Q18 23 24 23 Q30 23 30 19" stroke="white" strokeWidth="2" strokeLinecap="round" fill="none"/>
            <line x1="24" y1="23" x2="24" y2="36" stroke="white" strokeWidth="2" strokeLinecap="round"/>
            {/* arrow tip on top center tine */}
            <polyline points="21,13 24,10 27,13" stroke="#D4A574" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
            {/* Wordmark */}
            <text x="60" y="31" fontFamily="'Sora',sans-serif" fontWeight="700" fontSize="20" letterSpacing="-0.5">
              <tspan fill="#1C1210">Resto</tspan><tspan fill="#8B2252">Boost</tspan>
            </text>
          </svg>
        </LogoCard>

        {/* ── OPTION 2 : Flamme + fourchette ── */}
        <LogoCard label="Option 2" desc="Flamme bordeaux, typographie élégante">
          <svg viewBox="0 0 180 48" fill="none" className="h-12 w-auto">
            <defs>
              <linearGradient id="g2" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#C4315E"/><stop offset="1" stopColor="#8B2252"/></linearGradient>
            </defs>
            {/* Flame shape */}
            <path d="M24 6 C16 12 12 18 14 26 C16 32 20 36 24 38 C28 36 32 32 34 26 C36 18 32 12 24 6Z" fill="url(#g2)"/>
            {/* Fork inside flame */}
            <line x1="20" y1="16" x2="20" y2="22" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
            <line x1="24" y1="15" x2="24" y2="22" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
            <line x1="28" y1="16" x2="28" y2="22" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
            <path d="M20 22 Q24 25 28 22" stroke="white" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
            <line x1="24" y1="25" x2="24" y2="31" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
            {/* Wordmark */}
            <text x="52" y="31" fontFamily="'Sora',sans-serif" fontWeight="700" fontSize="20" letterSpacing="-0.5">
              <tspan fill="#1C1210">Resto</tspan><tspan fill="#8B2252">Boost</tspan>
            </text>
          </svg>
        </LogoCard>

        {/* ── OPTION 3 : Monogramme RB ── */}
        <LogoCard label="Option 3" desc="Monogramme RB dans un cercle">
          <svg viewBox="0 0 180 48" fill="none" className="h-12 w-auto">
            <defs>
              <linearGradient id="g3" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#8B2252"/><stop offset="1" stopColor="#D4A574"/></linearGradient>
            </defs>
            <circle cx="24" cy="24" r="22" fill="url(#g3)"/>
            {/* R */}
            <text x="11" y="31" fontFamily="'Sora',sans-serif" fontWeight="800" fontSize="17" fill="white">R</text>
            {/* B */}
            <text x="24" y="31" fontFamily="'Sora',sans-serif" fontWeight="800" fontSize="17" fill="white" opacity="0.7">B</text>
            {/* Wordmark */}
            <text x="56" y="31" fontFamily="'Sora',sans-serif" fontWeight="700" fontSize="20" letterSpacing="-0.5">
              <tspan fill="#1C1210">Resto</tspan><tspan fill="#8B2252">Boost</tspan>
            </text>
          </svg>
        </LogoCard>

        {/* ── OPTION 4 : Typographie seule avec accent doré ── */}
        <LogoCard label="Option 4" desc="Wordmark pur, sans icône, accent doré">
          <svg viewBox="0 0 200 48" fill="none" className="h-12 w-auto">
            <defs>
              <linearGradient id="g4boost" x1="0" y1="0" x2="1" y2="0"><stop stopColor="#8B2252"/><stop offset="1" stopColor="#C4315E"/></linearGradient>
            </defs>
            <text x="0" y="29" fontFamily="'Sora',sans-serif" fontWeight="800" fontSize="24" letterSpacing="-1" fill="#1C1210">Resto</text>
            <text x="92" y="29" fontFamily="'Sora',sans-serif" fontWeight="800" fontSize="24" letterSpacing="-1" fill="url(#g4boost)">Boost</text>
            {/* Gold underline under "Boost" */}
            <rect x="92" y="34" width="90" height="3" rx="1.5" fill="#D4A574"/>
            {/* Small fork icon before text */}
            <line x1="0" y1="36" width="88" height="1" stroke="#E8E0DA" strokeWidth="1"/>
          </svg>
        </LogoCard>

        {/* ── OPTION 5 : Pill / badge horizontal ── */}
        <LogoCard label="Option 5" desc="Badge pill, fourchette blanche sur fond sombre">
          <svg viewBox="0 0 200 48" fill="none" className="h-12 w-auto">
            <defs>
              <linearGradient id="g5" x1="0" y1="0" x2="1" y2="0"><stop stopColor="#1C1210"/><stop offset="1" stopColor="#2A1520"/></linearGradient>
            </defs>
            <rect width="200" height="48" rx="24" fill="url(#g5)"/>
            {/* Fork icon */}
            <line x1="22" y1="13" x2="22" y2="20" stroke="white" strokeWidth="1.8" strokeLinecap="round"/>
            <line x1="26" y1="13" x2="26" y2="20" stroke="white" strokeWidth="1.8" strokeLinecap="round"/>
            <line x1="30" y1="13" x2="30" y2="20" stroke="white" strokeWidth="1.8" strokeLinecap="round"/>
            <path d="M22 20 Q26 24 30 20" stroke="white" strokeWidth="1.8" fill="none" strokeLinecap="round"/>
            <line x1="26" y1="24" x2="26" y2="34" stroke="white" strokeWidth="1.8" strokeLinecap="round"/>
            {/* Wordmark white */}
            <text x="46" y="30" fontFamily="'Sora',sans-serif" fontWeight="700" fontSize="17" fill="white">Resto</text>
            <text x="103" y="30" fontFamily="'Sora',sans-serif" fontWeight="700" fontSize="17" fill="#D4A574">Boost</text>
          </svg>
        </LogoCard>

        {/* ── OPTION 6 : Assiette cloche avec flèche ── */}
        <LogoCard label="Option 6" desc="Cloche de restaurant + flèche montante">
          <svg viewBox="0 0 180 48" fill="none" className="h-12 w-auto">
            <defs>
              <linearGradient id="g6" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#8B2252"/><stop offset="1" stopColor="#6B1A3E"/></linearGradient>
            </defs>
            <rect width="48" height="48" rx="10" fill="url(#g6)"/>
            {/* Plate line */}
            <line x1="10" y1="34" x2="38" y2="34" stroke="white" strokeWidth="2" strokeLinecap="round"/>
            {/* Dome */}
            <path d="M11 34 Q11 16 24 14 Q37 16 37 34" stroke="white" strokeWidth="2" strokeLinecap="round" fill="none"/>
            {/* Arrow up emerging from dome */}
            <line x1="24" y1="13" x2="24" y2="7" stroke="#D4A574" strokeWidth="2" strokeLinecap="round"/>
            <polyline points="21,10 24,7 27,10" stroke="#D4A574" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            {/* Wordmark */}
            <text x="60" y="31" fontFamily="'Sora',sans-serif" fontWeight="700" fontSize="20" letterSpacing="-0.5">
              <tspan fill="#1C1210">Resto</tspan><tspan fill="#8B2252">Boost</tspan>
            </text>
          </svg>
        </LogoCard>

        {/* ── OPTION 7 : Deux carrés empilés ── */}
        <LogoCard label="Option 7" desc="Split couleur bordeaux/or, initiales">
          <svg viewBox="0 0 180 48" fill="none" className="h-12 w-auto">
            <rect width="22" height="22" rx="6" fill="#8B2252" x="0" y="0"/>
            <rect width="22" height="22" rx="6" fill="#D4A574" x="26" y="0"/>
            <rect width="22" height="22" rx="6" fill="#D4A574" x="0" y="26"/>
            <rect width="22" height="22" rx="6" fill="#1C1210" x="26" y="26"/>
            <text x="5" y="16" fontFamily="'Sora',sans-serif" fontWeight="800" fontSize="13" fill="white">R</text>
            <text x="31" y="16" fontFamily="'Sora',sans-serif" fontWeight="800" fontSize="13" fill="white">B</text>
            {/* Wordmark */}
            <text x="64" y="31" fontFamily="'Sora',sans-serif" fontWeight="700" fontSize="20" letterSpacing="-0.5">
              <tspan fill="#1C1210">Resto</tspan><tspan fill="#8B2252">Boost</tspan>
            </text>
          </svg>
        </LogoCard>

        {/* ── OPTION 8 : Fourchette minimaliste, sans fond ── */}
        <LogoCard label="Option 8" desc="Fourchette épurée sans fond, typographie premium">
          <svg viewBox="0 0 180 48" fill="none" className="h-12 w-auto">
            <defs>
              <linearGradient id="g8" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#8B2252"/><stop offset="1" stopColor="#5C1538"/></linearGradient>
            </defs>
            {/* Minimal fork — no background */}
            <line x1="10" y1="8" x2="10" y2="18" stroke="url(#g8)" strokeWidth="2.2" strokeLinecap="round"/>
            <line x1="16" y1="8" x2="16" y2="18" stroke="url(#g8)" strokeWidth="2.2" strokeLinecap="round"/>
            <line x1="22" y1="8" x2="22" y2="18" stroke="url(#g8)" strokeWidth="2.2" strokeLinecap="round"/>
            <path d="M10 18 Q16 23 22 18" stroke="url(#g8)" strokeWidth="2.2" strokeLinecap="round" fill="none"/>
            <line x1="16" y1="23" x2="16" y2="40" stroke="url(#g8)" strokeWidth="2.2" strokeLinecap="round"/>
            {/* Wordmark — right of fork */}
            <text x="34" y="33" fontFamily="'Sora',sans-serif" fontWeight="700" fontSize="22" letterSpacing="-0.8">
              <tspan fill="#1C1210">Resto</tspan><tspan fill="#8B2252">Boost</tspan>
            </text>
          </svg>
        </LogoCard>

      </div>

      {/* Dark background preview */}
      <h2 className="text-lg font-bold text-[#1C1210] mt-16 mb-6">Aperçu sur fond sombre</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

        <LogoCardDark label="Option 1">
          <svg viewBox="0 0 180 48" fill="none" className="h-12 w-auto">
            <defs><linearGradient id="d1" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#8B2252"/><stop offset="1" stopColor="#5C1538"/></linearGradient></defs>
            <rect width="48" height="48" rx="12" fill="url(#d1)"/>
            <line x1="18" y1="10" x2="18" y2="19" stroke="white" strokeWidth="2" strokeLinecap="round"/>
            <line x1="24" y1="10" x2="24" y2="19" stroke="white" strokeWidth="2" strokeLinecap="round"/>
            <line x1="30" y1="10" x2="30" y2="19" stroke="white" strokeWidth="2" strokeLinecap="round"/>
            <path d="M18 19 Q18 23 24 23 Q30 23 30 19" stroke="white" strokeWidth="2" strokeLinecap="round" fill="none"/>
            <line x1="24" y1="23" x2="24" y2="36" stroke="white" strokeWidth="2" strokeLinecap="round"/>
            <polyline points="21,13 24,10 27,13" stroke="#D4A574" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
            <text x="60" y="31" fontFamily="'Sora',sans-serif" fontWeight="700" fontSize="20" letterSpacing="-0.5">
              <tspan fill="white">Resto</tspan><tspan fill="#D4A574">Boost</tspan>
            </text>
          </svg>
        </LogoCardDark>

        <LogoCardDark label="Option 2">
          <svg viewBox="0 0 180 48" fill="none" className="h-12 w-auto">
            <defs><linearGradient id="d2" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#C4315E"/><stop offset="1" stopColor="#8B2252"/></linearGradient></defs>
            <path d="M24 6 C16 12 12 18 14 26 C16 32 20 36 24 38 C28 36 32 32 34 26 C36 18 32 12 24 6Z" fill="url(#d2)"/>
            <line x1="20" y1="16" x2="20" y2="22" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
            <line x1="24" y1="15" x2="24" y2="22" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
            <line x1="28" y1="16" x2="28" y2="22" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
            <path d="M20 22 Q24 25 28 22" stroke="white" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
            <line x1="24" y1="25" x2="24" y2="31" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
            <text x="52" y="31" fontFamily="'Sora',sans-serif" fontWeight="700" fontSize="20" letterSpacing="-0.5">
              <tspan fill="white">Resto</tspan><tspan fill="#D4A574">Boost</tspan>
            </text>
          </svg>
        </LogoCardDark>

        <LogoCardDark label="Option 5">
          <svg viewBox="0 0 200 48" fill="none" className="h-12 w-auto">
            <rect width="200" height="48" rx="24" fill="rgba(255,255,255,0.1)" stroke="rgba(255,255,255,0.15)" strokeWidth="1"/>
            <line x1="22" y1="13" x2="22" y2="20" stroke="white" strokeWidth="1.8" strokeLinecap="round"/>
            <line x1="26" y1="13" x2="26" y2="20" stroke="white" strokeWidth="1.8" strokeLinecap="round"/>
            <line x1="30" y1="13" x2="30" y2="20" stroke="white" strokeWidth="1.8" strokeLinecap="round"/>
            <path d="M22 20 Q26 24 30 20" stroke="white" strokeWidth="1.8" fill="none" strokeLinecap="round"/>
            <line x1="26" y1="24" x2="26" y2="34" stroke="white" strokeWidth="1.8" strokeLinecap="round"/>
            <text x="46" y="30" fontFamily="'Sora',sans-serif" fontWeight="700" fontSize="17" fill="white">Resto</text>
            <text x="103" y="30" fontFamily="'Sora',sans-serif" fontWeight="700" fontSize="17" fill="#D4A574">Boost</text>
          </svg>
        </LogoCardDark>

        <LogoCardDark label="Option 8">
          <svg viewBox="0 0 180 48" fill="none" className="h-12 w-auto">
            <line x1="10" y1="8" x2="10" y2="18" stroke="#D4A574" strokeWidth="2.2" strokeLinecap="round"/>
            <line x1="16" y1="8" x2="16" y2="18" stroke="#D4A574" strokeWidth="2.2" strokeLinecap="round"/>
            <line x1="22" y1="8" x2="22" y2="18" stroke="#D4A574" strokeWidth="2.2" strokeLinecap="round"/>
            <path d="M10 18 Q16 23 22 18" stroke="#D4A574" strokeWidth="2.2" strokeLinecap="round" fill="none"/>
            <line x1="16" y1="23" x2="16" y2="40" stroke="#D4A574" strokeWidth="2.2" strokeLinecap="round"/>
            <text x="34" y="33" fontFamily="'Sora',sans-serif" fontWeight="700" fontSize="22" letterSpacing="-0.8">
              <tspan fill="white">Resto</tspan><tspan fill="#D4A574">Boost</tspan>
            </text>
          </svg>
        </LogoCardDark>

      </div>
    </div>
  );
}

function LogoCard({ label, desc, children }: { label: string; desc: string; children: React.ReactNode }) {
  return (
    <div className="bg-white rounded-2xl p-8 shadow-sm border border-[#E8DFD4] flex flex-col gap-4">
      <div className="flex items-center justify-center py-4">
        {children}
      </div>
      <div className="border-t border-[#F0E8E0] pt-4">
        <p className="text-xs font-bold text-[#8B2252] uppercase tracking-wider">{label}</p>
        <p className="text-xs text-[#8C7B73] mt-1">{desc}</p>
      </div>
    </div>
  );
}

function LogoCardDark({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="bg-[#1C1210] rounded-2xl p-8 flex flex-col gap-4">
      <div className="flex items-center justify-center py-4">
        {children}
      </div>
      <div className="border-t border-white/10 pt-4">
        <p className="text-xs font-bold text-[#D4A574] uppercase tracking-wider">{label}</p>
      </div>
    </div>
  );
}
