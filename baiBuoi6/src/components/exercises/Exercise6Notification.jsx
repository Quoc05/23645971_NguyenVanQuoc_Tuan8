import { useDispatch } from 'react-redux'
import SectionCard from '../common/SectionCard'
import { addNotification } from '../../store/slices/notificationSlice'

function Exercise6Notification() {
  const dispatch = useDispatch()

  return (
    <SectionCard title="Bai 6: Notification System" subtitle="Toast global, goi tu bat ky component, tu mat sau 3s">
      <div className="row">
        <button onClick={() => dispatch(addNotification({ type: 'success', message: 'Thanh cong!' }))}>
          Toast Success
        </button>
        <button onClick={() => dispatch(addNotification({ type: 'info', message: 'Thong bao thong tin.' }))}>
          Toast Info
        </button>
        <button onClick={() => dispatch(addNotification({ type: 'error', message: 'Da co loi xay ra.' }))}>
          Toast Error
        </button>
      </div>
    </SectionCard>
  )
}

export default Exercise6Notification
