import { Link } from 'react-router-dom';
import Icon from '../Icon';

const SHORTCUTS = [
  {
    to: '/catalogue',
    icon: 'flask',
    titre: 'Catalogue des analyses',
    texte: 'Délais, type de prélèvement et consignes de chaque analyse.',
  },
  {
    to: '/faq',
    icon: 'clipboard',
    titre: 'Préparer mon prélèvement',
    texte: 'Jeûne, documents à apporter, recueil des urines : nos réponses.',
  },
  {
    to: '/offres',
    icon: 'heartPulse',
    titre: 'Bilans et forfaits',
    texte: 'Bilan de santé, prénuptial, suivi du diabète, grossesse.',
  },
  {
    to: '/connaitre',
    icon: 'mapPin',
    titre: 'Horaires et accès',
    texte: "Nos horaires d'ouverture et le plan pour venir au laboratoire.",
  },
];

export default function QuickAccess() {
  return (
    <section className="quick-access" aria-labelledby="quick-access-title">
      <div className="container">
        <h2 id="quick-access-title" className="visually-hidden">
          Accès rapide
        </h2>
        <ul className="quick-access__list">
          {SHORTCUTS.map((item) => (
            <li key={item.to} className="quick-access__item">
              <Link to={item.to} className="quick-access__link">
                <span className="icon-badge">
                  <Icon name={item.icon} />
                </span>
                <span className="quick-access__title">{item.titre}</span>
                <span className="quick-access__text">{item.texte}</span>
                <Icon name="arrowRight" size={20} className="quick-access__arrow" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
