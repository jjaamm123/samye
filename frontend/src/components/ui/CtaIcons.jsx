function IconSvg({ className, children }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {children}
    </svg>
  );
}

export function CompassIcon({ className }) {
  return (
    <IconSvg className={className}>
      <circle cx="12" cy="12" r="9" />
      <polygon points="15.5 8.5 13.4 13.4 8.5 15.5 10.6 10.6" />
    </IconSvg>
  );
}

export function FoldedMapIcon({ className }) {
  return (
    <IconSvg className={className}>
      <path d="M3 6.5l6-2.5 6 2.5 6-2.5v13.5l-6 2.5-6-2.5-6 2.5z" />
      <path d="M9 4v13.5M15 6.5V20" />
    </IconSvg>
  );
}

export function EnquireEnvelopeIcon({ className }) {
  return (
    <IconSvg className={className}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3 7l9 6 9-6" />
    </IconSvg>
  );
}

export function MountainPeakIcon({ className }) {
  return (
    <IconSvg className={className}>
      <path d="M3 19l6.5-11 4.5 7 3-4.5L21 19H3z" />
      <path d="M7.6 11.2l2.1 1.3 2.1-1.3" />
    </IconSvg>
  );
}

export function PaperPlaneIcon({ className }) {
  return (
    <IconSvg className={className}>
      <path d="M21 3L10 14" />
      <path d="M21 3l-6.5 18-3.8-7.7L3 9.5z" />
    </IconSvg>
  );
}

export function SuitcaseIcon({ className }) {
  return (
    <IconSvg className={className}>
      <rect x="4" y="7" width="16" height="13" rx="2" />
      <path d="M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
      <path d="M9 7v13M15 7v13" />
    </IconSvg>
  );
}

export function ItineraryListIcon({ className }) {
  return (
    <IconSvg className={className}>
      <rect x="5" y="4" width="14" height="17" rx="2" />
      <path d="M9 4.5h6M9 10h6M9 14h6M9 18h4" />
    </IconSvg>
  );
}

export function ViewEyeIcon({ className }) {
  return (
    <IconSvg className={className}>
      <path d="M2 12s3.8-6.5 10-6.5S22 12 22 12s-3.8 6.5-10 6.5S2 12 2 12z" />
      <circle cx="12" cy="12" r="2.75" />
    </IconSvg>
  );
}

export function SearchLensIcon({ className }) {
  return (
    <IconSvg className={className}>
      <circle cx="11" cy="11" r="6.5" />
      <path d="M16 16l4.5 4.5" />
    </IconSvg>
  );
}

export function ResetCycleIcon({ className }) {
  return (
    <IconSvg className={className}>
      <path d="M4 12a8 8 0 1 0 2.3-5.6L4 8.5" />
      <path d="M4 4v4.5h4.5" />
    </IconSvg>
  );
}
