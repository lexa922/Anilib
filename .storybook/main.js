/** @type {import('@storybook/react-vite').StorybookConfig} */
const config = {
    stories: ['../src/design-system/**/*.stories.@(js|jsx)'],
    addons: ['@storybook/addon-docs'],
    framework: {
        name: '@storybook/react-vite',
        options: {}
    },
    typescript: {
        reactDocgen: 'react-docgen'
    }
};

export default config;
