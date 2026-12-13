/**
 * Pill tabs with counts (design: Admin → Users "All 142 · Admins 3 · ...").
 * Controlled: the parent keeps the active value.
 *
 * Usage:
 *   <FilterTabs
 *     tabs={[{ value: 'all', label: 'All', count: 7 }, { value: 'student', label: 'Students', count: 4 }]}
 *     value={tab} onChange={setTab} />
 */
const FilterTabs = ({ tabs, value, onChange }) => (
    <div className="filter-tabs" role="tablist">
        {tabs.map((tab) => (
            <button
                key={tab.value}
                type="button"
                role="tab"
                aria-selected={value === tab.value}
                className={value === tab.value ? 'is-active' : ''}
                onClick={() => onChange(tab.value)}
            >
                {tab.label}{tab.count !== undefined ? ` ${tab.count}` : ''}
            </button>
        ))}
    </div>
);

export default FilterTabs;
