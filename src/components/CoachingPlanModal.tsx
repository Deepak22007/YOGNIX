import React from 'react';
import { COACHING_PLANS } from '../data/yognixData';
import type { CheckoutItem } from '../types/app';
import { CloseSvg, LockSvg, SuitSvg } from './SuitIcons';

interface CoachingPlanModalProps {
  planId: 'membership' | 'protocol' | null;
  onClose: () => void;
  onStartCheckout: (item: CheckoutItem) => void;
  onApplyNow: () => void;
}

export const CoachingPlanModal: React.FC<CoachingPlanModalProps> = ({
  planId,
  onClose,
  onStartCheckout,
  onApplyNow,
}) => {
  if (!planId) return null;
  const plan = COACHING_PLANS.find((p) => p.id === planId);
  if (!plan) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={plan.title}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="sheet">
        <div className="sheet-hero" style={{ height: 210 }}>
          <button
            type="button"
            className="x"
            onClick={onClose}
            aria-label="Close modal"
          >
            <CloseSvg />
          </button>

          {plan.id === 'membership' ? (
            <div className="chip-3d" style={{ width: 112, height: 112 }}>
              <span style={{ fontSize: '2.4rem' }}>
                <SuitSvg suit="♠" />
              </span>
            </div>
          ) : (
            <div className="dice-3d-pair" style={{ transform: 'scale(1.45)' }}>
              <div className="die-cube top">
                <span className="die-pip" />
                <span className="die-pip" />
                <span className="die-pip" />
                <span className="die-pip" />
              </div>
              <div className="die-cube bottom">
                <span className="die-pip" />
                <span className="die-pip" />
                <span className="die-pip" />
                <span className="die-pip" />
              </div>
            </div>
          )}
        </div>

        <div className="sheet-in">
          <span className="kicker">{plan.eyebrow}</span>
          <h3 className="chrome">{plan.title}</h3>
          <p className="hook">{plan.tagline}</p>

          <div className="stats3">
            {plan.stats.map((st) => (
              <div key={st.label}>
                <b>{st.value}</b>
                <span>{st.label}</span>
              </div>
            ))}
          </div>

          <div
            style={{
              padding: 14,
              borderRadius: 14,
              border: '1px solid var(--line)',
              background: 'linear-gradient(180deg,#17181B,#101113)',
            }}
          >
            <div className="kicker" style={{ marginBottom: 8 }}>
              Sound like you?
            </div>
            <ul style={{ margin: 0, paddingLeft: 18, color: 'var(--text-2)', fontSize: '0.9rem' }}>
              {plan.soundLikeYou.map((item) => (
                <li key={item} style={{ marginBottom: 6 }}>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {plan.id === 'membership' ? (
            <div
              style={{
                padding: 14,
                borderRadius: 14,
                background: 'linear-gradient(180deg, #17181c, #0f1013)',
                border: '1px solid var(--line-2)',
              }}
            >
              <div className="kicker" style={{ marginBottom: 10 }}>
                Sample weekly check-in
              </div>
              <div className="stats3" style={{ marginBottom: 10 }}>
                <div>
                  <b style={{ fontSize: '1.15rem' }}>4 / 4</b>
                  <span>Mat sessions</span>
                </div>
                <div>
                  <b style={{ fontSize: '1.15rem' }}>+15m</b>
                  <span>Pranayama</span>
                </div>
                <div>
                  <b style={{ fontSize: '1.15rem' }}>Sent ✓</b>
                  <span>Form clip</span>
                </div>
              </div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  padding: '10px 12px',
                  borderRadius: 12,
                  background: 'rgba(255,255,255,0.04)',
                }}
              >
                <img
                  src="/media/proof-after.jpg"
                  alt="Coach reply"
                  style={{ width: 34, height: 34, borderRadius: 999, objectFit: 'cover' }}
                />
                <div style={{ fontSize: '0.82rem', color: 'var(--text-2)' }}>
                  <strong style={{ color: '#fff' }}>Coach reply:</strong> &ldquo;Clean hamstring
                  release—keep the micro-bend in Uttanasana and move to 6-breath holds this
                  week.&rdquo;
                </div>
              </div>
            </div>
          ) : (
            plan.phases && (
              <div className="tiles4">
                {plan.phases.map((ph) => (
                  <div key={ph.week}>
                    <span className="kicker" style={{ fontSize: '0.54rem', marginBottom: 4 }}>
                      {ph.week}
                    </span>
                    <b>{ph.title}</b>
                    <span>{ph.copy}</span>
                  </div>
                ))}
              </div>
            )
          )}

          <div className="kicker">What you get</div>
          <ul className="ticks">
            {plan.whatYouGet.map((wg) => (
              <li key={wg.title}>
                <div>
                  <strong style={{ color: 'var(--text)' }}>{wg.title}</strong> — {wg.copy}
                </div>
              </li>
            ))}
          </ul>

          {plan.guarantee && (
            <div
              style={{
                padding: '14px 16px',
                borderRadius: 14,
                border: '1px solid rgba(255,255,255,0.25)',
                background: 'rgba(255,255,255,0.03)',
                fontSize: '0.86rem',
                color: 'var(--text-2)',
              }}
            >
              <div className="kicker" style={{ color: '#fff', marginBottom: 5 }}>
                <SuitSvg suit="♠" /> The 12-week guarantee
              </div>
              {plan.guarantee}
            </div>
          )}
        </div>

        <div className="sheet-cta">
          <div>
            <div className="amt2">
              <b>{plan.id === 'membership' ? '$199' : 'By app'}</b>
              {plan.id === 'membership' && <small>a month</small>}
            </div>
            <div className="sub2">
              <span>
                {plan.id === 'membership'
                  ? 'Month to month · cancel anytime'
                  : 'Same-day response after 5 questions'}
              </span>
              <span className="secure">
                <LockSvg size={11} />
                <span>Secure checkout by Stripe</span>
              </span>
            </div>
          </div>

          {plan.id === 'membership' ? (
            <button
              type="button"
              className="btn"
              onClick={() =>
                onStartCheckout({
                  id: 'membership-monthly',
                  title: 'YOGNIX 1:1 Membership',
                  subtitle: 'Monthly coaching plan + weekly check-ins',
                  amountUsd: 199,
                  isSubscription: true,
                })
              }
            >
              Start Now · $199
            </button>
          ) : (
            <button type="button" className="btn" onClick={onApplyNow}>
              Apply Now
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
