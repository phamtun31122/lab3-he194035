import { Link } from 'react-router-dom'
import logo from '../assest/logo.png'

export default function Studentcard({ student, isFavorite, onToggleFavorite }) {
  return (
    <div className="student-card">
      <img src={logo} alt={student.name} className="avatar" />
      <div className="student-info">
        <div className="student-id">{student.id}</div>
        <div className="student-name">{student.name}</div>
        <div className="student-meta">
          <span className={`badge badge-${student.major}`}>{student.major}</span>
          <span>GPA: {student.gpa.toFixed(2)}</span>
        </div>
      </div>
      <div className="card-actions">
        <Link to={`/students/${student.id}`} className="btn btn-outline">
          Details
        </Link>
        <button
          className={`btn ${isFavorite ? 'btn-fav-active' : 'btn-outline'}`}
          onClick={() => onToggleFavorite(student.id)}
        >
          {isFavorite ? 'Favorited' : 'Favorite'}
        </button>
      </div>
    </div>
  )
}