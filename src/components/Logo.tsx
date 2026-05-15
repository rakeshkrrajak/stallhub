export default function Logo({ size = 40, className = "" }: { size?: number; className?: string }) {
  return (
    <svg
      viewBox="0 0 90 90"
      width={size}
      height={size}
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="logoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style={{ stopColor: "#f97316" }} />
          <stop offset="100%" style={{ stopColor: "#fbbf24" }} />
        </linearGradient>
      </defs>
      <polygon
        points="45,2 82,24 82,66 45,88 8,66 8,24"
        fill="none"
        stroke="url(#logoGrad)"
        strokeWidth="3"
      />
      <path
        d="M25 62 L45 28 L65 62 Z"
        fill="url(#logoGrad)"
        opacity="0.15"
      />
      <path
        d="M25 62 L45 28 L65 62"
        fill="none"
        stroke="url(#logoGrad)"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <circle cx="45" cy="2" r="4" fill="#f97316" />
      <circle cx="82" cy="24" r="4" fill="#fb923c" />
      <circle cx="82" cy="66" r="4" fill="#fbbf24" />
      <circle cx="45" cy="88" r="4" fill="#fbbf24" />
      <circle cx="8" cy="66" r="4" fill="#fb923c" />
      <circle cx="8" cy="24" r="4" fill="#f97316" />
    </svg>
  );
}
