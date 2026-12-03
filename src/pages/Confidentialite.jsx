import PageHeader from '../components/PageHeader';
import PageMeta from '../components/PageMeta';
import { siteInfo } from '../content/siteInfo';
import Icon from '../components/Icon';

export default function Confidentialite() {
  return (
    <div className="legal">
      <PageMeta
        title="Politique de confidentialité"
        description="Données collectées par les formulaires du site SinaLab, finalités, durées de conservation et exercice de vos droits."
      />
      <PageHeader eyebrow="Informations" title="Politique de confidentialité" />

      <div className="container page-section legal__content">
        <p className="demo-notice">
          <Icon name="info" size={20} />
          <span>{siteInfo.demoNotice}</span>
        </p>

        <h2>Données collectées</h2>
        <p>Le site recueille uniquement les données que vous saisissez dans ses trois formulaires :</p>
        <ul>
          <li>
            <strong>Demande de rendez-vous</strong> : nom, téléphone, adresse e-mail (facultative), lieu et adresse du
            prélèvement, date et créneau souhaités, analyses prescrites.
          </li>
          <li>
            <strong>Avis et messages</strong> : nom, adresse e-mail et contenu du message.
          </li>
          <li>
            <strong>Candidature</strong> : nom, adresse e-mail, poste visé, CV et lettre de motivation.
          </li>
        </ul>

        <h2>Finalités</h2>
        <p>
          Ces données servent exclusivement à traiter votre demande : vous rappeler pour confirmer un rendez-vous,
          répondre à votre message ou étudier votre candidature. Elles ne sont ni vendues ni transmises à des tiers.
        </p>

        <h2>Durées de conservation</h2>
        <ul>
          <li>Demandes de rendez-vous : 3 mois.</li>
          <li>Avis et messages : 12 mois.</li>
          <li>Candidatures : 12 mois au plus.</li>
        </ul>

        <h2>Destinataires</h2>
        <p>
          Seul le personnel habilité du laboratoire (secrétariat, biologistes, direction pour les candidatures) a accès
          à ces données, depuis le back-office sécurisé.
        </p>

        <h2>Cookies et mesure d'audience</h2>
        <p>
          Le site public ne dépose aucun cookie et n'utilise aucun outil de mesure d'audience. Les polices de caractères
          sont chargées depuis Google Fonts et la carte depuis OpenStreetMap : ces services reçoivent l'adresse IP de
          votre navigateur lors du chargement de la page.
        </p>

        <h2>Vos droits</h2>
        <p>
          Conformément à la loi n° 18-07 du 10 juin 2018 relative à la protection des personnes physiques dans le
          traitement des données à caractère personnel, vous pouvez demander l'accès à vos données, leur rectification
          ou leur suppression en écrivant à <a href={`mailto:${siteInfo.contact.email}`}>{siteInfo.contact.email}</a>.
        </p>
      </div>
    </div>
  );
}
