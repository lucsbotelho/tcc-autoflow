import React, { _useState, useCallback, useRef } from "react";
import {
  ReactFlowProvider,
  useNodesState,
  useEdgesState,
  useReactFlow,
} from "@xyflow/react";
import Sidebar from "./components/Sidebar";
import FlowCanvas from "./components/FlowCanvas";

import "@xyflow/react/dist/style.css";
import "./index.css";
import "./theme.css";
import "./style.css";

// O AppWrapper é necessário porque o hook useReactFlow só funciona
// dentro de um componente filho do ReactFlowProvider.
function AppWrapper() {
  const [nodes, setNodes, onNodesChange] = useNodesState([]); // Começamos com a tela vazia
  const [edges, _setEdges, onEdgesChange] = useEdgesState([]);
  const { screenToFlowPosition } = useReactFlow();
  const nodeIdCounter = useRef(0);

  const addNode = useCallback(
    (type, label) => {
      const id = `node-${nodeIdCounter.current++}`;
      const newNode = {
        id,
        type, // O tipo virá do nodeConfig (ex: 'process', 'email')
        position: screenToFlowPosition({ x: 400, y: 150 }), // Posição inicial fixa por enquanto
        data: { label: label || `Nó ${type}` },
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
        />
      </main>
    </div>
  );
}

// O componente App principal apenas fornece o contexto.
export default function App() {
  return (
    <ReactFlowProvider>
      <AppWrapper />
    </ReactFlowProvider>
  );
}
