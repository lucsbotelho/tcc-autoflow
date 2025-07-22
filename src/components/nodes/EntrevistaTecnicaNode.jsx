import React from "react";
import { Handle, Position } from "@xyflow/react";
import { getColorForString } from "../../utils"; // Importamos nossa função
import "./CustomNode.css";

function EntrevistaTecnicaNode({ data }) {
  // Pegamos os dados do nó, com valores padrão para evitar erros
  const { label = "Entrevista Técnica", date = "", comments = "" } = data;

  const stacks = comments
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

  return (
    <div className="node-body techinicalInterview">
      <Handle type="target" position={Position.Top} />

      <div className="node-title">
        <i className="fas fa-laptop-code"></i> {label}
      </div>

      <div className="node-props">
        {date && (
          <div className="prop-row">
            <span className="prop-label">Data</span>
            <span className="prop-value">{date}</span>
          </div>
        )}

        {stacks.length > 0 && (
          <div className="prop-row">
            <span className="prop-label">Stacks</span>
            <div className="prop-value stacks-container">
              {stacks.map((stack, index) => {
                const colors = getColorForString(stack);
                return (
                  <span
                    key={index}
                    className="stack-tag"
                    style={{ backgroundColor: colors.bg, color: colors.text }}
                  >
                    {stack}
                  </span>
                );
              })}
            </div>
          </div>
        )}
      </div>

      <Handle type="source" position={Position.Bottom} />
    </div>
  );
}

export default EntrevistaTecnicaNode;
