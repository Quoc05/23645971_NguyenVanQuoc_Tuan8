import TodoItem from './TodoItem'

function TodoList({ todos, onToggle, onDelete, onUpdate }) {
  if (!todos.length) {
    return <p className="result-text">Chua co todo nao.</p>
  }

  return (
    <ul className="todo-list">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onDelete={onDelete}
          onUpdate={onUpdate}
        />
      ))}
    </ul>
  )
}

export default TodoList
