// Frequently asked questions, grouped by theme. `id` values must stay unique:
// they are used to build the ids of the accordion buttons and panels.

export const faq = [
  {
    id: 'avant',
    theme: 'Avant le prélèvement',
    questions: [
      {
        id: 'a-jeun',
        question: 'Dois-je être à jeun ?',
        reponse:
          "Oui pour la glycémie, le bilan lipidique et certains dosages hormonaux : ne mangez rien pendant 8 à 12 heures avant le prélèvement. L'eau plate reste autorisée. Les prélèvements à jeun sont réalisés jusqu'à 10h30. La consigne de chaque analyse est indiquée dans le catalogue.",
      },
      {
        id: 'ordonnance',
        question: 'Faut-il une ordonnance ?',
        reponse:
          "L'ordonnance est nécessaire pour la plupart des analyses et pour leur prise en charge par l'assurance maladie. Certaines analyses peuvent être réalisées à votre demande : renseignez-vous auprès du secrétariat.",
      },
      {
        id: 'apporter',
        question: 'Que dois-je apporter le jour du prélèvement ?',
        reponse:
          "Votre ordonnance, une pièce d'identité, votre carte Chifa et, si possible, vos résultats précédents pour permettre la comparaison.",
      },
      {
        id: 'ecbu',
        question: 'Comment recueillir les urines pour un ECBU ?',
        reponse:
          "Utilisez le flacon stérile fourni par le laboratoire. Après une toilette intime, éliminez le premier jet puis recueillez la suite des urines du matin dans le flacon. Apportez-le au laboratoire dans l'heure.",
      },
      {
        id: 'medicaments',
        question: 'Puis-je prendre mes médicaments avant le prélèvement ?',
        reponse:
          "En règle générale, oui, sauf avis contraire de votre médecin. Pour un dosage de TSH ou d'un médicament, faites le prélèvement avant la prise du matin. Signalez toujours au préleveur les traitements en cours, en particulier les anticoagulants.",
      },
    ],
  },
  {
    id: 'resultats',
    theme: 'Résultats',
    questions: [
      {
        id: 'delai',
        question: 'Quand mes résultats seront-ils prêts ?',
        reponse:
          'La plupart des analyses courantes sont rendues le jour même. Les sérologies, certains dosages hormonaux et les examens de microbiologie demandent de 24 à 72 heures. Le délai de chaque analyse figure dans le catalogue.',
      },
      {
        id: 'en-ligne',
        question: 'Comment consulter mes résultats en ligne ?',
        reponse:
          "Lors de votre premier passage, le laboratoire vous remet vos identifiants. Connectez-vous ensuite à votre espace patient pour consulter et télécharger vos résultats dès qu'ils ont été validés par un biologiste.",
      },
      {
        id: 'medecin',
        question: 'Mon médecin peut-il recevoir mes résultats ?',
        reponse:
          "Oui. Votre médecin peut consulter vos résultats depuis son accès professionnel, si vous l'avez désigné comme médecin traitant dans votre espace patient.",
      },
    ],
  },
  {
    id: 'pratique',
    theme: 'Informations pratiques',
    questions: [
      {
        id: 'domicile',
        question: 'Faites-vous les prélèvements à domicile ?',
        reponse:
          "Oui, sur rendez-vous, pour les personnes âgées, à mobilité réduite ou alitées. Faites votre demande depuis la page Réservation en choisissant « À domicile » : le secrétariat vous rappelle pour fixer l'heure de passage.",
      },
      {
        id: 'enfants',
        question: 'Les enfants sont-ils pris en charge ?',
        reponse:
          "Oui, nos préleveurs sont formés aux prélèvements pédiatriques. Un parent ou un tuteur doit accompagner l'enfant.",
      },
      {
        id: 'horaires',
        question: 'Quels sont vos horaires ?',
        reponse:
          "Le laboratoire est ouvert du samedi au jeudi, de 7h30 à 12h30 et de 13h30 à 16h30. Les prélèvements à jeun sont réalisés jusqu'à 10h30. Le laboratoire est fermé le vendredi.",
      },
      {
        id: 'rendez-vous',
        question: 'Dois-je prendre rendez-vous pour un prélèvement au laboratoire ?',
        reponse:
          "Ce n'est pas obligatoire : vous pouvez venir sans rendez-vous aux heures d'ouverture. Réserver un créneau en ligne permet toutefois de limiter votre temps d'attente.",
      },
    ],
  },
];
