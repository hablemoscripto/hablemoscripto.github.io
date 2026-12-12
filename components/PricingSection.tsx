import { motion, useReducedMotion } from 'framer-motion';
import { Check, ChevronDown, Crown, Zap, ShieldCheck } from 'lucide-react';
import {
  PRICING_PLANS,
  formatCop,
  type CourseTier,
  type UserEntitlements,
} from '../services/paymentService';

interface PricingSectionProps {
  variant?: 'authenticated' | 'public';
  entitlements?: UserEntitlements;
  onSelectPlan?: (planId: 'inversor' | 'experto') => void;
  onPublicCta?: (tier: CourseTier) => void;
}

const COURSE_PLAN_ORDER: CourseTier[] = ['free', 'inversor', 'experto'];

const COURSE_TIER_RANK: Record<CourseTier, number> = {
  free: 0,
  inversor: 1,
  experto: 2,
};

const PUBLIC_NAMES: Record<CourseTier, string> = {
  free: 'Primer nivel',
  inversor: 'Curso completo',
  experto: 'Curso + acompañamiento',
};

function PlanComparison() {
  return (
    <details className="lp-more">
      <summary>
        Comparar los tres planes <ChevronDown size={18} />
      </summary>
      <table>
        <thead>
          <tr>
            <th scope="col">Incluye</th>
            {COURSE_PLAN_ORDER.map((tier) => (
              <th key={tier} scope="col">
                <span className="hidden sm:inline">{PRICING_PLANS[tier].name}</span>
                <span className="sm:hidden">
                  {tier === 'free' ? 'Gratis' : tier === 'experto' ? 'Experto' : 'Inversor'}
                </span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {[
            ['Lecciones', '20', '45', '45'],
            ['Niveles', '1', '3', '3'],
            ['Certificados', '1', '3', '3'],
            ['Sesión 1 a 1', '—', '—', 'Sí'],
            ['Comunidad al abrir', '—', '—', 'Sí'],
          ].map(([label, ...cells]) => (
            <tr key={label}>
              <th scope="row">{label}</th>
              {cells.map((cell, i) => (
                <td key={i}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </details>
  );
}

const PUBLIC_CTA_LABELS: Record<CourseTier, string> = {
  free: 'Empezar gratis',
  inversor: 'Elegir Inversor',
  experto: 'Elegir Cripto Experto',
};

// Inversor is the primary paid recommendation while community/live for Experto
// is still opening with fundadores. Keep Experto available and honest, not hyped.
const RECOMMENDED_TIER: CourseTier = 'inversor';

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, duration: 0.5, ease: 'easeOut' as const },
  }),
  visibleReduced: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.01 },
  },
};

export default function PricingSection({
  variant = 'authenticated',
  entitlements,
  onSelectPlan,
  onPublicCta,
}: PricingSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const formatUSD = (amount: number) => (amount === 0 ? 'Gratis' : `$${amount}`);

  const isPublic = variant === 'public';
  const currentCourseTier = entitlements?.courseTier ?? 'free';

  const isCurrentPlan = (tier: CourseTier) => !isPublic && tier === currentCourseTier;

  const isIncluded = (tier: CourseTier) =>
    !isPublic && COURSE_TIER_RANK[tier] < COURSE_TIER_RANK[currentCourseTier];

  return (
    <div className="container max-w-7xl mx-auto px-6">
      <div className="text-center mb-8 md:mb-10">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-navy-900 border border-white/10 text-brand-500 text-xs font-black uppercase tracking-[0.2em] mb-4">
          Planes y Precios
        </div>

        <h2 className="text-4xl md:text-5xl font-heading font-black text-white tracking-tighter mb-3">
          Elige cómo aprender
        </h2>
        <p className="text-base md:text-lg text-navy-300 max-w-2xl mx-auto">
          Ambos planes de pago incluyen las 45 lecciones de por vida. Cripto Experto añade
          acompañamiento.
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-6 items-stretch">
        {COURSE_PLAN_ORDER.map((courseTier, index) => {
          const plan = PRICING_PLANS[courseTier];
          const isCurrent = isCurrentPlan(courseTier);
          const included = isIncluded(courseTier);
          const isFreePlan = courseTier === 'free';
          const isRecommended = courseTier === RECOMMENDED_TIER;
          const isExperto = courseTier === 'experto';

          return (
            <motion.div
              key={plan.id}
              custom={index}
              variants={cardVariants}
              initial={isPublic || prefersReducedMotion ? false : 'hidden'}
              whileInView={isPublic || prefersReducedMotion ? 'visibleReduced' : 'visible'}
              viewport={{ once: true, margin: '-80px' }}
              className={`group relative flex flex-col rounded-3xl overflow-hidden transition-all duration-300 ${
                isRecommended
                  ? 'border border-brand-500/40 shadow-[0_0_50px_rgba(245,158,11,0.1)] lg:scale-[1.02]'
                  : isExperto
                    ? 'border border-white/15'
                    : 'border border-white/10'
              }`}
            >
              <div className="absolute inset-0 bg-navy-900/70 backdrop-blur-xl" />

              {isRecommended && (
                <div className="absolute inset-0 rounded-3xl border border-brand-500/25 pointer-events-none" />
              )}

              <div className="relative z-10 flex h-full flex-col p-6 md:p-8">
                <div>
                  {!isPublic && (
                    <div className="flex items-center gap-3 mb-4">
                      <div
                        className={`flex h-12 w-12 items-center justify-center rounded-2xl ${
                          isRecommended
                            ? 'bg-gradient-to-br from-brand-400 to-brand-600 shadow-lg shadow-brand-500/25'
                            : isFreePlan
                              ? 'bg-navy-800 border border-white/10'
                              : 'bg-navy-800 border border-white/10'
                        }`}
                      >
                        {isExperto ? (
                          <Crown className="h-5 w-5 text-brand-400" aria-hidden="true" />
                        ) : (
                          <Zap
                            className={`h-5 w-5 ${isRecommended ? 'text-navy-950' : 'text-brand-400'}`}
                            aria-hidden="true"
                          />
                        )}
                      </div>

                      {isRecommended && (
                        <span className="rounded-full bg-brand-500 px-3 py-1 text-xs font-black uppercase tracking-[0.15em] text-navy-950">
                          Recomendado
                        </span>
                      )}
                    </div>
                  )}
                  {isPublic && <p className="lp-plan-label">{PUBLIC_NAMES[courseTier]}</p>}
                  <h3 className="text-2xl font-heading font-black text-white tracking-tight">
                    {plan.name}
                  </h3>
                  {!isPublic && (
                    <p className="mt-2 text-sm text-navy-300 leading-snug">{plan.description}</p>
                  )}
                </div>

                <div className="mt-5 mb-5">
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-bold text-white tracking-tight">
                      {isPublic && !isFreePlan
                        ? formatCop(plan.priceCopCents)
                        : formatUSD(plan.priceUsd)}
                    </span>
                    {!isFreePlan && (
                      <span className="text-sm font-medium text-navy-400 ml-1">
                        {isPublic ? 'COP' : 'USD'}
                      </span>
                    )}
                  </div>
                  {!isFreePlan && plan.priceCopCents > 0 && (
                    <p className="text-sm text-navy-300 mt-1.5 font-medium">
                      {isPublic
                        ? '≈ US' + formatUSD(plan.priceUsd)
                        : 'COP ' + formatCop(plan.priceCopCents)}
                    </p>
                  )}
                  {!isFreePlan && (
                    <p className="text-xs text-navy-400 mt-2 font-medium">
                      Pago único · Acceso de por vida
                    </p>
                  )}
                </div>

                <ul className="space-y-3.5 mb-8 flex-1">
                  {plan.features.map((feature, fi) => (
                    <li key={fi} className="flex items-start gap-3 text-sm">
                      <Check
                        size={17}
                        className={`mt-0.5 flex-shrink-0 ${
                          isRecommended ? 'text-brand-400' : 'text-navy-400'
                        }`}
                        aria-hidden="true"
                      />
                      <span className="text-navy-200">{feature}</span>
                    </li>
                  ))}
                </ul>

                {isPublic ? (
                  <button
                    type="button"
                    onClick={() => onPublicCta?.(courseTier)}
                    className={`mt-auto w-full rounded-2xl py-3.5 text-sm font-bold transition-all duration-200 ${
                      isRecommended
                        ? 'bg-brand-500 text-navy-950 hover:bg-brand-400'
                        : isFreePlan
                          ? 'border border-white/10 bg-navy-800 text-white hover:bg-navy-700 hover:border-white/20'
                          : 'border border-brand-500/30 bg-navy-800 text-white hover:border-brand-500/50 hover:bg-navy-700'
                    }`}
                  >
                    {PUBLIC_CTA_LABELS[courseTier]}
                  </button>
                ) : isCurrent ? (
                  <div className="mt-auto w-full rounded-2xl border border-brand-500/30 bg-brand-500/10 py-3.5 text-center text-sm font-bold text-brand-400">
                    Plan Actual
                  </div>
                ) : included ? (
                  <div className="mt-auto w-full rounded-2xl border border-white/10 bg-navy-800 py-3.5 text-center text-sm font-medium text-navy-400">
                    Incluido
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => onSelectPlan?.(courseTier as 'inversor' | 'experto')}
                    className={`mt-auto w-full rounded-2xl py-3.5 text-sm font-bold transition-all duration-200 ${
                      isRecommended
                        ? 'bg-brand-500 text-navy-950 hover:bg-brand-400'
                        : isFreePlan
                          ? 'border border-white/10 bg-navy-800 text-white hover:bg-navy-700 hover:border-white/20'
                          : 'border border-brand-500/30 bg-navy-800 text-white hover:border-brand-500/50 hover:bg-navy-700'
                    }`}
                  >
                    {courseTier === 'experto' && currentCourseTier === 'inversor'
                      ? 'Pasar a Cripto Experto'
                      : `Actualizar a ${plan.name}`}
                  </button>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>

      {isPublic && <PlanComparison />}
      <div className="mt-10 flex flex-col items-center gap-3 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/30">
          <ShieldCheck size={16} className="text-emerald-400" aria-hidden="true" />
          <span className="text-sm font-medium text-emerald-300">
            Garantía de 7 días: si no es para ti, te devolvemos tu dinero.
          </span>
        </div>
        <p className="text-sm text-navy-400">
          ¿Dudas antes de comprar? Escríbenos a{' '}
          <a
            href="mailto:soporte@hablemoscripto.io"
            className="text-brand-400 hover:text-brand-300 underline"
          >
            soporte@hablemoscripto.io
          </a>
        </p>
      </div>
    </div>
  );
}
