import { EmptyState } from './EmptyState.jsx';
import { Button } from '../atoms/Button.jsx';

export default {
    title: 'Design System/Molecules/EmptyState',
    component: EmptyState,
    tags: ['autodocs'],
    argTypes: {
        tone: { control: 'inline-radio', options: ['neutral', 'danger', 'info'] },
        variant: { control: 'inline-radio', options: ['surface', 'dashed', 'subtle'] }
    }
};

export const EmptySearch = {
    args: {
        icon: '🔍',
        title: 'Нічого не знайдено',
        description: 'За вказаними фільтрами не знайдено жодного запису. Спробуйте змінити критерії пошуку.',
        actions: <Button variant="danger-outline">Скинути фільтри</Button>
    }
};

export const ErrorAlert = {
    args: {
        icon: '⚠️',
        tone: 'danger',
        title: 'Не вдалося завантажити дані',
        description: 'Сервер тимчасово не відповідає. Перевірте підключення та спробуйте ще раз.',
        actions: (
            <>
                <Button variant="primary">Спробувати знову</Button>
                <Button variant="secondary">На головну</Button>
            </>
        )
    }
};

export const InfoDashedPlaceholder = {
    args: {
        icon: '📢',
        tone: 'info',
        variant: 'dashed',
        title: 'Контент в анонсі',
        description: 'Додаткові дії стануть доступними після офіційного релізу.',
        badge: 'Скоро'
    }
};
