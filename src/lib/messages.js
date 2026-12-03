import { MAX_UPLOAD_MB } from '../config';

// French messages for the error codes of the public form contract
// (JSON `error` field, or `?erreur=` query parameter after a native form POST).
export const ERROR_MESSAGES = {
  validation: 'Certains champs sont manquants ou invalides. Corrigez-les puis renvoyez le formulaire.',
  fichiers: 'Le CV et la lettre de motivation doivent être au format PDF, DOC ou DOCX.',
  taille: `Un des fichiers dépasse la taille maximale autorisée (${MAX_UPLOAD_MB} Mo).`,
  quota: 'Vous avez envoyé trop de demandes. Réessayez dans une heure.',
  reseau:
    'Le serveur du laboratoire est injoignable. Vérifiez votre connexion et réessayez dans quelques instants.',
  serveur: "Une erreur est survenue pendant l'envoi. Réessayez plus tard.",
};

// Fallback success messages, used when the server message is missing
// and for the `?envoye=1` / `?avis=envoye` redirects after a native form POST.
export const SUCCESS_MESSAGES = {
  reservation:
    "Votre demande de rendez-vous a bien été envoyée. Le secrétariat vous rappellera pour confirmer la date et l'heure.",
  feedback: "Merci pour votre message, nous l'avons bien reçu.",
  candidature:
    'Merci, votre candidature a bien été reçue. Nous reviendrons vers vous si votre profil correspond à nos besoins.',
};

// Maps an error code read from the URL to a message (legacy `error=files` included).
export function messageForErrorCode(code) {
  if (!code) return null;
  if (code === 'files') return ERROR_MESSAGES.fichiers;
  return ERROR_MESSAGES[code] || ERROR_MESSAGES.serveur;
}
