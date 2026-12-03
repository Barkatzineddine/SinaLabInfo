import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import ConsentCheckbox from '../components/forms/ConsentCheckbox';
import FormFeedback from '../components/forms/FormFeedback';
import FormField from '../components/forms/FormField';
import PageHeader from '../components/PageHeader';
import PageMeta from '../components/PageMeta';
import { API_URL } from '../config';
import { getAnalyse } from '../content/analyses';
import { getBilan } from '../content/bilans';
import { siteInfo } from '../content/siteInfo';
import Icon from '../components/Icon';
import usePublicForm from '../hooks/usePublicForm';
import '../styles/forms-pages.css';
import { SUCCESS_MESSAGES, messageForErrorCode } from '../lib/messages';
import {
  checkConsent,
  checkDate,
  checkEmail,
  checkLength,
  checkName,
  checkPhone,
  normalisePhone,
  todayIso,
} from '../lib/validation';

const LIEUX = [
  { value: 'laboratoire', label: 'Au laboratoire', hint: 'Avec ou sans rendez-vous', icon: 'building' },
  { value: 'domicile', label: 'À domicile', hint: 'Un préleveur se déplace', icon: 'home' },
];
const LEGACY_LIEUX = { labo: 'laboratoire', domicile: 'domicile' };

const CRENEAUX = [
  { value: 'matin', label: 'Matin (7h30 – 12h30)' },
  { value: 'apres-midi', label: 'Après-midi (13h30 – 16h30)' },
];

// Form values preset from the URL: ?lieu=, ?bilan= (offres page), ?analyse= (catalogue).
function initialValuesFrom(params) {
  const lieu = params.get('lieu') ?? LEGACY_LIEUX[params.get('type')] ?? '';
  const bilan = getBilan(params.get('bilan'));
  const analyse = getAnalyse(params.get('analyse'));

  let analyses = '';
  if (bilan) analyses = `${bilan.nom} : ${bilan.analyses.map((code) => getAnalyse(code)?.nom ?? code).join(', ')}`;
  else if (analyse) analyses = analyse.nom;

  return {
    name: '',
    phone: '',
    email: '',
    lieu: LIEUX.some((l) => l.value === lieu) ? lieu : '',
    adresse: '',
    date: '',
    creneau: '',
    analyses: analyses.slice(0, 500),
    consentement: false,
  };
}

// Result of a native (no-JS) POST: ?envoye=1 or ?erreur=<code>.
function feedbackFrom(params) {
  if (params.get('envoye') === '1') return { status: 'success', message: SUCCESS_MESSAGES.reservation };
  const error = messageForErrorCode(params.get('erreur'));
  return error ? { status: 'error', message: error } : undefined;
}

// Address is required for a home visit only.
function checkAdresse(value) {
  if (!value.trim()) return "Indiquez l'adresse où le préleveur doit se rendre.";
  return checkLength(value, { max: 300, label: 'Adresse' });
}

function validate(values) {
  return {
    name: checkName(values.name),
    phone: checkPhone(values.phone),
    email: checkEmail(values.email, { required: false }),
    lieu: values.lieu ? null : 'Choisissez le lieu du prélèvement.',
    adresse: values.lieu === 'domicile' ? checkAdresse(values.adresse) : null,
    date: checkDate(values.date),
    analyses: checkLength(values.analyses, { max: 500, label: 'Analyses' }),
    consentement: checkConsent(values.consentement),
  };
}

function buildBody(values) {
  const body = new URLSearchParams({
    name: values.name.trim(),
    phone: normalisePhone(values.phone.trim()),
    lieu: values.lieu,
    consentement: 'on',
  });
  if (values.email.trim()) body.set('email', values.email.trim());
  if (values.lieu === 'domicile') body.set('adresse', values.adresse.trim());
  if (values.date) body.set('date', values.date);
  if (values.creneau) body.set('creneau', values.creneau);
  if (values.analyses.trim()) body.set('analyses', values.analyses.trim());
  return body;
}

