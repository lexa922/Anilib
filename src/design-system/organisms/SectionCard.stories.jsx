import { SectionCard } from './SectionCard.jsx';
import { KpiStatCard } from '../molecules/KpiStatCard.jsx';
import { Button } from '../atoms/Button.jsx';

export default {
    title: 'Design System/Organisms/SectionCard',
    component: SectionCard,
    tags: ['autodocs'],
    argTypes: {
        progressPercent: { control: { type: 'range', min: 0, max: 100, step: 5 } }
    }
};

export const WithKpisAndProgress = {
    args: {
        title: 'Метрики дашборду',
        subtitle: 'Фоновий аналіз набору даних: 640 / 1 000 (64%)',
        progressPercent: 64,
        headerActions: <Button size="sm" variant="outline">↻ Оновити</Button>
    },
    render: (args) => (
        <SectionCard {...args}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-4)' }}>
                <KpiStatCard title="Середня оцінка" value="8.25" change="+0.18" />
                <KpiStatCard title="Записів у вибірці" value="640" unit=" шт." />
                <KpiStatCard title="Топ категорія" value="Action" />
            </div>
        </SectionCard>
    )
};
