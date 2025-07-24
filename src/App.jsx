import React, { useState, useCallback, useRef } from "react";
import { Routes, Route, Navigate, useNavigate } from "react-router-dom";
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

function EditorPage() {
  const navigate = useNavigate();

  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);
  const { screenToFlowPosition } = useReactFlow();
  const nodeIdCounter = useRef(0);
  const [selectedNode, setSelectedNode] = useState(null);
  const [flowchartName, setFlowchartName] = useState("Fluxograma Sem Título");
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
    (params) => setEdges((eds) => addEdge(params, eds)),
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
      await api.createFlowchart(flowchartData);

      alert(`Fluxograma "${flowchartName}" salvo com sucesso!`);
      navigate("/");
    } catch (error) {
      console.error("Erro ao salvar:", error);
      alert("Houve um erro ao salvar o fluxograma. Tente novamente.");
    }
  };

  return (
    <div style={{ display: "flex", height: "100vh", width: "100vw" }}>
      <Sidebar addNode={addNode} onClear={handleClear} />
      <main style={{ flexGrow: 1, height: "100%" }}>
        <FlowCanvas
          nodes={nodes}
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
          {/* Futuramente: <Route path="/editor/:id" element={<EditorPage />} /> */}
        </>
      ) : (
        // Se não houver token, qualquer tentativa de acesso redireciona para o login
        <Route path="*" element={<Navigate to="/login" />} />
      )}
    </Routes>
  );
}
