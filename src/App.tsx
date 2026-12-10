import { useEffect, useState } from 'react';
import { HERO_VIDEO_FALLBACK_POSTER, YOGA_BOOKS } from './data/yognixData';
import type {
  ActiveView,
  CheckoutItem,
  PurchaseRecord,
  QuizSubmission,
  UserAccount,
} from './types/app';
import { TopHeader } from './components/TopHeader';
import { CoachingQuizCard } from './components/CoachingQuizCard';
import { ProgramsCard } from './components/ProgramsCard';
import { ProgramsDetailSections } from './components/ProgramsDetailSections';
import { ProofSection } from './components/ProofSection';
import { FaqSection } from './components/FaqSection';
import { BookPreviewModal } from './components/BookPreviewModal';
import { CoachingPlanModal } from './components/CoachingPlanModal';
import { LoginModal } from './components/LoginModal';
import { PaymentModal } from './components/PaymentModal';
import { LegalModal } from './components/LegalModal';
import { Spade3dSvg, SuitSvg, SwitcherBookSvg, SwitcherSpadeSvg } from './components/SuitIcons';

const STORAGE_KEY = 'yognix_member_account_v2';

export function App() {
  const [activeView, setActiveView] = useState<ActiveView>('coaching');
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  const [selectedBookId, setSelectedBookId] = useState<string | null>(null);
  const [selectedPlanId, setSelectedPlanId] = useState<'membership' | 'protocol' | null>(null);
  const [loginOpen, setLoginOpen] = useState(false);
  const [checkoutItem, setCheckoutItem] = useState<CheckoutItem | null>(null);
  const [legalDoc, setLegalDoc] = useState<'privacy' | 'terms' | null>(null);

  const [user, setUser] = useState<UserAccount | null>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? (JSON.parse(saved) as UserAccount) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    try {
      if (user) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
      } else {
        localStorage.removeItem(STORAGE_KEY);
      }
    } catch {
      // Ignore storage quota errors
    }
  }, [user]);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 420);
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)) : 0;
      setScrollProgress(pct);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToSection = (id: string) => {
    // Plans & FAQ live on Coaching view; switch cleanly if needed
    if ((id === 'plans' || id === 'faq') && activeView === 'programs') {
      setActiveView('coaching');
      window.setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }, 80);
      return;
    }
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleCompleteQuiz = (submission: QuizSubmission) => {
    setUser((prev) =>
      prev
        ? { ...prev, quizSubmission: submission }
        : {
            name: submission.name,
            email: submission.email,
            phone: submission.phone,
            unlockedBookIds: [],
            membershipActive: false,
            purchases: [],
            quizSubmission: submission,
          }
    );
  };

  const handlePaymentSuccess = (
    record: PurchaseRecord,
    item: CheckoutItem,
    payerEmail: string
  ) => {
    setUser((prev) => {
      const base: UserAccount = prev ?? {
        name: payerEmail.split('@')[0] || 'Practitioner',
        email: payerEmail,
        unlockedBookIds: [],
        membershipActive: false,
        purchases: [],
      };
      const unlocked = Array.from(
        new Set([...base.unlockedBookIds, ...(item.bookIdsToUnlock || [])])
      );
      return {
        ...base,
        unlockedBookIds: unlocked,
        membershipActive: base.membershipActive || Boolean(item.isSubscription),
        purchases: [record, ...base.purchases],
      };
    });
  };

  const selectedBook = YOGA_BOOKS.find((b) => b.id === selectedBookId) || null;

  return (
    <div id="top">
      {/* Subtle film grain overlay */}
      <div className="grain" aria-hidden="true" />

      {/* Top Overlay Header + Sticky Topbar (ONLY Proof, Plans, Questions + By Application) */}
      <TopHeader
        activeView={activeView}
        scrolled={scrolled}
        scrollProgress={scrollProgress}
        onNavigateSection={scrollToSection}
        onSwitchView={(view) => setActiveView(view)}
      />

      {/* Split Hero Section */}
      <main className="hero" id="apply">
        {/* Left: Sticky Portrait Yoga Video Clip with Blurred Backdrop & Vignette Fade */}
        <div className="hero-media">
          <img
            className="hero-media-bg"
            src={HERO_VIDEO_FALLBACK_POSTER}
            alt=""
            aria-hidden="true"
          />
          <video
            className="hero-media-fg"
            autoPlay
            loop
            muted
            playsInline
            poster={HERO_VIDEO_FALLBACK_POSTER}
            aria-label="YOGNIX practitioner breathing and meditating on yoga mat"
          >
            <source src="/media/hero-yoga.mp4" type="video/mp4" />
          </video>
          <div className="hero-vignette" />
        </div>

        {/* Right: Floating Dark Metallic Card + .vswitch Switcher */}
        <div className="hero-card-wrap">
          <section className="card metal">
            {/* 2-Tab Switcher (.vswitch) straddling top border */}
            <div
              className={`vswitch ${activeView === 'programs' ? 'is-programs' : ''}`}
              role="tablist"
              aria-label="Coaching or Programs"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeView === 'coaching'}
                className={`vswitch-tab ${activeView === 'coaching' ? 'on' : ''}`}
                onClick={() => setActiveView('coaching')}
              >
                <span className="vs-t">
                  <SwitcherSpadeSvg />
                  <span>1:1 COACHING</span>
                </span>
                <span className="vs-d">You and me, weekly</span>
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={activeView === 'programs'}
                className={`vswitch-tab ${activeView === 'programs' ? 'on' : ''}`}
                onClick={() => setActiveView('programs')}
              >
                <span className="vs-t">
                  <SwitcherBookSvg />
                  <span>PROGRAMS</span>
                </span>
                <span className="vs-d">PDF plans, from $35</span>
              </button>
            </div>

            {activeView === 'coaching' ? (
              <CoachingQuizCard
                onCompleteQuiz={handleCompleteQuiz}
                onJumpToFaq={() => scrollToSection('faq')}
                onJumpToProof={() => scrollToSection('proof')}
                onOpenPlan={(id) => setSelectedPlanId(id)}
                onSelectBook={(id) => setSelectedBookId(id)}
                onSwitchToPrograms={() => {
                  setActiveView('programs');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
              />
            ) : (
              <ProgramsCard
                unlockedBookIds={user?.unlockedBookIds || []}
                onSelectBook={(id) => setSelectedBookId(id)}
                onJumpToProof={() => scrollToSection('proof')}
                onSwitchToCoaching={() => {
                  setActiveView('coaching');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
              />
            )}
          </section>
        </div>
      </main>

      {/* On PROGRAMS view: render all 5 "A LOOK INSIDE." book previews + "ALL FIVE." Full Deck section */}
      {activeView === 'programs' && (
        <ProgramsDetailSections onStartCheckout={(item) => setCheckoutItem(item)} />
      )}

      {/* 2-Column Proof Section + Divider (shown on both Coaching & Programs views) */}
      <ProofSection />

      {/* On COACHING view: Questions Before You Apply (FAQ). On PROGRAMS view: Full-bleed Closing Banner */}
      {activeView === 'coaching' ? (
        <FaqSection />
      ) : (
        <section className="banner">
          <img
            className="banner-bg"
            src={HERO_VIDEO_FALLBACK_POSTER}
            alt=""
            aria-hidden="true"
          />
          <video
            className="banner-fg"
            autoPlay
            loop
            muted
            playsInline
            poster={HERO_VIDEO_FALLBACK_POSTER}
          >
            <source src="/media/hero-yoga.mp4" type="video/mp4" />
          </video>
          <div className="wrap">
            <h2 className="shine">
              DO IT
              <br />
              ANYWAY.
            </h2>
            <p>
              Six months from now you&apos;re either six months in, or starting over again. Same
              six months either way. Pick your plan and start Monday.
            </p>
            <button
              type="button"
              className="btn"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            >
              Pick your program
            </button>
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className="footer">
        <div className="footer-inner">
          <a
            href="#top"
            className="logo-card"
            style={{ width: 60, height: 81 }}
            aria-label="YOGNIX back to top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          >
            <span className="logo-card-corner" style={{ fontSize: '0.78rem' }}>
              <SuitSvg suit="♠" />
            </span>
            <span className="logo-card-center">
              <Spade3dSvg size={26} />
              <span className="logo-card-brand" style={{ fontSize: '0.36rem' }}>
                YOGNIX
              </span>
            </span>
            <span className="logo-card-corner bottom" style={{ fontSize: '0.78rem' }}>
              <SuitSvg suit="♠" />
            </span>
          </a>

          <div style={{ display: 'flex', gap: 18, fontSize: '0.88rem', color: 'var(--text-2)' }}>
            <button
              type="button"
              onClick={() => setLegalDoc('privacy')}
              style={{ textDecoration: 'underline' }}
            >
              Privacy
            </button>
            <button
              type="button"
              onClick={() => setLegalDoc('terms')}
              style={{ textDecoration: 'underline' }}
            >
              Terms
            </button>
            <button
              type="button"
              onClick={() => setLoginOpen(true)}
              style={{ textDecoration: 'underline' }}
            >
              {user ? 'Member Portal' : 'Member Login'}
            </button>
          </div>

          <p style={{ fontSize: '0.78rem', color: 'var(--muted)', margin: 0, lineHeight: 1.55 }}>
            Consult a physician before starting a new yoga or breathwork program. Individual
            flexibility and strength outcomes vary based on consistency, sleep, and effort.
          </p>

          <div className="eyebrow">© 2026 YOGNIX · Online Yoga &amp; Breath Coaching</div>
        </div>
      </footer>

      {/* Sticky Bottom Floating CTA Pill */}
      <div className={`sticky-cta ${scrolled ? 'visible' : ''}`}>
        <button
          type="button"
          className="btn"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          {activeView === 'coaching' ? 'Apply' : 'Pick your program'}
        </button>
      </div>

      {/* Modals */}
      <BookPreviewModal
        book={selectedBook}
        unlockedBookIds={user?.unlockedBookIds || []}
        onClose={() => setSelectedBookId(null)}
        onStartCheckout={(item) => {
          setSelectedBookId(null);
          setCheckoutItem(item);
        }}
        onSwitchToCoachingProtocol={() => {
          setSelectedBookId(null);
          setActiveView('coaching');
          setSelectedPlanId('protocol');
        }}
      />

      <CoachingPlanModal
        planId={selectedPlanId}
        onClose={() => setSelectedPlanId(null)}
        onStartCheckout={(item) => {
          setSelectedPlanId(null);
          setCheckoutItem(item);
        }}
        onApplyNow={() => {
          setSelectedPlanId(null);
          setActiveView('coaching');
          scrollToSection('apply');
        }}
      />

      <LoginModal
        isOpen={loginOpen}
        user={user}
        onClose={() => setLoginOpen(false)}
        onLogin={(acct) => setUser(acct)}
        onLogout={() => setUser(null)}
        onOpenBook={(bookId) => setSelectedBookId(bookId)}
      />

      <PaymentModal
        item={checkoutItem}
        userEmail={user?.email}
        onClose={() => setCheckoutItem(null)}
        onPaymentSuccess={handlePaymentSuccess}
      />

      <LegalModal doc={legalDoc} onClose={() => setLegalDoc(null)} />
    </div>
  );
}

export default App;
