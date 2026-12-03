import Icon from '../Icon';

/**
 * Result of a form submission. The role="status" region is always rendered so that
 * screen readers announce the success message when it appears; errors use role="alert".
 */
export default function FormFeedback({ feedback }) {
  const { status, message } = feedback;
  return (
    <>
      <div role="status" className="form-feedback-region">
        {status === 'sending' && (
          <p className="form-feedback form-feedback--info">
            <Icon name="clock" size={20} />
            <span>Envoi en cours…</span>
          </p>
        )}
        {status === 'success' && (
          <p className="form-feedback form-feedback--success">
            <Icon name="checkCircle" size={20} />
            <span>{message}</span>
          </p>
        )}
      </div>
      {status === 'error' && (
        <p role="alert" className="form-feedback form-feedback--error">
          <Icon name="alert" size={20} />
          <span>{message}</span>
        </p>
      )}
    </>
  );
}
