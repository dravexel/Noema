import React from "react";

interface OrbitalLogoProps {
  className?: string;
  size?: number;
}

export function OrbitalLogo({ className = "", size = 24 }: OrbitalLogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <ellipse
        cx="16"
        cy="16"
        rx="12"
        ry="5.2"
        transform="rotate(-32 16 16)"
        stroke="var(--primary)"
        strokeWidth="1.6"
      />
      <ellipse
        cx="16"
        cy="16"
        rx="12"
        ry="5.2"
        transform="rotate(32 16 16)"
        stroke="var(--accent)"
        strokeOpacity="0.85"
        strokeWidth="1.4"
      />
      <circle cx="16" cy="16" r="2.8" fill="var(--text)" />
      <circle cx="25.2" cy="10.2" r="1.8" fill="var(--accent)" />
    </svg>
  );
}
