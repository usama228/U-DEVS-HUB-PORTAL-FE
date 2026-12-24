import { useMemo } from 'react';

import { WEEK_DAYS, formatTimeRange, toMinutes } from '../../../constants/schedule';

/**
 * Weekly timetable: one row per class time, one column per day (Mon–Sat),
 * a coloured .class-pill for every class in that slot.
 * Used by Admin → Classes and Student → Class timings.
 *
 * Usage:
 *   <Timetable classes={classes} loading={loading} />
 *   classes come from ClassService: { id, code, course, instructor, days, startTime, endTime }
 *
 * Pill colour follows the class code prefix (FS, GD, EC, AI); see .class-pill in _udevs-kit.scss.
 */
const pillClass = (code = '') => `class-pill is-${code.split('-')[0].toLowerCase()}`;

const Timetable = ({ classes = [], loading = false, emptyText = 'No classes scheduled yet.' }) => {
    // Group classes by their exact time, earliest first
    const rows = useMemo(() => {
        const byTime = new Map();
        classes.forEach((item) => {
            const key = `${item.startTime}-${item.endTime}`;
            if (!byTime.has(key)) byTime.set(key, { key, start: item.startTime, end: item.endTime, items: [] });
            byTime.get(key).items.push(item);
        });
        return [...byTime.values()].sort((a, b) => toMinutes(a.start) - toMinutes(b.start));
    }, [classes]);

    if (loading) return <p className="text-caption text-center py-4 mb-0">Loading...</p>;
    if (rows.length === 0) return <p className="text-caption text-center py-4 mb-0">{emptyText}</p>;

    return (
        <div className="table-responsive">
            <table className="table udevs-timetable align-middle mb-0">
                <thead>
                    <tr>
                        <th scope="col">Time</th>
                        {WEEK_DAYS.map((day) => (
                            <th key={day} scope="col">{day}</th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {rows.map((row) => (
                        <tr key={row.key}>
                            <th scope="row">{formatTimeRange(row.start, row.end)}</th>
                            {WEEK_DAYS.map((day) => (
                                <td key={day}>
                                    {row.items
                                        .filter((item) => item.days.includes(day))
                                        .map((item) => (
                                            <span
                                                key={item.id}
                                                className={pillClass(item.code)}
                                                title={`${item.code} · ${item.course} · ${item.instructor}`}
                                            >
                                                {item.code}
                                            </span>
                                        ))}
                                </td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default Timetable;
