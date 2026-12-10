import { NavLink, Link } from 'react-router-dom'

export default function Navbar({ favoriteCount }) {
  return (
    <header className="navbar">
      <Link to="/" className="navbar-brand">
         Student Management System
      </Link>
      <nav className="navbar-links">
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/students" end>Students</NavLink>
        <Link to="/students?fav=1" className="fav-pill">
           Favorites ({favoriteCount})
        </Link>
      </nav>
    </header>
  )
}