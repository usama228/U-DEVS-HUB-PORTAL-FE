/**
 * Status chip from the UI kit (slide 2).
 * Usage: <StatusChip status="pending" />
 * Colours: approved/active/present → green, pending/late → amber,
 *          interview → blue, rejected/absent → red.
 */
const STATUS_TO_CHIP = {
    approved: 'chip-success',
    active: 'chip-success',
    present: 'chip-success',
    pending: 'chip-warning',
    late: 'chip-warning',
    interview: 'chip-info',
    rejected: 'chip-danger',
    absent: 'chip-danger',
};

const StatusChip = ({ status }) => (
    <span className={`chip ${STATUS_TO_CHIP[status] || 'chip-info'}`}>{status}</span>
);

export default StatusChip;
