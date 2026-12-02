import { useLayoutEffect, useRef, useState } from 'react';
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router';
import './Settings.css';

export default function Settings() {
  const dialog = useRef(null);
  const navigate = useNavigate();
  const { state } = useLocation();

  useLayoutEffect(() => {
    const element = dialog.current;
    element.showModal();
    return () => element.close();
  }, []);

  function dismiss() {
    if (state?.fromWorkspace) navigate(-1);
    else navigate('/', { replace: true });
  }

  return (
    <dialog ref={dialog} className="settings-dialog" aria-labelledby="settings-title"
      onCancel={event => { event.preventDefault(); dismiss(); }}>
      <header className="settings-header">
        <h1 id="settings-title">Settings</h1>
        <button type="button" aria-label="Close settings" onClick={dismiss}>×</button>
      </header>
      <div className="settings-body">
        <nav aria-label="Settings sections">
          <NavLink to="api" state={state} replace>API</NavLink>
          <NavLink to="appearance" state={state} replace>Appearance</NavLink>
        </nav>
        <section className="settings-panel"><Outlet /></section>
      </div>
    </dialog>
  );
}

export function ApiSettings() {
  const [endpoint, setEndpoint] = useState(() => localStorage.getItem('kern.apiEndpoint') || '');
  const [saved, setSaved] = useState(false);

  function save(event) {
    event.preventDefault();
    localStorage.setItem('kern.apiEndpoint', endpoint.trim());
    setSaved(true);
  }

  return (
    <>
      <h2>API</h2>
      <form onSubmit={save}>
        <label htmlFor="api-endpoint">Provider base URL</label>
        <input id="api-endpoint" type="url" placeholder="https://api.example.com/v1"
          value={endpoint} onChange={event => { setEndpoint(event.target.value); setSaved(false); }} />
        <button className="save-button" type="submit">Save</button>
        <span role="status">{saved && 'Saved on this device'}</span>
      </form>
    </>
  );
}

export function AppearanceSettings({ accent, onChange }) {
  return (
    <>
      <h2>Appearance</h2>
      <label htmlFor="accent">Accent color</label>
      <select id="accent" value={accent} onChange={event => onChange(event.target.value)}>
        <option value="blue">Midnight blue</option>
        <option value="sage">Sage green</option>
        <option value="plum">Plum</option>
      </select>
    </>
  );
}
