import { Card } from './Card.jsx';
import { Badge } from './Badge.jsx';
import { Button } from './Button.jsx';

export default {
    title: 'Design System/Atoms/Card',
    component: Card,
    tags: ['autodocs'],
    argTypes: {
        variant: {
            control: 'select',
            options: ['default', 'surface', 'elevated', 'subtle', 'dashed']
        },
        padding: {
            control: 'inline-radio',
            options: ['none', 'sm', 'md', 'lg']
        },
        interactive: { control: 'boolean' }
    }
};

export const Default = {
    args: {
        variant: 'default',
        padding: 'md',
        interactive: false,
        children: (
            <>
                <h3 style={{ margin: '0 0 var(--space-2)' }}>Базова картка</h3>
                <p style={{ margin: 0, color: 'var(--color-text-secondary)' }}>
                    Універсальний контейнер поверхні на основі семантичних токенів.
                </p>
            </>
        )
    }
};

export const Variants = {
    render: () => (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 'var(--space-4)' }}>
            <Card variant="default" padding="md">
                <strong>default</strong>
                <p style={{ margin: 'var(--space-2) 0 0', color: 'var(--color-text-secondary)', fontSize: 'var(--text-sm)' }}>
                    Стандартна картка контенту.
                </p>
            </Card>
            <Card variant="surface" padding="md">
                <strong>surface</strong>
                <p style={{ margin: 'var(--space-2) 0 0', color: 'var(--color-text-secondary)', fontSize: 'var(--text-sm)' }}>
                    Панель або секція дашборду.
                </p>
            </Card>
            <Card variant="elevated" padding="md">
                <strong>elevated</strong>
                <p style={{ margin: 'var(--space-2) 0 0', color: 'var(--color-text-secondary)', fontSize: 'var(--text-sm)' }}>
                    Виділена картка з посиленою тінню.
                </p>
            </Card>
            <Card variant="dashed" padding="md">
                <strong>dashed</strong>
                <p style={{ margin: 'var(--space-2) 0 0', color: 'var(--color-text-secondary)', fontSize: 'var(--text-sm)' }}>
                    Плейсхолдер або зона без контенту.
                </p>
            </Card>
        </div>
    )
};

export const InteractiveWithStretchedLink = {
    render: () => (
        <Card as="article" variant="default" padding="md" interactive style={{ maxWidth: '20rem', gap: 'var(--space-3)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Badge variant="primary">★ 9.0</Badge>
                <Button size="sm" variant="outline" onClick={() => alert('Окрема дія кнопки')}>
                    ♥ Дія
                </Button>
            </div>
            <h3 style={{ margin: 0 }}>
                <a href="#demo" className="ds-card-link" onClick={(e) => e.preventDefault()}>
                    Клікабельна картка з незалежною кнопкою
                </a>
            </h3>
            <p style={{ margin: 0, color: 'var(--color-text-secondary)', fontSize: 'var(--text-sm)' }}>
                Використовує патерн stretched-link без вкладення button всередину посилання.
            </p>
        </Card>
    )
};