export default function Reservation() {
  const [params] = useSearchParams();
  // Computed once: later changes of the URL must not reset what the visitor typed.
  const [initialValues] = useState(() => initialValuesFrom(params));
  const [initialFeedback] = useState(() => feedbackFrom(params));
  const minDate = todayIso();

  const { formRef, values, errors, feedback, sending, handleChange, handleSubmit } = usePublicForm({
    path: '/reservation',
    initialValues,
    validate,
    buildBody,
    successMessage: SUCCESS_MESSAGES.reservation,
    initialFeedback,
  });

  return (
    <div className="reservation">
      <PageMeta
        title="Prendre rendez-vous"
        description="Demandez un rendez-vous de prélèvement au laboratoire SinaLab ou à domicile. Le secrétariat vous rappelle pour confirmer."
      />
      <PageHeader
        eyebrow="Réservation"
        title="Prendre rendez-vous"
        intro="Réservez votre créneau de prélèvement au laboratoire ou à domicile. Indiquez vos coordonnées et la date souhaitée : notre secrétariat vous rappelle pour confirmer le rendez-vous et vous rappeler les consignes de préparation."
      />

      <div className="container page-section reservation__layout">
        <form
          ref={formRef}
          className="form card form-card reservation__form"
          action={`${API_URL}/reservation`}
          method="POST"
          noValidate
          onSubmit={handleSubmit}
        >
          <div className="form-card__header">
            <h2 className="form-card__title">Votre demande</h2>
            <p className="form__required-note">Les champs marqués d'un astérisque (*) sont obligatoires.</p>
          </div>

          <FormField id="res-nom" label="Nom et prénom" required error={errors.name}>
            {(props) => (
              <input
                {...props}
                type="text"
                name="name"
                autoComplete="name"
                maxLength={100}
                value={values.name}
                onChange={handleChange}
              />
            )}
          </FormField>

          <FormField
            id="res-telephone"
            label="Téléphone"
            required
            hint="Exemple : 0550 12 34 56 ou +213 550 12 34 56"
            error={errors.phone}
          >
            {(props) => (
              <input
                {...props}
                type="tel"
                name="phone"
                inputMode="tel"
                autoComplete="tel"
                maxLength={25}
                value={values.phone}
                onChange={handleChange}
              />
            )}
          </FormField>

          <FormField id="res-email" label="Adresse e-mail" error={errors.email}>
            {(props) => (
              <input
                {...props}
                type="email"
                name="email"
                autoComplete="email"
                maxLength={254}
                value={values.email}
                onChange={handleChange}
              />
            )}
          </FormField>

          <fieldset
            className={errors.lieu ? 'form-choice form-choice--invalid' : 'form-choice'}
            aria-describedby={errors.lieu ? 'res-lieu-erreur' : undefined}
          >
            <legend className="form-field__label">
              Lieu du prélèvement
              <span className="form-field__required" aria-hidden="true">
                {' '}
                *
              </span>
            </legend>
            <div className="form-choice__options">
              {LIEUX.map((lieu) => (
                <div key={lieu.value} className="form-choice__option">
                  <input
                    id={`res-lieu-${lieu.value}`}
                    className="form-choice__input"
                    type="radio"
                    name="lieu"
                    value={lieu.value}
                    checked={values.lieu === lieu.value}
                    onChange={handleChange}
                    required
                    aria-invalid={errors.lieu ? true : undefined}
                  />
                  <label className="form-choice__label" htmlFor={`res-lieu-${lieu.value}`}>
                    <Icon name={lieu.icon} size={26} />
                    <span className="form-choice__text">
                      {lieu.label}
                      <span className="form-choice__hint">{lieu.hint}</span>
                    </span>
                  </label>
                </div>
              ))}
            </div>
            {errors.lieu && (
              <p id="res-lieu-erreur" className="form-field__error">
                {errors.lieu}
              </p>
            )}
          </fieldset>

          {values.lieu === 'domicile' && (
            <FormField
              id="res-adresse"
              label="Adresse du prélèvement"
              required
              hint="Rue, numéro, étage, commune : tout ce qui aide le préleveur à vous trouver."
              error={errors.adresse}
            >
              {(props) => (
                <textarea
                  {...props}
                  name="adresse"
                  rows={3}
                  maxLength={300}
                  autoComplete="street-address"
                  value={values.adresse}
                  onChange={handleChange}
                />
              )}
            </FormField>
          )}

          <div className="form__row">
            <FormField id="res-date" label="Date souhaitée" error={errors.date}>
              {(props) => (
                <input {...props} type="date" name="date" min={minDate} value={values.date} onChange={handleChange} />
              )}
            </FormField>

            <FormField id="res-creneau" label="Créneau" error={errors.creneau}>
              {(props) => (
                <select {...props} name="creneau" value={values.creneau} onChange={handleChange}>
                  <option value="">Pas de préférence</option>
                  {CRENEAUX.map((creneau) => (
                    <option key={creneau.value} value={creneau.value}>
                      {creneau.label}
                    </option>
                  ))}
                </select>
              )}
            </FormField>
          </div>

          <FormField
            id="res-analyses"
            label="Analyses prescrites ou remarques"
            hint="Recopiez les analyses de votre ordonnance ou précisez votre demande (500 caractères maximum)."
            error={errors.analyses}
          >
            {(props) => (
              <textarea
                {...props}
                name="analyses"
                rows={4}
                maxLength={500}
                value={values.analyses}
                onChange={handleChange}
              />
            )}
          </FormField>

          <ConsentCheckbox
            id="res-consentement"
            checked={values.consentement}
            onChange={handleChange}
            error={errors.consentement}
          >
            J'accepte que mes données soient utilisées par le laboratoire pour traiter ma demande de rendez-vous.
          </ConsentCheckbox>

          <FormFeedback feedback={feedback} />

          <button type="submit" className="btn btn--primary btn--large" disabled={sending}>
            {sending ? 'Envoi…' : 'Envoyer la demande'}
          </button>
        </form>

        <aside className="reservation__aside" aria-labelledby="reservation-infos">
          <div className="card card--tint">
            <h2 id="reservation-infos" className="reservation__aside-title">
              <Icon name="info" size={22} />À savoir
            </h2>
            <ul className="reservation__tips">
              <li>
                <Icon name="fileText" size={20} />
                <span>Apportez votre ordonnance, une pièce d'identité et votre carte Chifa.</span>
              </li>
              <li>
                <Icon name="droplet" size={20} />
                <span>{siteInfo.fastingNote} Vérifiez dans le catalogue si votre analyse demande d'être à jeun.</span>
              </li>
              <li>
                <Icon name="clock" size={20} />
                <span>{siteInfo.hoursSummary}</span>
              </li>
              <li>
                <Icon name="building" size={20} />
                <span>Vous pouvez aussi venir sans rendez-vous aux heures d'ouverture.</span>
              </li>
            </ul>
            <div className="reservation__links">
              <Link className="text-link" to="/catalogue">
                Consulter le catalogue des analyses
                <Icon name="arrowRight" size={18} />
              </Link>
              <Link className="text-link" to="/faq">
                Questions fréquentes
                <Icon name="arrowRight" size={18} />
              </Link>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
