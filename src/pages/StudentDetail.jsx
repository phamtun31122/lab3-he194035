import { useParams, Link } from 'react-router-dom'
import students from '../data/student'
import logo from '../assest/logo.png'

const MAJOR_NAMES = {
  SE: 'SE (Software Engineering)',
  BA: 'BA (Business Administration)',
  MC: 'MC (Multimedia Communications)',
}

export default function StudentDetail({ isFavorite, toggleFavorite }) {
  const { id } = useParams()
  const student = students.find((s) => s.id === id)

  if (!student) {
    return (
      <section>
        <Link to="/students" className="back-link">← Back to Students</Link>
        <p className="error-box">Student with ID "{id}" does not exist.</p>
      </section>
    )
  }

  return (
    <section>
      <Link to="/students" className="back-link">← Back to Students</Link>

      <div className="detail">
        <img src={logo} alt={student.name} className="detail-avatar" />
        <div>
          <h2>Student Information</h2>
          <table className="detail-table">
            <tbody>
              <tr><th>Student ID:</th><td>{student.id}</td></tr>
              <tr><th>Full Name:</th><td>{student.name}</td></tr>
              <tr><th>Major:</th><td>{MAJOR_NAMES[student.major]}</td></tr>
              <tr><th>GPA:</th><td>{student.gpa.toFixed(2)}</td></tr>
            </tbody>
          </table>
          <button
            className={`btn ${isFavorite(student.id) ? 'btn-fav-active' : 'btn-outline'}`}
            onClick={() => toggleFavorite(student.id)}
          >
            {isFavorite(student.id) ? 'Favorited' : 'Favorite'}
          </button>
        </div>
      </div>
    </section>
  )
}