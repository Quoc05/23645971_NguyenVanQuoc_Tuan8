import { useState } from 'react'

function TodoItem({ todo, onToggle, onDelete, onUpdate }) {
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState(todo.text)

  const handleSave = () => {
    const nextText = draft.trim()
    if (!nextText) return
    onUpdate(todo.id, nextText)
    setEditing(false)
  }

  return (
    <li className="todo-item">
      {editing ? (
        <input value={draft} onChange={(event) => setDraft(event.target.value)} />
      ) : (
        <span className={todo.completed ? 'todo-done' : ''}>{todo.text}</span>
      )}
      <div className="row">
        <button onClick={() => onToggle(todo.id)}>{todo.completed ? 'Undo' : 'Done'}</button>
        {editing ? (
          <button onClick={handleSave}>Luu</button>
        ) : (
          <button onClick={() => setEditing(true)}>Sua</button>
        )}
        <button onClick={() => onDelete(todo.id)}>Xoa</button>
      </div>
    </li>
  )
}

export default TodoItem
