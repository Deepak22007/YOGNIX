import React from 'react';
import type { CoverVariant } from '../data/yognixData';
import { Spade3dSvg } from './SuitIcons';

interface BookCover3DProps {
  suit: string;
  label: string;
  weeksLabel?: string;
  variant?: CoverVariant;
  size?: 'sm' | 'lg' | 'hero-lg';
  isFullDeck?: boolean;
  floating?: boolean;
}

const FacetedSuit3D: React.FC<{
  suit: string;
  variant: CoverVariant;
  sizePx: number;
}> = ({ suit, variant, sizePx }) => {
  const uid = `fsuit-${variant}-${sizePx}`;

  // Faceted black crystal Diamond (Lean / Hatha Blueprint)
  if (suit === '♦') {
    return (
      <svg
        width={sizePx}
        height={sizePx * 1.15}
        viewBox="0 0 40 46"
        aria-hidden="true"
        style={{ filter: 'drop-shadow(0 6px 10px rgba(0,0,0,0.45))' }}
      >
        <defs>
          <linearGradient id={`${uid}-l`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#6b7280" />
            <stop offset="50%" stopColor="#1f2329" />
            <stop offset="100%" stopColor="#08090b" />
          </linearGradient>
          <linearGradient id={`${uid}-r`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1b1e24" />
            <stop offset="100%" stopColor="#050607" />
          </linearGradient>
        </defs>
        <polygon points="20,2 37,23 20,44 3,23" fill={`url(#${uid}-r)`} />
        <polygon points="20,2 20,44 3,23" fill={`url(#${uid}-l)`} />
        <polygon points="20,5 8,23 20,23" fill="rgba(255,255,255,0.22)" />
        <polygon
          points="20,2 37,23 20,44 3,23"
          fill="none"
          stroke="rgba(255,255,255,0.4)"
          strokeWidth="0.9"
        />
      </svg>
    );
  }

  // Sculpted liquid-chrome Heart (Mass / Power Blueprint)
  if (suit === '♥') {
    return (
      <svg
        width={sizePx}
        height={sizePx * 1.1}
        viewBox="0 0 40 42"
        aria-hidden="true"
        style={{ filter: 'drop-shadow(0 8px 14px rgba(0,0,0,0.85))' }}
      >
        <defs>
          <linearGradient id={`${uid}-h`} x1="15%" y1="10%" x2="85%" y2="90%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="35%" stopColor="#b9bfc7" />
            <stop offset="60%" stopColor="#3c414a" />
            <stop offset="100%" stopColor="#dfe2e7" />
          </linearGradient>
        </defs>
        <path
          d="M20 37.5S4 27 4 15.2A8.6 8.6 0 0 1 20 10.2a8.6 8.6 0 0 1 16 5C36 27 20 37.5 20 37.5Z"
          fill={`url(#${uid}-h)`}
          stroke="rgba(255,255,255,0.75)"
          strokeWidth="1"
        />
        <path
          d="M11 11.5c2.2-1.8 5.2-1.4 7 .8"
          fill="none"
          stroke="rgba(255,255,255,0.85)"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  // Split-contrast 3D Club straddling diagonal (Hybrid / Vinyasa Blueprint)
  if (suit === '♣') {
    return (
      <svg
        width={sizePx}
        height={sizePx * 1.1}
        viewBox="0 0 40 42"
        aria-hidden="true"
        style={{ filter: 'drop-shadow(0 6px 12px rgba(0,0,0,0.65))' }}
      >
        <defs>
          <linearGradient id={`${uid}-c`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f3f4f6" />
            <stop offset="48%" stopColor="#9da3ac" />
            <stop offset="51%" stopColor="#23262c" />
            <stop offset="100%" stopColor="#090a0c" />
          </linearGradient>
        </defs>
        <path
          d="M20 4a7.3 7.3 0 0 0-5.6 12 7.5 7.5 0 1 0 3.2 13c-.5 3.3-1.5 6-3.8 8.3h12.4c-2.3-2.3-3.3-5-3.8-8.3a7.5 7.5 0 1 0 3.2-13A7.3 7.3 0 0 0 20 4Z"
          fill={`url(#${uid}-c)`}
          stroke="rgba(255,255,255,0.55)"
          strokeWidth="0.95"
        />
      </svg>
    );
  }

  // Sculpted 3D liquid-chrome Spade (Recomp / Restorative Blueprint)
  return <Spade3dSvg size={sizePx} />;
};

/**
 * 3D extruded hardcover matching the 5 exact cover finishes, alternating thumbnail
 * tilt angles, legible modal typography, and smooth glare wave of willjordanfit.com.
 */
export const BookCover3D: React.FC<BookCover3DProps> = ({
  suit,
  label,
  weeksLabel = '12 WEEKS',
  variant = 'black',
  size = 'sm',
  isFullDeck = false,
  floating = false,
}) => {
  const sizeClass = size === 'sm' ? '' : size;
  const isHero = size === 'hero-lg';
  const [wordTop, wordBottom = 'BLUEPRINT'] = label.split('\n');

  const isLightCover = variant === 'silver';
  const isSplitCover = variant === 'split';
  // Lean (silver) & Hybrid (split) thumbnails angle slightly left-facing matching reference
  const tiltLeft = !isHero && (variant === 'silver' || variant === 'split');

  let coverBackground =
    'linear-gradient(145deg, #222429 0%, #0b0c0f 58%, #181a1e 100%)';
  let backgroundSize: string | undefined;

  if (variant === 'silver') {
    coverBackground = [
      'repeating-linear-gradient(0deg, rgba(0,0,0,0.045) 0 1px, transparent 1px 3px)',
      'linear-gradient(155deg, #eceef1 0%, #b7bdc6 44%, #828893 76%, #d5d9df 100%)',
    ].join(', ');
  } else if (variant === 'obsidian') {
    coverBackground = [
      'repeating-linear-gradient(0deg, rgba(255,255,255,0.018) 0 1px, transparent 1px 3px)',
      'linear-gradient(145deg, #24272d 0%, #0a0b0e 58%, #181a1f 100%)',
    ].join(', ');
  } else if (variant === 'split') {
    coverBackground = [
      'linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px)',
      'linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px)',
      'linear-gradient(130deg, rgba(14,16,20,0.97) 0%, rgba(9,10,13,0.97) 49.4%, rgba(229,232,237,0.96) 50.4%, rgba(168,174,183,0.96) 100%)',
    ].join(', ');
    backgroundSize = '12px 12px, 12px 12px, 100% 100%';
  } else if (variant === 'black') {
    coverBackground = [
      'linear-gradient(rgba(255,255,255,0.045) 1px, transparent 1px)',
      'linear-gradient(90deg, rgba(255,255,255,0.045) 1px, transparent 1px)',
      'linear-gradient(145deg, #1d1f24 0%, #090a0c 60%, #15171c 100%)',
    ].join(', ');
    backgroundSize = '12px 12px, 12px 12px, 100% 100%';
  } else if (variant === 'deck') {
    coverBackground = [
      'repeating-linear-gradient(0deg, rgba(255,255,255,0.014) 0 1px, transparent 1px 3px)',
      'linear-gradient(145deg, #212329 0%, #090a0d 58%, #16181e 100%)',
    ].join(', ');
  }

  const inkColor = isLightCover ? '#111215' : '#f4f5f7';
  const subInkColor = isLightCover ? '#23262c' : '#c9cdd2';

  return (
    <div className="v3d-thumb" aria-hidden="true">
      <div
        className={`book-3d-wrap ${tiltLeft ? 'tilt-left' : ''} ${floating ? 'floating' : ''}`}
      >
        {floating && <div className="book-3d-shadow" />}

        <div
          className={`book-3d ${sizeClass} ${isFullDeck ? 'is-deck' : ''}`}
          style={{
            background: coverBackground,
            backgroundSize,
            borderColor: isLightCover
              ? 'rgba(255, 255, 255, 0.78)'
              : 'rgba(255, 255, 255, 0.34)',
          }}
        >
          {/* Glare sweep & wave sheen layers */}
          <div className="book-3d-fx">
            <div className="book-3d-wave" />
            <div className="book-3d-glare" />
          </div>

          {/* Left spine hinge crease */}
          <div className="book-3d-spine-groove" />

          {/* Extruded layered page stack on right */}
          <div className="book-3d-pages" />

          {/* Recessed inner perimeter border frame */}
          <div
            className="book-3d-inset"
            style={{
              borderColor: isLightCover ? 'rgba(0,0,0,0.22)' : 'rgba(255,255,255,0.18)',
            }}
          />
          {isFullDeck && isHero && <div className="book-3d-deck-inset" />}

          {/* Top Title Block */}
          <div
            style={{
              position: 'relative',
              zIndex: 4,
              width: '100%',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              marginTop: isHero ? 6 : 2,
            }}
          >
            {isFullDeck && (
              <span
                style={{
                  fontFamily: 'var(--wide)',
                  fontSize: isHero ? '0.58rem' : '0.28rem',
                  fontWeight: 700,
                  letterSpacing: '0.24em',
                  color: '#d9dce0',
                  marginBottom: 2,
                }}
              >
                THE FULL
              </span>
            )}
            <div
              style={{
                fontFamily: 'var(--display)',
                fontWeight: 900,
                textTransform: 'uppercase',
                lineHeight: 0.88,
                letterSpacing: '0.02em',
                fontSize: isHero
                  ? isFullDeck
                    ? '2.8rem'
                    : wordTop.length > 7
                      ? '2.35rem'
                      : '3rem'
                  : size === 'lg'
                    ? '1.42rem'
                    : wordTop.length > 7
                      ? '0.72rem'
                      : '0.96rem',
                color: isSplitCover ? '#ffffff' : inkColor,
                textShadow: isSplitCover
                  ? '0 2px 6px rgba(0,0,0,0.9)'
                  : isLightCover
                    ? '0 1px 0 rgba(255,255,255,0.45)'
                    : '0 2px 10px rgba(0,0,0,0.75)',
              }}
            >
              {isFullDeck ? 'DECK' : wordTop}
            </div>

            <div
              style={{
                fontFamily: 'var(--wide)',
                fontWeight: 700,
                textTransform: 'uppercase',
                fontSize: isHero ? '0.56rem' : size === 'lg' ? '0.28rem' : '0.24rem',
                letterSpacing: isHero ? '0.24em' : '0.14em',
                color: isSplitCover ? '#ecedef' : subInkColor,
                marginTop: isHero ? 5 : 2,
                borderTop:
                  variant === 'obsidian' || variant === 'black' || isFullDeck
                    ? `1px solid ${isLightCover ? 'rgba(0,0,0,0.22)' : 'rgba(255,255,255,0.26)'}`
                    : 'none',
                paddingTop: variant === 'obsidian' || variant === 'black' || isFullDeck ? 3 : 0,
              }}
            >
              {isFullDeck ? 'ALL FOUR BLUEPRINTS' : wordBottom}
            </div>
          </div>

          {/* Center Embossed 3D Suit / Concentric Rings / 2x2 Tile Grid */}
          {isFullDeck ? (
            <div
              style={{
                position: 'relative',
                zIndex: 4,
                display: 'grid',
                gridTemplateColumns: 'repeat(2, 1fr)',
                gap: isHero ? 7 : 4,
                padding: isHero ? '6px' : '2px',
              }}
            >
              {[
                {
                  suit: '♠',
                  v: 'black' as const,
                  bg: 'linear-gradient(145deg, #1b1d22, #090a0c)',
                },
                {
                  suit: '♦',
                  v: 'silver' as const,
                  bg: 'linear-gradient(145deg, #e5e7eb, #a8aeb8)',
                },
                {
                  suit: '♥',
                  v: 'obsidian' as const,
                  bg: 'radial-gradient(circle, #2a2d34, #090a0c)',
                },
                {
                  suit: '♣',
                  v: 'split' as const,
                  bg: 'linear-gradient(132deg, #121316 49%, #d4d8df 51%)',
                },
              ].map((tile) => (
                <div
                  key={tile.suit}
                  style={{
                    width: isHero ? 42 : 18,
                    height: isHero ? 42 : 18,
                    borderRadius: isHero ? 7 : 3,
                    background: tile.bg,
                    border: '1px solid rgba(255,255,255,0.32)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <FacetedSuit3D
                    suit={tile.suit}
                    variant={tile.v}
                    sizePx={isHero ? 20 : 9}
                  />
                </div>
              ))}
            </div>
          ) : (
            <div
              style={{
                position: 'relative',
                zIndex: 4,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: isHero ? 78 : 28,
                height: isHero ? 78 : 28,
                borderRadius: '50%',
                border:
                  variant === 'obsidian' && isHero
                    ? '1px solid rgba(255,255,255,0.22)'
                    : 'none',
                boxShadow:
                  variant === 'obsidian' && isHero
                    ? '0 0 0 11px rgba(255,255,255,0.06), 0 0 0 22px rgba(255,255,255,0.035)'
                    : undefined,
              }}
            >
              <FacetedSuit3D
                suit={suit}
                variant={variant}
                sizePx={isHero ? 40 : 14}
              />
            </div>
          )}

          {/* Crisp legible bottom rule stamp on hero & Full Deck; subtle clean line on small thumbs */}
          {isHero || size === 'lg' ? (
            <div
              style={{
                position: 'relative',
                zIndex: 4,
                fontFamily: 'var(--wide)',
                fontWeight: 700,
                fontSize: isHero ? '0.52rem' : '0.28rem',
                letterSpacing: '0.14em',
                color: isSplitCover ? '#111215' : subInkColor,
                textTransform: 'uppercase',
                marginBottom: isHero ? 3 : 1,
                whiteSpace: 'nowrap',
              }}
            >
              — {weeksLabel} · YOGNIX —
            </div>
          ) : (
            <div
              style={{
                position: 'relative',
                zIndex: 4,
                width: '52%',
                height: 1,
                background: isLightCover ? 'rgba(0,0,0,0.28)' : 'rgba(255,255,255,0.22)',
                marginBottom: 2,
              }}
            />
          )}
        </div>
      </div>
    </div>
  );
};
