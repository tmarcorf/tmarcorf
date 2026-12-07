import { yearsOfExperience } from '../constants/info';

export function About() {
  return (
    <section className="section" id="about">
      <div className="wrap">
        <div className="section__head">
          <h2 className="section__title">Sobre</h2>
        </div>

        <div className="about">
          <div className="about__text">
            <p>
              Desenvolvedor de Software com mais de{' '}
              <span className="about__highlight">
                {yearsOfExperience} anos de experiência
              </span>{' '}
              em tecnologias como .NET, C#, ASP.NET Core, SQL Server, Docker, Git
              e práticas de Clean Code.
            </p>
            <p>
              Forte atuação no desenvolvimento back-end, com experiência também no
              front-end utilizando HTML, CSS e JavaScript. Sólida atuação em
              integração de sistemas distribuídos, melhorias de performance e
              desenvolvimento de novas funcionalidades, da concepção à entrega.
            </p>
            <p>
              Apaixonado por soluções inovadoras, sempre buscando ações que gerem
              valor tangível para os stakeholders. Valorizo o trabalho em equipe e
              possuo ótima comunicação.
            </p>
          </div>

          <aside className="facts" aria-label="Resumo profissional">
            <dl>
              <div>
                <dt>Atuação</dt>
                <dd>Back-end .NET e certificação digital</dd>
              </div>
              <div>
                <dt>Empresa</dt>
                <dd>Lacuna Software</dd>
              </div>
              <div>
                <dt>Formação</dt>
                <dd>Sistemas de Informação, UFG</dd>
              </div>
              <div>
                <dt>Stack</dt>
                <dd>C#, .NET, ASP.NET Core, SQL Server, PostgreSQL</dd>
              </div>
            </dl>
          </aside>
        </div>
      </div>
    </section>
  );
}
