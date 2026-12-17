import { Button } from './Button.jsx';

export default {
    title: 'Design System/Atoms/Button',
    component: Button,
    tags: ['autodocs'],
    argTypes: {
        variant: {
            control: 'select',
            options: ['primary', 'secondary', 'outline', 'ghost', 'danger', 'danger-outline']
        },
        size: {
            control: 'inline-radio',
            options: ['sm', 'md', 'lg']
        },
        disabled: { control: 'boolean' },
        loading: { control: 'boolean' },
        active: { control: 'boolean' },
        fullWidth: { control: 'boolean' }
    }
};

export const Primary = {
    args: {
        variant: 'primary',
        size: 'md',
        children: 'Зберегти зміни'
    }
};

export const AllVariants = {
    render: () => (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-3)', alignItems: 'center' }}>
            <Button variant="primary">Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="danger">Danger</Button>
            <Button variant="danger-outline">Danger Outline</Button>
        </div>
    )
};

export const Sizes = {
    render: () => (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-3)', alignItems: 'center' }}>
            <Button variant="primary" size="sm">Small</Button>
            <Button variant="primary" size="md">Medium</Button>
            <Button variant="primary" size="lg">Large</Button>
        </div>
    )
};

export const States = {
    render: () => (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-3)', alignItems: 'center' }}>
            <Button variant="primary" loading>Збереження...</Button>
            <Button variant="secondary" active>Активний режим</Button>
            <Button variant="primary" disabled>Disabled Primary</Button>
            <Button variant="outline" disabled>Disabled Outline</Button>
        </div>
    )
};
