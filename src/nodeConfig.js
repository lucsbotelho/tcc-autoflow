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
  start: {
    label: "Início",
    icon: "fas fa-play-circle",
    data: () => ({ label: "Início" }),
  },
  end: {
    label: "Fim",
    icon: "fas fa-stop-circle",
    data: () => ({ label: "Fim" }),
  },
  process: {
    label: "Processo",
    icon: "fas fa-square",
    data: () => ({ label: "Processo" }),
  },
  espera: {
    label: "Esperar",
    icon: "fa-solid fa-clock",
    data: () => ({ label: "Esperar", motivo: "", tempo: "" }),
  },
  decision: {
    label: "Decisão",
    icon: "fas fa-diamond",
    data: () => ({ label: "Decisão?" }),
  },

  // RH & ADMISSÃO
  verifyDoc: {
    label: "Verificar Documentos",
    icon: "fas fa-file-alt",
    data: () => ({
      label: "Verificar Documentos",
      checklist: {
        rg_cpf: false,
        endereco: false,
        escolaridade: false,
        ctps: false,
        comprovante_residencia: false,
        certidao_nascimento: false,
      },
    }),
  },
  dateInterview: {
    label: "Agendar Entrevista",
    icon: "fas fa-calendar-alt",
    data: () => ({ label: "Agendar Entrevista", date: "" }),
  },
  techinicalInterview: {
    label: "Entrevista Técnica",
    icon: "fas fa-user-tie",
    data: () => ({
      label: "Entrevista Técnica",
      date: "",
      comments: "",
      status: "Pendente",
    }),
  },
  exameAdmissional: {
    label: "Exame Admissional",
    icon: "fas fa-stethoscope",
    data: () => ({
      label: "Exame Admissional",
      dataExame: "",
      endereco: "",
      clinica: "",
      status: "Pendente",
    }),
  },
  cartaOferta: {
    label: "Carta Oferta",
    icon: "fas fa-file-signature",
    data: () => ({
      label: "Carta Oferta",
      cargo: "",
      salario: 0,
      dataInicio: "",
      beneficios: "",
      status: "Pendente",
    }),
  },

  // ONBOARDING & PÓS-ADMISSÃO
  assinaturaContrato: {
    label: "Assinatura Contrato",
    icon: "fas fa-file-contract",
    data: () => ({
      label: "Assinatura Contrato",
      tipo: "CLT",
      dataAssinatura: "",
    }),
  },
  treinamentoAgenda: {
    label: "Agendar Treinamento",
    icon: "fas fa-chalkboard-teacher",
    data: () => ({
      label: "Agendar Treinamento",
      nome: "",
      instrutor: "",
      data: "",
      status: "Agendado",
    }),
  },
  acompanhamentoExp: {
    label: "Acompanhamento de Experiência",
    icon: "fas fa-user-check",
    data: () => ({
      label: "Acompanhamento de Experiência",
      dataInicio: "",
      check30: false,
      check60: false,
      checkFinal: false,
      resultado: "Em Andamento",
    }),
  },

  // COMUNICAÇÃO
  email: {
    label: "Enviar E-mail",
    icon: "fas fa-envelope",
    data: () => ({ label: "Enviar E-mail", to: "", subject: "", body: "" }),
  },
};
