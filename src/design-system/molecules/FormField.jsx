import './FormField.css';

export function FormField({
    label,
    htmlFor,
    required = false,
    headerAction = null,
    hint,
    error,
    hintId,
    errorId,
    className = '',
    children
}) {
    return (
        <div className={`ds-form-field ${className}`.trim()}>
            {(label || headerAction) && (
                <div className="ds-form-field-header">
                    {label && (
                        htmlFor ? (
                            <label htmlFor={htmlFor} className="ds-form-field-label">
                                {label}
                                {required && (
                                    <span className="ds-form-field-required" aria-hidden="true"> *</span>
                                )}
                            </label>
                        ) : (
                            <span className="ds-form-field-label">
                                {label}
                                {required && (
                                    <span className="ds-form-field-required" aria-hidden="true"> *</span>
                                )}
                            </span>
                        )
                    )}
                    {headerAction && (
                        <div className="ds-form-field-action">{headerAction}</div>
                    )}
                </div>
            )}

            {children}

            {hint && !error && (
                <p id={hintId} className="ds-form-field-hint">
                    {hint}
                </p>
            )}

            {error && (
                <div id={errorId} className="ds-form-field-error" role="alert">
                    <span className="ds-form-field-error-icon" aria-hidden="true">⚠</span>
                    <span>{error}</span>
                </div>
            )}
        </div>
    );
}

export default FormField;
