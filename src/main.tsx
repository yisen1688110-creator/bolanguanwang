import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import Admin from "./pages/Admin";
import "./styles.css";

// 简单的路由判断
const isAdminRoute = window.location.pathname === "/admin" || window.location.pathname === "/admin.html";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    {isAdminRoute ? <Admin /> : <App />}
  </React.StrictMode>
);
