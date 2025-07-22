import React, { useState } from "react";
import "./Sidebar.css";
import { nodeConfig, nodeGroups } from "../nodeConfig";
import SidebarHeader from "./SidebarHeader"; // Importa o cabeçalho
import SidebarActions from "./SidebarActions"; // Importa as ações

// Componente para um grupo de botões (ex: Geral, RH)
function NodeGroup({ groupName, nodeTypes, addNode }) {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div className={`node-group ${isOpen ? "open" : ""}`}>
      <h4 className="node-group-title" onClick={() => setIsOpen(!isOpen)}>
        <span className="sidebar-text">{groupName}</span>
        {/* Ícone de seta (pode ser substituído por uma imagem/ícone real) */}
        <i className="fas fa-chevron-down"></i>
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

export default function Sidebar(props) {
  const [openGroupName, setOpenGroupName] = useState("Geral");

  const handleToggle = (groupName) => {
    setOpenGroupName(openGroupName === groupName ? null : groupName);
  };

  return (
    <aside className="sidebar">
      {/* Componente do Cabeçalho */}
      <SidebarHeader
        name={props.flowchartName}
        onNameChange={props.onFlowchartNameChange}
        onSave={props.onSave}
        onThemeToggle={props.onThemeToggle}
        theme={props.theme}
      />

      <div className="node-groups-container">
        {Object.entries(nodeGroups).map(([groupName, nodeTypes]) => (
          <NodeGroup
            key={groupName}
            groupName={groupName}
            nodeTypes={nodeTypes}
            addNode={props.addNode}
            isOpen={openGroupName === groupName}
            onToggle={() => handleToggle(groupName)}
          />
        ))}
      </div>

      {/* Componente das Ações */}
      <SidebarActions
        onClear={props.onClear}
        onRun={() => alert("Executar - Lógica a ser implementada!")}
        onDashboard={() => alert("Voltar - Lógica a ser implementada!")}
      />
    </aside>
  );
}
