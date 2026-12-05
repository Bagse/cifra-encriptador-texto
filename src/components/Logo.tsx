export function Logo({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <rect x="2" y="2" width="44" height="44" rx="13" fill="currentColor" />
      <circle cx="24" cy="18.5" r="7" fill="var(--surface)" />
      <path d="M20 23.5h8l2.5 13.5h-13L20 23.5Z" fill="var(--surface)" />
      <path
        d="M24 27.5v5.5"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M35.5 13.5c2.5 2.5 2.5 6.5 0 9"
        stroke="var(--surface)"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity=".55"
      />
    </svg>
  );
}
