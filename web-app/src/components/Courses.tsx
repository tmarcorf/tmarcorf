const courses = [
  {
    title: 'Git e GitHub',
    platform: 'Alura',
    year: '2023',
  },
  {
    title: 'JavaScript do Básico ao Avançado com Node.js e Projetos',
    platform: 'Udemy',
    year: '2023',
  },
  {
    title: 'Arquitetura de Microsserviços do Zero com ASP.NET, .NET 6 e C#',
    platform: 'Udemy',
    year: '2023',
  },
  {
    title: 'Clean Architecture Essencial — ASP.NET Core com C#',
    platform: 'Udemy',
    year: '2022',
  },
];

export function Courses() {
  return (
    <section className="section" id="courses">
      <div className="wrap">
        <div className="section__head">
          <h2 className="section__title">Cursos</h2>
        </div>

        {courses.map((course) => (
          <div className="course" key={course.title}>
            <h3 className="course__title">{course.title}</h3>
            <span className="course__meta">
              {course.platform}, {course.year}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
