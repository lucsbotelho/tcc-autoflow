import React, { useState, useEffect } from "react";
import "./EditPanel.css";

// --- INÍCIO DOS FORMULÁRIOS ESPECÍFICOS ---

// FORMULARIO PAINEL INTELIGENTE - ADICIONADO
function EdgeForm({ data, onDataChange }) {
  return (
    <div className="edit-section">
      <label>Rótulo da Conexão:</label>
      <select
        className="edit-input"
        value={data.label || ""}
        onChange={(e) => onDataChange({ ...data, label: e.target.value })}
      >
        {/* Opções pré-definidas */}
        <option value="">-- Sem Rótulo --</option>
        <option value="Sim">Sim</option>
        <option value="Não">Não</option>
      </select>
    </div>
  );
}

// NÓS PADRÃO
function ProcessoForm({ data, onDataChange }) {
  return (
    <div className="edit-section">
      <label>Rótulo:</label>
      <input
        type="text"
        className="edit-input"
        value={data.label || ""}
        onChange={(e) => onDataChange({ ...data, label: e.target.value })}
      />
    </div>
  );
}

function EsperaForm({ data, onDataChange }) {
  return (
    <>
      <div className="edit-section">
        <label>Rótulo:</label>
        <input
          type="text"
          className="edit-input"
          value={data.label || "Esperar"}
          onChange={(e) => onDataChange({ ...data, label: e.target.value })}
        />
      </div>
      <div className="edit-section">
        <label>Motivo da Espera (documentação):</label>
        <input
          type="text"
          className="edit-input"
          placeholder="Ex: Aprovação do gestor"
          value={data.motivo || ""}
          onChange={(e) => onDataChange({ ...data, motivo: e.target.value })}
        />
      </div>
      <div className="edit-section">
        <label>Tempo Estimado (documentação):</label>
        <input
          type="text"
          className="edit-input"
          placeholder="Ex: 3 dias"
          value={data.tempo || ""}
          onChange={(e) => onDataChange({ ...data, tempo: e.target.value })}
        />
      </div>
    </>
  );
}

function StartEndForm({ data }) {
  return (
    <div className="edit-section">
      <label>Rótulo:</label>
      <input type="text" className="edit-input" value={data.label} disabled />
    </div>
  );
}

function DecisionForm({ data, onDataChange }) {
  return (
    <div className="edit-section">
      <label>Rótulo da Decisão:</label>
      <input
        type="text"
        className="edit-input"
        value={data.label || "Decisão?"}
        onChange={(e) => onDataChange({ ...data, label: e.target.value })}
      />
    </div>
  );
}

// NÓS DE RH E ADMISSÃO

function EntrevistaTecnicaForm({ data, onDataChange }) {
  return (
    <>
      <div className="edit-section">
        <label>Rótulo:</label>
        <input
          type="text"
          className="edit-input"
          value={data.label || "Entrevista Técnica"}
          onChange={(e) => onDataChange({ ...data, label: e.target.value })}
        />
      </div>
      <div className="edit-section">
        <label>Data da Entrevista:</label>
        <input
          type="datetime-local"
          className="edit-input"
          value={data.date || ""}
          onChange={(e) => onDataChange({ ...data, date: e.target.value })}
        />
      </div>
      <div className="edit-section">
        <label>Comentários / Competências (separar por vírgula):</label>
        <textarea
          className="edit-input"
          placeholder="Ex: Boa comunicação, Conhecimento técnico"
          rows="3"
          value={data.comments || ""}
          onChange={(e) => onDataChange({ ...data, comments: e.target.value })}
        />
      </div>
    </>
  );
}

