/**
 * Label + control + hint + error message, with the ARIA wiring.
 * `children` is a render function receiving the props to spread on the control:
 *   <FormField id="res-name" label="Nom et prénom" required error={errors.name}>
 *     {(props) => <input {...props} name="name" … />}
 *   </FormField>
 */
export default function FormField({ id, label, hint, error, required = false, children }) {
  const hintId = hint ? `${id}-aide` : null;
  const errorId = error ? `${id}-erreur` : null;
  const describedBy = [hintId, errorId].filter(Boolean).join(' ') || undefined;

  return (
    <div className={error ? 'form-field form-field--invalid' : 'form-field'}>
      <label className="form-field__label" htmlFor={id}>
        {label}
        {required ? (
          <span className="form-field__required" aria-hidden="true">
            {' '}*
          </span>
        ) : (
          <span className="form-field__optional"> (facultatif)</span>
        )}
      </label>
      {hint && (
        <p id={hintId} className="form-field__hint">
          {hint}
        </p>
      )}
      {children({
        id,
        className: 'form-field__control',
        required,
        'aria-invalid': error ? true : undefined,
        'aria-describedby': describedBy,
      })}
      {error && (
        <p id={errorId} className="form-field__error">
          {error}
        </p>
      )}
    </div>
  );
}
