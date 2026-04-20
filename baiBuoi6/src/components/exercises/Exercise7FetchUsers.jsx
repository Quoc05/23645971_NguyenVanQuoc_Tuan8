import { useDispatch, useSelector } from 'react-redux'
import SectionCard from '../common/SectionCard'
import LoadingSpinner from '../common/LoadingSpinner'
import { fetchUsers } from '../../store/slices/usersSlice'

function Exercise7FetchUsers() {
  const dispatch = useDispatch()
  const { data, loading, error } = useSelector((state) => state.users)

  return (
    <SectionCard title="Bai 7: Fetch Users" subtitle="Global async state: data/loading/error">
      <button onClick={() => dispatch(fetchUsers())}>Tai danh sach user</button>
      {loading && <LoadingSpinner />}
      {error && <p className="error-text">{error}</p>}
      <ul className="simple-list">
        {data.map((user) => (
          <li key={user.id}>
            {user.name} - {user.email}
          </li>
        ))}
      </ul>
    </SectionCard>
  )
}

export default Exercise7FetchUsers
