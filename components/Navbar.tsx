import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Menu, X, LogOut } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import AuthModal from './AuthModal';
import Logo from './ui/Logo';
import { useLocation, useNavigate } from 'react-router-dom';

const Navbar = ({ onPreview }: { onPreview?: () => void }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authView, setAuthView] = useState<'login' | 'signup'>('login');
  const { user, signOut } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [showShortcut, setShowShortcut] = useState(false);
  useEffect(() => {
    if (!onPreview || user) return;
    const hero = document.getElementById('home');
    if (!hero) return;
    const visible = new Set<Element>();
    let pastHero = false;
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.target === hero) pastHero = entry.boundingClientRect.bottom <= 0;
        else if (entry.isIntersecting) visible.add(entry.target);
        else visible.delete(entry.target);
      }
      setShowShortcut(pastHero && visible.size === 0);
    });
    observer.observe(hero);
    document
      .querySelectorAll('#preview, #courses, #pricing, .lp-final, #resources, footer')
      .forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [onPreview, user]);
  const shortcut = showShortcut && !isMobileMenuOpen && !user && !!onPreview;
  const mobileToggleRef = useRef<HTMLButtonElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  // Close mobile menu on route change — idiomatic React pattern for resetting
  // local UI state in response to external navigation.
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  // Escape to close + focus management: move focus into the menu when it opens
  // and restore it to the toggle on close.
  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const toggle = mobileToggleRef.current;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsMobileMenuOpen(false);
        return;
      }
      if (e.key !== 'Tab' || !mobileMenuRef.current) return;

      const focusable = Array.from(
        mobileMenuRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      );
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    requestAnimationFrame(() => mobileMenuRef.current?.focus());
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      toggle?.focus();
    };
  }, [isMobileMenuOpen]);

  const handleScrollToSection = useCallback(
    (sectionId: string) => {
      setIsMobileMenuOpen(false);
      if (location.pathname !== '/') {
        navigate('/');
        // Use requestAnimationFrame to wait for DOM update after navigation
        const waitForElement = (attempts = 0) => {
          requestAnimationFrame(() => {
            const element = document.getElementById(sectionId);
            if (element) {
              element.scrollIntoView({
                behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
                  ? 'auto'
                  : 'smooth',
              });
            } else if (attempts < 10) {
              waitForElement(attempts + 1);
            }
          });
        };
        waitForElement();
      } else {
        const element = document.getElementById(sectionId);
        if (element)
          element.scrollIntoView({
            behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
              ? 'auto'
              : 'smooth',
          });
      }
    },
    [location.pathname, navigate]
  );

  // Give OAuth a return target before opening the modal: signInWithGoogle does a
  // full-page redirect, so onLoginSuccess never fires on the way back — the
  // LandingPage consumer effect reads this key instead. Don't clobber a more
  // specific redirect a ProtectedRoute may have stored.
  const handleOpenAuth = useCallback(() => {
    if (!sessionStorage.getItem('redirectAfterLogin')) {
      sessionStorage.setItem('redirectAfterLogin', '/education');
    }
    setAuthView('login');
    setIsAuthModalOpen(true);
  }, []);

  const handleStartFree = useCallback(() => {
    if (!user && onPreview) return onPreview();
    if (user) {
      navigate('/education');
      return;
    }
    sessionStorage.setItem('redirectAfterLogin', '/education');
    setAuthView('signup');
    setIsAuthModalOpen(true);
  }, [user, navigate, onPreview]);

  const navLinks: { name: string; action: () => void }[] = [
    { name: 'Plan de estudio', action: () => handleScrollToSection('courses') },
    { name: 'Sobre CBas', action: () => handleScrollToSection('about') },
    { name: 'Precios', action: () => handleScrollToSection('pricing') },
    { name: 'Recursos', action: () => handleScrollToSection('resources') },
  ];

  return (
    <>
      <nav
        className={`fixed top-0 left-0 w-full z-50 border-b transition-[background-color,padding,backdrop-filter,box-shadow] duration-500 ${
          isScrolled || isMobileMenuOpen
            ? 'bg-navy-950/90 backdrop-blur-xl border-white/5 shadow-glass py-3'
            : 'bg-transparent border-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          {/* Logo */}
          <Logo
            onClick={() => {
              if (!user) handleScrollToSection('home');
            }}
            size="md"
            wordmarkClassName={shortcut ? 'max-sm:hidden' : ''}
            className="z-50"
          />

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center gap-10">
            <ul className="flex gap-6 xl:gap-8">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <button
                    type="button"
                    onClick={link.action}
                    className="text-sm font-semibold text-navy-300 hover:text-white transition-colors relative group"
                  >
                    {link.name}
                    <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-0 h-1 bg-brand-500 transition-all group-hover:w-full opacity-0 group-hover:opacity-100 rounded-full" />
                  </button>
                </li>
              ))}
            </ul>

            <div className="h-6 w-px bg-white/10 mx-2"></div>

            {/* Auth Button */}
            {user ? (
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => navigate('/education')}
                  className="px-5 py-2.5 bg-brand-500 hover:bg-brand-400 text-navy-950 rounded-xl font-bold text-sm transition-colors"
                >
                  Ir a la plataforma
                </button>
                <button
                  type="button"
                  onClick={() => signOut()}
                  className="p-2.5 bg-navy-800 hover:bg-navy-700 text-white rounded-xl transition-all border border-white/5 hover:border-white/10"
                  aria-label="Cerrar sesión"
                >
                  <LogOut size={18} aria-hidden="true" />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={handleOpenAuth}
                  className="px-4 py-2.5 text-sm font-bold text-navy-300 hover:text-white transition-colors"
                >
                  Ingresar
                </button>
                <button
                  type="button"
                  onClick={handleStartFree}
                  className="px-5 py-2.5 bg-brand-500 hover:bg-brand-400 text-navy-950 rounded-xl font-bold text-sm transition-colors shadow-glow-brand"
                >
                  Empezar gratis
                </button>
              </div>
            )}
          </div>

          {shortcut && (
            <button
              onClick={handleStartFree}
              className="lg:hidden bg-brand-500 text-navy-950 rounded-xl text-sm font-bold px-4 py-3"
            >
              Empezar gratis
            </button>
          )}
          {/* Mobile Toggle */}
          <button
            ref={mobileToggleRef}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 text-navy-300 hover:text-white z-50"
            aria-label={isMobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-menu"
          >
            {isMobileMenuOpen ? (
              <X size={28} aria-hidden="true" />
            ) : (
              <Menu size={28} aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <>
          {/* Dark overlay background */}
          <div
            className="fixed inset-0 bg-black z-[60] lg:hidden"
            onClick={() => setIsMobileMenuOpen(false)}
          />

          {/* Menu panel */}
          <div
            id="mobile-menu"
            ref={mobileMenuRef}
            role="dialog"
            aria-modal="true"
            aria-label="Menú de navegación"
            tabIndex={-1}
            className="fixed inset-0 z-[61] bg-navy-950 lg:hidden overflow-y-auto outline-none"
          >
            {/* Header with logo and close */}
            <div className="flex items-center justify-between px-6 py-6 border-b border-white/5">
              <Logo size="sm" onClick={() => setIsMobileMenuOpen(false)} />
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="p-2.5 bg-navy-900 text-navy-400 hover:text-white rounded-xl border border-white/5"
                aria-label="Cerrar menú"
              >
                <X size={20} aria-hidden="true" />
              </button>
            </div>

            {/* Navigation links */}
            <nav className="px-6 py-10">
              <ul className="space-y-4">
                {navLinks.map((link) => (
                  <li key={link.name}>
                    <button
                      type="button"
                      onClick={link.action}
                      className="block w-full text-left py-4 px-6 text-base font-semibold text-navy-300 hover:text-white hover:bg-navy-900 rounded-2xl border border-transparent hover:border-white/5 transition-all"
                    >
                      {link.name}
                    </button>
                  </li>
                ))}
              </ul>

              {/* Action buttons */}
              <div className="mt-12 space-y-3">
                {user ? (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        setIsMobileMenuOpen(false);
                        navigate('/education');
                      }}
                      className="flex items-center justify-center w-full bg-brand-500 hover:bg-brand-400 text-navy-950 font-bold py-4 px-6 rounded-2xl transition-colors"
                    >
                      Ir a la plataforma
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        signOut();
                        setIsMobileMenuOpen(false);
                      }}
                      className="flex items-center justify-center gap-3 w-full bg-navy-900 hover:bg-red-500/10 text-white hover:text-red-500 font-bold py-4 px-6 rounded-2xl border border-white/5 transition-all"
                    >
                      <LogOut size={18} aria-hidden="true" />
                      Cerrar sesión
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        setIsMobileMenuOpen(false);
                        requestAnimationFrame(handleStartFree);
                      }}
                      className="flex items-center justify-center w-full bg-brand-500 hover:bg-brand-400 text-navy-950 font-bold py-4 px-6 rounded-2xl transition-colors shadow-glow-brand"
                    >
                      Empezar gratis
                    </button>
                    <button
                      type="button"
                      onClick={() => handleScrollToSection('pricing')}
                      className="flex items-center justify-center w-full bg-navy-900 hover:bg-navy-800 border border-white/10 hover:border-brand-500/40 text-white font-bold py-4 px-6 rounded-2xl transition-all"
                    >
                      Ver planes
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        handleOpenAuth();
                        setIsMobileMenuOpen(false);
                      }}
                      className="flex items-center justify-center w-full text-navy-300 hover:text-white font-bold py-3 px-6 transition-colors"
                    >
                      Ingresar
                    </button>
                  </>
                )}
              </div>
            </nav>
          </div>
        </>
      )}

      {/* Auth Modal */}
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        initialView={authView}
        onLoginSuccess={() => {
          const redirectPath = sessionStorage.getItem('redirectAfterLogin');
          if (redirectPath) {
            sessionStorage.removeItem('redirectAfterLogin');
            navigate(redirectPath);
          }
          setIsAuthModalOpen(false);
        }}
      />
    </>
  );
};

export default Navbar;
