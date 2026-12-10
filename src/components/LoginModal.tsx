import React, { useState } from 'react';
import { YOGA_BOOKS } from '../data/yognixData';
import type { UserAccount } from '../types/app';

interface LoginModalProps {
  isOpen: boolean;
  user: UserAccount | null;
  onClose: () => void;
  onLogin: (account: UserAccount) => void;
  onLogout: () => void;
  onOpenBook: (bookId: string) => void;
}

export const LoginModal: React.FC<LoginModalProps> = ({
  isOpen,
  user,
  onClose,
  onLogin,
  onLogout,
  onOpenBook,
}) => {
  const [mode, setMode] = useState<'signin' | 'signup'>('signin');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password.trim() || (mode === 'signup' && !name.trim())) {
      setError('Please enter all required fields.');
      return;
    }
    setError('');
    const displayName =
      mode === 'signup' ? name.trim() : email.split('@')[0] || 'Practitioner';
    onLogin({
      name: displayName,
      email: email.trim(),
      phone: phone.trim() || undefined,
      unlockedBookIds: [],
      membershipActive: false,
      purchases: [],
    });
  };

  const handleDemoLogin = () => {
    onLogin({
      name: 'Jordan Patel',
      email: 'jordan@yognix.com',
      phone: '+1 (555) 210-8840',
      unlockedBookIds: ['hatha'],
      membershipActive: false,
      purchases: [
        {
          id: 'YNX-2026-4108',
          itemId: 'hatha',
          title: 'HATHA BLUEPRINT',
          amountUsd: 49,
          method: 'CARD',
          date: 'Dec 09, 2026',
        },
      ],
    });
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="YOGNIX Member Login & Portal"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="sheet" style={{ maxWidth: 540 }}>
        <div className="sheet-hero" style={{ height: 110 }}>
          <button
            type="button"
            className="x"
            onClick={onClose}
            aria-label="Close login modal"
          >
            ×
          </button>
        </div>

        <div className="sheet-in" style={{ paddingTop: 0 }}>
          <div style={{ textAlign: 'center', marginBottom: 8 }}>
            <div className="emblem" style={{ margin: '0 auto 8px' }}>
              ♠
            </div>
            <span className="kicker">YOGNIX MEMBER PORTAL</span>
            <h3 className="chrome" style={{ fontSize: '2.5rem', marginTop: 4 }}>
              {user ? `WELCOME, ${user.name.split(' ')[0]}` : 'MEMBER ACCESS'}
            </h3>
          </div>

          {!user ? (
            <>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: 6,
                  padding: 5,
                  borderRadius: 12,
                  background: '#0c0d0f',
                  border: '1px solid var(--line)',
                  marginBottom: 16,
                }}
              >
                <button
                  type="button"
                  onClick={() => setMode('signin')}
                  style={{
                    padding: '9px 10px',
                    borderRadius: 9,
                    background: mode === 'signin' ? 'var(--btn)' : 'transparent',
                    color: mode === 'signin' ? 'var(--ink)' : 'var(--muted)',
                    fontFamily: 'var(--wide)',
                    fontSize: '0.55rem',
                    fontWeight: 700,
                    letterSpacing: '0.15em',
                  }}
                >
                  SIGN IN
                </button>
                <button
                  type="button"
                  onClick={() => setMode('signup')}
                  style={{
                    padding: '9px 10px',
                    borderRadius: 9,
                    background: mode === 'signup' ? 'var(--btn)' : 'transparent',
                    color: mode === 'signup' ? 'var(--ink)' : 'var(--muted)',
                    fontFamily: 'var(--wide)',
                    fontSize: '0.55rem',
                    fontWeight: 700,
                    letterSpacing: '0.15em',
                  }}
                >
                  CREATE ACCOUNT
                </button>
              </div>

              <form onSubmit={handleAuthSubmit} className="field-grid">
                {mode === 'signup' && (
                  <>
                    <input
                      className="input"
                      type="text"
                      placeholder="Full name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                    />
                    <input
                      className="input"
                      type="tel"
                      placeholder="Phone number"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                    />
                  </>
                )}
                <input
                  className="input"
                  type="email"
                  placeholder="Email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <input
                  className="input"
                  type="password"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />

                {error && (
                  <p style={{ color: 'var(--silver)', fontSize: '0.84rem', margin: 0 }}>{error}</p>
                )}

                <button type="submit" className="btn" style={{ width: '100%', marginTop: 6 }}>
                  {mode === 'signin' ? 'Sign In to Portal' : 'Create YOGNIX Account'}
                </button>
              </form>

              <div className="or" style={{ margin: '18px 0 12px' }}>
                <span className="kicker">OR QUICK PREVIEW</span>
              </div>

              <button
                type="button"
                className="btn btn-ghost"
                style={{ width: '100%' }}
                onClick={handleDemoLogin}
              >
                Continue as Demo Member
              </button>
            </>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div className="feat-card">
                <div className="eyebrow">ACCOUNT DETAILS</div>
                <div style={{ marginTop: 6, fontSize: '0.94rem' }}>
                  <strong>{user.name}</strong> ·{' '}
                  <span style={{ color: 'var(--text-2)' }}>{user.email}</span>
                </div>
                <div style={{ marginTop: 4, fontSize: '0.84rem', color: 'var(--silver)' }}>
                  1:1 Membership:{' '}
                  <strong>
                    {user.membershipActive ? 'Active ($199/mo)' : 'Not subscribed yet'}
                  </strong>
                </div>
              </div>

              {user.quizSubmission && (
                <div className="feat-card">
                  <div className="eyebrow">SAVED 1:1 COACHING APPLICATION</div>
                  <div style={{ fontSize: '0.86rem', color: 'var(--text-2)', marginTop: 6 }}>
                    Goal: <strong style={{ color: '#fff' }}>{user.quizSubmission.goal}</strong>
                    <br />
                    Submitted: {user.quizSubmission.submittedAt}
                  </div>
                </div>
              )}

              <div className="feat-card">
                <div className="eyebrow" style={{ marginBottom: 10 }}>
                  YOUR UNLOCKED BOOKS ({user.unlockedBookIds.length})
                </div>
                {user.unlockedBookIds.length === 0 ? (
                  <p style={{ fontSize: '0.86rem', color: 'var(--muted)', margin: 0 }}>
                    No blueprints unlocked yet. Pick any of the 4 Yoga Blueprints or The Full Deck
                    in Programs to unlock instant PDF access.
                  </p>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                    {YOGA_BOOKS.filter((b) => user.unlockedBookIds.includes(b.id)).map((book) => (
                      <div
                        key={book.id}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          padding: '9px 11px',
                          borderRadius: 10,
                          background: 'rgba(255,255,255,0.03)',
                          border: '1px solid var(--line)',
                        }}
                      >
                        <span style={{ fontSize: '0.88rem', fontWeight: 600 }}>
                          {book.suit} {book.title}
                        </span>
                        <button
                          type="button"
                          className="flip-ctrl-btn"
                          onClick={() => {
                            onClose();
                            onOpenBook(book.id);
                          }}
                        >
                          See Inside →
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {user.purchases.length > 0 && (
                <div className="feat-card">
                  <div className="eyebrow" style={{ marginBottom: 8 }}>
                    RECEIPTS
                  </div>
                  {user.purchases.map((p) => (
                    <div
                      key={p.id}
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        fontSize: '0.84rem',
                        color: 'var(--text-2)',
                        padding: '5px 0',
                        borderBottom: '1px solid var(--line)',
                      }}
                    >
                      <span>
                        {p.title} ({p.method})
                      </span>
                      <span className="num">${p.amountUsd}</span>
                    </div>
                  ))}
                </div>
              )}

              <button type="button" className="btn btn-ghost" onClick={onLogout}>
                Sign Out
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
