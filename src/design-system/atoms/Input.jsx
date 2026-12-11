import './Input.css';

export function Input({
    size = 'md',
    invalid = false,
    fullWidth = true,
    multiline = false,
    startAdornment = null,
    endAdornment = null,
    className = '',
    inputClassName = '',
    ref,
    ...rest
}) {
    const wrapperClasses = [
        'ds-input-wrap',
        `ds-input-wrap--${size}`,
        fullWidth && 'ds-input-wrap--full',
        invalid && 'ds-input-wrap--invalid',
        multiline && 'ds-input-wrap--multiline',
        Boolean(startAdornment) && 'ds-input-wrap--has-start',
        Boolean(endAdornment) && 'ds-input-wrap--has-end',
        className
    ]
        .filter(Boolean)
        .join(' ');

    const Control = multiline ? 'textarea' : 'input';

    return (
        <div className={wrapperClasses}>
            {startAdornment && (
                <span className="ds-input-adornment ds-input-adornment--start">
                    {startAdornment}
                </span>
            )}

            <Control
                ref={ref}
                className={`ds-input ${inputClassName}`.trim()}
                aria-invalid={invalid || undefined}
                {...rest}
            />

            {endAdornment && (
                <span className="ds-input-adornment ds-input-adornment--end">
                    {endAdornment}
                </span>
            )}
        </div>
    );
}

export default Input;
