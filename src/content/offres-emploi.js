// Job offers shown on /recrutement. `id` is passed to the application form
// (/recrutement/candidature?poste=id) to preselect the position.

export const offresEmploi = [
  {
    id: 'technicien-laboratoire',
    poste: 'Technicien(ne) de laboratoire',
    contrat: 'CDI, temps plein',
    description:
      "Vous réalisez les analyses de biochimie et d'hématologie, assurez le contrôle qualité et la maintenance de premier niveau des automates.",
    profil:
      "Diplôme de technicien supérieur en analyses médicales. Une première expérience en laboratoire est appréciée.",
  },
  {
    id: 'infirmier-preleveur',
    poste: 'Infirmier(ère) préleveur(se)',
    contrat: 'CDD de 6 mois, renouvelable',
    description:
      'Vous effectuez les prélèvements au laboratoire et à domicile, accueillez les patients et leur expliquez les consignes de préparation.',
    profil: "Diplôme d'État d'infirmier. Permis B exigé pour les prélèvements à domicile.",
  },
  {
    id: 'secretaire-medicale',
    poste: 'Secrétaire médicale',
    contrat: 'CDI, temps plein',
    description:
      'Vous accueillez les patients, gérez les rendez-vous et le standard téléphonique, saisissez les dossiers et remettez les résultats.',
    profil:
      "Formation de secrétariat médical. Maîtrise de l'outil informatique, sens de l'accueil et de la confidentialité.",
  },
  {
    id: 'biologiste-medical',
    poste: 'Biologiste médical(e)',
    contrat: 'CDI, temps plein',
    description:
      "Vous validez les résultats, conseillez les médecins prescripteurs et encadrez l'équipe technique dans la démarche qualité.",
    profil: 'Doctorat en pharmacie ou en médecine et diplôme de spécialité en biologie clinique.',
  },
];

export const CANDIDATURE_SPONTANEE = 'Candidature spontanée';

export function getOffre(id) {
  return offresEmploi.find((o) => o.id === id);
}
