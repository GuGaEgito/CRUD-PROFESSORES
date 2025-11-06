import React, { useState } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

// Importação das páginas
import Lista from "./pages/Lista/Lista.js";
import Home from "./pages/Home/Home.js";
import Cadastro from "./pages/Cadastrar/Cadastro.js";

// importação do Header (menu principal)
import Header from "./components/Header/Header.js";

function App() {
  // Estado global simples para login e contatos
  const [professores, setProfessores] = useState([]);

  return (
    <Router>
      <Header />
      <Routes>
       <Route path="/" element={<Home />} />
       <Route path="/cadastro" element={<Cadastro professores={professores} setProfessores={setProfessores}/>} />
       <Route path="/professores" element={<Lista professores={professores} setProfessores={setProfessores} />} />
      </Routes>
    </Router>
  );
}
export default App;
