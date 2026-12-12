import { useRef, useState } from 'react';
import { ArrowRight, BookOpen, ChartSpline, Check, Clock3, GraduationCap } from 'lucide-react';
import { purchasingPower } from '../utils/purchasingPower';
import { trackEvent } from '../utils/analytics';

const format = new Intl.NumberFormat('es-CO', { maximumFractionDigits: 0 });
const principal = 1_000_000;
const years = 10;

function LessonChart() {
  const [rate, setRate] = useState(6);
  const interacted = useRef(false);
  const value = (year: number) => purchasingPower(principal, rate, year);
  const points = Array.from(
    { length: 101 },
    (_, i) => `${i * 4},${138 - (128 * value(i / 10)) / principal}`
  );
  return (
    <figure className="lp-chart">
      <figcaption>
        <ChartSpline size={19} /> Lección 01 <span>·</span> Ejercicio interactivo
      </figcaption>
      <h2>¿Cuánto podrás comprar en 10 años?</h2>
      <p>
        Imagina que guardas $1.000.000 COP sin intereses. Ajusta la inflación para ver qué cambia.
      </p>
      <output htmlFor="annual-rate">
        <strong>
          ${format.format(value(years))} <small>COP</small>
        </strong>
        <span>
          {rate > 0 ? '−' : ''}
          {format.format(100 * (1 - value(years) / principal))}%
        </span>
      </output>
      <p>En pesos de hoy</p>
      <svg viewBox="0 0 400 150" aria-hidden="true">
        <defs>
          <linearGradient id="purchasing-fill" x2="0" y2="1">
            <stop stopColor="#ffa514" stopOpacity=".36" />
            <stop offset="1" stopColor="#ffa514" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[10, 42, 74, 106, 138].map((y) => (
          <path key={y} d={`M0 ${y}H400`} stroke="#344155" strokeDasharray="4 5" />
        ))}
        <polygon points={`0,145 ${points.join(' ')} 400,145`} fill="url(#purchasing-fill)" />
        <polyline points={points.join(' ')} fill="none" stroke="#ffad29" strokeWidth="3" />
        <circle
          cx="400"
          cy={138 - (128 * value(years)) / principal}
          r="5"
          stroke="#ffe2a1"
          strokeWidth="2"
          fill="#ffa514"
        />
      </svg>
      <div className="lp-axis">
        <span>Hoy</span>
        <span>5 años</span>
        <span>10 años</span>
      </div>
      <label htmlFor="annual-rate">
        Inflación anual constante <b>{rate}%</b>
      </label>
      <input
        type="range"
        id="annual-rate"
        min="0"
        max="30"
        value={rate}
        aria-valuetext={rate + '%'}
        onChange={(e) => {
          setRate(Number(e.target.value));
          if (!interacted.current) trackEvent('landing_calculator_used');
          interacted.current = true;
        }}
      />
    </figure>
  );
}

export default function Hero({
  onStartLearning,
  signedIn,
}: {
  onStartLearning: () => void;
  signedIn: boolean;
}) {
  return (
    <section id="home">
      <div className="lp-wrap lp-hero">
        <div>
          <p className="lp-kicker">
            <BookOpen size={17} /> Educación cripto para Latinoamérica
          </p>
          <h1>
            Entiende las criptomonedas. <span>Toma tus propias decisiones.</span>
          </h1>
          <p className="lp-lead">
            Aprende cómo funciona Bitcoin, protege tu primera wallet y desarrolla tu propio criterio
            para analizar el mercado.
          </p>
          <div className="lp-actions">
            <button className="lp-btn" onClick={onStartLearning}>
              {signedIn ? 'Ir a mis lecciones' : 'Empezar gratis'} <ArrowRight size={19} />
            </button>
            <a className="lp-link" href="#courses">
              Explorar el curso
            </a>
          </div>
          {!signedIn && (
            <p className="lp-note">
              <Check size={16} /> 20 lecciones gratis · Sin tarjeta
            </p>
          )}
        </div>
        <LessonChart />
      </div>
      <div className="lp-wrap lp-strip">
        <span>
          <GraduationCap />
          45 lecciones en 3 niveles
        </span>
        <span>
          <Clock3 />A tu ritmo
        </span>
        <span>
          <BookOpen />
          Ejercicios y repaso
        </span>
      </div>
    </section>
  );
}
