import React from "react";
import {
  ReactFlow,
  useNodesState,
  useEdgesState,
  Background,
} from "@xyflow/react";

// Estado inicial, apenas para teste. Vamos substituir isso em breve.
const initialNodes = [
  {
    id: "1",
    position: { x: 100, y: 100 },
    data: { label: "Bem-vindo ao React Flow!" },
  },
];
const initialEdges = [];

function FlowCanvas() {
  // Hooks para gerenciar o estado dos nós e arestas.
  // Eles são a versão React da sua 'state.js'.
  const [nodes, _setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, _setEdges, onEdgesChange] = useEdgesState(initialEdges);

  return (
    // O componente ReactFlow é a área principal do seu canvas.
    <ReactFlow
      nodes={nodes}
      edges={edges}
      onNodesChange={onNodesChange}
      onEdgesChange={onEdgesChange}
      // Habilita o comportamento de arrastar o fundo
      onPaneClick={() => console.log("Clicou no fundo")}
      fitView // Dá um zoom inicial para mostrar todos os nós
    >
      {/* Adiciona o fundo de grade pontilhado, como no seu projeto */}
      <Background variant="dots" gap={12} size={1} />
    </ReactFlow>
  );
}

export default FlowCanvas;
