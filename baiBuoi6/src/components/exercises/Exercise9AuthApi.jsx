import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import SectionCard from '../common/SectionCard'
import { fetchAuthProfile, loginWithApi, logoutApi } from '../../store/slices/authApiSlice'

function Exercise9AuthApi() {
  const dispatch = useDispatch()
  const { token, user, loading, error } = useSelector((state) => state.authApi)

  const [username, setUsername] = useState('emilys')
  const [password, setPassword] = useState('emilyspass')

  const handleLogin = (event) => {
    event.preventDefault()
    dispatch(loginWithApi({ username, password }))
  }

  return (
    <SectionCard title="Bai 9: Auth + API + Token" subtitle="Login API, luu token, goi API can auth, logout xoa token">
      <form className="auth-form" onSubmit={handleLogin}>
        <input value={username} onChange={(event) => setUsername(event.target.value)} placeholder="username" />
        <input
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          placeholder="password"
          type="password"
        />
        <button type="submit" disabled={loading}>
          {loading ? 'Dang login...' : 'Login API'}
        </button>
      </form>

      {token && <p className="result-text">Token: {token.slice(0, 20)}...</p>}
      {error && <p className="error-text">{error}</p>}

      <div className="row">
        <button disabled={!token || loading} onClick={() => dispatch(fetchAuthProfile())}>
          Goi API /auth/me
        </button>
        <button onClick={() => dispatch(logoutApi())}>Logout</button>
      </div>

      {user && (
        <p className="result-text">
          User: {user.username} - {user.email}
        </p>
      )}
    </SectionCard>
  )
}

export default Exercise9AuthApi
