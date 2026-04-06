import { Link } from 'react-router-dom';
import './ArtisanDetail.scss';
import { starPlaceholder } from '../../utils/placeholders';

function ArtisanDetail({ artisan }) {
  return (
    <div className="artisan-detail-card">
      <div className="artisan-detail-card-header">
        <h3 className="artisan-detail-card-title">{artisan.nom_artisan}</h3>
        <div className="artisan-detail-card-badges">
          <CategorieBadge categorie={artisan.Specialite?.Categorie?.nom_categorie} />
          <span className="artisan-card-speciality">
            {artisan.Specialite?.nom_specialite}
          </span>
        </div>
      </div>
      <div className="artisan-detail-card-image">
        <img
          src={artisan.photo_artisan || '/artisans/aupainchaud.jpg'}
          alt={artisan.nom_artisan}
        />
      </div>
      <div className="artisan-detail-card-info">
        <div className="artisan-detail-card-rating">
          <img src={starPlaceholder} alt="Note" />
          <span>{artisan.note_artisan}/5</span>
        </div>
        <div className="artisan-detail-card-meta">
          <div className="artisan-detail-meta-item">
            <span className="meta-label">Localisation :</span>
            <span>{artisan.ville_artisan}</span>
          </div>
          <div className="artisan-detail-meta-item">
            <span className="meta-label">Téléphone :</span>
            <span>{artisan.telephone_artisan}</span>
          </div>
          <div className="artisan-detail-meta-item">
            <span className="meta-label">Email :</span>
            <span>{artisan.email_artisan}</span>
          </div>
          <div className="artisan-detail-meta-item">
            <span className="meta-label">Site web :</span>
            <a href={artisan.site_web_artisan} target="_blank" rel="noopener noreferrer">
              {artisan.site_web_artisan}
            </a>
          </div>
        </div>
        <div className="artisan-detail-card-description">
          {artisan.description_artisan}
        </div>
        <div className="artisan-detail-card-actions">
          <button className="btn btn-primary btn-contact">
            Contacter
          </button>
          <button className="btn btn-outline btn-map">
            Voir sur la carte
          </button>
        </div>
      </div>
    </div>
  );
}

export default ArtisanDetail;
