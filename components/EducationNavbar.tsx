import { ChatDock } from '../contexts/ChatDock';
import { useProgress } from '../contexts/ProgressContext';
import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, BarChart3, LogOut, Zap, Trophy, Search } from 'lucide-react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import Logo from './ui/Logo';
import { useGamification } from '../contexts/GamificationContext';
import { useAuth } from '../contexts/AuthContext';
import { useEntitlements } from '../contexts/EntitlementsContext';
import { hasCommunityAccess } from '../services/paymentService';

// Cripto Experto Discord invite. Keep in sync with the invite in the Experto
// welcome email (_shared/welcome-email.ts).
const COMMUNITY_INVITE_URL = 'https://discord.gg/CQYyvzQb65';

interface EducationNavbarProps {
  globalProgress: number;
  onOpenProgress: () => void;
  onOpenSearch?: () => void;
  currentView?: 'dashboard' | 'level-beginner' | 'level-intermediate' | 'level-advanced' | 'lesson';
}

const EducationNavbar: React.FC<EducationNavbarProps> = ({
  globalProgress,
  onOpenProgress,
  onOpenSearch,
  currentView,
}) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const dock = React.useContext(ChatDock);
  const navigate = useNavigate();
  const location = useLocation();
  const mobileToggleRef = useRef<HTMLButtonElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);

  // Close mobile menu on route change — idiomatic React pattern for resetting
  // local UI state in response to external navigation.
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  // Lock body scroll while the mobile menu is open.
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

  // Escape to close + focus the menu when it opens; restore focus to the
  // toggle on close.
  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const toggle = mobileToggleRef.current;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsMobileMenuOpen(false);
      if (e.key !== 'Tab') return;
      const menu = mobileMenuRef.current;
      const items = menu?.querySelectorAll<HTMLElement>('a[href],button:not(:disabled)');
      if (!items?.length) return;
      const first = items[0],
        last = items[items.length - 1];
      if (e.shiftKey && (document.activeElement === first || document.activeElement === menu)) {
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

  useEffect(() => {
    if (!onOpenSearch) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsMobileMenuOpen(false);
        onOpenSearch();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [onOpenSearch]);

  const { status } = useProgress();
  const { xp, streak } = useGamification();
  const { signOut } = useAuth();
  const { entitlements } = useEntitlements();
  const showCommunity = hasCommunityAccess(entitlements);

  const handleLogout = async () => {
    await signOut();
    navigate('/');
  };

  return (
    <nav className="@container sticky top-0 z-40 bg-navy-950 border-b border-white/5">
      <div className="max-w-[1200px] mx-auto w-[92%]">
        <div className="flex items-center justify-between h-16">
          {/* Logo Area */}
          <div className="flex items-center gap-8">
            <Logo size="sm" wordmarkClassName="hidden @min-[24rem]:inline" />
          </div>

          {currentView === 'dashboard' && <div ref={dock} className="ml-auto @min-[64rem]:mr-4" />}
          {/* Desktop Nav */}
          <div className="hidden @min-[64rem]:flex items-center gap-3 @min-[78rem]:gap-5">
            {status === 'ready' && (xp > 0 || streak > 0) && (
              <button
                className="text-sm font-medium text-navy-300 hidden @min-[78rem]:flex items-center gap-2 min-h-11"
                onClick={onOpenProgress}
              >
                <Trophy size={16} aria-hidden />
                {xp} XP · {streak} {streak === 1 ? 'día' : 'días'}
              </button>
            )}
            {onOpenSearch && (
              <button
                onClick={onOpenSearch}
                className="flex items-center gap-2 px-3 min-h-11 rounded-full bg-navy-900 border border-navy-800 hover:border-brand-500/30 transition-all text-sm text-navy-400 hover:text-white"
                aria-label="Buscar lecciones"
              >
                <Search size={16} aria-hidden="true" />
                <span className="hidden @min-[64rem]:inline">Buscar</span>
                <kbd className="hidden @min-[64rem]:inline-flex ml-1 px-1.5 py-0.5 text-[10px] bg-navy-700 rounded border border-navy-600 text-navy-200">
                  Ctrl K
                </kbd>
              </button>
            )}

            <button
              onClick={onOpenProgress}
              className="flex items-center gap-3 px-4 min-h-11 rounded-full bg-navy-900 border border-navy-800 hover:border-brand-500/30 transition-all group"
            >
              <BarChart3 size={18} className="text-brand-400" aria-hidden />
              <span className="text-sm font-medium">Mi progreso</span>
            </button>

            <div className="h-6 w-px bg-navy-800"></div>

            {showCommunity && (
              <a
                href={COMMUNITY_INVITE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium text-navy-300 hover:text-white transition-colors"
              >
                Comunidad
              </a>
            )}

            <Link
              to="/"
              className="text-sm font-medium text-navy-400 hover:text-white transition-colors"
              aria-label="Ir al sitio público"
            >
              Sitio
            </Link>

            <button
              onClick={handleLogout}
              className="flex items-center gap-2 text-sm font-medium text-navy-400 hover:text-white transition-colors"
            >
              <LogOut size={16} />
              Salir
            </button>
          </div>

          <div className="flex @min-[64rem]:hidden items-center">
            <button
              onClick={onOpenProgress}
              className="grid place-items-center min-h-[44px] min-w-[44px]"
              aria-label="Mi progreso"
            >
              <BarChart3 size={21} className="text-brand-400" aria-hidden />
            </button>
            {/* Mobile Toggle */}
            <button
              ref={mobileToggleRef}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 min-h-[44px] min-w-[44px] flex items-center justify-center text-navy-400 hover:text-white"
              aria-label={isMobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
              aria-expanded={isMobileMenuOpen}
              aria-controls="education-mobile-menu"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Course progress. Hidden on lesson pages so the reading bar is the
          single hairline under this nav. */}
      {status === 'ready' && globalProgress > 0 && currentView !== 'lesson' && (
        <div className="h-0.5 bg-navy-900 w-full">
          <div
            className="h-full bg-gradient-to-r from-brand-500 to-brand-400 shadow-[0_0_10px_rgba(245,158,11,0.5)] transition-all duration-1000 ease-out"
            style={{ width: globalProgress + '%' }}
          ></div>
        </div>
      )}

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <>
          {/* Backdrop — click to dismiss */}
          <div
            className="fixed inset-0 top-16 bg-black/60 z-40 @min-[64rem]:hidden"
            onClick={() => setIsMobileMenuOpen(false)}
            aria-hidden="true"
          />
          <div
            id="education-mobile-menu"
            ref={mobileMenuRef}
            role="dialog"
            aria-modal="true"
            aria-label="Menú de navegación"
            tabIndex={-1}
            className="@min-[64rem]:hidden max-h-[calc(100dvh-4rem)] overflow-y-auto bg-navy-900 border-b border-white/5 p-4 space-y-4 absolute w-full shadow-2xl z-50 outline-none"
          >
            <div className="flex justify-between items-center p-3 bg-navy-800/50 rounded-lg">
              <div className="flex items-center gap-2 text-amber-400">
                <Zap size={18} className="fill-amber-400" />
                <span className="font-bold">{streak} días</span>
              </div>
              <div className="flex items-center gap-2 text-navy-100">
                <Trophy size={18} className="text-brand-500" />
                <span className="font-bold">{xp} XP</span>
              </div>
            </div>
            {onOpenSearch && (
              <button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  onOpenSearch();
                }}
                className="w-full flex items-center gap-2 p-3 rounded-lg bg-navy-800 text-left text-navy-300"
              >
                <Search size={16} aria-hidden="true" /> Buscar Lecciones
              </button>
            )}
            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                onOpenProgress();
              }}
              className="w-full flex items-center justify-between p-3 rounded-lg bg-navy-800 text-left"
            >
              <span className="text-navy-300">Mi Progreso</span>
              <span className="font-bold text-brand-500">
                {status === 'ready' ? globalProgress + '%' : '—'}
              </span>
            </button>
            {showCommunity && (
              <a
                href={COMMUNITY_INVITE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center gap-2 p-3 rounded-lg bg-navy-800 text-left text-navy-300"
              >
                Comunidad
              </a>
            )}
            <Link
              to="/"
              onClick={() => setIsMobileMenuOpen(false)}
              className="w-full flex items-center gap-2 p-3 rounded-lg bg-navy-800 text-left text-navy-300"
              aria-label="Ir al sitio público"
            >
              Sitio
            </Link>
            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-2 p-3 text-navy-400"
            >
              <LogOut size={16} /> Cerrar sesión
            </button>
          </div>
        </>
      )}
    </nav>
  );
};

export default EducationNavbar;
