import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Students from './pages/Students'
import StudentDetail from './pages/StudentDetail'
import useFavorites from './hooks/useFavorites'

export default function App() {
  const { favorites, toggleFavorite, isFavorite } = useFavorites()

  return (
    <>
      <Navbar favoriteCount={favorites.length} />
      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route
            path="/students"
            element={
              <Students
                favorites={favorites}
                isFavorite={isFavorite}
                toggleFavorite={toggleFavorite}
              />
            }
          />
          <Route
            path="/students/:id"
            element={
              <StudentDetail isFavorite={isFavorite} toggleFavorite={toggleFavorite} />
            }
          />
          <Route path="*" element={<p className="error-box">404 - Page not found.</p>} />
        </Routes>
      </main>
    </>
  )
}