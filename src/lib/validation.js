import { MAX_UPLOAD_BYTES, MAX_UPLOAD_MB } from '../config';

// Client-side checks mirroring the back-office rules of the public form contract.
// The server stays the authority: these only give faster, friendlier feedback.

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^\+?[0-9]{4,15}$/;
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const ALLOWED_EXTENSIONS = ['pdf', 'doc', 'docx'];

export const ACCEPTED_FILE_TYPES = '.pdf,.doc,.docx';

export function isEmail(value) {
  return EMAIL_RE.test(value.trim());
}

// Removes spaces, dots and dashes, as the back office does before validating.
export function normalisePhone(value) {
  return value.replace(/[\s.-]/g, '');
}

// Today's date in the visitor's time zone, as YYYY-MM-DD (value format of <input type="date">).
export function todayIso() {
  const now = new Date();
  const local = new Date(now.getTime() - now.getTimezoneOffset() * 60_000);
  return local.toISOString().slice(0, 10);
}

export function checkName(value) {
  const length = value.trim().length;
  if (length === 0) return 'Indiquez votre nom et votre prénom.';
  if (length < 2 || length > 100) return 'Le nom doit contenir entre 2 et 100 caractères.';
  return null;
}

export function checkEmail(value, { required }) {
  if (!value.trim()) return required ? 'Indiquez votre adresse e-mail.' : null;
  if (!isEmail(value)) return 'Adresse e-mail invalide (exemple : nom@domaine.com).';
  return null;
}

export function checkPhone(value) {
  if (!value.trim()) return 'Indiquez un numéro de téléphone.';
  if (!PHONE_RE.test(normalisePhone(value))) {
    return 'Numéro invalide : utilisez uniquement des chiffres, éventuellement précédés de « + » (exemple : 0550 12 34 56).';
  }
  return null;
}

export function checkDate(value) {
  if (!value) return null;
  if (!DATE_RE.test(value)) return 'Date invalide.';
  if (value < todayIso()) return "Choisissez aujourd'hui ou une date à venir.";
  return null;
}

export function checkLength(value, { min = 0, max, required, label }) {
  const length = value.trim().length;
  if (length === 0) return required ? `Ce champ est obligatoire : ${label}.` : null;
  if (length < min) return `${label} : ${min} caractères minimum.`;
  if (max && length > max) return `${label} : ${max} caractères maximum.`;
  return null;
}

export function checkConsent(checked) {
  return checked ? null : 'Vous devez accepter le traitement de vos données pour envoyer ce formulaire.';
}

export function checkFile(file, label) {
  if (!file) return `Joignez votre ${label}.`;
  const extension = file.name.split('.').pop().toLowerCase();
  if (!ALLOWED_EXTENSIONS.includes(extension)) {
    return `Votre ${label} doit être au format PDF, DOC ou DOCX.`;
  }
  if (file.size > MAX_UPLOAD_BYTES) {
    return `Votre ${label} dépasse la taille maximale de ${MAX_UPLOAD_MB} Mo.`;
  }
  return null;
}

// Keeps only the fields that have an error message.
export function compactErrors(errors) {
  return Object.fromEntries(Object.entries(errors).filter(([, message]) => message));
}
