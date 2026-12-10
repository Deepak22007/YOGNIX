import React from 'react';
import type { FlipSpread } from '../data/yognixData';

export const SuitSvg: React.FC<{ suit: string; className?: string }> = ({
  suit,
  className = 'suit',
}) => {
  if (suit === '♦') {
    return (
      <svg className={className} viewBox="0 0 24 26" aria-hidden="true">
        <path d="M12 1.5 21 13l-9 11.5L3 13 12 1.5Z" />
      </svg>
    );
  }
  if (suit === '♥') {
    return (
      <svg className={className} viewBox="0 0 24 26" aria-hidden="true">
        <path d="M12 22.8S2.5 16.4 2.5 9.2A5.2 5.2 0 0 1 12 6.2a5.2 5.2 0 0 1 9.5 3c0 7.2-9.5 13.6-9.5 13.6Z" />
      </svg>
    );
  }
  if (suit === '♣') {
    return (
      <svg className={className} viewBox="0 0 24 26" aria-hidden="true">
        <path d="M12 2.2a4.4 4.4 0 0 0-3.4 7.2 4.5 4.5 0 1 0 1.9 7.8c-.3 2-.9 3.6-2.3 5h7.6c-1.4-1.4-2-3-2.3-5a4.5 4.5 0 1 0 1.9-7.8A4.4 4.4 0 0 0 12 2.2Z" />
      </svg>
    );
  }
  if (suit === '✦') {
    return (
      <svg className={className} viewBox="0 0 24 26" aria-hidden="true">
        <path d="M12 1.8 14.5 9.6 22 13l-7.5 3.4L12 24.2l-2.5-7.8L2 13l7.5-3.4L12 1.8Z" />
      </svg>
    );
  }
  return (
    <svg className={className} viewBox="0 0 24 26" aria-hidden="true">
      <path d="M12 1.6C8.4 6.3 3 9.4 3 14.3c0 3 2.2 5.1 5 5.1 1.2 0 2.3-.4 3.1-1.1-.2 1.7-.9 3-2.3 4.1h6.4c-1.4-1.1-2.1-2.4-2.3-4.1.8.7 1.9 1.1 3.1 1.1 2.8 0 5-2.1 5-5.1C21 9.4 15.6 6.3 12 1.6Z" />
    </svg>
  );
};

/** 3D sculpted bevelled metallic spade matching media/spade3d.webp */
export const Spade3dSvg: React.FC<{ size?: number }> = ({ size = 32 }) => {
  const uid = `spade3d-${size}`;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      aria-hidden="true"
      style={{
        display: 'block',
        flexShrink: 0,
        filter: 'drop-shadow(0 6px 12px rgba(0, 0, 0, 0.78))',
      }}
    >
      <defs>
        <linearGradient id={`${uid}-body`} x1="18%" y1="8%" x2="84%" y2="92%">
          <stop offset="0%" stopColor="#f3f4f6" />
          <stop offset="28%" stopColor="#9da3ac" />
          <stop offset="52%" stopColor="#2c3037" />
          <stop offset="78%" stopColor="#6c727c" />
          <stop offset="100%" stopColor="#17191d" />
        </linearGradient>
        <linearGradient id={`${uid}-rim`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
          <stop offset="50%" stopColor="#8d9299" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0.7" />
        </linearGradient>
        <radialGradient id={`${uid}-core`} cx="38%" cy="35%" r="55%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.35" />
          <stop offset="55%" stopColor="#1c1e23" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#090a0c" stopOpacity="0.88" />
        </radialGradient>
      </defs>
      <path
        d="M16 2.5C11.2 8.8 4.2 12.8 4.2 19c0 3.8 2.8 6.4 6.5 6.4 1.6 0 3-.5 4.1-1.4-.3 2.2-1.2 3.8-3 5.2h8.4c-1.8-1.4-2.7-3-3-5.2 1.1.9 2.5 1.4 4.1 1.4 3.7 0 6.5-2.6 6.5-6.4 0-6.2-7-10.2-11.8-16.5Z"
        fill={`url(#${uid}-body)`}
        stroke={`url(#${uid}-rim)`}
        strokeWidth="1.15"
      />
      <path
        d="M16 5.4C12.2 10.6 6.8 13.8 6.8 18.8c0 2.5 1.8 4.2 4.2 4.2 1.3 0 2.4-.5 3.3-1.3-.1 1.9-.6 3.5-1.5 4.9h6.4c-.9-1.4-1.4-3-1.5-4.9.9.8 2 1.3 3.3 1.3 2.4 0 4.2-1.7 4.2-4.2 0-5-5.4-8.2-9.2-13.4Z"
        fill={`url(#${uid}-core)`}
      />
    </svg>
  );
};

export const SwitcherSpadeSvg: React.FC = () => (
  <svg viewBox="0 0 24 24" width="1.3em" height="1.3em" fill="currentColor" aria-hidden="true">
    <path d="M12 1.6C8.4 6.3 3 9.4 3 14.3c0 3 2.2 5.1 5 5.1 1.2 0 2.3-.4 3.1-1.1-.2 1.7-.9 3-2.3 4.1h6.4c-1.4-1.1-2.1-2.4-2.3-4.1.8.7 1.9 1.1 3.1 1.1 2.8 0 5-2.1 5-5.1C21 9.4 15.6 6.3 12 1.6Z" />
  </svg>
);

export const SwitcherBookSvg: React.FC = () => (
  <svg viewBox="0 0 24 24" width="1.3em" height="1.3em" fill="currentColor" aria-hidden="true">
    <path
      fillRule="evenodd"
      d="M6.5 2H18a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2ZM7.6 2h1.5v20H7.6ZM14.7 8.3l2.9 3.7-2.9 3.7-2.9-3.7Z"
    />
  </svg>
);

export const LockSvg: React.FC<{ size?: number }> = ({ size = 12 }) => (
  <svg
    viewBox="0 0 24 24"
    width={size}
    height={size}
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    aria-hidden="true"
  >
    <rect x="5" y="11" width="14" height="10" rx="2" />
    <path d="M8 11V8a4 4 0 0 1 8 0v3" />
  </svg>
);

export const CloseSvg: React.FC = () => (
  <svg
    viewBox="0 0 24 24"
    width="18"
    height="18"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    aria-hidden="true"
  >
    <path d="M6 6l12 12M18 6L6 18" />
  </svg>
);

export const SamplePagesSpread: React.FC<{
  spreads: FlipSpread[];
  caption?: string;
}> = ({ spreads, caption = 'A look inside' }) => {
  const samplePages = spreads.slice(0, 3);
  return (
    <figure className="inside">
      <div className="inside-inner">
        <div className="mock-spread-stage" aria-label="Sample PDF pages preview">
          {samplePages.map((sp, idx) => (
            <div key={sp.pageNum} className={`mock-page mock-page-${idx}`}>
              <div className="mock-page-head">
                <span>{sp.sectionTag}</span>
                <span className="num">P.{sp.pageNum}</span>
              </div>
              <div className="mock-page-title">{sp.heading}</div>
              <p className="mock-page-body">{sp.body}</p>
              <div className="mock-page-items">
                {sp.items.map((item) => (
                  <div key={item.label} className="mock-page-row">
                    <strong>{item.label}</strong>
                    <span>{item.detail}</span>
                  </div>
                ))}
              </div>
              <div className="mock-page-foot">{sp.footerNote}</div>
            </div>
          ))}
        </div>
      </div>
      <figcaption>{caption}</figcaption>
    </figure>
  );
};
