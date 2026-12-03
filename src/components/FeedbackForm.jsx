import { useLocation } from 'react-router-dom';
import { API_URL } from '../config';
import { siteInfo } from '../content/siteInfo';
import usePublicForm from '../hooks/usePublicForm';
import { SUCCESS_MESSAGES, messageForErrorCode } from '../lib/messages';
import { checkConsent, checkEmail, checkLength, checkName } from '../lib/validation';
import ConsentCheckbox from './forms/ConsentCheckbox';
import FormFeedback from './forms/FormFeedback';
import FormField from './forms/FormField';
import Icon from './Icon';

const INITIAL_VALUES = { name: '', email: '', message: '', consentement: false };

function validate(values) {
  return {
    name: checkName(values.name),
    email: checkEmail(values.email, { required: true }),
    message: checkLength(values.message, { min: 2, max: 2000, required: true, label: 'Message' }),
    consentement: checkConsent(values.consentement),
  };
}

function buildBody(values) {
  return new URLSearchParams({
    name: values.name.trim(),
    email: values.email.trim(),
    message: values.message.trim(),
    consentement: 'on',
  });
}

// Result of a native (no-JS) POST: the back office redirects to /?avis=envoye#contact
// or /?erreur=<code>#contact.
function feedbackFromUrl({ pathname, search }) {
  if (pathname !== '/') return undefined;
  const params = new URLSearchParams(search);
  if (params.get('avis') === 'envoye') {
    return { status: 'success', message: SUCCESS_MESSAGES.feedback };
  }
  const error = messageForErrorCode(params.get('erreur'));
  return error ? { status: 'error', message: error } : undefined;
}

// "Donnez-nous votre avis" form shown in the footer (POST /feedBack).
export default function FeedbackForm() {
  const location = useLocation();
  const { formRef, values, errors, feedback, sending, handleChange, handleSubmit } = usePublicForm({
    path: '/feedBack',
    initialValues: INITIAL_VALUES,
    validate,
    buildBody,
    successMessage: SUCCESS_MESSAGES.feedback,
    initialFeedback: feedbackFromUrl(location),
  });

  return (
    <section id="contact" className="feedback" aria-labelledby="feedback-title">
      <div className="container feedback__inner">
        <div className="feedback__intro-col">
          <p className="eyebrow">Contact</p>
          <h2 id="feedback-title" className="feedback__title">
            Donnez-nous votre avis
          </h2>
          <p className="feedback__intro">
            Une question, une remarque sur votre accueil ? Écrivez-nous, nous vous répondrons par e-mail.
          </p>
          <ul className="feedback__contact">
            <li>
              <Icon name="mail" size={20} />
              <a href={`mailto:${siteInfo.contact.email}`}>{siteInfo.contact.email}</a>
            </li>
            <li>
              <Icon name="phone" size={20} />
              <span>{siteInfo.contact.phone}</span>
            </li>
          </ul>
        </div>
        <form
          ref={formRef}
          className="form card feedback__form"
          action={`${API_URL}/feedBack`}
          method="POST"
          noValidate
          onSubmit={handleSubmit}
        >
          <FormField id="avis-nom" label="Nom et prénom" required error={errors.name}>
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
          <FormField id="avis-email" label="Adresse e-mail" required error={errors.email}>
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
          <FormField id="avis-message" label="Votre message" required error={errors.message}>
            {(props) => (
              <textarea
                {...props}
                name="message"
                rows={4}
                maxLength={2000}
                value={values.message}
                onChange={handleChange}
              />
            )}
          </FormField>
          <ConsentCheckbox
            id="avis-consentement"
            checked={values.consentement}
            onChange={handleChange}
            error={errors.consentement}
          >
            J'accepte que mes données soient utilisées pour répondre à mon message.
          </ConsentCheckbox>
          <FormFeedback feedback={feedback} />
          <button type="submit" className="btn btn--primary btn--block" disabled={sending}>
            {sending ? 'Envoi…' : 'Envoyer le message'}
          </button>
        </form>
      </div>
    </section>
  );
}
