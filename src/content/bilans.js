// Health check packages shown on /offres. `analyses` lists codes from analyses.js.

export const bilans = [
  {
    id: 'bilan-sante',
    nom: 'Bilan de santé complet',
    description:
      'Un point régulier sur votre état de santé général : sang, sucre, cholestérol, reins, foie et thyroïde.',
    analyses: ['FNS', 'GLY', 'EAL', 'CREA', 'TRANSA', 'TSH'],
  },
  {
    id: 'bilan-prenuptial',
    nom: 'Bilan prénuptial',
    description:
      'Les analyses demandées avant le mariage : groupe sanguin et principales sérologies infectieuses.',
    analyses: ['GRP', 'RUB', 'TOXO', 'HBS', 'VIH', 'SYPH'],
  },
  {
    id: 'suivi-diabete',
    nom: 'Suivi du diabète',
    description:
      "Le suivi trimestriel recommandé : équilibre glycémique, fonction rénale et bilan lipidique.",
    analyses: ['GLY', 'HBA1C', 'CREA', 'MALB', 'EAL'],
  },
  {
    id: 'bilan-thyroidien',
    nom: 'Bilan thyroïdien',
    description:
      "Le dépistage et le suivi d'un dysfonctionnement de la thyroïde (hypothyroïdie ou hyperthyroïdie).",
    analyses: ['TSH', 'FT4'],
  },
  {
    id: 'bilan-grossesse',
    nom: 'Bilan de grossesse',
    description:
      'La confirmation de la grossesse et le bilan du premier trimestre : groupe sanguin, sérologies, numération et glycémie.',
    analyses: ['BHCG', 'GRP', 'TOXO', 'RUB', 'FNS', 'GLY'],
  },
];

export function getBilan(id) {
  return bilans.find((b) => b.id === id);
}
