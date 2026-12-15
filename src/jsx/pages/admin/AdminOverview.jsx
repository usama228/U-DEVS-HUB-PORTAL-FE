
import { useState } from "react";
import "./AdminOverview.css";

const stats = [
  { value: 128, label: "Students" },
  { value: 9, label: "Instructors" },
  { value: 4, label: "Courses" },
  { value: 12, label: "Classes" },
  { value: 23, label: "Candidates" },
  { value: 14, label: "Pending" },
];

const bars = [40, 55, 48, 72, 62, 88, 100];

const activity = [
  "HR added candidate Sana R.",
  "Hamza moved to Interview",
  "Class FS-01 created",
  "Ayesha enrolled in Full Stack",
];

const initialStudents = [
  {
    id: 1,
    name: "Ayesha Khan",
    course: "Full Stack",
    cls: "FS-01",
    status: "pending",
  },
  {
    id: 2,
    name: "Ali Raza",
    course: "Graphics Designer",
    cls: "GD-02",
    status: "pending",
  },
  {
    id: 3,
    name: "Hira Noor",
    course: "Ecommerce",
    cls: "EC-01",
    status: "approved",
  },
  {
    id: 4,
    name: "Zain Ahmed",
    course: "AI Content",
    cls: "AI-01",
    status: "approved",
  },
];

export default function AdminOverview() {
  const [students, setStudents] = useState(initialStudents);

  const approve = (id) => {
    setStudents((prev) =>
      prev.map((s) =>
        s.id === id ? { ...s, status: "approved" } : s
      )
    );
  };

  return (
    <div className="ud-app">

      {/* Statistics */}
      <section className="ud-stats">
        {stats.map((s) => (
          <div className="ud-stat" key={s.label}>
            <b>{s.value}</b>
            <span>{s.label}</span>
          </div>
        ))}
      </section>

      {/* Charts and Recent Activity */}
      <section className="ud-row">

        <div className="ud-card">
          <h2>Enrollments per month</h2>

          <div className="ud-bars">
            {bars.map((h, i) => (
              <div
                key={i}
                style={{ height: `${h}%` }}
              ></div>
            ))}
          </div>
        </div>

        <div className="ud-card ud-activity">
          <h2>Recent activity</h2>

          <ul>
            {activity.map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ul>
        </div>

      </section>

      {/* Students Table */}
      <section className="ud-table-wrap">
        <table>
          <thead>
            <tr>
              <th>Student</th>
              <th>Course</th>
              <th>Class</th>
              <th>Status</th>
              <th></th>
            </tr>
          </thead>

          <tbody>
            {students.map((s) => (
              <tr key={s.id}>
                <td>{s.name}</td>
                <td>{s.course}</td>
                <td>{s.cls}</td>

                <td>
                  <span className={`ud-badge ${s.status}`}>
                    {s.status}
                  </span>
                </td>

                <td>
                  {s.status === "pending" && (
                    <button
                      className="ud-btn"
                      onClick={() => approve(s.id)}
                    >
                      Approve
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

    </div>
  );
}
