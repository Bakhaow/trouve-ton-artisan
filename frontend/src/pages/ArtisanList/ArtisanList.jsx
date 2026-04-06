import { useState, useEffect } from 'react';
import { Link, useSearchParams, useParams } from 'react-router-dom';
import { avatarPlaceholder, starPlaceholder } from '../../utils/placeholders';
import { getArtisanImageSrc } from '../../utils/artisanImage';
import Breadcrumb from '../../components/Breadcrumb/Breadcrumb';
import './ArtisanList.scss';

function decodePathSegment(segment) {
  if (!segment) return '';
  try {
    return decodeURIComponent(segment);
  } catch {
    return segment;
  }
}

function ArtisanList() {
  const { categorie: categorieParam } = useParams();
  const [artisans, setArtisans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchParams] = useSearchParams();
  const searchTerm = searchParams.get('q') || '';
  const categoryFromPath = decodePathSegment(categorieParam);
  const categoryFromQuery = searchParams.get('categorie') || '';
  const category = categoryFromPath || categoryFromQuery;

  const fetchArtisans = async () => {
    setLoading(true);
    try {
      const url = category
        ? `http://localhost:5000/api/artisans?categorie=${encodeURIComponent(category)}`
        : searchTerm
        ? `http://localhost:5000/api/artisans?search=${encodeURIComponent(searchTerm)}`
        : 'http://localhost:5000/api/artisans';

      const response = await fetch(url);
      if (!response.ok) throw new Error('Failed to fetch artisans');
      const data = await response.json();
      setArtisans(data);
    } catch (error) {
      console.error('Error fetching artisans:', error);
      setArtisans([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchArtisans();
  }, [searchTerm, category]);

  const breadcrumbItems = [{ label: 'Accueil', to: '/' }];
  if (category) {
    breadcrumbItems.push({ label: `Catégorie : ${category}` });
  } else if (searchTerm) {
    breadcrumbItems.push({ label: `Recherche : « ${searchTerm} »` });
  } else {
    breadcrumbItems.push({ label: 'Liste des artisans' });
  }

  return (
    <div className="artisan-list-page">
      <Breadcrumb items={breadcrumbItems} />
      <div className="artisan-list-header">
        <h1 className="artisan-list-title">
          {category ? `Artisans — ${category}` : searchTerm ? 'Résultats de recherche' : 'Tous les artisans'}
        </h1>
        {searchTerm && (
          <p className="artisan-list-subtitle">Recherche : « {searchTerm} »</p>
        )}
      </div>

      {loading ? (
        <div className="loading-container">
          <p>Chargement des artisans...</p>
        </div>
      ) : artisans.length === 0 ? (
        <div className="empty-state">
          <p className="empty-text">Aucun artisan trouvé.</p>
        </div>
      ) : (
        <div className="artisans-grid">
          {artisans.map((artisan) => (
            <div key={artisan.id} className="artisan-card tta-artisan-card">
              <Link to={`/artisan/${artisan.id}`} className="artisan-card-link">
                <div className="artisan-card-media">
                  <img
                    src={getArtisanImageSrc(artisan)}
                    alt={artisan.name || 'Artisan'}
                    className="artisan-card-image"
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = avatarPlaceholder;
                    }}
                  />
                </div>
                <div className="artisan-card-body">
                  <span className="categorie-badge">{artisan.category}</span>
                  <h3 className="artisan-card-title">{artisan.name}</h3>
                  <div className="artisan-card-meta">
                    <div className="artisan-card-rating">
                      <img src={starPlaceholder} alt="" />
                      <span className="artisan-card-rating-text">{artisan.rating ?? '—'}</span>
                    </div>
                    {artisan.city && (
                      <span className="artisan-card-city">{artisan.city}</span>
                    )}
                  </div>
                  {artisan.about && (
                    <p className="artisan-card-about">{artisan.about}</p>
                  )}
                </div>
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default ArtisanList;
