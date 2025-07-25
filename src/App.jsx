import React, { useState, useCallback, useRef } from "react";
import {
  Routes,
  Route,
  Navigate,
  useNavigate,
  useParams,
} from "react-router-dom";
import { useAuth } from "./context/AuthContext";
import { api } from "./api/api";

import LoginPage from "./pages/LoginForm.jsx";
import RegisterPage from "./pages/RegisterPage";
import DashboardPage from "./pages/DashboardPage.jsx";

import {
  ReactFlowProvider,
  useNodesState,
  useEdgesState,
  useReactFlow,
  addEdge,
} from "@xyflow/react";

import Sidebar from "./components/Sidebar";
import FlowCanvas from "./components/FlowCanvas";
import { AnimatedCircleEdge } from "./components/AnimatedCircleEdge";
import EditPanel from "./components/EditPanel";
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
} from "./components/nodes/CustomNodes.jsx";
import { nodeConfig } from "./nodeConfig";

import "@xyflow/react/dist/style.css";
import "./index.css";
import "./theme.css";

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

const edgeTypes = {
  animatedCircle: AnimatedCircleEdge,
};

function EditorPage() {
  const navigate = useNavigate();
  const { flowchartId } = useParams();

  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);
  const [flowchartName, setFlowchartName] = useState("Fluxograma Sem Título");

  const { screenToFlowPosition } = useReactFlow();
  const nodeIdCounter = useRef(0);
  const [selectedNode, setSelectedNode] = useState(null);
  const [theme, setTheme] = useState("light");

  React.useEffect(() => {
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
      const newEdge = {
        ...params,
        type: "animatedCircle",
      };
      setEdges((eds) => addEdge(newEdge, eds));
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
  const handleNodeClick = useCallback((_, node) => setSelectedNode(node), []);
  const handleSave = useCallback(
    (nodeId, data) => {
      setNodes((nds) => nds.map((n) => (n.id === nodeId ? { ...n, data } : n)));
      setSelectedNode(null);
    },
    [setNodes]
  );
  const handleClose = useCallback(() => setSelectedNode(null), []);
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
      return; // Para a execução se não tiver nome
    }
    const flowchartData = {
      name: flowchartName,
      nodes: nodes,
      edges: edges,
    };
    try {
      if (flowchartId) {
        // Se TEMOS um ID, nós ATUALIZAMOS
        await api.updateFlowchart(flowchartId, flowchartData);
        alert(`Fluxograma "${flowchartName}" atualizado com sucesso!`);
      } else {
        // Se NÃO TEMOS um ID, nós CRIAMOS um novo
        await api.createFlowchart(flowchartData);
        alert(`Fluxograma "${flowchartName}" salvo com sucesso!`);
      }
      navigate("/"); // Redireciona para o dashboard após salvar/atualizar
    } catch (error) {
      console.error("Erro ao salvar:", error);
      alert("Houve um erro ao salvar o fluxograma. Tente novamente.");
    }
  };

  const handleRunFlowchart = () => {
    const startNode = nodes.find((node) => node.type === "start");
    if (!startNode) {
      alert(
        "Erro: Não foi possível encontrar um nó de 'Início' no fluxograma."
      );
      return;
    }

    //Array para gravar caminho
    const executionPath = [];
    const executionErrors = [];
    let currentNode = startNode;

    for (let i = 0; i < 50; i++) {
      executionPath.push(currentNode);

      if (currentNode.type === "end") {
        break;
      }
      const outgoingEdge = edges.find((edge) => edge.source === currentNode.id);

      if (!outgoingEdge) {
        // Se não houver saída e não for o nó final, é um beco sem saída
        executionErrors.push(
          `O nó "${currentNode.data.label}" (${currentNode.type}) não tem uma conexão de saída.`
        );
        break;
      }

      // Encontra o próximo nó com base no alvo (target) da aresta
      const nextNode = nodes.find((node) => node.id === outgoingEdge.target);

      if (!nextNode) {
        executionErrors.push(
          `A conexão saindo do nó "${currentNode.data.label}" leva a um alvo inválido.`
        );
        break;
      }

      // Atualiza o nó atual para o próximo, continuando o loop
      currentNode = nextNode;
    }

    if (executionErrors.length > 0) {
      console.error("Erros encontrados durante a execução:", executionErrors);
      alert(
        `Execução finalizada com erros! Verifique o console do navegador (F12) para mais detalhes.`
      );
    } else {
      console.log("--- EXECUÇÃO FINALIZADA COM SUCESSO ---");
      alert(
        "Fluxograma executado! Verifique o console do navegador (F12) para ver o caminho percorrido."
      );
    }
  };

  React.useEffect(() => {
    if (!flowchartId) {
      return;
    }

    const loadFlowchart = async () => {
      try {
        const response = await api.getFlowchartById(flowchartId);
        const flowchartData = response.data;

        setFlowchartName(flowchartData.name);
        setNodes(flowchartData.nodes || []);
        setEdges(flowchartData.edges || []);

        if (flowchartData.nodes && flowchartData.nodes.length > 0) {
          let maxId = 0;
          flowchartData.nodes.forEach((node) => {
            // Extrai o número do ID (ex: de "node-12" pega o 12)
            const idNum = parseInt(node.id.split("-")[1], 10);
            if (idNum > maxId) {
              maxId = idNum;
            }
          });
          nodeIdCounter.current = maxId + 1;
          console.log(`Contador de ID ajustado para: ${nodeIdCounter.current}`);
        }
      } catch (error) {
        console.error("Falha ao carregar o fluxograma:", error);
        alert("Não foi possível carregar o fluxograma.");
        navigate("/");
      }
    };

    loadFlowchart();
  }, [flowchartId, setNodes, setEdges]);
  return (
    <div style={{ display: "flex", height: "100vh", width: "100vw" }}>
      <Sidebar
        addNode={addNode}
        onClear={handleClear}
        onRun={handleRunFlowchart}
      />
      <main style={{ flexGrow: 1, height: "100%" }}>
        <FlowCanvas
          nodes={nodes}
          edges={edges}
          nodeCount={nodes.length}
          edgeCount={edges.length}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          nodeTypes={nodeTypes}
          edgeTypes={edgeTypes}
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
        />
      )}
    </div>
  );
}

export default function App() {
  const { token } = useAuth();

  return (
    <Routes>
      {/* Rotas públicas */}
      <Route
        path="/login"
        element={!token ? <LoginPage /> : <Navigate to="/" />}
      />
      <Route
        path="/register"
        element={!token ? <RegisterPage /> : <Navigate to="/" />}
      />

      {/* Rotas Protegidas */}
      {token ? (
        <>
          <Route path="/" element={<DashboardPage />} />
          <Route
            path="/editor"
            element={
              <ReactFlowProvider>
                {/*criado a pagina para o edior*/}
                <EditorPage />
              </ReactFlowProvider>
            }
          />
          <Route
            path="/editor/:flowchartId" // O :flowchartId é um parâmetro dinâmico
            element={
              <ReactFlowProvider>
                <EditorPage />
              </ReactFlowProvider>
            }
          />
        </>
      ) : (
        // Se não houver token, qualquer tentativa de acesso redireciona para o login
        <Route path="*" element={<Navigate to="/login" />} />
      )}
    </Routes>
  );
}
