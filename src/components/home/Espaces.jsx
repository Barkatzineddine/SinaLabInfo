import { Link } from 'react-router-dom';
import { RESULTS_URL, SIGN_IN_URL } from '../../config';
import espacePatientImage from '../../assets/espace-patient.webp';
import espaceProImage from '../../assets/espace-professionnel.webp';
import Icon from '../Icon';
import Reveal from '../Reveal';

// Patient and professional areas: distinct texts and actions.
// Ids are targets of the "/#espace-patient" and "/#espace-professionnel" menu links.
const ESPACES = [
  {
    id: 'espace-patient',
    eyebrow: 'Pour les patients',
    titre: 'Espace patient',
    image: { src: espacePatientImage, width: 960, height: 641 },
    texte:
      'Consultez la liste de nos analyses et leurs consignes de préparation, prenez rendez-vous en ligne et retrouvez vos résultats dans votre espace sécurisé, sans vous déplacer.',
    points: [
      'Résultats disponibles dès leur validation par un biologiste',
      'Historique de vos analyses et téléchargement des comptes rendus',
      'Prélèvement au laboratoire ou à domicile sur rendez-vous',
    ],
    actions: [
      { label: 'Prendre rendez-vous', to: '/reservation', primary: true },
      { label: 'Mes résultats', href: RESULTS_URL },
      { label: 'Catalogue des analyses', to: '/catalogue' },
    ],
  },
  {
    id: 'espace-professionnel',
    eyebrow: 'Pour les médecins',
    titre: 'Espace professionnel',
    image: { src: espaceProImage, width: 798, height: 449 },
    texte:
      'Médecins et établissements de santé : accédez aux résultats de vos patients, échangez avec le laboratoire via la messagerie sécurisée et consultez nos délais de rendu par analyse.',
    points: [
      'Résultats de vos patients regroupés dans un seul accès',
      'Messagerie sécurisée avec les biologistes du laboratoire',
      'Délais de rendu et conditions de prélèvement détaillés',
    ],
    actions: [
      { label: 'Accès professionnel', href: SIGN_IN_URL, primary: true },
      { label: 'Catalogue des analyses', to: '/catalogue' },
    ],
  },
];

function Action({ action }) {
  const className = action.primary ? 'btn btn--primary' : 'btn btn--secondary';
  return action.href ? (
    <a className={className} href={action.href}>
      {action.label}
    </a>
  ) : (
    <Link className={className} to={action.to}>
      {action.label}
    </Link>
  );
}

export default function Espaces() {
  return (
    <div className="espaces">
      {ESPACES.map((espace) => (
        <section
          key={espace.id}
          id={espace.id}
          className={`page-section espace espace--${espace.id}`}
          aria-labelledby={`${espace.id}-titre`}
        >
          <div className="container espace__inner">
            <Reveal className="espace__media">
              <img
                className="espace__image"
                src={espace.image.src}
                alt=""
                width={espace.image.width}
                height={espace.image.height}
                loading="lazy"
                decoding="async"
              />
            </Reveal>
            <div className="espace__content">
              <p className="eyebrow">{espace.eyebrow}</p>
              <h2 id={`${espace.id}-titre`} className="section-title">
                {espace.titre}
              </h2>
              <p className="espace__text">{espace.texte}</p>
              <ul className="check-list">
                {espace.points.map((point) => (
                  <li key={point}>
                    <Icon name="checkCircle" size={22} />
                    {point}
                  </li>
                ))}
              </ul>
              <div className="espace__actions">
                {espace.actions.map((action) => (
                  <Action key={action.label} action={action} />
                ))}
              </div>
            </div>
          </div>
        </section>
      ))}
    </div>
  );
}
