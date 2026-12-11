import './Chip.css';

export function Chip({
    selected = false,
    size = 'sm',
    disabled = false,
    showCheck = false,
    className = '',
    children,
    ...rest
}) {
    const classes = [
        'ds-chip',
        `ds-chip--${size}`,
        selected && 'ds-chip--selected',
        className
    ]
        .filter(Boolean)
        .join(' ');

    return (
        <button
            type="button"
            className={classes}
            aria-pressed={selected}
            disabled={disabled}
            {...rest}
        >
            {selected && showCheck && (
                <span className="ds-chip-check" aria-hidden="true">✓</span>
            )}
            {children}
        </button>
    );
}

export default Chip;