function VerifyDocForm({ data, onDataChange, onResume }) {
  const checklist = data.checklist || {};
  const handleCheckChange = (key, value) => {
    onDataChange({ ...data, checklist: { ...checklist, [key]: value } });
  };

  const handleConcluir = () => {
    // Podemos adicionar uma lógica para ver se tudo foi marcado, se quisermos
    const total = Object.keys(checklist).length;
    const concluidos = Object.values(checklist).filter(Boolean).length;
    if (concluidos < total) {
      if (
        !window.confirm(
          "Ainda há documentos pendentes. Deseja continuar mesmo assim?"
        )
      ) {
        return;
      }
    }
    // Continua o fluxo
    onResume(data);
  };

  return (
    <>
      <div className="edit-section">
        <label>Checklist de Documentos:</label>
        <div className="checklist-container">
          {Object.keys(checklist).map((key) => (
            <div key={key} className="checklist-item">
              <input
                type="checkbox"
                id={`check-${key}`}
                checked={!!checklist[key]}
                onChange={(e) => handleCheckChange(key, e.target.checked)}
              />
              <label htmlFor={`check-${key}`}>
                {key
                  .replace(/_/g, " ")
                  .replace(/\b\w/g, (l) => l.toUpperCase())}
              </label>
            </div>
          ))}
        </div>
      </div>
      <button className="edit-action-btn" onClick={handleConcluir}>
        Documentos Verificados
      </button>
    </>
  );
}

function CartaOfertaForm({ data, onDataChange }) {
  return (
    <>
      <div className="edit-section">
        <label>Cargo:</label>
        <input
          type="text"
          className="edit-input"
          placeholder="Ex: Desenvolvedor Frontend"
          value={data.cargo || ""}
          onChange={(e) => onDataChange({ ...data, cargo: e.target.value })}
        />
      </div>
      <div className="edit-section">
        <label>Salário (R$):</label>
        <input
          type="number"
          className="edit-input"
          placeholder="Ex: 5000"
          value={data.salario || 0}
          onChange={(e) =>
            onDataChange({ ...data, salario: parseFloat(e.target.value) })
          }
        />
      </div>
      <div className="edit-section">
        <label>Data de Início:</label>
        <input
          type="date"
          className="edit-input"
          value={data.dataInicio || ""}
          onChange={(e) =>
            onDataChange({ ...data, dataInicio: e.target.value })
          }
        />
      </div>
      <div className="edit-section">
        <label>Benefícios (separar por vírgula):</label>
        <textarea
          className="edit-input"
          placeholder="Ex: Vale Transporte, Vale Refeição"
          rows="3"
          value={data.beneficios || ""}
          onChange={(e) =>
            onDataChange({ ...data, beneficios: e.target.value })
          }
        />
      </div>
    </>
  );
}

function DateInterviewForm({ data, onDataChange, onResume }) {
  const handleConcluirEEnviar = () => {
    if (!data.date) {
      alert("Por favor, preencha a data da entrevista antes de continuar.");
      return;
    }
    onResume(data);
  };
  return (
    <>
      <div className="edit-section">
        <label>Data da Entrevista:</label>
        <input
          type="datetime-local"
          className="edit-input"
          value={data.date || ""}
          onChange={(e) => onDataChange({ ...data, date: e.target.value })}
        />
      </div>
      {/* O novo e poderoso botão de ação! */}
      <button className="edit-action-btn" onClick={handleConcluirEEnviar}>
        <i className="fas fa-check-double"></i> Concluir e Enviar Convite
      </button>
    </>
  );
}

function ExameAdmissionalForm({ data, onDataChange }) {
  return (
    <>
      <div className="edit-section">
        <label>Clínica / Laboratório:</label>
        <input
          type="text"
          className="edit-input"
          placeholder="Ex: Clínica Saúde & Cia"
          value={data.clinica || ""}
          onChange={(e) => onDataChange({ ...data, clinica: e.target.value })}
        />
      </div>
      <div className="edit-section">
        <label>Endereço:</label>
        <input
          type="text"
          className="edit-input"
          placeholder="Ex: Rua das Flores, 123"
          value={data.endereco || ""}
          onChange={(e) => onDataChange({ ...data, endereco: e.target.value })}
        />
      </div>
      <div className="edit-section">
        <label>Data e Hora do Exame:</label>
        <input
          type="datetime-local"
          className="edit-input"
          value={data.dataExame || ""}
          onChange={(e) => onDataChange({ ...data, dataExame: e.target.value })}
        />
      </div>
    </>
  );
}

