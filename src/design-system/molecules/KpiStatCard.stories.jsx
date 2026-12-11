import { KpiStatCard } from './KpiStatCard.jsx';

export default {
    title: 'Design System/Molecules/KpiStatCard',
    component: KpiStatCard,
    tags: ['autodocs'],
    argTypes: {
        trend: { control: 'inline-radio', options: ['auto', 'positive', 'negative', 'neutral'] }
    }
};

export const PositiveTrend = {
    args: {
        title: 'Середній рейтинг',
        value: '8.42',
        change: '0.35',
        unit: ' бали',
        trend: 'positive'
    }
};

export const NegativeTrend = {
    args: {
        title: 'Відхилення від середнього',
        value: '7.10',
        change: '-0.45',
        unit: '',
        trend: 'negative'
    }
};

export const DashboardRow = {
    render: () => (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-4)' }}>
            <KpiStatCard title="Топ рейтинг" value="9.14" change="+0.24" unit="" />
            <KpiStatCard title="Середній бал" value="7.86" change="-0.12" unit="" />
            <KpiStatCard title="Активних релізів" value="142" unit=" тайтлів" />
        </div>
    )
};
