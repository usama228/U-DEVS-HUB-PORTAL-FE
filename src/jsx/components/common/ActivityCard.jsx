/**
 * Recent activity list card (design: Admin overview → Recent activity).
 * Usage: <ActivityCard title="Recent activity" items={[{ id: 1, text: 'Class FS-01 created', time: '2h' }]} />
 */
const ActivityCard = ({ title, items = [], loading = false, emptyText = 'No activity yet.' }) => (
    <div className="card">
        <div className="card-body">
            <h3 className="mb-2">{title}</h3>
            {loading && <p className="mb-0">Loading…</p>}
            {!loading && items.length === 0 && <p className="mb-0">{emptyText}</p>}
            {!loading && items.length > 0 && (
                <ul className="activity-list">
                    {items.map((item) => (
                        <li key={item.id}>
                            <span>{item.text}</span>
                            {item.time && <small>{item.time}</small>}
                        </li>
                    ))}
                </ul>
            )}
        </div>
    </div>
);

export default ActivityCard;
