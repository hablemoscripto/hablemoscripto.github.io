import { useAuth } from '../contexts/AuthContext';
import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import {
  Search,
  ChevronRight,
  BookOpen,
  X,
  CircleCheck,
  PlayCircle,
  LockKeyhole,
  Circle,
  Clock,
  CreditCard,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Modal } from './ui/Modal';

import type { LevelData } from '../data/courseData';
import { useProgress } from '../contexts/ProgressContext';
import { useEntitlements } from '../contexts/EntitlementsContext';
import { canAccessLevel } from '../services/paymentService';
import {
  isOptionalLesson,
  courseLevels,
  getFirstIncompletePrerequisite,
  isSequentiallyLocked,
} from '../utils/courseUtils';
import { useContinuation } from '../hooks/useContinuation';

interface SearchResult {
  lessonId: number;
  title: string;
  description: string;
  duration: string;
  levelId: string;
  levelTitle: string;
  moduleName: string;
  completed: boolean;
}

interface LessonSearchProps {
  isOpen: boolean;
  onClose: () => void;
}

const LEVEL_LABELS: Record<string, string> = {
  beginner: 'Principiante',
  intermediate: 'Intermedio',
  advanced: 'Avanzado',
};

function buildSearchIndex(levels: { data: LevelData; id: string }[]): SearchResult[] {
  const results: SearchResult[] = [];
  for (const level of levels) {
    for (const module of level.data.modules) {
      for (const lesson of module.lessons) {
        results.push({
          lessonId: lesson.id,
          title: lesson.title,
          description: lesson.description,
          duration: lesson.duration,
          levelId: level.id,
          levelTitle: level.data.title,
          moduleName: module.title,
          completed: false,
        });
      }
    }
  }
  return results;
}