// NÓS DE ONBOARDING E PÓS-ADMISSÃO
function AssinaturaContratoForm({ data, onDataChange }) {
  return (
    <>
      <div className="edit-section">
        <label>Tipo de Contrato:</label>
        <select
          className="edit-input"
          value={data.tipo || "CLT"}
          onChange={(e) => onDataChange({ ...data, tipo: e.target.value })}
        >
          <option value="CLT">CLT</option>
          <option value="Estágio">Estágio</option>
          <option value="PJ">PJ</option>
        </select>
      </div>
      <div className="edit-section">
        <label>Data da Assinatura:</label>
        <input
          type="datetime-local"
          className="edit-input"
          value={data.dataAssinatura || ""}
          onChange={(e) =>
            onDataChange({ ...data, dataAssinatura: e.target.value })
          }
        />
      </div>
    </>
  );
}

function TreinamentoAgendaForm({ data, onDataChange }) {
  return (
    <>
      <div className="edit-section">
        <label>Nome do Treinamento:</label>
        <input
          type="text"
          className="edit-input"
          value={data.nome || ""}
          onChange={(e) => onDataChange({ ...data, nome: e.target.value })}
        />
      </div>
      <div className="edit-section">
        <label>Instrutor/Departamento:</label>
        <input
          type="text"
          className="edit-input"
          value={data.instrutor || ""}
          onChange={(e) => onDataChange({ ...data, instrutor: e.target.value })}
        />
      </div>
      <div className="edit-section">
        <label>Data e Hora:</label>
        <input
          type="datetime-local"
          className="edit-input"
          value={data.data || ""}
          onChange={(e) => onDataChange({ ...data, data: e.target.value })}
        />
      </div>
      <div className="edit-section">
        <label>Status:</label>
        <select
          className="edit-input"
          value={data.status || "Agendado"}
          onChange={(e) => onDataChange({ ...data, status: e.target.value })}
        >
          <option value="Agendado">Agendado</option>
          <option value="Concluído">Concluído</option>
        </select>
      </div>
    </>
  );
}

