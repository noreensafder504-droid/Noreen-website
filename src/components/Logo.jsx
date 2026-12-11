/** NS monogram: gradient tile, white N, aqua S, soft gloss. */
export default function Logo() {
  return (
    <svg viewBox="0 0 56 56" aria-hidden="true">
      <defs>
        <linearGradient id="lg-g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#5b86ff" /><stop offset=".55" stopColor="#2f54eb" /><stop offset="1" stopColor="#7c5cff" /></linearGradient>
        <linearGradient id="lg-s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity=".38" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient>
      </defs>
      <rect width="56" height="56" rx="16" fill="url(#lg-g)" />
      <path d="M0 16A16 16 0 0 1 16 0H40A16 16 0 0 1 56 16V26Q28 34 0 26Z" fill="url(#lg-s)" />
      <path d="M10 40V16L24 40V16" fill="none" stroke="#fff" strokeWidth="4.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M45 21C45 14.5 31 14 31 21.5C31 29 46 27 46 34.5C46 42 31.5 41.5 31 34.5" fill="none" stroke="#a8f1ff" strokeWidth="4.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
