export default function CosmosMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 400 250"
      className={className}
      role="img"
      aria-label="Orbital diagram standing in for the MEEN COSMOS interface"
    >
      <defs>
        <radialGradient id="cosmos-core" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#E8E7E2" stopOpacity="0.95" />
          <stop offset="55%" stopColor="#A7DDE1" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#7770E8" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="cosmos-line" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#A7DDE1" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#7770E8" stopOpacity="0.15" />
        </linearGradient>
      </defs>

      <rect width="400" height="250" fill="#07080D" />
      {Array.from({ length: 40 }).map((_, index) => {
        const x = ((index * 97) % 389) + 5;
        const y = ((index * 61) % 239) + 5;
        const r = index % 7 === 0 ? 1.1 : 0.6;
        return <circle key={index} cx={x} cy={y} r={r} fill="#E8E7E2" opacity={0.18 + (index % 5) * 0.08} />;
      })}

      <circle cx="200" cy="125" r="92" fill="url(#cosmos-core)" opacity="0.55" />

      {[86, 66, 46].map((rx, index) => (
        <ellipse
          key={rx}
          cx="200"
          cy="125"
          rx={rx}
          ry={rx * 0.42}
          fill="none"
          stroke="url(#cosmos-line)"
          strokeWidth="0.8"
          transform={`rotate(${-18 + index * 12} 200 125)`}
        />
      ))}

      <circle cx="200" cy="125" r="16" fill="#0B0C12" stroke="#A7DDE1" strokeOpacity="0.55" strokeWidth="0.8" />
      <circle cx="200" cy="125" r="6" fill="#E8E7E2" opacity="0.9" />
      <circle cx="274" cy="104" r="4" fill="#7770E8" />
      <circle cx="128" cy="150" r="3" fill="#A7DDE1" opacity="0.8" />

      <text x="18" y="230" fill="#E8E7E2" fillOpacity="0.42" fontSize="8" letterSpacing="3.4" fontFamily="monospace">
        SOLAR SYSTEM
      </text>
      <text x="300" y="230" fill="#E8E7E2" fillOpacity="0.42" fontSize="8" letterSpacing="3.4" fontFamily="monospace">
        MEEN COSMOS
      </text>
    </svg>
  );
}
