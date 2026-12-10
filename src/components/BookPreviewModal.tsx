import React from 'react';
import { type YogaBook, YOGA_BOOKS } from '../data/yognixData';
import type { CheckoutItem } from '../types/app';
import { BookCover3D } from './BookCover3D';
import { CloseSvg, LockSvg, SamplePagesSpread, SuitSvg } from './SuitIcons';

interface BookPreviewModalProps {
  book: YogaBook | null;
  unlockedBookIds: string[];
  onClose: () => void;
  onStartCheckout: (item: CheckoutItem) => void;
  onSwitchToCoachingProtocol: () => void;
}

function splitStat(book: YogaBook) {
  if (book.isFullDeck) {
    return [
      { val: '4', lbl: 'programs' },
      { val: '44', lbl: 'weeks of practice' },
      { val: '180', lbl: 'pages' },
    ];
  }
  const wkNum = book.weeks.replace(/\s*weeks?/i, '').trim();
  const daysNum = book.daysPerWeek.split(/\s+days?/i)[0].trim();
  const daysLbl = book.daysPerWeek.replace(daysNum, '').trim();
  const pgNum = book.pageCount.replace(/\s*pages?/i, '').trim();
  return [
    { val: wkNum, lbl: 'weeks' },
    { val: daysNum, lbl: daysLbl || 'days a week' },
    { val: pgNum, lbl: 'pages' },
  ];
}

export const BookPreviewModal: React.FC<BookPreviewModalProps> = ({
  book,
  unlockedBookIds,
  onClose,
  onStartCheckout,
  onSwitchToCoachingProtocol,
}) => {
  if (!book) return null;

  const isUnlocked = unlockedBookIds.includes(book.id);
  const allBookIds = YOGA_BOOKS.filter((b) => !b.isFullDeck).map((b) => b.id);
  const stats = splitStat(book);
  const weeksStamp = book.weeks.toUpperCase();

  const handleCheckout = () => {
    onStartCheckout({
      id: book.id,
      title: book.title,
      subtitle: book.isFullDeck
        ? 'All 4 YOGNIX Yoga Blueprints (180 Pages · Lifetime PDF)'
        : `${book.weeks} · ${book.pageCount} Digital PDF`,
      amountUsd: book.priceUsd,
      bookIdsToUnlock: book.isFullDeck ? [...allBookIds, 'full-deck'] : [book.id],
    });
  };

  const handleDownloadSyllabus = () => {
    const content = [
      `YOGNIX — ${book.title}`,
      `${book.eyebrow} | ${book.pageCount}`,
      '========================================',
      book.description,
      '',
      ...book.spreads.flatMap((sp) => [
        `[${sp.sectionTag}] ${sp.heading}`,
        sp.body,
        ...sp.items.map((it) => `  - ${it.label}: ${it.detail}`),
        `  Note: ${sp.footerNote}`,
        '',
      ]),
    ].join('\n');
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `YOGNIX-${book.id}-blueprint.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={book.title}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="sheet">
        {/* Top Hero with Floating 3D Extruded Cover & Seamless Fade */}
        <div className="sheet-hero wide">
          <button
            type="button"
            className="x"
            onClick={onClose}
            aria-label="Close modal"
          >
            <CloseSvg />
          </button>

          <BookCover3D
            suit={book.suit}
            label={book.coverLabel}
            weeksLabel={weeksStamp}
            variant={book.coverVariant}
            size="hero-lg"
            isFullDeck={book.isFullDeck}
            floating
          />
        </div>

        {/* Left-aligned .sheet-in matching reference spacing */}
        <div className="sheet-in">
          <span className="kicker">
            {book.isFullDeck ? 'Self-guided · 4 PDFs' : 'Self-guided · PDF'}
          </span>
          <h3 className="chrome">{book.title}</h3>
          <p className="hook">{book.description}</p>

          {/* 3 Stat Boxes with crisp numeric split */}
          <div className="stats3">
            {stats.map((st) => (
              <div key={st.lbl}>
                <b>{st.val}</b>
                <span>{st.lbl}</span>
              </div>
            ))}
          </div>

          {/* Full Deck Breakdown */}
          {book.isFullDeck && (
            <ul className="decklist">
              <li>
                <SuitSvg suit="♠" />
                <div>
                  <b>Restorative Blueprint</b>
                  <small>8 weeks · Recovery &amp; pranayama</small>
                </div>
                <i>$35</i>
              </li>
              <li>
                <SuitSvg suit="♦" />
                <div>
                  <b>Hatha Blueprint</b>
                  <small>12 weeks · Alignment &amp; lengthen</small>
                </div>
                <i>$49</i>
              </li>
              <li>
                <SuitSvg suit="♥" />
                <div>
                  <b>Power Blueprint</b>
                  <small>12 weeks · Strength &amp; balance</small>
                </div>
                <i>$49</i>
              </li>
              <li>
                <SuitSvg suit="♣" />
                <div>
                  <b>Vinyasa Blueprint</b>
                  <small>12 weeks · Flow and breathe</small>
                </div>
                <i>$49</i>
              </li>
              <li className="sum">
                <div>
                  <b>One by one</b>
                </div>
                <i>
                  <s>$182</s>
                </i>
              </li>
              <li className="tot">
                <div>
                  <b>The Full Deck</b>
                </div>
                <i>$99</i>
              </li>
            </ul>
          )}

          {/* 2x2 Feature Tiles */}
          <div className="tiles4">
            {book.features.map((feat) => (
              <div key={feat.title}>
                <b>{feat.title}</b>
                <span>{feat.copy}</span>
              </div>
            ))}
          </div>

          {/* Static Splayed 3-Page Preview ("A look inside") */}
          <SamplePagesSpread
            spreads={book.spreads}
            caption={book.isFullDeck ? 'All four PDFs' : 'A look inside'}
          />

          <p className="fine" style={{ marginTop: 2 }}>
            No calls, no check-ins, no application. Just the plan.
          </p>

          <p className="xview" style={{ margin: '2px 0 0' }}>
            Want me coaching you through it?{' '}
            <button type="button" onClick={onSwitchToCoachingProtocol}>
              See The Protocol
            </button>
          </p>
        </div>

        {/* Exact Sticky Sheet Footer: Price & Notes on Left, Button on Right */}
        <div className="sheet-cta">
          <div>
            <div className="amt2">
              <b>{book.priceFormatted}</b>
              <small>{book.weeklyNote}</small>
            </div>
            <div className="sub2">
              <span>One time · instant PDF download</span>
              <span className="secure">
                <LockSvg size={11} />
                <span>Secure checkout by Stripe</span>
              </span>
            </div>
          </div>

          {isUnlocked ? (
            <button type="button" className="btn" onClick={handleDownloadSyllabus}>
              Download PDF
            </button>
          ) : (
            <button type="button" className="btn" onClick={handleCheckout}>
              {book.isFullDeck ? 'Get All Four' : 'Get It Now'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
