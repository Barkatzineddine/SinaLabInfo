import { Link } from 'react-router-dom';
import { RESULTS_URL } from '../../config';
import { siteInfo } from '../../content/siteInfo';
import heroSmall from '../../assets/hero-800.webp';
import heroLarge from '../../assets/hero-1600.webp';
import Icon from '../Icon';

const HIGHLIGHTS = [
  { icon: 'shield', text: 'Résultats validés par un biologiste' },
  { icon: 'home', text: 'Prélèvements à domicile' },
  { icon: 'lock', text: 'Résultats en ligne sécurisés' },
];

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      {/* Decorative photo under a burgundy overlay; first image of the page, so loaded eagerly. */}
      <img
        className="hero__image"
        src={heroLarge}
        srcSet={`${heroSmall} 800w, ${heroLarge} 1600w`}
        sizes="100vw"
        width="1600"
        height="833"
        alt=""
        loading="eager"
        fetchPriority="high"
        decoding="async"
      />
      <div className="container hero__inner">
        <p className="hero__quote">« {siteInfo.slogan} »</p>
        <h1 id="hero-title" className="hero__title">
          <span className="hero__brand">{siteInfo.name}</span>
          <span className="visually-hidden"> – </span>
          <span className="hero__subtitle">Laboratoire d'analyses médicales</span>
        </h1>
        <p className="hero__text">
          Prélèvements au laboratoire et à domicile, résultats validés par un biologiste et consultables en ligne dans
          votre espace sécurisé.
        </p>
        <div className="hero__actions">
          <Link className="btn btn--light btn--large" to="/reservation">
            <Icon name="calendar" size={20} />
            Prendre rendez-vous
          </Link>
          <a className="btn btn--outline-light btn--large" href={RESULTS_URL}>
            <Icon name="fileText" size={20} />
            Consulter mes résultats
          </a>
        </div>
        <ul className="hero__highlights">
          {HIGHLIGHTS.map((item) => (
            <li key={item.text}>
              <Icon name={item.icon} size={20} />
              {item.text}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
