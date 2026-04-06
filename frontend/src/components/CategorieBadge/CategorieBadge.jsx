import './CategorieBadge.scss';

function CategorieBadge({ categorie }) {
  return (
    <span className="categorie-badge">
      {categorie}
    </span>
  );
}

export default CategorieBadge;
