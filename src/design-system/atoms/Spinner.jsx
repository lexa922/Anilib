import './Spinner.css';

export function Spinner({
    size = 'md',
    variant = 'primary',
    label = 'Завантаження...',
    decorative = false,
    className = ''
}) {
    const classes = [
        'ds-spinner',
        `ds-spinner--${size}`,
        `ds-spinner--${variant}`,
        className
    ]
        .filter(Boolean)
        .join(' ');

    if (decorative) {
        return <span className={classes} aria-hidden="true" />;
    }

    return (
        <span className="ds-spinner-wrap" role="status" aria-live="polite">
            <span className={classes} aria-hidden="true" />
            <span className="ds-visually-hidden">{label}</span>
        </span>
    );
}

export default Spinner;
