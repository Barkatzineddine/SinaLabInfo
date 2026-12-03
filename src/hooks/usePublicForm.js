import { useRef, useState } from 'react';
import { submitPublicForm } from '../lib/api';
import { ERROR_MESSAGES } from '../lib/messages';
import { compactErrors } from '../lib/validation';

// Server field names that differ from the form field names (legacy contract).
const FIELD_ALIASES = { profession: 'poste' };

function readInputValue({ type, value, checked, files }) {
  if (type === 'checkbox') return checked;
  if (type === 'file') return files?.[0] ?? null;
  return value;
}

/**
 * State and handlers shared by the three public forms.
 *
 * @param {object} options
 * @param {string} options.path back-office endpoint, e.g. '/reservation'
 * @param {object} options.initialValues
 * @param {(values: object) => object} options.validate returns { field: message|null }
 * @param {(values: object) => URLSearchParams|FormData} options.buildBody
 * @param {string} options.successMessage fallback if the server sends no message
 * @param {{status: string, message: string}} [options.initialFeedback] e.g. from ?envoye=1
 */
export default function usePublicForm({
  path,
  initialValues,
  validate,
  buildBody,
  successMessage,
  initialFeedback,
}) {
  const formRef = useRef(null);
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  // status: 'idle' | 'sending' | 'success' | 'error'
  const [feedback, setFeedback] = useState(initialFeedback ?? { status: 'idle', message: '' });

  function setValue(name, value) {
    setValues((current) => ({ ...current, [name]: value }));
    // Clear the error of a field as soon as the visitor edits it.
    setErrors((current) => {
      if (!current[name]) return current;
      const next = { ...current };
      delete next[name];
      return next;
    });
  }

  function handleChange(event) {
    setValue(event.target.name, readInputValue(event.target));
  }

  // Moves the focus to the first invalid field, in the order of the form.
  function focusFirstInvalid(fieldErrors) {
    const form = formRef.current;
    if (!form) return;
    const first = Array.from(form.elements).find((el) => el.name && fieldErrors[el.name]);
    first?.focus();
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (feedback.status === 'sending') return;

    const clientErrors = compactErrors(validate(values));
    if (Object.keys(clientErrors).length > 0) {
      setErrors(clientErrors);
      setFeedback({ status: 'error', message: ERROR_MESSAGES.validation });
      focusFirstInvalid(clientErrors);
      return;
    }

    setErrors({});
    setFeedback({ status: 'sending', message: '' });
    const result = await submitPublicForm(path, buildBody(values), successMessage);

    if (result.ok) {
      setValues(initialValues);
      formRef.current?.reset(); // clears uncontrolled file inputs
      setFeedback({ status: 'success', message: result.message });
      return;
    }

    const serverErrors = {};
    for (const [field, message] of Object.entries(result.fields ?? {})) {
      serverErrors[FIELD_ALIASES[field] ?? field] = message;
    }
    setErrors(serverErrors);
    setFeedback({ status: 'error', message: result.message });
    focusFirstInvalid(serverErrors);
  }

  return {
    formRef,
    values,
    errors,
    feedback,
    sending: feedback.status === 'sending',
    setValue,
    handleChange,
    handleSubmit,
  };
}
