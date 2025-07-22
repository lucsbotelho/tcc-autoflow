import React from "react";
import { Handle, Position } from "@xyflow/react";
import "./CustomNode.css";

function ProcessoNode({ data }) {
  return (
    <div className="node-body process">
      {/*handles são os pontos de conexão do nó*/}
      <Handle type="target" position={Position.Top} />
      <div>{data.label}</div>
      <Handle type="source" position={Position.Bottom} />
    </div>
  );
}

export default ProcessoNode;
