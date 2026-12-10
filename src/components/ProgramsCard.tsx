import React from 'react';
import { YOGA_BOOKS } from '../data/yognixData';
import { BookCover3D } from './BookCover3D';
import { LockSvg, Spade3dSvg, SuitSvg } from './SuitIcons';

interface ProgramsCardProps {
  unlockedBookIds: string[];
  onSelectBook: (bookId: string) => void;
  onJumpToProof: () => void;
  onSwitchToCoaching: () => void;
}

export const ProgramsCard: React.FC<ProgramsCardProps> = ({
  unlockedBookIds,
  onSelectBook,
  onJumpToProof,
  onSwitchToCoaching,
}) => {
  const individualBooks = YOGA_BOOKS.filter((b) => !b.isFullDeck);
  const fullDeck = YOGA_BOOKS.find((b) => b.isFullDeck);

  return (
    <div className="progbox">
      <div className="card-head">
        <div className="emblem" aria-hidden="true">
          <Spade3dSvg size={32} />
        </div>
        <h1 className="shine">DO IT ANYWAY.</h1>
      </div>

      {/* 4 Individual Yoga Books */}
      <div className="plans">
        {individualBooks.map((book) => {
          const isUnlocked = unlockedBookIds.includes(book.id);
          return (
            <button
              key={book.id}
              type="button"
              className="plan"
              onClick={() => onSelectBook(book.id)}
            >
              <BookCover3D
                suit={book.suit}
                label={book.coverLabel}
                weeksLabel={book.weeks.toUpperCase()}
                variant={book.coverVariant}
                size="sm"
              />

              <div style={{ minWidth: 0 }}>
                <div className="plan-k">
                  <SuitSvg suit={book.suit} />
                  {book.eyebrow}
                </div>
                <div className="plan-name">{book.title}</div>
                <p className="plan-tease">{book.description}</p>
                <div className="plan-foot">
                  <div className="plan-price">
                    <b>{book.priceFormatted}</b>
                    <small>{isUnlocked ? 'unlocked' : 'one time'}</small>
                  </div>
                  <span className="plan-more">
                    {isUnlocked ? 'Read book' : 'See inside'} <i aria-hidden="true" />
                  </span>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Divider before 5th card (The Full Deck) */}
      <div className="or deck-or">
        <span className="kicker">Or get all four</span>
      </div>

      {/* 5th Card: The Full Deck */}
      {fullDeck && (
        <button
          type="button"
          className="plan best deck"
          onClick={() => onSelectBook(fullDeck.id)}
        >
          <span className="chip pchip">All four</span>

          <BookCover3D
            suit={fullDeck.suit}
            label={fullDeck.coverLabel}
            weeksLabel="44 WEEKS"
            variant={fullDeck.coverVariant}
            size="lg"
            isFullDeck
          />

          <div style={{ minWidth: 0 }}>
            <div className="plan-k">{fullDeck.eyebrow}</div>
            <div className="plan-name">{fullDeck.title}</div>
            <p className="plan-tease">{fullDeck.description}</p>
            <ul className="plan-feats suits">
              <li>
                <SuitSvg suit="♠" /> Restorative
              </li>
              <li>
                <SuitSvg suit="♦" /> Hatha
              </li>
              <li>
                <SuitSvg suit="♥" /> Power
              </li>
              <li>
                <SuitSvg suit="♣" /> Vinyasa
              </li>
            </ul>
            <div className="plan-foot">
              <div className="plan-price">
                <b>{fullDeck.priceFormatted}</b>
                <small>one time</small>
              </div>
              <span className="plan-more">
                See inside <i aria-hidden="true" />
              </span>
            </div>
            <div style={{ fontSize: '0.78rem', color: 'var(--muted)', marginTop: 4 }}>
              One by one they add up to $182.
            </div>
          </div>
        </button>
      )}

      {/* Trust Strip */}
      <ul className="trust">
        <li>
          <SuitSvg suit="♠" /> Instant PDF
        </li>
        <li>One time</li>
        <li>Every sequence written</li>
        <li>
          <LockSvg size={12} /> Stripe checkout
        </li>
      </ul>

      <p className="fine">No calls, no check-ins, no application. Just the plan.</p>

      {/* Proof teaser */}
      <a
        href="#proof"
        className="hero-proof"
        onClick={(e) => {
          e.preventDefault();
          onJumpToProof();
        }}
      >
        <span className="imgs">
          <img src="/media/proof-before.jpg" alt="Day 1 posture" />
          <img src="/media/proof-after.jpg" alt="10 months later posture" />
        </span>
        <span>
          <b>Same body, completely different mobility.</b> 10 months.
        </span>
      </a>

      <p className="xview">
        Want me coaching you through it?{' '}
        <button type="button" onClick={onSwitchToCoaching}>
          See 1:1 coaching
        </button>
      </p>
    </div>
  );
};
