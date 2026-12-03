// "Conseil du jour": one tip is picked per calendar day (see getConseilDuJour).

export const conseils = [
  "Pour une glycémie ou un bilan lipidique, restez à jeun 8 à 12 heures avant le prélèvement. L'eau plate reste autorisée.",
  "Apportez votre ordonnance, une pièce d'identité et votre carte Chifa le jour du prélèvement.",
  'Pour un ECBU, recueillez de préférence les premières urines du matin dans le flacon stérile fourni par le laboratoire.',
  'Signalez au préleveur les médicaments que vous prenez, en particulier les anticoagulants et les hormones thyroïdiennes.',
  "Buvez un verre d'eau avant une prise de sang : vos veines seront plus faciles à piquer.",
  "Évitez le sport intense la veille d'un bilan : il peut modifier certains résultats, comme les enzymes musculaires ou hépatiques.",
  'Conservez vos anciens résultats : le biologiste et votre médecin peuvent ainsi suivre leur évolution dans le temps.',
];

// Returns the same tip for the whole day, a different one the next day.
export function getConseilDuJour(date = new Date()) {
  const start = new Date(date.getFullYear(), 0, 0);
  const dayOfYear = Math.floor((date - start) / 86_400_000);
  return conseils[dayOfYear % conseils.length];
}
