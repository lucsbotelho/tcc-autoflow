import React, { useState } from "react";
import "./Sidebar.css";
import { nodeConfig, nodeGroups } from "../nodeConfig";

// Componente para um grupo de botões (ex: Geral, RH)
function NodeGroup({ groupName, nodeTypes, addNode }) {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div className={`node-group ${isOpen ? "open" : ""}`}>
      <h4 className="node-group-title" onClick={() => setIsOpen(!isOpen)}>
        <span className="sidebar-text">{groupName}</span>
        {/* Ícone de seta (pode ser substituído por uma imagem/ícone real) */}
        <span>{isOpen ? "▼" : "►"}</span>
      </h4>
      <div className="node-group-content">
        <div className="node-buttons-wrapper">
          {nodeTypes.map((type) => {
            const config = nodeConfig[type];
            if (!config) return null;
            return (
              <button
                key={type}
                className="node-btn"
                onClick={() => addNode(type)}
              >
                {config.icon && <i className={config.icon}></i>}
                <span className="sidebar-text">{config.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default function Sidebar({ addNode }) {
  return (
    <aside className="sidebar">
      {Object.entries(nodeGroups).map(([groupName, nodeTypes]) => (
        <NodeGroup
          key={groupName}
          groupName={groupName}
          nodeTypes={nodeTypes}
          addNode={addNode}
        />
      ))}
    </aside>
  );
}
