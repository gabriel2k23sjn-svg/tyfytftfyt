export function BlueprintPlate({ compact = false }: { compact?: boolean }) {
  return (
    <div className="relative w-full h-full bg-[#EFEFE9] flex flex-col justify-between p-6 select-none overflow-hidden">
      <div className="flex items-center justify-between text-xs font-mono tabular-nums text-[#52545C]">
        <span>Prancha 04 · Corte Longitudinal AA</span>
        <span>Escala 1:100</span>
      </div>

      <svg
        viewBox="0 0 640 240"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`w-full ${compact ? 'h-44 sm:h-52' : 'h-64 sm:h-72'} my-2`}
        role="img"
        aria-label="Desenho técnico de corte longitudinal do Pavilhão Botânico da Serra"
      >
        {/* Ground topography contour */}
        <path
          d="M24 188 C120 186, 210 198, 320 206 C430 214, 530 218, 616 220"
          stroke="#A1A19A"
          strokeWidth="1.25"
          strokeDasharray="4 4"
        />
        <line x1="24" y1="196" x2="616" y2="196" stroke="#D4D4CE" strokeWidth="1" />

        {/* Structural piers / sapatas */}
        <line x1="120" y1="160" x2="120" y2="196" stroke="#141518" strokeWidth="2" />
        <line x1="250" y1="160" x2="250" y2="202" stroke="#141518" strokeWidth="2" />
        <line x1="390" y1="160" x2="390" y2="210" stroke="#141518" strokeWidth="2" />
        <line x1="520" y1="160" x2="520" y2="216" stroke="#141518" strokeWidth="2" />

        {/* Foundation pads */}
        <rect x="112" y="192" width="16" height="6" fill="#141518" />
        <rect x="242" y="198" width="16" height="6" fill="#141518" />
        <rect x="382" y="206" width="16" height="6" fill="#141518" />
        <rect x="512" y="212" width="16" height="6" fill="#141518" />

        {/* Elevated floor deck */}
        <rect x="88" y="152" width="464" height="8" fill="#141518" />

        {/* Vertical columns and glazed bays */}
        <line x1="120" y1="68" x2="120" y2="152" stroke="#141518" strokeWidth="1.75" />
        <line x1="250" y1="68" x2="250" y2="152" stroke="#141518" strokeWidth="1.75" />
        <line x1="390" y1="68" x2="390" y2="152" stroke="#141518" strokeWidth="1.75" />
        <line x1="520" y1="68" x2="520" y2="152" stroke="#141518" strokeWidth="1.75" />

        {/* Vertical brise louvers */}
        {[148, 166, 184, 202, 220, 418, 436, 454, 472, 490].map((x) => (
          <line
            key={x}
            x1={x}
            y1="72"
            x2={x}
            y2="152"
            stroke="#52545C"
            strokeWidth="1"
          />
        ))}

        {/* Central research bay glass mullion */}
        <rect
          x="250"
          y="72"
          width="140"
          height="80"
          fill="#1D4ED8"
          fillOpacity="0.06"
          stroke="#1D4ED8"
          strokeWidth="1"
        />

        {/* Cantilevered roof plane with skylight lantern */}
        <rect x="72" y="60" width="496" height="8" fill="#141518" />
        <path d="M268 60 L268 42 L372 42 L372 60" stroke="#141518" strokeWidth="1.5" />
        <line x1="274" y1="48" x2="366" y2="48" stroke="#1D4ED8" strokeWidth="1.25" />

        {/* Dimension lines */}
        <line x1="120" y1="26" x2="520" y2="26" stroke="#52545C" strokeWidth="1" />
        <line x1="120" y1="20" x2="120" y2="32" stroke="#52545C" strokeWidth="1" />
        <line x1="250" y1="20" x2="250" y2="32" stroke="#52545C" strokeWidth="1" />
        <line x1="390" y1="20" x2="390" y2="32" stroke="#52545C" strokeWidth="1" />
        <line x1="520" y1="20" x2="520" y2="32" stroke="#52545C" strokeWidth="1" />
        <text x="185" y="21" textAnchor="middle" fill="#52545C" fontSize="10" fontFamily="monospace">
          4.20 m
        </text>
        <text x="320" y="21" textAnchor="middle" fill="#52545C" fontSize="10" fontFamily="monospace">
          4.20 m
        </text>
        <text x="455" y="21" textAnchor="middle" fill="#52545C" fontSize="10" fontFamily="monospace">
          4.20 m
        </text>
      </svg>

      <div className="flex items-center justify-between text-xs font-mono tabular-nums text-[#52545C] border-t border-[#D4D4CE] pt-3">
        <span>Cota +1.640 m · Serra da Mantiqueira</span>
        <span>Malha Modular 4,20 m</span>
      </div>
    </div>
  );
}
