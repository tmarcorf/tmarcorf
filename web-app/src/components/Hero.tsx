import { yearsOfExperience } from '../constants/info';

export function Hero() {
  return (
    <section className="hero" id="hero" aria-label="Introdução">
      <div className="wrap">
        <h1 className="hero__name">
          <span className="hero__line">
            <span>Marco Túlio</span>
          </span>
          <span className="hero__line">
            <span>Ribeiro Félix</span>
          </span>
        </h1>

        <div className="hero__meta">
          <div>
            <p className="hero__role">
              Desenvolvedor .NET
              <span className="hero__experience">
                {yearsOfExperience} anos de experiência
              </span>
            </p>
          </div>

          <div className="hero__aside">
            <p className="hero__summary">
              Trabalho com back-end .NET, certificação digital e sistemas de
              alta integridade — da concepção à entrega.
            </p>

            <ul className="hero__links">
              <li>
                <a
                  href="https://github.com/tmarcorf"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub
                </a>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com/in/marco-t%C3%BAlio-9125ab132/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  LinkedIn
                </a>
              </li>
              <li>
                <a href="mailto:tmarco783@gmail.com">Email</a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
