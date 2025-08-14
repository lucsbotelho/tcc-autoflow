import React from "react";
import { Handle, Position } from "@xyflow/react";
import { getColorForString, formatDateTime } from "../../utils";

import "./CustomNode.css";

// --- NÓS GERAIS ---

export function StartNode({ data }) {
  return (
    <div className="node-body start">
      <Handle type="source" position={Position.Bottom} />
      <span>
        <i className="fas fa-play-circle"></i>
        {data.label}
      </span>
    </div>
  );
}

export function EndNode({ data }) {
  return (
    <div className="node-body end">
      <Handle type="target" position={Position.Top} />
      <span>
        <i className="fas fa-stop-circle"></i>
        {data.label}
      </span>
    </div>
  );
}

export function EsperaNode({ data }) {
  const { motivo = "" } = data;
  const { tempo = "" } = data;

  return (
    <div className="node-body espera">
      <Handle type="target" position={Position.Top} />
      <div>
        <i className="fas fa-solid fa-clock" style={{ marginRight: "8px" }}></i>
        {data.label}
      </div>
      <div className="node-props">
        {motivo && (
          <div className="prop-row">
            <span className="prop-label">Razão:</span>
            <span className="prop-value">{motivo}</span>
          </div>
        )}
        {tempo && (
          <div className="prop-row">
            <span className="prop-label">Tempo:</span>
            <span className="prop-value">{tempo}</span>
          </div>
        )}
      </div>
      <Handle type="source" position={Position.Bottom} />
    </div>
  );
}

export function DecisionNode({ data }) {
  return (
    <div className="node-body decision">
      <Handle type="target" position={Position.Top} />
      <span>
        <i className="fas fa-diamond"></i>
        {data.label}
      </span>
      <div className="decision-node-labels">
        <span>Não</span>
        <span>Sim</span>
      </div>
      <Handle
        type="source"
        position={Position.Left}
        id="nao" // ID para identificar a alça
      />
      <Handle
        type="source"
        position={Position.Right}
        id="sim" // ID para identificar a alça
      />{" "}
    </div>
  );
}

export function ProcessoNode({ data }) {
  return (
    <div className="node-body process">
      <Handle type="target" position={Position.Top} />
      <div>
        <i className="fas fa-square"></i>
        {data.label}
      </div>
      <Handle type="source" position={Position.Bottom} />
    </div>
  );
}

// --- NÓS DE RH E ADMISSÃO ---

export function VerifyDocNode({ data }) {
  const { label = "Verificar Documentos", checklist = {} } = data;
  const total = Object.keys(checklist).length;
  const concluidos = Object.values(checklist).filter(Boolean).length;
  return (
    <div className="node-body verifyDoc">
      <Handle type="target" position={Position.Top} />
      <div className="node-title">
        <i className="fas fa-file-alt"></i>
        {label}
      </div>
      <small>
        Progresso: {concluidos}/{total}
      </small>
      <Handle type="source" position={Position.Bottom} />
    </div>
  );
}

export function DateInterviewNode({ data }) {
  const { label = "Agendar Entrevista", date = "" } = data;
  return (
    <div className="node-body dateInterview">
      <Handle type="target" position={Position.Top} />
      <div className="node-title">
        <i className="fas fa-calendar-alt"></i> {label}
      </div>
      {date && <small>Data: {formatDateTime(date)}</small>}
      <Handle type="source" position={Position.Bottom} />
    </div>
  );
}

