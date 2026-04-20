import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import SectionCard from '../common/SectionCard'
import { loginFake, logoutFake } from '../../store/slices/fakeAuthSlice'

function UserBanner() {
  const user = useSelector((state) => state.fakeAuth.user)
  return <p className="result-text">Header: {user ? `Xin chao, ${user.username}` : 'Chua dang nhap'}</p>
}

function UserSidebar() {
  const user = useSelector((state) => state.fakeAuth.user)
  return <p className="result-text">Sidebar: {user ? user.username : 'Guest'}</p>
}

function Exercise3AuthFake() {
  const dispatch = useDispatch()
  const user = useSelector((state) => state.fakeAuth.user)
  const [username, setUsername] = useState('')

  const handleLogin = () => {
    if (!username.trim()) return
    dispatch(loginFake({ username: username.trim() }))
    setUsername('')
  }

  return (
    <SectionCard title="Bai 3: Auth gia lap" subtitle="Login/Logout + hien thi username o nhieu component">
      <div className="row">
        <input
          type="text"
          value={username}
          placeholder="Nhap username"
          onChange={(event) => setUsername(event.target.value)}
        />
        <button onClick={handleLogin}>Login</button>
        <button disabled={!user} onClick={() => dispatch(logoutFake())}>
          Logout
        </button>
      </div>
      <UserBanner />
      <UserSidebar />
    </SectionCard>
  )
}

export default Exercise3AuthFake
