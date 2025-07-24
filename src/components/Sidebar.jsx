import React, { useState } from "react";
import "./Sidebar.css";
import { useNavigate, Link } from "react-router-dom";

import { nodeConfig, nodeGroups } from "../nodeConfig";
import SidebarActions from "./SidebarActions";
import { useAuth } from "../context/AuthContext";

// Componente NodeGroup continua o mesmo...
function NodeGroup({ groupName, nodeTypes, addNode }) {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div className={`node-group ${isOpen ? "open" : ""}`}>
      <h4 className="node-group-title" onClick={() => setIsOpen(!isOpen)}>
        <span className="sidebar-text">{groupName}</span>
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

//edit sidebar para voltar para o dashboard
export default function Sidebar(props) {
  const [openGroupName, setOpenGroupName] = useState("Geral");
  const navigate = useNavigate();

  const handleToggle = (groupName) => {
    setOpenGroupName(openGroupName === groupName ? null : groupName);
  };

  const handleGoToDashboard = () => {
    navigate("/");
  };

  return (
    <aside className="sidebar">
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

      <SidebarActions
        onClear={props.onClear}
        onRun={() => alert("Executar - Lógica a ser implementada!")}
        onDashboard={handleGoToDashboard}
      />
    </aside>
  );
}