function AcompanhamentoExpForm({ data, onDataChange }) {
  const checklist = {
    check30: data.check30,
    check60: data.check60,
    checkFinal: data.checkFinal,
  };
  const handleCheckChange = (key, value) => {
    onDataChange({ ...data, [key]: value });
  };
  return (
    <>
      <div className="edit-section">
        <label>Data de Início:</label>
        <input
          type="datetime-local"
          className="edit-input"
          value={data.dataInicio || ""}
          onChange={(e) =>
            onDataChange({ ...data, dataInicio: e.target.value })
          }
        />
      </div>
      <div className="edit-section">
        <label>Checkpoints:</label>
        <div className="checklist-container">
          {Object.keys(checklist).map((key) => (
            <div key={key} className="checklist-item">
              <input
                type="checkbox"
                id={`check-${key}`}
                checked={!!data[key]}
                onChange={(e) => handleCheckChange(key, e.target.checked)}
              />
              <label htmlFor={`check-${key}`}>{`Feedback ${key.replace(
                "check",
                ""
              )} dias`}</label>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

//COMUNICAÇÃO
function EmailForm({ data, onDataChange }) {
  return (
    <>
      <div className="edit-section">
        <label>Para:</label>
        <input
          type="email"
          className="edit-input"
          placeholder="destinatario@email.com"
          value={data.to || ""}
          onChange={(e) => onDataChange({ ...data, to: e.target.value })}
        />
      </div>
      <div className="edit-section">
        <label>Assunto:</label>
        <input
          type="text"
          className="edit-input"
          placeholder="Assunto do Email"
          value={data.subject || ""}
          onChange={(e) => onDataChange({ ...data, subject: e.target.value })}
        />
      </div>
      <div className="edit-section">
        <label>Corpo do Email:</label>
        <textarea
          className="edit-input"
          placeholder="Escreva o conteúdo do email aqui..."
          rows="4"
          value={data.body || ""}
          onChange={(e) => onDataChange({ ...data, body: e.target.value })}
        />
      </div>
    </>
  );
}
// --- FIM DOS FORMULÁRIOS ---

export default function EditPanel({
  element,
  onSave,
  onClose,
  onResume,
  isRunning,
  activeNodeId,
}) {
  const [formData, setFormData] = useState({});

  useEffect(() => {
    if (!element) return;
    setFormData(element.source ? { label: element.label || "" } : element.data);
  }, [element]);

  const handleSave = () => {
    onSave(element.id, formData);
  };

  const isRunMode = isRunning && element?.id === activeNodeId;

  const renderForm = () => {
    if (!element) return null;
    if (element.source) {
      return <EdgeForm data={formData} onDataChange={setFormData} />;
    }
    switch (element.type) {
      case "espera":
        return <EsperaForm data={formData} onDataChange={setFormData} />;
      case "decision":
        return <DecisionForm data={formData} onDataChange={setFormData} />;
      case "dateInterview":
        return (
          <DateInterviewForm
            data={formData}
            onDataChange={setFormData}
            onResume={onResume}
          />
        );
      case "techinicalInterview":
        return (
          <EntrevistaTecnicaForm data={formData} onDataChange={setFormData} />
        );
      case "exameAdmissional":
        return (
          <ExameAdmissionalForm data={formData} onDataChange={setFormData} />
        );
      case "cartaOferta":
        return <CartaOfertaForm data={formData} onDataChange={setFormData} />;

      case "assinaturaContrato":
        return (
          <AssinaturaContratoForm data={formData} onDataChange={setFormData} />
        );
      case "treinamentoAgenda":
        return (
          <TreinamentoAgendaForm data={formData} onDataChange={setFormData} />
        );
      case "acompanhamentoExp":
        return (
          <AcompanhamentoExpForm data={formData} onDataChange={setFormData} />
        );
      default:
        return <ProcessoForm data={formData} onDataChange={setFormData} />;
    }
  };

  return (
    <div className={`edit-panel ${element ? "show" : ""}`}>
      <div className="edit-header">
        <h3>{element?.source ? "Editar Conexão" : "Editar Nó"}</h3>
        <button className="close-btn" onClick={onClose}>
          &times;
        </button>
      </div>

      <div className="edit-content">{renderForm()}</div>

      <div className="edit-footer">
        {isRunMode ? (
          // Se estiver no modo de execução, mostra os botões de AÇÃO
          <div className="action-buttons-container">
            {element.type === "espera" && (
              <button
                className="edit-action-btn"
                onClick={() => onResume(formData)}
              >
                Forçar Continuação
              </button>
            )}
            {element.type === "decision" && (
              <>
                <p className="edit-panel-info">
                  Qual caminho o fluxo deve seguir?
                </p>
                <button
                  className="edit-action-btn"
                  onClick={() => onResume({ ...formData, choice: "Sim" })}
                >
                  Aprovado
                </button>
                <button
                  className="edit-action-btn destructive"
                  onClick={() => onResume({ ...formData, choice: "Não" })}
                >
                  Reprovado
                </button>
              </>
            )}
            {element.type === "techinicalInterview" && (
              <>
                <p className="edit-panel-info">
                  Preencha o formulário e defina o resultado para continuar.
                </p>
                <button
                  className="edit-action-btn"
                  onClick={() =>
                    onResume({
                      ...formData,
                      status: "Aprovado",
                      choice: "Aprovado",
                    })
                  }
                >
                  <i className="fas fa-check"></i> Aprovar e Continuar
                </button>
                <button
                  className="edit-action-btn destructive"
                  onClick={() =>
                    onResume({
                      ...formData,
                      status: "Reprovado",
                      choice: "Reprovado",
                    })
                  }
                >
                  <i className="fas fa-times"></i> Reprovar e Continuar
                </button>
              </>
            )}
            {element.type === "exameAdmissional" && (
              <>
                <p className="edit-panel-info">
                  Preencha os dados do exame para enviar o comunicado ao
                  candidato e continuar.
                </p>
                <button
                  className="edit-action-btn"
                  onClick={() => onResume({ ...formData, status: "Agendado" })}
                >
                  <i className="fas fa-paper-plane"></i> Agendar e Enviar
                  Comunicado
                </button>
              </>
            )}
            {element.type === "cartaOferta" && (
              <>
                {/* ESTÁGIO 1: Mostra o botão de Enviar se o status for 'Pendente' */}
                {element.data.status === "Pendente" && (
                  <>
                    <p className="edit-panel-info">
                      Preencha os dados da proposta para enviar ao candidato.
                    </p>
                    <button
                      className="edit-action-btn"
                      onClick={() =>
                        onResume({ ...formData, status: "Enviada" })
                      }
                    >
                      <i className="fas fa-paper-plane"></i> Enviar Proposta e
                      Aguardar
                    </button>
                  </>
                )}

                {/* ESTÁGIO 2: Mostra os botões de Resposta se o status for 'Enviada' */}
                {element.data.status === "Enviada" && (
                  <>
                    <p className="edit-panel-info">
                      Aguardando resposta do candidato. Qual foi o resultado?
                    </p>
                    <button
                      className="edit-action-btn"
                      onClick={() =>
                        onResume({
                          ...formData,
                          status: "Aceita",
                          choice: "Aceita",
                        })
                      }
                    >
                      <i className="fas fa-check"></i> Proposta Aceita
                    </button>
                    <button
                      className="edit-action-btn destructive"
                      onClick={() =>
                        onResume({
                          ...formData,
                          status: "Recusada",
                          choice: "Recusada",
                        })
                      }
                    >
                      <i className="fas fa-times"></i> Proposta Recusada
                    </button>
                  </>
                )}
              </>
            )}
            {element.type === "assinaturaContrato" && (
              <>
                <p className="edit-panel-info">
                  Registre a data da assinatura para continuar o processo de
                  onboarding.
                </p>
                <button
                  className="edit-action-btn"
                  onClick={() => onResume(formData)}
                >
                  <i className="fas fa-check"></i> Contrato Assinado
                </button>
              </>
            )}
            {element.type === "treinamentoAgenda" && (
              <>
                {element.data.status === "Pendente" && (
                  <>
                    <p className="edit-panel-info">
                      Preencha os dados e agende o treinamento.
                    </p>
                    <button
                      className="edit-action-btn"
                      onClick={() =>
                        onResume({ ...formData, status: "Agendado" })
                      }
                    >
                      <i className="fas fa-calendar-check"></i> Agendar
                      Treinamento
                    </button>
                  </>
                )}

                {element.data.status === "Agendado" && (
                  <>
                    <p className="edit-panel-info">
                      Aguardando a realização do treinamento. O treinamento já
                      foi concluído?
                    </p>
                    <button
                      className="edit-action-btn"
                      onClick={() =>
                        onResume({ ...formData, status: "Concluído" })
                      }
                    >
                      <i className="fas fa-check-double"></i> Marcar como
                      Concluído
                    </button>
                  </>
                )}
              </>
            )}
            {element.type === "acompanhamentoExp" && (
              <>
                <p className="edit-panel-info">
                  Marque os feedbacks concluídos e salve o progresso. Use os
                  botões abaixo apenas para a decisão final.
                </p>
                <button
                  className="edit-action-btn"
                  onClick={() =>
                    onResume({
                      ...formData,
                      resultado: "Aprovado",
                      choice: "Aprovado",
                    })
                  }
                >
                  <i className="fas fa-check"></i> Finalizar Período (Aprovado)
                </button>
                <button
                  className="edit-action-btn destructive"
                  onClick={() =>
                    onResume({
                      ...formData,
                      resultado: "Não Aprovado",
                      choice: "Não Aprovado",
                    })
                  }
                >
                  <i className="fas fa-times"></i> Finalizar Período (Não
                  Aprovado)
                </button>
              </>
            )}
          </div>
        ) : (
          // Se NÃO estiver no modo de execução, mostra o botão de SALVAR
          <button className="edit-save-btn" onClick={handleSave}>
            Salvar Alterações
          </button>
        )}
      </div>
    </div>
  );
}
