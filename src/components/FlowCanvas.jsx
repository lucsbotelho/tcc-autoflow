import React from "react";
import { ReactFlow, Background, Controls, MiniMap } from "@xyflow/react";

function FlowCanvas({
  nodes,
  edges,
  onNodesChange,
  onEdgesChange,
  nodeTypes,
  onNodeClick,
  onConnect,
  onElementsRemove,
}) {
  return (
    <ReactFlow
      nodes={nodes}
      edges={edges}
      onNodesChange={onNodesChange}
      onEdgesChange={onEdgesChange}
      onNodeClick={onNodeClick} // Para reconhecer qual nó foi clicado
      onConnect={onConnect}
      onElementsRemove={onElementsRemove}
      deleteKeyCode="Delete"
      connectionLineType="smoothstep"
      nodeTypes={nodeTypes} // 3. Usamos a prop aqui!
      defaultViewport={{ x: 100, y: 50, zoom: 1 }}
    >
      <Background variant="dots" gap={15} size={2} />
      <MiniMap nodeStrokeWidth={5} zoomable pannable />
      <Controls />
    </ReactFlow>
  );
}

export default FlowCanvas;
