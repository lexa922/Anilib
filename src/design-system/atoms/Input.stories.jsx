import { Input } from './Input.jsx';

export default {
    title: 'Design System/Atoms/Input',
    component: Input,
    tags: ['autodocs'],
    argTypes: {
        size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
        invalid: { control: 'boolean' },
        disabled: { control: 'boolean' },
        multiline: { control: 'boolean' }
    }
};

export const Default = {
    args: {
        placeholder: 'Введіть текст...',
        size: 'md'
    }
};

export const StatesAndVariants = {
    render: () => (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)', maxWidth: '24rem' }}>
            <Input size="sm" placeholder="Small input" />
            <Input size="md" placeholder="Medium input with icon" startAdornment="🔍" />
            <Input size="lg" placeholder="Large input" />
            <Input invalid defaultValue="9999" placeholder="Invalid state" />
            <Input disabled defaultValue="Disabled value" />
            <Input multiline rows={3} placeholder="Багаторядковий коментар..." />
        </div>
    )
};
