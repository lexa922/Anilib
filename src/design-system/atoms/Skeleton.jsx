import './Skeleton.css';

export function Skeleton({
    variant = 'rect',
    width,
    height,
    radius,
    className = '',
    style,
    ...rest
}) {
    const classes = [
        'ds-skeleton',
        `ds-skeleton--${variant}`,
        radius && `ds-skeleton--radius-${radius}`,
        className
    ]
        .filter(Boolean)
        .join(' ');

    const mergedStyle = {
        ...(width !== undefined ? { width } : null),
        ...(height !== undefined ? { height } : null),
        ...style
    };

    return (
        <span
            className={classes}
            style={Object.keys(mergedStyle).length > 0 ? mergedStyle : undefined}
            aria-hidden="true"
            {...rest}
        />
    );
}

export default Skeleton;
