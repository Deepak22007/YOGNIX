import React, { useState } from 'react';
import type { CheckoutItem, PurchaseRecord } from '../types/app';

interface PaymentModalProps {
  item: CheckoutItem | null;
  userEmail?: string;
  onClose: () => void;
  onPaymentSuccess: (record: PurchaseRecord, item: CheckoutItem, payerEmail: string) => void;
}

export const PaymentModal: React.FC<PaymentModalProps> = ({
  item,
  userEmail,
  onClose,
  onPaymentSuccess,
}) => {
  const [method, setMethod] = useState<'CARD' | 'APPLE_PAY' | 'LINK'>('CARD');
  const [cardNum, setCardNum] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [email, setEmail] = useState(userEmail || '');
  const [promo, setPromo] = useState('');
  const [discountApplied, setDiscountApplied] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [receipt, setReceipt] = useState<PurchaseRecord | null>(null);
  const [error, setError] = useState('');

  if (!item) return null;

  const discount = discountApplied ? Math.round(item.amountUsd * 0.1) : 0;
  const finalUsd = item.amountUsd - discount;

  const applyPromo = () => {
    if (promo.trim().toUpperCase() === 'YOGNIX10') {
      setDiscountApplied(true);
      setError('');
    } else {
      setError('Try promo code YOGNIX10 for 10% off.');
    }
  };

  const handlePay = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) {
      setError('Enter your email for your instant PDF download & receipt.');
      return;
    }
    if (method === 'CARD' && (cardNum.replace(/\s/g, '').length < 12 || !cardExpiry || !cardCvv)) {
      setError('Enter valid Visa / Mastercard / Amex card details.');
      return;
    }

    setError('');
    setProcessing(true);

    window.setTimeout(() => {
      const record: PurchaseRecord = {
        id: `YNX-${Math.floor(100000 + Math.random() * 900000)}`,
        itemId: item.id,
        title: item.title,
        amountUsd: finalUsd,
        method,
        date: new Date().toLocaleDateString('en-US', {
          day: 'numeric',
          month: 'short',
          year: 'numeric',
        }),
      };
      setProcessing(false);
      setReceipt(record);
      onPaymentSuccess(record, item, email.trim());
    }, 850);
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Stripe Checkout"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="sheet" style={{ maxWidth: 520 }}>
        <div className="sheet-hero" style={{ height: 96 }}>
          <button
            type="button"
            className="x"
            onClick={onClose}
            aria-label="Close payment modal"
          >
            ×
          </button>
        </div>

        <div className="sheet-in" style={{ paddingTop: 0 }}>
          <div style={{ textAlign: 'center', marginBottom: 8 }}>
            <span className="kicker">SECURE CHECKOUT BY STRIPE</span>
            <h3 className="chrome" style={{ fontSize: '2.3rem', marginTop: 6 }}>
              {receipt ? 'PAYMENT CONFIRMED' : item.title}
            </h3>
            <p className="hook" style={{ fontSize: '0.9rem', marginTop: 6 }}>
              {receipt ? `Receipt #${receipt.id}` : item.subtitle}
            </p>
          </div>

          {receipt ? (
            <div
              className="feat-card"
              style={{
                textAlign: 'center',
                padding: '24px 18px',
                borderColor: 'rgba(255,255,255,0.28)',
              }}
            >
              <div style={{ fontSize: '2rem', marginBottom: 8 }}>♠</div>
              <div className="num" style={{ fontSize: '2rem', marginBottom: 6 }}>
                ${receipt.amountUsd} Paid
              </div>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-2)', margin: '0 0 18px' }}>
                Unlocked immediately for <strong>{email}</strong>. Open your blueprint anytime
                from Programs or your Member Portal.
              </p>
              <button type="button" className="btn" onClick={onClose}>
                Continue to YOGNIX
              </button>
            </div>
          ) : (
            <form onSubmit={handlePay}>
              <div className="feat-card" style={{ marginBottom: 14 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem' }}>
                  <span>Subtotal</span>
                  <span className="num">${item.amountUsd}</span>
                </div>
                {discountApplied && (
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      fontSize: '0.88rem',
                      color: 'var(--silver)',
                      marginTop: 5,
                    }}
                  >
                    <span>Promo YOGNIX10 (10%)</span>
                    <span className="num">-${discount}</span>
                  </div>
                )}
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    borderTop: '1px solid var(--line)',
                    marginTop: 8,
                    paddingTop: 8,
                    fontWeight: 700,
                  }}
                >
                  <span>Total due</span>
                  <span className="num" style={{ fontSize: '1.35rem' }}>
                    ${finalUsd}
                  </span>
                </div>
              </div>

              <div style={{ display: 'flex', gap: 8, marginBottom: 14 }}>
                <input
                  className="input"
                  type="text"
                  placeholder="Promo code (try YOGNIX10)"
                  value={promo}
                  onChange={(e) => setPromo(e.target.value)}
                />
                <button type="button" className="flip-ctrl-btn" onClick={applyPromo}>
                  Apply
                </button>
              </div>

              <input
                className="input"
                type="email"
                placeholder="Email for instant PDF download & receipt"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={{ marginBottom: 14 }}
                required
              />

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(3, 1fr)',
                  gap: 6,
                  marginBottom: 14,
                }}
              >
                {(['CARD', 'APPLE_PAY', 'LINK'] as const).map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setMethod(m)}
                    style={{
                      padding: '10px 6px',
                      borderRadius: 10,
                      border: `1px solid ${method === m ? '#fff' : 'var(--line-2)'}`,
                      background: method === m ? 'rgba(255,255,255,0.1)' : '#0c0d0f',
                      fontFamily: 'var(--wide)',
                      fontSize: '0.5rem',
                      letterSpacing: '0.12em',
                    }}
                  >
                    {m === 'APPLE_PAY' ? 'APPLE PAY' : m}
                  </button>
                ))}
              </div>

              {method === 'CARD' ? (
                <div className="field-grid" style={{ marginBottom: 14 }}>
                  <input
                    className="input"
                    type="text"
                    placeholder="Card Number (Visa / Mastercard / Amex)"
                    value={cardNum}
                    onChange={(e) => setCardNum(e.target.value)}
                  />
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                    <input
                      className="input"
                      type="text"
                      placeholder="MM / YY"
                      value={cardExpiry}
                      onChange={(e) => setCardExpiry(e.target.value)}
                    />
                    <input
                      className="input"
                      type="password"
                      placeholder="CVC"
                      maxLength={4}
                      value={cardCvv}
                      onChange={(e) => setCardCvv(e.target.value)}
                    />
                  </div>
                </div>
              ) : (
                <div className="feat-card" style={{ marginBottom: 14, textAlign: 'center' }}>
                  <div className="eyebrow" style={{ marginBottom: 6 }}>
                    {method === 'APPLE_PAY' ? 'EXPRESS APPLE PAY' : 'ONE-CLICK STRIPE LINK'}
                  </div>
                  <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text-2)' }}>
                    Instant one-click USD checkout for {email || 'your account'}.
                  </p>
                </div>
              )}

              {error && (
                <p style={{ color: 'var(--silver)', fontSize: '0.84rem', margin: '0 0 10px' }}>
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="btn"
                style={{ width: '100%' }}
                disabled={processing}
              >
                {processing ? 'Processing Payment...' : `Pay $${finalUsd} Now`}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
