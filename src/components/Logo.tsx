export default function Logo({ size = 40, className = "" }: { size?: number; className?: string }) {
  return (
    <svg
      viewBox="0 0 80 70"
      width={size}
      height={size * 0.875}
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="tentGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style={{ stopColor: "#f97316" }} />
          <stop offset="100%" style={{ stopColor: "#ea580c" }} />
        </linearGradient>
      </defs>
      {/* Flag pole */}
      <line x1="40" y1="2" x2="40" y2="18" stroke="#f97316" strokeWidth="1.5" />
      {/* Flag */}
      <polygon points="41,3 52,7 41,11" fill="#f97316" />
      {/* Tent body */}
      <polygon points="40,18 12,58 68,58" fill="url(#tentGrad)" />
      {/* White stripes on tent */}
      <line x1="40" y1="18" x2="22" y2="58" stroke="white" strokeWidth="1.8" opacity="0.85" />
      <line x1="40" y1="18" x2="40" y2="58" stroke="white" strokeWidth="1.8" opacity="0.85" />
      <line x1="40" y1="18" x2="58" y2="58" stroke="white" strokeWidth="1.8" opacity="0.85" />
      {/* Scalloped awning */}
      <path
        d="M8,58 Q16,66 24,58 Q32,66 40,58 Q48,66 56,58 Q64,66 72,58"
        fill="none"
        stroke="#f97316"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}
