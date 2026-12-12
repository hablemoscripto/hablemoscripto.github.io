import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import Navbar from './Navbar';
import Hero from './Hero';
import Features from './Features';
import Courses from './Courses';
import LessonPreview from './LessonPreview';
import { trackEvent } from '../utils/analytics';
import './landing.css';
import PricingSection from './PricingSection';
import Footer from './Footer';
import AuthModal from './AuthModal';
import MentoriaModal from './MentoriaModal';
import { useAuth } from '../contexts/AuthContext';
import type { CourseTier } from '../services/paymentService';
import { BEGINNER_LEVEL, INTERMEDIATE_LEVEL, ADVANCED_LEVEL } from '../data/levels';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { lessonPath } from '../utils/lessonPlace';
import { ArrowRight, ChevronDown, Loader2 } from 'lucide-react';

const LandingPage: React.FC = () => {
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isMentoriaModalOpen, setIsMentoriaModalOpen] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterStatus, setNewsletterStatus] = useState<
    'idle' | 'loading' | 'success' | 'error'
  >('idle');
  const [newsletterMessage, setNewsletterMessage] = useState('');
  const { user } = useAuth();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  // Check if redirected from protected route
  useEffect(() => {
    if (searchParams.get('showAuth') === 'true') {
      setIsAuthModalOpen(true);
      // Clean up the URL parameter
      searchParams.delete('showAuth');
      setSearchParams(searchParams, { replace: true });
    }
  }, [searchParams, setSearchParams]);

  // Consume post-auth redirect intent once the user becomes available. This is
  // the ONLY path that works for Google OAuth: signInWithGoogle does a full-page
  // redirect, so the in-component onLoginSuccess callback is gone by the time we
  // return — but sessionStorage survives. Guarded on a stored target so a
  // logged-in visitor deliberately viewing the landing page is never bounced.
  useEffect(() => {
    if (!user) return;
    const redirectPath = sessionStorage.getItem('redirectAfterLogin');
    if (redirectPath) {
      sessionStorage.removeItem('redirectAfterLogin');
      navigate(redirectPath);
    }
  }, [user, navigate]);

  const [showAll, setShowAll] = useState(false);
  const openCourse = (target = '/education') => {
    if (user) return navigate(target);
    sessionStorage.setItem('redirectAfterLogin', target);
    trackEvent('landing_signup_open', { target });
    setIsAuthModalOpen(true);
  };
  const preview = React.useCallback(() => {
    if (user) return navigate('/education');
    trackEvent('landing_preview_start');
    const section = document.getElementById('preview');
    section?.focus({ preventScroll: true });
    section?.scrollIntoView({
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
    });
  }, [user, navigate]);
  const handlePublicPlanCta = (tier: CourseTier) => {
    trackEvent('landing_plan_select', { tier });
    openCourse(tier === 'free' ? lessonPath(1) : '/education?upgrade=' + tier);
  };

  const handleLoginSuccess = () => {
    // Synchronous path for email/password login (fires before the user-state
    // effect, so it wins the race and the effect then no-ops). OAuth never
    // reaches here — the effect above handles it.
    const redirectPath = sessionStorage.getItem('redirectAfterLogin');
    if (redirectPath) {
      sessionStorage.removeItem('redirectAfterLogin');
      navigate(redirectPath);
    } else {
      navigate('/education');
    }
  };

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Basic email validation
    const email = newsletterEmail.trim().toLowerCase();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setNewsletterStatus('error');
      setNewsletterMessage('Por favor ingresa un email válido');
      return;
    }

    setNewsletterStatus('loading');
    setNewsletterMessage('');

    try {
      const { supabase } = await import('../lib/supabase');
      const { error } = await supabase.from('newsletter_subscribers').insert([{ email }]);

      if (error) {
        // Check if it's a duplicate email error
        if (error.code === '23505') {
          setNewsletterStatus('success');
          setNewsletterMessage('Este email ya recibe el análisis semanal.');
        } else {
          throw error;
        }
      } else {
        setNewsletterStatus('success');
        setNewsletterMessage('¡Listo! Quedaste suscrito. Tu próximo análisis te llegará pronto.');
        setNewsletterEmail('');

        // Reset success message after 5 seconds
        setTimeout(() => {
          setNewsletterStatus('idle');
          setNewsletterMessage('');
        }, 5000);
      }
    } catch {
      setNewsletterStatus('error');
      setNewsletterMessage('No pudimos completar la suscripción. Intenta de nuevo.');
    }
  };

  return (
    <div className="landing">
      <Helmet>
        <title>Hablemos Cripto: Aprende Cripto con Criterio desde Cero</title>
        <meta
          name="description"
          content="Educación cripto en español para Latinoamérica. Aprende Bitcoin, wallets, seguridad, análisis de mercado y DeFi con una ruta estructurada."
        />
        <meta
          property="og:title"
          content="Hablemos Cripto: Aprende Cripto con Criterio desde Cero"
        />
        <meta
          property="og:description"
          content="Una ruta estructurada para entender Bitcoin, wallets, seguridad, análisis de mercado y DeFi antes de arriesgar tu dinero."
        />
        <meta property="og:url" content="https://hablemoscripto.io" />
        <meta
          name="twitter:title"
          content="Hablemos Cripto: Aprende Cripto con Criterio desde Cero"
        />
        <meta
          name="twitter:description"
          content="Educación cripto para LATAM, con seguridad y gestión de riesgo primero."
        />
        <link rel="canonical" href="https://hablemoscripto.io" />
      </Helmet>
      <Navbar onPreview={preview} />
      <main id="contenido" tabIndex={-1} className="outline-none">
        <Hero onStartLearning={preview} signedIn={!!user} />
        <LessonPreview
          onFinishReading={() => openCourse(lessonPath(1) + '#quiz')}
          onContinue={() => openCourse(lessonPath(1))}
          signedIn={!!user}
        />
        <Courses
          onStartFree={() => openCourse(user ? '/education' : lessonPath(1))}
          signedIn={!!user}
        />
        <Features />
        <section id="pricing" className="lp-block lp-band">
          <PricingSection variant="public" onPublicCta={handlePublicPlanCta} />
          <details id="mentoria" className="lp-more">
            <summary>
              ¿Cómo funciona el acompañamiento? <ChevronDown />
            </summary>
            <p>
              Con Cripto Experto te escribiré en dos días hábiles para coordinar tu bienvenida
              privada. La comunidad y los encuentros mensuales están en preparación, sin fecha de
              apertura confirmada.
            </p>
            <p>La mentoría individual se solicita por separado. Cripto Experto te da prioridad.</p>
            <button className="lp-link" onClick={() => setIsMentoriaModalOpen(true)}>
              Solicitar mentoría <ArrowRight size={16} />
            </button>
          </details>
        </section>
        <section id="faq" className="lp-block lp-wrap lp-split">
          <div>
            <p className="lp-kicker">Preguntas frecuentes</p>
            <h2>Antes de empezar</h2>
          </div>
          <div>
            {[
              [
                '¿Puedo empezar sin pagar?',
                'Sí. Prueba la primera lección sin registrarte. Con una cuenta gratuita accedes a las 20 lecciones del nivel principiante y puedes guardar tu progreso sin tarjeta.',
              ],
              [
                '¿Necesito experiencia previa?',
                'Empezamos desde cero. Puedes seguir las explicaciones sin comprar criptomonedas.',
              ],
              [
                '¿Cuánto tiempo necesito?',
                `Principiante toma ${BEGINNER_LEVEL.stats.duration}, Intermedio ${INTERMEDIATE_LEVEL.stats.duration} y Avanzado ${ADVANCED_LEVEL.stats.duration}. La práctica puede tomar más tiempo.`,
              ],
              [
                '¿Qué incluye cada plan?',
                'Principiante incluye el primer nivel. Inversor y Cripto Experto incluyen las 45 lecciones. Cripto Experto añade una bienvenida personal y acceso a la comunidad cuando abra.',
              ],
              [
                '¿El acceso es de por vida?',
                'Sí. Los dos planes de pago incluyen el curso completo de por vida, con un único pago y sin renovación automática.',
              ],
              [
                '¿Cómo funcionan el pago y la garantía?',
                'El pago con tarjeta se procesa en pesos colombianos a través de Wompi. Tienes 7 días para solicitar el reembolso completo en soporte@hablemoscripto.io.',
              ],
              [
                '¿Puedo aprender desde mi celular?',
                'Sí. Puedes continuar desde tu celular, tablet o computador con la misma cuenta.',
              ],
              [
                '¿Qué riesgos tienen las criptomonedas?',
                'Puedes perder el dinero invertido. El curso es educativo y cubre seguridad, estafas y gestión del riesgo.',
              ],
              [
                '¿Hay enlaces de referido?',
                'Algunas lecciones incluyen enlaces de referido identificados. Usarlos es opcional.',
              ],
              [
                '¿Qué pasa después de pagar?',
                'Una vez confirmado el pago, encontrarás los tres niveles en tu cuenta.',
              ],
              [
                '¿Puede cambiar el precio?',
                'Si cambia el precio de lanzamiento, avisaremos con 30 días de anticipación. Si ya compraste, conservas el acceso al curso.',
              ],
            ]
              .slice(0, showAll ? undefined : 7)
              .map(([q, a]) => (
                <details key={q}>
                  <summary>
                    {q}
                    <ChevronDown size={18} />
                  </summary>
                  <p>{a}</p>
                </details>
              ))}
            <button
              className="lp-link"
              aria-expanded={showAll}
              onClick={() => setShowAll(!showAll)}
            >
              {showAll ? 'Mostrar menos' : 'Ver todas las preguntas'}
            </button>
          </div>
        </section>
        <section className="lp-final lp-block">
          <h2>{user ? 'Continúa donde lo dejaste' : 'Tu primera lección empieza aquí'}</h2>
          <p>Descubre cómo funciona el dinero y por qué nació Bitcoin.</p>
          <button
            className="lp-btn"
            onClick={() => openCourse(user ? '/education' : lessonPath(1))}
          >
            {user ? 'Ir a mis lecciones' : 'Crear cuenta gratis'} <ArrowRight size={18} />
          </button>
          {!user && <p className="lp-note">20 lecciones gratis · Sin tarjeta</p>}
        </section>
        {/* Resources / Newsletter Section */}
        <section id="resources" className="py-12 relative scroll-mt-28">
          <div className="absolute inset-0 bg-transparent"></div>
          <div className="container max-w-4xl mx-auto px-6 text-center relative z-10">
            <h2 className="text-3xl font-bold text-white mb-4">Recibe mi análisis semanal</h2>
            <p className="text-navy-400 mb-8">
              Una lectura del mercado para Latinoamérica, directamente en tu correo.
            </p>
            <form
              className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto"
              onSubmit={handleNewsletterSubmit}
            >
              <input
                type="email"
                placeholder="tu@email.com"
                aria-label="Email para newsletter"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                disabled={newsletterStatus === 'loading'}
                className="min-w-0 flex-1 px-6 py-3 rounded-xl bg-navy-900 border border-navy-700 text-white focus:border-brand-500 focus:outline-none transition-colors disabled:opacity-50"
                required
              />
              <button
                type="submit"
                disabled={newsletterStatus === 'loading'}
                aria-busy={newsletterStatus === 'loading'}
                className="px-8 py-3 bg-brand-500 hover:bg-brand-400 text-navy-900 font-bold rounded-xl transition-colors disabled:opacity-50 disabled:cursor-not-allowed inline-flex items-center justify-center gap-2"
              >
                {newsletterStatus === 'loading' ? (
                  <>
                    <Loader2 size={18} className="animate-spin" aria-hidden="true" />
                    Enviando...
                  </>
                ) : (
                  'Suscribirse'
                )}
              </button>
            </form>

            {/* Status Messages */}
            <div aria-live="polite" aria-atomic="true">
              {newsletterMessage && (
                <p
                  className={`text-sm mt-4 font-medium ${
                    newsletterStatus === 'success' ? 'text-green-400' : 'text-red-400'
                  }`}
                >
                  {newsletterMessage}
                </p>
              )}
            </div>

            <p className="text-xs text-navy-400 mt-4">Sin spam. Cancela cuando quieras.</p>
          </div>
        </section>
      </main>
      <Footer onNavigateEducation={() => openCourse()} />

      {/* Auth Modal for protected navigation — defaults to signup since landing CTAs are primarily for new visitors. */}
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        onLoginSuccess={handleLoginSuccess}
        initialView="signup"
      />

      <MentoriaModal isOpen={isMentoriaModalOpen} onClose={() => setIsMentoriaModalOpen(false)} />
    </div>
  );
};

export default LandingPage;
