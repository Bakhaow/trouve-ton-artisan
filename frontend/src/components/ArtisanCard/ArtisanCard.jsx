import { Link } from 'react-router-dom';
import CategorieBadge from '../CategorieBadge/CategorieBadge';
import { locationPlaceholder, starPlaceholder } from '../../utils/placeholders';
import './ArtisanCard.scss';

function ArtisanCard({ artisan }) {
  return (
    <div className="artisan-card">
      <Link to={`/artisan/${artisan.id_artisan}`} className="artisan-card-link">
        <div className="artisan-card-media">
          <img
            src={artisan.photo_artisan || '/artisans/aupainchaud.jpg'}
            alt={artisan.nom_artisan}
            className="artisan-card-image"
          />
        </div>
        <div className="artisan-card-header">
          <h5 className="artisan-card-title">{artisan.nom_artisan}</h5>
          <CategorieBadge categorie={artisan.Specialite?.Categorie?.nom_categorie} />
          <span className="artisan-card-speciality">
            {artisan.Specialite?.nom_specialite}
          </span>
          <div className="artisan-card-rating">
            <img src={starPlaceholder} alt="Étoile" />
            <span className="artisan-card-rating-text">
              {artisan.note_artisan}/5
            </span>
          </div>
          <div className="artisan-card-city">
            <img src={locationPlaceholder} alt="Localisation" />
            <span>{artisan.ville_artisan}</span>
          </div>
          <div className="artisan-card-about">
            {artisan.description_artisan}
          </div>
        </div>
      </Link>
    </div>
  );
}

export default ArtisanCard;
