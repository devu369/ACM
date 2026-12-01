import { useState } from 'react'

function App() {
  const [newtodos, setTodos] = useState([])
  const [inputValue, setInputValue] = useState('')

  function handleAddTask(event) {
    event.preventDefault()
     if (inputValue) {
      setTodos([...newtodos, { id: Date.now(), text: inputValue }])
      setInputValue('')
    }
  }
  function handleDeleteTask(id){
    setTodos(newtodos.filter(todo=>todo.id!==id))
  }
  function handleDoneTask(id){
    setTodos(newtodos.map(todo => {
      if (todo.id === id) {
        return { ...todo, done: !todo.done }
      }
      return todo
    }))
  }
  return (
    <div className="todo-container">
      <h1>My To Do List</h1>
      <ol>
        {newtodos.map((todo) => (
          <li key={todo.id}>
          <span style={{ textDecoration: todo.done ? 'line-through' : 'none' }}>
            {todo.text}
          </span>
          <div className="button-group">
            <button onClick={()=> handleDeleteTask(todo.id)}>Delete</button>
            <button onClick= {()=> handleDoneTask(todo.id)}>Done</button>
          </div>
        </li>
        ))}
      </ol>
      <form onSubmit={handleAddTask}>
        <input 
        type="text" 
        placeholder="Add a new task"
        value = {inputValue} 
        onChange={(e) => setInputValue(e.target.value)}
        />
        <button type="submit">Add</button>
      </form>
    </div>
  )
}
export default App
