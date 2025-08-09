import React, { useState } from "react";
import "./Sidebar.css";
import { useNavigate } from "react-router-dom";

import { nodeConfig, nodeGroups } from "../nodeConfig";
import SidebarActions from "./SidebarActions";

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

export default function Sidebar({ addNode, onClear, onRun, isRunning }) {
  const [openGroupName, setOpenGroupName] = useState("Geral");
  const navigate = useNavigate();

  const handleToggle = (groupName) => {
    setOpenGroupName(openGroupName === groupName ? null : groupName);
  };

  const handleGoToDashboard = () => {
    if (isRunning) return;
    navigate("/");
  };

  return (
    <aside className={`sidebar ${isRunning ? "disabled" : ""}`}>
      <div className="node-groups-container">
        {Object.entries(nodeGroups).map(([groupName, nodeTypes]) => (
          <NodeGroup
            key={groupName}
            groupName={groupName}
            nodeTypes={nodeTypes}
            addNode={addNode}
            isOpen={openGroupName === groupName}
            onToggle={() => handleToggle(groupName)}
          />
        ))}
      </div>

      <SidebarActions
        onClear={onClear}
        onRun={onRun}
        onDashboard={handleGoToDashboard}
        isRunning={isRunning}
      />
    </aside>
  );
}
