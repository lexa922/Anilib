import './Badge.css';

export function Badge({
    variant = 'neutral',
    size = 'md',
    pill = false,
    dot = false,
    className = '',
    children,
    ...rest
}) {
    const classes = [
        'ds-badge',
        `ds-badge--${variant}`,
        `ds-badge--${size}`,
        pill && 'ds-badge--pill',
        className
    ]
        .filter(Boolean)
        .join(' ');

    return (
        <span className={classes} {...rest}>
            {dot && <span className="ds-badge-dot" aria-hidden="true" />}
            {children}
        </span>
    );
}

export default Badge;
