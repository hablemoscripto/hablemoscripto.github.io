import { ChevronDown, ArrowRight } from 'lucide-react';
import { BEGINNER_LEVEL, INTERMEDIATE_LEVEL, ADVANCED_LEVEL } from '../data/levels';
import { trackEvent } from '../utils/analytics';

const levels = [BEGINNER_LEVEL, INTERMEDIATE_LEVEL, ADVANCED_LEVEL];

export default function Courses({
  onStartFree,
  signedIn,
}: {
  onStartFree: () => void;
  signedIn: boolean;
}) {
  return (
    <section id="courses" className="lp-band">
      <div className="lp-wrap lp-block lp-split">
        <div>
          <p className="lp-kicker">Plan de estudio</p>
          <h2>Tu ruta de aprendizaje</h2>
          <p>
            Empieza por el dinero y su historia. Después, aprende a usar una wallet, evaluar
            proyectos y entender los riesgos de las finanzas descentralizadas.
          </p>
          <button className="lp-btn" onClick={onStartFree}>
            {signedIn ? 'Ir a mis lecciones' : 'Empezar gratis'} <ArrowRight size={18} />
          </button>
        </div>
        <div>
          {levels.map((level, i) => (
            <details
              key={level.id}
              className="lp-level"
              open={i === 0}
              onToggle={(e) => {
                if (e.currentTarget.open && i > 0)
                  trackEvent('landing_level_open', { level: level.id });
              }}
            >
              <summary>
                <span className="lp-index">0{i + 1}</span>
                <span>
                  {level.title}
                  <small>
                    {level.stats.lessons} lecciones · {level.stats.duration} ·{' '}
                    {i === 0 ? 'Gratis' : 'Planes de pago'}
                  </small>
                </span>
                <ChevronDown />
              </summary>
              {level.modules.map((module, j) => (
                <details
                  key={module.id}
                  className="lp-module"
                  open={i === 0 && j === 0 && window.matchMedia('(min-width: 960px)').matches}
                  onToggle={(e) => {
                    if (
                      e.currentTarget.open &&
                      (i + j > 0 || !window.matchMedia('(min-width: 960px)').matches)
                    )
                      trackEvent('landing_module_open', { module: module.id });
                  }}
                >
                  <summary>
                    <module.icon size={17} />
                    {module.title}
                    {module.optional ? ' (opcional)' : ''}
                    <ChevronDown size={17} />
                  </summary>
                  <ol>
                    {module.lessons.map((l) => (
                      <li key={l.id}>
                        <span>{l.title}</span>
                        <small>{l.duration}</small>
                      </li>
                    ))}
                  </ol>
                </details>
              ))}
              {i > 0 && (
                <a className="lp-link" href="#pricing">
                  Comparar planes <ArrowRight size={16} />
                </a>
              )}
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
