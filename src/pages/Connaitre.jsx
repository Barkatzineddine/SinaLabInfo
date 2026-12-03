import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import PageMeta from '../components/PageMeta';
import laboratoireImage from '../assets/laboratoire.webp';
import { siteInfo } from '../content/siteInfo';
import Icon from '../components/Icon';
import Reveal from '../components/Reveal';
import '../styles/connaitre.css';

const ENGAGEMENTS = [
  {
    icon: 'shield',
    titre: 'Des résultats validés par un biologiste',
    texte: "Chaque résultat est contrôlé et validé par un biologiste avant d'être transmis.",
  },
  {
    icon: 'lock',
    titre: 'La confidentialité de vos données',
    texte: "Vos résultats ne sont accessibles qu'à vous et aux médecins que vous désignez.",
  },
  {
    icon: 'clock',
    titre: 'Des délais annoncés',
    texte: 'Le délai de rendu de chaque analyse est indiqué dans notre catalogue.',
  },
  {
    icon: 'user',
    titre: 'Un accueil pour tous',
    texte: 'Enfants, personnes âgées et personnes à mobilité réduite sont accueillis au laboratoire ou à domicile.',
  },
];

// Index of today's row in siteInfo.hours (Saturday first), to highlight it.
const TODAY_INDEX = (new Date().getDay() + 1) % 7;

export default function Connaitre() {
  const { contact, map } = siteInfo;

  return (
    <div className="connaitre">
      <PageMeta
        title="Nous connaître"
        description="Présentation du laboratoire SinaLab, nos engagements, nos horaires d'ouverture et le plan d'accès."
      />
      <PageHeader
        eyebrow="Le laboratoire"
        title="Nous connaître"
        intro="Une équipe de biologistes, de techniciens et de préleveurs au service de votre santé, au laboratoire comme à domicile."
      />

      <section className="page-section" aria-labelledby="presentation-title">
        <div className="container presentation">
          <div className="presentation__text">
            <p className="eyebrow">Qui sommes-nous ?</p>
            <h2 id="presentation-title" className="section-title">
              {siteInfo.fullName}
            </h2>
            <p>
              SinaLab réalise les analyses de biologie médicale courantes et spécialisées : biochimie, hématologie,
              immunologie, hormonologie et microbiologie.
            </p>
            <p>
              Notre équipe de biologistes et de techniciens vous accueille sans rendez-vous pour les prélèvements du
              matin, et sur rendez-vous pour les prélèvements à domicile.
            </p>
            <p>
              Les résultats sont validés par un biologiste puis mis à disposition dans votre espace patient sécurisé,
              consultable par vous et par votre médecin traitant.
            </p>
          </div>
          <Reveal className="presentation__media">
            <img
              className="presentation__image"
              src={laboratoireImage}
              alt="Paillasse du laboratoire avec une série de pipettes"
              width="1000"
              height="750"
              loading="lazy"
              decoding="async"
            />
          </Reveal>
        </div>
      </section>

      <section className="page-section page-section--tint engagements" aria-labelledby="engagements-title">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">Qualité</p>
            <h2 id="engagements-title" className="section-title">
              Nos engagements
            </h2>
          </div>
          <Reveal as="ul" className="card-grid card-grid--4">
            {ENGAGEMENTS.map((engagement) => (
              <li key={engagement.titre} className="card">
                <span className="icon-badge">
                  <Icon name={engagement.icon} />
                </span>
                <h3 className="card__title">{engagement.titre}</h3>
                <p className="card__text">{engagement.texte}</p>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="page-section" aria-labelledby="horaires-title">
        <div className="container hours">
          <div className="hours__intro">
            <p className="eyebrow">Horaires</p>
            <h2 id="horaires-title" className="section-title">
              Horaires d'ouverture
            </h2>
            <p className="hours-note">
              <Icon name="droplet" size={20} />
              <span>{siteInfo.fastingNote}</span>
            </p>
            <p className="hours-note">
              <Icon name="home" size={20} />
              <span>{siteInfo.homeVisitNote}</span>
            </p>
          </div>
          <div className="card hours__card">
            <table className="hours-table">
              <caption className="visually-hidden">Horaires d'ouverture du laboratoire</caption>
              <thead>
                <tr>
                  <th scope="col">Jour</th>
                  <th scope="col">Horaires</th>
                </tr>
              </thead>
              <tbody>
                {siteInfo.hours.map((row, index) => {
                  const today = index === TODAY_INDEX;
                  const classes = ['hours-table__row'];
                  if (row.ferme) classes.push('hours-table__row--closed');
                  if (today) classes.push('hours-table__row--today');
                  return (
                    <tr key={row.jour} className={classes.join(' ')} aria-current={today ? 'date' : undefined}>
                      <th scope="row">
                        {row.jour}
                        {today && <span className="badge badge--tint hours-table__today">Aujourd'hui</span>}
                      </th>
                      <td>{row.horaires}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section id="acces" className="page-section page-section--tint access" aria-labelledby="acces-title">
        <div className="container access__inner">
          <div className="access__info">
            <p className="eyebrow">Accès</p>
            <h2 id="acces-title" className="section-title">
              Où nous trouver ?
            </h2>
            <ul className="access__list">
              <li>
                <Icon name="mapPin" size={22} />
                <span>
                  <strong>Adresse</strong>
                  {contact.address}
                </span>
              </li>
              <li>
                <Icon name="phone" size={22} />
                <span>
                  <strong>Téléphone</strong>
                  {contact.phone}
                </span>
              </li>
              <li>
                <Icon name="mail" size={22} />
                <span>
                  <strong>E-mail</strong>
                  <a href={`mailto:${contact.email}`}>{contact.email}</a>
                </span>
              </li>
            </ul>
            <p className="access__note">
              La carte montre le centre d'Alger à titre d'illustration : SinaLab est un laboratoire fictif.
            </p>
            <div className="access__actions">
              <Link className="btn btn--primary" to="/reservation">
                <Icon name="calendar" size={18} />
                Demander un rendez-vous
              </Link>
              <a className="btn btn--secondary" href={map.linkUrl} target="_blank" rel="noopener noreferrer">
                Ouvrir dans OpenStreetMap
                <Icon name="externalLink" size={18} />
                <span className="visually-hidden"> (nouvel onglet)</span>
              </a>
            </div>
          </div>
          <div className="access__map">
            <iframe
              title="Carte du centre d'Alger (OpenStreetMap)"
              src={map.embedUrl}
              width="600"
              height="450"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
