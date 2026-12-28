interface AssistantMarkProps {
  className?: string;
}

export function AssistantMark({ className }: AssistantMarkProps) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" focusable="false" className={className}>
      <path
        d="M12.5 6h7a9.5 9.5 0 0 1 9.5 9.5v1a9.5 9.5 0 0 1-9.5 9.5H4.5A1.5 1.5 0 0 1 3 24V15.5A9.5 9.5 0 0 1 12.5 6Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <circle className="mark-light" cx="20.5" cy="13.5" r="3.5" />
    </svg>
  );
}
