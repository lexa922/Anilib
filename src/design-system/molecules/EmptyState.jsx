import { Card } from '../atoms/Card.jsx';
import { Badge } from '../atoms/Badge.jsx';
import './EmptyState.css';

export function EmptyState({
    icon = null,
    title,
    description,
    badge,
    tone = 'neutral',
    variant = 'surface',
    padding = 'lg',
    actions = null,
    className = ''
}) {
    return (
        <Card
            variant={variant}
            padding={padding}
            className={`ds-empty-state ds-empty-state--${tone} ${className}`.trim()}
        >
            {icon && (
                <span className="ds-empty-state-icon" aria-hidden="true">
                    {icon}
                </span>
            )}
            <h3 className="ds-empty-state-title">{title}</h3>
            {description && (
                <p className="ds-empty-state-desc">{description}</p>
            )}
            {badge && (
                <Badge variant={tone === 'danger' ? 'danger' : tone === 'info' ? 'info' : 'neutral'} pill>
                    {badge}
                </Badge>
            )}
            {actions && (
                <div className="ds-empty-state-actions">{actions}</div>
            )}
        </Card>
    );
}

export default EmptyState;
