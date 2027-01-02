import { getInstructorClasses } from './InstructorClassesService';
import { formatTimeRange } from '../constants/schedule';

const TODAY_NAMES = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export const getInstructorOverview = async () => {
    const classes = await getInstructorClasses();
    const today = TODAY_NAMES[new Date().getDay()];
    const todayClasses = classes.filter((item) => item.days.includes(today));

    // TODO(backend): student count and average attendance come from the API; shown as '—' until then.
    return {
        stats: {
            myClasses: classes.length,
            students: '—',
            todayClasses: todayClasses.length,
            avgAttendance: '—',
        },
        todayClass: todayClasses[0]
            ? {
                  id: todayClasses[0].id,
                  classCode: todayClasses[0].code,
                  className: todayClasses[0].course,
                  time: formatTimeRange(todayClasses[0].startTime, todayClasses[0].endTime),
                  mode: todayClasses[0].mode,
              }
            : null,
        classes: classes.map((item) => ({
            id: item.id,
            classCode: item.code,
            days: item.days,
            time: formatTimeRange(item.startTime, item.endTime),
        })),
    };
};
