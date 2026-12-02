import './App.css';
import { useEffect, useState } from 'react';
import { Navigate, Route, Routes, useNavigate } from 'react-router';
import LeftSide from './components/SideBars/LeftSide';
import TaskComposer from './components/TaskComposer/TaskComposer.jsx';
import Settings, { ApiSettings, AppearanceSettings } from './pages/Settings.jsx';

export default function App() {
  const navigate = useNavigate();
  const [accent, setAccent] = useState(() => localStorage.getItem('kern.accent') || 'blue');

  useEffect(() => {
    localStorage.setItem('kern.accent', accent);
  }, [accent]);

  return (
    <div className="workspace" data-accent={accent}>
      <LeftSide onOpenSettings={() => navigate('/settings/api', { state: { fromWorkspace: true } })} />
      <TaskComposer />
      <Routes>
        <Route path="/" element={null} />
        <Route path="settings" element={<Settings />}>
          <Route index element={<Navigate to="api" replace />} />
          <Route path="api" element={<ApiSettings />} />
          <Route path="appearance" element={<AppearanceSettings accent={accent} onChange={setAccent} />} />
          <Route path="*" element={<Navigate to="/settings/api" replace />} />
        </Route>
      </Routes>
    </div>
  );
}
