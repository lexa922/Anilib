import { useState } from 'react';
import { FilterSidebar } from './FilterSidebar.jsx';

const DEMO_STATUS_OPTIONS = [
    { value: 'all', label: 'Всі статуси' },
    { value: 'current', label: 'Онґоїнґ' },
    { value: 'finished', label: 'Завершено' },
    { value: 'upcoming', label: 'Анонс' }
];

const DEMO_TAGS = ['Action', 'Adventure', 'Comedy', 'Drama', 'Fantasy', 'Sci-Fi', 'Slice of Life', 'Thriller'];

function InteractiveFilterSidebar() {
    const [status, setStatus] = useState('all');
    const [from, setFrom] = useState('2015');
    const [to, setTo] = useState('2025');
    const [selectedTags, setSelectedTags] = useState(['Action', 'Sci-Fi']);

    const toggleTag = (tag) => {
        setSelectedTags((prev) =>
            prev.includes(tag) ? prev.filter((item) => item !== tag) : [...prev, tag]
        );
    };

    const rangeError = from && to && Number(from) > Number(to)
        ? { field: 'both', message: 'Початковий рік не може перевищувати кінцевий' }
        : null;

    const hasActive = status !== 'all' || Boolean(from) || Boolean(to) || selectedTags.length > 0;

    return (
        <FilterSidebar
            title="Фільтрація"
            statusLabel="Статус релізу:"
            status={status}
            statusOptions={DEMO_STATUS_OPTIONS}
            onStatusChange={setStatus}
            rangeLabel="Рік випуску:"
            rangeFrom={from}
            rangeTo={to}
            rangeFromPlaceholder="Від (1917)"
            rangeToPlaceholder="До (2035)"
            rangeError={rangeError}
            onRangeFromChange={setFrom}
            onRangeToChange={setTo}
            tagsLabel="Жанри"
            tags={DEMO_TAGS}
            selectedTags={selectedTags}
            onToggleTag={toggleTag}
            onClearTags={() => setSelectedTags([])}
            hasActiveFilters={hasActive}
            onReset={() => {
                setStatus('all');
                setFrom('');
                setTo('');
                setSelectedTags([]);
            }}
        />
    );
}

export default {
    title: 'Design System/Organisms/FilterSidebar',
    component: FilterSidebar,
    tags: ['autodocs']
};

export const Interactive = {
    render: () => <InteractiveFilterSidebar />
};
