import { useState, useMemo } from 'react';
import { buildChartDataset } from '../../utils/chartTransformers.js';
import { SectionCard, Button, Chip } from '../../design-system/index.js';
import {
    useChartsStore,
    selectDashboardChartType,
    selectDashboardChartDimension,
    setDashboardChartType,
    setDashboardChartDimension,
    useCatalogStore,
    selectHasActiveCatalogFilters
} from '../../store/index.js';
import ChartTypeSwitcher from './ChartTypeSwitcher.jsx';
import AnimeChart from './AnimeChart.jsx';
import './AnalyticsChartSection.css';

const DIMENSION_TABS = [
    { value: 'hypeVsQuality', label: 'Хайп vs Якість' },
    { value: 'cultRatio', label: 'Культовість' },
    { value: 'marathon', label: 'Марафонність' },
    { value: 'seasons', label: 'Сезонність' },
    { value: 'scoreDist', label: 'Розподіл оцінок' },
    { value: 'ageAndSubtype', label: 'Вік і формати' }
];

const DIMENSION_HINTS = {
    hypeVsQuality: 'Популярність (аудиторія) проти рейтингу: виявляє недооцінені перлини та мейнстрімні хіти.',
    cultRatio: 'Коефіцієнт культовості (Favorites / Users × 100%): частка глядачів, яка додала тайтл в «Обране».',
    marathon: 'Залежність середнього балу та частки релізів від кількості серій (від фільмів до марафонів 60+).',
    seasons: 'Сезонність виходу (Зима, Весна, Літо, Осінь): кількість релізів і середній бал кожного сезону.',
    scoreDist: 'Крива якості вибірки: зсув піку оцінок при зміні жанрів чи інших фільтрів.',
    ageAndSubtype: 'Порівняння середньої аудиторії та рейтингу за віковим цензом (G/PG/R/R18) або форматом.'
};

export function AnalyticsChartSection({
    animeList = [],
    loading = false,
    processedCount = 0,
    totalCount = 0,
    isStreaming = false,
    isComplete = false,
    rateLimited = false,
    hasActiveFilters: hasActiveFiltersProp,
    onRefreshCache = null
}) {
    const chartType = useChartsStore(selectDashboardChartType);
    const chartDimension = useChartsStore(selectDashboardChartDimension);
    const storeHasActiveFilters = useCatalogStore(selectHasActiveCatalogFilters);
    const hasActiveFilters = hasActiveFiltersProp !== undefined ? hasActiveFiltersProp : storeHasActiveFilters;

    const [breakdownBy, setBreakdownBy] = useState('age');

    const dataset = useMemo(
        () => buildChartDataset(animeList, chartDimension, { breakdownBy }),
        [animeList, chartDimension, breakdownBy]
    );

    const progressPercent = totalCount > 0
        ? Math.min(100, Math.round((processedCount / totalCount) * 100))
        : 0;

    let subtitleText = `Поточна вибірка: ${animeList.length.toLocaleString('uk-UA')} тайтлів`;
    if (hasActiveFilters) {
        subtitleText = `Відфільтровано з кешу Kitsu: ${animeList.length.toLocaleString('uk-UA')} тайтлів`;
        if (isStreaming && totalCount > 0) {
            subtitleText += ` (кешування БД: ${progressPercent}%)`;
        }
    } else if (isStreaming) {
        subtitleText = totalCount > 0
            ? `Кеш всієї БД Kitsu: ${processedCount.toLocaleString('uk-UA')} / ${totalCount.toLocaleString('uk-UA')} (${progressPercent}%)`
            : 'Кешування бази Kitsu...';
    } else if (totalCount > 0) {
        subtitleText = isComplete
            ? `Повний кеш БД Kitsu (${totalCount.toLocaleString('uk-UA')} тайтлів)`
            : `Кеш БД Kitsu: ${processedCount.toLocaleString('uk-UA')} з ${totalCount.toLocaleString('uk-UA')} тайтлів`;
    }

    const hintText = DIMENSION_HINTS[chartDimension] || '';

    const subtitleNode = (
        <>
            <span>{subtitleText}</span>
            {!isStreaming && onRefreshCache && (
                <Button
                    variant="outline"
                    size="sm"
                    className="Analytics-cache-refresh-btn"
                    onClick={onRefreshCache}
                    title={rateLimited ? 'Продовжити дозавантаження кешу' : 'Оновити повний кеш БД Kitsu'}
                >
                    {rateLimited ? '↻ Продовжити' : '↻ Оновити кеш'}
                </Button>
            )}
        </>
    );

    return (
        <SectionCard
            title="Аналітика бази Kitsu"
            subtitle={subtitleNode}
            progressPercent={isStreaming && totalCount > 0 ? progressPercent : null}
            progressLabel="Прогрес кешування"
            headerActions={
                <ChartTypeSwitcher
                    value={chartType}
                    onChange={setDashboardChartType}
                    allowScatter={Boolean(dataset.scatterConfig)}
                />
            }
            className="Analytics-chart-section"
        >
            <div className="Analytics-toolbar-row">
                <div className="Analytics-dimension-tabs" role="group" aria-label="Аналітичні зрізи">
                    {DIMENSION_TABS.map((tab) => (
                        <Chip
                            key={tab.value}
                            size="sm"
                            selected={chartDimension === tab.value}
                            onClick={() => setDashboardChartDimension(tab.value)}
                        >
                            {tab.label}
                        </Chip>
                    ))}
                </div>

                {chartDimension === 'ageAndSubtype' && (
                    <div className="Analytics-subtoggle" role="group" aria-label="Розбиття за цензом або форматом">
                        <Button
                            variant="ghost"
                            size="sm"
                            active={breakdownBy === 'age'}
                            onClick={() => setBreakdownBy('age')}
                        >
                            Віковий ценз
                        </Button>
                        <Button
                            variant="ghost"
                            size="sm"
                            active={breakdownBy === 'subtype'}
                            onClick={() => setBreakdownBy('subtype')}
                        >
                            Формати
                        </Button>
                    </div>
                )}
            </div>

            {hintText && (
                <p className="Analytics-chart-hint">{hintText}</p>
            )}

            <AnimeChart
                data={dataset.data}
                scatterData={dataset.scatterData}
                scatterConfig={dataset.scatterConfig}
                chartType={chartType}
                xKey={dataset.xKey}
                series={dataset.series}
                leftAxis={dataset.leftAxis}
                rightAxis={dataset.rightAxis}
                emptyMessage={dataset.emptyMessage}
                loading={loading}
            />
        </SectionCard>
    );
}

export default AnalyticsChartSection;
