import { useState } from 'react'
import './App.css'
import ToDolist from './components/ToDolist'
import ToDoForm from './components/ToDoForm'
import Search from './components/Search'
import Filter from './components/Filter'

function App() {
  const [todos, setTodos] = useState([])
  const [search,setSearch] = useState("")
  const [filter, setFilter] = useState("Todas")
  const addToDo = (todo) => {
    setTodos((prevTodos) => [...prevTodos, todo])

  }

  const toggleStatus = (id) => {
    setTodos((prevTodos) =>
      prevTodos.map((todo) => {
        if (todo.id !== id) 
          return todo
        if (todo.status === "Pendente")
          return { ...todo, status: "Iniciada" }
        if (todo.status === "Iniciada")
          return { ...todo, status: "Concluída" }
          if (todo.status === "Concluída") {
        return todo; 
      }
      return todo;
      })
    )
  }

  const removerToDo = (id) =>{
    const newTodos = [...todos];
    if (!window.confirm("Deseja remover esta tarefa?")) return;
    const filteredToDos = newTodos.filter((todo) =>
      todo.id != id ? todo: null)
    setTodos(filteredToDos);
  }
return (
    <div className="app">
      <div className="titulo">
        <p>TaskFlow</p>
      </div>
      <div className="container-filtro">
        <Search search={search} setSearch={setSearch}/>
        <Filter filter={filter} setFilter={setFilter} />
      </div>
      <div className="todo-list">
        <ToDoForm addToDo={addToDo} />
        <ToDolist
          todos={todos}
          toggleStatus={toggleStatus}
          removerToDo ={removerToDo}
          search={search}
          filter={filter}
        />
      </div>
    </div>
  )
}

export default App