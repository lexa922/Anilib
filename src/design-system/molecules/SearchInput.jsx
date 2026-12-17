import { useRef } from 'react';
import { Input } from '../atoms/Input.jsx';
import { Spinner } from '../atoms/Spinner.jsx';
import { Button } from '../atoms/Button.jsx';
import './SearchInput.css';

export function SearchInput({
    value = '',
    onChange,
    loading = false,
    placeholder = 'Пошук...',
    ariaLabel = 'Пошук',
    size = 'sm',
    className = ''
}) {
    const inputRef = useRef(null);

    const handleClear = () => {
        onChange?.('');
        inputRef.current?.focus();
    };

    const startAdornment = loading ? (
        <Spinner size="xs" variant="primary" decorative />
    ) : (
        <span className="ds-search-icon" aria-hidden="true">🔍</span>
    );

    const endAdornment = value ? (
        <Button
            variant="ghost"
            size="sm"
            iconOnly
            className="ds-search-clear-btn"
            onClick={handleClear}
            aria-label="Очистити пошук"
        >
            ✕
        </Button>
    ) : null;

    return (
        <search className={`ds-search-input ${className}`.trim()}>
            <Input
                ref={inputRef}
                type="search"
                size={size}
                value={value}
                onChange={(e) => onChange?.(e.target.value)}
                placeholder={placeholder}
                aria-label={ariaLabel}
                autoCorrect="off"
                autoCapitalize="none"
                spellCheck={false}
                startAdornment={startAdornment}
                endAdornment={endAdornment}
            />
        </search>
    );
}

export default SearchInput;
