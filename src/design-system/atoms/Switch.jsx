import './Switch.css';

export function Switch({
    checked = false,
    onChange,
    label,
    startIcon = null,
    size = 'md',
    disabled = false,
    title,
    className = '',
    ...rest
}) {
    const classes = [
        'ds-switch',
        `ds-switch--${size}`,
        disabled && 'ds-switch--disabled',
        className
    ]
        .filter(Boolean)
        .join(' ');

    return (
        <label className={classes} title={title}>
            {startIcon && (
                <span className="ds-switch-icon" aria-hidden="true">
                    {startIcon}
                </span>
            )}
            <input
                type="checkbox"
                role="switch"
                className="ds-switch-input"
                checked={checked}
                disabled={disabled}
                onChange={(e) => onChange?.(e.target.checked, e)}
                {...rest}
            />
            {label && <span className="ds-switch-label">{label}</span>}
        </label>
    );
}

export default Switch;
