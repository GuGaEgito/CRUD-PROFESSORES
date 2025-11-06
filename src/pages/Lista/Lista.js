import React, { useState } from "react";
import "./Lista.css";

function Lista({ professores, setProfessores }) {
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    nomeCompleto: "",
    cpf: "",
    matricula: "",
    formacao: "",
    emailInstitucional: "",
    telefoneCelular: "",
    logradouro: "",
    numero: "",
    complemento: "",
    cidade: "",
    cep: "",
    uf: "",
  });

  const handleEdit = (professor) => {
    setEditingId(professor.id);
    setFormData({
      nomeCompleto: professor.nomeCompleto,
      cpf: professor.cpf,
      matricula: professor.matricula,
      formacao: professor.formacao,
      emailInstitucional: professor.emailInstitucional,
      telefoneCelular: professor.telefoneCelular,
      logradouro: professor.endereco.logradouro,
      numero: professor.endereco.numero,
      complemento: professor.endereco.complemento,
      cidade: professor.endereco.cidade,
      cep: professor.endereco.cep,
      uf: professor.endereco.uf,
    });
  };

  const handleSave = (id) => {
    setProfessores(
      professores.map((professor) =>
        professor.id === id
          ? {
              ...professor,
              nomeCompleto: formData.nomeCompleto,
              cpf: formData.cpf,
              matricula: formData.matricula,
              formacao: formData.formacao,
              emailInstitucional: formData.emailInstitucional,
              telefoneCelular: formData.telefoneCelular,
              endereco: {
                logradouro: formData.logradouro,
                numero: formData.numero,
                complemento: formData.complemento,
                cidade: formData.cidade,
                cep: formData.cep,
                uf: formData.uf,
              },
            }
          : professor
      )
    );
    setEditingId(null);
  };

  const handleDelete = (id) => {
    setProfessores(professores.filter((professor) => professor.id !== id));
  };

  return (
    <div className="lista-container">
      <h2>Lista de Professores</h2>
      {professores.length === 0 ? (
        <p>Nenhum professor cadastrado.</p>
      ) : (
        <ul>
          {professores.map((professor) => (
            <li key={professor.id} className="professor-item">
              {editingId === professor.id ? (
                <div className="edit-form">
                  <input
                    type="text"
                    placeholder="Nome Completo"
                    value={formData.nomeCompleto}
                    onChange={(e) =>
                      setFormData({ ...formData, nomeCompleto: e.target.value })
                    }
                  />
                  <input
                    type="text"
                    placeholder="CPF"
                    value={formData.cpf}
                    onChange={(e) =>
                      setFormData({ ...formData, cpf: e.target.value })
                    }
                  />
                  <input
                    type="text"
                    placeholder="Matrícula"
                    value={formData.matricula}
                    onChange={(e) =>
                      setFormData({ ...formData, matricula: e.target.value })
                    }
                  />
                  <input
                    type="text"
                    placeholder="Formação / Área de Atuação"
                    value={formData.formacao}
                    onChange={(e) =>
                      setFormData({ ...formData, formacao: e.target.value })
                    }
                  />
                  <input
                    type="email"
                    placeholder="Email Institucional"
                    value={formData.emailInstitucional}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        emailInstitucional: e.target.value,
                      })
                    }
                  />
                  <input
                    type="text"
                    placeholder="Telefone Celular"
                    value={formData.telefoneCelular}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        telefoneCelular: e.target.value,
                      })
                    }
                  />
                  <input
                    type="text"
                    placeholder="Logradouro"
                    value={formData.logradouro}
                    onChange={(e) =>
                      setFormData({ ...formData, logradouro: e.target.value })
                    }
                  />
                  <input
                    type="text"
                    placeholder="Número"
                    value={formData.numero}
                    onChange={(e) =>
                      setFormData({ ...formData, numero: e.target.value })
                    }
                  />
                  <input
                    type="text"
                    placeholder="Complemento"
                    value={formData.complemento}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        complemento: e.target.value,
                      })
                    }
                  />
                  <input
                    type="text"
                    placeholder="Cidade"
                    value={formData.cidade}
                    onChange={(e) =>
                      setFormData({ ...formData, cidade: e.target.value })
                    }
                  />
                  <input
                    type="text"
                    placeholder="CEP"
                    value={formData.cep}
                    onChange={(e) =>
                      setFormData({ ...formData, cep: e.target.value })
                    }
                  />
                  <input
                    type="text"
                    placeholder="UF (Estado)"
                    value={formData.uf}
                    onChange={(e) =>
                      setFormData({ ...formData, uf: e.target.value })
                    }
                  />
                  <button onClick={() => handleSave(professor.id)}>Salvar</button>
                </div>
              ) : (
                <div className="professor-info">
                  <div className="professor-header">
                    <strong>{professor.nomeCompleto}</strong>
                    <div className="action-buttons">
                      <button onClick={() => handleEdit(professor)}>Editar</button>
                      <button onClick={() => handleDelete(professor.id)}>Deletar</button>
                    </div>
                  </div>

                  <div className="professor-body">
                    <div className="professor-section">
                      <h4>Dados Pessoais</h4>
                      <p>CPF: {professor.cpf}</p>
                      <p>Matrícula: {professor.matricula}</p>
                      <p>Formação: {professor.formacao}</p>
                    </div>

                    <div className="professor-section">
                      <h4>Contatos</h4>
                      <p>Email: {professor.emailInstitucional}</p>
                      <p>Telefone: {professor.telefoneCelular}</p>
                    </div>

                    <div className="professor-section">
                      <h4>Endereço</h4>
                      <p>
                        {professor.endereco.logradouro}, nº {professor.endereco.numero}{" "}
                        {professor.endereco.complemento && `- ${professor.endereco.complemento}`}
                      </p>
                      <p>
                        {professor.endereco.cidade} - {professor.endereco.uf},{" "}
                        {professor.endereco.cep}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Lista;
