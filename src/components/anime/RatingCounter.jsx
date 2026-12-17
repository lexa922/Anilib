import { useState } from 'react';
import { Button, Badge } from '../../design-system/index.js';
import './RatingCounter.css';

function RatingCounter({
    value = 0,
    onChange,
    onSave,
    showSubmitButton = false,
    showLabel = false
}) {
    const [prevValue, setPrevValue] = useState(value);
    const [draftValue, setDraftValue] = useState(value);
    const [justSaved, setJustSaved] = useState(false);

    if (prevValue !== value) {
        setPrevValue(value);
        setDraftValue(value);
        setJustSaved(false);
    }

    const hasChanged = draftValue !== value;

    function updateValue(newVal) {
        setDraftValue(newVal);
        setJustSaved(false);
        if (onChange) {
            onChange(newVal);
        }
        if (!showSubmitButton && onSave) {
            onSave(newVal);
        }
    }

    function handlePositiveRatingChange() {
        if (draftValue < 10) {
            updateValue(draftValue + 1);
        }
    }

    function handleNegativeRatingChange() {
        if (draftValue > 0) {
            updateValue(draftValue - 1);
        }
    }

    function handleReset() {
        updateValue(0);
    }

    function handleConfirm() {
        if (onSave) {
            onSave(draftValue);
        } else if (onChange) {
            onChange(draftValue);
        }
        setJustSaved(true);
    }

    return (
        <div className="Anime-rating-widget">
            <div className="Anime-rating">
                {showLabel && <span className="Anime-rating-label">Оцінка:</span>}

                <Badge variant={draftValue > 0 ? 'warning' : 'neutral'} size="md" className="Anime-rating-score-badge">
                    ★ {draftValue > 0 ? `${draftValue}/10` : '—'}
                </Badge>

                <div className="Anime-rating-controls">
                    <Button
                        variant="outline"
                        size="sm"
                        iconOnly
                        className="Rating-step-btn"
                        onClick={handleNegativeRatingChange}
                        disabled={draftValue <= 0}
                        title="Зменшити оцінку"
                        aria-label="Зменшити оцінку"
                    >
                        −
                    </Button>
                    <Button
                        variant="outline"
                        size="sm"
                        iconOnly
                        className="Rating-step-btn"
                        onClick={handlePositiveRatingChange}
                        disabled={draftValue >= 10}
                        title="Збільшити оцінку"
                        aria-label="Збільшити оцінку"
                    >
                        +
                    </Button>
                    <Button
                        variant="ghost"
                        size="sm"
                        className="Rating-reset-btn"
                        onClick={handleReset}
                        disabled={draftValue === 0}
                        title="Скинути оцінку на 0"
                    >
                        Скинути
                    </Button>
                </div>
            </div>

            {showSubmitButton && (
                <div className="Anime-rating-action-row">
                    <Button
                        variant="primary"
                        size="sm"
                        fullWidth
                        disabled={!hasChanged}
                        onClick={handleConfirm}
                    >
                        {value > 0 && draftValue === 0 ? 'Зняти оцінку' : 'Підтвердити оцінку'}
                    </Button>
                    {justSaved && !hasChanged && (
                        <Badge variant="success" size="sm">✓ Збережено</Badge>
                    )}
                </div>
            )}
        </div>
    );
}

export default RatingCounter;
