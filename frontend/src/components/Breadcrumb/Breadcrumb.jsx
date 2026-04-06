import { Link } from 'react-router-dom';
import './Breadcrumb.scss';

function Breadcrumb({ items }) {
  if (!items?.length) return null;
  return (
    <nav className="tta-breadcrumb" aria-label="Fil d'Ariane">
      <ol className="tta-breadcrumb-list">
        {items.map((item, i) => {
          const last = i === items.length - 1;
          return (
            <li key={`${i}-${item.label}`} className="tta-breadcrumb-item">
              {!last && item.to ? (
                <Link to={item.to}>{item.label}</Link>
              ) : (
                <span aria-current={last ? 'page' : undefined}>{item.label}</span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

export default Breadcrumb;
