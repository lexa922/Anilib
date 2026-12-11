import { SORT_OPTIONS } from '../../constants/sortOptions.js';
import { Select } from '../../design-system/index.js';
import './SortControl.css';

function SortControl({ sort, onSortChange, disabled = false }) {
    return (
        <div className="sort-control-container">
            <label htmlFor="anime-sort-select" className="sort-control-label">
                <span className="sort-icon" aria-hidden="true">⇅</span>
                <span>Сортування:</span>
            </label>
            <Select
                id="anime-sort-select"
                size="sm"
                fullWidth={false}
                options={SORT_OPTIONS}
                value={sort}
                onChange={(e) => onSortChange(e.target.value)}
                disabled={disabled}
                aria-label="Оберіть порядок сортування аніме"
            />
        </div>
    );
}

export default SortControl;
