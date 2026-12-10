import React from 'react';
import { Spade3dSvg } from './SuitIcons';

export const ProofSection: React.FC = () => {
  return (
    <>
      <section id="proof" className="section">
        <div className="proof-grid">
          <div>
            <div className="kicker">THE PROOF</div>
            <h2 className="h2 shine" style={{ marginTop: 8, marginBottom: 16 }}>
              I DIDN&apos;T START FLEXIBLE.
            </h2>
            <p style={{ color: 'var(--text-2)', fontSize: '1.02rem' }}>
              Six months in, my spine stopped aching at my desk. Ten months in, this. Same
              person on the same mat—completely different strength, breath capacity, and posture.
              I dropped chronic stiffness and built grounded yoga strength at the same time. Now
              I coach people 1:1 online to do the exact same thing.
            </p>

            <div className="stats-3-row">
              <div className="metal stat">
                <b>10</b>
                <span>Months to deep mobility</span>
              </div>
              <div className="metal stat">
                <b>20m</b>
                <span>Daily mat commitment</span>
              </div>
              <div className="metal stat">
                <b>1:1</b>
                <span>Built around your body</span>
              </div>
            </div>

            <p style={{ color: 'var(--text-2)', fontSize: '0.96rem', margin: 0 }}>
              <strong style={{ color: 'var(--text)' }}>How:</strong> the same system I coach.
              Practice 3 to 5 days, follow a structured sequence instead of random videos, pair 10
              minutes of pranayama, check in every week and refine what feels tight.
            </p>
          </div>

          <div>
            <div className="ba">
              <figure>
                <img src="/media/proof-before.jpg" alt="Day 1 stiff forward fold on yoga mat" />
                <figcaption>Before</figcaption>
              </figure>
              <figure>
                <img
                  src="/media/proof-after.jpg"
                  alt="10 months later deep strong warrior pose on yoga mat"
                />
                <figcaption>10 months later</figcaption>
              </figure>
            </div>
            <p className="fine" style={{ marginTop: 12 }}>
              About the same weight in both photos. Ten months on the same black mat.
            </p>
          </div>
        </div>
      </section>

      <div className="divider" aria-hidden="true">
        <Spade3dSvg size={18} />
      </div>
    </>
  );
};
