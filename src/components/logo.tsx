export function Logo({ className = "w-10 h-10" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={`shrink-0 ${className}`} role="img" aria-label="Vhumatshelo Skills Development logo">
      <circle cx="32" cy="32" r="32" fill="#245C3A"/>
      <circle cx="32" cy="28" r="15" fill="#F2B632"/>
      <path d="M3.5 46.5C13 38 23 36 32 36s19 2 28.5 10.5C55 57 44.5 64 32 64S9 57 3.5 46.5Z" fill="#7DAF45"/>
      <path d="M32 40C26 47 20 54 16 60M32 40v24M32 40c6 7 12 14 16 20" stroke="#245C3A" strokeWidth="3" fill="none"/>
      <path d="M32 40V22" stroke="#245C3A" strokeWidth="3.5" strokeLinecap="round" fill="none"/>
      <path d="M31 30C20 31 14 25 13 16c11-1 18 4 18 14Z" fill="#3F8F4E" stroke="#fff" strokeWidth="1.5"/>
      <path d="M33 25c0-11 7-17 19-17 0 11-7 18-19 17Z" fill="#3F8F4E" stroke="#fff" strokeWidth="1.5"/>
    </svg>
  );
}
