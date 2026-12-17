import { Button, EmptyState } from '../../design-system/index.js';
import './ErrorDisplay.css';

function ErrorDisplay({ error, onRetry }) {
    return (
        <div className="error-display-wrap">
            <EmptyState
                icon="⚠️"
                tone="danger"
                title="Не вдалося завантажити дані"
                description={error?.message || 'Сталася непередбачена помилка при зверненні до API.'}
                actions={
                    onRetry ? (
                        <Button variant="primary" size="md" onClick={onRetry}>
                            Спробувати знову
                        </Button>
                    ) : null
                }
            />
        </div>
    );
}

export default ErrorDisplay;
