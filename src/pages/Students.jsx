import { useSearchParams } from 'react-router-dom'
import students from '../data/student'
import Studentcard from '../components/Studentcard'
import Pagination from '../components/Pagination'

const PAGE_SIZE = 5

export default function Students({ favorites, isFavorite, toggleFavorite }) {
  const [searchParams, setSearchParams] = useSearchParams()

  const keyword = searchParams.get('q') || ''
  const major = searchParams.get('major') || 'ALL'
  const sort = searchParams.get('sort') || 'default'
  const onlyFav = searchParams.get('fav') === '1'
  const pageParam = parseInt(searchParams.get('page'), 10)

  const updateParams = (changes, resetPage = true) => {
    const next = new URLSearchParams(searchParams)
    Object.entries(changes).forEach(([key, value]) => {
      const isEmpty =
        value === '' ||
        value === null ||
        (key === 'major' && value === 'ALL') ||
        (key === 'sort' && value === 'default')
      if (isEmpty) next.delete(key)
      else next.set(key, value)
    })
    if (resetPage) next.delete('page') 
    setSearchParams(next, { replace: true })
  }

  const filtered = students.filter((s) => {
    const matchName = s.name.toLowerCase().includes(keyword.trim().toLowerCase())
    const matchMajor = major === 'ALL' || s.major === major
    const matchFav = !onlyFav || favorites.includes(s.id)
    return matchName && matchMajor && matchFav
  })

  let sorted = filtered
  if (sort === 'asc') sorted = [...filtered].sort((a, b) => a.gpa - b.gpa)
  if (sort === 'desc') sorted = [...filtered].sort((a, b) => b.gpa - a.gpa)


  const totalPages = Math.ceil(sorted.length / PAGE_SIZE)
  const currentPage = Math.min(Math.max(pageParam || 1, 1), Math.max(totalPages, 1))
  const start = (currentPage - 1) * PAGE_SIZE
  const pageItems = sorted.slice(start, start + PAGE_SIZE)

  return (
    <section>
      <div className="toolbar">
        <input
          type="text"
          className="input"
          placeholder=" Search by name..."
          value={keyword}
          onChange={(e) => updateParams({ q: e.target.value })}
        />
        <select
          className="select"
          value={major}
          onChange={(e) => updateParams({ major: e.target.value })}
        >
          <option value="ALL">All Majors</option>
          <option value="SE">SE</option>
          <option value="BA">BA</option>
          <option value="MC">MC</option>
        </select>
        <select
          className="select"
          value={sort}
          onChange={(e) => updateParams({ sort: e.target.value })}
        >
          <option value="default">Default (Original Order)</option>
          <option value="asc">GPA: Low to High</option>
          <option value="desc">GPA: High to Low</option>
        </select>
      </div>

      <div className="list-header">
        <span>
          Total: {sorted.length} student{sorted.length !== 1 ? 's' : ''}
          {onlyFav && ' (favorites only)'}
        </span>
        {onlyFav && (
          <button className="btn btn-outline" onClick={() => updateParams({ fav: '' })}>
            Show all students
          </button>
        )}
      </div>

      {pageItems.length === 0 ? (
        <p className="empty">No students found.</p>
      ) : (
        <div className="student-list">
          {pageItems.map((student) => (
            <Studentcard
              key={student.id}
              student={student}
              isFavorite={isFavorite(student.id)}
              onToggleFavorite={toggleFavorite}
            />
          ))}
        </div>
      )}

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={(page) => updateParams({ page: String(page) }, false)}
      />
    </section>
  )
}