import { useEffect } from 'react'
import { useSelector } from 'react-redux'
import './App.css'
import ToastContainer from './components/common/ToastContainer'
import Exercise1Counter from './components/exercises/Exercise1Counter'
import Exercise2Theme from './components/exercises/Exercise2Theme'
import Exercise3AuthFake from './components/exercises/Exercise3AuthFake'
import Exercise4Todo from './components/exercises/Exercise4Todo'
import Exercise5Cart from './components/exercises/Exercise5Cart'
import Exercise6Notification from './components/exercises/Exercise6Notification'
import Exercise7FetchUsers from './components/exercises/Exercise7FetchUsers'
import Exercise8SearchDebounce from './components/exercises/Exercise8SearchDebounce'
import Exercise9AuthApi from './components/exercises/Exercise9AuthApi'
import Exercise10MiniApp from './components/exercises/Exercise10MiniApp'

function App() {
  const theme = useSelector((state) => state.theme.mode)

  useEffect(() => {
    document.body.dataset.theme = theme
  }, [theme])

  return (
    <main className="app-shell">
      <header className="hero-header">
        <h1>Buoi 6 - State Management</h1>
        <p>Redux Toolkit cho Bai 1-9 va Context API cho Bai 10.</p>
      </header>

      <div className="exercise-grid">
        <Exercise1Counter />
        <Exercise2Theme />
        <Exercise3AuthFake />
        <Exercise4Todo />
        <Exercise5Cart />
        <Exercise6Notification />
        <Exercise7FetchUsers />
        <Exercise8SearchDebounce />
        <Exercise9AuthApi />
        <Exercise10MiniApp />
      </div>

      <ToastContainer />
    </main>
  )
}

export default App
