export function OleumMark({ size = 18, color }: { size?: number; color?: string }) {
  return (
    <span className="inline-flex items-center gap-2.5" style={{ color: color || "var(--fg)" }}>
      <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden>
        <rect x="1" y="1" width="22" height="22" rx="2" fill="none" stroke="currentColor" strokeWidth="1.2" />
        <path d="M12 6 C 15 10, 16 13, 12 17 C 8 13, 9 10, 12 6 Z" fill="currentColor" />
      </svg>
      <span className="brand-wordmark">OLEUM</span>
    </span>
  );
}
