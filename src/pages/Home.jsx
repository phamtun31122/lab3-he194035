import { Link } from 'react-router-dom'
import students from '../data/student'

export default function Home() {
  const total = students.length
  const countByMajor = (major) => students.filter((s) => s.major === major).length

  return (
    <section className="home">
      <h1>Student Management System</h1>
      <p className="subtitle">Manage and explore student information easily.</p>

      <div className="stats">
        <div className="stat">
          <span className="stat-icon"></span>
          <div>
            <div className="stat-label">Total Students</div>
            <div className="stat-value">{total}</div>
          </div>
        </div>
        <div className="stat">
          <span className="stat-icon"></span>
          <div>
            <div className="stat-label">SE</div>
            <div className="stat-value">{countByMajor('SE')}</div>
          </div>
        </div>
        <div className="stat">
          <span className="stat-icon"></span>
          <div>
            <div className="stat-label">BA</div>
            <div className="stat-value">{countByMajor('BA')}</div>
          </div>
        </div>
        <div className="stat">
          <span className="stat-icon"></span>
          <div>
            <div className="stat-label">MC</div>
            <div className="stat-value">{countByMajor('MC')}</div>
          </div>
        </div>
      </div>

      <Link to="/students" className="btn btn-primary">
         View Student List
      </Link>
    </section>
  )
}