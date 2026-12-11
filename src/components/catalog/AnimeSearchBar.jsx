import { SearchInput } from '../../design-system/index.js';

export function AnimeSearchBar({
    value = '',
    onChange,
    loading = false,
    placeholder = 'Пошук аніме за назвою...'
}) {
    return (
        <SearchInput
            value={value}
            onChange={onChange}
            loading={loading}
            placeholder={placeholder}
            ariaLabel="Пошук аніме за назвою"
            size="sm"
        />
    );
}

export default AnimeSearchBar;
