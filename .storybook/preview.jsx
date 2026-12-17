import { useEffect } from 'react';
import '../src/index.css';

function ThemeDecorator({ theme, children }) {
    useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme);
    }, [theme]);

    return (
        <div
            data-theme={theme}
            className={theme === 'dark' ? 'dark-theme' : 'light-theme'}
            style={{
                backgroundColor: 'var(--color-bg)',
                color: 'var(--color-text)',
                padding: 'var(--space-6)',
                minHeight: '100%',
                borderRadius: 'var(--radius-md)'
            }}
        >
            {children}
        </div>
    );
}

/** @type {import('@storybook/react-vite').Preview} */
const preview = {
    globalTypes: {
        theme: {
            description: 'Активна тема дизайн-системи (Light / Dark)',
            toolbar: {
                title: 'Тема',
                icon: 'mirror',
                items: [
                    { value: 'dark', title: 'Темна тема (Dark)', icon: 'moon' },
                    { value: 'light', title: 'Світла тема (Light)', icon: 'sun' }
                ],
                dynamicTitle: true
            }
        }
    },
    initialGlobals: {
        theme: 'dark'
    },
    decorators: [
        (Story, context) => (
            <ThemeDecorator theme={context.globals.theme || 'dark'}>
                <Story />
            </ThemeDecorator>
        )
    ],
    parameters: {
        layout: 'padded',
        controls: {
            matchers: {
                color: /(background|color)$/i,
                date: /Date$/i
            }
        }
    }
};

export default preview;
