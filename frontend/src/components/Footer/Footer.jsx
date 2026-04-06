import { Link } from 'react-router-dom';
import './Footer.scss';

function Footer() {
  return (
    <footer className="tta-footer">
      <div className="container py-4 py-md-5">
        <div className="row g-4 g-lg-5 align-items-start text-center text-md-start">
          <div className="col-12 col-md-6 col-lg-3">
            <Link to="/" className="tta-footer-brand d-inline-block">
              <img src="/Logo.png" alt="Trouve ton artisan" className="tta-footer-logo img-fluid" />
            </Link>
          </div>

          <div className="col-6 col-md-6 col-lg-3">
            <h5>Pages</h5>
            <ul className="list-unstyled mb-0">
              <li><Link className="footerLink" to="/">Accueil</Link></li>
              <li><Link className="footerLink" to="/recherche">Recherche</Link></li>
            </ul>
          </div>

          <div className="col-6 col-md-6 col-lg-3">
            <h5>Catégories</h5>
            <ul className="list-unstyled mb-0">
              <li><Link className="footerLink" to="/categorie/Bâtiment">Bâtiment</Link></li>
              <li><Link className="footerLink" to="/categorie/Menuiserie">Menuiserie</Link></li>
              <li><Link className="footerLink" to="/categorie/Électricité">Électricité</Link></li>
              <li><Link className="footerLink" to="/categorie/Plomberie">Plomberie</Link></li>
              <li><Link className="footerLink" to="/categorie/Jardinage">Jardinage</Link></li>
            </ul>
          </div>

          <div className="col-12 col-md-6 col-lg-3">
            <h5>Adresse</h5>
            <address className="tta-footer-address">
              101 Cours de Charlemagne <br />
              CS20033 <br />
              69269 LYON CEDEX 02 <br />
              France <br />
              <a href="tel:+33426734000" className="text-decoration-none">
                +33 04 26 73 40 00
              </a>
            </address>
          </div>
        </div>
      </div>

      <div className="droitReserved">
        <div className="container">
          <small>© {new Date().getFullYear()} — Trouve ton Artisan — Tous droits réservés</small>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
