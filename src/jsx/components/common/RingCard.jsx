/**
 * Card with a circular progress ring (design: Student → Attendance 86%).
 * Usage: <RingCard value={86} title="Attendance" text="31 present · 3 absent" />
 */
const RingCard = ({ value, title, text }) => {
    const percent = Math.max(0, Math.min(100, Math.round(value)));

    return (
        <div className="card">
            <div className="card-body ring-card">
                <div
                    className="ring"
                    style={{ '--ring-value': `${percent}%` }}
                    role="img"
                    aria-label={`${title}: ${percent}%`}
                >
                    <span className="ring-inner">{percent}%</span>
                </div>
                <div>
                    <h3>{title}</h3>
                    {text && <p>{text}</p>}
                </div>
            </div>
        </div>
    );
};

export default RingCard;
