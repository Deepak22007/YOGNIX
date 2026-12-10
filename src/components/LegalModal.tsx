import React from 'react';

interface LegalModalProps {
  doc: 'privacy' | 'terms' | null;
  onClose: () => void;
}

export const LegalModal: React.FC<LegalModalProps> = ({ doc, onClose }) => {
  if (!doc) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={doc === 'privacy' ? 'Privacy Policy' : 'Terms of Service'}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="sheet" style={{ maxWidth: 520 }}>
        <div className="sheet-hero" style={{ height: 84 }}>
          <button type="button" className="x" onClick={onClose} aria-label="Close">
            ×
          </button>
        </div>
        <div className="sheet-in" style={{ paddingTop: 0 }}>
          <span className="kicker">YOGNIX LEGAL</span>
          <h3 className="chrome" style={{ fontSize: '2.2rem', marginTop: 6 }}>
            {doc === 'privacy' ? 'PRIVACY POLICY' : 'TERMS & DISCLAIMER'}
          </h3>
          {doc === 'privacy' ? (
            <p style={{ color: 'var(--text-2)', fontSize: '0.92rem' }}>
              YOGNIX collects only the contact details and coaching quiz answers you voluntarily
              submit to send your tailored yoga plan, process INR orders, and unlock your
              digital blueprints. We never sell or share your personal details with third-party
              advertisers.
            </p>
          ) : (
            <p style={{ color: 'var(--text-2)', fontSize: '0.92rem' }}>
              All YOGNIX yoga programs and breathwork guides are for educational wellness use.
              Consult a qualified physician before beginning new physical practices if you have
              pre-existing spinal, joint, cardiovascular, or pregnancy considerations. Digital
              PDF sales are final once unlocked; Membership subscriptions may be cancelled any
              time prior to renewal.
            </p>
          )}
        </div>
      </div>
    </div>
  );
};
