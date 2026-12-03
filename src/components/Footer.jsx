import { Link } from 'react-router-dom';
import { SIGN_IN_URL } from '../config';
import { siteInfo } from '../content/siteInfo';
import logo from '../assets/logo.svg';
import FeedbackForm from './FeedbackForm';
import Icon from './Icon';

export default function Footer() {
  const year = new Date().getFullYear();
  const { contact } = siteInfo;

  return (
    <footer className="site-footer">
      <FeedbackForm />

      <div className="site-footer__main">
        <div className="container site-footer__inner">
          <section className="site-footer__section site-footer__section--brand" aria-labelledby="footer-contact">
            <p className="site-footer__brand">
              <span className="site-footer__logo">
                <img src={logo} alt="" width="26" height="36" loading="lazy" />
              </span>
              {siteInfo.name}
            </p>
            <h2 id="footer-contact" className="site-footer__title">
              Nous contacter
            </h2>
            <ul className="site-footer__list site-footer__list--icons">
              <li>
                <Icon name="phone" size={18} />
                <span>{contact.phone}</span>
              </li>
              <li>
                <Icon name="mail" size={18} />
                <a href={`mailto:${contact.email}`}>{contact.email}</a>
              </li>
              <li>
                <Icon name="mapPin" size={18} />
                <span>{contact.address}</span>
              </li>
            </ul>
          </section>

          <section className="site-footer__section" aria-labelledby="footer-horaires">
            <h2 id="footer-horaires" className="site-footer__title">
              Horaires
            </h2>
            <ul className="site-footer__list">
              <li>
                <span className="site-footer__label">Samedi – jeudi</span>
                7h30 – 12h30 et 13h30 – 16h30
              </li>
              <li>
                <span className="site-footer__label">Vendredi</span>
                Fermé
              </li>
              <li>{siteInfo.fastingNote}</li>
              <li>{siteInfo.homeVisitNote}</li>
            </ul>
          </section>

          <nav className="site-footer__section" aria-labelledby="footer-liens">
            <h2 id="footer-liens" className="site-footer__title">
              Liens utiles
            </h2>
            <ul className="site-footer__list site-footer__list--links">
              <li>
                <Link to="/catalogue">Catalogue des analyses</Link>
              </li>
              <li>
                <Link to="/reservation">Prendre rendez-vous</Link>
              </li>
              <li>
                <Link to="/offres">Bilans et forfaits</Link>
              </li>
              <li>
                <Link to="/faq">Questions fréquentes</Link>
              </li>
              <li>
                <Link to="/recrutement">Offres d'emploi</Link>
              </li>
              <li>
                <a href={SIGN_IN_URL}>Espace patient et professionnel</a>
              </li>
            </ul>
          </nav>
        </div>

        <div className="container site-footer__bottom">
          <p className="demo-notice demo-notice--dark">
            <Icon name="info" size={18} />
            <span>{siteInfo.demoNotice}</span>
          </p>
          <p className="site-footer__legal">
            <span>
              © {year} {siteInfo.name}
            </span>
            <Link to="/mentions-legales">Mentions légales</Link>
            <Link to="/confidentialite">Confidentialité</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
