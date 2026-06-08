import "../styles/global.css";
import { IconPlus } from "@tabler/icons-react";
import { useState, useEffect } from "react";
import Tabela from "../components/Tabela";
import { Select } from "@mantine/core";
import { api } from "../services/api";

function Pais() {
  const [nome, setNome] = useState("");
  const [populacao, setPopulacao] = useState("");
  const [idioma, setIdioma] = useState("");
  const [moeda, setMoeda] = useState("");
  const [paises, setPaises] = useState<any[]>([]);
  const [mostrarForm, setMostrarForm] = useState(false);
  const [continentes, setContinentes] = useState<{ id: number; nome: string }[]>([]);
  const [continenteId, setContinenteId] = useState("");
  const [editando, setEditando] = useState<any | null>(null);
  const [bandeira, setBandeira] = useState("");

  useEffect(() => {
  api.get("/continentes").then(({ data }) => setContinentes(Array.isArray(data) ? data : []));
  api.get("/paises").then(({ data }) => setPaises(Array.isArray(data) ? data : []));
}, []);

const traducoes: Record<string, string> = {
  "estados unidos": "united states",
  "reino unido": "united kingdom",
  "alemanha": "germany",
  "franca": "france",
  "frança": "france",
  "espanha": "spain",
  "italia": "italy",
  "itália": "italy",
  "china": "china",
  "japao": "japan",
  "japão": "japan",
  "russia": "russia",
  "rússia": "russia",
  "coreia do sul": "south korea",
  "coreia do norte": "north korea",
  "arabia saudita": "saudi arabia",
  "arábia saudita": "saudi arabia",
  "escocia": "scotland",
  "escócia": "scotland",
  "finlandia": "finland",
  "finlândia": "finland",
  "polonia": "poland",
  "polônia": "poland",
  "holanda": "netherlands",
  "paises baixos": "netherlands",
  "países baixos": "netherlands",
  "belgica": "belgium",
  "bélgica": "belgium",
  "suica": "switzerland",
  "suíça": "switzerland",
  "austria": "austria",
  "áustria": "austria",
  "grecia": "greece",
  "grécia": "greece",
  "irlanda": "ireland",
  "noruega": "norway",
  "suecia": "sweden",
  "suécia": "sweden",
  "dinamarca": "denmark",
  "ucrania": "ukraine",
  "ucrânia": "ukraine",
  "turquia": "turkey",
  "uruguai": "uruguay",
  "paraguai": "paraguay",
  "egito": "egypt",
  "africa do sul": "south africa",
  "áfrica do sul": "south africa",
};

async function buscarDadosPais(nomePais: string) {
  if (!nomePais) return { url: "", populacao: "" };
  const nomeIngles = traducoes[nomePais.toLowerCase()] ?? nomePais;
  try {
    const response = await fetch(
      `https://restcountries.com/v3.1/name/${encodeURIComponent(nomeIngles)}?fields=flags,population`
    );
    const data = await response.json();
    if (data.length > 0) {
      return {
        url: data[0].flags.png,
        populacao: String(data[0].population),
      };
    }
  } catch (err) {
    console.log("Erro ao buscar dados do país:", err);
  }
  return { url: "", populacao: "" };
}

async function handleSubmit(e: React.FormEvent) {
  e.preventDefault();
  const { url, populacao: popAPI } = await buscarDadosPais(nome);
  const { data: novo } = await api.post("/paises", {
    nome, populacao: popAPI || populacao, idioma_oficial: idioma, moeda, continente_id: continenteId, bandeira: url,
  });
  const continente = continentes.find((c) => c.id === Number(continenteId));
  setPaises((prev) => [...prev, { ...novo, continente_nome: continente?.nome ?? "", bandeira: url }]);
  setNome(""); setPopulacao(""); setIdioma(""); setMoeda(""); setContinenteId(""); setBandeira("");
  setMostrarForm(false);
}

  async function handleUpdate(e: React.FormEvent) {
  e.preventDefault();
  if (!editando) return;
  const { url, populacao: popAPI } = await buscarDadosPais(editando.nome);
  const { data: atualizado } = await api.put(`/paises/${editando.id}`, {
    nome: editando.nome, populacao: popAPI || editando.populacao, idioma_oficial: editando.idioma_oficial, moeda: editando.moeda, continente_id: editando.continente_id, bandeira: url,
  });
  const continente = continentes.find((c) => c.id === Number(editando.continente_id));
  setPaises((prev) => prev.map((p) => p.id === atualizado.id ? { ...atualizado, continente_nome: continente?.nome ?? "", bandeira: url } : p));
  setEditando(null);
  setMostrarForm(false);
}

async function handleDeletar(item: Record<string, any>) {
  await api.delete(`/paises/${item.id}`);
  setPaises((prev) => prev.filter((p) => p.id !== item.id));
}

async function handleEditar(item: Record<string, any>) {
  const { url, populacao: popAPI } = await buscarDadosPais(item.nome);
  setEditando({ ...item, bandeira: url, populacao: popAPI || item.populacao });
  setMostrarForm(true);
}

  return (
    <div className="container-global">
      <div className="titulo-global">
        <h1>Países</h1>
        <button className="btn-add" onClick={() => { setEditando(null); setMostrarForm(!mostrarForm); }}>
          <IconPlus stroke={3} size={20} />
          Adicionar
        </button>
      </div>
      {mostrarForm && (
        <div className="modal-overlay" onClick={() => { setMostrarForm(false); setEditando(null); }}>
          <form className="form-global" onSubmit={editando ? handleUpdate : handleSubmit} onClick={(e) => e.stopPropagation()}>
            <div className="input-group">
              <label>Nome do País</label>
              <input type="text" placeholder="Ex: Brasil"
                value={editando ? editando.nome : nome}
                onChange={(e) => editando ? setEditando({ ...editando, nome: e.target.value }) : setNome(e.target.value)}
                onBlur={async (e) => {
                  const { url, populacao: popAPI } = await buscarDadosPais(e.target.value);
                  if (!editando) {
                    setBandeira(url);
                    if (popAPI) setPopulacao(popAPI);
                  } else {
                    setEditando((prev: any) => ({ ...prev, bandeira: url, populacao: popAPI || prev.populacao }));
                  }
                }}
              />
            </div>
            <div className="input-group">
              <label>População</label>
              <input type="text" placeholder="Ex: 203000000"
                value={editando ? editando.populacao : populacao}
                onChange={(e) => editando ? setEditando({ ...editando, populacao: e.target.value }) : setPopulacao(e.target.value)} />
            </div>
            <div className="input-group">
              <label>Idioma Oficial</label>
              <input type="text" placeholder="Ex: Português"
                value={editando ? editando.idioma_oficial : idioma}
                onChange={(e) => editando ? setEditando({ ...editando, idioma_oficial: e.target.value }) : setIdioma(e.target.value)} />
            </div>
            <div className="input-group">
              <label>Moeda</label>
              <input type="text" placeholder="Ex: Real (BRL)"
                value={editando ? editando.moeda : moeda}
                onChange={(e) => editando ? setEditando({ ...editando, moeda: e.target.value }) : setMoeda(e.target.value)} />
            </div>
            <div className="input-group">
              <Select
                label="Continente"
                placeholder="Selecione um continente"
                value={editando ? String(editando.continente_id) : continenteId}
                onChange={(value) => editando ? setEditando({ ...editando, continente_id: value }) : setContinenteId(value ?? "")}
                data={continentes.map((c) => ({ value: String(c.id), label: c.nome }))}
                styles={{
                  input: { background: "rgba(255, 255, 255, 0.03)", border: "1px solid rgba(0, 174, 255, 0.2)", color: "white", borderRadius: "10px", marginTop: "10px" },
                  dropdown: { background: "#07111d", border: "1px solid rgba(0, 174, 255, 0.2)", zIndex: 1000 },
                  option: { color: "#c7d8e7", background: "#07111d" },
                }}
              />
            </div>
            <button type="submit" className="btn-salvar">{editando ? "Atualizar País" : "Salvar País"}</button>
          </form>
        </div>
      )}
      <Tabela
        colunas={[
          { chave: "bandeira", label: "Bandeira" },
          { chave: "nome", label: "Nome" },
          { chave: "populacao", label: "População" },
          { chave: "idioma_oficial", label: "Idioma" },
          { chave: "moeda", label: "Moeda" },
          { chave: "continente_nome", label: "Continente" },
        ]}
        dados={paises}
        onEditar={handleEditar}
        onDeletar={handleDeletar}
      />
    </div>
  );
}

export default Pais;