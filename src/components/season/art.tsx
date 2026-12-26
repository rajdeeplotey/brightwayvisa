// The three drawings from docs/new-year-design, inlined. Decoration only.

export function SantaHat({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 42 36" aria-hidden className={className}>
      <path
        d="M6 27 C7 13 17 3 31 6 C36 7 38 11 37 15 C33 10 28 12 27 18 C26 22 28 25 30 27 Z"
        fill="#E8202E"
        stroke="#fff"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <rect x="2.5" y="24" width="31" height="9" rx="4.5" fill="#fff" />
      <circle cx="37" cy="16" r="4.6" fill="#fff" />
    </svg>
  );
}

function HollyLeaf({ transform }: { transform: string }) {
  return (
    <g transform={transform}>
      <path
        d="M0 0 C2 -3 4 -5 6 -6 C7 -4.5 8.5 -4.5 10 -7 C11.5 -4.5 13.5 -4.5 15 -6 C17 -4.5 19.5 -2.5 22 0 C19.5 2.5 17 4.5 15 6 C13.5 4.5 11.5 4.5 10 7 C8.5 4.5 7 4.5 6 6 C4 5 2 3 0 0 Z"
        fill="#2E9E68"
      />
      <path d="M1 0 H20" stroke="#1B6E48" strokeWidth=".9" fill="none" />
    </g>
  );
}

export function Holly({ className }: { className?: string }) {
  return (
    <svg viewBox="-25 -15 50 31" aria-hidden className={className}>
      <HollyLeaf transform="rotate(-22) translate(2 0)" />
      <HollyLeaf transform="rotate(198) translate(2 0)" />
      <circle cx="-1.5" cy="3.5" r="3.4" fill="#D51C26" />
      <circle cx="3.6" cy="-.6" r="3.4" fill="#E8202E" />
      <circle cx="-2.6" cy="-2.8" r="3.2" fill="#C5161F" />
      <circle cx="2.6" cy="-1.7" r=".9" fill="#fff" opacity=".85" />
      <circle cx="-2.4" cy="2.4" r=".8" fill="#fff" opacity=".7" />
    </svg>
  );
}

function Reindeer({ x, y, lead }: { x: number; y: number; lead?: boolean }) {
  const leg = {
    fill: "none",
    stroke: "#E3B079",
    strokeWidth: 2.2,
    strokeLinecap: "round",
  } as const;
  const body = { fill: "#E3B079", stroke: "#FFF3D6", strokeWidth: 0.7 };
  return (
    <g transform={`translate(${x} ${y})`}>
      <path className="la" d="M11 25 L7.5 34" {...leg} />
      <path className="lb" d="M13 25 L15.5 34" {...leg} />
      <path className="lb" d="M23 25 L20.5 34" {...leg} />
      <path className="la" d="M25 25 L28 34" {...leg} />
      <path
        d="M7.5 20 L4.6 17.4"
        stroke="#FFF3D6"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <ellipse cx="18" cy="22" rx="11" ry="5.2" {...body} />
      <path
        d="M26 20 C28 16 30 13 32 11 C34 9.5 37.5 10 39 12 L41 13.6 C41.6 14.6 40.6 15.6 39.4 15.4 L35.5 15 C34 18 32 22 28 24Z"
        {...body}
      />
      <path
        d="M33 10.5 C32 7 33 5 35 3.2 M33.3 7.4 L30.4 5.4 M34 5.2 L36.8 5.6"
        fill="none"
        stroke="#FFE9A8"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
      <path
        d="M27 18.6 L28.4 24.6"
        stroke="#fff"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <circle cx="28.6" cy="25.2" r="1.2" fill="#F2C14E" />
      <circle cx="36.4" cy="12.4" r=".65" fill="#2b1a0c" />
      {lead ? (
        <circle
          cx="41"
          cy="14.3"
          r="1.7"
          fill="#FF4B3E"
          stroke="#fff"
          strokeWidth=".4"
        />
      ) : (
        <circle cx="41" cy="14.3" r="1.2" fill="#2b1a0c" />
      )}
    </g>
  );
}

export function SantaSleigh({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 152 40" aria-hidden className={className}>
      <path
        d="M38.5 17 C52 21 60 21 88 21 M38.5 17 C60 23 96 22 133 19"
        fill="none"
        stroke="#FFE9A8"
        strokeWidth=".8"
      />
      <Reindeer x={62} y={2} />
      <Reindeer x={106} y={0} lead />
      {/* Runners and sack */}
      <path
        d="M3 37 H40 C46 37 49 33 49 28"
        fill="none"
        stroke="#FFE9A8"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path d="M12 37 V31 M34 37 V31" stroke="#FFE9A8" strokeWidth="1.6" />
      <path
        d="M8 16 C3 9 9 2 16 5 C21 7.5 21 14 18 19 Z"
        fill="#1E7A4C"
        stroke="#FFF3D6"
        strokeWidth=".7"
      />
      <circle cx="15.6" cy="5.2" r="1.3" fill="#FFE9A8" />
      {/* Santa's coat and arm */}
      <path
        d="M20 23 C19 15 22 11 27 11 C32 11 35 15 34 23 Z"
        fill="#A30F19"
        stroke="#fff"
        strokeWidth=".9"
      />
      <path d="M27 11.5 V23" stroke="#fff" strokeWidth="1.5" />
      <path
        d="M30 15 L38 17"
        stroke="#fff"
        strokeWidth="4.6"
        strokeLinecap="round"
      />
      <path
        d="M30 15 L37.4 16.9"
        stroke="#A30F19"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <circle cx="38.6" cy="17.1" r="1.7" fill="#fff" />
      {/* Sleigh */}
      <path
        d="M5 24 C3 16 7 12 12 14 C13 20 14 22 18 22 H36 C41 22 43 18 43 12 C49 15 49 28 40 31 H12 C8 31 6 28 5 24Z"
        fill="#F2C14E"
        stroke="#FFF3D6"
        strokeWidth=".8"
      />
      <path
        d="M10 27 H40"
        stroke="#C98A1B"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      {/* Head, beard and hat */}
      <circle cx="28" cy="7.5" r="3.7" fill="#F6C9A8" />
      <path
        d="M24.4 7.6 C24.2 13.4 32 13.4 31.7 7.6 C30 9.8 26.2 9.8 24.4 7.6Z"
        fill="#fff"
      />
      <circle cx="29.6" cy="6.9" r=".55" fill="#3b2a1a" />
      <path
        d="M25 3.4 C22 2 19.6 3 18.6 5.2"
        fill="none"
        stroke="#E8202E"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <path
        d="M24.4 5.5 C25.4 .8 30.6 .4 32 5.2 Z"
        fill="#E8202E"
        stroke="#fff"
        strokeWidth=".7"
      />
      <circle cx="18.2" cy="5.7" r="1.8" fill="#fff" />
      <path
        d="M24.2 5.7 H32.3"
        stroke="#fff"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
    </svg>
  );
}
