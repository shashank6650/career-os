export function CompassMark({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} role="img" aria-label="Career OS compass mark">
      <circle cx="32" cy="32" r="29" fill="none" stroke="currentColor" strokeWidth="1.6" opacity="0.55" />
      <circle cx="32" cy="32" r="23" fill="none" stroke="currentColor" strokeWidth="0.9" opacity="0.35" strokeDasharray="2 3" />
      <path d="M32 6 L36.2 27.8 L58 32 L36.2 36.2 L32 58 L27.8 36.2 L6 32 L27.8 27.8 Z" fill="currentColor" opacity="0.92" />
      <path d="M32 14 L34.4 29.6 L50 32 L34.4 34.4 L32 50 L29.6 34.4 L14 32 L29.6 29.6 Z" fill="var(--card)" opacity="0.9" />
      <circle cx="32" cy="32" r="3.2" fill="currentColor" />
      <text x="32" y="3.5" textAnchor="middle" fontSize="4.4" fontWeight="800" fill="currentColor" fontFamily="Manrope, sans-serif">N</text>
    </svg>
  );
}
