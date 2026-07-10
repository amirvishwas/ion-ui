import React from "react";

export function Logo({ className }: { className?: string }) {
  return (
    <svg
      width="56"
      height="56"
      viewBox="0 0 56 56"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <defs>
        <clipPath id="ion-upper">
          <polygon points="0,0 56,0 56,35 0,21" />
        </clipPath>
        <clipPath id="ion-lower">
          <polygon points="0,21 56,35 56,56 0,56" />
        </clipPath>
      </defs>

      {/* Upper half */}
      <g clipPath="url(#ion-upper)" transform="translate(5,-4)">
        <rect x="18" y="9" width="20" height="38" rx="10" fill="currentColor" />
      </g>

      {/* Lower half */}
      <g clipPath="url(#ion-lower)" transform="translate(-5,4)">
        <rect x="18" y="9" width="20" height="38" rx="10" fill="currentColor" />
      </g>

      {/* Cut line */}
      <line
        x1="2"
        y1="22.5"
        x2="54"
        y2="34.5"
        stroke="currentColor"
        strokeWidth="1.5"
        opacity="0.5"
      />
    </svg>
  );
}
