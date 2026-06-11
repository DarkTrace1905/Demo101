import React, { useState } from 'react';
import { ERPProvider, useERP } from './context/ERPContext';
import Dashboard from './pages/Dashboard';
import ProductionFloor from './pages/ProductionFloor';
import ClockSystem from './pages/ClockSystem';
import Analytics from './pages/Analytics';

const NAV = [
  { id: 'dashboard', label: 'Dashboard', icon: '▦' },
  { id: 'floor', label: 'Production Floor', icon: '⬡' },
  { id: 'clock', label: 'Clock System', icon: '◷' },
  { id: 'analytics', label: 'Analytics', icon: '◈' },
];

function AppContent() {
  const [page, setPage] = useState('dashboard');
  const { now, units, employees, clearAll } = useERP();

  const activeUnits = units.filter(u => u.status === 'in_progress').length;
  const activeClockedIn = employees.filter(e => e.status === 'clocked_in').length;

  return (
    <div className="min-h-screen" style={{ background: '#030712' }}>
      {/* Top navbar */}
      <header style={{ background: '#0f172a', borderBottom: '1px solid #1e293b' }}>
        <div className="max-w-screen-2xl mx-auto px-6 flex items-center justify-between h-14">
          <div className="flex items-center gap-3">
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center font-bold text-xs tracking-tight"
              style={{ background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)' }}
            >
              ERP
            </div>
            <span className="font-semibold text-base tracking-tight">ProductionFlow</span>
            <span
              className="text-xs px-2 py-0.5 rounded-full font-medium"
              style={{ background: '#1e293b', color: '#64748b' }}
            >
              v1.0
            </span>
          </div>

          <div className="flex items-center gap-6">
            {/* Live indicators */}
            <div className="hidden sm:flex items-center gap-4 text-xs" style={{ color: '#64748b' }}>
              <span>
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-blue-500 mr-1.5 animate-pulse" />
                {activeUnits} unit{activeUnits !== 1 ? 's' : ''} active
              </span>
              <span>
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-500 mr-1.5 animate-pulse" />
                {activeClockedIn} clocked in
              </span>
            </div>

            {/* Live clock */}
            <div className="font-mono text-sm" style={{ color: '#94a3b8' }}>
              <span style={{ color: '#64748b' }}>
                {now.toLocaleDateString([], { weekday: 'short', month: 'short', day: 'numeric' })}&nbsp;
              </span>
              <span style={{ color: '#e2e8f0' }}>{now.toLocaleTimeString()}</span>
            </div>

            <button
              onClick={() => {
                if (confirm('Clear all data? This cannot be undone.')) clearAll();
              }}
              className="text-xs px-3 py-1.5 rounded-lg transition-colors"
              style={{ background: '#1e293b', color: '#64748b' }}
              onMouseEnter={e => { e.target.style.color = '#ef4444'; }}
              onMouseLeave={e => { e.target.style.color = '#64748b'; }}
            >
              Reset
            </button>
          </div>
        </div>
      </header>

      {/* Tab navigation */}
      <nav style={{ background: '#0f172a', borderBottom: '1px solid #1e293b' }}>
        <div className="max-w-screen-2xl mx-auto px-6 flex gap-1">
          {NAV.map(n => (
            <button
              key={n.id}
              onClick={() => setPage(n.id)}
              className="px-4 py-3 text-sm font-medium transition-colors flex items-center gap-2"
              style={{
                borderBottom: page === n.id ? '2px solid #3b82f6' : '2px solid transparent',
                color: page === n.id ? '#f1f5f9' : '#64748b',
                marginBottom: '-1px',
              }}
            >
              <span style={{ fontSize: '11px' }}>{n.icon}</span>
              {n.label}
            </button>
          ))}
        </div>
      </nav>

      {/* Page content */}
      <main className="max-w-screen-2xl mx-auto px-6 py-6">
        {page === 'dashboard' && <Dashboard setPage={setPage} />}
        {page === 'floor' && <ProductionFloor />}
        {page === 'clock' && <ClockSystem />}
        {page === 'analytics' && <Analytics />}
      </main>
    </div>
  );
}

export default function App() {
  return (
    <ERPProvider>
      <AppContent />
    </ERPProvider>
  );
}
