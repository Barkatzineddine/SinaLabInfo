import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import PageMeta from '../components/PageMeta';
import { getAnalyse } from '../content/analyses';
import { bilans } from '../content/bilans';
import Icon from '../components/Icon';
import '../styles/annonces.css';

export default function Offres() {
  return (
    <div className="offres">
      <PageMeta
        title="Bilans et forfaits"
        description="Bilan de santé complet, bilan prénuptial, suivi du diabète, bilan thyroïdien et bilan de grossesse : les analyses comprises dans chaque bilan."
      />
      <PageHeader
        eyebrow="Annonces"
        title="Bilans et forfaits"
        intro="Des bilans regroupant les analyses les plus souvent prescrites ensemble. Le contenu exact reste celui de votre ordonnance : en cas de doute, demandez conseil au biologiste."
      />

      <div className="container page-section">
        <ul className="card-grid card-grid--3 bilan-list">
          {bilans.map((bilan) => {
            const contenu = bilan.analyses.map(getAnalyse).filter(Boolean);
            const aJeun = contenu.some((analyse) => analyse.aJeun);
            return (
              <li key={bilan.id} className="card card--hover bilan-card">
                <span className="icon-badge">
                  <Icon name="heartPulse" />
                </span>
                <h2 className="card__title bilan-card__title">{bilan.nom}</h2>
                <p className="card__text">{bilan.description}</p>
                <h3 className="bilan-card__subtitle">Analyses comprises</h3>
                <ul className="bilan-card__analyses">
                  {contenu.map((analyse) => (
                    <li key={analyse.code}>
                      <Icon name="check" size={18} />
                      {analyse.nom}
                    </li>
                  ))}
                </ul>
                <p className={aJeun ? 'bilan-card__jeun bilan-card__jeun--oui' : 'bilan-card__jeun'}>
                  <Icon name={aJeun ? 'clock' : 'checkCircle'} size={18} />
                  {aJeun ? 'À réaliser à jeun (8 à 12 heures).' : 'Aucun jeûne nécessaire.'}
                </p>
                <Link className="btn btn--primary bilan-card__action" to={`/reservation?bilan=${bilan.id}`}>
                  Prendre rendez-vous
                  <span className="visually-hidden"> pour le {bilan.nom.toLowerCase()}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
