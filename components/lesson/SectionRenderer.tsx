import LessonPlate from '../education/LessonPlate';
import React from 'react';
import {
  CheckCircle,
  AlertTriangle,
  BookOpen,
  ZoomIn,
  LucideIcon,
  Users,
  Lock,
  Link,
  Globe,
  Shield,
  Layers,
  Zap,
  Server,
  Network,
  Smartphone,
  Activity,
  RefreshCw,
  PiggyBank,
  Banknote,
  Wallet,
  BarChart3,
  Search,
  Briefcase,
  Gem,
  Cpu,
  Scissors,
  Landmark,
  Percent,
  TrendingDown,
  TrendingUp,
  AlertCircle,
  Clock,
  Award,
  Brain,
  Eye,
  Crosshair,
  Target,
  Anchor,
  MessageSquare,
  HelpCircle,
  Scale,
} from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import rehypeSanitize from 'rehype-sanitize';
import type { LessonSection } from '../../services/lessonService';
import type { CheckpointQuizData } from '../../services/lessonService';
import CheckpointQuiz from '../education/CheckpointQuiz';
import { INFOGRAPHIC_MAP } from './infographics';
import { InfographicSpecView } from './infographics/spec';

// Icon map for dynamic icon rendering from course data
const ICON_MAP: Record<string, LucideIcon> = {
  Users,
  Lock,
  Link,
  Globe,
  Shield,
  Layers,
  Zap,
  Server,
  Network,
  Smartphone,
  Activity,
  RefreshCw,
  PiggyBank,
  Banknote,
  Wallet,
  BarChart3,
  Search,
  Briefcase,
  Gem,
  Cpu,
  Scissors,
  Landmark,
  Percent,
  TrendingDown,
  TrendingUp,
  AlertCircle,
  AlertTriangle,
  CheckCircle,
  Clock,
  BookOpen,
  Award,
  Brain,
  Eye,
  Crosshair,
  Target,
  Anchor,
  MessageSquare,
};

interface SectionRendererProps {
  section: LessonSection;
  index: number;
  owner?: string;
  lessonId?: number;
  checkpoint?: CheckpointQuizData;
  onImageClick: (src: string, alt: string) => void;
  onAskSection?: (title: string, origin: HTMLButtonElement) => void;
}

export function sectionHeadingId(index: number): string {
  return `seccion-${index}`;
}

