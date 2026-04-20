import { useDispatch, useSelector } from 'react-redux'
import SectionCard from '../common/SectionCard'
import { addTodo, removeTodo, toggleTodo, updateTodo } from '../../store/slices/todosSlice'
import TodoInput from './todos/TodoInput'
import TodoList from './todos/TodoList'

function Exercise4Todo() {
  const dispatch = useDispatch()
  const todos = useSelector((state) => state.todos.items)

  return (
    <SectionCard title="Bai 4: Todo List Global" subtitle="Them/Xoa/Sua todo, state global cho mang todos">
      <TodoInput onAdd={(text) => dispatch(addTodo(text))} />
      <TodoList
        todos={todos}
        onToggle={(id) => dispatch(toggleTodo(id))}
        onDelete={(id) => dispatch(removeTodo(id))}
        onUpdate={(id, text) => dispatch(updateTodo({ id, text }))}
      />
    </SectionCard>
  )
}

export default Exercise4Todo
