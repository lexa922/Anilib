import { Badge } from './Badge.jsx';

export default {
    title: 'Design System/Atoms/Badge',
    component: Badge,
    tags: ['autodocs'],
    argTypes: {
        variant: {
            control: 'select',
            options: ['neutral', 'primary', 'secondary', 'success', 'warning', 'danger', 'info', 'favorite']
        },
        size: {
            control: 'inline-radio',
            options: ['sm', 'md', 'lg']
        },
        pill: { control: 'boolean' },
        dot: { control: 'boolean' }
    }
};

export const Playground = {
    args: {
        variant: 'primary',
        size: 'md',
        pill: false,
        dot: true,
        children: 'Онґоїнґ'
    }
};

export const SemanticVariants = {
    render: () => (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-2)' }}>
            <Badge variant="neutral">Neutral</Badge>
            <Badge variant="primary">Primary ★ 8.9</Badge>
            <Badge variant="secondary">Secondary</Badge>
            <Badge variant="success" dot>У списку</Badge>
            <Badge variant="warning">Анонс</Badge>
            <Badge variant="danger">Помилка</Badge>
            <Badge variant="info">Інформація</Badge>
            <Badge variant="favorite" pill>♥ Обране</Badge>
        </div>
    )
};

export const SizesAndPills = {
    render: () => (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-3)', alignItems: 'center' }}>
            <Badge variant="primary" size="sm">Small Tag</Badge>
            <Badge variant="primary" size="md">Medium Tag</Badge>
            <Badge variant="primary" size="lg" pill>★ 9.1 / 10</Badge>
            <Badge variant="warning" size="lg" pill>★ Ваша: 10 / 10</Badge>
        </div>
    )
};
