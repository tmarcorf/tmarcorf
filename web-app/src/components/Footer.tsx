export function Footer() {
  return (
    <footer className="footer" role="contentinfo">
      <div className="wrap footer__inner">
        <p className="footer__quote">
          “Nós só podemos ver um pouco do futuro, mas o suficiente para perceber
          que há muito a fazer.”
          <cite>Alan Turing</cite>
        </p>
        <span className="footer__right">
          © {new Date().getFullYear()} Marco Túlio
        </span>
      </div>
    </footer>
  );
}
