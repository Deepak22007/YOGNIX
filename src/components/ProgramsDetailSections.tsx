import React from 'react';
import { YOGA_BOOKS } from '../data/yognixData';
import type { CheckoutItem } from '../types/app';
import { LockSvg, SamplePagesSpread, SuitSvg } from './SuitIcons';

interface ProgramsDetailSectionsProps {
  onStartCheckout: (item: CheckoutItem) => void;
}

export const ProgramsDetailSections: React.FC<ProgramsDetailSectionsProps> = ({
  onStartCheckout,
}) => {
  const individualBooks = YOGA_BOOKS.filter((b) => !b.isFullDeck);
  const fullDeck = YOGA_BOOKS.find((b) => b.isFullDeck);
  const allIds = individualBooks.map((b) => b.id);

  return (
    <>
      {individualBooks.map((book) => {
        const wkNum = book.weeks.replace(/\s*weeks?/i, '').trim();
        const daysNum = book.daysPerWeek.split(/\s+days?/i)[0].trim();
        const daysLbl = book.daysPerWeek.replace(daysNum, '').trim();
        const pgNum = book.pageCount.replace(/\s*pages?/i, '').trim();

        return (
          <section key={book.id} id={`pd-${book.id}`} className="pdetail-sec">
            <div className="pdetail">
              <div className="rule">
                <span className="kicker">
                  <SuitSvg suit={book.suit} /> {book.title}
                </span>
              </div>

              <h2 className="h2 shine">A LOOK INSIDE.</h2>
              <p className="hook">{book.description}</p>

              <div className="stats3">
                <div>
                  <b>{wkNum}</b>
                  <span>weeks</span>
                </div>
                <div>
                  <b>{daysNum}</b>
                  <span>{daysLbl}</span>
                </div>
                <div>
                  <b>{pgNum}</b>
                  <span>pages</span>
                </div>
              </div>

              <div className="tiles4">
                {book.features.map((feat) => (
                  <div key={feat.title}>
                    <b>{feat.title}</b>
                    <span>{feat.copy}</span>
                  </div>
                ))}
              </div>

              <SamplePagesSpread spreads={book.spreads} caption="A look inside" />

              <button
                type="button"
                className="btn"
                onClick={() =>
                  onStartCheckout({
                    id: book.id,
                    title: book.title,
                    subtitle: `${book.weeks} · ${book.pageCount} Digital PDF`,
                    amountUsd: book.priceUsd,
                    bookIdsToUnlock: [book.id],
                  })
                }
              >
                Get it now · {book.priceFormatted}
              </button>

              <p
                className="fine"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 6,
                }}
              >
                <LockSvg size={11} />
                <span>One time · instant PDF download · Secure checkout by Stripe</span>
              </p>
            </div>
          </section>
        );
      })}

      {fullDeck && (
        <section id="pd-deck" className="pdetail-sec">
          <div className="pdetail">
            <div className="rule">
              <span className="kicker">THE FULL DECK</span>
            </div>

            <h2 className="h2 shine">ALL FOUR.</h2>
            <p className="hook">
              Every YOGNIX Blueprint in one download. Run the one that fits you now. The other
              three are ready when your goal changes.
            </p>

            <div className="stats3">
              <div>
                <b>4</b>
                <span>programs</span>
              </div>
              <div>
                <b>44</b>
                <span>weeks of practice</span>
              </div>
              <div>
                <b>180</b>
                <span>pages</span>
              </div>
            </div>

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

            <div className="tiles4">
              {fullDeck.features.map((feat) => (
                <div key={feat.title}>
                  <b>{feat.title}</b>
                  <span>{feat.copy}</span>
                </div>
              ))}
            </div>

            <SamplePagesSpread spreads={fullDeck.spreads} caption="All four PDFs" />

            <button
              type="button"
              className="btn"
              onClick={() =>
                onStartCheckout({
                  id: fullDeck.id,
                  title: fullDeck.title,
                  subtitle: 'All 4 YOGNIX Yoga Blueprints (180 Pages · Lifetime PDF)',
                  amountUsd: fullDeck.priceUsd,
                  bookIdsToUnlock: [...allIds, 'full-deck'],
                })
              }
            >
              Get all four · {fullDeck.priceFormatted}
            </button>

            <p
              className="fine"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 6,
              }}
            >
              <LockSvg size={11} />
              <span>One time · instant PDF download · Secure checkout by Stripe</span>
            </p>
          </div>
        </section>
      )}
    </>
  );
};
