import { useId } from 'react';
import { Card } from '../atoms/Card.jsx';
import { Button } from '../atoms/Button.jsx';
import { Select } from '../atoms/Select.jsx';
import { Input } from '../atoms/Input.jsx';
import { Chip } from '../atoms/Chip.jsx';
import { FormField } from '../molecules/FormField.jsx';
import './FilterSidebar.css';

export function FilterSidebar({
    title = 'Фільтрація',
    statusLabel = 'Статус:',
    status = 'all',
    statusOptions = [],
    onStatusChange,
    rangeLabel = 'Діапазон:',
    rangeFrom = '',
    rangeTo = '',
    rangeFromPlaceholder = 'Від',
    rangeToPlaceholder = 'До',
    rangeFromAriaLabel = 'Значення від',
    rangeToAriaLabel = 'Значення до',
    rangeError = null,
    onRangeFromChange,
    onRangeToChange,
    tagsLabel = 'Категорії',
    tags = [],
    selectedTags = [],
    onToggleTag,
    onClearTags,
    hasActiveFilters = false,
    onReset,
    disabled = false,
    className = ''
}) {
    const statusSelectId = useId();
    const rangeErrorId = useId();

    const isFromError = Boolean(rangeError && (rangeError.field === 'from' || rangeError.field === 'both'));
    const isToError = Boolean(rangeError && (rangeError.field === 'to' || rangeError.field === 'both'));

    return (
        <aside className={`ds-filter-sidebar ${className}`.trim()}>
            <Card as="section" variant="surface" padding="md" className="ds-filter-card">
                <form className="ds-filter-form" onSubmit={(e) => e.preventDefault()} noValidate>
                    <div className="ds-filter-header">
                        <h3 className="ds-filter-title">{title}</h3>
                        {hasActiveFilters && onReset && (
                            <Button
                                variant="ghost"
                                size="sm"
                                className="ds-filter-quick-reset"
                                onClick={onReset}
                                disabled={disabled}
                                title="Скинути до початкових значень"
                            >
                                Скинути ✕
                            </Button>
                        )}
                    </div>

                    {statusOptions.length > 0 && (
                        <FormField label={statusLabel} htmlFor={statusSelectId}>
                            <Select
                                id={statusSelectId}
                                options={statusOptions}
                                value={status}
                                onChange={(e) => onStatusChange?.(e.target.value)}
                                disabled={disabled}
                            />
                        </FormField>
                    )}

                    {(onRangeFromChange || onRangeToChange) && (
                        <FormField
                            label={rangeLabel}
                            error={rangeError?.message}
                            errorId={rangeError ? rangeErrorId : undefined}
                        >
                            <div className="ds-filter-range-row">
                                <Input
                                    type="number"
                                    size="md"
                                    placeholder={rangeFromPlaceholder}
                                    value={rangeFrom}
                                    invalid={isFromError}
                                    aria-label={rangeFromAriaLabel}
                                    aria-describedby={isFromError ? rangeErrorId : undefined}
                                    onChange={(e) => onRangeFromChange?.(e.target.value)}
                                    disabled={disabled}
                                />
                                <span className="ds-filter-range-sep" aria-hidden="true">—</span>
                                <Input
                                    type="number"
                                    size="md"
                                    placeholder={rangeToPlaceholder}
                                    value={rangeTo}
                                    invalid={isToError}
                                    aria-label={rangeToAriaLabel}
                                    aria-describedby={isToError ? rangeErrorId : undefined}
                                    onChange={(e) => onRangeToChange?.(e.target.value)}
                                    disabled={disabled}
                                />
                            </div>
                        </FormField>
                    )}

                    {tags.length > 0 && (
                        <FormField
                            label={`${tagsLabel}${selectedTags.length > 0 ? ` (${selectedTags.length})` : ''}:`}
                            headerAction={
                                selectedTags.length > 0 && onClearTags ? (
                                    <Button
                                        variant="ghost"
                                        size="sm"
                                        className="ds-filter-clear-tags"
                                        onClick={onClearTags}
                                        disabled={disabled}
                                    >
                                        очистити
                                    </Button>
                                ) : null
                            }
                        >
                            <div className="ds-filter-tags-box" role="group" aria-label={tagsLabel}>
                                {tags.map((tag) => {
                                    const isSelected = selectedTags.includes(tag);
                                    return (
                                        <Chip
                                            key={tag}
                                            selected={isSelected}
                                            showCheck
                                            size="sm"
                                            onClick={() => onToggleTag?.(tag)}
                                            disabled={disabled}
                                        >
                                            {tag}
                                        </Chip>
                                    );
                                })}
                            </div>
                        </FormField>
                    )}

                    {onReset && (
                        <div className="ds-filter-actions">
                            <Button
                                variant="danger-outline"
                                size="md"
                                fullWidth
                                onClick={onReset}
                                disabled={disabled || !hasActiveFilters}
                            >
                                Скинути фільтри
                            </Button>
                        </div>
                    )}
                </form>
            </Card>
        </aside>
    );
}

export default FilterSidebar;
