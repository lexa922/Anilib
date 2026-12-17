import { useState } from 'react';
import { Chip } from './Chip.jsx';

function InteractiveChipGroup() {
    const items = ['Action', 'Drama', 'Fantasy', 'Sci-Fi', 'Comedy'];
    const [selected, setSelected] = useState(['Action', 'Sci-Fi']);

    const toggle = (item) => {
        setSelected((prev) =>
            prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]
        );
    };

    return (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-2)' }}>
            {items.map((item) => (
                <Chip
                    key={item}
                    selected={selected.includes(item)}
                    showCheck
                    onClick={() => toggle(item)}
                >
                    {item}
                </Chip>
            ))}
            <Chip disabled>Disabled</Chip>
        </div>
    );
}

export default {
    title: 'Design System/Atoms/Chip',
    component: Chip,
    tags: ['autodocs'],
    argTypes: {
        selected: { control: 'boolean' },
        size: { control: 'inline-radio', options: ['sm', 'md'] },
        showCheck: { control: 'boolean' },
        disabled: { control: 'boolean' }
    }
};

export const Playground = {
    args: {
        selected: true,
        showCheck: true,
        size: 'sm',
        children: 'Action'
    }
};

export const InteractiveGroup = {
    render: () => <InteractiveChipGroup />
};
