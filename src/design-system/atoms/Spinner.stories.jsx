import { Spinner } from './Spinner.jsx';

export default {
    title: 'Design System/Atoms/Spinner',
    component: Spinner,
    tags: ['autodocs'],
    argTypes: {
        size: { control: 'inline-radio', options: ['xs', 'sm', 'md', 'lg'] },
        variant: { control: 'inline-radio', options: ['primary', 'neutral', 'inverse'] }
    }
};

export const Playground = {
    args: {
        size: 'md',
        variant: 'primary',
        label: 'Завантаження даних...'
    }
};

export const AllSizes = {
    render: () => (
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-5)' }}>
            <Spinner size="xs" />
            <Spinner size="sm" />
            <Spinner size="md" />
            <Spinner size="lg" />
        </div>
    )
};
