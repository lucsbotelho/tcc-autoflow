import React from "react";
import { ReactFlow, Background, Controls, MiniMap } from "@xyflow/react";

const nodeColor = (node) => {
  switch (node.type) {
    case "start":
      return "var(--node-start-border)";
    case "end":
      return "var(--node-end-border)";
    case "process":
    case "espera":
    case "decision":
      return "var(--node-process-border)";
    case "verifyDoc":
    case "dateInterview":
    case "techinicalInterview":
    case "exameAdmissional":
    case "cartaOferta":
      return "var(--node-techInterview-border)";
    case "assinaturaContrato":
    case "treinamentoAgenda":
    case "acompanhamentoExp":
      return "var(--node-assinaturaContrato-border)";
    case "email":
      return "var(--node-email-border)";
    case "calcIR":
      return "var(--node-calcIR-border)";
    default:
      return "#eee";
  }
};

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
      defaultViewport={{ x: 100, y: 100, zoom: 1.2 }}
    >
      <Background variant="dots" gap={15} size={2} />
      <MiniMap nodeColor={nodeColor} nodeStrokeWidth={3} zoomable pannable />
      <Controls />
    </ReactFlow>
  );
}

export default FlowCanvas;
