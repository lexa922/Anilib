import {
    VALID_CHART_TYPES,
    VALID_CHART_DIMENSIONS
} from '../../constants/chartConstants.js';
import { INITIAL_CHARTS_STATE, useChartsStore } from './chartsStore.js';

export function setDashboardChartType(chartType) {
    if (!VALID_CHART_TYPES.has(chartType)) return;
    useChartsStore.setState(
        { dashboardChartType: chartType },
        undefined,
        'charts/setDashboardChartType'
    );
}

export function setDashboardChartDimension(dimension) {
    if (!VALID_CHART_DIMENSIONS.has(dimension)) return;
    useChartsStore.setState(
        { dashboardChartDimension: dimension },
        undefined,
        'charts/setDashboardChartDimension'
    );
}

export function setProfileChartType(chartType) {
    if (!VALID_CHART_TYPES.has(chartType)) return;
    useChartsStore.setState(
        { profileChartType: chartType },
        undefined,
        'charts/setProfileChartType'
    );
}

export function resetChartsPreferences() {
    useChartsStore.setState(
        { ...INITIAL_CHARTS_STATE },
        undefined,
        'charts/resetPreferences'
    );
}
