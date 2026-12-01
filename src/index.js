import React from "react";
import ReactDOM from "react-dom/client";

// import App from "./App";
import QrCodeGenerator from "./QrCodeGenerator";
import DarkMode from "./DarkMode";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <DarkMode />
  </React.StrictMode>,
);
