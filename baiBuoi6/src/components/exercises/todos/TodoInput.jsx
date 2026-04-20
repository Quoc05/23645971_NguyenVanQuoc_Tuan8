import { useState } from 'react'

function TodoInput({ onAdd }) {
  const [text, setText] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()
    const nextValue = text.trim()
    if (!nextValue) return
    onAdd(nextValue)
    setText('')
  }

  return (
    <form className="row" onSubmit={handleSubmit}>
      <input
        type="text"
        value={text}
        placeholder="Them todo"
        onChange={(event) => setText(event.target.value)}
      />
      <button type="submit">Them</button>
    </form>
  )
}

export default TodoInput
