import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';
import './Header.scss';

const CATEGORIES = [
  { to: '/categorie/Bâtiment', label: 'Bâtiment' },
  { to: '/categorie/Menuiserie', label: 'Menuiserie' },
  { to: '/categorie/Électricité', label: 'Électricité' },
  { to: '/categorie/Plomberie', label: 'Plomberie' },
  { to: '/categorie/Jardinage', label: 'Jardinage' },
];

function Header() {
  const [recherche, setRecherche] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 992px)');
    const close = () => {
      if (mq.matches) setMenuOpen(false);
    };
    mq.addEventListener('change', close);
    return () => mq.removeEventListener('change', close);
  }, []);

  const handleRecherche = (e) => {
    e.preventDefault();
    if (recherche.trim()) {
      navigate(`/recherche?q=${encodeURIComponent(recherche)}`);
    }
  };

  return (
    <header className="tta-header">
      <nav className="tta-navbar" aria-label="Navigation principale">
        <div className="container">
          <div className="tta-navbar-inner">
            <Link className="tta-brand" to="/" onClick={() => setMenuOpen(false)}>
              <img src="/Logo.png" alt="Trouve ton artisan" className="tta-logo" decoding="async" />
            </Link>

            <button
              type="button"
              className="tta-burger"
              aria-expanded={menuOpen}
              aria-controls="tta-nav-panel"
              id="tta-nav-toggle"
              onClick={() => setMenuOpen((o) => !o)}
            >
              <span className="tta-burger-lines" aria-hidden="true" />
              <span className="visually-hidden">{menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}</span>
            </button>

            <div
              id="tta-nav-panel"
              className={`tta-navbar-panel ${menuOpen ? 'is-open' : ''}`}
            >
              <form className="tta-search" role="search" onSubmit={handleRecherche}>
                <input
                  className="form-control tta-search-input"
                  type="search"
                  placeholder="Rechercher un artisan…"
                  aria-label="Rechercher un artisan"
                  value={recherche}
                  onChange={(e) => setRecherche(e.target.value)}
                />
                <button className="btn btn-tta-search" type="submit">
                  Rechercher
                </button>
              </form>

              <ul className="tta-nav-cats">
                {CATEGORIES.map(({ to, label }) => (
                  <li key={to}>
                    <Link className="tta-nav-cat-link" to={to} onClick={() => setMenuOpen(false)}>
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}

export default Header;
