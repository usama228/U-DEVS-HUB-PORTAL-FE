/**
 * Stat card from the UI kit (slide 2): big number + label.
 * Usage: <StatCard value={128} label="Students" loading={false} />
 */
const StatCard = ({ value, label, loading = false }) => (
    <div className="stat-card h-100">
        <span className="stat-value">{loading ? '…' : value}</span>
        <span className="stat-label">{label}</span>
    </div>
);

export default StatCard;
