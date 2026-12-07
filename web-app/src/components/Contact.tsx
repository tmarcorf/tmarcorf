export function Contact() {
  return (
    <section className="section contact" id="contact">
      <div className="wrap">
        <div className="section__head">
          <h2 className="section__title">Contato</h2>
        </div>

        <p className="contact__lead">
          Vamos trabalhar juntos?{' '}
          <a href="mailto:tmarco783@gmail.com">tmarco783@gmail.com</a>
        </p>

        <div className="contact__links">
          <a
            href="https://www.linkedin.com/in/marco-t%C3%BAlio-9125ab132/"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
          <a
            href="https://github.com/tmarcorf"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
        </div>
      </div>
    </section>
  );
}
