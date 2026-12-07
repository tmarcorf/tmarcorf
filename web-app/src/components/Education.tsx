export function Education() {
  return (
    <section className="section" id="education">
      <div className="wrap">
        <div className="section__head">
          <h2 className="section__title">Formação e idiomas</h2>
        </div>

        <div className="education">
          <div>
            <h3 className="education__degree">
              Bacharelado em Sistemas de Informação
            </h3>
            <p className="education__school">Universidade Federal de Goiás</p>
            <p className="education__period">Superior completo</p>
          </div>

          <div>
            <dl className="languages">
              <div>
                <dt>Português</dt>
                <dd>Nativo</dd>
              </div>
              <div>
                <dt>Inglês</dt>
                <dd>Intermediário</dd>
              </div>
            </dl>
            <p className="language__note">
              Excelente leitura e entendimento técnico.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
