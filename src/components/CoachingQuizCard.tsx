import React, { useState } from 'react';
import { COACHING_PLANS, QUIZ_QUESTIONS, YOGA_BOOKS } from '../data/yognixData';
import type { QuizSubmission } from '../types/app';
import { Spade3dSvg, SuitSvg } from './SuitIcons';

interface CoachingQuizCardProps {
  onCompleteQuiz: (submission: QuizSubmission) => void;
  onJumpToFaq: () => void;
  onJumpToProof: () => void;
  onOpenPlan: (planId: 'membership' | 'protocol') => void;
  onSelectBook: (bookId: string) => void;
  onSwitchToPrograms: () => void;
}

function recommendBookForGoal(goal: string): string {
  const lower = goal.toLowerCase();
  if (lower.includes('flexibility') || lower.includes('hips')) return 'hatha';
  if (lower.includes('fat') || lower.includes('flow')) return 'vinyasa';
  if (lower.includes('strength') || lower.includes('core')) return 'power';
  if (lower.includes('stress') || lower.includes('sleep')) return 'restorative';
  return 'hatha';
}

export const CoachingQuizCard: React.FC<CoachingQuizCardProps> = ({
  onCompleteQuiz,
  onJumpToFaq,
  onJumpToProof,
  onOpenPlan,
  onSelectBook,
  onSwitchToPrograms,
}) => {
  const [step, setStep] = useState(0);
  const [disqualified, setDisqualified] = useState(false);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [occupation, setOccupation] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submission, setSubmission] = useState<QuizSubmission | null>(null);

  const totalSteps = 6;
  const progressPct = Math.max(8, Math.round((step / totalSteps) * 100));
  const currentQ = QUIZ_QUESTIONS[step];

  const handleSelectOption = (questionId: string, label: string, isDisq?: boolean) => {
    setAnswers((prev) => ({ ...prev, [questionId]: label }));
    if (isDisq) {
      setDisqualified(true);
      return;
    }
    window.setTimeout(() => {
      setStep((s) => Math.min(5, s + 1));
    }, 150);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !email.trim()) {
      setErrorMsg('Please fill in your name, phone, and email so we can send your plan.');
      return;
    }
    setErrorMsg('');
    const recId = recommendBookForGoal(answers.goal || '');
    const result: QuizSubmission = {
      goal: answers.goal || '',
      obstacle: answers.obstacle || '',
      whyNow: answers.why_now || '',
      age: answers.age || '',
      readiness: answers.readiness || '',
      name: name.trim(),
      phone: phone.trim(),
      email: email.trim(),
      occupation: occupation.trim() || 'Not specified',
      submittedAt: new Date().toLocaleDateString('en-US', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
      recommendedBookId: recId,
    };
    setSubmission(result);
    onCompleteQuiz(result);
    setStep(6);
  };

  const resetQuiz = () => {
    setDisqualified(false);
    setStep(0);
    setAnswers({});
    setErrorMsg('');
  };

  const recommendedBook =
    YOGA_BOOKS.find((b) => b.id === submission?.recommendedBookId) || YOGA_BOOKS[0];

  return (
    <div className={step > 0 ? 'applybox started' : 'applybox'}>
      <div className="card-head">
        <div className="emblem" aria-hidden="true">
          <Spade3dSvg size={32} />
        </div>
        <h1 className="shine">DO IT ANYWAY.</h1>
        <p className="tag">
          Started, stalled, quit, repeat.
          <br />
          I&apos;ll break the loop.
        </p>
      </div>

      {disqualified ? (
        <div
          style={{
            padding: '24px 18px',
            borderRadius: 16,
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid var(--line-2)',
            textAlign: 'center',
          }}
        >
          <p style={{ fontWeight: 700, fontSize: '1.08rem', margin: '0 0 8px' }}>
            I only coach 18 and up.
          </p>
          <p style={{ color: 'var(--text-2)', fontSize: '0.92rem', margin: '0 0 18px' }}>
            Come back when you&apos;re 18 — in the meantime, ask a parent before starting any
            routine.
          </p>
          <button type="button" className="btn btn-ghost" onClick={resetQuiz}>
            Start Over
          </button>
        </div>
      ) : step < 5 && currentQ ? (
        <div>
          <p className="how">5 questions. Then I text you your plan.</p>

          <div className="bar">
            <span style={{ width: `${progressPct}%` }} />
          </div>

          <div className="quiz-head">
            {step > 0 ? (
              <button
                type="button"
                onClick={() => setStep((s) => Math.max(0, s - 1))}
                style={{
                  fontSize: '0.82rem',
                  color: 'var(--muted)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 5,
                }}
              >
                ← Back
              </button>
            ) : (
              <span />
            )}
            <span className="eyebrow" style={{ color: 'var(--muted)' }}>
              {step + 1} / {totalSteps}
            </span>
          </div>

          <p className="quiz-q">{currentQ.question}</p>

          <div className="opts">
            {currentQ.options.map((opt) => {
              const selected = answers[currentQ.id] === opt.label;
              return (
                <button
                  key={opt.label}
                  type="button"
                  className={`opt ${selected ? 'sel' : ''}`}
                  onClick={() =>
                    handleSelectOption(currentQ.id, opt.label, opt.disqualify)
                  }
                >
                  <span>{opt.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      ) : step === 5 ? (
        <form onSubmit={handleSubmit}>
          <div className="bar">
            <span style={{ width: '100%' }} />
          </div>

          <div className="quiz-head">
            <button
              type="button"
              onClick={() => setStep(4)}
              style={{
                fontSize: '0.82rem',
                color: 'var(--muted)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 5,
              }}
            >
              ← Back
            </button>
            <span className="eyebrow" style={{ color: 'var(--muted)' }}>
              6 / 6
            </span>
          </div>

          <p className="quiz-q">Last step. Where do I text your plan?</p>

          <div className="field-grid">
            <input
              className="input"
              type="text"
              placeholder="Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
            <input
              className="input"
              type="tel"
              placeholder="Phone"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
            />
            <input
              className="input"
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <input
              className="input"
              type="text"
              placeholder="What do you do for work? (Nurse, sales, student...)"
              value={occupation}
              onChange={(e) => setOccupation(e.target.value)}
            />
          </div>

          {errorMsg && (
            <p style={{ color: 'var(--silver)', fontSize: '0.84rem', margin: '10px 0 0' }}>
              {errorMsg}
            </p>
          )}

          <button type="submit" className="btn" style={{ width: '100%', marginTop: 16 }}>
            Text Me My Plan
          </button>

          <p className="fine">
            No spam, ever. Your info stays with me. I&apos;ll text you about your application.
          </p>
        </form>
      ) : (
        <div
          style={{
            padding: '20px 18px',
            borderRadius: 16,
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(255,255,255,0.2)',
          }}
        >
          <span className="eyebrow" style={{ color: 'var(--silver)' }}>
            <SuitSvg suit="♠" /> APPLICATION RECEIVED
          </span>
          <h2
            style={{
              fontFamily: 'var(--display)',
              fontSize: '2rem',
              lineHeight: 0.94,
              margin: '8px 0 8px',
              textTransform: 'uppercase',
            }}
          >
            WE&apos;VE GOT YOUR PLAN READY, {submission?.name.split(' ')[0]}.
          </h2>
          <p style={{ fontSize: '0.9rem', color: 'var(--text-2)', margin: '0 0 14px' }}>
            Based on your goal (<strong>{submission?.goal}</strong>), we recommend starting with{' '}
            <strong>The Membership ($199/mo)</strong> or previewing our{' '}
            <strong>{recommendedBook.title}</strong> ({recommendedBook.priceFormatted}).
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            <button
              type="button"
              className="btn"
              style={{ flex: 1, minWidth: 160 }}
              onClick={() => onOpenPlan('membership')}
            >
              Start $199/mo
            </button>
            <button
              type="button"
              className="btn btn-ghost"
              style={{ flex: 1, minWidth: 150 }}
              onClick={() => onSelectBook(recommendedBook.id)}
            >
              See {recommendedBook.title}
            </button>
          </div>
          <button
            type="button"
            onClick={resetQuiz}
            style={{
              marginTop: 12,
              fontSize: '0.8rem',
              color: 'var(--muted)',
              textDecoration: 'underline',
            }}
          >
            Retake 5 questions
          </button>
        </div>
      )}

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

      <div className="fine">
        <div>Takes a minute. No card, no pitch, you decide.</div>
        <div style={{ marginTop: 4 }}>
          Got a question first?{' '}
          <button
            type="button"
            onClick={onJumpToFaq}
            style={{ color: 'var(--text)', textDecoration: 'underline' }}
          >
            Read these
          </button>{' '}
          or{' '}
          <button
            type="button"
            onClick={onJumpToFaq}
            style={{ color: 'var(--text)', textDecoration: 'underline' }}
          >
            DM me
          </button>
          .
        </div>
      </div>

      {/* Plans Section RIGHT INSIDE Hero Card matching reference */}
      <div id="plans">
        <div className="or">
          <span className="kicker">Or see the plans first</span>
        </div>

        <div className="plans">
          {COACHING_PLANS.map((plan) => {
            const isMember = plan.id === 'membership';
            return (
              <button
                key={plan.id}
                type="button"
                className={`plan ${isMember ? 'best' : ''}`}
                onClick={() => onOpenPlan(plan.id)}
              >
                {isMember && <span className="chip pchip">Start today</span>}

                <div className="v3d-thumb" aria-hidden="true">
                  {isMember ? (
                    <div className="chip-3d">
                      <SuitSvg suit="♠" />
                    </div>
                  ) : (
                    <div className="dice-3d-pair">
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

                <div style={{ minWidth: 0 }}>
                  <div className="plan-k">
                    {isMember ? 'No application' : plan.eyebrow}
                  </div>
                  <div className="plan-name">{plan.title}</div>
                  <p className="plan-tease">{plan.tagline}</p>

                  <ul className="plan-feats">
                    {plan.bullets.slice(0, 3).map((b) => (
                      <li key={b}>
                        <i aria-hidden="true" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="plan-foot">
                    <span style={{ fontSize: '0.82rem', color: 'var(--text-2)' }}>
                      {isMember ? 'Month to month' : 'Price after you apply'}
                    </span>
                    <span className="plan-more">
                      See inside <i aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        <p className="xview">
          Just want the plan?{' '}
          <button type="button" onClick={onSwitchToPrograms}>
            See the programs
          </button>
        </p>
      </div>
    </div>
  );
};
