import { Link } from 'react-router-dom';
import Icon from '../Icon';
import Reveal from '../Reveal';

const CARDS = [
  {
    lieu: 'laboratoire',
    icon: 'building',
    titre: 'Prélèvement au laboratoire',
    texte:
      "Réservez votre créneau pour limiter l'attente. Venez à jeun si votre analyse l'exige et munissez-vous de votre ordonnance.",
  },
  {
    lieu: 'domicile',
    icon: 'home',
    titre: 'Prélèvement à domicile',
    texte: 'Personnes âgées, à mobilité réduite ou alitées : un préleveur se déplace chez vous sur rendez-vous.',
  },
];

export default function ReservationCards() {
  return (
    <section className="page-section reservation-teaser" aria-labelledby="reservation-teaser-title">
      <div className="container">
        <div className="section-heading">
          <p className="eyebrow">Réservation</p>
          <h2 id="reservation-teaser-title" className="section-title">
            Prenez rendez-vous en quelques clics
          </h2>
          <p className="section-intro">
            Choisissez le lieu du prélèvement : notre secrétariat vous rappelle pour confirmer le créneau.
          </p>
        </div>
        <Reveal as="ul" className="card-grid card-grid--2">
          {CARDS.map((card) => (
            <li key={card.lieu} className="card card--hover reservation-teaser__card">
              <span className="icon-badge icon-badge--large">
                <Icon name={card.icon} size={28} />
              </span>
              <h3 className="card__title">{card.titre}</h3>
              <p className="card__text">{card.texte}</p>
              <Link className="btn btn--primary" to={`/reservation?lieu=${card.lieu}`}>
                Réserver
                <span className="visually-hidden"> un {card.titre.toLowerCase()}</span>
                <Icon name="arrowRight" size={18} />
              </Link>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
