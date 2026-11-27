function Field({
  tone = 'warm',
  label,
  icon,
  showToggle,
  visible,
  onToggle,
  labelClassName = '',
  groupClassName = '',
  ...props
}) {
  const inputTheme = tone === 'blue' ? 'auth-input-blue' : 'auth-input-warm';

  return (
    <div className="d-flex flex-column gap-1">
      <label htmlFor={props.id} className={`form-label mb-0 fw-medium small ${labelClassName}`}>
        {label}
      </label>

      <div className={`input-group overflow-hidden rounded-3 ${inputTheme} ${groupClassName}`}>
        <span className="input-group-text border-0 bg-transparent px-3">
          <i className={`bi ${icon}`} aria-hidden="true" />
        </span>

        <input
          {...props}
          required
          className="form-control border-0 bg-transparent text-white shadow-none"
        />

        {showToggle && (
          <button
            type="button"
            onClick={onToggle}
            aria-label={`${visible ? 'Hide' : 'Show'} ${label.toLowerCase()}`}
            className="btn border-0 bg-transparent px-3 text-light"
          >
            <i className={`bi ${visible ? 'bi-eye-slash' : 'bi-eye'}`} aria-hidden="true" />
          </button>
        )}
      </div>
    </div>
  );
}

export default Field;