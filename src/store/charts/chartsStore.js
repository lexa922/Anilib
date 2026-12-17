import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';
import {
    DEFAULT_CHART_TYPE,
    DEFAULT_CHART_DIMENSION,
    VALID_CHART_TYPES,
    VALID_CHART_DIMENSIONS
} from '../../constants/chartConstants.js';

export const INITIAL_CHARTS_STATE = {
    dashboardChartType: DEFAULT_CHART_TYPE,
    dashboardChartDimension: DEFAULT_CHART_DIMENSION,
    profileChartType: DEFAULT_CHART_TYPE
};

export const useChartsStore = create(
    devtools(
        persist(
            () => ({ ...INITIAL_CHARTS_STATE }),
            {
                name: 'anilib-charts-store',
                version: 1,
                merge: (persistedState, currentState) => {
                    const merged = { ...currentState, ...(persistedState || {}) };
                    return {
                        ...merged,
                        dashboardChartType: VALID_CHART_TYPES.has(merged.dashboardChartType)
                            ? merged.dashboardChartType
                            : DEFAULT_CHART_TYPE,
                        dashboardChartDimension: VALID_CHART_DIMENSIONS.has(merged.dashboardChartDimension)
                            ? merged.dashboardChartDimension
                            : DEFAULT_CHART_DIMENSION,
                        profileChartType: VALID_CHART_TYPES.has(merged.profileChartType)
                            ? merged.profileChartType
                            : DEFAULT_CHART_TYPE
                    };
                }
            }
        ),
        {
            name: 'ChartsStore',
            enabled: import.meta.env.DEV
        }
    )
);
