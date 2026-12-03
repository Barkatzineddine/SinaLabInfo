// Medical specialities offered by the lab. `id` is used in URLs (/catalogue?specialite=…)
// and referenced by each analysis in analyses.js.

export const specialites = [
  {
    id: 'biochimie',
    nom: 'Biochimie',
    description: 'Glycémie, bilan lipidique, fonctions rénale et hépatique, ionogramme.',
  },
  {
    id: 'hematologie',
    nom: 'Hématologie',
    description:
      'Hémogramme (FNS), vitesse de sédimentation, bilan de coagulation, groupage sanguin.',
  },
  {
    id: 'immunologie-serologie',
    nom: 'Immunologie / Sérologie',
    description:
      'CRP, sérologies infectieuses (hépatites, toxoplasmose, rubéole), facteurs rhumatoïdes.',
  },
  {
    id: 'hormonologie',
    nom: 'Hormonologie',
    description: 'Bilan thyroïdien (TSH, T4 libre), bêta-hCG, prolactine, vitamine D.',
  },
  {
    id: 'microbiologie',
    nom: 'Microbiologie',
    description: 'ECBU, coprocultures, prélèvements bactériologiques et antibiogrammes.',
  },
];

export function getSpecialite(id) {
  return specialites.find((s) => s.id === id);
}
