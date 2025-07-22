export const nodeGroups = {
  Geral: ["start", "process", "espera", "decision", "end"],
  "RH & Admissão": [
    "verifyDoc",
    "dateInterview",
    "techinicalInterview",
    "exameAdmissional",
    "cartaOferta",
  ],
  Comunicação: ["email"],
  "Onboarding & Pós-Admissão": [
    "assinaturaContrato",
    "treinamentoAgenda",
    "acompanhamentoExp",
  ],
};

export const nodeConfig = {
  //NÓS GERAIS
  start: { label: "Início", data: () => ({ label: "Início" }) },
  end: { label: "Fim", data: () => ({ label: "Fim" }) },
  process: { label: "Processo", data: () => ({ label: "Processo" }) },
  espera: { label: "Esperar", data: () => ({ label: "Esperar" }) },
  decision: { label: "Decisão", data: () => ({ label: "Decisão?" }) },

  // RH & ADMISSÃO
  verifyDoc: {
    label: "Verificar Documentos",
    data: () => ({
      label: "Verificar Documentos",
      checklist: {
        rg_cpf: false,
        endereco: false,
        escolaridade: false,
        ctps: false,
      },
    }),
  },
  dateInterview: {
    label: "Agendar Entrevista",
    data: () => ({ label: "Agendar Entrevista", date: "" }),
  },
  techinicalInterview: {
    label: "Entrevista Técnica",
    data: () => ({ label: "Entrevista Técnica", date: "", comments: "" }),
  },
  exameAdmissional: {
    label: "Exame Admissional",
    data: () => ({
      label: "Exame Admissional",
      clinica: "",
      status: "Agendado",
    }),
  },
  cartaOferta: {
    label: "Carta Oferta",
    data: () => ({
      label: "Carta Oferta",
      cargo: "",
      salario: 0,
      dataInicio: "",
      beneficios: "",
      status: "Aguardando Envio",
    }),
  },

  // ONBOARDING & PÓS-ADMISSÃO
  assinaturaContrato: {
    label: "Assinatura Contrato",
    data: () => ({ label: "Assinatura Contrato", tipo: "CLT" }),
  },
  treinamentoAgenda: {
    label: "Agendar Treinamento",
    data: () => ({ label: "Agendar Treinamento" }),
  },
  acompanhamentoExp: {
    label: "Acompanhamento de Experiência",
    data: () => ({ label: "Acompanhamento de Experiência" }),
  },

  // COMUNICAÇÃO
  email: {
    label: "Enviar E-mail",
    data: () => ({ label: "Enviar E-mail", to: "", subject: "", body: "" }),
  },
};
