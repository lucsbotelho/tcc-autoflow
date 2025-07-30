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
  const [activeInstances, setActiveInstances] = useState([]);
  const [flowchartName, setFlowchartName] = useState("Fluxograma Sem Título");

  const { screenToFlowPosition } = useReactFlow();
  const nodeIdCounter = useRef(0);
  const [selectedNode, setSelectedNode] = useState(null);
  const [theme, setTheme] = useState("light");
  const handleNodeClick = useCallback((_, node) => setSelectedNode(node), []);
  const handleClose = useCallback(() => setSelectedNode(null), []);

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
      setEdges((eds) => addEdge(params, eds));
    },
    [setEdges]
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

  const handleSave = useCallback(
    (nodeId, data) => {
      setNodes((nds) => nds.map((n) => (n.id === nodeId ? { ...n, data } : n)));
      setSelectedNode(null);
    },
    [setNodes]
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
    const flowchartData = { name: flowchartName, nodes, edges };
    try {
      if (flowchartId) {
        await api.updateFlowchart(flowchartId, flowchartData);
        alert(`Fluxograma "${flowchartName}" atualizado com sucesso!`);
      } else {
        await api.createFlowchart(flowchartData);
        alert(`Fluxograma "${flowchartName}" salvo com sucesso!`);
      }
      navigate("/");
    } catch (error) {
      console.error("Erro ao salvar:", error);
      alert("Houve um erro ao salvar o fluxograma. Tente novamente.");
    }
  };

  const handleRun = async () => {
    const startNode = nodes.find((node) => node.type === "start");
    if (!startNode)
      return alert("Erro: Fluxograma precisa de um nó de 'Início'.");

    let currentNode = startNode;

    while (currentNode && currentNode.type !== "end") {
      setActiveInstances([{ current_node_id: currentNode.id }]);

      const action = nodeActions[currentNode.type];

      if (action) {
        const updatedData = await action(currentNode.data, () =>
          handleNodeClick(null, currentNode)
        );

        if (currentNode.type === "dateInterview") {
          setNodes((nds) =>
            nds.map((n) =>
              n.id === currentNode.id ? { ...n, data: updatedData } : n
            )
          );

          {
            /*Envio de email automatico pós agendamento*/
          }
          try {
            const emailBody = `Sua entrevista foi agendada para: ${new Date(
              updatedData.date
            ).toLocaleString("pt-BR")}.`;

            const response = await api.sendEmail({
              to: "candidato@email.com",
              subject: "Convite para Entrevista",
              body: emailBody,
            });

            alert("Convite de entrevista enviado! A pré-visualização abrirá.");
            if (response.data.previewUrl) {
              window.open(response.data.previewUrl, "_blank");
            }
          } catch (error) {
            alert("Falha ao enviar convite.");
          }
        }
      } else {
        await sleep(1500);
      }

      const outgoingEdge = edges.find((edge) => edge.source === currentNode.id);
      if (!outgoingEdge) {
        break;
      }

      currentNode = nodes.find((node) => node.id === outgoingEdge.target);
    }

    if (currentNode && currentNode.type === "end") {
      setActiveInstances([{ current_node_id: currentNode.id }]);
      await sleep(2000);
    }

    setActiveInstances([]);
    console.log("Execução visual finalizada.");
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
    // Limpa qualquer 'node-active'
    const originalClassName = (node.className || "")
      .replace("node-active", "")
      .trim();

    // Verifica se o nó está ativo nesta renderização
    const isActive = activeInstances.some(
      (inst) => inst.current_node_id === node.id
    );

    return {
      ...node,
      className: isActive
        ? `${originalClassName} node-active`.trim()
        : originalClassName,
    };
  });

  return (
    <div style={{ display: "flex", height: "100vh", width: "100vw" }}>
      <Sidebar addNode={addNode} onClear={handleClear} onRun={handleRun} />
      <main style={{ flexGrow: 1, height: "100%" }}>
        <FlowCanvas
          nodes={nodesWithStatus}
          edges={edges}
          nodeCount={nodes.length}
          edgeCount={edges.length}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          nodeTypes={nodeTypes}
          onNodeClick={handleNodeClick}
          onConnect={onConnect}
          onElementsRemove={onElementsRemove}
          flowchartName={flowchartName}
          onFlowchartNameChange={(e) => setFlowchartName(e.target.value)}
          onSave={handleSaveFlowchart}
          onThemeToggle={handleThemeToggle}
          theme={theme}
        />
      </main>
      {selectedNode && (
        <EditPanel
          node={selectedNode}
          onSave={handleSave}
          onClose={handleClose}
          onResume={(newData) =>
            window.resumeWorkflow && window.resumeWorkflow(newData)
          }
        />
      )}
    </div>
  );
}
