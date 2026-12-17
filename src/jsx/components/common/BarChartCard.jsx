/**
 * Simple gradient bar chart card (design: Admin → Enrollments per month).
 * Bars are scaled to the highest value; hover a bar to see its label and value.
 * Fills the height of its grid cell, so it lines up with the card next to it.
 *
 * Usage:
 *   <BarChartCard title="Enrollments per month"
 *     data={[{ label: 'Jun', value: 12 }, { label: 'Jul', value: 18 }]} />
 *   showLabels: also print the labels under the bars (the design hides them)
 */
const BarChartCard = ({ title, data = [], loading = false, showLabels = false }) => {
    const max = Math.max(1, ...data.map((d) => d.value));

    return (
        <div className="card h-100 mb-0">
            <div className="card-body">
                <h3 className="mb-2">{title}</h3>
                {loading ? (
                    <p className="mb-0">Loading…</p>
                ) : (
                    <>
                        <div className="bar-chart">
                            {data.map((d) => (
                                <span
                                    key={d.label}
                                    className="bar-chart-bar"
                                    style={{ height: `${(d.value / max) * 100}%` }}
                                    title={`${d.label}: ${d.value}`}
                                />
                            ))}
                        </div>
                        {showLabels && (
                            <div className="bar-chart-labels">
                                {data.map((d) => <span key={d.label}>{d.label}</span>)}
                            </div>
                        )}
                    </>
                )}
            </div>
        </div>
    );
};

export default BarChartCard;
