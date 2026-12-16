import React, { useState } from 'react';
import { Compass } from 'lucide-react';

interface ArchitecturalVisualProps {
  src?: string;
  alt: string;
  title: string;
  subtitle?: string;
  blueprintVariant?: 'courtyard' | 'contour';
  className?: string;
}

export const ArchitecturalVisual: React.FC<ArchitecturalVisualProps> = ({
  src,
  alt,
  title,
  subtitle,
  blueprintVariant,
  className = 'w-full h-full object-cover',
}) => {
  const [hasError, setHasError] = useState(false);

  if (blueprintVariant === 'courtyard') {
    return (
      <div
        className="relative w-full h-full bg-[#ECECE7] text-[#111315] flex flex-col justify-between p-6 select-none overflow-hidden"
        role="img"
        aria-label={alt}
      >
        <div className="flex items-center justify-between text-[11px] font-mono tabular-nums text-[#5A606B] border-b border-[#D4D6DC] pb-2">
          <span>PRANCHA ARQ-04 · PLANTA TÉRREA</span>
          <span>ESC. 1:100</span>
        </div>

        <svg
          viewBox="0 0 400 220"
          className="w-full h-auto my-auto max-h-[220px]"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Grid lines */}
          <path d="M20 40 H380 M20 110 H380 M20 180 H380" stroke="#D5D7DD" strokeWidth="0.75" strokeDasharray="3 3" />
          <path d="M70 15 V205 M200 15 V205 M330 15 V205" stroke="#D5D7DD" strokeWidth="0.75" strokeDasharray="3 3" />

          {/* Outer masonry perimeter */}
          <rect x="44" y="34" width="312" height="152" stroke="#111315" strokeWidth="2.5" fill="#F7F7F5" />

          {/* Central courtyard cutout */}
          <rect x="148" y="72" width="104" height="76" stroke="#1E40AF" strokeWidth="1.5" fill="#ECECE7" />
          <line x1="148" y1="72" x2="252" y2="148" stroke="#1E40AF" strokeWidth="0.75" strokeDasharray="4 4" />
          <line x1="252" y1="72" x2="148" y2="148" stroke="#1E40AF" strokeWidth="0.75" strokeDasharray="4 4" />

          {/* Structural columns */}
          <rect x="66" y="34" width="6" height="6" fill="#111315" />
          <rect x="197" y="34" width="6" height="6" fill="#111315" />
          <rect x="327" y="34" width="6" height="6" fill="#111315" />
          <rect x="66" y="180" width="6" height="6" fill="#111315" />
          <rect x="197" y="180" width="6" height="6" fill="#111315" />
          <rect x="327" y="180" width="6" height="6" fill="#111315" />

          {/* Interior partitions */}
          <line x1="112" y1="34" x2="112" y2="186" stroke="#111315" strokeWidth="1.25" />
          <line x1="288" y1="34" x2="288" y2="186" stroke="#111315" strokeWidth="1.25" />

          {/* Dimension labels */}
          <text x="200" y="113" textAnchor="middle" fill="#1E40AF" fontSize="9" fontFamily="IBM Plex Mono, monospace">
            PÁTIO CENTRAL
          </text>
          <text x="78" y="113" textAnchor="middle" fill="#5A606B" fontSize="8" fontFamily="IBM Plex Mono, monospace">
            ACERVO
          </text>
          <text x="322" y="113" textAnchor="middle" fill="#5A606B" fontSize="8" fontFamily="IBM Plex Mono, monospace">
            LEITURA
          </text>
        </svg>

        <div className="flex items-center justify-between text-[11px] font-mono text-[#5A606B] border-t border-[#D4D6DC] pt-2">
          <span>{title}</span>
          <span>460 m²</span>
        </div>
      </div>
    );
  }

  if (blueprintVariant === 'contour') {
    return (
      <div
        className="relative w-full h-full bg-[#15181C] text-[#F7F7F5] flex flex-col justify-between p-6 select-none overflow-hidden"
        role="img"
        aria-label={alt}
      >
        <div className="flex items-center justify-between text-[11px] font-mono tabular-nums text-[#9AA1AC] border-b border-white/10 pb-2">
          <span>PRANCHA TOP-02 · IMPLANTAÇÃO</span>
          <span>COTA +742m</span>
        </div>

        <svg
          viewBox="0 0 400 220"
          className="w-full h-auto my-auto max-h-[220px]"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Topographic contour curves */}
          <path d="M10 185 Q 110 155, 220 170 T 390 130" stroke="#2D333B" strokeWidth="1" />
          <path d="M10 150 Q 120 120, 230 135 T 390 95" stroke="#2D333B" strokeWidth="1" />
          <path d="M10 115 Q 130 85, 240 100 T 390 60" stroke="#2D333B" strokeWidth="1" />
          <path d="M10 80 Q 140 50, 250 65 T 390 25" stroke="#2D333B" strokeWidth="1" />

          {/* Three displaced volumes */}
          <rect x="48" y="96" width="96" height="44" stroke="#F7F7F5" strokeWidth="1.75" fill="#1F242B" />
          <rect x="164" y="68" width="88" height="48" stroke="#F7F7F5" strokeWidth="1.75" fill="#1F242B" />
          <rect x="272" y="104" width="80" height="42" stroke="#F7F7F5" strokeWidth="1.75" fill="#1F242B" />

          {/* Connecting covered walkway */}
          <path d="M144 110 H164 M252 92 H272" stroke="#60A5FA" strokeWidth="2.5" />

          {/* North arrow */}
          <g transform="translate(352, 34)">
            <circle cx="0" cy="0" r="12" stroke="#9AA1AC" strokeWidth="1" />
            <path d="M0 -8 L3 4 L0 1 L-3 4 Z" fill="#60A5FA" />
          </g>

          <text x="96" y="121" textAnchor="middle" fill="#D1D5DB" fontSize="8" fontFamily="IBM Plex Mono, monospace">
            ESTAR
          </text>
          <text x="208" y="95" textAnchor="middle" fill="#D1D5DB" fontSize="8" fontFamily="IBM Plex Mono, monospace">
            ÍNTIMO
          </text>
          <text x="312" y="128" textAnchor="middle" fill="#D1D5DB" fontSize="8" fontFamily="IBM Plex Mono, monospace">
            HÓSPEDES
          </text>
        </svg>

        <div className="flex items-center justify-between text-[11px] font-mono text-[#9AA1AC] border-t border-white/10 pt-2">
          <span>{title}</span>
          <span>690 m²</span>
        </div>
      </div>
    );
  }

  if (!src || hasError) {
    return (
      <div
        className="w-full h-full bg-gradient-to-br from-[#ECECE7] to-[#DFDFD8] flex flex-col items-center justify-center p-6 text-center text-[#111315]"
        role="img"
        aria-label={alt}
      >
        <Compass className="w-7 h-7 text-[#1E40AF] mb-3" strokeWidth={1.5} />
        <p className="font-display font-semibold text-base tracking-tight">{title}</p>
        {subtitle && <p className="text-xs text-[#5A606B] mt-1">{subtitle}</p>}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
};
