import { Card } from '../atoms/Card.jsx';
import { Badge } from '../atoms/Badge.jsx';
import './KpiStatCard.css';

export function KpiStatCard({
    title,
    value,
    change,
    unit = '',
    trend = 'auto',
    className = ''
}) {
    const hasChange = change !== undefined && change !== null && change !== '';
    const numChange = parseFloat(change);

    let resolvedTrend = trend;
    if (resolvedTrend === 'auto') {
        resolvedTrend = !Number.isNaN(numChange) && numChange < 0 ? 'negative' : 'positive';
    }

    const formattedChange = !Number.isNaN(numChange) && numChange >= 0 && !String(change).startsWith('+')
        ? `+${change}`
        : change;

    const badgeVariant = resolvedTrend === 'negative'
        ? 'danger'
        : resolvedTrend === 'neutral'
            ? 'neutral'
            : 'primary';

    return (
        <Card
            as="article"
            variant="default"
            padding="sm"
            className={`ds-kpi-card ${className}`.trim()}
        >
            <div className="ds-kpi-content">
                <span className="ds-kpi-title">{title}</span>
                <span className="ds-kpi-value">
                    {value}
                    {!hasChange && unit ? (
                        <span className="ds-kpi-unit">{unit}</span>
                    ) : null}
                </span>
            </div>

            {hasChange && (
                <Badge
                    variant={badgeVariant}
                    size="md"
                    className="ds-kpi-delta"
                >
                    {formattedChange}{unit}
                </Badge>
            )}
        </Card>
    );
}

export default KpiStatCard;
