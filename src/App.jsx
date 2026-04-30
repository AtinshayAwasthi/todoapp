import { useState } from 'react'

const FILTERS = ['All', 'Active', 'Completed']

export default function App() {
  const [todos, setTodos] = useState([])
  const [input, setInput] = useState('')
  const [filter, setFilter] = useState('All')

  const add = (e) => {
    e.preventDefault()
    const text = input.trim()
    if (!text) return
    setTodos([...todos, { id: Date.now(), text, done: false }])
    setInput('')
  }

  const toggle = (id) =>
    setTodos(todos.map((t) => (t.id === id ? { ...t, done: !t.done } : t)))

  const remove = (id) => setTodos(todos.filter((t) => t.id !== id))

  const clearCompleted = () => setTodos(todos.filter((t) => !t.done))

  const visible = todos.filter((t) =>
    filter === 'Active' ? !t.done : filter === 'Completed' ? t.done : true
  )

  const remaining = todos.filter((t) => !t.done).length

  return (
    <div className="app">
      <h1>todos</h1>
      <div className="card">
        <form onSubmit={add} className="input-row">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="What needs to be done?"
            autoFocus
          />
          <button type="submit">Add</button>
        </form>

        {todos.length > 0 && (
          <>
            <ul>
              {visible.map((t) => (
                <li key={t.id} className={t.done ? 'done' : ''}>
                  <input type="checkbox" checked={t.done} onChange={() => toggle(t.id)} />
                  <span>{t.text}</span>
                  <button className="del" onClick={() => remove(t.id)}>✕</button>
                </li>
              ))}
            </ul>

            <div className="footer">
              <span>{remaining} left</span>
              <div className="filters">
                {FILTERS.map((f) => (
                  <button
                    key={f}
                    className={filter === f ? 'active' : ''}
                    onClick={() => setFilter(f)}
                  >
                    {f}
                  </button>
                ))}
              </div>
              {todos.some((t) => t.done) && (
                <button onClick={clearCompleted}>Clear done</button>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  )
}
