import './Card.css';

export function Card({
    as: Component = 'div',
    variant = 'default',
    padding = 'md',
    interactive = false,
    className = '',
    children,
    ...rest
}) {
    const classes = [
        'ds-card',
        `ds-card--${variant}`,
        `ds-card--pad-${padding}`,
        interactive && 'ds-card--interactive',
        className
    ]
        .filter(Boolean)
        .join(' ');

    return (
        <Component className={classes} {...rest}>
            {children}
        </Component>
    );
}

export default Card;
