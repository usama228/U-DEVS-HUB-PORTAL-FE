
import { useState } from "react";
import "./AdminAttendance.css";

const initialStudents = [
  { id: 1, name: "Ayesha Khan", status: "present" },
  { id: 2, name: "Ali Raza", status: "late" },
  { id: 3, name: "Hira Noor", status: "absent" },
  { id: 4, name: "Zain Ahmed", status: "present" },
  { id: 5, name: "Maha Tariq", status: "present" },
];

export default function AdminAttendance() {
  const [students, setStudents] = useState(initialStudents);
  const [selectedClass, setSelectedClass] = useState("FS-01 Full Stack");
  const [date, setDate] = useState("2026-10-31");
  const [saved, setSaved] = useState(false);

  // Screenshot ke initial attendance summary
  const initialStats = {
    present: 24,
    late: 3,
    absent: 2,
  };

  const [stats, setStats] = useState(initialStats);

  
const updateStatus = (id, newStatus) => {
  const student = students.find((s) => s.id === id);

  if (!student || student.status === newStatus) return;

  setStats((prev) => ({
    ...prev,
    [student.status]: prev[student.status] - 1,
    [newStatus]: prev[newStatus] + 1,
  }));

  setStudents((prev) =>
    prev.map((s) =>
      s.id === id ? { ...s, status: newStatus } : s
    )
  );

  setSaved(false);
};


  const totalMarked = stats.present + stats.late;
  const attendanceRate =
  stats.present + stats.late > 0
    ? Math.round(
        (stats.present / (stats.present + stats.late)) * 100
      )
    : 0;

  const saveAttendance = () => {
    setSaved(true);
  };

  return (
    <div className="ud-attendance">

      {/* Page Header */}
      <div className="att-header">
        <h1>Attendance</h1>

        <div className="att-header-right">
          <button className="att-save-btn" onClick={saveAttendance}>
            {saved ? "Attendance Saved" : "Save attendance"}
          </button>

          <span className="att-role">admin</span>

          <div className="att-avatar"></div>

          <span className="att-user-name">Usama</span>
        </div>
      </div>

      {/* Class and Date */}
      <section className="att-filters">

        <div className="att-filter-box">
          <label>Class</label>
          <select
            value={selectedClass}
            onChange={(e) => {
              setSelectedClass(e.target.value);
              setSaved(false);
            }}
          >
            <option>FS-01 Full Stack</option>
            <option>GD-02 Graphics Design</option>
            <option>EC-01 Ecommerce</option>
            <option>AI-01 AI Content</option>
          </select>
        </div>

        <div className="att-filter-box">
          <label>Date</label>
          <input
            type="date"
            value={date}
            onChange={(e) => {
              setDate(e.target.value);
              setSaved(false);
            }}
          />
        </div>

      </section>

      {/* Attendance Statistics */}
      <section className="att-stats">

        <div className="att-stat-card">
          <b>{stats.present}</b>
          <span>Present</span>
        </div>

        <div className="att-stat-card">
          <b>{stats.late}</b>
          <span>Late</span>
        </div>

        <div className="att-stat-card">
          <b>{stats.absent}</b>
          <span>Absent</span>
        </div>

        <div className="att-stat-card">
          <b>{attendanceRate}%</b>
          <span>Rate</span>
        </div>

      </section>

      {/* Students Attendance Table */}
      <section className="att-table-wrap">

        <table className="att-table">
          <thead>
            <tr>
              <th>Student</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {students.map((student) => (
              <tr key={student.id}>
                <td>{student.name}</td>

                <td>
                  <div className="att-status-group">

                    <button
                      className={`att-status-btn present ${
                        student.status === "present" ? "active" : ""
                      }`}
                      onClick={() =>
                        updateStatus(student.id, "present")
                      }
                    >
                      Present
                    </button>

                    <button
                      className={`att-status-btn late ${
                        student.status === "late" ? "active" : ""
                      }`}
                      onClick={() =>
                        updateStatus(student.id, "late")
                      }
                    >
                      Late
                    </button>

                    <button
                      className={`att-status-btn absent ${
                        student.status === "absent" ? "active" : ""
                      }`}
                      onClick={() =>
                        updateStatus(student.id, "absent")
                      }
                    >
                      Absent
                    </button>

                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

      </section>

      {saved && (
        <p className="att-success">
          Attendance saved successfully!
        </p>
      )}

    </div>
  );
}
