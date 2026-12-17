import { Skeleton } from './Skeleton.jsx';
import { Card } from './Card.jsx';

export default {
    title: 'Design System/Atoms/Skeleton',
    component: Skeleton,
    tags: ['autodocs'],
    argTypes: {
        variant: { control: 'inline-radio', options: ['rect', 'text', 'circle'] },
        radius: { control: 'select', options: ['xs', 'sm', 'md', 'lg', 'full'] }
    }
};

export const Variants = {
    render: () => (
        <Card variant="surface" padding="md" style={{ maxWidth: '22rem', gap: 'var(--space-3)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
                <Skeleton variant="circle" width="3rem" height="3rem" />
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
                    <Skeleton variant="text" width="70%" />
                    <Skeleton variant="text" width="45%" />
                </div>
            </div>
            <Skeleton variant="rect" height="8rem" radius="md" />
            <Skeleton variant="text" />
            <Skeleton variant="text" width="80%" />
        </Card>
    )
};
