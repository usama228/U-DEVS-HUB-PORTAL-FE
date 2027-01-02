/**
 * Admin → Attendance
 * Opens on today's attendance for the first class (classes come from ClassService).
 *
 * Toolbar: [class] [Select date] [Filters: Daily / Weekly / Monthly] [reset]
 *   Daily   - mark Present / Late / Absent on each row, then "Save attendance"
 *             (enabled only when something changed since the last load or save)
 *   Weekly  - Mon–Sun grid for the week of the chosen date, with P·L·A totals and rate
 *   Monthly - totals per student for the month of the chosen date
 *
 * Same page pattern as AdminOverview: header → service → state → shared components.
 */
import { useEffect, useMemo, useState } from 'react';
import { Dropdown } from 'react-bootstrap';
import { toast } from 'react-toastify';
import Swal from 'sweetalert2';

import {
    AttendanceToggle,
    DataTable,
    DatePickerInput,
    SelectInput,
    StatCard,
} from '../../components/common';
import {
    getAttendance,
    getAttendanceReport,
    saveAttendance,
} from '../../../services/AttendanceService';
import { getClasses } from '../../../services/ClassService';
import { usePageHeader } from '../../layouts/nav/PageHeaderContext';

const VIEWS = [
    { value: 'daily', label: 'Daily' },
    { value: 'weekly', label: 'Weekly' },
    { value: 'monthly', label: 'Monthly' },
];

const STAT_ITEMS = [
    { key: 'present', label: 'Present' },
    { key: 'late', label: 'Late' },
    { key: 'absent', label: 'Absent' },
    { key: 'rate', label: 'Rate', suffix: '%' },
];

const MARK_LETTER = { present: 'P', late: 'L', absent: 'A' };

