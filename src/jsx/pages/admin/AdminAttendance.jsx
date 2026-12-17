
import { useEffect, useMemo, useState } from "react";
import { toast } from "react-toastify";

import { DataTable } from "../../components/common";
import { usePageHeader } from "../../layouts/nav/PageHeaderContext";

const INITIAL_STUDENTS = [
    { id: 1, name: "Ayesha Khan", status: "Present" },
    { id: 2, name: "Ali Raza", status: "Late" },
    { id: 3, name: "Hira Noor", status: "Absent" },
    { id: 4, name: "Zain Ahmed", status: "Present" },
    { id: 5, name: "Maha Tariq", status: "Present" },
];

const AdminAttendance = () => {
    const [students, setStudents] = useState([]);
    const [loading, setLoading] = useState(true);

    const selectedClass = "FS-01 Full Stack";
    const selectedDate = "31 Oct 2026";

    const colors = {
        heading: "#252B50",
        blue: "#286483",
        label: "#35A9B5",
        text: "#626B80",
        border: "#DFE5E8",
        tableHeader: "#EAF6FA",
        present: "#25A782",
        late: "#F0AB38",
        absent: "#DF5B78",
    };

    usePageHeader({
        title: "Attendance",
        actions: (
            <button
                type="button"
                className="btn btn-gradient btn-sm"
                onClick={handleSaveAttendance}
            >
                Save attendance
            </button>
        ),
    });

    function handleSaveAttendance() {
        console.log("Attendance Data:", {
            class: selectedClass,
            date: selectedDate,
            students,
        });

        toast.success("Attendance saved successfully");
    }

    useEffect(() => {
        setStudents(INITIAL_STUDENTS);
        setLoading(false);
    }, []);

    const summary = useMemo(() => {
        const present = students.filter(
            (s) => s.status === "Present"
        ).length;

        const late = students.filter(
            (s) => s.status === "Late"
        ).length;

        const absent = students.filter(
            (s) => s.status === "Absent"
        ).length;

        const rate = students.length
            ? Math.round(((present + late) / students.length) * 100)
            : 0;

        return { present, late, absent, rate };
    }, [students]);

    const handleStatusChange = (studentId, status) => {
        setStudents((previous) =>
            previous.map((student) =>
                student.id === studentId
                    ? { ...student, status }
                    : student
            )
        );
    };

    const summaryItems = [
        { label: "Present", value: summary.present },
        { label: "Late", value: summary.late },
        { label: "Absent", value: summary.absent },
        { label: "Rate", value: `${summary.rate}%` },
    ];

    const columns = [
        {
            key: "name",
            title: "Student",
            render: (student) => (
                <span style={{
                    fontSize: "14px",
                    fontWeight: 500,
                    color: colors.heading,
                }}>
                    {student.name}
                </span>
            ),
        },
        {
            key: "status",
            title: "Status",
            render: (student) => (
                <div className="d-flex align-items-center">
                    {["Present", "Late", "Absent"].map((status) => {
                        const active = student.status === status;

                        const statusColor = {
                            Present: colors.present,
                            Late: colors.late,
                            Absent: colors.absent,
                        };

                        return (
                            <button
                                key={status}
                                type="button"
                                aria-pressed={active}
                                onClick={() =>
                                    handleStatusChange(student.id, status)
                                }
                                style={{
                                    minWidth: "65px",
                                    height: "34px",
                                    padding: "0 12px",
                                    fontSize: "13px",
                                    fontWeight: 400,
                                    color: active ? "#FFFFFF" : colors.text,
                                    backgroundColor: active
                                        ? statusColor[status]
                                        : "#FFFFFF",
                                    border: "1px solid #E1E5E9",
                                    borderRadius:
                                        status === "Present"
                                            ? "9px 0 0 9px"
                                            : status === "Absent"
                                                ? "0 9px 9px 0"
                                                : "0",
                                    marginLeft: status === "Present" ? 0 : "-1px",
                                    cursor: "pointer",
                                }}
                            >
                                {status}
                            </button>
                        );
                    })}
                </div>
            ),
        },
    ];

    const informationCardStyle = {
        border: `1px solid ${colors.border}`,
        borderRadius: "13px",
        background: "#FFFFFF",
        minHeight: "73px",
        padding: "13px 16px",
        boxShadow: "0 1px 3px rgba(30, 50, 70, 0.03)",
    };

    return (
        <>
            {/* Class and Date */}
            <div className="row g-3 mb-3">

                <div className="col-md-6">
                    <div style={informationCardStyle}>
                        <div style={{
                            color: colors.label,
                            fontSize: "13px",
                            fontWeight: 700,
                            marginBottom: "4px",
                        }}>
                            Class
                        </div>

                        <div style={{
                            color: colors.text,
                            fontSize: "16px",
                            fontWeight: 400,
                        }}>
                            {selectedClass}
                        </div>
                    </div>
                </div>

                <div className="col-md-6">
                    <div style={informationCardStyle}>
                        <div style={{
                            color: colors.label,
                            fontSize: "13px",
                            fontWeight: 700,
                            marginBottom: "4px",
                        }}>
                            Date
                        </div>

                        <div style={{
                            color: colors.text,
                            fontSize: "16px",
                            fontWeight: 400,
                        }}>
                            {selectedDate}
                        </div>
                    </div>
                </div>

            </div>

            {/* Attendance Summary */}
            <div className="row g-3 mb-3">

                {summaryItems.map((item) => (
                    <div className="col-6 col-xl-3" key={item.label}>
                        <div
                            style={{
                                border: `1px solid ${colors.border}`,
                                borderRadius: "14px",
                                background: "#FFFFFF",
                                minHeight: "112px",
                                padding: "19px 16px",
                                boxShadow: "0 1px 3px rgba(30, 50, 70, 0.03)",
                            }}
                        >
                            <h3 style={{
                                color: colors.blue,
                                fontSize: "32px",
                                fontWeight: 700,
                                lineHeight: 1.2,
                                margin: "0 0 11px",
                            }}>
                                {item.value}
                            </h3>

                            <p style={{
                                color: colors.text,
                                fontSize: "14px",
                                fontWeight: 400,
                                margin: 0,
                            }}>
                                {item.label}
                            </p>
                        </div>
                    </div>
                ))}

            </div>

            {/* Attendance Table */}
            <div className="row">
                <div className="col-12">
                    <div
                        className="card"
                        style={{
                            border: `1px solid ${colors.border}`,
                            borderRadius: "16px",
                            padding: "7px",
                            background: "#FFFFFF",
                            boxShadow: "0 1px 3px rgba(30, 50, 70, 0.03)",
                        }}
                    >
                        <div className="card-body p-0">
                            <DataTable
                                columns={columns}
                                rows={students}
                                loading={loading}
                                pageSize={10}
                                emptyText="No students found."
                            />
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default AdminAttendance;
