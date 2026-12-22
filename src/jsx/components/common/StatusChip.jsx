import { chipClassFor } from './statusColors';

/**
 * Status chip from the UI kit (slide 2), display only.
 * Usage: <StatusChip status="pending" />
 * Colours come from statusColors.js. To let the admin change the status, use StatusMenu.
 */
const StatusChip = ({ status }) => (
    <span className={`chip ${chipClassFor(status)}`}>{status}</span>
);

export default StatusChip;
