/**
 * Recent activity list card (design: Admin overview → Recent activity).
 * Fills the height of its grid cell, so it lines up with the card next to it.
 *
 * Usage: <ActivityCard title="Recent activity" items={[{ id: 1, text: 'Class FS-01 created', time: '2h' }]} />
 *   showTime: also print each item's time on the right (the design hides it)
 */
const ActivityCard = ({ title, items = [], loading = false, emptyText = 'No activity yet.', showTime = false }) => (
    <div className="card h-100 mb-0">
        <div className="card-body">
            <h3 className="mb-2">{title}</h3>
            {loading && <p className="mb-0">Loading…</p>}
            {!loading && items.length === 0 && <p className="mb-0">{emptyText}</p>}
            {!loading && items.length > 0 && (
                <ul className="activity-list">
                    {items.map((item) => (
                        <li key={item.id}>
                            <span>{item.text}</span>
                            {showTime && item.time && <small>{item.time}</small>}
                        </li>
                    ))}
                </ul>
            )}
        </div>
    </div>
);

export default ActivityCard;
