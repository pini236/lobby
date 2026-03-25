interface EmptyNotificationsIllustrationProps {
  className?: string
}

export function EmptyNotificationsIllustration({ className }: EmptyNotificationsIllustrationProps) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Bell body */}
      <path
        d="M60 18 C40 18 28 34 28 52 L28 72 L18 82 L102 82 L92 72 L92 52 C92 34 80 18 60 18 Z"
        fill="#475569"
        opacity="0.7"
      />

      {/* Bell inner shadow */}
      <path
        d="M60 24 C44 24 34 38 34 52 L34 70 L86 70 L86 52 C86 38 76 24 60 24 Z"
        fill="#334155"
        opacity="0.5"
      />

      {/* Bell top stem */}
      <rect x="56" y="10" width="8" height="12" rx="4" fill="#94a3b8" opacity="0.6" />

      {/* Clapper / ringer */}
      <circle cx="60" cy="90" r="8" fill="#475569" opacity="0.8" />
      <circle cx="60" cy="90" r="5" fill="#334155" opacity="0.7" />

      {/* ZZZ - sleeping */}
      <text
        x="76"
        y="36"
        fontSize="10"
        fill="#6366f1"
        opacity="0.6"
        fontFamily="sans-serif"
        fontWeight="bold"
      >
        z
      </text>
      <text
        x="84"
        y="26"
        fontSize="13"
        fill="#818cf8"
        opacity="0.5"
        fontFamily="sans-serif"
        fontWeight="bold"
      >
        z
      </text>
      <text
        x="94"
        y="14"
        fontSize="16"
        fill="#6366f1"
        opacity="0.4"
        fontFamily="sans-serif"
        fontWeight="bold"
      >
        z
      </text>

      {/* Horizontal line through bell (muted) */}
      <line
        x1="22"
        y1="100"
        x2="98"
        y2="100"
        stroke="#475569"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.4"
      />

      {/* Small stars / quiet dots */}
      <circle cx="25" cy="55" r="2" fill="#6366f1" opacity="0.3" />
      <circle cx="18" cy="42" r="1.5" fill="#94a3b8" opacity="0.3" />
      <circle cx="30" cy="35" r="1" fill="#6366f1" opacity="0.25" />
    </svg>
  )
}
