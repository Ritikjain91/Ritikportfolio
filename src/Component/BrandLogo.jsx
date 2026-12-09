import React from 'react';

const BrandLogo = ({ className = '', idSuffix = 'nav' }) => {
  const gradId = `ritikGrad-${idSuffix}`;
  const dotGlowId = `dotGlow-${idSuffix}`;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 156 46"
      width="156"
      height="46"
      fill="none"
      className={className}
      aria-label="Ritik Jain Logo"
    >
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#DF8908" />
          <stop offset="50%" stopColor="#E92EC7" />
          <stop offset="100%" stopColor="#B415FF" />
        </linearGradient>
        <filter id={dotGlowId} x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="2.5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <path
        d="M 78 37 C 96 42, 122 43, 136 33 C 139 30, 144 34, 138 38 C 122 45, 92 44, 74 39 Z"
        fill={`url(#${gradId})`}
        opacity="0.95"
      />

      <text
        x="3"
        y="34"
        fill="currentColor"
        style={{
          fontFamily: "'Outfit', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
          fontSize: '34px',
          fontWeight: 900,
          letterSpacing: '3px'
        }}
      >
        RITIK
      </text>

      <circle
        cx="134"
        cy="29"
        r="5.5"
        fill={`url(#${gradId})`}
        filter={`url(#${dotGlowId})`}
      />
    </svg>
  );
};

export default BrandLogo;
