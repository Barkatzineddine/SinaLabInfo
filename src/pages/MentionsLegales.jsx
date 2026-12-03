import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import PageMeta from '../components/PageMeta';
import { siteInfo } from '../content/siteInfo';
import Icon from '../components/Icon';

export default function MentionsLegales() {
  const { contact } = siteInfo;
  return (
    <div className="legal">
      <PageMeta title="Mentions légales" description="Mentions légales du site de démonstration SinaLab." />
      <PageHeader eyebrow="Informations" title="Mentions légales" />

      <div className="container page-section legal__content">
        <p className="demo-notice">
          <Icon name="info" size={20} />
          <span>{siteInfo.demoNotice}</span>
        </p>

        <h2>Nature du site</h2>
        <p>
          SinaLab est un projet étudiant réalisé dans le cadre d'un portfolio. Le laboratoire, ses coordonnées, son
          équipe et ses offres d'emploi sont fictifs. Aucune analyse n'est réalisée et aucun rendez-vous n'est honoré.
        </p>

        <h2>Éditeur</h2>
        <p>
          Site édité à titre personnel et non commercial.
          <br />
          Contact (adresse de démonstration) : <a href={`mailto:${contact.email}`}>{contact.email}</a>
          <br />
          Adresse : {contact.address}
        </p>

        <h2>Hébergement</h2>
        <p>
          Le site public est composé de fichiers statiques servis par un hébergeur web. Le back-office (espace patient,
          espace professionnel et administration) est une application distincte, hébergée séparément.
        </p>

        <h2>Contenus médicaux</h2>
        <p>
          Les informations du catalogue des analyses et de la foire aux questions sont données à titre indicatif. Elles
          ne remplacent pas l'avis de votre médecin ou d'un biologiste.
        </p>

        <h2>Propriété intellectuelle</h2>
        <p>
          Les textes et le code source du site ont été rédigés pour ce projet. Les photographies sont utilisées à titre
          d'illustration.
        </p>

        <h2>Données personnelles</h2>
        <p>
          Voir la <Link to="/confidentialite">politique de confidentialité</Link>.
        </p>
      </div>
    </div>
  );
}
