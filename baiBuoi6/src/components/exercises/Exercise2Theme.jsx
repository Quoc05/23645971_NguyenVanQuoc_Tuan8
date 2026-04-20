import { useDispatch, useSelector } from 'react-redux'
import SectionCard from '../common/SectionCard'
import { toggleTheme } from '../../store/slices/themeSlice'

function Exercise2Theme() {
  const dispatch = useDispatch()
  const mode = useSelector((state) => state.theme.mode)

  return (
    <SectionCard title="Bai 2: Theme Toggle" subtitle="Global UI state + luu localStorage">
      <p className="result-text">Theme hien tai: {mode}</p>
      <button onClick={() => dispatch(toggleTheme())}>Chuyen theme</button>
    </SectionCard>
  )
}

export default Exercise2Theme
