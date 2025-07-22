import React from "react";
import { Handle, Position } from "@xyflow/react";
import "./CustomNode.css";

export function StartNode({ data }) {
  return (
    <div className="node-body start">
      <Handle type="source" position={Position.Bottom} />
      <span>{data.label}</span>
    </div>
  );
}

export function EndNode({ data }) {
  return (
    <div className="node-body end">
      <Handle type="target" position={Position.Top} />
      <span>{data.label}</span>
    </div>
  );
}

export function EsperaNode({ data }) {
  return (
    <div className="node-body espera">
      <Handle type="target" position={Position.Top} />
      <Handle type="source" position={Position.Bottom} />
      <span>{data.label}</span>
    </div>
  );
}

export function DecisionNode({ data }) {
  return (
    <div className="node-body decision">
      <Handle type="target" position={Position.Top} />
      <Handle type="source" position={Position.Bottom} />
      <Handle type="source" position={Position.Right} />
      <span>{data.label}</span>
    </div>
  );
}
