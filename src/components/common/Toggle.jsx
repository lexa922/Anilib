import { useTheme } from '../../context/index.js';
import { Switch } from '../../design-system/index.js';

function Toggle({ isChecked, onToggle }) {
    const { isDark, toggleTheme } = useTheme();

    const checked = isChecked !== undefined ? isChecked : isDark;
    const handleToggle = onToggle || toggleTheme;

    return (
        <Switch
            checked={checked}
            onChange={(nextChecked) => handleToggle(nextChecked)}
            startIcon={checked ? '🌙' : '☀️'}
            label={checked ? 'Темна' : 'Світла'}
            title={checked ? 'Перемкнути на світлу тему' : 'Перемкнути на темну тему'}
            aria-label={checked ? 'Перемкнути на світлу тему' : 'Перемкнути на темну тему'}
        />
    );
}

export default Toggle;
