/**
 * Which chip colour each status uses. Shared by StatusChip and StatusMenu,
 * so a status always has the same colour everywhere.
 *   green  approved / active / present
 *   amber  pending / late
 *   blue   interview (and anything unknown)
 *   red    rejected / absent
 *   grey   inactive
 */
export const STATUS_TO_CHIP = {
    approved: 'chip-success',
    active: 'chip-success',
    present: 'chip-success',
    pending: 'chip-warning',
    late: 'chip-warning',
    interview: 'chip-info',
    rejected: 'chip-danger',
    absent: 'chip-danger',
    inactive: 'chip-muted',
};

export const chipClassFor = (status) => STATUS_TO_CHIP[status] || 'chip-info';
