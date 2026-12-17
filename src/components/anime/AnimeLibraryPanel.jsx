import { useCallback, useState, useMemo } from 'react';
import { userLibraryService } from '../../api/userLibraryService.js';
import { useFetch, useFeedback } from '../../hooks/index.js';
import {
    useRatingsStore,
    selectUserRating,
    setUserRating,
    deleteUserRating
} from '../../store/index.js';
import { LIBRARY_STATUS_OPTIONS } from '../../constants/filterConstants.js';
import {
    Card,
    Badge,
    Button,
    Input,
    Select,
    FormField,
    EmptyState
} from '../../design-system/index.js';
import RatingCounter from './RatingCounter.jsx';
import './AnimeLibraryPanel.css';

export function AnimeLibraryPanel({
    animeId,
    animeTitle,
    totalEpisodesRaw,
    isUpcoming,
    animeScore = null,
    animeGenres = [],
    animePoster = '',
    animeSubtype = '',
    animeYear = null
}) {
    const storedRating = useRatingsStore(selectUserRating(animeId));

    const [libraryStatus, setLibraryStatus] = useState('plan_to_watch');
    const [episodesWatched, setEpisodesWatched] = useState(0);
    const [episodesInput, setEpisodesInput] = useState('0');
    const [notes, setNotes] = useState('');
    const [libraryRating, setLibraryRating] = useState(0);
    const [inLibrary, setInLibrary] = useState(false);
    const [feedback, showFeedback] = useFeedback();
    const [librarySaving, setLibrarySaving] = useState(false);

    const totalEpisodes = useMemo(() => {
        if (!totalEpisodesRaw) return null;
        const parsed = parseInt(totalEpisodesRaw, 10);
        return Number.isFinite(parsed) && parsed > 0 ? parsed : null;
    }, [totalEpisodesRaw]);

    const getLibraryEntry = useCallback(async (signal) => {
        const entry = await userLibraryService.getLibraryEntry(animeId, signal);
        if (entry && !signal?.aborted) {
            const score = entry.user_score !== undefined && entry.user_score !== null
                ? Number(entry.user_score)
                : 0;
            setUserRating(animeId, score);
        }
        return entry;
    }, [animeId]);

    const { data: libraryEntry, loading: libraryLoading } = useFetch(getLibraryEntry, [animeId]);
    const [prevSyncedKey, setPrevSyncedKey] = useState(null);
    const syncKey = libraryLoading ? null : `${animeId}:${libraryEntry?.updated_at ?? 'none'}`;

    if (syncKey && prevSyncedKey !== syncKey) {
        setPrevSyncedKey(syncKey);
        if (libraryEntry) {
            setInLibrary(true);
            setLibraryStatus(libraryEntry.status || 'plan_to_watch');
            const ep = Math.max(0, parseInt(libraryEntry.episodes_watched, 10) || 0);
            setEpisodesWatched(ep);
            setEpisodesInput(String(ep));
            setNotes(libraryEntry.notes || '');
            const score = libraryEntry.user_score !== undefined && libraryEntry.user_score !== null
                ? Number(libraryEntry.user_score)
                : 0;
            setLibraryRating(score);
        } else {
            setInLibrary(false);
            setLibraryRating(storedRating);
        }
    }

    if (isUpcoming) {
        return (
            <EmptyState
                variant="dashed"
                tone="info"
                padding="md"
                icon="📢"
                title="Тайтл в анонсі"
                description="Оцінювання та відлік переглянутих серій стануть доступними після прем'єри."
                className="Anime-detail-upcoming-notice"
            />
        );
    }

    const handleRatingChange = (newVal) => {
        setLibraryRating(newVal);
        setUserRating(animeId, newVal);
    };

    const handleStepDown = () => {
        const next = Math.max(0, episodesWatched - 1);
        setEpisodesWatched(next);
        setEpisodesInput(String(next));
    };

    const handleStepUp = () => {
        const max = totalEpisodes ?? Infinity;
        const next = Math.min(max, episodesWatched + 1);
        setEpisodesWatched(next);
        setEpisodesInput(String(next));
    };

    const handleMarkAllEpisodes = () => {
        if (!totalEpisodes) return;
        setEpisodesWatched(totalEpisodes);
        setEpisodesInput(String(totalEpisodes));
    };

    const handleEpisodesKeyDown = (e) => {
        if (['-', '+', 'e', 'E', '.', ','].includes(e.key)) {
            e.preventDefault();
        }
    };

    const handleEpisodesChange = (e) => {
        const raw = e.target.value;
        if (raw === '') {
            setEpisodesInput('');
            setEpisodesWatched(0);
            return;
        }

        const digits = raw.replace(/\D/g, '');
        if (!digits) {
            setEpisodesInput('');
            setEpisodesWatched(0);
            return;
        }

        let parsed = parseInt(digits, 10);
        if (Number.isNaN(parsed) || parsed < 0) {
            parsed = 0;
        }
        if (totalEpisodes !== null && parsed > totalEpisodes) {
            parsed = totalEpisodes;
        }

        setEpisodesInput(String(parsed));
        setEpisodesWatched(parsed);
    };

    const handleEpisodesBlur = () => {
        let parsed = parseInt(episodesInput, 10);
        if (Number.isNaN(parsed) || parsed < 0) {
            parsed = 0;
        }
        if (totalEpisodes !== null && parsed > totalEpisodes) {
            parsed = totalEpisodes;
        }
        setEpisodesWatched(parsed);
        setEpisodesInput(String(parsed));
    };

    const handleUpdateLibraryDetails = async () => {
        setLibrarySaving(true);
        const safeEpisodes = Math.max(
            0,
            totalEpisodes !== null ? Math.min(totalEpisodes, episodesWatched) : episodesWatched
        );
        setEpisodesWatched(safeEpisodes);
        setEpisodesInput(String(safeEpisodes));

        const normalizedGenres = Array.isArray(animeGenres)
            ? animeGenres
                .map((g) => (typeof g === 'string' ? g.trim() : String(g?.name || g?.title || '').trim()))
                .filter(Boolean)
            : [];

        const parsedKitsuScore = animeScore != null && !Number.isNaN(Number(animeScore)) && Number(animeScore) > 0
            ? Number(Number(animeScore).toFixed(2))
            : null;

        try {
            await userLibraryService.updateLibraryEntry(animeId, {
                title: animeTitle,
                user_score: libraryRating,
                status: libraryStatus,
                episodes_watched: safeEpisodes,
                notes,
                kitsu_score: parsedKitsuScore,
                genres: normalizedGenres,
                poster: animePoster || '',
                subtype: animeSubtype || '',
                release_year: animeYear ?? null
            });
            setUserRating(animeId, libraryRating);
            setInLibrary(true);
            showFeedback('✓ Дані бібліотеки успішно збережено');
        } catch (err) {
            showFeedback(err.message || 'Помилка збереження даних', true);
        } finally {
            setLibrarySaving(false);
        }
    };

    const handleDeleteFromLibrary = async () => {
        setLibrarySaving(true);
        try {
            await userLibraryService.deleteLibraryEntry(animeId);
            setInLibrary(false);
            setLibraryStatus('plan_to_watch');
            setEpisodesWatched(0);
            setEpisodesInput('0');
            setNotes('');
            setLibraryRating(0);
            deleteUserRating(animeId);
            showFeedback('Тайтл видалено з вашої бібліотеки');
        } catch (err) {
            showFeedback(err.message || 'Помилка видалення з бібліотеки', true);
        } finally {
            setLibrarySaving(false);
        }
    };

    return (
        <Card variant="surface" padding="sm" className="Anime-detail-library-box">
            <div className="Detail-library-header">
                <span className="Detail-library-title">📚 Моя бібліотека</span>
                {inLibrary && (
                    <Badge variant="success" size="sm">У списку</Badge>
                )}
            </div>

            <FormField label="Статус перегляду:" htmlFor="lib-status-select">
                <Select
                    id="lib-status-select"
                    size="sm"
                    options={LIBRARY_STATUS_OPTIONS}
                    value={libraryStatus}
                    onChange={(e) => setLibraryStatus(e.target.value)}
                    disabled={librarySaving}
                />
            </FormField>

            <FormField label="Переглянуто серій:" htmlFor="lib-episodes-input">
                <div className="Detail-library-episodes-row">
                    <Button
                        variant="outline"
                        size="sm"
                        iconOnly
                        onClick={handleStepDown}
                        disabled={librarySaving || episodesWatched <= 0}
                        title="Зменшити на 1"
                    >
                        −
                    </Button>
                    <Input
                        id="lib-episodes-input"
                        type="text"
                        size="sm"
                        fullWidth={false}
                        inputMode="numeric"
                        pattern="[0-9]*"
                        className="Detail-library-episodes-input"
                        value={episodesInput}
                        onChange={handleEpisodesChange}
                        onBlur={handleEpisodesBlur}
                        onKeyDown={handleEpisodesKeyDown}
                        disabled={librarySaving}
                    />
                    <Button
                        variant="outline"
                        size="sm"
                        iconOnly
                        onClick={handleStepUp}
                        disabled={librarySaving || (totalEpisodes !== null && episodesWatched >= totalEpisodes)}
                        title="Збільшити на 1"
                    >
                        +
                    </Button>
                    <span className="Detail-library-episodes-total">
                        / {totalEpisodes !== null ? `${totalEpisodes} сер.` : '?'}
                    </span>
                    {totalEpisodes !== null && (
                        <Button
                            variant="outline"
                            size="sm"
                            className="Detail-library-all-btn"
                            title="Позначити всі серії переглянутими"
                            onClick={handleMarkAllEpisodes}
                            disabled={librarySaving || episodesWatched === totalEpisodes}
                        >
                            Всі
                        </Button>
                    )}
                </div>
            </FormField>

            <FormField label={`Ваша оцінка: ${libraryRating > 0 ? `(${libraryRating}/10)` : ''}`}>
                <RatingCounter
                    key={animeId}
                    value={libraryRating}
                    onChange={handleRatingChange}
                    showSubmitButton={false}
                />
            </FormField>

            <FormField label="Нотатки та враження:" htmlFor="lib-notes-input">
                <Input
                    id="lib-notes-input"
                    multiline
                    rows={3}
                    size="sm"
                    placeholder="Залиште коментар або нотатку..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    disabled={librarySaving}
                />
            </FormField>

            <div className="Detail-library-actions">
                <Button
                    variant="primary"
                    size="sm"
                    fullWidth
                    loading={librarySaving}
                    onClick={handleUpdateLibraryDetails}
                >
                    {librarySaving ? 'Збереження...' : (inLibrary ? 'Зберегти зміни' : 'Додати в бібліотеку')}
                </Button>

                {inLibrary && (
                    <Button
                        variant="danger-outline"
                        size="sm"
                        onClick={handleDeleteFromLibrary}
                        disabled={librarySaving}
                        title="Видалити запис з локальної бази"
                    >
                        Видалити
                    </Button>
                )}
            </div>

            {feedback && (
                <Badge
                    variant={feedback.isError ? 'danger' : 'success'}
                    size="md"
                    className="Detail-library-feedback"
                    role="status"
                >
                    {feedback.message}
                </Badge>
            )}
        </Card>
    );
}

export default AnimeLibraryPanel;
