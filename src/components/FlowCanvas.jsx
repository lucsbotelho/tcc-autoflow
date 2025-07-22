import React from "react";
import { ReactFlow, Background, Controls } from "@xyflow/react";

// O FlowCanvas agora é um componente "burro".
// Ele apenas recebe o estado e as funções e renderiza a UI.
function FlowCanvas({ nodes, edges, onNodesChange, onEdgesChange }) {
  return (
    <ReactFlow
      nodes={nodes}
      edges={edges}
      onNodesChange={onNodesChange}
      onEdgesChange={onEdgesChange}
      fitView
    >
      <Background variant="dots" gap={12} size={1} />
      <Controls /> {/* Controles de zoom e pan, um bônus! */}
    </ReactFlow>
  );
}

export default FlowCanvas;
