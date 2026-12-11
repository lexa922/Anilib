import './Select.css';

export function Select({
    options = [],
    size = 'md',
    invalid = false,
    fullWidth = true,
    placeholder,
    className = '',
    children,
    ...rest
}) {
    const classes = [
        'ds-select',
        `ds-select--${size}`,
        fullWidth && 'ds-select--full',
        invalid && 'ds-select--invalid',
        className
    ]
        .filter(Boolean)
        .join(' ');

    return (
        <select
            className={classes}
            aria-invalid={invalid || undefined}
            {...rest}
        >
            {placeholder && (
                <option value="" disabled>
                    {placeholder}
                </option>
            )}
            {options.length > 0
                ? options.map((option) => (
                    <option
                        key={option.value}
                        value={option.value}
                        disabled={option.disabled}
                    >
                        {option.label}
                    </option>
                ))
                : children}
        </select>
    );
}

export default Select;
