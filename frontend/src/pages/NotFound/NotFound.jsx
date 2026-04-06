import { Link } from 'react-router-dom';
import './NotFound.scss';
import { notFoundPlaceholder } from '../../utils/placeholders';

function NotFound() {
  return (
    <div className="not-found-page">
      <div className="not-found-content">
        <div className="not-found-icon">
          <img src={notFoundPlaceholder} alt="Not Found" />
        </div>
        <h1 className="not-found-title">Page not found</h1>
        <p className="not-found-message">Sorry, the page you're looking for doesn't exist.</p>
        <Link to="/" className="btn btn-primary">
          Go back home
        </Link>
      </div>
    </div>
  );
}

export default NotFound;
