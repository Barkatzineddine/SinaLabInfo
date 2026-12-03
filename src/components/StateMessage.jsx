import Icon from './Icon';

/**
 * Empty / error / information block (publications unavailable, no result…).
 * `tone="error"` renders it as an alert so screen readers announce it.
 */
export default function StateMessage({ tone = 'info', icon, title, children, action }) {
  const isError = tone === 'error';
  return (
    <div className={`state-message state-message--${tone}`} role={isError ? 'alert' : undefined}>
      <span className="state-message__icon">
        <Icon name={icon ?? (isError ? 'alert' : 'info')} size={28} />
      </span>
      <div className="state-message__body">
        {title && <p className="state-message__title">{title}</p>}
        {children && <div className="state-message__text">{children}</div>}
        {action && <div className="state-message__action">{action}</div>}
      </div>
    </div>
  );
}
