const LETTERS = ['a', 'e', 'i', 'o', 'u', 'a', 'e', 'i', 'o', 'u', 'a', 'e', 'i', 'o', 'u'];

export function CipherDial({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true" focusable="false">
      <circle cx="100" cy="100" r="92" fill="none" stroke="currentColor" strokeWidth="1" />
      <circle
        cx="100"
        cy="100"
        r="74"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
        strokeDasharray="2 7"
      />
      <circle cx="100" cy="100" r="50" fill="none" stroke="currentColor" strokeWidth="1" />
      {LETTERS.map((letter, index) => {
        const angle = (index / LETTERS.length) * Math.PI * 2 - Math.PI / 2;
        const x = 100 + Math.cos(angle) * 83;
        const y = 100 + Math.sin(angle) * 83;
        return (
          <text
            key={`${letter}-${index}`}
            x={x}
            y={y}
            textAnchor="middle"
            dominantBaseline="central"
            fontSize="9"
            fill="currentColor"
            className="font-mono"
            transform={`rotate(${(index / LETTERS.length) * 360} ${x} ${y})`}
          >
            {letter}
          </text>
        );
      })}
      <path d="M100 40v120M40 100h120" stroke="currentColor" strokeWidth="1" opacity=".35" />
      <circle cx="100" cy="100" r="6" fill="currentColor" opacity=".5" />
      <path d="M100 100 150 50" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="150" cy="50" r="4" fill="currentColor" />
    </svg>
  );
}
