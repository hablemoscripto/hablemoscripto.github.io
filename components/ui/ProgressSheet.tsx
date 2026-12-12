import { useProgress } from '../../contexts/ProgressContext';
import React from 'react';
import { Modal } from './Modal';
import { Link } from 'react-router-dom';
import { courseProgress } from '../../utils/courseUtils';
import { useEntitlements } from '../../contexts/EntitlementsContext';
import { canAccessLevel } from '../../services/paymentService';

interface ProgressSheetProps {
  isOpen: boolean;
  onClose: () => void;
  isLessonCompleted: (lessonId: number) => boolean;
}

const ProgressSheet: React.FC<ProgressSheetProps> = ({ isOpen, onClose, isLessonCompleted }) => {
  const { status, stale, reload } = useProgress();
  const { entitlements, status: access } = useEntitlements();
  if (status !== 'ready')
    return (
      <Modal immediate isOpen={isOpen} onClose={onClose} title="Tu progreso" maxWidth="max-w-md">
        <div role="status">
          {status === 'loading' ? (
            'Consultando tu avance…'
          ) : (
            <>
              No pudimos cargar tu avance.{' '}
              <button className="underline min-h-11" onClick={reload}>
                Reintentar
              </button>
            </>
          )}
        </div>
      </Modal>
    );

  const summary = courseProgress(isLessonCompleted);
  const { main, optional, catalog } = summary;
  return (
    <Modal immediate isOpen={isOpen} onClose={onClose} title="Tu progreso" maxWidth="max-w-lg">
      <div className="text-navy-200 [overflow-wrap:anywhere]">
        {stale && (
          <p>
            Último avance confirmado{' '}
            <button onClick={reload} className="underline min-h-11">
              Actualizar
            </button>
          </p>
        )}
        <p className="font-heading text-xl text-white">
          Ruta principal{main.complete ? ' completada' : ''}
        </p>
        <p className="text-2xl font-bold text-brand-300">
          {main.done} de {main.total}
        </p>
        <div className="my-3 rounded-full bg-navy-700 h-1.5">
          <div className="rounded-full bg-brand-400 h-full" style={{ width: main.percent + '%' }} />
        </div>
        <p className="text-sm mb-4">
          Cada certificado requiere completar la ruta principal de su nivel.
        </p>
        {summary.levels.map(({ id, data, main, optional, eligible }) => {
          const open =
            id === 'beginner' || (access === 'ready' && canAccessLevel(entitlements, id));
          return (
            <section key={id} className="border-t border-navy-700 py-3">
              <h3 className="text-lg text-white font-heading font-medium">
                {data.title.replace('Nivel ', '')}
                {eligible && <span className="text-teal-300 text-sm"> · Nivel completado</span>}
              </h3>
              <p className="text-sm">
                Ruta principal · {main.done} de {main.total}
              </p>
              {!!optional.total && (
                <p className="text-sm">
                  Contenido opcional · {optional.done} de {optional.total}
                </p>
              )}
              {open ? (
                <Link
                  className="min-h-11 inline-flex items-center text-amber-300 text-sm underline underline-offset-4"
                  to={'/education/' + id + (eligible ? '#certificado' : '')}
                  onClick={onClose}
                >
                  {eligible ? 'Ir al certificado' : 'Ver temario'}
                </Link>
              ) : (
                <p className="text-sm mt-1">
                  {access === 'ready'
                    ? 'Nivel de pago'
                    : access === 'loading'
                      ? 'Verificando tu acceso…'
                      : 'Acceso sin confirmar'}
                </p>
              )}
            </section>
          );
        })}
        <section className="text-sm border-t border-navy-700 pt-3">
          <h3 className="font-semibold">
            {catalog.complete ? 'Catálogo completo' : 'Progreso del catálogo'} · {catalog.done} de{' '}
            {catalog.total}
          </h3>
          <p>
            Incluye {optional.done} de {optional.total} lecciones de contenido opcional.
          </p>
        </section>
      </div>
    </Modal>
  );
};
export default ProgressSheet;
