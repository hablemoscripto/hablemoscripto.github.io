import React, { useState, useEffect } from 'react';
import { Mail, Lock, User, Loader2, ArrowLeft } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { Modal } from './ui/Modal';
import { trackSignUp, trackLogin } from '../utils/analytics';
import { PRICING_PLANS, formatCop, type CourseTier } from '../services/paymentService';

type ModalView = 'login' | 'signup' | 'forgot-password' | 'verify-email';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess?: () => void;
  initialView?: ModalView;
}

const VIEW_LABELS: Record<ModalView, string> = {
  login: 'Iniciar sesión',
  signup: 'Crear cuenta',
  'forgot-password': 'Restablecer contraseña',
  'verify-email': 'Verificar email',
};

interface PendingPlan {
  tier: 'inversor' | 'experto';
  name: string;
  priceUsd: number;
  priceCopCents: number;
}

// A user who clicked a paid plan CTA has that intent stored in
// sessionStorage.redirectAfterLogin (e.g. '/education?upgrade=inversor').
// Surface name + price so the flow acknowledges what they came to do.
function pendingPlan(): PendingPlan | null {
  try {
    const redirect = window.sessionStorage.getItem('redirectAfterLogin');
    if (!redirect) return null;
    const upgrade = new URLSearchParams(redirect.split('?')[1] ?? '').get('upgrade');
    if (upgrade !== 'inversor' && upgrade !== 'experto') return null;
    const tier = upgrade as 'inversor' | 'experto';
    const plan = PRICING_PLANS[tier as CourseTier];
    return {
      tier,
      name: plan.name,
      priceUsd: plan.priceUsd,
      priceCopCents: plan.priceCopCents,
    };
  } catch {
    return null;
  }
}

// Supabase auth errors surface raw English strings ("Failed to fetch") on
// transport failure. Translate the known failure classes; anything else keeps
// its original message so real validation errors still show.
function humanizeAuthError(message: string): string {
  if (/failed to fetch|network|load failed|fetch/i.test(message)) {
    return 'No pudimos conectar con el servidor. No es tu conexión, es un problema de nuestro lado. Intenta de nuevo en unos minutos o escríbenos a soporte@hablemoscripto.io';
  }
  if (/rate limit|too many requests/i.test(message)) {
    return 'Demasiados intentos. Espera un minuto e intenta de nuevo.';
  }
  return message;
}

