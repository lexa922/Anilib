import { Button } from '../atoms/Button.jsx';
import { Card } from '../atoms/Card.jsx';
import { Spinner } from '../atoms/Spinner.jsx';
import './Pagination.css';

export function Pagination({
    currentPage = 1,
    hasNextPage = true,
    loading = false,
    onPageChange,
    prevLabel = '← Попередня',
    nextLabel = 'Наступна →',
    ariaLabel = 'Пагінація',
    className = ''
}) {
    const isPrevDisabled = currentPage <= 1 || loading;
    const isNextDisabled = !hasNextPage || loading;

    const handleChange = (nextPage) => {
        if (nextPage < 1 || !onPageChange) return;
        onPageChange(nextPage);
    };

    return (
        <Card
            as="nav"
            variant="surface"
            padding="sm"
            aria-label={ariaLabel}
            className={`ds-pagination ${className}`.trim()}
        >
            <Button
                variant="secondary"
                size="md"
                disabled={isPrevDisabled}
                onClick={() => handleChange(currentPage - 1)}
            >
                {prevLabel}
            </Button>

            <span className="ds-pagination-info">
                Сторінка <strong>{currentPage}</strong>
                {loading && (
                    <span className="ds-pagination-loading">
                        <Spinner size="xs" variant="primary" decorative />
                        <span>Завантаження...</span>
                    </span>
                )}
            </span>

            <Button
                variant="secondary"
                size="md"
                disabled={isNextDisabled}
                onClick={() => handleChange(currentPage + 1)}
            >
                {nextLabel}
            </Button>
        </Card>
    );
}

export default Pagination;
