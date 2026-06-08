import "../styles/home.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../services/api";

function Home() {
  const [isLoginView, setIsLoginView] = useState(true);
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [nome, setNome] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  
  const scrollToLogin = () => {
    document.getElementById("login-section")?.scrollIntoView({ behavior: "smooth" });
  };

  const toggleView = (isLogin: boolean) => {
    setIsLoginView(isLogin);
    setError('');
    setEmail('');
    setSenha('');
    setNome('');
  };

 const handleLogin = async (e: React.FormEvent) => {
  e.preventDefault();
  setLoading(true);
  setError('');
  try {
    const { data } = await api.post("/auth/login", { email, senha });
    localStorage.setItem("token", data.token);
    window.location.href = "/dashboard";
    window.scrollTo(0, 0);
  } catch (err: any) {
    setError(err.response?.data?.message || 'Email ou senha inválidos.');
  } finally {
    setLoading(false);
  }
};

const handleCadastro = async (e: React.FormEvent) => {
  e.preventDefault();
  setLoading(true);
  setError('');
  try {
    const { data } = await api.post("/auth/cadastro", { nome, email, senha });
    if (data.token) {
      localStorage.setItem("token", data.token);
      window.location.href = "/dashboard";
      window.scrollTo(0, 0);
    } else {
      toggleView(true);
    }
  } catch (err: any) {
    setError(err.response?.data?.message || 'Erro ao criar conta.');
  } finally {
    setLoading(false);
  }
};

  return (
    <div>
      <div className="home">
        <nav className="navbar">
          <span className="navbar-logo">EARTHDATA</span>
          <button className="navbar-login" onClick={scrollToLogin}>Entrar</button>
        </nav>
        <div className="titulo">
          <h1>Gerencie o mundo através dos Dados</h1>
        </div>
      </div>
      <section className="login-section" id="login-section">
        <p>Já tem uma conta?</p>
        <p>Faça login para acessar o sistema ou cadastre-se para começar agora</p>
        <div className="login">
          <div className="form">
            <button
              className={`toggle-btn ${isLoginView ? 'active' : ''}`}
              onClick={() => toggleView(true)}
              disabled={loading}
            >
              Entrar
            </button>
            <button
              className={`toggle-btn ${!isLoginView ? 'active' : ''}`}
              onClick={() => toggleView(false)}
              disabled={loading}
            >
              Criar Conta
            </button>
          </div>
          {error && <p className="mensagem-erro">{error}</p>}
          {isLoginView ? (
            <form className="login-form" onSubmit={handleLogin}>
              <div className="input">
                <label htmlFor="email">Email</label>
                <input
                  type="email"
                  id="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="user@gmail.com"
                  required
                  disabled={loading}
                />
              </div>
              <div className="input">
                <label htmlFor="senha">Senha</label>
                <input
                  type="password"
                  id="senha"
                  value={senha}
                  onChange={(e) => setSenha(e.target.value)}
                  placeholder="••••"
                  required
                  disabled={loading}
                />
              </div>
              <button type="submit" className="login-button" disabled={loading}>
                {loading ? 'Aguarde...' : 'Entrar'}
              </button>
            </form>
          ) : (
            <form className="login-form" onSubmit={handleCadastro}>
              <div className="input">
                <label htmlFor="nome">Como prefere ser chamado?</label>
                <input
                  type="text"
                  id="nome"
                  value={nome}
                  onChange={(e) => setNome(e.target.value)}
                  placeholder="Seu nome"
                  required
                  disabled={loading}
                />
              </div>
              <div className="input">
                <label htmlFor="email">Email</label>
                <input
                  type="email"
                  id="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="user@gmail.com"
                  required
                  disabled={loading}
                />
              </div>
              <div className="input">
                <label htmlFor="senha">Senha</label>
                <input
                  type="password"
                  id="senha"
                  value={senha}
                  onChange={(e) => setSenha(e.target.value)}
                  placeholder="Crie uma senha"
                  required
                  disabled={loading}
                />
              </div>
              <button type="submit" className="login-button" disabled={loading}>
                {loading ? 'Cadastrando...' : 'Cadastrar'}
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}

export default Home;