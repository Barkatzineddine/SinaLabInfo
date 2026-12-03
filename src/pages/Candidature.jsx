import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import ConsentCheckbox from '../components/forms/ConsentCheckbox';
import FormFeedback from '../components/forms/FormFeedback';
import FormField from '../components/forms/FormField';
import PageHeader from '../components/PageHeader';
import PageMeta from '../components/PageMeta';
import { API_URL, MAX_UPLOAD_MB } from '../config';
import { CANDIDATURE_SPONTANEE, getOffre, offresEmploi } from '../content/offres-emploi';
import usePublicForm from '../hooks/usePublicForm';
import '../styles/forms-pages.css';
import { SUCCESS_MESSAGES, messageForErrorCode } from '../lib/messages';
import { ACCEPTED_FILE_TYPES, checkConsent, checkEmail, checkFile, checkLength, checkName } from '../lib/validation';

// The "poste" field carries the job title (what the lab reads in the back office).
const POSTES = [...offresEmploi.map((offre) => offre.poste), CANDIDATURE_SPONTANEE];

function posteFromParam(value) {
  if (value === 'spontanee') return CANDIDATURE_SPONTANEE;
  return getOffre(value)?.poste ?? '';
}

// Result of a native (no-JS) POST: ?envoye=1 or ?erreur=<code> (legacy: ?error=files).
function feedbackFrom(params) {
  if (params.get('envoye') === '1') return { status: 'success', message: SUCCESS_MESSAGES.candidature };
  const error = messageForErrorCode(params.get('erreur') ?? params.get('error'));
  return error ? { status: 'error', message: error } : undefined;
}

function validate(values) {
  return {
    name: checkName(values.name),
    email: checkEmail(values.email, { required: true }),
    poste: checkLength(values.poste, { min: 2, max: 100, required: true, label: 'Poste visé' }),
    cv: checkFile(values.cv, 'CV'),
    ldm: checkFile(values.ldm, 'lettre de motivation'),
    consentement: checkConsent(values.consentement),
  };
}

function buildBody(values) {
  const body = new FormData();
  body.set('name', values.name.trim());
  body.set('email', values.email.trim());
  body.set('poste', values.poste);
  body.set('cv', values.cv);
  body.set('ldm', values.ldm);
  body.set('consentement', 'on');
  return body;
}

export default function Candidature() {
  const [params] = useSearchParams();
  const [initialValues] = useState(() => ({
    name: '',
    email: '',
    poste: posteFromParam(params.get('poste')),
    cv: null,
    ldm: null,
    consentement: false,
  }));
  const [initialFeedback] = useState(() => feedbackFrom(params));

  const { formRef, values, errors, feedback, sending, handleChange, handleSubmit } = usePublicForm({
    path: '/recrutement',
    initialValues,
    validate,
    buildBody,
    successMessage: SUCCESS_MESSAGES.candidature,
    initialFeedback,
  });

  const fileHint = `PDF, DOC ou DOCX, ${MAX_UPLOAD_MB} Mo maximum.`;

  return (
    <div className="candidature">
      <PageMeta
        title="Déposer une candidature"
        description="Envoyez votre CV et votre lettre de motivation au laboratoire SinaLab."
      />
      <PageHeader
        eyebrow="Recrutement"
        title="Déposer une candidature"
        intro="Joignez votre CV et votre lettre de motivation : nous étudions chaque candidature et revenons vers vous si votre profil correspond à nos besoins."
      />

      <div className="container page-section">
        <form
          ref={formRef}
          className="form card form-card candidature__form"
          action={`${API_URL}/recrutement`}
          method="POST"
          encType="multipart/form-data"
          noValidate
          onSubmit={handleSubmit}
        >
          <div className="form-card__header">
            <h2 className="form-card__title">Votre candidature</h2>
            <p className="form__required-note">Les champs marqués d'un astérisque (*) sont obligatoires.</p>
          </div>

          <FormField id="cand-nom" label="Nom et prénom" required error={errors.name}>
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

          <FormField id="cand-email" label="Adresse e-mail" required error={errors.email}>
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

          <FormField id="cand-poste" label="Poste visé" required error={errors.poste}>
            {(props) => (
              <select {...props} name="poste" value={values.poste} onChange={handleChange}>
                <option value="">Choisissez un poste</option>
                {POSTES.map((poste) => (
                  <option key={poste} value={poste}>
                    {poste}
                  </option>
                ))}
              </select>
            )}
          </FormField>

          <div className="form__row">
            <FormField id="cand-cv" label="CV" required hint={fileHint} error={errors.cv}>
              {(props) => (
                <input {...props} type="file" name="cv" accept={ACCEPTED_FILE_TYPES} onChange={handleChange} />
              )}
            </FormField>

            <FormField id="cand-ldm" label="Lettre de motivation" required hint={fileHint} error={errors.ldm}>
              {(props) => (
                <input {...props} type="file" name="ldm" accept={ACCEPTED_FILE_TYPES} onChange={handleChange} />
              )}
            </FormField>
          </div>

          <ConsentCheckbox
            id="cand-consentement"
            checked={values.consentement}
            onChange={handleChange}
            error={errors.consentement}
          >
            J'accepte que mes données soient conservées 12 mois au plus pour le traitement de ma candidature.
          </ConsentCheckbox>

          <FormFeedback feedback={feedback} />

          <div className="form__actions">
            <button type="submit" className="btn btn--primary" disabled={sending}>
              {sending ? 'Envoi…' : 'Envoyer ma candidature'}
            </button>
            <Link className="btn btn--secondary" to="/recrutement">
              Voir les offres d'emploi
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}
