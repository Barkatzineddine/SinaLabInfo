import { Link } from 'react-router-dom';

// Mandatory consent checkbox (field "consentement", sent as "on").
export default function ConsentCheckbox({ id, checked, onChange, error, children }) {
  const errorId = `${id}-erreur`;
  return (
    <div className={error ? 'form-check form-check--invalid' : 'form-check'}>
      <input
        id={id}
        className="form-check__input"
        type="checkbox"
        name="consentement"
        checked={checked}
        onChange={onChange}
        required
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
      />
      <label className="form-check__label" htmlFor={id}>
        {children}{' '}
        <span className="form-field__required" aria-hidden="true">
          *
        </span>{' '}
        {/* New tab: leaving the page would lose what was typed and the selected files. */}
        <Link to="/confidentialite" target="_blank" rel="noopener">
          En savoir plus sur vos données<span className="visually-hidden"> (nouvel onglet)</span>
        </Link>
      </label>
      {error && (
        <p id={errorId} className="form-field__error">
          {error}
        </p>
      )}
    </div>
  );
}
