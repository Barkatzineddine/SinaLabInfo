// Single source of truth for the lab's identity, contact details and opening hours.
// All contact data is deliberately fictitious: this site is a portfolio demo.

export const siteInfo = {
  name: 'SinaLab',
  fullName: "SinaLab – Laboratoire d'analyses médicales",
  slogan: "Il n'est aucune chose qui vaille plus que la santé",
  description:
    "Laboratoire d'analyses médicales : prélèvements au laboratoire et à domicile, résultats validés par un biologiste et consultables en ligne.",

  contact: {
    email: 'contact@sinalab.example',
    phone: '+213 (0)00 00 00 00 (numéro fictif)',
    address: '12 rue de la Santé, Alger (adresse fictive)',
  },

  // OpenStreetMap embed centred on central Algiers: it does not pin any real laboratory.
  map: {
    embedUrl:
      'https://www.openstreetmap.org/export/embed.html?bbox=3.0400,36.7600,3.0700,36.7800&layer=mapnik',
    linkUrl: 'https://www.openstreetmap.org/?#map=16/36.7700/3.0550',
  },

  // Opening hours, one row per day (Saturday is the first working day in Algeria).
  hours: [
    { jour: 'Samedi', horaires: '7h30 – 12h30 et 13h30 – 16h30' },
    { jour: 'Dimanche', horaires: '7h30 – 12h30 et 13h30 – 16h30' },
    { jour: 'Lundi', horaires: '7h30 – 12h30 et 13h30 – 16h30' },
    { jour: 'Mardi', horaires: '7h30 – 12h30 et 13h30 – 16h30' },
    { jour: 'Mercredi', horaires: '7h30 – 12h30 et 13h30 – 16h30' },
    { jour: 'Jeudi', horaires: '7h30 – 12h30 et 13h30 – 16h30' },
    { jour: 'Vendredi', horaires: 'Fermé', ferme: true },
  ],
  hoursSummary: 'Du samedi au jeudi : 7h30 – 12h30 et 13h30 – 16h30. Vendredi : fermé.',
  fastingNote: "Prélèvements à jeun jusqu'à 10h30.",
  homeVisitNote: 'Prélèvements à domicile sur rendez-vous.',

  demoNotice:
    "Site de démonstration : projet étudiant. N'envoyez pas de données personnelles réelles.",
};

// Builds the full browser-tab title of a page.
export function pageTitle(title) {
  return title ? `${title} · ${siteInfo.name}` : siteInfo.fullName;
}