// ---------- Date helpers ('YYYY-MM-DD', local time) ----------
const toIso = (date) => {
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${date.getFullYear()}-${month}-${day}`;
};

const fromIso = (value) => {
    const [year, month, day] = value.split('-').map(Number);
    return new Date(year, month - 1, day);
};

const todayValue = () => toIso(new Date());

// Week runs Monday → Sunday; month is the 1st → last day
const getRange = (view, isoDate) => {
    const date = fromIso(isoDate);
    if (view === 'weekly') {
        const monday = new Date(date);
        monday.setDate(date.getDate() - ((date.getDay() + 6) % 7));
        const sunday = new Date(monday);
        sunday.setDate(monday.getDate() + 6);
        return { from: toIso(monday), to: toIso(sunday) };
    }
    if (view === 'monthly') {
        return {
            from: toIso(new Date(date.getFullYear(), date.getMonth(), 1)),
            to: toIso(new Date(date.getFullYear(), date.getMonth() + 1, 0)),
        };
    }
    return { from: isoDate, to: isoDate };
};

const formatDay = (isoDate, options) => fromIso(isoDate).toLocaleDateString('en-GB', options);

const periodLabel = (view, isoDate, range) => {
    if (view === 'weekly') {
        return `Week of ${formatDay(range.from, { day: 'numeric', month: 'short' })} – ${formatDay(range.to, { day: 'numeric', month: 'short', year: 'numeric' })}`;
    }
    if (view === 'monthly') return formatDay(isoDate, { month: 'long', year: 'numeric' });
    return formatDay(isoDate, { weekday: 'long', day: 'numeric', month: 'short', year: 'numeric' });
};

// Totals for one student's records ({ date: status })
const countMarks = (records) => {
    const marks = Object.values(records);
    const present = marks.filter((mark) => mark === 'present').length;
    const late = marks.filter((mark) => mark === 'late').length;
    const absent = marks.filter((mark) => mark === 'absent').length;
    return { present, late, absent, total: marks.length };
};

const rateOf = ({ present, total }) => (total ? Math.round((present / total) * 100) : 0);

const toStatusMap = (rows) => Object.fromEntries(rows.map((student) => [student.id, student.status]));

const AdminAttendance = () => {
    // What the fields show ('' = placeholder); the page falls back to the defaults
    const [classCode, setClassCode] = useState('');
    const [classOptions, setClassOptions] = useState([]); // [{ value: 'FS-01', label: 'FS-01 Full Stack Web Development' }]
    const [date, setDate] = useState('');
    const [view, setView] = useState('daily');

    const [students, setStudents] = useState([]); // daily rows
    const [savedStatus, setSavedStatus] = useState({}); // last loaded or saved daily statuses
    const [report, setReport] = useState({ days: [], students: [] }); // weekly / monthly

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [loadError, setLoadError] = useState(false);
    const [retryCount, setRetryCount] = useState(0);

    const activeClass = classCode || classOptions[0]?.value || '';
    const activeDate = date || todayValue();
    const isDaily = view === 'daily';
    const range = useMemo(() => getRange(view, activeDate), [view, activeDate]);
    const isDirty = isDaily && students.some((student) => savedStatus[student.id] !== student.status);

    // Class list for the picker
    useEffect(() => {
        let isActive = true;
        getClasses()
            .then((classes) => {
                if (!isActive) return;
                setClassOptions(classes.map((item) => ({ value: item.code, label: `${item.code} ${item.course}` })));
            })
            .catch(() => {
                if (!isActive) return;
                setLoadError(true);
                setLoading(false);
                toast.error('Could not load classes');
            });
        return () => {
            isActive = false;
        };
    }, [retryCount]);

    // Load the daily list or the report whenever class, date or view changes
    useEffect(() => {
        if (!activeClass) return undefined; // wait for the class list
        let isActive = true;
        setLoading(true);
        setLoadError(false);

        const request = isDaily
            ? getAttendance(activeClass, activeDate).then((rows) => {
                if (!isActive) return;
                setStudents(rows);
                setSavedStatus(toStatusMap(rows));
            })
            : getAttendanceReport(activeClass, range.from, range.to).then((data) => {
                if (isActive) setReport(data);
            });

        request
            .catch(() => {
                if (!isActive) return;
                setLoadError(true);
                toast.error('Could not load attendance');
            })
            .finally(() => {
                if (isActive) setLoading(false);
            });

        return () => {
            isActive = false;
        };
    }, [activeClass, activeDate, isDaily, range, retryCount]);

    const handleSave = async () => {
        setSaving(true);
        try {
            await saveAttendance(activeClass, activeDate, students);
            setSavedStatus(toStatusMap(students));
            toast.success('Attendance saved');
        } catch {
            toast.error('Could not save attendance');
        } finally {
            setSaving(false);
        }
    };

    usePageHeader(
        {
            title: 'Attendance',
            actions: isDaily ? (
                <button
                    type="button"
                    className="btn btn-gradient btn-sm"
                    onClick={handleSave}
                    disabled={!isDirty || saving || loading}
                >
                    {saving ? 'Saving…' : 'Save attendance'}
                </button>
            ) : null,
        },
        [isDaily, isDirty, saving, loading, students, activeClass, activeDate]
    );

    // Leaving the daily list with unsaved marks asks first
    const confirmDiscard = async () => {
        if (!isDirty) return true;
        const result = await Swal.fire({
            title: 'Discard unsaved attendance?',
            text: 'Your changes for this class and date are not saved yet.',
            icon: 'warning',
            showCancelButton: true,
            confirmButtonText: 'Discard',
            cancelButtonText: 'Keep editing',
        });
        return result.isConfirmed;
    };

    // Picking the value already shown only fills the field, nothing reloads
    const handleClassChange = async (value) => {
        if (value === activeClass || (await confirmDiscard())) setClassCode(value);
    };

    const handleDateChange = async (value) => {
        if (value === activeDate || (await confirmDiscard())) setDate(value);
    };

    const handleViewChange = async (value) => {
        if (value !== view && (await confirmDiscard())) setView(value);
    };

    const handleReset = async () => {
        if (!(await confirmDiscard())) return;
        setClassCode('');
        setDate('');
        setView('daily');
    };

    const handleStatusChange = (studentId, status) => {
        setStudents((current) =>
            current.map((student) => (student.id === studentId ? { ...student, status } : student))
        );
    };

    // Stat cards: today's marks (daily) or every mark in the period (weekly / monthly)
    const summary = useMemo(() => {
        const totals = isDaily
            ? countMarks(toStatusMap(students))
            : report.students.reduce(
                (sum, student) => {
                    const count = countMarks(student.records);
                    return {
                        present: sum.present + count.present,
                        late: sum.late + count.late,
                        absent: sum.absent + count.absent,
                        total: sum.total + count.total,
                    };
                },
                { present: 0, late: 0, absent: 0, total: 0 }
            );
        return { ...totals, rate: rateOf(totals) };
    }, [isDaily, students, report]);

    // ---------- Table columns per view ----------
    const studentColumn = {
        key: 'name',
        title: 'Student',
        render: (student) => <span className="fw-medium">{student.name}</span>,
    };

    const rateColumn = {
        key: 'rate',
        title: 'Rate',
        className: 'text-end',
        render: (student) => <strong>{rateOf(countMarks(student.records))}%</strong>,
    };

    const dailyColumns = [
        studentColumn,
        {
            key: 'status',
            title: 'Status',
            render: (student) => (
                <AttendanceToggle
                    value={student.status}
                    onChange={(status) => handleStatusChange(student.id, status)}
                />
            ),
        },
    ];

    const weeklyColumns = [
        studentColumn,
        ...report.days.map((day) => ({
            key: day,
            title: (
                <span className="d-block text-center">
                    {formatDay(day, { weekday: 'short' })}
                    <br />
                    {formatDay(day, { day: 'numeric' })}
                </span>
            ),
            className: 'text-center',
            render: (student) => {
                const mark = student.records[day];
                return mark ? (
                    <span className={`att-mark is-${mark}`} title={mark}>{MARK_LETTER[mark]}</span>
                ) : (
                    <span className="att-mark is-none" title="No class">–</span>
                );
            },
        })),
        {
            key: 'pla',
            title: 'P · L · A',
            className: 'text-center',
            render: (student) => {
                const count = countMarks(student.records);
                return `${count.present} · ${count.late} · ${count.absent}`;
            },
        },
        rateColumn,
    ];

    const countColumn = (key, title) => ({
        key,
        title,
        className: 'text-center',
        render: (student) => countMarks(student.records)[key],
    });

    const monthlyColumns = [
        studentColumn,
        countColumn('present', 'Present'),
        countColumn('late', 'Late'),
        countColumn('absent', 'Absent'),
        countColumn('total', 'Days marked'),
        rateColumn,
    ];

    const columnsByView = { daily: dailyColumns, weekly: weeklyColumns, monthly: monthlyColumns };
    const viewLabel = VIEWS.find((item) => item.value === view).label;
    const classLabel = classOptions.find((item) => item.value === activeClass)?.label || activeClass;

    return (
        <>
            {/* Summary */}
            <div className="row g-3 mb-3">
                {STAT_ITEMS.map((item) => (
                    <div key={item.key} className="col-6 col-lg-3">
                        <StatCard
                            value={`${summary[item.key]}${item.suffix || ''}`}
                            label={item.label}
                            loading={loading}
                        />
                    </div>
                ))}
            </div>

            {/* Toolbar */}
            <div className="udevs-toolbar mb-3">
                <SelectInput
                    size="sm"
                    label="Select class"
                    name="classCode"
                    value={classCode}
                    options={classOptions}
                    onChange={handleClassChange}
                    disabled={saving}
                />
                <DatePickerInput
                    size="sm"
                    label="Select date"
                    name="attendanceDate"
                    value={date}
                    onChange={handleDateChange}
                    maxDate={todayValue()}
                    disabled={saving}
                />
                <Dropdown align="end">
                    <Dropdown.Toggle as="button" type="button" className="udevs-tool-btn">
                        <i className="fa-solid fa-sliders" aria-hidden="true" />
                        Filters
                        {!isDaily && <span className="udevs-tool-badge">{viewLabel}</span>}
                    </Dropdown.Toggle>
                    <Dropdown.Menu className="udevs-tool-menu">
                        <Dropdown.Header>Report</Dropdown.Header>
                        {VIEWS.map((item) => (
                            <Dropdown.Item
                                key={item.value}
                                as="button"
                                type="button"
                                active={item.value === view}
                                onClick={() => handleViewChange(item.value)}
                            >
                                {item.label}
                                {item.value === view && <i className="fa-solid fa-check" aria-hidden="true" />}
                            </Dropdown.Item>
                        ))}
                    </Dropdown.Menu>
                </Dropdown>
                <button
                    type="button"
                    className="udevs-tool-btn is-icon"
                    onClick={handleReset}
                    title="Reset filters"
                    aria-label="Reset filters"
                >
                    <i className="fa-solid fa-rotate-left" aria-hidden="true" />
                </button>
            </div>

            {/* Students */}
            <div className="card mb-0">
                <div className="card-body">
                    <p className="text-caption mb-3">
                        {classLabel} · {periodLabel(view, activeDate, range)}
                    </p>

                    {loadError ? (
                        <div className="text-center py-5">
                            <p className="mb-3">Attendance could not be loaded.</p>
                            <button
                                type="button"
                                className="btn btn-primary btn-sm"
                                onClick={() => setRetryCount((count) => count + 1)}
                            >
                                Try again
                            </button>
                        </div>
                    ) : (
                        <DataTable
                            key={view}
                            columns={columnsByView[view]}
                            rows={isDaily ? students : report.students}
                            loading={loading}
                            pageSize={10}
                            emptyText="No students found for this class and period."
                        />
                    )}
                </div>
            </div>
        </>
    );
};

export default AdminAttendance;
