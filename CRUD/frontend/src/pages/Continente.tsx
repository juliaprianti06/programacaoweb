import "../styles/global.css";
import { IconPlus } from "@tabler/icons-react";
import { useState, useEffect } from "react";
import Tabela from "../components/Tabela";
import { api } from "../services/api";


function Continente() {
  const [nome, setNome] = useState("");
  const [descricao, setDescricao] = useState("");
  const [mostrarForm, setMostrarForm] = useState(false);
  const [continentes, setContinentes] = useState<{ id: number; nome: string; descricao: string }[]>([]);
  const [editando, setEditando] = useState<{ id: number; nome: string; descricao: string } | null>(null);

 useEffect(() => {
  api.get("/continentes")
    .then(({ data }) => setContinentes(Array.isArray(data) ? data : []))
    .catch(() => {});
}, []);

async function handleSubmit(e: React.FormEvent) {
  e.preventDefault();
  const { data: novo } = await api.post("/continentes", { nome, descricao });
  setContinentes((prev) => Array.isArray(prev) ? [...prev, novo] : [novo]);
  setNome("");
  setDescricao("");
  setMostrarForm(false);
}

async function handleDeletar(item: Record<string, any>) {
  await api.delete(`/continentes/${item.id}`);
  setContinentes((prev) => prev.filter((c) => c.id !== item.id));
}

async function handleEditar(item: Record<string, any>) {
  setEditando({ id: item.id, nome: item.nome, descricao: item.descricao });
  setMostrarForm(true);
}

async function handleUpdate(e: React.FormEvent) {
  e.preventDefault();
  if (!editando) return;
  const { data: atualizado } = await api.put(`/continentes/${editando.id}`, {
    nome: editando.nome,
    descricao: editando.descricao,
  });
  setContinentes((prev) => prev.map((c) => c.id === atualizado.id ? atualizado : c));
  setEditando(null);
  setMostrarForm(false);
}
  return (
    <div className="container-global">
  <div className="titulo-global">
    <h1>Continentes</h1>
    <button className="btn-add" onClick={() => setMostrarForm(!mostrarForm)}>
      <IconPlus stroke={3} size={20} />
      Adicionar
    </button>
  </div>
  {mostrarForm && (
    <div className="modal-overlay" onClick={() => { setMostrarForm(false); setEditando(null); }}>
      <form className="form-global" onSubmit={editando ? handleUpdate : handleSubmit} onClick={(e) => e.stopPropagation()}>
        <div className="input-group">
          <label>Nome do continente</label>
          <input
            type="text"
            placeholder="Ex: América"
            value={editando ? editando.nome : nome}
            onChange={(e) => editando ? setEditando({ ...editando, nome: e.target.value }) : setNome(e.target.value)}
          />
        </div>
        <div className="input-group">
          <label>Descrição</label>
          <textarea
            placeholder="Ex: Breve descrição do continente"
            value={editando ? editando.descricao : descricao}
            className="textarea"
            onChange={(e) => {
              editando ? setEditando({ ...editando, descricao: e.target.value }) : setDescricao(e.target.value);
              e.target.style.height = "auto";
              e.target.style.height = e.target.scrollHeight + "px";
            }}
          />
        </div>
        <button type="submit" className="btn-salvar">
          {editando ? "Atualizar Continente" : "Salvar Continente"}
        </button>
      </form>
    </div>
  )}
  <Tabela
    colunas={[
      { chave: "nome", label: "Nome" },
      { chave: "descricao", label: "Descrição" },
    ]}
    dados={continentes}
    onEditar={handleEditar}
    onDeletar={handleDeletar}
  />
</div>
  );
}

export default Continente;