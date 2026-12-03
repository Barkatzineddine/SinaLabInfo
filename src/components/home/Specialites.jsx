import { Link } from 'react-router-dom';
import { analyses } from '../../content/analyses';
import { specialites } from '../../content/specialites';
import Icon from '../Icon';
import Reveal from '../Reveal';

// One icon per speciality id (content/specialites.js).
const ICONS = {
  biochimie: 'flask',
  hematologie: 'droplet',
  'immunologie-serologie': 'shield',
  hormonologie: 'dna',
  microbiologie: 'bacteria',
};

export default function Specialites() {
  return (
    <section className="page-section page-section--tint specialites" aria-labelledby="specialites-title">
      <div className="container">
        <div className="section-heading">
          <p className="eyebrow">Nos domaines</p>
          <h2 id="specialites-title" className="section-title">
            Nos spécialités
          </h2>
          <p className="section-intro">
            Les analyses de biologie médicale courantes et spécialisées, réalisées et validées au laboratoire.
          </p>
        </div>
        <Reveal as="ul" className="card-grid card-grid--5">
          {specialites.map((specialite) => {
            const count = analyses.filter((a) => a.specialite === specialite.id).length;
            return (
              <li key={specialite.id} className="card card--hover specialites__card">
                <span className="icon-badge">
                  <Icon name={ICONS[specialite.id] ?? 'microscope'} />
                </span>
                <h3 className="card__title">{specialite.nom}</h3>
                <p className="card__text">{specialite.description}</p>
                <Link className="card__link" to={`/catalogue?specialite=${specialite.id}`}>
                  Voir les {count} analyses
                  <span className="visually-hidden"> de {specialite.nom.toLowerCase()}</span>
                  <Icon name="arrowRight" size={18} />
                </Link>
              </li>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
