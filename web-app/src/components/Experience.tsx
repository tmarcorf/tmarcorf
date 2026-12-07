const experiences = [
  {
    period: 'Jun/2025 — Presente',
    company: 'Lacuna Software',
    role: 'Desenvolvedor .NET',
    bullets: [
      'Desenvolvimento de sistemas de certificação digital utilizando as versões mais recentes do .NET',
      'Trabalho com SQL Server e PostgreSQL para persistência de dados de alta integridade',
      'Implementação de soluções seguras e escaláveis para infraestrutura de chaves públicas (PKI)',
    ],
  },
  {
    period: 'Set/2023 — Jun/2025',
    company: 'LG lugar de gente',
    role: 'Desenvolvedor .NET Pleno',
    bullets: [
      'Desenvolvimento de soluções utilizando ASP.NET, C#, VB.NET e SQL Server',
      'Implementação de automações internas com C# + Selenium para Web Scraping e extração de dados em massa',
      'Liderança de revisões de código da equipe para garantir qualidade nas entregas',
      'Realização de treinamentos técnicos sobre módulos desenvolvidos, facilitando integração de novos membros',
    ],
  },
  {
    period: 'Jul/2021 — Set/2023',
    company: 'LG lugar de gente',
    role: 'Desenvolvedor .NET Júnior',
    bullets: [
      'Participação em projetos de integração de módulos da suíte de produtos da empresa',
      'Otimização de processos de contratação em 20%',
    ],
  },
  {
    period: 'Nov/2018 — Jul/2021',
    company: 'LG lugar de gente',
    role: 'Desenvolvedor Trainee',
    bullets: [
      'Apoio à equipe em demandas de back-end e integração de sistemas',
      'Ganho de experiência nas tecnologias utilizadas pelo time',
    ],
  },
];

export function Experience() {
  return (
    <section className="section" id="experience">
      <div className="wrap">
        <div className="section__head">
          <h2 className="section__title">Experiência</h2>
        </div>

        {experiences.map((exp) => (
          <div className="job" key={`${exp.company}-${exp.period}`}>
            <div className="job__period">{exp.period}</div>
            <div>
              <h3 className="job__company">{exp.company}</h3>
              <p className="job__role">{exp.role}</p>
              <ul className="job__bullets">
                {exp.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
