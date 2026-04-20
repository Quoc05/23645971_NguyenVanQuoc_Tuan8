import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import SectionCard from '../common/SectionCard'
import LoadingSpinner from '../common/LoadingSpinner'
import { clearResults, searchUsers, setQuery } from '../../store/slices/searchSlice'

function Exercise8SearchDebounce() {
  const dispatch = useDispatch()
  const { query, results, loading, error } = useSelector((state) => state.search)

  useEffect(() => {
    const keyword = query.trim()
    if (!keyword) {
      dispatch(clearResults())
      return undefined
    }

    const timer = setTimeout(() => {
      dispatch(searchUsers(keyword))
    }, 500)

    return () => clearTimeout(timer)
  }, [query, dispatch])

  return (
    <SectionCard title="Bai 8: Search + Debounce + API" subtitle="Goi API khi dung go va luu ket qua vao global state">
      <input
        type="text"
        value={query}
        placeholder="Tim user..."
        onChange={(event) => dispatch(setQuery(event.target.value))}
      />
      {loading && <LoadingSpinner />}
      {error && <p className="error-text">{error}</p>}
      <ul className="simple-list">
        {results.map((user) => (
          <li key={user.id}>
            {user.firstName} {user.lastName}
          </li>
        ))}
      </ul>
    </SectionCard>
  )
}

export default Exercise8SearchDebounce
