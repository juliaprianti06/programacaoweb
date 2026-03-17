import { useState } from "react";

const ToDoForm = ({ addToDo }) => {
  const [value, setValue] = useState("");
  const [category, setCategory] = useState("");
  const [priority, setPriority] = useState("");
  const [dataVencimento, setDataVencimento] = useState("");
  const hoje = new Date().toLocaleDateString("en-CA");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!value || !category || !priority || !dataVencimento) return;
    const newTodo = {
      id: Date.now(),
      titulo: value,
      categoria: category,
      prioridade: priority,
      status: "Pendente",
      data_criacao: new Date().toLocaleDateString(),
      data_vencimento: dataVencimento  
    };

    addToDo(newTodo);
    setValue("");
    setCategory("");
    setPriority("");
  };

  return (
    <div className="form">
      <form onSubmit={handleSubmit}>
        <div className="container-task">
          <input type="text" className="titulo-task" placeholder="Digite o título da tarefa..." value={value} onChange={(e) => setValue(e.target.value)}/>
          <select className="opcoes" value={category} onChange={(e) => setCategory(e.target.value)}>
            <option value="">Selecione a categoria</option>
            <option value="Trabalho">Trabalho</option>
            <option value="Pessoal">Pessoal</option>
            <option value="Estudos">Estudos</option>
          </select>
          </div>
          <div className="container-form">
          <select className="opcoes" value={priority} onChange={(e) => setPriority(e.target.value)}>
            <option value="">Selecione o nível de prioridade</option>
            <option value="Alta">Alta</option>
            <option value="Media">Média</option>
            <option value="Baixa">Baixa</option>
          </select>
          <input type="date" min={new Date().toISOString().split("T")[0]} className="opcoes" value={dataVencimento} onChange={(e) => setDataVencimento(e.target.value)}/>
          <button className="criar-task" type="submit">Criar Tarefa</button>
        </div>
      </form>
    </div>
  );
};

export default ToDoForm;