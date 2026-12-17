import { useState } from 'react';
import { Switch } from './Switch.jsx';

function InteractiveSwitch(args) {
    const [enabled, setEnabled] = useState(Boolean(args.checked));
    return (
        <Switch
            {...args}
            checked={enabled}
            onChange={setEnabled}
            startIcon={enabled ? '🌙' : '☀️'}
            label={enabled ? 'Темна' : 'Світла'}
        />
    );
}

export default {
    title: 'Design System/Atoms/Switch',
    component: Switch,
    tags: ['autodocs'],
    argTypes: {
        checked: { control: 'boolean' },
        size: { control: 'inline-radio', options: ['sm', 'md'] },
        disabled: { control: 'boolean' }
    }
};

export const Interactive = {
    args: {
        checked: true,
        size: 'md'
    },
    render: (args) => <InteractiveSwitch {...args} />
};

export const States = {
    render: () => (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-4)', alignItems: 'center' }}>
            <Switch checked={false} label="Вимкнено" onChange={() => {}} />
            <Switch checked={true} label="Увімкнено" onChange={() => {}} />
            <Switch checked={true} size="sm" label="Компактний" onChange={() => {}} />
            <Switch checked={false} disabled label="Заблокований" onChange={() => {}} />
        </div>
    )
};
