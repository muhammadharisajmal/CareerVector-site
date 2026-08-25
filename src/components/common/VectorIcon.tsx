import React from 'react';

interface VectorIconProps {
  className?: string;
  size?: number;
}

export function VectorIcon({ className = "w-7 h-7", size = 28 }: VectorIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <rect width="32" height="32" rx="9" fill="url(#vector-grad)" />
      {/* Outer directional vector paths */}
      <path
        d="M9 22L16 15L23 22"
        stroke="white"
        strokeOpacity="0.4"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M9 16L16 9L23 16"
        stroke="white"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Dynamic vector node */}
      <circle cx="16" cy="9" r="2" fill="#60A5FA" />
      <defs>
        <linearGradient id="vector-grad" x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
          <stop stopColor="#2563EB" />
          <stop offset="1" stopColor="#1E3A8A" />
        </linearGradient>
      </defs>
    </svg>
  );
}
