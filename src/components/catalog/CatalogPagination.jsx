import { Pagination } from '../../design-system/index.js';

export function CatalogPagination({
    currentPage = 1,
    pageSize = 12,
    hasNextPage = true,
    loading = false,
    onPageChange
}) {
    return (
        <Pagination
            currentPage={currentPage}
            hasNextPage={hasNextPage}
            loading={loading}
            onPageChange={onPageChange}
            prevLabel="← Попередня"
            nextLabel={`Наступна (+${pageSize}) →`}
            ariaLabel="Пагінація каталогу"
        />
    );
}

export default CatalogPagination;
