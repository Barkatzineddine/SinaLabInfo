import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import PageMeta from '../components/PageMeta';
import { offresEmploi } from '../content/offres-emploi';
import Icon from '../components/Icon';
import StateMessage from '../components/StateMessage';
import '../styles/annonces.css';

export default function Recrutement() {
  return (
    <div className="recrutement">
      <PageMeta
        title="Offres d'emploi"
        description="Le laboratoire SinaLab recrute : techniciens de laboratoire, infirmiers préleveurs, secrétaires médicales et biologistes."
      />
      <PageHeader
        eyebrow="Recrutement"
        title="Offres d'emploi"
        intro="Rejoignez une équipe de biologistes, techniciens, préleveurs et secrétaires au service des patients."
      />

      <div className="container page-section">
        {offresEmploi.length === 0 ? (
          <StateMessage icon="briefcase" title="Aucune offre en ce moment.">
            <p>Vous pouvez nous adresser une candidature spontanée.</p>
          </StateMessage>
        ) : (
          <ul className="job-list">
            {offresEmploi.map((offre) => (
              <li key={offre.id} className="card card--hover job-card">
                <div className="job-card__header">
                  <span className="icon-badge">
                    <Icon name="briefcase" />
                  </span>
                  <div>
                    <h2 className="job-card__title">{offre.poste}</h2>
                    <p className="job-card__contract">
                      <span className="badge badge--tint">{offre.contrat}</span>
                    </p>
                  </div>
                </div>
                <p className="job-card__description">{offre.description}</p>
                <p className="job-card__profile">
                  <strong>Profil recherché :</strong> {offre.profil}
                </p>
                <Link className="btn btn--primary job-card__action" to={`/recrutement/candidature?poste=${offre.id}`}>
                  Postuler
                  <span className="visually-hidden"> au poste de {offre.poste}</span>
                  <Icon name="arrowRight" size={18} />
                </Link>
              </li>
            ))}
          </ul>
        )}

        <section className="cta-band spontaneous" aria-labelledby="candidature-spontanee">
          <div>
            <h2 id="candidature-spontanee" className="cta-band__title">
              Candidature spontanée
            </h2>
            <p>Votre métier ne figure pas dans la liste ? Envoyez-nous votre CV et votre lettre de motivation.</p>
          </div>
          <Link className="btn btn--light" to="/recrutement/candidature?poste=spontanee">
            Envoyer une candidature spontanée
          </Link>
        </section>
      </div>
    </div>
  );
}
