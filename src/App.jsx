import React, { useCallback, useRef } from "react";
import {
  ReactFlowProvider,
  useNodesState,
  useEdgesState,
  useReactFlow,
} from "@xyflow/react";
import Sidebar from "./components/Sidebar";
import FlowCanvas from "./components/FlowCanvas";

import ProcessoNode from "./components/nodes/ProcessoNode";
import EntrevistaTecnicaNode from "./components/nodes/EntrevistaTecnicaNode";

import "@xyflow/react/dist/style.css";
import "./index.css";

//criamos o objeto que mapeia o NOME do tipo ao COMPONENTE
const nodeTypes = {
  process: ProcessoNode,
  techinicalInterview: EntrevistaTecnicaNode,
  // podemos adicionar mais tipos de nós aqui
};

function AppWrapper() {
  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, _setEdges, onEdgesChange] = useEdgesState([]);
  const { screenToFlowPosition } = useReactFlow();
  const nodeIdCounter = useRef(0);

  const addNode = useCallback(
    (type, label) => {
      const id = `node-${nodeIdCounter.current++}`;

      // dados de teste para o nó
      const initialData =
        type === "techinicalInterview"
          ? { label, comments: "React,Node.js", date: "2025-07-25" }
          : { label: label || `Nó ${type}` };

      const newNode = {
        id,
        type,
        position: screenToFlowPosition({ x: 400, y: 150 }),
        data: initialData,
      };
      setNodes((nds) => nds.concat(newNode));
    },
    [screenToFlowPosition, setNodes]
  );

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
        />
      </main>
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
