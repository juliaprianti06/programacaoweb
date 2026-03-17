import { IoBookmark } from "react-icons/io5";
import { FaTrashAlt } from 'react-icons/fa'; 

const ToDolist = ({ todos, toggleStatus, removerToDo, search, filter}) => {
  return (
    <div className="to-do">
      {todos.filter((todo) =>todo.titulo.toLowerCase().includes(search.toLowerCase()))
    .filter((todo) => filter === "Todas" ? true : todo.prioridade === filter
  )
  .map((todo) => (
        <div className={`card ${todo.status === "Concluída" ? "concluida" : ""}`} key={todo.id}>
           <FaTrashAlt className="remove-btn" onClick={() => removerToDo(todo.id)}/>
           <div className={`flag ${todo.prioridade}`}>
            <IoBookmark />
          </div>
          <h2>{todo.titulo}</h2>
          <p>
            <strong>Categoria:</strong> {todo.categoria}
          </p>
          <div className="status-btn">
            <button
              className={`status ${(todo.status || "Pendente").replace(" ", "-")}`} onClick={() => toggleStatus(todo.id)}>
              {todo.status || "Pendente"}
            </button>
          </div>
          <div className="datas">
            <span>Criada em: {todo.data_criacao}</span>
            <span> Vence em: {todo.data_vencimento.split("-").reverse().join("/")}</span>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ToDolist;