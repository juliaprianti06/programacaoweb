import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Continentes from "./pages/Continente";
import Map from "./pages/Dashboard";
import Sidebar from "./components/sideBar";
import Pais from "./pages/Pais";
import Cidade from "./pages/Cidade";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route element={<Sidebar />}>
          <Route path="/dashboard" element={<Map />} />
          <Route path="/continentes" element={<Continentes />} />
          <Route path="/paises" element={<Pais />} />
          <Route path="/cidades" element={<Cidade />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;