// Simple accent-insensitive, case-insensitive matching
function normalize(str: string): string {
  return str
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

export default function LessonSearch({ isOpen, onClose: dismiss }: LessonSearchProps) {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const navigate = useNavigate();
  const { user } = useAuth();
  const inputRef = useRef<HTMLInputElement>(null);
  const [detail, setDetail] = useState<number | null>(null);
  const resultListRef = useRef<HTMLDivElement>(null);
  const { isLessonCompleted, status, stale, reload } = useProgress();
  const { entitlements, status: entitlementsStatus, refresh } = useEntitlements();

  const allLessons = useMemo(() => buildSearchIndex(courseLevels), []);
  const results = useMemo(() => {
    if (!query.trim()) return [];

    const normalizedQuery = normalize(query);
    const terms = normalizedQuery.split(/\s+/).filter(Boolean);

    return allLessons
      .map((lesson) => {
        const searchText = normalize(
          `${lesson.title} ${lesson.description} ${lesson.moduleName} ${LEVEL_LABELS[lesson.levelId]}`
        );
        const matchCount = terms.filter((term) => searchText.includes(term)).length;
        return { ...lesson, matchCount };
      })
      .filter((r) => r.matchCount > 0)
      .sort((a, b) => {
        if (b.matchCount !== a.matchCount) return b.matchCount - a.matchCount;
        // Preserve curriculum order for tied scores
        return (
          allLessons.findIndex((l) => l.lessonId === a.lessonId) -
          allLessons.findIndex((l) => l.lessonId === b.lessonId)
        );
      });
  }, [query, allLessons]);

  // Mark completed lessons
  const enrichedResults = useMemo(() => {
    return results.map((r) => ({
      ...r,
      completed: isLessonCompleted(r.lessonId),
    }));
  }, [results, isLessonCompleted]);

  const onClose = useCallback(() => {
    setQuery('');
    setDetail(null);
    setSelectedIndex(0);
    dismiss();
  }, [dismiss]);

  // Keep selected item in view
  useEffect(() => {
    if (!resultListRef.current) return;
    const selected = resultListRef.current.querySelector('[data-selected="true"]');
    if (selected) {
      selected.scrollIntoView({ block: 'nearest' });
    }
  }, [selectedIndex]);

  const known = status === 'ready';
  const describe = (r: SearchResult) => {
    const paid = r.levelId !== 'beginner';
    const checking = paid && entitlementsStatus !== 'ready';
    const restricted = paid && !checking && !canAccessLevel(entitlements, r.levelId);
    const blocker =
      known && isSequentiallyLocked(r.lessonId, isLessonCompleted)
        ? getFirstIncompletePrerequisite(r.lessonId, isLessonCompleted)
        : null;
    return { checking, restricted, blocker };
  };
  const visit = (id: number) => {
    onClose();
    navigate('/education/lesson/' + id);
  };
  const handleSelect = (r: SearchResult) => {
    const { checking, restricted, blocker } = describe(r);
    if (!known || checking || restricted || blocker) {
      setDetail(r.lessonId);
      return;
    }
    visit(r.lessonId);
  };
  const chosen = enrichedResults.find((r) => r.lessonId === detail);
  const reason = chosen && describe(chosen);
  useEffect(() => {
    if (detail !== null) document.getElementById('search-detail')?.focus();
  }, [detail]);

  const {
    target: continueTarget,
    quiz,
    path,
    pending,
  } = useContinuation(
    user?.id,
    isOpen && status === 'ready',
    isLessonCompleted,
    (level) =>
      level === 'beginner' ||
      (entitlementsStatus === 'ready' && canAccessLevel(entitlements, level))
  );

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (chosen || !enrichedResults.length) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((i) => Math.min(i + 1, enrichedResults.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((i) => Math.max(i - 1, 0));
    } else if (e.key === 'Enter' && enrichedResults[selectedIndex]) {
      e.preventDefault();
      handleSelect(enrichedResults[selectedIndex]);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      immediate
      ariaLabel="Buscar lecciones"
      maxWidth="max-w-lg"
      showCloseButton={false}
    >
      {/* Search Input */}
      <div className="flex items-center gap-1">
        <div className="relative min-w-0 flex-1" onKeyDown={handleKeyDown}>
          <Search
            size={20}
            className="absolute left-[10px] top-1/2 -translate-y-1/2 text-navy-400"
            aria-hidden="true"
          />
          <input
            ref={inputRef}
            data-initial-focus
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setDetail(null);
              setSelectedIndex(0);
            }}
            placeholder="Buscar lecciones"
            aria-label="Buscar lecciones"
            aria-activedescendant={
              !chosen && enrichedResults[selectedIndex]
                ? `search-result-${enrichedResults[selectedIndex].lessonId}`
                : undefined
            }
            role="combobox"
            aria-expanded={!chosen}
            aria-controls="search-results"
            aria-owns="search-results"
            aria-autocomplete="list"
            className="w-full bg-navy-800 border border-navy-600 rounded-xl py-[12px] pl-[36px] pr-[8px] sm:pr-14 text-white placeholder-navy-500 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition-all text-sm"
          />
          <kbd className="absolute right-3 top-1/2 -translate-y-1/2 hidden sm:inline-flex items-center gap-0.5 px-1.5 py-0.5 text-[10px] text-navy-400 bg-navy-700 rounded border border-navy-600">
            ESC
          </kbd>
        </div>

        <button
          className="min-w-[44px] min-h-[44px] grid place-items-center"
          aria-label="Cerrar búsqueda"
          onClick={onClose}
        >
          <X size={20} />
        </button>
      </div>
      {stale && <p role="status">Último avance confirmado</p>}
      {!known && (
        <p role="status" className="pt-3 text-sm">
          {status === 'loading' ? (
            'Consultando tu avance…'
          ) : (
            <>
              No pudimos cargar tu avance.{' '}
              <button onClick={reload} className="underline min-h-11">
                Reintentar
              </button>
            </>
          )}
        </p>
      )}
      {chosen && reason && (
        <div
          tabIndex={-1}
          id="search-detail"
          className="mt-4 rounded-lg border border-navy-700 p-3 text-sm focus:outline-brand-300"
        >
          <strong>{chosen.title}</strong>
          {reason.checking && (
            <p>
              {entitlementsStatus === 'loading' ? (
                'Verificando tu acceso…'
              ) : (
                <>
                  Acceso sin confirmar.{' '}
                  <button className="underline min-h-11" onClick={() => void refresh()}>
                    Reintentar
                  </button>
                </>
              )}
            </p>
          )}
          {reason.restricted && (
            <p>
              Incluida en ambos planes de pago.{' '}
              <button
                className="underline min-h-11"
                onClick={() => {
                  onClose();
                  navigate('/education/' + chosen.levelId);
                }}
              >
                Ver opciones
              </button>
            </p>
          )}
          {reason.blocker && (
            <p>
              Primero completa «{reason.blocker.title}».{' '}
              <button className="underline min-h-11" onClick={() => visit(reason.blocker!.id)}>
                Ir al requisito
              </button>
            </p>
          )}
          {!known && <p>Necesitamos tu avance para comprobar los requisitos.</p>}
          <button
            className="min-h-11 text-amber-300"
            onClick={() => {
              setDetail(null);
              inputRef.current?.focus();
            }}
          >
            Volver a los resultados
          </button>
        </div>
      )}
      {/* Results */}
      <div
        hidden={!!chosen}
        ref={resultListRef}
        id="search-results"
        role="listbox"
        aria-label="Resultados de búsqueda"
        className="mt-3 max-h-[50dvh] overflow-y-auto -mx-[6px]"
      >
        {!query.trim() ? (
          <div className="px-2 py-4">
            {continueTarget && !pending && path && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  navigate(path);
                }}
                className="w-full text-left px-3 py-3 rounded-lg flex items-start gap-3 bg-navy-800 ring-1 ring-brand-500/30 hover:bg-navy-700/80 transition-colors"
              >
                <div className="flex-1 min-w-0">
                  <p className="text-[10px] font-bold uppercase tracking-wide text-brand-400 mb-1">
                    {quiz
                      ? 'Retomar el quiz'
                      : continueTarget.resuming
                        ? 'Continuar aprendiendo'
                        : 'Siguiente lección'}
                  </p>
                  <p className="text-sm font-medium text-white">
                    {isOptionalLesson(continueTarget.id) ? 'Contenido opcional · ' : ''}
                    {continueTarget.title}
                  </p>
                </div>
                <ChevronRight
                  size={14}
                  className="text-brand-400 shrink-0 mt-1"
                  aria-hidden="true"
                />
              </button>
            )}
            <div className="text-center py-6 text-navy-400">
              <BookOpen size={28} className="mx-auto mb-2 opacity-50" aria-hidden="true" />
              <p className="text-sm">Escribe para buscar por tema, nivel o módulo</p>
            </div>
          </div>
        ) : enrichedResults.length === 0 ? (
          <div className="text-center py-8 text-navy-400">
            <BookOpen size={32} className="mx-auto mb-2 opacity-50" aria-hidden="true" />
            <p className="text-sm">No se encontraron lecciones</p>
            <p className="text-xs mt-1">Intenta con otro término de búsqueda</p>
          </div>
        ) : (
          enrichedResults.map((result, idx) => {
            const { checking, restricted, blocker } = describe(result);
            const current = !pending && continueTarget?.id === result.lessonId;
            const optional = isOptionalLesson(result.lessonId);
            const states = [];
            if (known && result.completed)
              states.push({ label: 'Completada', Icon: CircleCheck, tone: 'text-teal-300' });
            if (checking)
              states.push({
                label:
                  entitlementsStatus === 'loading' ? 'Verificando acceso…' : 'Acceso sin confirmar',
                Icon: Clock,
                tone: 'text-navy-300',
              });
            if (restricted)
              states.push({ label: 'De pago', Icon: CreditCard, tone: 'text-amber-200' });
            if (blocker)
              states.push({ label: 'Bloqueada', Icon: LockKeyhole, tone: 'text-navy-300' });
            if (known && !states.length)
              states.push(
                current
                  ? {
                      label: continueTarget.resuming ? 'En curso' : 'Siguiente',
                      Icon: PlayCircle,
                      tone: 'text-brand-400',
                    }
                  : { label: 'Disponible', Icon: Circle, tone: 'text-navy-200' }
              );
            const primary = states[0];
            return (
              <button
                key={result.lessonId}
                id={'search-result-' + result.lessonId}
                role="option"
                aria-selected={idx === selectedIndex}
                tabIndex={-1}
                data-selected={idx === selectedIndex}
                onClick={() => {
                  setSelectedIndex(idx);
                  handleSelect(result);
                }}
                onMouseEnter={() => setSelectedIndex(idx)}
                className={
                  'w-full text-left p-[12px] rounded-lg border ' +
                  (idx === selectedIndex ? 'bg-navy-800 border-amber-300/60' : 'border-transparent')
                }
              >
                <strong className="block font-medium text-white">{result.title}</strong>
                <span className="block text-sm text-navy-300 my-1">
                  {LEVEL_LABELS[result.levelId]} ·{' '}
                  {result.moduleName.replace(/ \(opcional\)$/i, '')} · {result.duration}
                </span>
                <span className="flex items-start gap-2 text-sm">
                  {primary && (
                    <primary.Icon
                      size={16}
                      className={'shrink-0 mt-0.5 ' + primary.tone}
                      aria-hidden="true"
                    />
                  )}
                  <span>
                    <span className={optional ? 'text-sky-200' : 'text-navy-300'}>
                      {optional ? 'Contenido opcional' : 'Ruta principal'}
                    </span>
                    {states.map(({ label, tone }) => (
                      <span className={tone} key={label}>
                        {' '}
                        · {label}
                      </span>
                    ))}
                  </span>
                </span>
                {blocker && (
                  <span className="block text-sm text-navy-200">
                    Primero completa «{blocker.title}»
                  </span>
                )}
              </button>
            );
          })
        )}
      </div>

      {/* Footer hint */}
      {!chosen && enrichedResults.length > 0 && (
        <div className="mt-2 pt-2 border-t border-navy-800 flex items-center justify-between text-sm text-navy-300 px-[6px] flex-wrap">
          <span>
            {enrichedResults.length} {enrichedResults.length === 1 ? 'lección' : 'lecciones'}
          </span>
          <div className="hidden sm:flex items-center gap-3">
            <span>
              <kbd className="px-1 py-0.5 bg-navy-700 rounded text-navy-400">↑↓</kbd> Navegar
            </span>
            <span>
              <kbd className="px-1 py-0.5 bg-navy-700 rounded text-navy-400">Enter</kbd> Ir
            </span>
          </div>
        </div>
      )}
    </Modal>
  );
}
