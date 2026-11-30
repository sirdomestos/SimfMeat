// Мелкие общие элементы админки

export function RowButtons({ index, length, onMove, onRemove, removeLabel = 'Удалить' }) {
    return (
        <div className="adm-row-buttons">
            <button type="button" className="adm-icon-btn" disabled={index === 0}
                onClick={() => onMove(-1)} aria-label="Переместить выше" title="Выше">↑</button>
            <button type="button" className="adm-icon-btn" disabled={index === length - 1}
                onClick={() => onMove(1)} aria-label="Переместить ниже" title="Ниже">↓</button>
            <button type="button" className="adm-icon-btn adm-danger"
                onClick={onRemove} aria-label={removeLabel} title={removeLabel}>✕</button>
        </div>
    );
}

export function Field({ label, children }) {
    return (
        <label className="adm-field">
            <span className="adm-label">{label}</span>
            {children}
        </label>
    );
}

export function Section({ title, hint, action, children }) {
    return (
        <section className="adm-section">
            <div className="adm-section-head">
                <div>
                    <h2>{title}</h2>
                    {hint && <p className="adm-hint">{hint}</p>}
                </div>
                {action}
            </div>
            {children}
        </section>
    );
}

const ICON_OPTIONS = [
    ['pig', 'Свинья'], ['flask', 'Колба'], ['scales', 'Весы'], ['flame', 'Огонь'],
    ['beef', 'Мясо'], ['ham', 'Окорок'], ['check', 'Галочка'], ['leaf', 'Лист'],
    ['shield', 'Щит'], ['knife', 'Нож'], ['box', 'Коробка'],
];

export function IconSelect({ value, onChange }) {
    return (
        <select value={value} onChange={(e) => onChange(e.target.value)}>
            {ICON_OPTIONS.map(([key, name]) => <option key={key} value={key}>{name}</option>)}
        </select>
    );
}
