// Mapeamento de tipos de nós para seus grupos na sidebar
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
  Finanças: ["calcIR"],
};

// Configuração detalhada para cada tipo de nó
export const nodeConfig = {
  // --- GERAL ---
  start: { label: "Início", type: "start" },
  process: { label: "Processo", type: "process" },
  espera: { label: "Esperar", type: "espera" },
  decision: { label: "Decisão", type: "decision" },
  end: { label: "Fim", type: "end" },

  // --- RH & ADMISSÃO ---
  verifyDoc: { label: "Verificar Documentos", type: "verifyDoc" },
  dateInterview: { label: "Agendar Entrevista", type: "dateInterview" },
  techinicalInterview: {
    label: "Entrevista Técnica",
    type: "techinicalInterview",
  },
  exameAdmissional: { label: "Exame Admissional", type: "exameAdmissional" },
  cartaOferta: { label: "Carta Oferta", type: "cartaOferta" },

  // --- COMUNICAÇÃO ---
  email: { label: "Enviar E-mail", type: "email" },

  // --- ONBOARDING & PÓS-ADMISSÃO ---
  assinaturaContrato: {
    label: "Assinatura Contrato",
    type: "assinaturaContrato",
  },
  treinamentoAgenda: {
    label: "Agendar Treinamento",
    type: "treinamentoAgenda",
  },
  acompanhamentoExp: {
    label: "Acompanhamento de Experiência",
    type: "acompanhamentoExp",
  },

  // --- FINANÇAS ---
  calcIR: { label: "Cálculo IR", type: "calcIR" },
};