export default function AuthModal({
  isOpen,
  onClose,
  onLoginSuccess,
  initialView = 'login',
}: AuthModalProps) {
  const [view, setView] = useState<ModalView>(initialView);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [newsletter, setNewsletter] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const { signIn, signUp, signInWithGoogle, resetPassword, resendVerification } = useAuth();

  // Reset form state when modal opens — idiomatic React pattern for
  // resetting local UI state in response to an external prop change.
  useEffect(() => {
    if (isOpen) {
      setView(initialView);
      setEmail('');
      setPassword('');
      setFullName('');
      setNewsletter(false);
      setError('');
      setSuccess('');
      setLoading(false);
    }
  }, [isOpen, initialView]);

  const handleDismiss = () => {
    if (view !== 'verify-email') {
      try {
        sessionStorage.removeItem('redirectAfterLogin');
      } catch {
        // Private mode can throw; the modal should still close.
      }
    }
    onClose();
  };

  const handleGoogleSignIn = async () => {
    setError('');
    setLoading(true);
    const { error } = await signInWithGoogle();
    if (error) {
      setError('Error al iniciar sesión con Google');
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    if ((view === 'login' || view === 'signup') && password.length < 6) {
      setError('La contraseña debe tener al menos 6 caracteres');
      setLoading(false);
      return;
    }

    try {
      if (view === 'login') {
        const { error } = await signIn(email, password);
        if (error) {
          if (error.message.includes('Invalid login credentials')) {
            setError('Email o contraseña incorrectos');
          } else if (error.message.includes('Email not confirmed')) {
            setView('verify-email');
          } else {
            setError(humanizeAuthError(error.message));
          }
        } else {
          trackLogin('email');
          onClose();
          if (onLoginSuccess) {
            onLoginSuccess();
          }
        }
      } else if (view === 'signup') {
        if (!fullName.trim()) {
          setError('Ingresa tu nombre');
          setLoading(false);
          return;
        }
        const { error, alreadyRegistered } = await signUp(email, password, fullName, newsletter);
        const taken =
          alreadyRegistered ||
          /already registered|already exists|user_already_exists/i.test(error?.message ?? '');
        if (taken) {
          switchTo('login');
          setError(
            'Este email ya está registrado. Inicia sesión con tu contraseña o con Google.',
          );
        } else if (error) {
          setError(humanizeAuthError(error.message));
        } else {
          trackSignUp('email');
          setView('verify-email');
        }
      }
    } catch {
      setError('Ocurrió un error. Intenta de nuevo.');
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    if (!email) {
      setError('Ingresa tu email');
      setLoading(false);
      return;
    }

    try {
      const { error } = await resetPassword(email);
      if (error) {
        setError(humanizeAuthError(error.message));
      } else {
        setSuccess(
          'Te enviamos un enlace para restablecer tu contraseña. Revisa tu email (y la carpeta de spam).'
        );
      }
    } catch {
      setError('Ocurrió un error. Intenta de nuevo.');
    } finally {
      setLoading(false);
    }
  };

  const handleResendVerification = async () => {
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      const { error } = await resendVerification(email);
      if (error) {
        setError(humanizeAuthError(error.message));
      } else {
        setSuccess('Email de verificación reenviado. Revisa tu bandeja de entrada.');
      }
    } catch {
      setError('Ocurrió un error. Intenta de nuevo.');
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setPassword('');
    setError('');
    setSuccess('');
  };

  const switchTo = (newView: ModalView) => {
    resetForm();
    setView(newView);
  };

  const errorId = 'auth-modal-error';
  const successId = 'auth-modal-success';
  const describedBy =
    [error && errorId, success && successId].filter(Boolean).join(' ') || undefined;

  return (
    <Modal isOpen={isOpen} onClose={handleDismiss} ariaLabel={VIEW_LABELS[view]}>
      <div className="px-2">
        {/* Verify Email View */}
        {view === 'verify-email' && (
          <>
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-emerald-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Mail size={32} className="text-white" aria-hidden="true" />
              </div>
              <h2 className="text-2xl font-bold text-white">Verifica tu email</h2>
              <p className="text-navy-400 mt-2">
                Te enviamos un enlace de verificación a{' '}
                <span className="text-white font-medium">{email}</span>
              </p>
            </div>

            <div className="space-y-4">
              <div className="bg-navy-800 border border-navy-600 rounded-lg p-4 text-navy-300 text-sm space-y-2">
                <p>1. Revisa tu bandeja de entrada (y spam)</p>
                <p>2. Haz clic en el enlace de verificación</p>
                <p>3. Vuelve aquí e inicia sesión</p>
              </div>

              {error && (
                <div
                  id={errorId}
                  role="alert"
                  className="bg-red-500/10 border border-red-500/50 rounded-lg p-3 text-red-400 text-sm"
                >
                  {error}
                </div>
              )}

              {success && (
                <div
                  id={successId}
                  role="status"
                  className="bg-green-500/10 border border-green-500/50 rounded-lg p-3 text-green-400 text-sm"
                >
                  {success}
                </div>
              )}

              <button
                onClick={handleResendVerification}
                disabled={loading}
                aria-busy={loading}
                className="w-full bg-navy-800 hover:bg-navy-700 text-white font-semibold py-3 rounded-lg border border-navy-600 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {loading ? (
                  <Loader2 size={20} className="animate-spin" aria-hidden="true" />
                ) : (
                  <Mail size={20} aria-hidden="true" />
                )}
                Reenviar email de verificación
              </button>

              <button
                onClick={() => switchTo('login')}
                className="w-full text-brand-400 hover:text-brand-300 font-medium transition-colors flex items-center justify-center gap-2"
              >
                <ArrowLeft size={16} aria-hidden="true" />
                Volver a iniciar sesión
              </button>
            </div>
          </>
        )}

        {/* Forgot Password View */}
        {view === 'forgot-password' && (
          <>
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-brand-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Lock size={32} className="text-white" aria-hidden="true" />
              </div>
              <h2 className="text-2xl font-bold text-white">Restablecer contraseña</h2>
              <p className="text-navy-400 mt-2">
                Te enviaremos un enlace para crear una nueva contraseña
              </p>
            </div>

            <form onSubmit={handleForgotPassword} className="space-y-4" noValidate>
              <div>
                <label
                  htmlFor="forgot-email"
                  className="block text-sm font-medium text-navy-300 mb-2"
                >
                  Email
                </label>
                <div className="relative">
                  <Mail
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-navy-400"
                    size={20}
                    aria-hidden="true"
                  />
                  <input
                    id="forgot-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="tu@email.com"
                    autoComplete="email"
                    required
                    aria-invalid={error ? 'true' : undefined}
                    aria-describedby={describedBy}
                    className="w-full bg-navy-800 border border-navy-600 rounded-lg py-3 pl-10 pr-4 text-white placeholder-navy-500 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-2 focus:ring-offset-navy-900 focus:border-transparent transition-all"
                  />
                </div>
              </div>

              {error && (
                <div
                  id={errorId}
                  role="alert"
                  className="bg-red-500/10 border border-red-500/50 rounded-lg p-3 text-red-400 text-sm"
                >
                  {error}
                </div>
              )}

              {success && (
                <div
                  id={successId}
                  role="status"
                  className="bg-green-500/10 border border-green-500/50 rounded-lg p-3 text-green-400 text-sm"
                >
                  {success}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                aria-busy={loading}
                className="w-full bg-brand-500 hover:bg-brand-400 text-navy-950 font-semibold py-3 rounded-lg transition-colors flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <>
                    <Loader2 size={20} className="animate-spin" aria-hidden="true" /> Enviando...
                  </>
                ) : (
                  'Enviar enlace de restablecimiento'
                )}
              </button>
            </form>

            <div className="mt-6 text-center">
              <button
                onClick={() => switchTo('login')}
                className="text-brand-400 hover:text-brand-300 font-medium transition-colors flex items-center justify-center gap-2 mx-auto"
              >
                <ArrowLeft size={16} aria-hidden="true" />
                Volver a iniciar sesión
              </button>
            </div>
          </>
        )}

        {/* Login / Signup View */}
        {(view === 'login' || view === 'signup') && (
          <>
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-brand-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <User size={32} className="text-white" aria-hidden="true" />
              </div>
              <h2 className="text-2xl font-bold text-white">
                {view === 'login' ? 'Iniciar sesión' : 'Crear cuenta'}
              </h2>
              {(() => {
                const plan = pendingPlan();
                if (plan) {
                  return (
                    <>
                      <p className="text-navy-400 mt-2">
                        {view === 'login'
                          ? `Inicia sesión para continuar con tu plan ${plan.name}`
                          : `Crea tu cuenta y sigue al pago del plan ${plan.name}`}
                      </p>
                      <div className="mt-4 rounded-2xl border border-brand-500/25 bg-brand-500/10 px-4 py-3 text-left">
                        <p className="text-xs font-bold uppercase tracking-wider text-brand-400 mb-1">
                          Plan seleccionado
                        </p>
                        <div className="flex items-baseline justify-between gap-3">
                          <span className="text-white font-bold">{plan.name}</span>
                          <span className="text-white font-black tabular-nums">
                            COP {formatCop(plan.priceCopCents)}
                          </span>
                        </div>
                        <p className="text-xs text-navy-300 mt-1">
                          ≈ US${plan.priceUsd} · Pago único · Acceso de por vida
                        </p>
                      </div>
                    </>
                  );
                }
                return (
                  <p className="text-navy-400 mt-2">
                    {view === 'login'
                      ? 'Accede a tu cuenta para continuar'
                      : 'Regístrate gratis y guarda tu progreso'}
                  </p>
                );
              })()}
            </div>

            <button
              onClick={handleGoogleSignIn}
              disabled={loading}
              className="w-full bg-white hover:bg-gray-100 text-gray-800 font-semibold py-3 rounded-lg transition-colors flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" aria-hidden="true">
                <path
                  fill="#4285F4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                />
                <path
                  fill="#EA4335"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                />
              </svg>
              Continuar con Google
            </button>

            <div className="flex items-center gap-4 my-6">
              <div className="flex-1 h-px bg-navy-700" aria-hidden="true"></div>
              <span className="text-navy-400 text-sm">o continúa con email</span>
              <div className="flex-1 h-px bg-navy-700" aria-hidden="true"></div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              {view === 'signup' && (
                <div>
                  <label
                    htmlFor="auth-name"
                    className="block text-sm font-medium text-navy-300 mb-2"
                  >
                    Nombre
                  </label>
                  <div className="relative">
                    <User
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-navy-400"
                      size={20}
                      aria-hidden="true"
                    />
                    <input
                      id="auth-name"
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="¿Cómo te llamas?"
                      autoComplete="name"
                      required
                      aria-invalid={error ? 'true' : undefined}
                      aria-describedby={describedBy}
                      className="w-full bg-navy-800 border border-navy-600 rounded-lg py-3 pl-10 pr-4 text-white placeholder-navy-500 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-2 focus:ring-offset-navy-900 focus:border-transparent transition-all"
                    />
                  </div>
                </div>
              )}

              <div>
                <label
                  htmlFor="auth-email"
                  className="block text-sm font-medium text-navy-300 mb-2"
                >
                  Email
                </label>
                <div className="relative">
                  <Mail
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-navy-400"
                    size={20}
                    aria-hidden="true"
                  />
                  <input
                    id="auth-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="tu@email.com"
                    autoComplete="email"
                    required
                    aria-invalid={error ? 'true' : undefined}
                    aria-describedby={describedBy}
                    className="w-full bg-navy-800 border border-navy-600 rounded-lg py-3 pl-10 pr-4 text-white placeholder-navy-500 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-2 focus:ring-offset-navy-900 focus:border-transparent transition-all"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="auth-password"
                  className="block text-sm font-medium text-navy-300 mb-2"
                >
                  Contraseña
                </label>
                <div className="relative">
                  <Lock
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-navy-400"
                    size={20}
                    aria-hidden="true"
                  />
                  <input
                    id="auth-password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    autoComplete={view === 'login' ? 'current-password' : 'new-password'}
                    required
                    minLength={6}
                    aria-invalid={error ? 'true' : undefined}
                    aria-describedby={describedBy}
                    className="w-full bg-navy-800 border border-navy-600 rounded-lg py-3 pl-10 pr-4 text-white placeholder-navy-500 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-2 focus:ring-offset-navy-900 focus:border-transparent transition-all"
                  />
                </div>
                {view === 'signup' && (
                  <p className="mt-1.5 text-xs text-navy-400">Usa al menos 6 caracteres.</p>
                )}
              </div>

              {view === 'signup' && (
                <label className="flex items-start gap-2.5 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={newsletter}
                    onChange={(e) => setNewsletter(e.target.checked)}
                    className="mt-0.5 h-4 w-4 shrink-0 accent-brand-500"
                  />
                  <span className="text-sm text-navy-300">
                    Sí, quiero recibir el análisis semanal por email. Puedo cancelar cuando quiera.
                  </span>
                </label>
              )}

              {view === 'login' && (
                <div className="text-right">
                  <button
                    type="button"
                    onClick={() => switchTo('forgot-password')}
                    className="text-sm text-navy-400 hover:text-brand-400 transition-colors"
                  >
                    ¿Olvidaste tu contraseña?
                  </button>
                </div>
              )}

              {error && (
                <div
                  id={errorId}
                  role="alert"
                  className="bg-red-500/10 border border-red-500/50 rounded-lg p-3 text-red-400 text-sm"
                >
                  {error}
                </div>
              )}

              {success && (
                <div
                  id={successId}
                  role="status"
                  className="bg-green-500/10 border border-green-500/50 rounded-lg p-3 text-green-400 text-sm"
                >
                  {success}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                aria-busy={loading}
                className="w-full bg-brand-500 hover:bg-brand-400 text-navy-950 font-bold py-3 rounded-lg transition-colors flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <>
                    <Loader2 size={20} className="animate-spin" aria-hidden="true" /> Procesando...
                  </>
                ) : view === 'login' ? (
                  'Iniciar sesión'
                ) : (
                  'Crear cuenta'
                )}
              </button>

              {view === 'signup' && (
                <p className="text-xs text-navy-400 text-center">
                  Al crear tu cuenta aceptas los{' '}
                  <a
                    href="/terminos"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline hover:text-brand-400 transition-colors"
                  >
                    Términos de Uso
                  </a>{' '}
                  y la{' '}
                  <a
                    href="/privacidad"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline hover:text-brand-400 transition-colors"
                  >
                    Política de Privacidad
                  </a>
                  .
                </p>
              )}
            </form>

            <div className="mt-6 text-center">
              <p className="text-navy-400">
                {view === 'login' ? '¿No tienes cuenta?' : '¿Ya tienes cuenta?'}
                <button
                  onClick={() => switchTo(view === 'login' ? 'signup' : 'login')}
                  className="ml-2 text-brand-400 hover:text-brand-300 font-medium transition-colors"
                >
                  {view === 'login' ? 'Regístrate' : 'Iniciar sesión'}
                </button>
              </p>
            </div>
          </>
        )}
      </div>
    </Modal>
  );
}
