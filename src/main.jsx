import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import "./index.css";

// CLEANUP: Suppress React DevTools warning in development for a cleaner console
if (import.meta.env.DEV) {
  // Clear previous logs on hot reload
  // console.clear(); 
  
  const originalInfo = console.info;
  const originalWarn = console.warn;
  
  console.info = (...args) => {
    if (typeof args[0] === 'string' && args[0].includes('Download the React DevTools')) return;
    originalInfo(...args);
  };
}

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);
