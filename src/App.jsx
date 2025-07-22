import React from "react";
import { ReactFlowProvider } from "@xyflow/react";
import FlowCanvas from "./components/FlowCanvas";
import "@xyflow/react/dist/style.css";
import "./index.css";

function App() {
  return (
    // O ReactFlowProvider é essencial para o funcionamento dos hooks da biblioteca
    <ReactFlowProvider>
      <div style={{ display: "flex", height: "100vh", width: "100vw" }}>
        <main style={{ flexGrow: 1, height: "100%" }}>
          <FlowCanvas />
        </main>
      </div>
    </ReactFlowProvider>
  );
}

export default App;
