import './StudentList.css'

export default function StudentList({ students, onToggleAttendance, onRemoveStudent }) {
  return (
    <div className="student-list-section">
      <div className="student-list-header">
        <h2>Students ({students.length})</h2>
      </div>

      {students.length === 0 ? (
        <div className="empty-state">
          <p>📚 No students added yet. Add students to get started!</p>
        </div>
      ) : (
        <div className="student-list">
          {students.map((student) => (
            <div key={student.id} className="student-card">
              <div className="student-info">
                <input
                  type="checkbox"
                  id={`student-${student.id}`}
                  checked={student.present}
                  onChange={() => onToggleAttendance(student.id)}
                  className="attendance-checkbox"
                />
                <label htmlFor={`student-${student.id}`} className="student-name">
                  <span className="student-avatar">
                    {student.name.split(' ').map(n => n[0]).join('')}
                  </span>
                  <span className="name-text">{student.name}</span>
                </label>
              </div>

              <div className="student-status">
                <span className={`status-badge ${student.present ? 'present' : 'absent'}`}>
                  {student.present ? '✓ Present' : '✗ Absent'}
                </span>
              </div>

              <button
                className="btn-remove"
                onClick={() => onRemoveStudent(student.id)}
                title="Remove student"
              >
                🗑️
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
