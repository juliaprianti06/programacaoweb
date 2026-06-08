import "../styles/global.css";
import { IconPlus } from "@tabler/icons-react";
import { useState, useEffect } from "react";
import Tabela from "../components/Tabela";
import { Select } from "@mantine/core";
import { api } from "../services/api";

function Cidade() {
  const [nome, setNome] = useState("");
  const [populacao, setPopulacao] = useState("");
  const [latitude, setLatitude] = useState("");
  const [longitude, setLongitude] = useState("");
  const [paisId, setPaisId] = useState("");
  const [paises, setPaises] = useState<{ id: number; nome: string }[]>([]);
  const [cidades, setCidades] = useState<any[]>([]);
  const [mostrarForm, setMostrarForm] = useState(false);
  const [editando, setEditando] = useState<any | null>(null);
useEffect(() => {
  api.get("/paises").then(({ data }) => setPaises(Array.isArray(data) ? data : []));
  api.get("/cidades").then(({ data }) => setCidades(Array.isArray(data) ? data : []));
}, []);

async function handleSubmit(e: React.FormEvent) {
  e.preventDefault();
  if (!paisId) {
    alert("Selecione um país");
    return;
  }
  const paisSelecionado = paises.find((p) => p.id === Number(paisId));
  const coords = await buscarCoordenadas(nome, paisSelecionado?.nome ?? "");
  const { data: nova } = await api.post("/cidades", {
    nome,
    populacao,
    latitude: coords?.latitude ?? latitude,
    longitude: coords?.longitude ?? longitude,
    pais_id: paisId,
  });
  const pais = paises.find((p) => p.id === Number(paisId));
  setCidades((prev) => [...prev, { ...nova, pais_nome: pais?.nome ?? "" }]);
  setNome(""); setPopulacao(""); setLatitude(""); setLongitude(""); setPaisId("");
  setMostrarForm(false);
}

async function handleUpdate(e: React.FormEvent) {
  e.preventDefault();
  if (!editando) return;
  const paisSelecionado = paises.find((p) => p.id === Number(editando.pais_id));
  const coords = await buscarCoordenadas(editando.nome, paisSelecionado?.nome ?? "");
  const { data: atualizado } = await api.put(`/cidades/${editando.id}`, {
    nome: editando.nome,
    populacao: editando.populacao,
    latitude: coords?.latitude ?? editando.latitude,
    longitude: coords?.longitude ?? editando.longitude,
    pais_id: editando.pais_id,
  });
  const pais = paises.find((p) => p.id === Number(editando.pais_id));
  setCidades((prev) => prev.map((c) => c.id === atualizado.id ? { ...atualizado, pais_nome: pais?.nome ?? "" } : c));
  setEditando(null);
  setMostrarForm(false);
}

async function handleDeletar(item: Record<string, any>) {
  await api.delete(`/cidades/${item.id}`);
  setCidades((prev) => prev.filter((c) => c.id !== item.id));
}

function handleEditar(item: Record<string, any>) {
  setEditando(item);
  setMostrarForm(true);
}

async function buscarCoordenadas(nomeCidade: string, paisNome: string) {
  try {
    const consulta = `${nomeCidade}, ${paisNome}`;
    const response = await fetch(
      `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(consulta)}&format=json&limit=1`
    );
    const data = await response.json();
    if (data.length > 0) {
      return { latitude: data[0].lat, longitude: data[0].lon };
    }
  } catch (err) {
    console.log("Erro ao buscar coordenadas:", err);
  }
  return null;
}
  return (
    <div className="container-global">
      <div className="titulo-global">
        <h1>Cidades</h1>
        <button className="btn-add" onClick={() => { setEditando(null); setMostrarForm(!mostrarForm); }}>
          <IconPlus stroke={3} size={20} />
          Adicionar
        </button>
      </div>
      {mostrarForm && (
        <div className="modal-overlay" onClick={() => { setMostrarForm(false); setEditando(null); }}>
          <form className="form-global" onSubmit={editando ? handleUpdate : handleSubmit} onClick={(e) => e.stopPropagation()}>
            <div className="input-group">
              <label>Nome da Cidade</label>
              <input type="text" placeholder="Ex: São José dos Campos"
                value={editando ? editando.nome : nome}
                onChange={(e) => editando ? setEditando({ ...editando, nome: e.target.value }) : setNome(e.target.value)}/>
            </div>
            <div className="input-group">
              <label>População</label>
              <input type="text" placeholder="Ex: 730000"
                value={editando ? editando.populacao : populacao}
                onChange={(e) => editando ? setEditando({ ...editando, populacao: e.target.value }) : setPopulacao(e.target.value)} />
            </div>
            <div className="input-group">
              <label>País</label>
              <Select
                placeholder="Selecione um país"
                value={editando ? String(editando.pais_id) : paisId}
                onChange={(value) => editando ? setEditando({ ...editando, pais_id: value }) : setPaisId(value ?? "")}
                data={paises.map((p) => ({ value: String(p.id), label: p.nome }))}
                styles={{
                  input: { background: "rgba(255, 255, 255, 0.03)", border: "1px solid rgba(0, 174, 255, 0.2)", color: "white", borderRadius: "10px" },
                  dropdown: { background: "#07111d", border: "1px solid rgba(0, 174, 255, 0.2)", zIndex: 2000 },
                  option: { color: "#c7d8e7", background: "#07111d" },
                }}
              />
            </div>
            <button type="submit" className="btn-salvar">{editando ? "Atualizar Cidade" : "Salvar Cidade"}</button>
          </form>
        </div>
      )}
      <Tabela
        colunas={[
          { chave: "nome", label: "Nome" },
          { chave: "populacao", label: "População" },
          { chave: "latitude", label: "Latitude" },
          { chave: "longitude", label: "Longitude" },
          { chave: "pais_nome", label: "País" },
        ]}
        dados={cidades}
        onEditar={handleEditar}
        onDeletar={handleDeletar}
      />
    </div>
  );
}

export default Cidade;