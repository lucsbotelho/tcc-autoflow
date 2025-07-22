import React from "react";
import { ReactFlow, Background, Controls } from "@xyflow/react";

function FlowCanvas({
  nodes,
  edges,
  onNodesChange,
  onEdgesChange,
  nodeTypes,
  onNodeClick,
}) {
  return (
    <ReactFlow
      nodes={nodes}
      edges={edges}
      onNodesChange={onNodesChange}
      onEdgesChange={onEdgesChange}
      onNodeClick={onNodeClick} // Para reconhecer qual nó foi clicado
      nodeTypes={nodeTypes} // 3. Usamos a prop aqui!
      fitView
    >
      <Background variant="dots" gap={12} size={1} />
      <Controls />
    </ReactFlow>
  );
}

export default FlowCanvas;
