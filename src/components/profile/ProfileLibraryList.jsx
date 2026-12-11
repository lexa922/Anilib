import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { userLibraryService } from '../../api/userLibraryService.js';
import { deleteUserRating } from '../../store/index.js';
import { useFeedback } from '../../hooks/index.js';
import { LIBRARY_STATUS_LABELS, getLibraryStatusVariant } from '../../constants/filterConstants.js';
import { ROUTES, buildAnimeDetailPath } from '../../router/routes.js';
import { Card, Badge, Button, Chip, EmptyState } from '../../design-system/index.js';
import './ProfileLibraryList.css';

export function ProfileLibraryList({ libraryItems = [], onDeleted }) {
    const [libraryFilter, setLibraryFilter] = useState('all');
    const [confirmDeleteId, setConfirmDeleteId] = useState(null);
    const [actionFeedback, showActionFeedback] = useFeedback();

    const filteredItems = useMemo(() => {
        if (!Array.isArray(libraryItems)) return [];
        if (libraryFilter === 'all') return libraryItems;
        return libraryItems.filter((item) => item.status === libraryFilter);
    }, [libraryItems, libraryFilter]);

    const handleDeleteItem = async (itemId, e) => {
        e.preventDefault();
        e.stopPropagation();
        if (confirmDeleteId !== itemId) {
            setConfirmDeleteId(itemId);
            return;
        }
        try {
            await userLibraryService.deleteLibraryEntry(itemId);
            setConfirmDeleteId(null);
            deleteUserRating(itemId);
            if (onDeleted) onDeleted();
        } catch (err) {
            setConfirmDeleteId(null);
            showActionFeedback(err.message || 'Помилка видалення з бібліотеки', true, false);
        }
    };

    return (
        <div className="Profile-library-box">
            <div className="Profile-library-header">
                <h3 className="Profile-library-title">
                    Моя бібліотека тайтлів ({filteredItems.length})
                </h3>

                <div className="Profile-library-filters" role="group" aria-label="Фільтр статусу бібліотеки">
                    {['all', 'watching', 'completed', 'plan_to_watch', 'dropped'].map((statusKey) => (
                        <Chip
                            key={statusKey}
                            size="sm"
                            selected={libraryFilter === statusKey}
                            onClick={() => setLibraryFilter(statusKey)}
                        >
                            {statusKey === 'all' ? 'Всі' : LIBRARY_STATUS_LABELS[statusKey]}
                        </Chip>
                    ))}
                </div>
            </div>

            {actionFeedback && (
                <Badge
                    variant={actionFeedback.isError ? 'danger' : 'success'}
                    size="md"
                    className="Profile-list-feedback"
                    role="status"
                >
                    {actionFeedback.message}
                </Badge>
            )}

            {filteredItems.length === 0 ? (
                <EmptyState
                    variant="dashed"
                    icon="📭"
                    title="У цій категорії поки що немає збережених тайтлів"
                    description="Ви можете відкрити будь-яке аніме з каталогу та додати його до власної бібліотеки."
                    actions={
                        <Button as={Link} to={ROUTES.HOME} variant="primary" size="md">
                            Перейти до каталогу аніме
                        </Button>
                    }
                />
            ) : (
                <div className="Profile-library-list">
                    {filteredItems.map((item) => (
                        <Card key={item.id} as="article" variant="default" padding="sm" className="Profile-library-item">
                            <div className="Item-main-info">
                                <Link to={buildAnimeDetailPath(item.id)} className="Item-title-link">
                                    {item.title}
                                </Link>
                                <div className="Item-meta-row">
                                    <Badge variant={getLibraryStatusVariant(item.status)} size="sm" dot>
                                        {LIBRARY_STATUS_LABELS[item.status] || item.status}
                                    </Badge>
                                    <span className="Item-episodes">
                                        Епізоди: {item.episodes_watched} сер.
                                    </span>
                                    {item.user_score > 0 && (
                                        <Badge variant="warning" size="sm">
                                            ★ {item.user_score}/10
                                        </Badge>
                                    )}
                                </div>
                                {item.notes && (
                                    <p className="Item-notes">"{item.notes}"</p>
                                )}
                            </div>

                            <div className="Item-actions">
                                <Button
                                    as={Link}
                                    to={buildAnimeDetailPath(item.id)}
                                    variant="outline"
                                    size="sm"
                                >
                                    Деталі →
                                </Button>

                                {confirmDeleteId === item.id ? (
                                    <>
                                        <Button
                                            variant="danger"
                                            size="sm"
                                            onClick={(e) => handleDeleteItem(item.id, e)}
                                            title="Підтвердити видалення"
                                        >
                                            Підтвердити
                                        </Button>
                                        <Button
                                            variant="secondary"
                                            size="sm"
                                            onClick={(e) => {
                                                e.preventDefault();
                                                e.stopPropagation();
                                                setConfirmDeleteId(null);
                                            }}
                                        >
                                            Скасувати
                                        </Button>
                                    </>
                                ) : (
                                    <Button
                                        variant="danger-outline"
                                        size="sm"
                                        iconOnly
                                        onClick={(e) => handleDeleteItem(item.id, e)}
                                        title="Видалити з бібліотеки"
                                        aria-label={`Видалити ${item.title} з бібліотеки`}
                                    >
                                        ✕
                                    </Button>
                                )}
                            </div>
                        </Card>
                    ))}
                </div>
            )}
        </div>
    );
}

export default ProfileLibraryList;
