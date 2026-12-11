import { useState } from 'react';
import { SearchInput } from './SearchInput.jsx';

function InteractiveSearchInput(args) {
    const [query, setQuery] = useState('Frieren');
    return (
        <SearchInput
            {...args}
            value={query}
            onChange={setQuery}
            placeholder="Пошук елементів..."
        />
    );
}

export default {
    title: 'Design System/Molecules/SearchInput',
    component: SearchInput,
    tags: ['autodocs'],
    argTypes: {
        loading: { control: 'boolean' },
        size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] }
    }
};

export const Interactive = {
    render: (args) => <InteractiveSearchInput {...args} />
};

export const LoadingState = {
    args: {
        value: 'Cowboy Bebop',
        loading: true,
        placeholder: 'Пошук...',
        onChange: () => {}
    }
};
