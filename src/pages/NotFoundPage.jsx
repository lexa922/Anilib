import { Link } from 'react-router-dom';
import { ROUTES } from '../router/routes.js';
import { Button, EmptyState } from '../design-system/index.js';
import './NotFoundPage.css';

export function NotFoundPage() {
    return (
        <div className="NotFound-page">
            <EmptyState
                badge="404"
                title="Сторінку не знайдено"
                description="Сторінка, яку ви шукаєте, не існує, була переміщена або видалена."
                className="NotFound-card"
                actions={
                    <Button as={Link} to={ROUTES.HOME} variant="primary" size="md">
                        ← Повернутися до каталогу
                    </Button>
                }
            />
        </div>
    );
}

export default NotFoundPage;