export function EntrevistaTecnicaNode({ data }) {
  const {
    label = "Entrevista Técnica",
    date = "",
    comments = "",
    status = "Pendente",
  } = data;
  const stacks = (comments || "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

  const statusConfig = {
    Aprovado: { icon: "fa-check-circle", color: "var(--node-start-border)" },
    Reprovado: { icon: "fa-times-circle", color: "var(--node-end-border)" },
    Pendente: {
      icon: "fa-user-tie",
      color: "var(--node-techInterview-border)",
    },
  };
  const currentStatus = statusConfig[status] || statusConfig.Pendente;

  return (
    <div
      className={`node-body techinicalInterview status-${status.toLowerCase()}`}
    >
      <Handle type="target" position={Position.Top} />
      <div className="node-title">
        <i
          className={`fas ${currentStatus.icon}`}
          style={{ color: currentStatus.color, marginRight: "8px" }}
        ></i>
        {label}
      </div>
      <div className="node-props">
        <div className="prop-row">
          <span className="prop-label">Status:</span>
          <span
            className="prop-value"
            style={{ color: currentStatus.color, fontWeight: "bold" }}
          >
            {status}
          </span>
        </div>
        {date && (
          <div className="prop-row">
            <span className="prop-label">Data:</span>
            <span className="prop-value">{formatDateTime(date)}</span>
          </div>
        )}
        {stacks.length > 0 && (
          <div className="prop-row">
            <span className="prop-label">Stacks:</span>
            <div className="prop-value stacks-container">
              {stacks.map((stack, index) => {
                const colors = getColorForString(stack);
                return (
                  <span
                    key={index}
                    className="stack-tag"
                    style={{ backgroundColor: colors.bg, color: colors.text }}
                  >
                    {stack}
                  </span>
                );
              })}
            </div>
          </div>
        )}
      </div>
      <div className="decision-node-labels">
        <span>Reprovado</span>
        <span>Aprovado</span>
      </div>
      <Handle
        type="source"
        position={Position.Bottom}
        id="reprovado"
        style={{ left: "25%" }}
      />
      <Handle
        type="source"
        position={Position.Bottom}
        id="aprovado"
        style={{ left: "75%" }}
      />
    </div>
  );
}

export function ExameAdmissionalNode({ data }) {
  const {
    label = "Exame Admissional",
    status = "Agendado",
    clinica = "",
    endereco = "",
    dataExame = "",
  } = data;
  return (
    <div className="node-body exameAdmissional">
      <Handle type="target" position={Position.Top} />
      <div className="node-title">
        <i className="fas fa-stethoscope"></i>
        {label}
      </div>
      <div className="node-props">
        <div className="prop-row">
          <span className="prop-label">Status:</span>
          <span className="prop-value">{status}</span>
        </div>
        {clinica && (
          <div className="prop-row">
            <span className="prop-label">Clínica:</span>
            <span className="prop-value">{clinica}</span>
          </div>
        )}
        {endereco && (
          <div className="prop-row">
            <span className="prop-label">Endereço:</span>
            <span className="prop-value">{endereco}</span>
          </div>
        )}
        {dataExame && (
          <div className="prop-row">
            <span className="prop-label">Data:</span>
            <span className="prop-value">{formatDateTime(dataExame)}</span>
          </div>
        )}
      </div>
      <Handle type="source" position={Position.Bottom} />
    </div>
  );
}

export function CartaOfertaNode({ data }) {
  const {
    label = "Carta Oferta",
    cargo = "",
    status = "Pendente",
    salario = 0,
  } = data;

  const statusConfig = {
    Aceita: { icon: "fa-check-circle", color: "var(--node-start-border)" },
    Recusada: { icon: "fa-times-circle", color: "var(--node-end-border)" },
    Enviada: { icon: "fa-paper-plane", color: "var(--node-email-border)" },
    Pendente: {
      icon: "fa-file-signature",
      color: "var(--node-techInterview-border)",
    },
  };
  const currentStatus = statusConfig[status] || statusConfig.Pendente;

  return (
    <div className={`node-body cartaOferta status-${status.toLowerCase()}`}>
      <Handle type="target" position={Position.Top} />
      <div className="node-title">
        <i
          className={`fas ${currentStatus.icon}`}
          style={{ color: currentStatus.color, marginRight: "8px" }}
        ></i>
        {label}
      </div>
      <div className="node-props">
        <div className="prop-row">
          <span className="prop-label">Status:</span>
          <span
            className="prop-value"
            style={{ color: currentStatus.color, fontWeight: "bold" }}
          >
            {status}
          </span>
        </div>
        {cargo && (
          <div className="prop-row">
            <span className="prop-label">Cargo:</span>
            <span className="prop-value">{cargo}</span>
          </div>
        )}
        {salario > 0 && (
          <div className="prop-row">
            <span className="prop-label">Salário:</span>
            <span className="prop-value">R$ {salario.toFixed(2)}</span>
          </div>
        )}
      </div>
      <div className="decision-node-labels">
        <span>Recusada</span>
        <span>Aceita</span>
      </div>
      <Handle
        type="source"
        position={Position.Bottom}
        id="Recusada"
        style={{ left: "25%" }}
      />
      <Handle
        type="source"
        position={Position.Bottom}
        id="Aceita"
        style={{ left: "75%" }}
      />
    </div>
  );
}

// --- NÓS DE ONBOARDING E PÓS-ADMISSÃO ---
export function AssinaturaContratoNode({ data }) {
  const {
    label = "Assinatura Contrato",
    tipo = "CLT",
    dataAssinatura = "",
  } = data;

  return (
    <div className="node-body assinaturaContrato">
      <Handle type="target" position={Position.Top} />
      <div className="node-title">
        <i className="fas fa-file-contract"></i>
        {label}
      </div>
      <div className="node-props">
        <div className="prop-row">
          <span className="prop-label">Tipo:</span>
          <span className="prop-value">{tipo}</span>
        </div>
        {/* Adicionamos a exibição da data, se ela existir */}
        {dataAssinatura && (
          <div className="prop-row">
            <span className="prop-label">Assinado em:</span>
            <span className="prop-value">{formatDateTime(dataAssinatura)}</span>
          </div>
        )}
      </div>
      <Handle type="source" position={Position.Bottom} />
    </div>
  );
}

export function TreinamentoAgendaNode({ data }) {
  const {
    label = "Agendar Treinamento",
    nome = "",
    instrutor = "",
    dataTreinamento = "",
    status = "Pendente",
  } = data;

  const statusConfig = {
    Concluído: { icon: "fa-check-circle", color: "var(--node-start-border)" },
    Agendado: { icon: "fa-calendar-check", color: "var(--node-email-border)" },
    Pendente: {
      icon: "fa-chalkboard-teacher",
      color: "var(--node-techInterview-border)",
    },
  };
  const currentStatus = statusConfig[status] || statusConfig.Pendente;

  return (
    <div
      className={`node-body treinamentoAgenda status-${status.toLowerCase()}`}
    >
      <Handle type="target" position={Position.Top} />
      <div className="node-title">
        <i
          className={`fas ${currentStatus.icon}`}
          style={{ color: currentStatus.color, marginRight: "8px" }}
        ></i>
        {label}
      </div>
      <div className="node-props">
        <div className="prop-row">
          <span className="prop-label">Status:</span>
          <span
            className="prop-value"
            style={{ color: currentStatus.color, fontWeight: "bold" }}
          >
            {status}
          </span>
        </div>
        {nome && (
          <div className="prop-row">
            <span className="prop-label">Curso:</span>
            <span className="prop-value">{nome}</span>
          </div>
        )}
        {instrutor && (
          <div className="prop-row">
            <span className="prop-label">Instrutor: </span>
            <span className="prop-value">{instrutor}</span>
          </div>
        )}
        {dataTreinamento && (
          <div className="prop-row">
            <span className="prop-label">Data:</span>
            <span className="prop-value">
              {formatDateTime(dataTreinamento)}
            </span>
          </div>
        )}
      </div>
      <Handle type="source" position={Position.Bottom} />
    </div>
  );
}

export function AcompanhamentoExpNode({ data }) {
  const {
    label = "Acompanhamento de Experiência",
    resultado = "Em Andamento",
    check30 = false,
    check60 = false,
    checkFinal = false,
  } = data;

  // Calcula o progresso
  const checks = [check30, check60, checkFinal];
  const concluidos = checks.filter(Boolean).length;
  const total = checks.length;

  const statusConfig = {
    Aprovado: { icon: "fa-check-circle", color: "var(--node-start-border)" },
    "Não Aprovado": {
      icon: "fa-times-circle",
      color: "var(--node-end-border)",
    },
    "Em Andamento": {
      icon: "fa-user-check",
      color: "var(--node-techInterview-border)",
    },
  };
  const currentStatus = statusConfig[resultado] || statusConfig["Em Andamento"];

  return (
    <div
      className={`node-body acompanhamentoExp status-${resultado
        .toLowerCase()
        .replace(" ", "-")}`}
    >
      <Handle type="target" position={Position.Top} />
      <div className="node-title">
        <i
          className={`fas ${currentStatus.icon}`}
          style={{ color: currentStatus.color, marginRight: "8px" }}
        ></i>
        {label}
      </div>

      <div className="prop-row">
        <span className="prop-label">Data da Experiência:</span>
        <span className="prop-value">
          {data.dataInicio ? formatDateTime(data.dataInicio) : "Não definido"}
        </span>
      </div>

      <div className="node-props">
        <div className="prop-row">
          <span className="prop-label">Resultado:</span>
          <span
            className="prop-value"
            style={{ color: currentStatus.color, fontWeight: "bold" }}
          >
            {resultado}
          </span>
        </div>
        <div className="prop-row">
          <span className="prop-label">Progresso:</span>
          <span className="prop-value">
            {concluidos} de {total} feedbacks
          </span>
        </div>
      </div>
      {/* Adicionamos saídas de decisão */}
      <div className="decision-node-labels">
        <span>Não Aprovado</span>
        <span>Aprovado</span>
      </div>
      <Handle
        type="source"
        position={Position.Bottom}
        id="Não Aprovado"
        style={{ left: "25%" }}
      />
      <Handle
        type="source"
        position={Position.Bottom}
        id="Aprovado"
        style={{ left: "75%" }}
      />
    </div>
  );
}

// --- NÓS DE COMUNICAÇÃO ---
export function EmailNode({ data }) {
  const { label = "Enviar E-mail", to = "", subject = "" } = data;
  return (
    <div className="node-body email">
      <Handle type="target" position={Position.Top} />

      <div className="node-title">
        <i className="fas fa-envelope"></i>
        {label}
      </div>
      <div className="prop-row">
        <span className="prop-label">Para:</span>
        <span className="prop-value">{to}</span>
      </div>
      {subject && (
        <div className="prop-row">
          <span className="prop-label">Assunto:</span>
          <span className="prop-value">{subject}</span>
        </div>
      )}

      <Handle type="source" position={Position.Bottom} />
    </div>
  );
}
