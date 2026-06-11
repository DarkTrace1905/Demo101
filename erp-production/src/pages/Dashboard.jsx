import React from 'react';
import { useERP } from '../context/ERPContext';
import { fmtDuration, fmtDateTime, liveDurationMins } from '../utils/timeUtils';

export default function Dashboard({ setPage }) {
  const { STATIONS, units, employees, now } = useERP();

  const inProgress = units.filter(u => u.status === 'in_progress');
  const completed = units.filter(u => u.status === 'completed');
  const activeClockedIn = employees.filter(e => e.status === 'clocked_in');

  const avgCycleTime = completed.length > 0
    ? completed.reduce((sum, u) => sum + (new Date(u.completedAt) - new Date(u.createdAt)) / 60000, 0) / completed.length
    : null;

  // Recent station transitions
  const recentActivity = [];
  for (const unit of units) {
    for (const rec of unit.stationHistory) {
      if (rec.departedAt) {
        recentActivity.push({ unit, rec });
      }
    }
  }
  recentActivity.sort((a, b) => new Date(b.rec.departedAt) - new Date(a.rec.departedAt));
  const recent = recentActivity.slice(0, 8);

  return (
    <div className="space-y-6">
      {/* Stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="In Production" value={inProgress.length} color="#3b82f6" icon="◈" />
        <StatCard label="Completed" value={completed.length} color="#10b981" icon="✓" />
        <StatCard
          label="Avg Cycle Time"
          value={avgCycleTime !== null ? fmtDuration(avgCycleTime) : '--'}
          color="#8b5cf6"
          icon="⏱"
        />
        <StatCard label="Active Employees" value={activeClockedIn.length} color="#f59e0b" icon="●" />
      </div>

      {/* Pipeline summary */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-semibold text-base" style={{ color: '#e2e8f0' }}>Production Pipeline</h2>
          <div className="flex items-center gap-1.5 text-xs" style={{ color: '#64748b' }}>
            <span className="w-1.5 h-1.5 rounded-full bg-blue-500 inline-block animate-pulse" />
            Live
          </div>
        </div>
        <div className="flex items-center gap-1 overflow-x-auto pb-2">
          {STATIONS.map((st, i) => {
            const stUnits = inProgress.filter(u => u.currentStation === st.id);
            const stWorkers = activeClockedIn.filter(e => e.currentStation === st.id);
            return (
              <React.Fragment key={st.id}>
                <div
                  className="flex-shrink-0 rounded-xl p-4 cursor-pointer transition-all hover:scale-105"
                  style={{
                    background: '#0f172a',
                    border: `1px solid ${st.color}40`,
                    minWidth: '160px',
                  }}
                  onClick={() => setPage('floor')}
                >
                  <div className="flex items-center gap-2 mb-2">
                    <div
                      className="w-6 h-6 rounded-md flex items-center justify-center text-xs font-bold flex-shrink-0"
                      style={{ background: `${st.color}25`, color: st.color }}
                    >
                      {st.label}
                    </div>
                    <span className="text-xs font-medium truncate" style={{ color: '#94a3b8' }}>{st.name}</span>
                  </div>
                  <div className="flex justify-between text-sm mt-1">
                    <span style={{ color: '#475569' }}>Units</span>
                    <span className="font-bold" style={{ color: stUnits.length > 0 ? st.color : '#475569' }}>
                      {stUnits.length}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span style={{ color: '#475569' }}>Workers</span>
                    <span className="font-medium" style={{ color: stWorkers.length > 0 ? '#f1f5f9' : '#475569' }}>
                      {stWorkers.length}
                    </span>
                  </div>
                  {stUnits.length > 0 && (
                    <div className="mt-2 space-y-0.5">
                      {stUnits.slice(0, 2).map(u => {
                        const rec = u.stationHistory[u.stationHistory.length - 1];
                        return (
                          <div key={u.id} className="flex justify-between text-xs" style={{ color: '#64748b' }}>
                            <span className="truncate">{u.unitNumber}</span>
                            <span className="font-mono ml-2 flex-shrink-0" style={{ color: st.color }}>
                              {fmtDuration(liveDurationMins(rec?.arrivedAt, now))}
                            </span>
                          </div>
                        );
                      })}
                      {stUnits.length > 2 && (
                        <div className="text-xs" style={{ color: '#334155' }}>+{stUnits.length - 2} more</div>
                      )}
                    </div>
                  )}
                </div>
                {i < STATIONS.length - 1 && (
                  <div className="flex-shrink-0 flex flex-col items-center gap-0.5 px-1">
                    <div className="w-6 h-px" style={{ background: '#1e293b' }} />
                    <span style={{ color: '#334155', fontSize: '10px' }}>→</span>
                    <div className="w-6 h-px" style={{ background: '#1e293b' }} />
                  </div>
                )}
              </React.Fragment>
            );
          })}
          <div className="flex-shrink-0 flex flex-col items-center gap-0.5 px-1">
            <div className="w-6 h-px" style={{ background: '#1e293b' }} />
            <span style={{ color: '#334155', fontSize: '10px' }}>→</span>
            <div className="w-6 h-px" style={{ background: '#1e293b' }} />
          </div>
          <div
            className="flex-shrink-0 rounded-xl p-4"
            style={{ background: '#0f172a', border: '1px solid #10b98140', minWidth: '120px' }}
          >
            <div className="text-xs font-medium mb-2" style={{ color: '#10b981' }}>✓ Done</div>
            <div className="text-2xl font-bold" style={{ color: '#10b981' }}>{completed.length}</div>
            <div className="text-xs mt-1" style={{ color: '#475569' }}>units</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent activity */}
        <div>
          <h2 className="font-semibold text-base mb-3" style={{ color: '#e2e8f0' }}>Recent Activity</h2>
          <div className="rounded-xl overflow-hidden" style={{ background: '#0f172a', border: '1px solid #1e293b' }}>
            {recent.length === 0 ? (
              <div className="p-8 text-center text-sm" style={{ color: '#475569' }}>
                No activity yet. Add units on the Production Floor.
              </div>
            ) : (
              <table className="w-full text-sm">
                <thead>
                  <tr style={{ borderBottom: '1px solid #1e293b' }}>
                    <th className="text-left px-4 py-3 text-xs font-medium uppercase tracking-wider" style={{ color: '#475569' }}>Unit</th>
                    <th className="text-left px-4 py-3 text-xs font-medium uppercase tracking-wider" style={{ color: '#475569' }}>Station</th>
                    <th className="text-right px-4 py-3 text-xs font-medium uppercase tracking-wider" style={{ color: '#475569' }}>Time Spent</th>
                    <th className="text-right px-4 py-3 text-xs font-medium uppercase tracking-wider" style={{ color: '#475569' }}>When</th>
                  </tr>
                </thead>
                <tbody>
                  {recent.map(({ unit, rec }, i) => {
                    const st = STATIONS.find(s => s.id === rec.stationId);
                    return (
                      <tr
                        key={i}
                        style={{ borderBottom: i < recent.length - 1 ? '1px solid #0f172a' : 'none' }}
                      >
                        <td className="px-4 py-2.5 font-medium" style={{ color: '#e2e8f0' }}>{unit.unitNumber}</td>
                        <td className="px-4 py-2.5">
                          <span className="flex items-center gap-1.5 text-xs" style={{ color: '#94a3b8' }}>
                            <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: st?.color }} />
                            {st?.name ?? rec.stationId}
                          </span>
                        </td>
                        <td className="px-4 py-2.5 text-right font-mono text-xs" style={{ color: '#94a3b8' }}>
                          {fmtDuration(rec.duration)}
                        </td>
                        <td className="px-4 py-2.5 text-right text-xs" style={{ color: '#475569' }}>
                          {fmtDateTime(rec.departedAt)}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            )}
          </div>
        </div>

        {/* Active employees */}
        <div>
          <h2 className="font-semibold text-base mb-3" style={{ color: '#e2e8f0' }}>Active Employees</h2>
          <div className="rounded-xl overflow-hidden" style={{ background: '#0f172a', border: '1px solid #1e293b' }}>
            {employees.length === 0 ? (
              <div className="p-8 text-center text-sm" style={{ color: '#475569' }}>
                No employees added yet.
              </div>
            ) : (
              <div className="divide-y" style={{ borderColor: '#0f172a' }}>
                {employees.map(emp => {
                  const st = STATIONS.find(s => s.id === emp.currentStation);
                  const currentRec = emp.status === 'clocked_in'
                    ? emp.timeRecords[emp.timeRecords.length - 1]
                    : null;
                  const dur = currentRec ? liveDurationMins(currentRec.clockIn, now) : null;
                  return (
                    <div key={emp.id} className="flex items-center justify-between px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div
                          className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold"
                          style={{
                            background: emp.status === 'clocked_in' ? '#10b98125' : '#1e293b',
                            color: emp.status === 'clocked_in' ? '#10b981' : '#475569',
                          }}
                        >
                          {emp.name.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <div className="text-sm font-medium" style={{ color: '#e2e8f0' }}>{emp.name}</div>
                          <div className="text-xs" style={{ color: '#475569' }}>{emp.role}</div>
                        </div>
                      </div>
                      <div className="text-right">
                        {emp.status === 'clocked_in' ? (
                          <>
                            <div className="text-xs" style={{ color: st?.color ?? '#94a3b8' }}>{st?.name ?? 'On floor'}</div>
                            <div className="text-xs font-mono mt-0.5" style={{ color: '#64748b' }}>
                              {dur !== null ? fmtDuration(dur) : '--'}
                            </div>
                          </>
                        ) : (
                          <span className="text-xs" style={{ color: '#475569' }}>Off</span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ label, value, color, icon }) {
  return (
    <div
      className="rounded-xl p-5"
      style={{ background: '#0f172a', border: '1px solid #1e293b' }}
    >
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs font-medium uppercase tracking-wider" style={{ color: '#475569' }}>{label}</span>
        <span className="text-base" style={{ color: `${color}60` }}>{icon}</span>
      </div>
      <div className="text-3xl font-bold" style={{ color }}>{value}</div>
    </div>
  );
}
