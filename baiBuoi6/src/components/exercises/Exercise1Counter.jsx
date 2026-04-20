import { useDispatch, useSelector } from 'react-redux'
import SectionCard from '../common/SectionCard'
import { decrement, increment } from '../../store/slices/counterSlice'

function CounterDisplay() {
  const count = useSelector((state) => state.counter.count)
  return <p className="result-text">Count hien tai: {count}</p>
}

function CounterControls() {
  const dispatch = useDispatch()

  return (
    <div className="row">
      <button onClick={() => dispatch(decrement())}>Giam</button>
      <button onClick={() => dispatch(increment())}>Tang</button>
    </div>
  )
}

function Exercise1Counter() {
  return (
    <SectionCard title="Bai 1: Counter Global" subtitle="Global state luu count, component tach A/B">
      <CounterDisplay />
      <CounterControls />
    </SectionCard>
  )
}

export default Exercise1Counter
