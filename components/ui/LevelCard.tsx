import { ArrowRight, Award, Check } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { LevelSummary } from '../../utils/courseUtils';
import { chapters } from '../education/chapters';
import '../education/curriculum.css';

interface Props {
  level: LevelSummary;
  index: number;
  prerequisite?: LevelSummary;
  access: 'unknown' | 'loading' | 'paid' | 'pending' | 'open';
  onCertificate: () => void;
  onUpgrade: () => void;
}
export default function LevelCard({
  level,
  index,
  prerequisite,
  access,
  onCertificate,
  onUpgrade,
}: Props) {
  const { main, optional, eligible, id, data } = level;
  return (
    <article className="chapter-row">
      <span className="chapter-number" aria-hidden>
        {String(index + 1).padStart(2, '0')}
      </span>
      <div>
        <h3>{data.title.replace('Nivel ', '')}</h3>
        <p>{chapters[id].outcome}</p>
      </div>
      <div className="chapter-count">
        {eligible && (
          <strong className="confirmed">
            <Check size={16} aria-hidden />
            Nivel completado
          </strong>
        )}
        <p>
          Ruta principal ·{' '}
          {main.done === null ? main.total + ' lecciones' : main.done + ' de ' + main.total}
        </p>
        {!!optional.total && (
          <p>
            Contenido opcional ·{' '}
            {optional.done === null
              ? optional.total + ' lecciones'
              : optional.done + ' de ' + optional.total}
          </p>
        )}
        {prerequisite && (
          <p>
            Primero completa la ruta principal de {prerequisite.data.title.replace('Nivel ', '')}.
          </p>
        )}
      </div>
      <div className="chapter-links">
        {access === 'pending' ? (
          'Pago en revisión'
        ) : access === 'unknown' ? (
          'Acceso sin confirmar'
        ) : access === 'loading' ? (
          'Verificando tu acceso…'
        ) : access === 'paid' ? (
          <button onClick={onUpgrade}>
            Ver plan de pago <ArrowRight size={16} aria-hidden />
          </button>
        ) : prerequisite ? (
          <Link to={'/education/' + prerequisite.id}>
            Ir a {prerequisite.data.title.replace('Nivel ', '')}
          </Link>
        ) : (
          <Link to={'/education/' + id}>
            {eligible ? 'Repasar nivel' : 'Ver temario'} <ArrowRight size={16} aria-hidden />
          </Link>
        )}
        {eligible && (
          <button onClick={onCertificate}>
            <Award size={17} aria-hidden />
            Ver certificado
          </button>
        )}
      </div>
    </article>
  );
}
