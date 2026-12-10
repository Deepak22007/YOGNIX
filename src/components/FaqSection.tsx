import React from 'react';
import { FAQ_ITEMS } from '../data/yognixData';

export const FaqSection: React.FC = () => {
  return (
    <section id="faq" className="section">
      <details className="faqall">
        <summary>
          <b>QUESTIONS BEFORE YOU APPLY</b>
        </summary>

        <div className="faq">
          {FAQ_ITEMS.map((item, idx) => (
            <details key={item.question} open={idx === 0}>
              <summary>
                <span>{item.question}</span>
                <span className="faq-plus" aria-hidden="true" />
              </summary>
              <div className="faq-body">{item.answer}</div>
            </details>
          ))}
        </div>

        <p className="fine faq-more" style={{ textAlign: 'center', marginTop: 18 }}>
          Got a question that isn&apos;t here? DM{' '}
          <span style={{ color: 'var(--text)', textDecoration: 'underline' }}>
            @yognix.studio
          </span>
        </p>
      </details>
    </section>
  );
};
