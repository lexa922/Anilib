import { useState } from 'react';
import { useProfileStore, selectUserProfile } from '../../store/index.js';
import { useFeedback, useUpdateUserProfile } from '../../hooks/index.js';
import { Card, Badge, Button, Input, FormField } from '../../design-system/index.js';
import './ProfileEditorCard.css';

const AVATAR_PRESETS = [
    { label: 'AniBot', url: 'https://api.dicebear.com/7.x/bottts/svg?seed=AniLib' },
    { label: 'Felix', url: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Felix' },
    { label: 'Aria', url: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Aria' },
    { label: 'Kuro', url: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Kuro' },
    { label: 'Sakura', url: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Sakura' },
    { label: 'Star', url: 'https://api.dicebear.com/7.x/thumbs/svg?seed=Star' }
];

export function ProfileEditorCard() {
    const profile = useProfileStore(selectUserProfile);
    const { updateProfile, isUpdating } = useUpdateUserProfile();

    const [prevProfile, setPrevProfile] = useState(profile);
    const [username, setUsername] = useState(profile.username || '');
    const [avatarUrl, setAvatarUrl] = useState(profile.avatarUrl || '');
    const [bio, setBio] = useState(profile.bio || '');
    const [isDirty, setIsDirty] = useState(false);
    const [saveFeedback, showSaveFeedback] = useFeedback();

    if (prevProfile !== profile) {
        setPrevProfile(profile);
        if (!isDirty) {
            setUsername(profile.username || '');
            setAvatarUrl(profile.avatarUrl || '');
            setBio(profile.bio || '');
        }
    }

    const handleUpdateProfile = async (e) => {
        e.preventDefault();
        const trimmedName = username.trim();
        if (!trimmedName) {
            showSaveFeedback("Ім'я користувача не може бути порожнім", true, false);
            return;
        }

        try {
            await updateProfile({
                username: trimmedName,
                avatarUrl: avatarUrl.trim(),
                bio: bio.trim()
            });
            setIsDirty(false);
            showSaveFeedback('✓ Профіль успішно збережено в базі даних!', false);
        } catch (err) {
            showSaveFeedback(
                err.message || 'Не вдалося зберегти профіль на сервері (перевірте npm run server)',
                true,
                false
            );
        }
    };

    return (
        <Card as="aside" variant="surface" padding="md" className="Profile-user-card">
            <div className="Profile-avatar-preview-wrap">
                <img
                    src={avatarUrl || profile.avatarUrl || AVATAR_PRESETS[0].url}
                    alt="Avatar"
                    className="Profile-avatar-preview"
                    onError={(e) => {
                        e.target.src = AVATAR_PRESETS[0].url;
                    }}
                />
                <div className="Profile-user-info-text">
                    <h2 className="Profile-username-display">{username || profile.username || 'Anime Fan'}</h2>
                    <p className="Profile-bio-display">{bio || profile.bio || 'Учасник спільноти AniLib'}</p>
                </div>
            </div>

            <form className="Profile-form" onSubmit={handleUpdateProfile}>
                <h3 className="Profile-section-title">Налаштування профілю</h3>

                <FormField label="Ім'я користувача:" htmlFor="profile-username" required>
                    <Input
                        id="profile-username"
                        type="text"
                        size="md"
                        value={username}
                        onChange={(e) => {
                            setUsername(e.target.value);
                            setIsDirty(true);
                        }}
                        placeholder="Ваш нікнейм..."
                        maxLength={30}
                        disabled={isUpdating}
                    />
                </FormField>

                <FormField label="Оберіть аватарку з пресетів:">
                    <div className="Profile-presets-list">
                        {AVATAR_PRESETS.map((preset) => (
                            <Button
                                key={preset.url}
                                variant="outline"
                                size="sm"
                                active={avatarUrl === preset.url}
                                className="Profile-preset-btn"
                                onClick={() => {
                                    setAvatarUrl(preset.url);
                                    setIsDirty(true);
                                }}
                                title={preset.label}
                                aria-pressed={avatarUrl === preset.url}
                            >
                                <img src={preset.url} alt={preset.label} />
                            </Button>
                        ))}
                    </div>
                </FormField>

                <FormField label="Або вкажіть пряме посилання на аватарку (URL):" htmlFor="profile-avatar-url">
                    <Input
                        id="profile-avatar-url"
                        type="url"
                        size="md"
                        value={avatarUrl}
                        onChange={(e) => {
                            setAvatarUrl(e.target.value);
                            setIsDirty(true);
                        }}
                        placeholder="https://example.com/avatar.jpg"
                        autoCorrect="off"
                        autoCapitalize="none"
                        spellCheck={false}
                        disabled={isUpdating}
                    />
                </FormField>

                <FormField label="Про себе / Статус:" htmlFor="profile-bio">
                    <Input
                        id="profile-bio"
                        multiline
                        rows={3}
                        size="md"
                        value={bio}
                        onChange={(e) => {
                            setBio(e.target.value);
                            setIsDirty(true);
                        }}
                        placeholder="Розкажіть про свої улюблені жанри чи тайтли..."
                        maxLength={200}
                        disabled={isUpdating}
                    />
                </FormField>

                <Button
                    type="submit"
                    variant="primary"
                    size="md"
                    fullWidth
                    loading={isUpdating}
                >
                    {isUpdating ? 'Збереження...' : 'Зберегти профіль'}
                </Button>

                {saveFeedback && (
                    <Badge
                        variant={saveFeedback.isError ? 'danger' : 'success'}
                        size="md"
                        className="Profile-feedback-badge"
                        role="status"
                    >
                        {saveFeedback.message}
                    </Badge>
                )}
            </form>
        </Card>
    );
}

export default ProfileEditorCard;
