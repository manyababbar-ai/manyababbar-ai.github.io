import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { portfolioContent } from '../content';
import type { ThemeMode } from '../hooks/useTheme';

interface LayoutProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
  children: ReactNode;
}

const NAV_ITEMS = [
  { label: 'Research', to: '/research' },
  { label: 'Projects', to: '/projects' },
  { label: 'Experience', to: '/experience' },
  { label: 'Ask', to: '/ask' },
  { label: 'Contact', to: '/contact' },
] as const;

export function Layout({ theme, onToggleTheme, children }: LayoutProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showPeek, setShowPeek] = useState(true);
  const [isInFooterView, setIsInFooterView] = useState(false);
  const footerRef = useRef<HTMLElement | null>(null);
  const location = useLocation();

  // Close mobile drawer, reset scroll position, and show initial peek on route transitions.
  useEffect(() => {
    setMobileMenuOpen(false);
    setShowPeek(true);
    window.scrollTo(0, 0);

    const timer = window.setTimeout(() => {
      setShowPeek(false);
    }, 3500);

    return () => window.clearTimeout(timer);
  }, [location.pathname]);

  // Activity-based auto-hiding timer (like a video player control bar)
  useEffect(() => {
    let idleTimer: number | null = null;

    const resetIdleTimer = () => {
      setShowPeek(true);
      if (idleTimer) window.clearTimeout(idleTimer);
      idleTimer = window.setTimeout(() => {
        setShowPeek(false);
      }, 3500);
    };

    const handleActivity = () => {
      resetIdleTimer();
    };

    window.addEventListener('mousemove', handleActivity, { passive: true });
    window.addEventListener('scroll', handleActivity, { passive: true });
    window.addEventListener('touchstart', handleActivity, { passive: true });
    window.addEventListener('keydown', handleActivity, { passive: true });

    // Initial idle timer setup
    idleTimer = window.setTimeout(() => {
      setShowPeek(false);
    }, 3500);

    return () => {
      if (idleTimer) window.clearTimeout(idleTimer);
      window.removeEventListener('mousemove', handleActivity);
      window.removeEventListener('scroll', handleActivity);
      window.removeEventListener('touchstart', handleActivity);
      window.removeEventListener('keydown', handleActivity);
    };
  }, []);

  // IntersectionObserver for static footer view
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry) {
          setIsInFooterView(entry.isIntersecting);
        }
      },
      { threshold: 0.05 }
    );

    const currentFooter = footerRef.current;
    if (currentFooter) {
      observer.observe(currentFooter);
    }

    return () => {
      if (currentFooter) {
        observer.unobserve(currentFooter);
      }
    };
  }, []);

  const { profile } = portfolioContent;

  return (
    <div className="min-h-screen flex flex-col bg-paper text-ink transition-colors duration-200">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:bg-surface focus:text-ink focus:border focus:border-accent focus:rounded-md focus:text-sm focus:font-medium"
      >
        Skip to main content
      </a>

      {/* Sticky Minimal Top Navigation (3-Zone Contract) */}
      <header className="sticky top-0 z-40 border-b border-line bg-paper/95 backdrop-blur-[2px]">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Brand wordmark */}
          <Link
            to="/"
            className="font-serif text-lg sm:text-[1.15rem] font-medium tracking-tight text-ink hover:text-accent transition-colors whitespace-nowrap shrink-0"
          >
            {profile.name}
          </Link>

          {/* Zone 2: Primary navigation links (single-line typography, zero pills) */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium"
          >
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `relative py-1 whitespace-nowrap shrink-0 transition-colors ${
                    isActive
                      ? 'text-accent after:absolute after:left-0 after:right-0 after:-bottom-[1.2rem] after:h-[2px] after:bg-accent'
                      : 'text-ink-secondary hover:text-ink'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <a
              href={profile.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="py-1 whitespace-nowrap shrink-0 text-ink-secondary hover:text-ink transition-colors"
            >
              Resume
            </a>
          </nav>

          {/* Zone 3: Theme toggle + Mobile menu trigger */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme'}
              title={theme === 'light' ? 'Dark theme' : 'Light theme'}
              className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-line bg-surface text-ink-secondary hover:text-ink hover:border-line-strong transition-colors cursor-pointer"
            >
              {theme === 'light' ? (
                <Moon className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Sun className="h-4 w-4" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-md border border-line bg-surface text-ink-secondary hover:text-ink transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Menu className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile navigation drawer */}
        {mobileMenuOpen && (
          <nav
            id="mobile-nav-drawer"
            aria-label="Mobile navigation"
            className="md:hidden border-t border-line bg-surface px-5 py-4"
          >
            <ul className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    className={({ isActive }) =>
                      `block py-2.5 px-2 rounded-md text-base font-medium transition-colors ${
                        isActive
                          ? 'text-accent bg-accent-soft'
                          : 'text-ink-secondary hover:text-ink hover:bg-subtle'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
              <li>
                <a
                  href={profile.cvUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block py-2.5 px-2 rounded-md text-base font-medium text-ink-secondary hover:text-ink hover:bg-subtle transition-colors"
                >
                  Resume (PDF)
                </a>
              </li>
            </ul>
          </nav>
        )}
      </header>

      <main id="main-content" className="flex-1 pb-24 sm:pb-32">
        {children}
      </main>

      {/* Sleek Centered Floating Activity Pill (High-Contrast Inverted) */}
      {!isInFooterView && (
        <div
          className={`fixed bottom-6 left-1/2 -translate-x-1/2 z-50 transition-all duration-[350ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
            showPeek ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0 pointer-events-none'
          } bg-[#0F172A]/95 dark:bg-[#F1F5F9]/95 text-[#F8FAFC] dark:text-[#0F172A] backdrop-blur-md border border-line rounded-full px-5 py-2.5 shadow-xl flex items-center gap-3 sm:gap-4 text-xs sm:text-sm font-medium`}
        >
          <a
            href={`mailto:${profile.email}`}
            className="hover:text-[#93C5FD] dark:hover:text-[#2F4A8C] transition-colors whitespace-nowrap"
          >
            Email
          </a>
          <span className="opacity-60" aria-hidden="true">·</span>
          <a
            href={profile.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#93C5FD] dark:hover:text-[#2F4A8C] transition-colors whitespace-nowrap"
          >
            LinkedIn
          </a>
          <span className="opacity-60" aria-hidden="true">·</span>
          <a
            href={profile.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#93C5FD] dark:hover:text-[#2F4A8C] transition-colors whitespace-nowrap"
          >
            GitHub
          </a>
          <span className="opacity-60" aria-hidden="true">·</span>
          <a
            href={profile.scholarUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#93C5FD] dark:hover:text-[#2F4A8C] transition-colors whitespace-nowrap"
          >
            Google Scholar
          </a>
          <span className="opacity-60" aria-hidden="true">·</span>
          <a
            href={profile.cvUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#93C5FD] dark:hover:text-[#2F4A8C] transition-colors whitespace-nowrap"
          >
            CV (PDF)
          </a>
        </div>
      )}

      {/* Quiet Editorial Footer (Natural end-docking) */}
      <footer ref={footerRef} className="border-t border-line mt-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 py-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-sm text-ink-secondary">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <span className="font-medium text-ink">{profile.name}</span>
            <span aria-hidden="true">·</span>
            <span>{profile.location}</span>
            <span aria-hidden="true">·</span>
            <span>{portfolioContent.currentGoalFooter}</span>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <a
              href={`mailto:${profile.email}`}
              className="hover:text-accent transition-colors whitespace-nowrap"
            >
              Email
            </a>
            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-accent transition-colors whitespace-nowrap"
            >
              LinkedIn
            </a>
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-accent transition-colors whitespace-nowrap"
            >
              GitHub
            </a>
            <a
              href={profile.scholarUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-accent transition-colors whitespace-nowrap"
            >
              Google Scholar
            </a>
            <a
              href={profile.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-accent transition-colors whitespace-nowrap"
            >
              CV (PDF)
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
