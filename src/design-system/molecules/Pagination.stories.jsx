import { useState } from 'react';
import { Pagination } from './Pagination.jsx';

function InteractivePagination() {
    const [page, setPage] = useState(2);
    return (
        <Pagination
            currentPage={page}
            hasNextPage={page < 5}
            nextLabel="Наступна (+12) →"
            onPageChange={setPage}
        />
    );
}

export default {
    title: 'Design System/Molecules/Pagination',
    component: Pagination,
    tags: ['autodocs'],
    argTypes: {
        currentPage: { control: { type: 'number', min: 1 } },
        hasNextPage: { control: 'boolean' },
        loading: { control: 'boolean' }
    }
};

export const Interactive = {
    render: () => <InteractivePagination />
};

export const Loading = {
    args: {
        currentPage: 3,
        hasNextPage: true,
        loading: true,
        onPageChange: () => {}
    }
};

export const FirstPageNoNext = {
    args: {
        currentPage: 1,
        hasNextPage: false,
        loading: false,
        onPageChange: () => {}
    }
};
