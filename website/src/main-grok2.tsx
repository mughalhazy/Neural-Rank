import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import AppGrok2 from "./App_Grok2";
import {
  Grok2ContactPage,
  Grok2ServiceDetailPage,
  Grok2ServicesPage,
} from "./grok2/Grok2Pages";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/grok2" replace />} />
        <Route path="/grok2" element={<AppGrok2 />} />
        <Route path="/grok2/services" element={<Grok2ServicesPage />} />
        <Route
          path="/grok2/technical-seo"
          element={<Grok2ServiceDetailPage slug="technical-seo" />}
        />
        <Route
          path="/grok2/content-seo"
          element={<Grok2ServiceDetailPage slug="content-seo" />}
        />
        <Route
          path="/grok2/seo-audit"
          element={<Grok2ServiceDetailPage slug="seo-audit" />}
        />
        <Route path="/grok2/contact" element={<Grok2ContactPage />} />
        <Route path="*" element={<Navigate to="/grok2" replace />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>,
);
