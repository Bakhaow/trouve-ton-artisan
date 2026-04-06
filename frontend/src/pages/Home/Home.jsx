import { Link } from 'react-router-dom';
import './Home.scss';

function Home() {
  return (
    <div className="home-page">
      {/* Hero Section */}
      <div className="hero-section">
        <h1 className="hero-title">Trouve ton Artisan</h1>
        <p className="hero-subtitle">
          Trouvez les meilleurs artisans de votre région pour tous vos projets de construction, rénovation et décoration
        </p>
        <div className="hero-actions">
          <Link to="/recherche" className="hero-btn">Rechercher un artisan</Link>
        </div>
      </div>

      {/* Features Section */}
      <div className="features-section">
        <div className="features-grid">
          <div className="feature-card">
            <h3>
              <span className="feature-icon" aria-hidden="true">✓</span>
              Vérification
            </h3>
            <p>Artisans sélectionnés et suivis pour la qualité des travaux.</p>
          </div>
          <div className="feature-card">
            <h3>
              <span className="feature-icon" aria-hidden="true">✓</span>
              Tranquillité
            </h3>
            <p>Informations claires pour avancer sur votre projet en confiance.</p>
          </div>
          <div className="feature-card">
            <h3>
              <span className="feature-icon" aria-hidden="true">✓</span>
              Proximité
            </h3>
            <p>Des professionnels près de chez vous, accessibles en quelques clics.</p>
          </div>
        </div>
      </div>

      <section className="home-steps" aria-labelledby="steps-heading">
        <h2 id="steps-heading" className="home-section-title">
          Comment ça marche ?
        </h2>
        <ol className="home-steps-list">
          <li>
            <span className="home-step-num">1</span>
            <div>
              <strong>Choisissez une catégorie</strong>
              <p>Bâtiment, électricité, plomberie… parcourez les métiers qui vous concernent.</p>
            </div>
          </li>
          <li>
            <span className="home-step-num">2</span>
            <div>
              <strong>Comparez les profils</strong>
              <p>Note, ville, spécialité : identifiez l’artisan adapté à votre chantier.</p>
            </div>
          </li>
          <li>
            <span className="home-step-num">3</span>
            <div>
              <strong>Affinez par recherche</strong>
              <p>Utilisez la barre de recherche pour cibler un besoin précis.</p>
            </div>
          </li>
        </ol>
      </section>

      <section className="home-region" aria-labelledby="region-heading">
        <div className="home-region-inner">
          <div>
            <h2 id="region-heading" className="home-region-title">
              Auvergne-Rhône-Alpes
            </h2>
            <p className="home-region-text">
              La plateforme met l’accent sur les artisans et les projets de la région : une offre
              proche de vous, pour des travaux mieux encadrés.
            </p>
          </div>
          <Link to="/recherche" className="home-region-cta">
            Parcourir les artisans
          </Link>
        </div>
      </section>
    </div>
  );
}

export default Home;
