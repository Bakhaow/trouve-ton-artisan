import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { avatarPlaceholder, starPlaceholder, locationPlaceholder } from '../../utils/placeholders';
import { getArtisanImageSrc } from '../../utils/artisanImage';
import Breadcrumb from '../../components/Breadcrumb/Breadcrumb';
import './ArtisanDetail.scss';

function artisanBio(artisan) {
  if (!artisan) return '';
  const raw = artisan.description ?? artisan.about ?? artisan.description_artisan ?? '';
  return String(raw).trim();
}

function ArtisanDetail() {
  const { id } = useParams();
  const [artisan, setArtisan] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchArtisan = async () => {
      try {
        const response = await fetch(`http://localhost:5000/api/artisans/${id}`);
        if (!response.ok) throw new Error('Artisan not found');
        const data = await response.json();
        setArtisan(data);
      } catch (error) {
        console.error('Error fetching artisan:', error);
        setArtisan(null);
      } finally {
        setLoading(false);
      }
    };

    fetchArtisan();
  }, [id]);

  if (loading) {
    return (
      <div className="artisan-detail-page">
        <div className="loading-container">
          <p>Chargement des détails…</p>
        </div>
      </div>
    );
  }

  if (!artisan) {
    return (
      <div className="artisan-detail-page">
        <div className="not-found-content">
          <h1>Artisan non trouvé</h1>
          <p>L’artisan que vous recherchez n’existe pas.</p>
          <Link to="/recherche" className="btn btn-primary mt-3">
            Voir les artisans
          </Link>
        </div>
      </div>
    );
  }

  const bio = artisanBio(artisan);
  const category = artisan.category || artisan.categorie || '—';
  const city = artisan.city || artisan.ville || '';
  const specialty = artisan.specialty || artisan.specialite || '';
  const catLink =
    category && category !== '—'
      ? `/categorie/${encodeURIComponent(category)}`
      : '/recherche';

  const breadcrumbItems = [
    { label: 'Accueil', to: '/' },
    { label: 'Artisans', to: '/recherche' },
  ];
  if (category && category !== '—') {
    breadcrumbItems.push({ label: category, to: catLink });
  }
  breadcrumbItems.push({ label: artisan.name || 'Fiche' });

  return (
    <div className="artisan-detail-page">
      <Breadcrumb items={breadcrumbItems} />

      <header className="artisan-detail-hero">
        <div className="artisan-detail-hero-media">
          <img
            src={getArtisanImageSrc(artisan)}
            alt=""
            className="artisan-detail-hero-img"
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = avatarPlaceholder;
            }}
          />
        </div>
        <div className="artisan-detail-hero-panel">
          <div className="artisan-detail-hero-badges">
            <Link to={catLink} className="categorie-badge categorie-badge--link">
              {category}
            </Link>
            {artisan.rating && (
              <div className="artisan-detail-rating">
                <img src={starPlaceholder} alt="" />
                <span>{artisan.rating}</span>
              </div>
            )}
          </div>
          <h1 className="artisan-detail-title">{artisan.name}</h1>
          <ul className="artisan-detail-quick">
            {city && (
              <li>
                <img src={locationPlaceholder} alt="" className="artisan-detail-quick-icon" />
                <span>{city}</span>
              </li>
            )}
            {specialty && (
              <li>
                <span className="artisan-detail-quick-label">Spécialité</span>
                <span>{specialty}</span>
              </li>
            )}
            {artisan.experience && (
              <li>
                <span className="artisan-detail-quick-label">Expérience</span>
                <span>{artisan.experience} ans</span>
              </li>
            )}
          </ul>
        </div>
      </header>

      <div className="artisan-detail-grid">
        <section className="artisan-detail-card" aria-labelledby="about-heading">
          <h2 id="about-heading" className="artisan-detail-section-title">
            À propos
          </h2>
          {bio ? (
            <p className="artisan-detail-description">{bio}</p>
          ) : (
            <p className="artisan-detail-description artisan-detail-description--muted">
              Ce professionnel n’a pas encore renseigné de présentation détaillée. Vous pouvez
              consulter sa spécialité et sa localisation ci-dessus, ou élargir votre recherche.
            </p>
          )}
        </section>

        <aside className="artisan-detail-card artisan-detail-aside" aria-labelledby="contact-heading">
          <h2 id="contact-heading" className="artisan-detail-section-title">
            Contact & zone
          </h2>
          <p className="artisan-detail-aside-text">
            Plateforme de mise en relation — les coordonnées complètes peuvent être communiquées
            après prise de contact selon le processus de votre organisme de formation.
          </p>
          <ul className="artisan-detail-aside-list">
            <li>
              <strong>Région ciblée</strong>
              <span>Auvergne-Rhône-Alpes</span>
            </li>
            {city && (
              <li>
                <strong>Ville</strong>
                <span>{city}</span>
              </li>
            )}
          </ul>
          <div className="artisan-detail-cta">
            <Link to="/recherche" className="btn btn-outline-primary">
              Autres artisans
            </Link>
            <Link to="/" className="btn btn-primary">
              Retour à l’accueil
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
}

export default ArtisanDetail;
