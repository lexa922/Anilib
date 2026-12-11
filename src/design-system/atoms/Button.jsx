import { Spinner } from './Spinner.jsx';
import './Button.css';

export function Button({
    variant = 'secondary',
    size = 'md',
    fullWidth = false,
    loading = false,
    active = false,
    iconOnly = false,
    disabled = false,
    as: Component = 'button',
    type = 'button',
    className = '',
    children,
    ...rest
}) {
    const isNativeButton = Component === 'button';
    const isDisabled = disabled || loading;

    const classes = [
        'ds-button',
        `ds-button--${variant}`,
        `ds-button--${size}`,
        fullWidth && 'ds-button--full',
        active && 'ds-button--active',
        iconOnly && 'ds-button--icon-only',
        loading && 'ds-button--loading',
        className
    ]
        .filter(Boolean)
        .join(' ');

    const spinnerVariant = variant === 'primary' || variant === 'danger' ? 'inverse' : 'primary';

    return (
        <Component
            className={classes}
            type={isNativeButton ? type : undefined}
            disabled={isNativeButton ? isDisabled : undefined}
            aria-disabled={!isNativeButton && isDisabled ? true : undefined}
            aria-busy={loading || undefined}
            {...rest}
        >
            {loading && <Spinner size="xs" variant={spinnerVariant} decorative />}
            {children}
        </Component>
    );
}

export default Button;
