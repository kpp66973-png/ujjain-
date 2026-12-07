export function SacredMotif({
  type,
  className = 'w-12 h-12',
}: {
  type: 'surya' | 'kalash' | 'navagraha' | 'om-lotus';
  className?: string;
}) {
  if (type === 'surya') {
    return (
      <svg
        viewBox="0 0 64 64"
        fill="none"
        className={className}
        aria-hidden="true"
      >
        <circle cx="32" cy="32" r="11" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="32" cy="32" r="4" fill="currentColor" opacity="0.28" />
        <path
          d="M32 6v10M32 48v10M6 32h10M48 32h10M13.6 13.6l7.1 7.1M43.3 43.3l7.1 7.1M50.4 13.6l-7.1 7.1M20.7 43.3l-7.1 7.1"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <circle
          cx="32"
          cy="32"
          r="20"
          stroke="currentColor"
          strokeWidth="0.9"
          strokeDasharray="2 4"
          opacity="0.6"
        />
      </svg>
    );
  }

  if (type === 'kalash') {
    return (
      <svg
        viewBox="0 0 64 64"
        fill="none"
        className={className}
        aria-hidden="true"
      >
        <path
          d="M32 10c-4.5 4.2-6 8.5-5 12h10c1-3.5-.5-7.8-5-12Z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path
          d="M27 21c-5.5-2.5-10-1.5-12.5 1.5 3.8 1.6 7.8 2 11.2 1.2M37 21c5.5-2.5 10-1.5 12.5 1.5-3.8 1.6-7.8 2-11.2 1.2"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M23 26h18l-2 4c6 3.5 9 9.2 9 14.5 0 6.8-5.5 11.5-16 11.5S16 51.3 16 44.5C16 39.2 19 33.5 25 30l-2-4Z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path
          d="M24 39h16M25 46h14"
          stroke="currentColor"
          strokeWidth="1"
          strokeLinecap="round"
          opacity="0.55"
        />
      </svg>
    );
  }

  if (type === 'navagraha') {
    return (
      <svg
        viewBox="0 0 64 64"
        fill="none"
        className={className}
        aria-hidden="true"
      >
        <rect
          x="14"
          y="14"
          width="36"
          height="36"
          stroke="currentColor"
          strokeWidth="1.3"
          opacity="0.7"
        />
        <rect
          x="14"
          y="14"
          width="36"
          height="36"
          transform="rotate(45 32 32)"
          stroke="currentColor"
          strokeWidth="1.3"
        />
        <circle cx="32" cy="32" r="6.5" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="32" cy="32" r="2" fill="currentColor" />
        <circle cx="32" cy="14" r="1.8" fill="currentColor" opacity="0.75" />
        <circle cx="32" cy="50" r="1.8" fill="currentColor" opacity="0.75" />
        <circle cx="14" cy="32" r="1.8" fill="currentColor" opacity="0.75" />
        <circle cx="50" cy="32" r="1.8" fill="currentColor" opacity="0.75" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 120 20"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path d="M0 10h42M78 10h42" stroke="currentColor" strokeWidth="1" opacity="0.45" />
      <path
        d="M60 3l5 7-5 7-5-7 5-7Z"
        stroke="currentColor"
        strokeWidth="1.2"
        opacity="0.85"
      />
      <circle cx="48" cy="10" r="1.5" fill="currentColor" opacity="0.6" />
      <circle cx="72" cy="10" r="1.5" fill="currentColor" opacity="0.6" />
    </svg>
  );
}
