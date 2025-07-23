import React from "react";
import { ReactFlow, Background, Controls } from "@xyflow/react";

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
      fitView
    >
<<<<<<< Updated upstream
      <Background variant="dots" gap={12} size={1} />
=======
      {/* 3. Renderize o novo cabeçalho flutuante como filho do ReactFlow */}
      <FloatingHeader
        name={flowchartName}
        onNameChange={onFlowchartNameChange}
        onSave={onSave}
        onThemeToggle={onThemeToggle}
        theme={theme}
        nodeCount={nodes.length}
        edgeCount={edges.length}
      />

      <Background variant="dots" gap={20} size={1.2} />
      <MiniMap nodeColor={nodeColor} nodeStrokeWidth={3} zoomable pannable />
>>>>>>> Stashed changes
      <Controls />
    </ReactFlow>
  );
}

export default FlowCanvas;
