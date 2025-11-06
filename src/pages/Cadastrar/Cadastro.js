import React, { useState } from "react";
import "./Cadastro.css";

function Cadastro({ professores, setProfessores }) {
  // Estados dos campos
  const [nomeCompleto, setNomeCompleto] = useState("");
  const [cpf, setCpf] = useState("");
  const [matricula, setMatricula] = useState("");
  const [formacao, setFormacao] = useState("");
  const [emailInstitucional, setEmailInstitucional] = useState("");
  const [telefoneCelular, setTelefoneCelular] = useState("");
  const [logradouro, setLogradouro] = useState("");
  const [numero, setNumero] = useState("");
  const [complemento, setComplemento] = useState("");
  const [cidade, setCidade] = useState("");
  const [cep, setCep] = useState("");
  const [uf, setUf] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const novoProfessor = {
      id: Date.now(),
      nomeCompleto,
      cpf,
      matricula,
      formacao,
      emailInstitucional,
      telefoneCelular,
      endereco: {
        logradouro,
        numero,
        complemento,
        cidade,
        cep,
        uf,
      },
    };

    setProfessores([...professores, novoProfessor]);

    // Limpa os campos
    setNomeCompleto("");
    setCpf("");
    setMatricula("");
    setFormacao("");
    setEmailInstitucional("");
    setTelefoneCelular("");
    setLogradouro("");
    setNumero("");
    setComplemento("");
    setCidade("");
    setCep("");
    setUf("");
  };

  return (
    <div className="cadastro-container">
      <h2>Cadastrar Professor</h2>

      <form onSubmit={handleSubmit}>
        {/* DADOS PESSOAIS / PROFISSIONAIS */}
        <h3>Dados Pessoais / Profissionais</h3>
        <input
          type="text"
          placeholder="Nome Completo"
          value={nomeCompleto}
          onChange={(e) => setNomeCompleto(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="CPF"
          value={cpf}
          onChange={(e) => setCpf(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Matrícula / Registro Funcional"
          value={matricula}
          onChange={(e) => setMatricula(e.target.value)}
        />

        <input
          type="text"
          placeholder="Formação / Área de Atuação"
          value={formacao}
          onChange={(e) => setFormacao(e.target.value)}
          required
        />

        {/* CONTATOS */}
        <h3>Contatos</h3>
        <input
          type="email"
          placeholder="Email Institucional"
          value={emailInstitucional}
          onChange={(e) => setEmailInstitucional(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Telefone Celular"
          value={telefoneCelular}
          onChange={(e) => setTelefoneCelular(e.target.value)}
          required
        />

        {/* ENDEREÇO RESIDENCIAL */}
        <h3>Endereço Residencial</h3>
        <input
          type="text"
          placeholder="Logradouro"
          value={logradouro}
          onChange={(e) => setLogradouro(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Número"
          value={numero}
          onChange={(e) => setNumero(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Complemento (Opcional)"
          value={complemento}
          onChange={(e) => setComplemento(e.target.value)}
        />

        <input
          type="text"
          placeholder="Cidade"
          value={cidade}
          onChange={(e) => setCidade(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="CEP"
          value={cep}
          onChange={(e) => setCep(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="UF (Estado)"
          value={uf}
          onChange={(e) => setUf(e.target.value)}
          required
        />

        <button type="submit">Salvar</button>
      </form>
    </div>
  );
}

export default Cadastro;
