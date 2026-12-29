interface PopDisplayGraphicProps {
  className?: string;
}

export function PopDisplayGraphic({ className = '' }: PopDisplayGraphicProps) {
  return (
    <div
      role="img"
      aria-label="P.O.P. retail display standee, countertop dispenser, and dangler illustration"
      className={`relative overflow-hidden bg-gradient-to-br from-[#F4F2FD] via-[#EEF0FF] to-[#E3E1EC] border border-light-outline-variant flex items-center justify-center ${className}`}
    >
      <svg
        viewBox="0 0 400 260"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
        aria-hidden="true"
      >
        {/* Subtle drafting grid */}
        <defs>
          <pattern
            id="pop-grid"
            width="20"
            height="20"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 20 0 L 0 0 0 20"
              fill="none"
              stroke="#C8C5CB"
              strokeWidth="0.5"
              strokeOpacity="0.6"
            />
          </pattern>
        </defs>
        <rect width="400" height="260" fill="url(#pop-grid)" />

        {/* Crop / Registration Marks */}
        <g stroke="#0051D5" strokeWidth="1" strokeOpacity="0.55">
          <path d="M 18 28 H 28 M 23 23 V 33" />
          <path d="M 372 28 H 382 M 377 23 V 33" />
          <path d="M 18 232 H 28 M 23 227 V 237" />
          <path d="M 372 232 H 382 M 377 227 V 237" />
          <circle cx="23" cy="28" r="3.5" fill="none" />
          <circle cx="377" cy="28" r="3.5" fill="none" />
        </g>

        {/* Ground plane shadow */}
        <ellipse cx="200" cy="222" rx="142" ry="12" fill="#1A1B22" fillOpacity="0.08" />

        {/* Hanging Dangler */}
        <g>
          <line x1="94" y1="0" x2="94" y2="54" stroke="#77767B" strokeWidth="1.2" strokeDasharray="3 3" />
          <circle cx="94" cy="76" r="24" fill="#FFFFFF" stroke="#1A1B22" strokeWidth="1.5" />
          <circle cx="94" cy="76" r="17" fill="#0051D5" />
          <rect x="83" y="72" width="22" height="3" rx="1.5" fill="#FFFFFF" />
          <rect x="86" y="78" width="16" height="2.5" rx="1.25" fill="#EEF0FF" />
        </g>

        {/* Tall Floor Standee (center-left) */}
        <g>
          {/* Base kick */}
          <path d="M 134 216 L 196 216 L 204 206 L 142 206 Z" fill="#1A1B22" />
          {/* Header crown */}
          <rect x="134" y="42" width="62" height="34" rx="3" fill="#0051D5" />
          <path d="M 134 59 H 196" stroke="#FFFFFF" strokeOpacity="0.35" strokeWidth="1" />
          <rect x="144" y="51" width="32" height="4" rx="2" fill="#FFFFFF" />
          <rect x="144" y="60" width="22" height="3" rx="1.5" fill="#B4C5FF" />
          {/* Standee body */}
          <rect x="134" y="76" width="62" height="134" fill="#FFFFFF" stroke="#1A1B22" strokeWidth="1.5" />
          {/* 3 shelves with display units */}
          {[104, 140, 176].map((y) => (
            <g key={y}>
              <rect x="141" y={y} width="48" height="24" rx="2" fill="#F4F2FD" stroke="#C8C5CB" strokeWidth="1" />
              <rect x="145" y={y + 6} width="10" height="16" rx="1" fill="#0051D5" fillOpacity="0.85" />
              <rect x="159" y={y + 4} width="11" height="18" rx="1" fill="#1A1B22" fillOpacity="0.8" />
              <rect x="174" y={y + 7} width="10" height="15" rx="1" fill="#0051D5" fillOpacity="0.45" />
              <rect x="138" y={y + 24} width="54" height="4" rx="1" fill="#1A1B22" />
            </g>
          ))}
        </g>

        {/* Countertop Dispenser (right) */}
        <g>
          {/* Die-cut back riser */}
          <path d="M 228 118 C 228 106 238 98 250 98 H 302 C 314 98 324 106 324 118 V 164 H 228 V 118 Z" fill="#1A1B22" />
          <rect x="242" y="114" width="46" height="5" rx="2.5" fill="#FFFFFF" />
          <rect x="242" y="124" width="32" height="3.5" rx="1.75" fill="#0051D5" />
          <rect x="242" y="133" width="60" height="2" rx="1" fill="#77767B" />
          {/* Side fold wings */}
          <path d="M 228 148 L 214 176 V 214 H 228 Z" fill="#E8E7F1" stroke="#1A1B22" strokeWidth="1.2" />
          <path d="M 324 148 L 338 176 V 214 H 324 Z" fill="#E8E7F1" stroke="#1A1B22" strokeWidth="1.2" />
          {/* Front tray */}
          <rect x="214" y="176" width="124" height="40" rx="2" fill="#FFFFFF" stroke="#1A1B22" strokeWidth="1.5" />
          <path d="M 214 188 H 338" stroke="#0051D5" strokeWidth="3" />
          <rect x="228" y="198" width="52" height="4" rx="2" fill="#1A1B22" />
          <rect x="228" y="206" width="34" height="3" rx="1.5" fill="#77767B" />
          {/* Display boxes inside tray */}
          <rect x="234" y="152" width="18" height="24" rx="1.5" fill="#0051D5" />
          <rect x="256" y="148" width="20" height="28" rx="1.5" fill="#FFFFFF" stroke="#1A1B22" strokeWidth="1.2" />
          <rect x="280" y="154" width="18" height="22" rx="1.5" fill="#1A1B22" />
          <rect x="302" y="150" width="16" height="26" rx="1.5" fill="#0051D5" fillOpacity="0.65" />
        </g>

        {/* CMYK Calibration Swatch Bar */}
        <g transform="translate(36, 206)">
          <rect x="0" y="0" width="12" height="10" fill="#00AEEF" />
          <rect x="13" y="0" width="12" height="10" fill="#EC008C" />
          <rect x="26" y="0" width="12" height="10" fill="#FFF200" />
          <rect x="39" y="0" width="12" height="10" fill="#1A1B22" />
          <rect x="0" y="0" width="51" height="10" fill="none" stroke="#1A1B22" strokeWidth="0.6" strokeOpacity="0.3" />
        </g>

        {/* Subtle label */}
        <text
          x="36"
          y="232"
          fontFamily="Source Code Pro, monospace"
          fontSize="9"
          fill="#47464B"
          letterSpacing="0.8"
        >
          DIE-CUT P.O.P. STRUCTURAL KIT
        </text>
      </svg>
    </div>
  );
}
