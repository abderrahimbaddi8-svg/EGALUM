interface BrandMarkProps {
  variant?: 'light' | 'dark';
  className?: string;
}

export function BrandMark({ variant = 'light', className = '' }: BrandMarkProps) {
  const frameColor = variant === 'light' ? '#111827' : '#FFFFFF';
  const accentColor = '#D32F2F';

  return (
    <svg
      width="34"
      height="34"
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      <rect x="2" y="2" width="32" height="32" rx="6" stroke={frameColor} strokeWidth="2.5" />
      <rect x="9" y="9" width="18" height="3.2" rx="1" fill={frameColor} />
      <rect x="9" y="16.4" width="14" height="3.2" rx="1" fill={accentColor} />
      <rect x="9" y="23.8" width="18" height="3.2" rx="1" fill={frameColor} />
      <rect x="9" y="9" width="3.2" height="18" rx="1" fill={frameColor} />
    </svg>
  );
}
