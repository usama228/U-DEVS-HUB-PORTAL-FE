/**
 * Present / Late / Absent control from the UI kit (slide 2).
 * Controlled component: the parent keeps the value.
 * Usage: <AttendanceToggle value={status} onChange={setStatus} />
 */
const OPTIONS = [
    { value: 'present', label: 'Present', activeClass: 'is-present' },
    { value: 'late', label: 'Late', activeClass: 'is-late' },
    { value: 'absent', label: 'Absent', activeClass: 'is-absent' },
];

const AttendanceToggle = ({ value, onChange }) => (
    <div className="seg-control" role="group" aria-label="Attendance">
        {OPTIONS.map((opt) => (
            <button
                key={opt.value}
                type="button"
                className={value === opt.value ? opt.activeClass : ''}
                aria-pressed={value === opt.value}
                onClick={() => onChange(opt.value)}
            >
                {opt.label}
            </button>
        ))}
    </div>
);

export default AttendanceToggle;
