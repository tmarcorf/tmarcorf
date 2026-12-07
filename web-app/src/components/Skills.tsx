const skillGroups = [
  {
    title: 'Linguagens & Frameworks',
    skills: ['C#', '.NET', 'ASP.NET Core', 'TypeScript', 'Angular', 'React'],
  },
  {
    title: 'Bancos de dados',
    skills: ['SQL Server', 'PostgreSQL', 'Oracle', 'MongoDB', 'Redis', 'Entity Framework'],
  },
  {
    title: 'DevOps & Ferramentas',
    skills: ['Docker', 'Git', 'Selenium', 'Web Scraping'],
  },
  {
    title: 'Práticas & Arquitetura',
    skills: ['SOLID', 'DRY', 'Clean Architecture', 'Code Review', 'Microsserviços', 'CI/CD'],
  },
];

export function Skills() {
  return (
    <section className="section" id="skills">
      <div className="wrap">
        <div className="section__head">
          <h2 className="section__title">Habilidades</h2>
        </div>

        <dl>
          {skillGroups.map((group) => (
            <div className="skill-row" key={group.title}>
              <dt>{group.title}</dt>
              <dd>{group.skills.join(', ')}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
