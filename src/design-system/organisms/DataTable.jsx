import { useId } from 'react';
import { Card } from '../atoms/Card.jsx';
import { Spinner } from '../atoms/Spinner.jsx';
import { EmptyState } from '../molecules/EmptyState.jsx';
import './DataTable.css';

export function DataTable({
    columns = [],
    rows = [],
    getRowKey = (row, idx) => row?.id ?? idx,
    caption = 'Таблиця даних',
    showCaption = false,
    loading = false,
    striped = true,
    compact = false,
    emptyTitle = 'Немає даних для відображення',
    emptyDescription = '',
    emptyActions = null,
    onRowClick,
    className = ''
}) {
    const captionId = useId();

    if (loading) {
        return (
            <Card variant="surface" padding="lg" className={`ds-table-loading ${className}`.trim()}>
                <Spinner size="md" variant="primary" label="Завантаження таблиці..." />
                <span className="ds-table-loading-text">Завантаження даних...</span>
            </Card>
        );
    }

    if (!Array.isArray(rows) || rows.length === 0) {
        return (
            <EmptyState
                icon="📋"
                title={emptyTitle}
                description={emptyDescription}
                actions={emptyActions}
                className={className}
            />
        );
    }

    const tableClasses = [
        'ds-table',
        striped && 'ds-table--striped',
        compact && 'ds-table--compact',
        onRowClick && 'ds-table--clickable'
    ]
        .filter(Boolean)
        .join(' ');

    return (
        <Card variant="surface" padding="none" className={`ds-table-card ${className}`.trim()}>
            <div
                tabIndex={0}
                role="region"
                aria-labelledby={captionId}
                className="ds-table-wrapper"
            >
                <table className={tableClasses}>
                    <caption
                        id={captionId}
                        className={showCaption ? 'ds-table-caption' : 'ds-visually-hidden'}
                    >
                        {caption}
                    </caption>

                    <thead>
                        <tr>
                            {columns.map((col) => (
                                <th
                                    key={col.key}
                                    scope="col"
                                    className={col.align ? `ds-table-align-${col.align}` : undefined}
                                    style={col.width ? { width: col.width } : undefined}
                                >
                                    {col.header}
                                </th>
                            ))}
                        </tr>
                    </thead>

                    <tbody>
                        {rows.map((row, rowIndex) => {
                            const key = getRowKey(row, rowIndex);
                            return (
                                <tr
                                    key={key}
                                    onClick={onRowClick ? () => onRowClick(row) : undefined}
                                >
                                    {columns.map((col, colIndex) => {
                                        const content = col.render
                                            ? col.render(row)
                                            : (row?.[col.key] ?? '—');
                                        const alignClass = col.align ? `ds-table-align-${col.align}` : '';
                                        const isRowHeader = col.isRowHeader ?? colIndex === 0;

                                        if (isRowHeader) {
                                            return (
                                                <th
                                                    key={col.key}
                                                    scope="row"
                                                    className={`ds-table-row-header ${alignClass}`.trim()}
                                                    data-label={col.header}
                                                >
                                                    {content}
                                                </th>
                                            );
                                        }

                                        return (
                                            <td
                                                key={col.key}
                                                className={alignClass || undefined}
                                                data-label={col.header}
                                            >
                                                {content}
                                            </td>
                                        );
                                    })}
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>
        </Card>
    );
}

export default DataTable;
