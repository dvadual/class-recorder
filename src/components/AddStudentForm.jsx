import { useState } from 'react'
import './AddStudentForm.css'

export default function AddStudentForm({ onAddStudent }) {
  const [studentName, setStudentName] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (studentName.trim()) {
      onAddStudent(studentName.trim())
      setStudentName('')
    }
  }

  return (
    <div className="add-student-form">
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <input
            type="text"
            value={studentName}
            onChange={(e) => setStudentName(e.target.value)}
            placeholder="Enter student name..."
            className="student-input"
            autoFocus
          />
          <button type="submit" className="btn btn-primary btn-add">
            ➕ Add Student
          </button>
        </div>
      </form>
    </div>
  )
}
