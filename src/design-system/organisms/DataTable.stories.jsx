import { DataTable } from './DataTable.jsx';
import { Badge } from '../atoms/Badge.jsx';
import { Button } from '../atoms/Button.jsx';

const SAMPLE_COLUMNS = [
    { key: 'title', header: 'Назва', isRowHeader: true },
    {
        key: 'rating',
        header: 'Рейтинг',
        align: 'center',
        render: (row) => <Badge variant="primary">★ {row.rating}</Badge>
    },
    { key: 'year', header: 'Рік', align: 'center' },
    {
        key: 'status',
        header: 'Статус',
        render: (row) => (
            <Badge
                variant={row.status === 'Активний' ? 'success' : row.status === 'Анонс' ? 'warning' : 'neutral'}
                dot
            >
                {row.status}
            </Badge>
        )
    },
    {
        key: 'actions',
        header: 'Дії',
        align: 'right',
        render: () => <Button size="sm" variant="outline">Деталі →</Button>
    }
];

const SAMPLE_ROWS = [
    { id: '1', title: 'Fullmetal Alchemist: Brotherhood', rating: '9.1', year: 2009, status: 'Завершено' },
    { id: '2', title: 'Sousou no Frieren', rating: '9.3', year: 2023, status: 'Активний' },
    { id: '3', title: 'Steins;Gate', rating: '9.0', year: 2011, status: 'Завершено' },
    { id: '4', title: 'Upcoming Sci-Fi Release', rating: '—', year: 2027, status: 'Анонс' }
];

export default {
    title: 'Design System/Organisms/DataTable',
    component: DataTable,
    tags: ['autodocs'],
    argTypes: {
        striped: { control: 'boolean' },
        compact: { control: 'boolean' },
        loading: { control: 'boolean' },
        showCaption: { control: 'boolean' }
    }
};

export const Default = {
    args: {
        columns: SAMPLE_COLUMNS,
        rows: SAMPLE_ROWS,
        caption: 'Приклад таблиці даних',
        showCaption: true,
        striped: true,
        compact: false
    }
};

export const CompactAndNarrowContainer = {
    render: () => (
        <div style={{ maxWidth: '420px' }}>
            <DataTable
                columns={SAMPLE_COLUMNS}
                rows={SAMPLE_ROWS.slice(0, 2)}
                caption="Адаптивний мобільний вигляд (@container < 600px)"
                showCaption
                compact
            />
        </div>
    )
};

export const LoadingState = {
    args: {
        columns: SAMPLE_COLUMNS,
        rows: [],
        loading: true
    }
};

export const EmptyTable = {
    args: {
        columns: SAMPLE_COLUMNS,
        rows: [],
        emptyTitle: 'Таблиця порожня',
        emptyDescription: 'Додайте записи або скиньте активні фільтри.',
        emptyActions: <Button variant="primary" size="sm">Скинути фільтри</Button>
    }
};
