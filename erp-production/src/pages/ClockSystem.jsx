import React, { useState } from 'react';
import { useERP } from '../context/ERPContext';
import { fmtDuration, liveDurationMins, isToday, fmtTime, fmtDateTime } from '../utils/timeUtils';

export default function ClockSystem() {
  const { STATIONS, employees, now, addEmployee, clockIn, clockOut, deleteEmployee } = useERP();
  const [showAdd, setShowAdd] = useState(false);
  const [detailEmp, setDetailEmp] = useState(null);
  const [pendingClockIn, setPendingClockIn] = useState(null); // empId
  const [selectedStation, setSelectedStation] = useState('');

  function handleClockIn() {
    if (pendingClockIn && selectedStation) {
      clockIn(pendingClockIn, selectedStation);
      setPendingClockIn(null);
      setSelectedStation('');
    }
  }

  const activeClockedIn = employees.filter(e => e.status === 'clocked_in');
  const inactive = employees.filter(e => e.status === 'clocked_out');

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold" style={{ color: '#f1f5f9' }}>Clock System</h1>
          <p className="text-sm mt-0.5" style={{ color: '#64748b' }}>
            {activeClockedIn.length} employee{activeClockedIn.length !== 1 ? 's' : ''} currently clocked in
          </p>
        </div>
        <button
          onClick={() => setShowAdd(true)}
          className="px-4 py-2 rounded-lg text-sm font-medium"
          style={{ background: '#3b82f6', color: 'white' }}
        >
          + Add Employee
        </button>
      </div>

      {employees.length === 0 ? (
        <div
          className="rounded-xl p-16 text-center"
          style={{ background: '#0f172a', border: '1px solid #1e293b' }}
        >
          <div className="text-4xl mb-3">◷</div>
          <div className="text-sm mb-1" style={{ color: '#475569' }}>No employees added yet.</div>
          <button
            onClick={() => setShowAdd(true)}
            className="text-sm mt-2"
            style={{ color: '#3b82f6' }}
          >
            Add your first employee →
          </button>
        </div>
      ) : (
        <>
          {/* Clocked In */}
          {activeClockedIn.length > 0 && (
            <div>
              <h2 className="text-sm font-semibold uppercase tracking-wider mb-3 flex items-center gap-2" style={{ color: '#10b981' }}>
                <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block animate-pulse" />
                Clocked In ({activeClockedIn.length})
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {activeClockedIn.map(emp => (
                  <EmployeeCard
                    key={emp.id}
                    emp={emp}
                    stations={STATIONS}
                    now={now}
                    onClockOut={() => clockOut(emp.id)}
                    onViewDetail={() => setDetailEmp(emp)}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Clocked Out */}
          {inactive.length > 0 && (
            <div>
              <h2 className="text-sm font-semibold uppercase tracking-wider mb-3" style={{ color: '#475569' }}>
                Clocked Out ({inactive.length})
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {inactive.map(emp => (
                  <EmployeeCard
                    key={emp.id}
                    emp={emp}
                    stations={STATIONS}
                    now={now}
                    pendingClockIn={pendingClockIn}
                    selectedStation={selectedStation}
                    onSelectStation={setSelectedStation}
                    onStartClockIn={() => { setPendingClockIn(emp.id); setSelectedStation(''); }}
                    onConfirmClockIn={handleClockIn}
                    onCancelClockIn={() => { setPendingClockIn(null); setSelectedStation(''); }}
                    onViewDetail={() => setDetailEmp(emp)}
                  />
                ))}
              </div>
            </div>
          )}
        </>
      )}

      {/* Employee Detail Modal */}
      {detailEmp && (
        <EmployeeDetailModal
          employee={detailEmp}
          stations={STATIONS}
          now={now}
          onClose={() => setDetailEmp(null)}
          onDelete={() => { deleteEmployee(detailEmp.id); setDetailEmp(null); }}
        />
      )}

      {/* Add Employee Modal */}
      {showAdd && (
        <AddEmployeeModal onClose={() => setShowAdd(false)} onAdd={addEmployee} />
      )}
    </div>
  );
}

function EmployeeCard({
  emp, stations, now,
  onClockOut, onViewDetail,
  pendingClockIn, selectedStation,
  onSelectStation, onStartClockIn, onConfirmClockIn, onCancelClockIn,
}) {
  const isActive = emp.status === 'clocked_in';
  const isPending = pendingClockIn === emp.id;
  const currentSt = stations.find(s => s.id === emp.currentStation);

  const todayMins = emp.timeRecords
    .filter(r => isToday(r.clockIn))
    .reduce((sum, r) => {
      const dur = r.duration ?? (!r.clockOut ? liveDurationMins(r.clockIn, now) : 0);
      return sum + dur;
    }, 0);

  const currentRec = isActive ? emp.timeRecords[emp.timeRecords.length - 1] : null;
  const sessionDur = currentRec ? liveDurationMins(currentRec.clockIn, now) : null;

  return (
    <div
      className="rounded-xl p-4"
      style={{
        background: '#0f172a',
        border: `1px solid ${isActive ? '#10b98130' : '#1e293b'}`,
      }}
    >
      {/* Employee info */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center text-base font-bold flex-shrink-0"
            style={{
              background: isActive ? '#10b98120' : '#1e293b',
              color: isActive ? '#10b981' : '#475569',
            }}
          >
            {emp.name.charAt(0).toUpperCase()}
          </div>
          <div>
            <div className="font-semibold text-sm" style={{ color: '#f1f5f9' }}>{emp.name}</div>
            <div className="text-xs" style={{ color: '#64748b' }}>{emp.employeeId} · {emp.role}</div>
          </div>
        </div>
        <span
          className="text-xs px-2 py-0.5 rounded-full font-medium"
          style={{
            background: isActive ? '#10b98115' : '#1e293b',
            color: isActive ? '#34d399' : '#475569',
          }}
        >
          {isActive ? 'Active' : 'Off'}
        </span>
      </div>

      {/* Current station + session time */}
      {isActive && currentSt && (
        <div
          className="rounded-lg px-3 py-2 mb-3 text-xs flex justify-between items-center"
          style={{ background: `${currentSt.color}10`, border: `1px solid ${currentSt.color}25` }}
        >
          <span style={{ color: currentSt.color }}>{currentSt.name}</span>
          <span className="font-mono" style={{ color: '#94a3b8' }}>
            {sessionDur !== null ? fmtDuration(sessionDur) : '--'}
          </span>
        </div>
      )}

      {/* Today's hours */}
      <div className="flex justify-between items-center text-xs mb-3" style={{ color: '#475569' }}>
        <span>Today</span>
        <span className="font-mono font-medium" style={{ color: '#94a3b8' }}>
          {fmtDuration(todayMins)}
        </span>
      </div>

      {/* Actions */}
      <div className="flex gap-2">
        {isActive ? (
          <button
            onClick={onClockOut}
            className="flex-1 py-1.5 rounded-lg text-xs font-medium transition-opacity hover:opacity-80"
            style={{ background: '#ef444420', color: '#f87171' }}
          >
            Clock Out
          </button>
        ) : isPending ? (
          <div className="flex gap-1 w-full">
            <select
              autoFocus
              value={selectedStation}
              onChange={e => onSelectStation(e.target.value)}
              className="flex-1 rounded-lg px-2 py-1.5 text-xs focus:outline-none"
              style={{ background: '#1e293b', border: '1px solid #334155', color: '#f1f5f9' }}
            >
              <option value="">Station...</option>
              {stations.map(s => (
                <option key={s.id} value={s.id}>{s.name}</option>
              ))}
            </select>
            <button
              onClick={onConfirmClockIn}
              disabled={!selectedStation}
              className="px-2 py-1.5 rounded-lg text-xs font-medium disabled:opacity-40 transition-opacity"
              style={{ background: '#10b98120', color: '#34d399' }}
            >
              ✓
            </button>
            <button
              onClick={onCancelClockIn}
              className="px-2 py-1.5 rounded-lg text-xs"
              style={{ background: '#1e293b', color: '#64748b' }}
            >
              ✕
            </button>
          </div>
        ) : (
          <button
            onClick={onStartClockIn}
            className="flex-1 py-1.5 rounded-lg text-xs font-medium transition-opacity hover:opacity-80"
            style={{ background: '#10b98115', color: '#34d399' }}
          >
            Clock In
          </button>
        )}
        <button
          onClick={onViewDetail}
          className="px-3 py-1.5 rounded-lg text-xs transition-colors"
          style={{ background: '#1e293b', color: '#64748b' }}
        >
          Records
        </button>
      </div>
    </div>
  );
}

function EmployeeDetailModal({ employee, stations, now, onClose, onDelete }) {
  const totalMins = employee.timeRecords.reduce((sum, r) => {
    const dur = r.duration ?? (!r.clockOut ? liveDurationMins(r.clockIn, now) : 0);
    return sum + dur;
  }, 0);

  const todayMins = employee.timeRecords
    .filter(r => isToday(r.clockIn))
    .reduce((sum, r) => {
      const dur = r.duration ?? (!r.clockOut ? liveDurationMins(r.clockIn, now) : 0);
      return sum + dur;
    }, 0);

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
        <div className="flex justify-between items-start mb-4">
          <div>
            <h3 className="font-semibold text-lg" style={{ color: '#f1f5f9' }}>{employee.name}</h3>
            <p className="text-sm" style={{ color: '#64748b' }}>{employee.employeeId} · {employee.role}</p>
          </div>
          <button
            onClick={onClose}
            className="w-7 h-7 rounded-lg flex items-center justify-center"
            style={{ background: '#1e293b', color: '#64748b' }}
          >
            ×
          </button>
        </div>

        <div className="grid grid-cols-2 gap-3 mb-4">
          <div className="rounded-lg p-3" style={{ background: '#1e293b' }}>
            <div className="text-xs mb-1" style={{ color: '#64748b' }}>Today</div>
            <div className="font-mono font-semibold" style={{ color: '#f1f5f9' }}>{fmtDuration(todayMins)}</div>
          </div>
          <div className="rounded-lg p-3" style={{ background: '#1e293b' }}>
            <div className="text-xs mb-1" style={{ color: '#64748b' }}>All Time</div>
            <div className="font-mono font-semibold" style={{ color: '#f1f5f9' }}>{fmtDuration(totalMins)}</div>
          </div>
        </div>

        {/* Time records */}
        <div className="text-xs font-medium uppercase tracking-wider mb-2" style={{ color: '#475569' }}>
          Time Records ({employee.timeRecords.length})
        </div>
        {employee.timeRecords.length === 0 ? (
          <p className="text-sm" style={{ color: '#475569' }}>No records yet.</p>
        ) : (
          <div className="overflow-y-auto rounded-lg" style={{ maxHeight: '280px', border: '1px solid #1e293b' }}>
            <table className="w-full text-xs">
              <thead className="sticky top-0" style={{ background: '#0f172a' }}>
                <tr style={{ borderBottom: '1px solid #1e293b' }}>
                  {['Station', 'Clock In', 'Clock Out', 'Duration'].map(h => (
                    <th key={h} className="text-left px-3 py-2 font-medium uppercase tracking-wider" style={{ color: '#475569' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[...employee.timeRecords].reverse().map((rec, i) => {
                  const st = stations.find(s => s.id === rec.stationId);
                  const dur = rec.duration ?? (!rec.clockOut ? liveDurationMins(rec.clockIn, now) : null);
                  return (
                    <tr key={rec.id ?? i} style={{ borderBottom: '1px solid #0f172a' }}>
                      <td className="px-3 py-2">
                        <span className="flex items-center gap-1.5">
                          <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: st?.color ?? '#666' }} />
                          <span className="truncate" style={{ color: '#94a3b8', maxWidth: '100px' }}>{st?.name ?? rec.stationId}</span>
                          {!rec.clockOut && (
                            <span className="px-1 rounded text-xs" style={{ background: '#10b98115', color: '#34d399' }}>live</span>
                          )}
                        </span>
                      </td>
                      <td className="px-3 py-2 font-mono" style={{ color: '#64748b' }}>{fmtTime(rec.clockIn)}</td>
                      <td className="px-3 py-2 font-mono" style={{ color: '#64748b' }}>{rec.clockOut ? fmtTime(rec.clockOut) : '--'}</td>
                      <td className="px-3 py-2 font-mono" style={{ color: st?.color ?? '#94a3b8' }}>
                        {dur !== null ? fmtDuration(dur) : '--'}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        <div className="flex justify-between mt-4">
          <button
            onClick={onDelete}
            className="px-3 py-1.5 rounded-lg text-sm transition-colors"
            style={{ background: '#ef444415', color: '#f87171' }}
          >
            Delete Employee
          </button>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg text-sm"
            style={{ background: '#1e293b', color: '#94a3b8' }}
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

function AddEmployeeModal({ onClose, onAdd }) {
  const [form, setForm] = useState({ name: '', employeeId: '', role: 'Operator' });
  const [error, setError] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.name.trim() || !form.employeeId.trim()) {
      setError('Name and Employee ID are required.');
      return;
    }
    onAdd(form);
    onClose();
  }

  return (
    <div
      className="fixed inset-0 flex items-center justify-center z-50 p-4"
      style={{ background: 'rgba(0,0,0,0.7)' }}
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-xl p-6"
        style={{ background: '#0f172a', border: '1px solid #1e293b' }}
        onClick={e => e.stopPropagation()}
      >
        <div className="flex justify-between items-center mb-5">
          <h3 className="font-semibold text-lg" style={{ color: '#f1f5f9' }}>Add Employee</h3>
          <button
            onClick={onClose}
            className="w-7 h-7 rounded-lg flex items-center justify-center"
            style={{ background: '#1e293b', color: '#64748b' }}
          >
            ×
          </button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          {[
            { key: 'name', label: 'Full Name', placeholder: 'Jane Smith' },
            { key: 'employeeId', label: 'Employee ID', placeholder: 'EMP-001' },
          ].map(({ key, label, placeholder }) => (
            <div key={key}>
              <label className="block text-xs font-medium uppercase tracking-wider mb-1.5" style={{ color: '#64748b' }}>
                {label}
              </label>
              <input
                autoFocus={key === 'name'}
                className="w-full rounded-lg px-3 py-2 text-sm focus:outline-none"
                style={{ background: '#1e293b', border: '1px solid #334155', color: '#f1f5f9' }}
                value={form[key]}
                onChange={e => setForm(p => ({ ...p, [key]: e.target.value }))}
                placeholder={placeholder}
              />
            </div>
          ))}
          <div>
            <label className="block text-xs font-medium uppercase tracking-wider mb-1.5" style={{ color: '#64748b' }}>
              Role
            </label>
            <select
              className="w-full rounded-lg px-3 py-2 text-sm focus:outline-none"
              style={{ background: '#1e293b', border: '1px solid #334155', color: '#f1f5f9' }}
              value={form.role}
              onChange={e => setForm(p => ({ ...p, role: e.target.value }))}
            >
              {['Operator', 'Technician', 'Supervisor', 'Inspector', 'Line Lead', 'QA Engineer'].map(r => (
                <option key={r}>{r}</option>
              ))}
            </select>
          </div>
          {error && <p className="text-sm" style={{ color: '#f87171' }}>{error}</p>}
          <div className="flex justify-end gap-3 pt-2">
            <button type="button" onClick={onClose} className="px-4 py-2 text-sm" style={{ color: '#64748b' }}>
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-lg text-sm font-medium"
              style={{ background: '#3b82f6', color: 'white' }}
            >
              Add Employee
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
