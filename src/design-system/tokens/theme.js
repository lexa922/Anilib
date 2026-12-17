export const designTokens = {
    semanticColors: [
        { name: 'Primary', cssVar: '--color-primary', description: 'Основний акцент, CTA-кнопки, активні елементи' },
        { name: 'Primary Hover', cssVar: '--color-primary-hover', description: 'Стан наведення основного акценту' },
        { name: 'Secondary', cssVar: '--color-secondary', description: 'Вторинний акцент (графіки, додаткові бейджі)' },
        { name: 'Success', cssVar: '--color-success', description: 'Позитивні тренди, збережені стани' },
        { name: 'Warning', cssVar: '--color-warning', description: 'Попередження, оцінки користувача, анонси' },
        { name: 'Danger', cssVar: '--color-danger', description: 'Помилки, деструктивні дії, видалення' },
        { name: 'Info', cssVar: '--color-info', description: 'Інформаційні повідомлення та підказки' },
        { name: 'Favorite', cssVar: '--color-favorite', description: 'Обрані елементи та індикатори сердечка' }
    ],
    surfaceColors: [
        { name: 'Background', cssVar: '--color-bg', description: 'Базове тло сторінки' },
        { name: 'Surface', cssVar: '--color-surface', description: 'Контейнери секцій, хедер, панелі' },
        { name: 'Surface Subtle', cssVar: '--color-surface-subtle', description: 'Вкладені поля вводу, вторинні кнопки' },
        { name: 'Card Surface', cssVar: '--color-surface-card', description: 'Тло інтерактивних карток' },
        { name: 'Border', cssVar: '--color-border', description: 'Стандартна рамка компонентів' },
        { name: 'Text Primary', cssVar: '--color-text', description: 'Основний читабельний текст' },
        { name: 'Text Secondary', cssVar: '--color-text-secondary', description: 'Допоміжний текст і підписи' },
        { name: 'Text Muted', cssVar: '--color-text-muted', description: 'Метадані, плейсхолдери' }
    ],
    spacing: [
        { name: 'space-1', cssVar: '--space-1', value: '0.25rem (4px)' },
        { name: 'space-2', cssVar: '--space-2', value: '0.5rem (8px)' },
        { name: 'space-3', cssVar: '--space-3', value: '0.75rem (12px)' },
        { name: 'space-4', cssVar: '--space-4', value: '1rem (16px)' },
        { name: 'space-5', cssVar: '--space-5', value: '1.25rem (20px)' },
        { name: 'space-6', cssVar: '--space-6', value: '1.5rem (24px)' },
        { name: 'space-8', cssVar: '--space-8', value: '2rem (32px)' },
        { name: 'space-10', cssVar: '--space-10', value: '2.5rem (40px)' }
    ],
    radii: [
        { name: 'radius-xs', cssVar: '--radius-xs', value: '4px' },
        { name: 'radius-sm', cssVar: '--radius-sm', value: '6px' },
        { name: 'radius-md', cssVar: '--radius-md', value: '8px' },
        { name: 'radius-lg', cssVar: '--radius-lg', value: '10px' },
        { name: 'radius-xl', cssVar: '--radius-xl', value: '12px' },
        { name: 'radius-full', cssVar: '--radius-full', value: '9999px' }
    ],
    typography: [
        { name: 'text-xs', cssVar: '--text-xs', sample: 'Метадані та теги (0.75rem)' },
        { name: 'text-sm', cssVar: '--text-sm', sample: 'Підписи полів і допоміжний текст (0.85rem)' },
        { name: 'text-base', cssVar: '--text-base', sample: 'Основний інтерфейсний текст (0.95rem)' },
        { name: 'text-lg', cssVar: '--text-lg', sample: 'Заголовок секції дашборду (1.15rem)' },
        { name: 'text-xl', cssVar: '--text-xl', sample: 'Значення KPI-метрики (1.35rem)' },
        { name: 'text-2xl', cssVar: '--text-2xl', sample: 'Заголовок картки або сторінки (1.55rem)' },
        { name: 'text-3xl', cssVar: '--text-3xl', sample: 'Головний заголовок тайтлу (1.85rem)' }
    ],
    shadows: [
        { name: 'shadow-xs', cssVar: '--shadow-xs' },
        { name: 'shadow-sm', cssVar: '--shadow-sm' },
        { name: 'shadow-md', cssVar: '--shadow-md' },
        { name: 'shadow-lg', cssVar: '--shadow-lg' }
    ]
};

export default designTokens;
