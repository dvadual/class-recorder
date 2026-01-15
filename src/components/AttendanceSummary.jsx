import './AttendanceSummary.css'

export default function AttendanceSummary({ students }) {
  const presentCount = students.filter(s => s.present).length
  const absentCount = students.length - presentCount
  const attendancePercentage = students.length > 0
    ? Math.round((presentCount / students.length) * 100)
    : 0

  return (
    <div className="attendance-summary">
      <div className="summary-card">
        <div className="summary-icon">👥</div>
        <div className="summary-content">
          <div className="summary-label">Total Students</div>
          <div className="summary-value">{students.length}</div>
        </div>
      </div>

      <div className="summary-card success">
        <div className="summary-icon">✓</div>
        <div className="summary-content">
          <div className="summary-label">Present</div>
          <div className="summary-value">{presentCount}</div>
        </div>
      </div>

      <div className="summary-card danger">
        <div className="summary-icon">✗</div>
        <div className="summary-content">
          <div className="summary-label">Absent</div>
          <div className="summary-value">{absentCount}</div>
        </div>
      </div>

      <div className="summary-card highlight">
        <div className="summary-icon">📊</div>
        <div className="summary-content">
          <div className="summary-label">Attendance Rate</div>
          <div className="summary-value">{attendancePercentage}%</div>
        </div>
      </div>
    </div>
  )
}
