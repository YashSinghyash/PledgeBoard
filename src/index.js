import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import App from "./App";
import StreaksPage from "./pages/StreaksPage";
import OpportunityPage from "./pages/OpportunityPage";
import "./styles.css";

const container = document.getElementById("root");
const root = createRoot(container);

root.render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<App />} />
      <Route path="/streaks" element={<StreaksPage />} />
      <Route path="/opportunity" element={<OpportunityPage />} />
    </Routes>
  </BrowserRouter>
);