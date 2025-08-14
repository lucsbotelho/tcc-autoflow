import { api } from "../api/api";

export const nodeActions = {
  email: async (nodeData) => {
    try {
      console.log("Executando ação de E-mail:", nodeData);

      // Chama a nossa API, que agora usa Ethereal
      const response = await api.sendEmail(nodeData);

      // Pega a URL de visualização da resposta da API
      const previewUrl = response.data.previewUrl;

      /*
      alert(
        `E-mail de teste enviado! A pré-visualização abrirá em uma nova aba.`
      );
*/

      // Para testes, abrimos a URL do Ethereal em uma nova aba do navegador
      if (previewUrl) {
        window.open(previewUrl, "_blank");
      }
    } catch (error) {
      console.error("Falha na ação de enviar e-mail:", error);
      alert("Ocorreu um erro ao tentar enviar o e-mail.");
    }
  },

  dateInterview: (nodeData, openEditPanel) => {
    openEditPanel();
    return new Promise((resolve) => {
      window.resumeWorkflow = (newData) => {
        resolve(newData);
      };
    });
  },

  decision: (nodeData, openEditPanel) => {
    openEditPanel();
    return new Promise((resolve) => {
      window.resumeWorkflow = (choiceData) => {
        resolve(choiceData); // Ex: { choice: 'Aprovado' }
      };
    });
  },

  verifyDoc: (nodeData, openEditPanel) => {
    openEditPanel();
    return new Promise((resolve) => {
      window.resumeWorkflow = (newData) => {
        resolve(newData);
      };
    });
  },

  espera: (nodeData, openEditPanel) => {
    openEditPanel();
    return new Promise((resolve) => {
      console.log(
        "Fluxo pausado no nó de Espera. Aguardando continuação manual."
      );
      window.resumeWorkflow = (newData) => {
        resolve(newData);
      };
    });
  },

  techinicalInterview: (nodeData, openEditPanel) => {
    openEditPanel();
    return new Promise((resolve) => {
      window.resumeWorkflow = (newData) => {
        resolve(newData);
      };
    });
  },

  exameAdmissional: (nodeData, openEditPanel) => {
    openEditPanel();
    return new Promise((resolve) => {
      window.resumeWorkflow = (newData) => {
        resolve(newData);
      };
    });
  },

  cartaOferta: (nodeData, openEditPanel) => {
    openEditPanel();
    return new Promise((resolve) => {
      window.resumeWorkflow = (newData) => {
        resolve(newData);
      };
    });
  },

  assinaturaContrato: (nodeData, openEditPanel) => {
    openEditPanel();
    return new Promise((resolve) => {
      window.resumeWorkflow = (newData) => {
        resolve(newData);
      };
    });
  },

  treinamentoAgenda: (nodeData, openEditPanel) => {
    openEditPanel();
    return new Promise((resolve) => {
      window.resumeWorkflow = (newData) => {
        resolve(newData);
      };
    });
  },

  acompanhamentoExp: (nodeData, openEditPanel) => {
    openEditPanel();
    return new Promise((resolve) => {
      window.resumeWorkflow = (newData) => {
        resolve(newData);
      };
    });
  },
};
