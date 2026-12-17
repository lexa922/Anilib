import { Select } from './Select.jsx';

const SAMPLE_OPTIONS = [
    { value: 'all', label: 'Всі статуси' },
    { value: 'current', label: 'Онґоїнґ (Airing)' },
    { value: 'finished', label: 'Завершено (Finished)' },
    { value: 'upcoming', label: 'Анонсовано (Upcoming)' }
];

export default {
    title: 'Design System/Atoms/Select',
    component: Select,
    tags: ['autodocs'],
    argTypes: {
        size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
        invalid: { control: 'boolean' },
        disabled: { control: 'boolean' },
        fullWidth: { control: 'boolean' }
    }
};

export const Default = {
    args: {
        options: SAMPLE_OPTIONS,
        defaultValue: 'all',
        size: 'md',
        'aria-label': 'Статус'
    }
};

export const SizesAndStates = {
    render: () => (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)', maxWidth: '20rem' }}>
            <Select size="sm" options={SAMPLE_OPTIONS} defaultValue="current" aria-label="Малий select" />
            <Select size="md" options={SAMPLE_OPTIONS} defaultValue="finished" aria-label="Середній select" />
            <Select size="lg" options={SAMPLE_OPTIONS} defaultValue="upcoming" aria-label="Великий select" />
            <Select size="md" invalid options={SAMPLE_OPTIONS} defaultValue="all" aria-label="Невалідний select" />
            <Select size="md" disabled options={SAMPLE_OPTIONS} defaultValue="all" aria-label="Заблокований select" />
        </div>
    )
};
