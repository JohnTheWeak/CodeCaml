import type { TrackId } from '../types';

interface TrackLogoProps {
  track: TrackId;
  size?: number;
  className?: string;
}

export function TrackLogo({ track, size = 18, className = '' }: TrackLogoProps) {
  switch (track) {
    case 'python':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className={`shrink-0 ${className}`}
        >
          {/* Top blue snake */}
          <path
            d="M11.9 2C8.4 2 8.7 3.5 8.7 3.5V5.8H12.1V6.6H7.2C7.2 6.6 4.5 6.3 4.5 10.1C4.5 13.9 6.8 13.7 6.8 13.7H8.2V11.8C8.2 11.8 8.1 9.5 10.4 9.5H13.9C13.9 9.5 15.9 9.5 15.9 7.6V4.1C15.9 4.1 16.2 2 11.9 2Z"
            fill="#3776AB"
          />
          <circle cx="10.2" cy="4.2" r="0.85" fill="#FFFFFF" />
          {/* Bottom yellow snake */}
          <path
            d="M12.1 22C15.6 22 15.3 20.5 15.3 20.5V18.2H11.9V17.4H16.8C16.8 17.4 19.5 17.7 19.5 13.9C19.5 10.1 17.2 10.3 17.2 10.3H15.8V12.2C15.8 12.2 15.9 14.5 13.6 14.5H10.1C10.1 14.5 8.1 14.5 8.1 16.4V19.9C8.1 19.9 7.8 22 12.1 22Z"
            fill="#FFD43B"
          />
          <circle cx="13.8" cy="19.8" r="0.85" fill="#1D1D1F" />
        </svg>
      );

    case 'linux':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className={`shrink-0 ${className}`}
        >
          {/* Penguin body */}
          <path
            d="M12 2.2C9.2 2.2 7.6 4.2 7.6 7.1C7.6 8.8 6.3 10.4 5.5 12.6C4.7 14.8 5.2 17.8 6.8 19.2C8.1 20.3 10 20.8 12 20.8C14 20.8 15.9 20.3 17.2 19.2C18.8 17.8 19.3 14.8 18.5 12.6C17.7 10.4 16.4 8.8 16.4 7.1C16.4 4.2 14.8 2.2 12 2.2Z"
            fill="#2B2F36"
          />
          {/* White belly */}
          <ellipse cx="12" cy="14.5" rx="4.2" ry="5.1" fill="#F8FAFC" />
          {/* Eyes */}
          <circle cx="10.2" cy="6.6" r="1.25" fill="#FFFFFF" />
          <circle cx="13.8" cy="6.6" r="1.25" fill="#FFFFFF" />
          <circle cx="10.4" cy="6.6" r="0.6" fill="#111827" />
          <circle cx="13.6" cy="6.6" r="0.6" fill="#111827" />
          {/* Beak */}
          <path d="M10.1 8.5C11.2 8 12.8 8 13.9 8.5C13.5 9.8 12.8 10.4 12 10.4C11.2 10.4 10.5 9.8 10.1 8.5Z" fill="#F59E0B" />
          {/* Feet */}
          <ellipse cx="8.7" cy="20.6" rx="2.3" ry="1.15" fill="#F59E0B" />
          <ellipse cx="15.3" cy="20.6" rx="2.3" ry="1.15" fill="#F59E0B" />
        </svg>
      );

    case 'sql':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className={`shrink-0 ${className}`}
        >
          {/* Database cylinder */}
          <ellipse cx="12" cy="5.5" rx="7.5" ry="3" fill="#8B5CF6" />
          <path
            d="M4.5 5.5V10.5C4.5 12.16 7.86 13.5 12 13.5C16.14 13.5 19.5 12.16 19.5 10.5V5.5C19.5 7.16 16.14 8.5 12 8.5C7.86 8.5 4.5 7.16 4.5 5.5Z"
            fill="#7C3AED"
          />
          <path
            d="M4.5 11.2V16.8C4.5 18.46 7.86 19.8 12 19.8C16.14 19.8 19.5 18.46 19.5 16.8V11.2C19.5 12.86 16.14 14.2 12 14.2C7.86 14.2 4.5 12.86 4.5 11.2Z"
            fill="#6D28D9"
          />
          <ellipse cx="12" cy="5.5" rx="5.2" ry="1.5" fill="#C4B5FD" opacity="0.55" />
        </svg>
      );

    case 'powershell':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className={`shrink-0 ${className}`}
        >
          {/* Slanted PowerShell shell badge */}
          <path
            d="M5.4 4.2C5.6 3.5 6.3 3 7 3H19.6C20.6 3 21.3 3.9 21 4.9L18.6 19.8C18.4 20.5 17.7 21 17 21H4.4C3.4 21 2.7 20.1 3 19.1L5.4 4.2Z"
            fill="#0078D4"
          />
          <path
            d="M8.5 8.2L13.1 12L7.7 15.8"
            stroke="#FFFFFF"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M12.6 16.2H16.2"
            stroke="#FFFFFF"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
        </svg>
      );
  }
}
