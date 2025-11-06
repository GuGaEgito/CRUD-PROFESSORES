import React from "react";
import { Link } from "react-router-dom";
import "./Header.css";

function Header() {
  return (
    <nav className="header">
      <h2>Painel de Controle</h2>
      <ul>
        <li>
          <Link to="/">Home</Link>
        </li>
        <li>
          <Link to="/cadastro">Cadastrar</Link>
        </li>
        <li>
          <Link to="/professores">Professores</Link>
        </li>
      </ul>
    </nav>
  );
}
export default Header;
