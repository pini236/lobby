interface EmptyCalendarIllustrationProps {
  className?: string
}

export function EmptyCalendarIllustration({ className }: EmptyCalendarIllustrationProps) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Calendar body */}
      <rect x="10" y="20" width="100" height="90" rx="10" fill="#334155" opacity="0.8" />

      {/* Calendar header */}
      <rect x="10" y="20" width="100" height="28" rx="10" fill="#475569" opacity="0.9" />
      <rect x="10" y="36" width="100" height="12" rx="0" fill="#475569" opacity="0.9" />

      {/* Binding rings */}
      <rect x="35" y="12" width="8" height="20" rx="4" fill="#94a3b8" opacity="0.7" />
      <rect x="77" y="12" width="8" height="20" rx="4" fill="#94a3b8" opacity="0.7" />

      {/* Month label area */}
      <rect x="30" y="27" width="60" height="8" rx="3" fill="#6366f1" opacity="0.4" />

      {/* Day grid - empty squares */}
      {[0, 1, 2, 3, 4, 5, 6].map((col) => (
        <rect
          key={`header-${col}`}
          x={14 + col * 14}
          y={52}
          width="10"
          height="6"
          rx="1"
          fill="#475569"
          opacity="0.5"
        />
      ))}

      {/* Week rows - empty day cells */}
      {[0, 1, 2, 3].map((row) =>
        [0, 1, 2, 3, 4, 5, 6].map((col) => (
          <rect
            key={`cell-${row}-${col}`}
            x={14 + col * 14}
            y={62 + row * 13}
            width="10"
            height="10"
            rx="2"
            fill="#475569"
            opacity="0.2"
          />
        ))
      )}

      {/* Sad face / empty indicator */}
      <circle cx="60" cy="82" r="16" fill="#334155" opacity="0" />

      {/* Dashed circle hint */}
      <circle
        cx="60"
        cy="82"
        r="14"
        stroke="#6366f1"
        strokeWidth="1.5"
        strokeDasharray="4 3"
        opacity="0.4"
      />

      {/* Question mark inside */}
      <text
        x="60"
        y="87"
        textAnchor="middle"
        fontSize="14"
        fill="#6366f1"
        opacity="0.5"
        fontFamily="sans-serif"
        fontWeight="bold"
      >
        ?
      </text>
    </svg>
  )
}
