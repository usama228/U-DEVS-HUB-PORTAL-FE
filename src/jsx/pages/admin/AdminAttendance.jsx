
import { useCallback, useEffect, useMemo, useState } from 'react';
import { toast } from 'react-toastify';

import {
    DataTable,
    StatCard,
    AttendanceToggle,
    StatusChip,
    SelectInput,
    DatePickerInput,
    EditButton,
} from '../../components/common';

import {
    getAttendance,
    saveAttendance,
} from '../../../services/AttendanceService';

import { usePageHeader } from '../../layouts/nav/PageHeaderContext';

const CLASS_OPTIONS = [
    { value: 'FS-01', label: 'FS-01 Full Stack' },
    { value: 'GD-02', label: 'GD-02 Graphics Designer' },
    { value: 'EC-01', label: 'EC-01 Ecommerce' },
    { value: 'AI-01', label: 'AI-01 AI Content' },
];

const getTodayDate = () => {
    const today = new Date();

    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const day = String(today.getDate()).padStart(2, '0');

    return `${year}-${month}-${day}`;
};

const STAT_ITEMS = [
    { key: 'present', label: 'Present' },
    { key: 'late', label: 'Late' },
    { key: 'absent', label: 'Absent' },
    { key: 'rate', label: 'Rate', suffix: '%' },
];

const AdminAttendance = () => {
    const [students, setStudents] = useState([]);
    const [classCode, setClassCode] = useState('FS-01');
    const [date, setDate] = useState(getTodayDate());

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [loadError, setLoadError] = useState(false);
    const [retryCount, setRetryCount] = useState(0);

    const [editingStudentId, setEditingStudentId] = useState(null);
    const [originalStatus, setOriginalStatus] = useState(null);

    // Load attendance whenever class or date changes
    useEffect(() => {
        let isActive = true;

        const loadStudents = async () => {
            setLoading(true);
            setLoadError(false);
            setStudents([]);
            setEditingStudentId(null);
            setOriginalStatus(null);

            try {
                const data = await getAttendance(classCode, date);

                if (isActive) {
                    setStudents(data);
                }
            } catch {
                if (isActive) {
                    setLoadError(true);
                    toast.error('Could not load attendance');
                }
            } finally {
                if (isActive) {
                    setLoading(false);
                }
            }
        };

        loadStudents();

        return () => {
            isActive = false;
        };
    }, [classCode, date, retryCount]);

    // Save attendance
    const handleSaveAttendance = useCallback(async () => {
        if (loading || loadError || saving) return;

        if (editingStudentId !== null) {
            toast.info('Please finish editing the student first.');
            return;
        }

        setSaving(true);

        try {
            await saveAttendance(classCode, date, students);
            toast.success('Attendance saved successfully');
        } catch {
            toast.error('Could not save attendance');
        } finally {
            setSaving(false);
        }
    }, [
        classCode,
        date,
        students,
        loading,
        loadError,
        saving,
        editingStudentId,
    ]);

    // Page header
    usePageHeader({
        title: 'Attendance',
        actions: (
            <button
                type="button"
                className="btn btn-gradient btn-sm"
                onClick={handleSaveAttendance}
                disabled={loading || loadError || saving}
            >
                {saving ? 'Saving...' : 'Save attendance'}
            </button>
        ),
    });

    // Calculate attendance statistics
    const attendanceSummary = useMemo(() => {
        const present = students.filter(
            (student) => student.status === 'present'
        ).length;

        const late = students.filter(
            (student) => student.status === 'late'
        ).length;

        const absent = students.filter(
            (student) => student.status === 'absent'
        ).length;

        const rate = students.length
            ? Math.round((present / students.length) * 100)
            : 0;

        return { present, late, absent, rate };
    }, [students]);

    // Start editing a student
    const handleEdit = (student) => {
        setEditingStudentId(student.id);
        setOriginalStatus(student.status);
    };

    // Update student status
    const handleStatusChange = (studentId, status) => {
        setStudents((current) =>
            current.map((student) =>
                student.id === studentId
                    ? { ...student, status }
                    : student
            )
        );
    };

    // Finish editing
    const handleDone = () => {
        setEditingStudentId(null);
        setOriginalStatus(null);
    };

    // Cancel editing and restore previous status
    const handleCancel = (studentId) => {
        setStudents((current) =>
            current.map((student) =>
                student.id === studentId
                    ? { ...student, status: originalStatus }
                    : student
            )
        );

        setEditingStudentId(null);
        setOriginalStatus(null);
    };

    // Table columns
    const columns = [
        {
            key: 'name',
            title: 'Student',
            render: (student) => (
                <span className="fw-medium">
                    {student.name}
                </span>
            ),
        },
        {
            key: 'status',
            title: 'Status',
            render: (student) => (
                editingStudentId === student.id ? (
                    <AttendanceToggle
                        value={student.status}
                        onChange={(status) =>
                            handleStatusChange(student.id, status)
                        }
                    />
                ) : (
                    <StatusChip status={student.status} />
                )
            ),
        },
        {
            key: 'action',
            title: 'Action',
            render: (student) => (
                <div className="d-flex align-items-center gap-2">
                    {editingStudentId === student.id ? (
                        <>
                            <EditButton
                                label="Done"
                                onClick={handleDone}
                            />

                            <button
                                type="button"
                                className="btn btn-outline-secondary btn-sm"
                                onClick={() => handleCancel(student.id)}
                            >
                                Cancel
                            </button>
                        </>
                    ) : (
                        <EditButton
                            onClick={() => handleEdit(student)}
                            disabled={
                                editingStudentId !== null ||
                                saving ||
                                loading
                            }
                        />
                    )}
                </div>
            ),
        },
    ];

    return (
        <>
            {/* Attendance Summary - Four Cards in One Row */}
            <div className="row g-3 mb-3">
                {STAT_ITEMS.map((item) => (
                    <div
                        key={item.key}
                        className="col-6 col-lg-3"
                    >
                        <StatCard
                            value={
                                loading
                                    ? undefined
                                    : `${attendanceSummary[item.key]}${item.suffix || ''}`
                            }
                            label={item.label}
                            loading={loading}
                        />
                    </div>
                ))}
            </div>

            {/* Class and Date Filters - Right Side */}
            <div className="row g-3 justify-content-end mb-3">
                <div className="col-12 col-sm-6 col-lg-3">
                    <SelectInput
                        label="Select Class"
                        name="classCode"
                        value={classCode}
                        options={CLASS_OPTIONS}
                        onChange={setClassCode}
                        disabled={saving}
                    />
                </div>

                <div className="col-12 col-sm-6 col-lg-3">
                    <DatePickerInput
                        label="Select Date"
                        name="attendanceDate"
                        value={date}
                        onChange={setDate}
                        disabled={saving}
                    />
                </div>
            </div>

            {/* Students Attendance Table */}
            <div className="card mb-0">
                <div className="card-body">
                    {loadError ? (
                        <div className="text-center py-5">
                            <p className="mb-3">
                                Attendance could not be loaded.
                                Please try again.
                            </p>

                            <button
                                type="button"
                                className="btn btn-primary btn-sm"
                                onClick={() =>
                                    setRetryCount((count) => count + 1)
                                }
                            >
                                Try again
                            </button>
                        </div>
                    ) : (
                        <DataTable
                            columns={columns}
                            rows={students}
                            loading={loading}
                            pageSize={10}
                            emptyText="No students found for this class."
                        />
                    )}
                </div>
            </div>
        </>
    );
};

export default AdminAttendance;
