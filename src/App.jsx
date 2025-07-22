import React, { useState, useCallback, useRef } from "react";
import {
  ReactFlowProvider,
  useNodesState,
  useEdgesState,
  useReactFlow,
} from "@xyflow/react";
import Sidebar from "./components/Sidebar";
import FlowCanvas from "./components/FlowCanvas";
import EditPanel from "./components/EditPanel"; // 1. Importamos o painel

import ProcessoNode from "./components/nodes/ProcessoNode";
import EntrevistaTecnicaNode from "./components/nodes/EntrevistaTecnicaNode";
import {
  StartNode,
  EndNode,
  EsperaNode,
  DecisionNode,
} from "./components/nodes/GeneralNodes.jsx"; // A nova importação

import "@xyflow/react/dist/style.css";
import "./index.css";

const nodeTypes = {
  process: ProcessoNode,
  techinicalInterview: EntrevistaTecnicaNode,
  start: StartNode,
  end: EndNode,
  espera: EsperaNode,
  decision: DecisionNode,
};

function AppWrapper() {
  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, _setEdges, onEdgesChange] = useEdgesState([]);
  const { screenToFlowPosition } = useReactFlow();
  const nodeIdCounter = useRef(0);

  // 2. Estado para guardar o nó selecionado
  const [selectedNode, setSelectedNode] = useState(null);

  const addNode = useCallback(
    (type, label) => {
      const id = `node-${nodeIdCounter.current++}`;
      const initialData =
        type === "techinicalInterview"
          ? { label, comments: "React,Node.js", date: "2025-07-25" }
          : { label: label || `Nó ${type}` };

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

  // 3. Handler para quando um nó é clicado
  const handleNodeClick = useCallback((event, node) => {
    setSelectedNode(node);
  }, []);

  // 4. Handler para salvar os dados do painel
  const handleSave = useCallback(
    (nodeId, data) => {
      setNodes((nds) =>
        nds.map((node) => (node.id === nodeId ? { ...node, data: data } : node))
      );
      setSelectedNode(null); // Fecha o painel após salvar
    },
    [setNodes]
  );

  // 5. Handler para fechar o painel
  const handleClose = useCallback(() => {
    setSelectedNode(null);
  }, []);

  return (
    <div style={{ display: "flex", height: "100vh", width: "100vw" }}>
      <Sidebar addNode={addNode} />
      <main style={{ flexGrow: 1, height: "100%" }}>
        <FlowCanvas
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          nodeTypes={nodeTypes}
          onNodeClick={handleNodeClick} // 6. Passa o handler para o canvas
        />
      </main>
      {/* 7. Renderiza o painel condicionalmente */}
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
  return (
    <ReactFlowProvider>
      <AppWrapper />
    </ReactFlowProvider>
  );
}
