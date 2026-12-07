import { useEffect, useState } from 'react';

interface NavProps {
  sections: { id: string; label: string }[];
}

export function Nav({ sections }: NavProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const closeMenu = () => setIsMenuOpen(false);

  useEffect(() => {
    if (!isMenuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsMenuOpen(false);
    };

    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isMenuOpen]);

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 721px)');
    const onChange = () => {
      if (desktop.matches) setIsMenuOpen(false);
    };

    desktop.addEventListener('change', onChange);
    return () => desktop.removeEventListener('change', onChange);
  }, []);

  return (
    <nav
      className={`nav${isMenuOpen ? ' nav--open' : ''}`}
      aria-label="Navegação principal"
    >
      <div className="nav__inner">
        <a href="#" className="nav__logo" onClick={closeMenu}>
          Marco Túlio
        </a>

        <button
          className="nav__toggle"
          type="button"
          aria-expanded={isMenuOpen}
          aria-controls="nav-menu"
          aria-label={isMenuOpen ? 'Fechar menu' : 'Abrir menu'}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? (
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          ) : (
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <path d="M3 12h18M3 6h18M3 18h18" />
            </svg>
          )}
        </button>

        <ul className="nav__links" id="nav-menu">
          {sections.map((section) => (
            <li key={section.id}>
              <a href={`#${section.id}`} onClick={closeMenu}>
                {section.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
