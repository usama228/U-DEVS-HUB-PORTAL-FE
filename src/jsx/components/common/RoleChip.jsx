/**
 * A user's role as a coloured chip (design: Users and People tables).
 *   student blue · instructor green · hr amber · admin red
 *
 * Usage:
 *   <RoleChip role={user.role} />
 */
const ROLE_CHIP = {
    student: 'chip-info',
    instructor: 'chip-success',
    hr: 'chip-warning',
    admin: 'chip-danger',
};

const RoleChip = ({ role }) => <span className={`chip ${ROLE_CHIP[role] || 'chip-muted'}`}>{role || '—'}</span>;

export default RoleChip;
