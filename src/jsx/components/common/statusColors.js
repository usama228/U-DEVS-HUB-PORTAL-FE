/**
 * Which chip colour each status uses. Shared by StatusChip and StatusMenu,
 * so a status always has the same colour everywhere.
 *   green  approved / active / present / hired
 *   amber  pending / late / offered
 *   blue   applied / screening / interview (and anything unknown)
 *   red    rejected / absent
 *   grey   inactive
 */
export const STATUS_TO_CHIP = {
    approved: 'chip-success',
    active: 'chip-success',
    present: 'chip-success',
    hired: 'chip-success',
    offered: 'chip-warning',
    pending: 'chip-warning',
    late: 'chip-warning',
    interview: 'chip-info',
    rejected: 'chip-danger',
    absent: 'chip-danger',
    inactive: 'chip-muted',
};

export const chipClassFor = (status) => STATUS_TO_CHIP[status] || 'chip-info';
