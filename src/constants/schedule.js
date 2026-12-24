/**
 * Class timing helpers, shared by Timetable, Admin Classes and the student pages.
 * Times are stored as 24-hour 'HH:MM' strings ('17:00').
 */

export const WEEK_DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

/** '17:30' -> 1050 (minutes after midnight) */
export const toMinutes = (time) => {
    const [hours, minutes] = (time || '0:0').split(':').map(Number);
    return hours * 60 + minutes;
};

/** '17:00' -> '5:00 PM' */
export const formatTime = (time) => {
    if (!time) return '';
    const [hours, minutes] = time.split(':').map(Number);
    const suffix = hours >= 12 ? 'PM' : 'AM';
    const hour12 = ((hours + 11) % 12) + 1;
    return `${hour12}:${String(minutes).padStart(2, '0')} ${suffix}`;
};

/** ('17:00', '19:00') -> '5:00 PM to 7:00 PM' */
export const formatTimeRange = (start, end) =>
    start && end ? `${formatTime(start)} to ${formatTime(end)}` : '';
