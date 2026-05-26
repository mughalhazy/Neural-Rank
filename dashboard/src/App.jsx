import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Shell from './components/Shell.jsx';
import DashboardHome from './pages/DashboardHome.jsx';
import ModulePage from './pages/ModulePage.jsx';
import RunAll from './pages/RunAll.jsx';
import Settings from './pages/Settings.jsx';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Shell />}>
        <Route index element={<DashboardHome />} />
        <Route path="modules/:moduleKey" element={<ModulePage />} />
        <Route path="run" element={<RunAll />} />
        <Route path="settings" element={<Settings />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}
