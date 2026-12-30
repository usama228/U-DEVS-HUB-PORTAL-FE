/**
 * HrDashboardService: data for HR → Overview.
 *
 * It keeps no data of its own. It reads RecruitmentService and ActivityLogService
 * (the same data as the Recruitment and Activity log pages), so the overview always
 * matches them.
 *
 * Returns:
 *   {
 *     stats:            [{ key, label, value }]   same four cards as the Recruitment page
 *     pipeline:         [{ label, value }]        candidates per stage, for BarChartCard
 *     nextStep:         { title, text } or null   the stage that needs HR's attention
 *     recentCandidates: newest candidates first (max 5)
 *     recentActivity:   [{ id, text, time }]      for ActivityCard (max 4)
 *   }
 */
import { RECRUITMENT_STAGES, getRecruitmentStats } from '../constants/recruitment';
import { getActivityLogs } from './ActivityLogService';
import { getRecruitmentCandidates } from './RecruitmentService';

const RECENT_CANDIDATES = 5;
const RECENT_ACTIVITY = 4;

// The stage HR should act on first, and the text for it. The first stage with candidates wins.
const NEXT_STEPS = [
    { key: 'interview', title: (n) => `${n} waiting for an interview`, text: 'Hold the interview, then move them to Offered or out of the pipeline.' },
    { key: 'offered', title: (n) => `${n} offer waiting for an answer`, text: 'Follow up, then move them to Hired.' },
    { key: 'screening', title: (n) => `${n} in screening`, text: 'Review their CV and invite the good ones to an interview.' },
    { key: 'applied', title: (n) => `${n} new application${n === 1 ? '' : 's'}`, text: 'Review them and move them to Screening.' },
];

const getNextStep = (candidates) => {
    for (const step of NEXT_STEPS) {
        const count = candidates.filter((c) => c.status === step.key).length;
        if (count > 0) return { title: step.title(count), text: step.text };
    }
    return null;
};

/** GET everything HR → Overview shows */
export async function getHrOverview() {
    const [candidates, logs] = await Promise.all([getRecruitmentCandidates(), getActivityLogs()]);

    return {
        stats: getRecruitmentStats(candidates),
        pipeline: RECRUITMENT_STAGES.map((stage) => ({
            label: stage.label,
            value: candidates.filter((c) => c.status === stage.key).length,
        })),
        nextStep: getNextStep(candidates),
        recentCandidates: [...candidates]
            .sort((a, b) => (b.appliedOn || '').localeCompare(a.appliedOn || ''))
            .slice(0, RECENT_CANDIDATES),
        recentActivity: logs.slice(0, RECENT_ACTIVITY).map((log) => ({
            id: log.id,
            text: `${log.by}: ${log.action}`,
            time: log.when,
        })),
    };
}
