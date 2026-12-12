export default function Features() {
  return (
    <section id="about" className="lp-wrap lp-block lp-founder">
      <img
        src="/images/MadLad.webp"
        srcSet="/images/MadLad.webp 1x, /images/MadLad-2x.webp 2x"
        loading="lazy"
        alt="Avatar ilustrado de CBas"
        width="300"
        height="300"
      />
      <div>
        <p className="lp-kicker">Detrás de Hablemos Cripto</p>
        <h2>Hola, soy CBas.</h2>
        <p>
          Entré al mundo cripto en 2017. Desde entonces he ayudado a personas de mi entorno a
          configurar sus wallets y a entender cómo analizo el mercado.
        </p>
        <p>
          Creé este curso para reunir en español lo que me habría gustado encontrar al empezar.
          Quiero que puedas tomar tus propias decisiones, incluso cuando no estés de acuerdo
          conmigo.
        </p>
        <p className="lp-note">
          Identifico los enlaces de referido en las lecciones. Siempre puedes elegir otra
          alternativa.
        </p>
        <div className="lp-actions">
          <a className="lp-link" href="https://twitter.com/Crypto_CBas">
            Seguir a CBas en X ↗
          </a>
          <a className="lp-link" href="https://www.youtube.com/@hablemoscripto">
            YouTube ↗
          </a>
        </div>
      </div>
    </section>
  );
}
