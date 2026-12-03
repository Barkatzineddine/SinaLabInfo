import { Link } from 'react-router-dom';
import { siteInfo } from '../../content/siteInfo';
import Icon from '../Icon';
import Reveal from '../Reveal';

// Short "how to reach us" block at the bottom of the home page.
export default function ContactSection() {
  const { contact } = siteInfo;
  return (
    <section className="page-section home-contact" aria-labelledby="home-contact-title">
      <div className="container">
        <div className="section-heading">
          <p className="eyebrow">Accès</p>
          <h2 id="home-contact-title" className="section-title">
            Nous trouver
          </h2>
        </div>
        <Reveal className="card-grid card-grid--3">
          <div className="card contact-card">
            <span className="icon-badge">
              <Icon name="mapPin" />
            </span>
            <h3 className="card__title">Adresse</h3>
            <p className="card__text">{contact.address}</p>
            <Link className="card__link" to="/connaitre#acces">
              Voir le plan d'accès
              <Icon name="arrowRight" size={18} />
            </Link>
          </div>
          <div className="card contact-card">
            <span className="icon-badge">
              <Icon name="clock" />
            </span>
            <h3 className="card__title">Horaires</h3>
            <p className="card__text">{siteInfo.hoursSummary}</p>
            <p className="card__text card__text--muted">{siteInfo.fastingNote}</p>
          </div>
          <div className="card contact-card">
            <span className="icon-badge">
              <Icon name="phone" />
            </span>
            <h3 className="card__title">Contact</h3>
            <p className="card__text">{contact.phone}</p>
            <p className="card__text">
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
            </p>
            <a className="card__link" href="#contact">
              Nous écrire
              <Icon name="arrowRight" size={18} />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
