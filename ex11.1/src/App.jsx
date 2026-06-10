import { useState } from 'react'
import './App.css'

function App() {
  const [todos, setTodos] = useState([])
  const [text, setText] = useState('')

  function addTodo(e) {
    e.preventDefault()
    if (!text.trim()) return
    setTodos([...todos, text.trim()])
    setText('')
  }
  function deleteTodo(indexToRemove) {
    setTodos(todos.filter((_, index) => index !== indexToRemove))
  }
  return (
    <section id="center">
      <form className="todo-form" onSubmit={addTodo}>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Enter item"
          className="todo-input"
        />
        <button type="submit" className="add-button">Add List</button>
      </form>

      <h2 className="todo-title">List of Items</h2>
      <div className="items-center">
        {todos.map((item, idx) => (
          <div key={idx} className="item-row">
            <p className="item-centered">{item}</p>
            <button
              className="del-button"
              onClick={() => deleteTodo(idx)}
              type="button"
            >
              X
            </button>
          </div>
        ))}
      </div>
    </section>
  )
}

export default App