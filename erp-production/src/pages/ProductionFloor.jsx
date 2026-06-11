import React, { useState } from 'react';
import { useERP } from '../context/ERPContext';
import { fmtDuration, liveDurationMins, fmtDateTime } from '../utils/timeUtils';

export default function ProductionFloor() {
  const { STATIONS, units, now, addUnit, moveUnit, deleteUnit } = useERP();
  const [showAddUnit, setShowAddUnit] = useState(false);
  const [historyUnit, setHistoryUnit] = useState(null);

  const inProgress = units.filter(u => u.status === 'in_progress');
  const completed = units.filter(u => u.status === 'completed');

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold" style={{ color: '#f1f5f9' }}>Production Floor</h1>
          <p className="text-sm mt-0.5" style={{ color: '#64748b' }}>
            {inProgress.length} unit{inProgress.length !== 1 ? 's' : ''} in production across {STATIONS.length} stations
          </p>
        </div>
        <button
          onClick={() => setShowAddUnit(true)}
          className="px-4 py-2 rounded-lg text-sm font-medium transition-all hover:opacity-90"
          style={{ background: '#3b82f6', color: 'white' }}
        >
          + New Unit
        </button>
      </div>

      {/* Station grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
        {STATIONS.map((st, stIdx) => {
          const stUnits = inProgress.filter(u => u.currentStation === st.id);
          const prevSt = STATIONS[stIdx - 1];
          const nextSt = STATIONS[stIdx + 1];
          const isLast = stIdx === STATIONS.length - 1;

          return (
            <div
              key={st.id}
              className="rounded-xl flex flex-col"
              style={{
                background: '#0f172a',
                border: `1px solid ${st.color}35`,
                minHeight: '280px',
              }}
            >
              {/* Station header */}
              <div className="p-4" style={{ borderBottom: `1px solid ${st.color}20` }}>
                <div className="flex items-center gap-2 mb-1">
                  <div
                    className="w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold flex-shrink-0"
                    style={{ background: `${st.color}20`, color: st.color }}
                  >
                    {st.label}
                  </div>
                  <span className="font-semibold text-sm leading-tight" style={{ color: '#f1f5f9' }}>{st.name}</span>
                </div>
                <p className="text-xs mt-1" style={{ color: '#475569' }}>{st.description}</p>
                <div className="flex items-center gap-2 mt-2">
                  <span className="text-xs font-medium" style={{ color: st.color }}>
                    {stUnits.length} unit{stUnits.length !== 1 ? 's' : ''}
                  </span>
                  {stUnits.length > 0 && (
                    <span
                      className="w-1.5 h-1.5 rounded-full animate-pulse inline-block"
                      style={{ background: st.color }}
                    />
                  )}
                </div>
              </div>

              {/* Units at this station */}
              <div className="flex-1 p-3 space-y-2">
                {stUnits.length === 0 ? (
                  <div
                    className="h-16 flex items-center justify-center rounded-lg text-xs border border-dashed"
                    style={{ color: '#334155', borderColor: '#1e293b' }}
                  >
                    Empty
                  </div>
                ) : (
                  stUnits.map(unit => {
                    const currentRec = unit.stationHistory[unit.stationHistory.length - 1];
                    const dur = liveDurationMins(currentRec?.arrivedAt, now);
                    const isLongTime = dur > 60;

                    return (
                      <div
                        key={unit.id}
                        className="rounded-lg p-3"
                        style={{
                          background: '#1a2332',
                          border: `1px solid ${isLongTime ? '#f59e0b40' : '#1e293b'}`,
                        }}
                      >
                        <div className="flex items-start justify-between gap-1 mb-1.5">
                          <div className="min-w-0">
                            <div className="font-semibold text-sm truncate" style={{ color: '#f1f5f9' }}>
                              {unit.unitNumber}
                            </div>
                            <div className="text-xs truncate" style={{ color: '#64748b' }}>{unit.productType}</div>
                          </div>
                          {unit.priority !== 'normal' && (
                            <span
                              className="text-xs px-1.5 py-0.5 rounded font-medium flex-shrink-0"
                              style={{
                                background: unit.priority === 'urgent' ? '#ef444420' : '#f59e0b20',
                                color: unit.priority === 'urgent' ? '#f87171' : '#fbbf24',
                              }}
                            >
                              {unit.priority}
                            </span>
                          )}
                        </div>

                        {/* Live timer */}
                        <div
                          className="font-mono text-xs mb-2 flex items-center gap-1"
                          style={{ color: isLongTime ? '#f59e0b' : st.color }}
                        >
                          <span>⏱</span>
                          <span>{fmtDuration(dur)}</span>
                          {isLongTime && <span className="text-xs" style={{ color: '#f59e0b60' }}>long</span>}
                        </div>

                        {/* Action buttons */}
                        <div className="flex flex-wrap gap-1">
                          {prevSt && (
                            <button
                              onClick={() => moveUnit(unit.id, prevSt.id)}
                              className="text-xs px-2 py-1 rounded transition-colors"
                              style={{ background: '#1e293b', color: '#94a3b8' }}
                            >
                              ← Back
                            </button>
                          )}
                          {!isLast ? (
                            <button
                              onClick={() => moveUnit(unit.id, nextSt.id)}
                              className="text-xs px-2 py-1 rounded font-medium transition-opacity hover:opacity-80"
                              style={{ background: `${st.color}25`, color: st.color }}
                            >
                              Next →
                            </button>
                          ) : (
                            <button
                              onClick={() => moveUnit(unit.id, 'completed')}
                              className="text-xs px-2 py-1 rounded font-medium transition-opacity hover:opacity-80"
                              style={{ background: '#10b98120', color: '#34d399' }}
                            >
                              Complete ✓
                            </button>
                          )}
                          <button
                            onClick={() => setHistoryUnit(unit)}
                            className="text-xs px-2 py-1 rounded transition-colors"
                            style={{ background: '#1e293b', color: '#64748b' }}
                          >
                            History
                          </button>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Completed units */}
      {completed.length > 0 && (
        <div>
          <h2 className="font-semibold mb-3 flex items-center gap-2" style={{ color: '#10b981' }}>
            <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block" />
            Completed Units ({completed.length})
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
            {completed.map(u => {
              const total = u.stationHistory.reduce((s, r) => s + (r.duration ?? 0), 0);
              return (
                <div
                  key={u.id}
                  className="rounded-xl p-4"
                  style={{ background: '#0f172a', border: '1px solid #10b98130' }}
                >
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <div className="font-semibold text-sm" style={{ color: '#f1f5f9' }}>{u.unitNumber}</div>
                      <div className="text-xs" style={{ color: '#64748b' }}>{u.productType}</div>
                    </div>
                    <span
                      className="text-xs px-2 py-0.5 rounded-full"
                      style={{ background: '#10b98115', color: '#34d399' }}
                    >
                      Done
                    </span>
                  </div>
                  <div className="text-xs space-y-1" style={{ color: '#64748b' }}>
                    <div>Total time: <span style={{ color: '#94a3b8' }} className="font-mono">{fmtDuration(total)}</span></div>
                    <div>Completed: <span style={{ color: '#94a3b8' }}>{fmtDateTime(u.completedAt)}</span></div>
                  </div>
                  <div className="flex gap-2 mt-3">
                    <button
                      onClick={() => setHistoryUnit(u)}
                      className="text-xs px-2 py-1 rounded transition-colors"
                      style={{ background: '#1e293b', color: '#94a3b8' }}
                    >
                      History
                    </button>
                    <button
                      onClick={() => deleteUnit(u.id)}
                      className="text-xs px-2 py-1 rounded transition-colors"
                      style={{ background: '#ef444415', color: '#f87171' }}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Add Unit Modal */}
      {showAddUnit && (
        <AddUnitModal onClose={() => setShowAddUnit(false)} onAdd={addUnit} />
      )}

      {/* History Modal */}
      {historyUnit && (
        <UnitHistoryModal
          unit={historyUnit}
          stations={STATIONS}
          now={now}
          onClose={() => setHistoryUnit(null)}
        />
      )}
    </div>
  );
}

function AddUnitModal({ onClose, onAdd }) {
  const [form, setForm] = useState({ unitNumber: '', productType: '', priority: 'normal', notes: '' });
  const [error, setError] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.unitNumber.trim() || !form.productType.trim()) {
      setError('Unit number and product type are required.');
      return;
    }
    onAdd(form);
    onClose();
  }

  return (
    <Modal title="New Production Unit" onClose={onClose}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <Field label="Unit / Part Number">
          <input
            autoFocus
            className="w-full rounded-lg px-3 py-2 text-sm focus:outline-none"
            style={{ background: '#1e293b', border: '1px solid #334155', color: '#f1f5f9' }}
            value={form.unitNumber}
            onChange={e => setForm(p => ({ ...p, unitNumber: e.target.value }))}
            placeholder="e.g. PN-001"
          />
        </Field>
        <Field label="Product Type">
          <input
            className="w-full rounded-lg px-3 py-2 text-sm focus:outline-none"
            style={{ background: '#1e293b', border: '1px solid #334155', color: '#f1f5f9' }}
            value={form.productType}
            onChange={e => setForm(p => ({ ...p, productType: e.target.value }))}
            placeholder="e.g. Widget A"
          />
        </Field>
        <Field label="Priority">
          <select
            className="w-full rounded-lg px-3 py-2 text-sm focus:outline-none"
            style={{ background: '#1e293b', border: '1px solid #334155', color: '#f1f5f9' }}
            value={form.priority}
            onChange={e => setForm(p => ({ ...p, priority: e.target.value }))}
          >
            <option value="normal">Normal</option>
            <option value="high">High</option>
            <option value="urgent">Urgent</option>
          </select>
        </Field>
        <Field label="Notes (optional)">
          <textarea
            className="w-full rounded-lg px-3 py-2 text-sm focus:outline-none resize-none"
            style={{ background: '#1e293b', border: '1px solid #334155', color: '#f1f5f9' }}
            rows={2}
            value={form.notes}
            onChange={e => setForm(p => ({ ...p, notes: e.target.value }))}
            placeholder="Optional notes..."
          />
        </Field>
        {error && <p className="text-sm" style={{ color: '#f87171' }}>{error}</p>}
        <div className="flex justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-sm transition-colors"
            style={{ color: '#64748b' }}
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-4 py-2 rounded-lg text-sm font-medium transition-opacity hover:opacity-90"
            style={{ background: '#3b82f6', color: 'white' }}
          >
            Add Unit → Station 1
          </button>
        </div>
      </form>
    </Modal>
  );
}

function UnitHistoryModal({ unit, stations, now, onClose }) {
  const total = unit.stationHistory.reduce((sum, r) => {
    if (r.duration !== null) return sum + r.duration;
    if (r.arrivedAt && !r.departedAt) return sum + liveDurationMins(r.arrivedAt, now);
    return sum;
  }, 0);

  return (
    <Modal title={`History — ${unit.unitNumber}`} onClose={onClose}>
      <div className="space-y-3">
        <div className="flex gap-4 text-sm flex-wrap" style={{ color: '#64748b' }}>
          <span>Product: <span style={{ color: '#94a3b8' }}>{unit.productType}</span></span>
          <span>Priority: <span style={{ color: '#94a3b8' }} className="capitalize">{unit.priority}</span></span>
          <span>Status: <span style={{ color: unit.status === 'completed' ? '#34d399' : '#60a5fa' }} className="capitalize">{unit.status.replace('_', ' ')}</span></span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr style={{ borderBottom: '1px solid #1e293b' }}>
                {['Station', 'Arrived', 'Departed', 'Duration'].map(h => (
                  <th key={h} className="text-left py-2 pr-4 text-xs font-medium uppercase tracking-wider" style={{ color: '#475569' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {unit.stationHistory.map((rec, i) => {
                const st = stations.find(s => s.id === rec.stationId);
                const dur = rec.duration !== null
                  ? rec.duration
                  : (!rec.departedAt && rec.arrivedAt ? liveDurationMins(rec.arrivedAt, now) : null);
                return (
                  <tr key={i} style={{ borderBottom: '1px solid #0f172a' }}>
                    <td className="py-2 pr-4">
                      <span className="flex items-center gap-1.5 text-xs">
                        <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: st?.color ?? '#666' }} />
                        <span style={{ color: '#e2e8f0' }}>{st?.name ?? rec.stationId}</span>
                        {!rec.departedAt && (
                          <span className="text-xs px-1.5 py-0.5 rounded" style={{ background: '#f59e0b15', color: '#fbbf24' }}>
                            active
                          </span>
                        )}
                      </span>
                    </td>
                    <td className="py-2 pr-4 text-xs font-mono" style={{ color: '#64748b' }}>
                      {new Date(rec.arrivedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                    </td>
                    <td className="py-2 pr-4 text-xs font-mono" style={{ color: '#64748b' }}>
                      {rec.departedAt
                        ? new Date(rec.departedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })
                        : '--'}
                    </td>
                    <td className="py-2 text-xs font-mono" style={{ color: st?.color ?? '#94a3b8' }}>
                      {dur !== null ? fmtDuration(dur) : '--'}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div
          className="flex justify-between items-center pt-2 text-sm"
          style={{ borderTop: '1px solid #1e293b' }}
        >
          <span style={{ color: '#64748b' }}>
            Total time: <span className="font-mono font-medium" style={{ color: '#f1f5f9' }}>{fmtDuration(total)}</span>
          </span>
          <button
            onClick={onClose}
            className="px-3 py-1.5 rounded-lg text-sm"
            style={{ background: '#1e293b', color: '#94a3b8' }}
          >
            Close
          </button>
        </div>
      </div>
    </Modal>
  );
}

function Modal({ title, children, onClose }) {
  return (
    <div
      className="fixed inset-0 flex items-center justify-center z-50 p-4"
      style={{ background: 'rgba(0,0,0,0.7)' }}
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-xl p-6"
        style={{ background: '#0f172a', border: '1px solid #1e293b' }}
        onClick={e => e.stopPropagation()}
      >
        <div className="flex justify-between items-center mb-5">
          <h3 className="font-semibold text-lg" style={{ color: '#f1f5f9' }}>{title}</h3>
          <button
            onClick={onClose}
            className="w-7 h-7 rounded-lg flex items-center justify-center text-lg leading-none transition-colors"
            style={{ color: '#64748b', background: '#1e293b' }}
          >
            ×
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

function Field({ label, children }) {
  return (
    <div>
      <label className="block text-xs font-medium mb-1.5 uppercase tracking-wider" style={{ color: '#64748b' }}>
        {label}
      </label>
      {children}
    </div>
  );
}
