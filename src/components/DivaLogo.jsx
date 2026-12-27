import React from "react";

const DivaLogo = ({ className = "w-8 h-8" }) => (
  <svg
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M14 12H30C42.15 12 52 20.95 52 32C52 43.05 42.15 52 30 52H14V12Z"
      stroke="url(#diva-grad-outer)"
      strokeWidth="3.2"
      strokeLinejoin="round"
    />
    <path
      d="M21 19H30C37.73 19 44 24.82 44 32C44 39.18 37.73 45 30 45H21V19Z"
      stroke="#7C5CFC"
      strokeWidth="2.8"
      strokeLinejoin="round"
      strokeOpacity="0.92"
    />
    <path
      d="M28 26H30C33.31 26 36 28.69 36 32C36 35.31 33.31 38 30 38H28V26Z"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinejoin="round"
      strokeOpacity="0.88"
    />
    <defs>
      <linearGradient
        id="diva-grad-outer"
        x1="14"
        y1="12"
        x2="52"
        y2="52"
        gradientUnits="userSpaceOnUse"
      >
        <stop stopColor="#22D3EE" />
        <stop offset="1" stopColor="#7C5CFC" />
      </linearGradient>
    </defs>
  </svg>
);

export default DivaLogo;
