import { FormField } from './FormField.jsx';
import { Input } from '../atoms/Input.jsx';
import { Select } from '../atoms/Select.jsx';
import { Button } from '../atoms/Button.jsx';

export default {
    title: 'Design System/Molecules/FormField',
    component: FormField,
    tags: ['autodocs']
};

export const WithHint = {
    render: () => (
        <div style={{ maxWidth: '24rem' }}>
            <FormField
                label="Ім'я користувача"
                htmlFor="demo-username"
                required
                hint="Від 3 до 30 символів."
                hintId="demo-username-hint"
            >
                <Input
                    id="demo-username"
                    placeholder="Anime Fan"
                    aria-describedby="demo-username-hint"
                />
            </FormField>
        </div>
    )
};

export const WithValidationError = {
    render: () => (
        <div style={{ maxWidth: '24rem' }}>
            <FormField
                label="Рік випуску"
                htmlFor="demo-year"
                error="Рік має бути 4-значним числом від 1917 до 2035"
                errorId="demo-year-err"
            >
                <Input
                    id="demo-year"
                    type="number"
                    defaultValue="999"
                    invalid
                    aria-describedby="demo-year-err"
                />
            </FormField>
        </div>
    )
};

export const WithHeaderActionAndSelect = {
    render: () => (
        <div style={{ maxWidth: '24rem' }}>
            <FormField
                label="Статус перегляду"
                htmlFor="demo-status"
                headerAction={<Button variant="ghost" size="sm">Скинути</Button>}
            >
                <Select
                    id="demo-status"
                    options={[
                        { value: 'watching', label: 'Дивлюсь' },
                        { value: 'completed', label: 'Переглянуто' },
                        { value: 'plan_to_watch', label: 'У планах' }
                    ]}
                />
            </FormField>
        </div>
    )
};
