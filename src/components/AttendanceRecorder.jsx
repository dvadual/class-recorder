import { useState } from 'react'
import './AttendanceRecorder.css'
import StudentList from './StudentList'
import AddStudentForm from './AddStudentForm'
import AttendanceSummary from './AttendanceSummary'

export default function AttendanceRecorder() {
  const [students, setStudents] = useState([
    { id: 1, name: 'John Doe', present: false },
    { id: 2, name: 'Jane Smith', present: false },
    { id: 3, name: 'Mike Johnson', present: false },
  ])
  const [className, setClassName] = useState('Class A')
  const [date, setDate] = useState(new Date().toISOString().split('T')[0])

  const addStudent = (name) => {
    const newStudent = {
      id: Math.max(...students.map(s => s.id), 0) + 1,
      name,
      present: false,
    }
    setStudents([...students, newStudent])
  }

  const toggleAttendance = (id) => {
    setStudents(students.map(student =>
      student.id === id ? { ...student, present: !student.present } : student
    ))
  }

  const removeStudent = (id) => {
    setStudents(students.filter(student => student.id !== id))
  }

  const markAllPresent = () => {
    setStudents(students.map(student => ({ ...student, present: true })))
  }

  const markAllAbsent = () => {
    setStudents(students.map(student => ({ ...student, present: false })))
  }

  const exportData = () => {
    const data = {
      className,
      date,
      students: students.map(s => ({ name: s.name, present: s.present }))
    }
    const dataStr = JSON.stringify(data, null, 2)
    const element = document.createElement('a')
    element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(dataStr))
    element.setAttribute('download', `attendance_${className}_${date}.json`)
    element.style.display = 'none'
    document.body.appendChild(element)
    element.click()
    document.body.removeChild(element)
  }

  return (
    <div className="attendance-recorder">
      <div className="recorder-container">
        <div className="header">
          <h1>📋 Class Attendance Recorder</h1>
          <p className="subtitle">Track student attendance with ease</p>
        </div>

        <div className="controls-section">
          <div className="control-group">
            <label htmlFor="className">Class Name</label>
            <input
              id="className"
              type="text"
              value={className}
              onChange={(e) => setClassName(e.target.value)}
              placeholder="Enter class name"
            />
          </div>

          <div className="control-group">
            <label htmlFor="date">Date</label>
            <input
              id="date"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </div>

          <div className="quick-actions">
            <button className="btn btn-success" onClick={markAllPresent}>
              ✓ Mark All Present
            </button>
            <button className="btn btn-danger" onClick={markAllAbsent}>
              ✗ Clear All
            </button>
            <button className="btn btn-primary" onClick={exportData}>
              📥 Export
            </button>
          </div>
        </div>

        <AttendanceSummary students={students} />

        <AddStudentForm onAddStudent={addStudent} />

        <StudentList
          students={students}
          onToggleAttendance={toggleAttendance}
          onRemoveStudent={removeStudent}
        />
      </div>
    </div>
  )
}
