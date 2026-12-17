import { Card } from '../atoms/Card.jsx';
import './SectionCard.css';

export function SectionCard({
    title,
    subtitle = null,
    headerActions = null,
    progressPercent = null,
    progressLabel = 'Прогрес завантаження',
    ariaLabel,
    className = '',
    children
}) {
    const showProgress = typeof progressPercent === 'number' && !Number.isNaN(progressPercent);
    const clampedProgress = showProgress
        ? Math.max(0, Math.min(100, Math.round(progressPercent)))
        : 0;

    return (
        <Card
            as="section"
            variant="surface"
            padding="md"
            aria-label={ariaLabel || title}
            className={`ds-section-card ${className}`.trim()}
        >
            <header className="ds-section-card-header">
                <div className="ds-section-card-titles">
                    <h2 className="ds-section-card-title">{title}</h2>
                    {subtitle && (
                        <div className="ds-section-card-subtitle">{subtitle}</div>
                    )}
                </div>

                {(showProgress || headerActions) && (
                    <div className="ds-section-card-right">
                        {showProgress && (
                            <div
                                className="ds-section-card-progress"
                                role="progressbar"
                                aria-label={progressLabel}
                                aria-valuenow={clampedProgress}
                                aria-valuemin={0}
                                aria-valuemax={100}
                            >
                                <div
                                    className="ds-section-card-progress-fill"
                                    style={{ width: `${clampedProgress}%` }}
                                />
                            </div>
                        )}
                        {headerActions}
                    </div>
                )}
            </header>

            <div className="ds-section-card-body">
                {children}
            </div>
        </Card>
    );
}

export default SectionCard;
