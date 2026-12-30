/**
 * Recruitment stages: the ONE list for the board columns and the status filter.
 * Admin and HR recruitment pages both use it.
 *
 *   import { RECRUITMENT_STAGES } from '../../../constants/recruitment';
 */
export const RECRUITMENT_STAGES = [
    { key: 'applied', label: 'Applied' },
    { key: 'screening', label: 'Screening' },
    { key: 'interview', label: 'Interview' },
    { key: 'offered', label: 'Offered' },
    { key: 'hired', label: 'Hired' },
];

// 'YYYY-MM' of today, to match against 'YYYY-MM-DD' dates
const thisMonth = () => {
    const now = new Date();
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
};

/**
 * The four recruitment stat cards: ONE calculation for the Recruitment page and HR Overview,
 * so both always show the same numbers. Pass every candidate, not a filtered list.
 *   getRecruitmentStats(candidates) -> [{ key, label, value }]
 */
export const getRecruitmentStats = (candidates) => {
    const month = thisMonth();
    const countStatus = (status) => candidates.filter((c) => c.status === status).length;
    return [
        { key: 'total', label: 'Total candidates', value: candidates.length },
        { key: 'interview', label: 'In interview', value: countStatus('interview') },
        { key: 'offered', label: 'Offers pending', value: countStatus('offered') },
        {
            key: 'hired',
            label: 'Hired this month',
            value: candidates.filter((c) => c.status === 'hired' && c.hiredOn?.startsWith(month)).length,
        },
    ];
};
