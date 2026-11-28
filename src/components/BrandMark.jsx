import React from 'react';

export function BrandMark({ size = 34 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect width="40" height="40" rx="11" fill="#0F172A" />
      <path
        d="M8 23H13.5L16.5 14L20.5 27L24 18.5L26.5 23H32"
        stroke="#14B8A6"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="31" cy="11" r="3.2" fill="#F59E0B" />
    </svg>
  );
}