export default function SectionRenderer({
  section,
  index,
  owner,
  lessonId,
  checkpoint,
  onImageClick,
  onAskSection,
}: SectionRendererProps) {
  const ig = section.infographic;
  let infographicNode: React.ReactNode = null;
  if (ig) {
    if (ig.kind === 'component') {
      const C = INFOGRAPHIC_MAP[ig.key];
      infographicNode = C ? <C /> : null;
    } else {
      infographicNode = <InfographicSpecView spec={ig} />;
    }
  }
  const hasInfographic = !!infographicNode;
  const headingId = sectionHeadingId(index);
  return (
    <div data-reader-section={headingId}>
      <div className="reader-section">
        {section.title && section.type !== 'takeaways' && section.type !== 'counterpoint' && (
          <h2 id={headingId} className="text-2xl font-bold text-white mb-4 scroll-mt-28">
            {section.title}
          </h2>
        )}
        {section.asOf && <p className="reader-date -mt-2 mb-4 text-xs text-navy-400">Datos a {section.asOf}</p>}
        {/* Intro Content */}
        {section.type === 'intro' && section.content && (
          <div className="reader-copy leading-relaxed">
            <ReactMarkdown rehypePlugins={[rehypeSanitize]}>{section.content}</ReactMarkdown>
          </div>
        )}

        {lessonId === 1 && section.type === 'intro' && (
          <figure className="not-prose reader-plate">
            <LessonPlate id={1} icon={BookOpen} />
            <figcaption>
              <strong>El trueque</strong>
              <dl>
                <dt>Ofreces</dt>
                <dd>Pescado</dd>
                <dt>Buscas</dt>
                <dd>Sandalias</dd>
                <dt>El zapatero pide</dt>
                <dd>Trigo</dd>
              </dl>
            </figcaption>
          </figure>
        )}

        {/* Section Image */}
        {section.image && (
          <div className="reader-inset my-6 not-prose">
            <button
              type="button"
              aria-label={`Ampliar imagen: ${section.imageAlt || section.title || 'infografía'}`}
              className="relative group cursor-pointer block w-full text-left"
              onClick={() =>
                onImageClick(section.image!, section.imageAlt || section.title || 'Infographic')
              }
            >
              <img
                src={section.image}
                srcSet={
                  section.image.endsWith('.webp')
                    ? `${section.image.replace('.webp', '-sm.webp')} 640w, ${section.image.replace('.webp', '-md.webp')} 1024w, ${section.image} 2200w`
                    : undefined
                }
                sizes={
                  section.image.endsWith('.webp')
                    ? '(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 800px'
                    : undefined
                }
                alt={section.imageAlt || section.title || 'Infographic'}
                width={2200}
                height={1228}
                loading="lazy"
                className="w-full rounded-xl border border-navy-700/50 shadow-lg transition-all duration-300 group-hover:border-brand-500/50 group-hover:shadow-brand-500/20"
              />
              <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-lg bg-navy-950/85 px-3 py-1.5 text-xs font-medium text-white pointer-events-none">
                <ZoomIn size={14} aria-hidden="true" />
                Ampliar
              </span>
            </button>
            {section.imageCaption && (
              <p className="text-sm text-navy-400 text-center mt-2 italic">
                {section.imageCaption}
              </p>
            )}
            {section.imageSummary && (
              <div className="mt-4 bg-gradient-to-r from-brand-500/10 to-brand-400/5 border border-brand-500/30 rounded-xl p-4">
                <div className="flex items-start gap-3">
                  <div className="shrink-0 w-8 h-8 bg-brand-500/20 rounded-lg flex items-center justify-center">
                    <span className="text-brand-400 text-lg">💡</span>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-brand-400 uppercase tracking-wider mb-1">
                      Lo Esencial
                    </p>
                    <p className="text-navy-300 text-sm leading-relaxed">{section.imageSummary}</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Main Content */}
        {section.type === 'main' && section.content && (
          <div className="reader-copy leading-relaxed">
            <ReactMarkdown rehypePlugins={[rehypeSanitize]}>{section.content}</ReactMarkdown>
          </div>
        )}

        {section.type === 'counterpoint' && section.content && (
          <div className="reader-opposition">
            <div className="mb-3 flex items-center gap-2">
              <Scale size={18} className="text-sky-300" aria-hidden="true" />
              <p className="text-xs font-bold uppercase tracking-wider text-sky-300">Otra mirada</p>
            </div>
            {section.title && (
              <h2 id={headingId} className="mb-2 text-lg font-bold text-white scroll-mt-28">
                {section.title}
              </h2>
            )}
            <div className="reader-copy leading-relaxed">
              <ReactMarkdown rehypePlugins={[rehypeSanitize]}>{section.content}</ReactMarkdown>
            </div>
          </div>
        )}

        {/* Code-native infographic — occupies this section's visual slot,
                    replacing the default comparison / features / highlight render. */}
        {infographicNode && <div className="reader-inset my-6 not-prose">{infographicNode}</div>}

        {/* Features Grid */}
        {!hasInfographic && section.features && section.features.length > 0 && (
          <div className="reader-inset reader-features grid grid-cols-1 gap-4 my-6 not-prose">
            {section.features.map(
              (feature: { icon?: unknown; title?: string; text?: string }, i: number) => {
                // Paid lessons (DB-served) store icon as a string name resolved via
                // ICON_MAP; free lessons (bundled from courseData) carry the Lucide
                // component reference directly. Handle both so icons render either way.
                const rawIcon = feature.icon;
                const IconComponent =
                  typeof rawIcon === 'string'
                    ? ICON_MAP[rawIcon]
                    : ((rawIcon as
                        | React.ComponentType<{ size?: number; className?: string }>
                        | undefined) ?? null);
                return (
                  <div
                    key={i}
                    className="bg-navy-900/50 p-5 rounded-xl border border-navy-700/50 hover:border-brand-500/30 transition-colors"
                  >
                    <div className="flex items-start gap-4 @max-[16rem]/reader:flex-col">
                      {IconComponent && (
                        <div className="p-2 bg-brand-500/10 rounded-lg shrink-0">
                          <IconComponent size={24} className="text-brand-500" />
                        </div>
                      )}
                      <div>
                        <h3 className="font-bold text-white mb-2">{feature.title}</h3>
                        <p className="text-navy-400 text-sm leading-relaxed">{feature.text}</p>
                      </div>
                    </div>
                  </div>
                );
              }
            )}
          </div>
        )}

        {/* Highlight Box */}
        {!hasInfographic && section.highlight && (
          <div className="reader-example not-prose">
            <h3 className="font-bold text-brand-400 mb-2">{section.highlight.title}</h3>
            <p className="text-navy-300 text-sm leading-relaxed">{section.highlight.text}</p>
          </div>
        )}

        {/* Comparison Section */}
        {section.type === 'comparison' && !hasInfographic && (
          <div className="reader-inset relative grid md:grid-cols-2 gap-4 my-6 not-prose">
            {/* VS Badge */}
            <div className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
              <div className="bg-navy-800 border-2 border-navy-600 rounded-full w-12 h-12 flex items-center justify-center shadow-lg">
                <span className="text-xs font-bold text-navy-300">VS</span>
              </div>
            </div>

            {/* Left Side - Positive (green) */}
            <div className="bg-gradient-to-br from-green-500/10 to-green-500/5 p-6 rounded-xl border border-green-500/30 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-20 h-20 bg-green-500/10 rounded-full -translate-y-1/2 translate-x-1/2"></div>
              <h3 className="font-bold text-green-400 mb-4 flex items-center gap-2">
                <CheckCircle size={20} className="text-green-500" />
                {section.leftSide?.title || section.leftTitle || 'Antes'}
              </h3>
              {section.leftSide?.points ? (
                <ul className="space-y-3">
                  {section.leftSide.points.map((item: string, i: number) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-navy-300">
                      <span className="text-green-500 mt-0.5 shrink-0">✓</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-navy-400">
                  Descentralizado, deflacionario, instantáneo, barato.
                </p>
              )}
            </div>

            {/* Right Side - Negative (red) */}
            <div className="bg-gradient-to-br from-red-500/10 to-red-500/5 p-6 rounded-xl border border-red-500/30 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-20 h-20 bg-red-500/10 rounded-full -translate-y-1/2 translate-x-1/2"></div>
              <h3 className="font-bold text-red-400 mb-4 flex items-center gap-2">
                <AlertTriangle size={20} className="text-red-500" />
                {section.rightSide?.title || section.rightTitle || 'Después'}
              </h3>
              {section.rightSide?.points ? (
                <ul className="space-y-3">
                  {section.rightSide.points.map((item: string, i: number) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-navy-300">
                      <span className="text-red-500 mt-0.5 shrink-0">✗</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-navy-400">
                  Centralizado, inflacionario, lento, costoso.
                </p>
              )}
            </div>
          </div>
        )}

        {/* Glossary Callout — defines terms at first occurrence */}
        {section.type === 'glossary' && section.terms && section.terms.length > 0 && (
          <div className="reader-glossary my-6 bg-navy-900/60 border border-brand-500/20 rounded-xl p-5 not-prose">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-brand-500/15 flex items-center justify-center shrink-0">
                <HelpCircle size={18} className="text-brand-400" />
              </div>
              <p className="text-xs uppercase tracking-wider text-brand-400 font-bold">
                ¿Qué significa?
              </p>
            </div>
            <dl className="space-y-4">
              {section.terms.map((t, i) => (
                <div key={i} className="pl-2 border-l-2 border-brand-500/30">
                  <dt className="font-bold text-white text-sm mb-1">{t.term}</dt>
                  <dd className="text-sm text-navy-300 leading-relaxed">{t.definition}</dd>
                  {t.whyItMatters && (
                    <dd className="text-xs text-navy-400 mt-2 italic">
                      <span className="text-brand-400/80 font-semibold not-italic">
                        Por qué importa:{' '}
                      </span>
                      {t.whyItMatters}
                    </dd>
                  )}
                </div>
              ))}
            </dl>
          </div>
        )}

        {/* Takeaways Section */}
        {section.type === 'takeaways' && (
          <div className="reader-inset bg-brand-500/10 border border-brand-500/20 rounded-xl p-6 my-8 not-prose">
            <h2
              id={headingId}
              className="flex items-center gap-2 text-xl font-bold text-brand-400 mb-4 scroll-mt-28"
            >
              <BookOpen size={24} aria-hidden="true" />
              {section.title || 'Puntos Clave'}
            </h2>
            <ul className="space-y-2">
              {section.items?.map((item: string, i: number) => (
                <li key={i} className="flex items-start gap-2 text-navy-300">
                  <CheckCircle size={18} className="text-brand-500 mt-1 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
        {onAskSection &&
          section.title &&
          (section.type === 'intro' ||
            section.type === 'main' ||
            section.type === 'comparison') && (
            <button
              type="button"
              onClick={(event) => onAskSection(section.title as string, event.currentTarget)}
              className="not-prose reader-help inline-flex min-h-11 items-center text-sm font-medium text-brand-400 hover:text-brand-300"
            >
              No entendí esto
            </button>
          )}
      </div>

      {/* Checkpoint Quiz after this section */}
      {checkpoint && (
        <div className="reader-inset not-prose">
          <CheckpointQuiz
            owner={owner}
            lessonId={lessonId}
            id={`checkpoint-${checkpoint.id}`}
            title={checkpoint.title}
            questions={checkpoint.questions}
          />
        </div>
      )}
    </div>
  );
}
