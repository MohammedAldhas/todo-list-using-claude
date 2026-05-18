import { useState, useEffect } from 'react'

interface Todo {
  id: number
  text: string
  done: boolean
}

const STORAGE_KEY = 'todos'

function loadTodos(): Todo[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    return stored ? JSON.parse(stored) : [
      { id: 1, text: 'Buy groceries', done: false },
      { id: 2, text: 'Read a book', done: true },
    ]
  } catch {
    return []
  }
}

export default function App() {
  const [todos, setTodos] = useState<Todo[]>(loadTodos)
  const [input, setInput] = useState('')

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos))
  }, [todos])

  function addTodo() {
    const text = input.trim()
    if (!text) return
    setTodos([...todos, { id: Date.now(), text, done: false }])
    setInput('')
  }

  function toggleTodo(id: number) {
    setTodos(todos.map(t => t.id === id ? { ...t, done: !t.done } : t))
  }

  function deleteTodo(id: number) {
    setTodos(todos.filter(t => t.id !== id))
  }

  const remaining = todos.filter(t => !t.done).length

  return (
    <div className="min-h-screen bg-gray-950 flex items-center justify-center px-4">
      <div className="w-full max-w-md">

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white tracking-tight">My Todos</h1>
          <p className="text-gray-500 mt-1 text-sm">
            {remaining} task{remaining !== 1 ? 's' : ''} remaining
          </p>
        </div>

        {/* Input */}
        <div className="flex gap-2 mb-6">
          <input
            type="text"
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && addTodo()}
            placeholder="Add a new task..."
            className="flex-1 bg-gray-800 text-white placeholder-gray-500 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-indigo-500 transition"
          />
          <button
            onClick={addTodo}
            className="bg-indigo-600 hover:bg-indigo-500 text-white px-5 py-3 rounded-xl text-sm font-medium transition"
          >
            Add
          </button>
        </div>

        {/* List */}
        <div className="space-y-2">
          {todos.length === 0 && (
            <p className="text-center text-gray-600 py-10 text-sm">No tasks yet. Add one above.</p>
          )}
          {todos.map(todo => (
            <div
              key={todo.id}
              className="flex items-center gap-3 bg-gray-800 rounded-xl px-4 py-3 group"
            >
              <button
                onClick={() => toggleTodo(todo.id)}
                className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 transition
                  ${todo.done ? 'border-indigo-500 bg-indigo-500' : 'border-gray-600 hover:border-indigo-400'}`}
              >
                {todo.done && (
                  <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                )}
              </button>

              <span className={`flex-1 text-sm transition ${todo.done ? 'line-through text-gray-500' : 'text-gray-100'}`}>
                {todo.text}
              </span>

              <button
                onClick={() => deleteTodo(todo.id)}
                className="text-gray-600 hover:text-red-400 opacity-0 group-hover:opacity-100 transition text-lg leading-none"
              >
                ×
              </button>
            </div>
          ))}
        </div>

        {/* Footer */}
        {todos.some(t => t.done) && (
          <button
            onClick={() => setTodos(todos.filter(t => !t.done))}
            className="mt-4 w-full text-sm text-gray-600 hover:text-gray-400 transition py-2"
          >
            Clear completed
          </button>
        )}
      </div>
    </div>
  )
}
