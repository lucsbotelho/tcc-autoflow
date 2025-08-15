import React, { useState, useCallback, useRef, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  useReactFlow,
  addEdge,
  useNodesState,
  useEdgesState,
} from "@xyflow/react";

import { api } from "../api/api";
import Sidebar from "../components/Sidebar";
import FlowCanvas from "../components/FlowCanvas";
import EditPanel from "../components/EditPanel";
import { nodeActions } from "../actions/nodeActions";

// Importando os nós customizados e suas configurações
import {
  StartNode,
  EndNode,
  EsperaNode,
  DecisionNode,
  ProcessoNode,
  VerifyDocNode,
  DateInterviewNode,
  EntrevistaTecnicaNode,
  ExameAdmissionalNode,
  CartaOfertaNode,
  AssinaturaContratoNode,
  EmailNode,
  TreinamentoAgendaNode,
  AcompanhamentoExpNode,
} from "../components/nodes/CustomNodes.jsx";
import { nodeConfig } from "../nodeConfig";
import { toPng } from "html-to-image";

// Tipos de nós para o React Flow
const nodeTypes = {
  start: StartNode,
  end: EndNode,
  espera: EsperaNode,
  decision: DecisionNode,
  process: ProcessoNode,
  verifyDoc: VerifyDocNode,
  dateInterview: DateInterviewNode,
  techinicalInterview: EntrevistaTecnicaNode,
  exameAdmissional: ExameAdmissionalNode,
  cartaOferta: CartaOfertaNode,
  assinaturaContrato: AssinaturaContratoNode,
  email: EmailNode,
  treinamentoAgenda: TreinamentoAgendaNode,
  acompanhamentoExp: AcompanhamentoExpNode,
};

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export default function EditorPage() {
  const navigate = useNavigate();
  const { flowchartId } = useParams();

  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);

  const [activeInstances, setActiveInstances] = useState([]); //MODIFICADO

  const [flowchartName, setFlowchartName] = useState("Fluxograma Sem Título");

  const { screenToFlowPosition } = useReactFlow();
  const nodeIdCounter = useRef(0);
  const [selectedElement, setSelectedElement] = useState(null);
  const [theme, setTheme] = useState("light");
  const [isRunning, setIsRunning] = useState(false);

  //DAQUI (L69) ATÉ (L79) TEMOS MODIFICAÇÃO
  // Funções de clique agora usam o estado unificado
  const handleNodeClick = useCallback((_, node) => {
    setSelectedElement(node === false ? null : node);
  }, []);
  const handleEdgeClick = useCallback(
    (_, edge) => setSelectedElement(edge),
    []
  );
  const handleClose = useCallback(() => setSelectedElement(null), []);

  useEffect(() => {
    document.body.className = "";
    document.body.classList.add(theme + "-mode");
  }, [theme]);

  const addNode = useCallback(
    (type) => {
      const id = `node-${nodeIdCounter.current++}`;
      const config = nodeConfig[type];
      const initialData = config ? config.data() : { label: `Nó ${type}` };
      const newNode = {
        id,
        type,
        position: screenToFlowPosition({
          x: Math.random() * 400 + 200,
          y: Math.random() * 200 + 100,
        }),
        data: initialData,
      };
      setNodes((nds) => nds.concat(newNode));
    },
    [screenToFlowPosition, setNodes]
  );

  const onConnect = useCallback(
    (params) => {
      const newEdge = { ...params };
      const sourceNode = nodes.find((node) => node.id === params.source);

      if (sourceNode && sourceNode.type === "techinicalInterview") {
        if (params.sourceHandle === "aprovado") {
          newEdge.label = "Aprovado";
        } else if (params.sourceHandle === "reprovado") {
          newEdge.label = "Reprovado";
        }
        newEdge.animated = true;
      }

      if (sourceNode && sourceNode.type === "decision") {
        if (params.sourceHandle === "sim") {
          newEdge.label = "Sim";
        } else if (params.sourceHandle === "nao") {
          newEdge.label = "Não";
        }
        newEdge.animated = true;
      }
      if (sourceNode && sourceNode.type === "cartaOferta") {
        if (params.sourceHandle === "Aceita") {
          newEdge.label = "Aceita";
        } else if (params.sourceHandle === "Recusada") {
          newEdge.label = "Recusada";
        }
        newEdge.animated = true;
      }
      if (sourceNode && sourceNode.type === "acompanhamentoExp") {
        if (params.sourceHandle === "Aprovado") {
          newEdge.label = "Aprovado";
        } else if (params.sourceHandle === "Não Aprovado") {
          newEdge.label = "Não Aprovado";
        }
        newEdge.animated = true;
      }

      setEdges((eds) => addEdge(newEdge, eds));
    },
    [setEdges, nodes]
  );

  const onElementsRemove = useCallback(
    (elementsToRemove) => {
      const nodeIdsToRemove = new Set(
        elementsToRemove.filter((el) => el.type).map((el) => el.id)
      );
      const edgeIdsToRemove = new Set(
        elementsToRemove.filter((el) => !el.type).map((el) => el.id)
      );
      setNodes((nds) => nds.filter((n) => !nodeIdsToRemove.has(n.id)));
      setEdges((eds) => eds.filter((e) => !edgeIdsToRemove.has(e.id)));
    },
    [setNodes, setEdges]
  );

  //MODIFICADO
  const handleSave = useCallback(
    (elementId, data) => {
      // A forma correta de saber se é uma conexão é olhando o elemento selecionado.
      // Conexões (edges) sempre têm as propriedades 'source' e 'target'.
      if (selectedElement && selectedElement.source) {
        // Lógica para salvar a conexão (está correta)
        setEdges((eds) =>
          eds.map((edge) =>
            edge.id === elementId ? { ...edge, label: data.label } : edge
          )
        );
      } else {
        // Se não for uma conexão, com certeza é um nó.
        setNodes((nds) =>
          nds.map((n) => (n.id === elementId ? { ...n, data } : n))
        );
      }
      setSelectedElement(null);
    },
    // Adicionamos 'selectedElement' à lista de dependências
    [selectedElement, setNodes, setEdges]
  );

  const handleThemeToggle = () => {
    setTheme((currentTheme) => (currentTheme === "light" ? "dark" : "light"));
  };

  const handleClear = () => {
    if (window.confirm("Tem certeza que deseja limpar todo o fluxograma?")) {
      setNodes([]);
      setEdges([]);
    }
  };

  const handleSaveFlowchart = async () => {
    if (
      flowchartName === "Fluxograma Sem Título" ||
      flowchartName.trim() === ""
    ) {
      alert("Por favor, dê um nome ao seu fluxograma antes de salvar.");
      return;
    }
    let thumbnailDataUrl = null;
    try {
      const flowPane = document.querySelector(".react-flow__viewport");
      if (flowPane) {
        thumbnailDataUrl = await toPng(flowPane, {
          cacheBust: true,
          pixelRatio: 1,
        });
      }
    } catch (error) {
      console.error("Erro ao gerar a miniatura do fluxograma:", error);
    }
    const flowchartData = {
      name: flowchartName,
      nodes,
      edges,
      thumbnail: thumbnailDataUrl,
    };
    try {
      if (flowchartId) {
        await api.updateFlowchart(flowchartId, flowchartData);
        alert(`Fluxograma "${flowchartName}" atualizado!`);
      } else {
        // Se é um novo fluxograma, após salvar, queremos ir para a página de edição dele
        const response = await api.createFlowchart(flowchartData);
        alert(`Fluxograma "${flowchartName}" salvo com sucesso!`);
        navigate(`/editor/${response.data.id}`); // Redireciona para a URL correta
      }
    } catch (error) {
      console.error("Erro ao salvar:", error);
      alert("Houve um erro ao salvar o fluxograma.");
    }
  };

  const handleRun = async () => {
    if (isRunning) return;
    setIsRunning(true);
    setSelectedElement(null);

    const startNode = nodes.find((node) => node.type === "start");
    if (!startNode) {
      alert("Erro: Fluxograma precisa de um nó de 'Início'.");
      setIsRunning(false);
      return;
    }

    try {
      let currentNode = startNode;
      while (currentNode && currentNode.type !== "end") {
        setActiveInstances([
          { current_node_id: currentNode.id, isPaused: false },
        ]);
        const action = nodeActions[currentNode.type];
        let updatedData = null;

        if (action) {
          setActiveInstances([
            { current_node_id: currentNode.id, isPaused: true },
          ]);
          updatedData = await action(currentNode.data, () =>
            handleNodeClick(null, currentNode)
          );
          console.log("Retorno da ação:", updatedData);
          if (updatedData) {
            setNodes((nds) =>
              nds.map((n) =>
                n.id === currentNode.id ? { ...n, data: updatedData } : n
              )
            );
            setSelectedElement((prev) =>
              prev && prev.id === currentNode.id
                ? { ...prev, data: updatedData }
                : prev
            );
          }
          if (currentNode.type === "dateInterview" && updatedData?.date) {
            try {
              // A lógica de enviar e-mail fica isolada aqui
              const emailBody = `Sua entrevista foi agendada para: ${new Date(
                updatedData.date
              ).toLocaleString("pt-BR")}.`;
              const response = await api.sendEmail({
                to: "candidato@email.com",
                subject: "Convite para Entrevista",
                body: emailBody,
              });
              alert("Convite de entrevista enviado!");
              if (response.data.previewUrl) {
                window.open(response.data.previewUrl, "_blank");
              }
            } catch (error) {
              console.error("Erro ao enviar e-mail:", error);
              alert("Erro ao enviar e-mail.");
            }
          }
          if (
            currentNode.type === "exameAdmissional" &&
            updatedData?.dataExame
          ) {
            try {
              const emailBody = `Olá! Seu exame admissional foi agendado. Por favor, compareça aos seguintes locais e horários:
      <br><br>
      <strong>Clínica:</strong> ${updatedData.clinica}
      <br>
      <strong>Endereço:</strong> ${updatedData.endereco}
      <br>
      <strong>Data e Hora:</strong> ${new Date(
        updatedData.dataExame
      ).toLocaleString("pt-BR")}
      <br><br>
      Qualquer dúvida, entre em contato conosco.`;

              const response = await api.sendEmail({
                to: "candidato@email.com",
                subject: "Agendamento de Exame Admissional",
                body: emailBody,
              });

              alert("Comunicado de exame admissional enviado!");
              if (response.data.previewUrl) {
                window.open(response.data.previewUrl, "_blank");
              }
            } catch (error) {
              console.error("Erro ao enviar e-mail do exame:", error);
              alert("Erro ao enviar o comunicado do exame.");
            }
          }
          if (
            currentNode.type === "cartaOferta" &&
            updatedData.status === "Enviada"
          ) {
            try {
              // Dispara o e-mail apenas na primeira ação (quando o status muda para 'Enviada')
              alert("Enviando e-mail com a proposta..."); // Feedback imediato para o usuário

              const emailBody = `Olá! Temos o prazer de apresentar a sua carta oferta para a vaga de <strong>${
                updatedData.cargo
              }</strong>.
      <br><br>
      <strong>Salário:</strong> R$ ${Number(updatedData.salario).toFixed(2)}
      <br>
      <strong>Benefícios:</strong> ${updatedData.beneficios}
      <br>
      <strong>Data de Início Proposta:</strong> ${new Date(
        updatedData.dataInicio
      ).toLocaleDateString("pt-BR")}
      <br><br>
      Aguardamos seu retorno.`;

              const response = await api.sendEmail({
                to: "candidato@email.com",
                subject: `Proposta de Emprego: ${updatedData.cargo}`,
                body: emailBody,
              });

              alert("Carta oferta enviada com sucesso!");
              if (response.data.previewUrl) {
                window.open(response.data.previewUrl, "_blank");
              }

              // "Congelamos" o fluxo criando uma nova promessa que só será resolvida
              // quando o usuário clicar em "Proposta Aceita" ou "Proposta Recusada".
              const finalData = await new Promise((resolve) => {
                window.resumeWorkflow = (newData) => resolve(newData);
              });

              // Atualiza o 'updatedData' com a resposta final para a lógica de decisão saber qual caminho seguir
              updatedData = finalData;

              // Atualiza o nó com os dados finais (status Aceita/Recusada) para garantir a visualização
              setNodes((nds) =>
                nds.map((n) =>
                  n.id === currentNode.id ? { ...n, data: finalData } : n
                )
              );
            } catch (error) {
              console.error("Erro na ação da carta oferta:", error);
              alert("Erro ao processar a carta oferta.");
              // Se der erro, precisamos quebrar o fluxo para não ficar em loop infinito
              // setando isRunning para false no finally.
              throw new Error("Falha no envio da carta oferta");
            }
          }
          if (
            currentNode.type === "treinamentoAgenda" &&
            updatedData.status === "Agendado"
          ) {
            try {
              alert("Enviando comunicado de treinamento...");

              const emailBody = `Olá! Um treinamento importante foi agendado para você.
      <br><br>
      <strong>Treinamento:</strong> ${updatedData.nome}
      <br>
      <strong>Instrutor/Departamento:</strong> ${updatedData.instrutor}
      <br>
      <strong>Data e Hora:</strong> ${new Date(updatedData.data).toLocaleString(
        "pt-BR"
      )}
      <br><br>
      Por favor, confirme sua disponibilidade.`;

              const response = await api.sendEmail({
                to: "novocolaborador@email.com",
                subject: `Agendamento de Treinamento: ${updatedData.nome}`,
                body: emailBody,
              });

              alert("Comunicado de treinamento enviado com sucesso!");
              if (response.data.previewUrl) {
                window.open(response.data.previewUrl, "_blank");
              }

              const finalData = await new Promise((resolve) => {
                window.resumeWorkflow = (newData) => resolve(newData);
              });

              updatedData = finalData;

              setNodes((nds) =>
                nds.map((n) =>
                  n.id === currentNode.id ? { ...n, data: finalData } : n
                )
              );
            } catch (error) {
              console.error("Erro na ação de agendar treinamento:", error);
              alert("Erro ao processar o agendamento de treinamento.");
              throw new Error("Falha no agendamento de treinamento");
            }
          }
        } else {
          await sleep(1500);
        }

        let outgoingEdge;
        if (updatedData?.choice) {
          outgoingEdge = edges.find(
            (edge) =>
              edge.source === currentNode.id &&
              edge.label === updatedData.choice
          );
        } else {
          outgoingEdge = edges.find((edge) => edge.source === currentNode.id);
        }

        if (!outgoingEdge) {
          console.error(
            "Sem caminho de saída encontrado para o nó:",
            currentNode.id
          );
          break;
        }
        currentNode = nodes.find((node) => node.id === outgoingEdge.target);
      }

      if (currentNode?.type === "end") {
        setActiveInstances([
          { current_node_id: currentNode.id, isPaused: false },
        ]);
      }
    } catch (error) {
      console.error("Erro durante a execução:", error);
      alert("A execução encontrou um erro.");
    } finally {
      await sleep(2000);
      setActiveInstances([]);
      setIsRunning(false);
      console.log("Execução encerrada.");
    }
  };

  useEffect(() => {
    if (!flowchartId) return;

    const loadFlowchart = async () => {
      try {
        const response = await api.getFlowchartById(flowchartId);
        const { name, nodes = [], edges = [] } = response.data;
        setFlowchartName(name);
        setNodes(nodes);
        setEdges(edges);

        if (nodes.length > 0) {
          let maxId = 0;
          nodes.forEach((node) => {
            const idNum = parseInt(node.id.split("-")[1], 10);
            if (idNum > maxId) maxId = idNum;
          });
          nodeIdCounter.current = maxId + 1;
        }
      } catch (error) {
        console.error("Falha ao carregar o fluxograma:", error);
        alert("Não foi possível carregar o fluxograma.");
        navigate("/");
      }
    };
    loadFlowchart();
  }, [flowchartId, setNodes, setEdges, navigate]);

  const nodesWithStatus = nodes.map((node) => {
    const originalClassName = (node.className || "")
      .replace(/node-active|node-paused/g, "")
      .trim();
    const activeInstance = activeInstances.find(
      (inst) => inst.current_node_id === node.id
    );
    let finalClassName = originalClassName;
    if (activeInstance) {
      if (activeInstance.isPaused) {
        finalClassName = `${originalClassName} node-paused`.trim();
      } else {
        finalClassName = `${originalClassName} node-active`.trim();
      }
    }
    return { ...node, className: finalClassName };
  });

  return (
    <div style={{ display: "flex", height: "100vh", width: "100vw" }}>
      <Sidebar
        addNode={addNode}
        onClear={handleClear}
        onRun={handleRun}
        isRunning={isRunning}
      />
      <main style={{ flexGrow: 1, height: "100%" }}>
        <FlowCanvas
          nodes={nodesWithStatus}
          edges={edges}
          nodeCount={nodes.length}
          edgeCount={edges.length}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          nodeTypes={nodeTypes}
          onNodeClick={isRunning ? null : handleNodeClick}
          onEdgeClick={isRunning ? null : handleEdgeClick}
          onConnect={onConnect}
          onElementsRemove={onElementsRemove}
          flowchartName={flowchartName}
          onFlowchartNameChange={(e) => setFlowchartName(e.target.value)}
          onSave={handleSaveFlowchart}
          onThemeToggle={handleThemeToggle}
          theme={theme}
        />
      </main>
      {selectedElement && (
        <EditPanel
          element={selectedElement}
          onSave={handleSave}
          onClose={handleClose}
          onResume={(newData) =>
            window.resumeWorkflow && window.resumeWorkflow(newData)
          }
          isRunning={isRunning}
          activeNodeId={activeInstances[0]?.current_node_id}
        />
      )}
    </div>
  );
}
