import React, { useMemo } from 'react';
import { useERP } from '../context/ERPContext';
import { fmtDuration, liveDurationMins, isToday, fmtDateTime } from '../utils/timeUtils';

export default function Analytics() {
  const { STATIONS, units, employees, now } = useERP();

  // Station performance: avg/min/max time units spent (from closed records)
  const stationStats = useMemo(() => {
    return STATIONS.map(st => {
      const durations = [];
      for (const unit of units) {
        for (const rec of unit.stationHistory) {
          if (rec.stationId === st.id && rec.duration !== null) {
            durations.push(rec.duration);
          }
        }
      }
      const count = durations.length;
      const avg = count > 0 ? durations.reduce((s, d) => s + d, 0) / count : null;
      const min = count > 0 ? Math.min(...durations) : null;
      const max = count > 0 ? Math.max(...durations) : null;
      return { station: st, count, avg, min, max };
    });
  }, [units, STATIONS]);

  // Unit lifecycle summary
  const unitRows = useMemo(() => {
    return units.map(u => {
      const completedTime = u.stationHistory.reduce((s, r) => s + (r.duration ?? 0), 0);
      const currentRec = u.stationHistory[u.stationHistory.length - 1];
      const liveTime = currentRec && !currentRec.departedAt
        ? liveDurationMins(currentRec.arrivedAt, now)
        : 0;
      const totalTime = completedTime + liveTime;
      const st = STATIONS.find(s => s.id === u.currentStation);
      return { ...u, totalTime, currentStationObj: st };
    }).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }, [units, STATIONS, now]);

  // Employee stats
  const empRows = useMemo(() => {
    return employees.map(emp => {
      const allRecords = emp.timeRecords;
      const totalMins = allRecords.reduce((s, r) => {
        return s + (r.duration ?? (!r.clockOut ? liveDurationMins(r.clockIn, now) : 0));
      }, 0);
      const todayMins = allRecords.filter(r => isToday(r.clockIn)).reduce((s, r) => {
        return s + (r.duration ?? (!r.clockOut ? liveDurationMins(r.clockIn, now) : 0));
      }, 0);
      const perStation = {};
      for (const r of allRecords) {
        const dur = r.duration ?? (!r.clockOut ? liveDurationMins(r.clockIn, now) : 0);
        perStation[r.stationId] = (perStation[r.stationId] ?? 0) + dur;
      }
      const topStId = Object.entries(perStation).sort((a, b) => b[1] - a[1])[0]?.[0];
      return { ...emp, totalMins, todayMins, topStId };
    });
  }, [employees, now]);

  const completed = units.filter(u => u.status === 'completed');
  const inProgress = units.filter(u => u.status === 'in_progress');
  const avgCycle = completed.length > 0
    ? completed.reduce((s, u) => s + (new Date(u.completedAt) - new Date(u.createdAt)) / 60000, 0) / completed.length
    : null;

  return (
    <div className="space-y-6">
      <h1 className="text-xl font-bold" style={{ color: '#f1f5f9' }}>Analytics & Reports</h1>

      {/* Summary */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Units', value: units.length, color: '#f1f5f9' },
          { label: 'In Progress', value: inProgress.length, color: '#60a5fa' },
          { label: 'Completed', value: completed.length, color: '#34d399' },
          { label: 'Avg Cycle Time', value: avgCycle !== null ? fmtDuration(avgCycle) : '--', color: '#c084fc' },
        ].map(({ label, value, color }) => (
          <div
            key={label}
            className="rounded-xl p-5"
            style={{ background: '#0f172a', border: '1px solid #1e293b' }}
          >
            <div className="text-xs uppercase tracking-wider mb-2" style={{ color: '#475569' }}>{label}</div>
            <div className="text-3xl font-bold" style={{ color }}>{value}</div>
          </div>
        ))}
      </div>

      {/* Station Performance Table */}
      <Section title="Station Performance" subtitle="Average, min, and max time units spent at each station">
        <table className="w-full text-sm">
          <thead>
            <tr style={{ borderBottom: '1px solid #1e293b' }}>
              {['Station', 'Samples', 'Avg Time', 'Fastest', 'Slowest'].map(h => (
                <th
                  key={h}
                  className={`py-3 px-4 text-xs font-medium uppercase tracking-wider ${h === 'Station' ? 'text-left' : 'text-right'}`}
                  style={{ color: '#475569' }}
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {stationStats.map(({ station, count, avg, min, max }) => (
              <tr
                key={station.id}
                style={{ borderBottom: '1px solid #0f172a' }}
              >
                <td className="px-4 py-3">
                  <span className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full flex-shrink-0" style={{ background: station.color }} />
                    <span style={{ color: '#e2e8f0' }}>{station.name}</span>
                  </span>
                </td>
                <td className="px-4 py-3 text-right" style={{ color: '#64748b' }}>{count}</td>
                <td className="px-4 py-3 text-right font-mono font-semibold" style={{ color: avg !== null ? station.color : '#334155' }}>
                  {avg !== null ? fmtDuration(avg) : '--'}
                </td>
                <td className="px-4 py-3 text-right font-mono text-xs" style={{ color: '#64748b' }}>
                  {min !== null ? fmtDuration(min) : '--'}
                </td>
                <td className="px-4 py-3 text-right font-mono text-xs" style={{ color: '#64748b' }}>
                  {max !== null ? fmtDuration(max) : '--'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Section>

      {/* Station time bar chart (visual) */}
      {stationStats.some(s => s.avg !== null) && (
        <Section title="Relative Station Time" subtitle="Visual comparison of average processing time per station">
          <div className="p-4 space-y-3">
            {(() => {
              const maxAvg = Math.max(...stationStats.filter(s => s.avg !== null).map(s => s.avg));
              return stationStats.map(({ station, avg }) => {
                const pct = avg !== null ? (avg / maxAvg) * 100 : 0;
                return (
                  <div key={station.id} className="flex items-center gap-3">
                    <div className="w-32 text-xs truncate flex-shrink-0" style={{ color: '#64748b' }}>
                      {station.name}
                    </div>
                    <div className="flex-1 h-6 rounded-md overflow-hidden" style={{ background: '#1e293b' }}>
                      <div
                        className="h-full rounded-md flex items-center px-2 transition-all"
                        style={{
                          width: `${Math.max(pct, 2)}%`,
                          background: `${station.color}40`,
                          borderRight: `2px solid ${station.color}`,
                        }}
                      />
                    </div>
                    <div className="w-16 text-right font-mono text-xs flex-shrink-0" style={{ color: station.color }}>
                      {avg !== null ? fmtDuration(avg) : '--'}
                    </div>
                  </div>
                );
              });
            })()}
          </div>
        </Section>
      )}

      {/* Unit Lifecycle */}
      <Section title="Unit Lifecycle" subtitle="All units with total processing time and current location">
        {unitRows.length === 0 ? (
          <p className="px-4 py-6 text-sm" style={{ color: '#475569' }}>No units tracked yet.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr style={{ borderBottom: '1px solid #1e293b' }}>
                  {['Unit #', 'Product', 'Priority', 'Status', 'Current Station', 'Total Time', 'Stations', 'Created'].map(h => (
                    <th
                      key={h}
                      className="text-left py-3 px-4 text-xs font-medium uppercase tracking-wider whitespace-nowrap"
                      style={{ color: '#475569' }}
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {unitRows.map(u => (
                  <tr key={u.id} style={{ borderBottom: '1px solid #0a0f1e' }}>
                    <td className="px-4 py-3 font-semibold" style={{ color: '#e2e8f0' }}>{u.unitNumber}</td>
                    <td className="px-4 py-3" style={{ color: '#94a3b8' }}>{u.productType}</td>
                    <td className="px-4 py-3">
                      <span
                        className="text-xs px-2 py-0.5 rounded capitalize"
                        style={{
                          background: u.priority === 'urgent' ? '#ef444420' : u.priority === 'high' ? '#f59e0b20' : '#1e293b',
                          color: u.priority === 'urgent' ? '#f87171' : u.priority === 'high' ? '#fbbf24' : '#64748b',
                        }}
                      >
                        {u.priority}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className="text-xs px-2 py-0.5 rounded-full"
                        style={{
                          background: u.status === 'completed' ? '#10b98115' : '#3b82f615',
                          color: u.status === 'completed' ? '#34d399' : '#60a5fa',
                        }}
                      >
                        {u.status === 'completed' ? 'Done' : 'Active'}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      {u.currentStationObj ? (
                        <span className="flex items-center gap-1.5 text-xs">
                          <span className="w-2 h-2 rounded-full" style={{ background: u.currentStationObj.color }} />
                          <span style={{ color: '#94a3b8' }}>{u.currentStationObj.name}</span>
                        </span>
                      ) : (
                        <span style={{ color: '#334155' }}>--</span>
                      )}
                    </td>
                    <td className="px-4 py-3 font-mono text-xs" style={{ color: '#94a3b8' }}>{fmtDuration(u.totalTime)}</td>
                    <td className="px-4 py-3 text-center" style={{ color: '#64748b' }}>{u.stationHistory.length}</td>
                    <td className="px-4 py-3 text-xs whitespace-nowrap" style={{ color: '#475569' }}>{fmtDateTime(u.createdAt)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Section>

      {/* Employee Hours */}
      <Section title="Employee Hours" subtitle="Time logged by each employee across stations">
        {empRows.length === 0 ? (
          <p className="px-4 py-6 text-sm" style={{ color: '#475569' }}>No employees added yet.</p>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr style={{ borderBottom: '1px solid #1e293b' }}>
                {['Employee', 'Role', 'Status', 'Today', 'All Time', 'Top Station'].map(h => (
                  <th
                    key={h}
                    className="text-left py-3 px-4 text-xs font-medium uppercase tracking-wider"
                    style={{ color: '#475569' }}
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {empRows.map(emp => {
                const topSt = STATIONS.find(s => s.id === emp.topStId);
                return (
                  <tr key={emp.id} style={{ borderBottom: '1px solid #0a0f1e' }}>
                    <td className="px-4 py-3 font-medium" style={{ color: '#e2e8f0' }}>{emp.name}</td>
                    <td className="px-4 py-3 text-xs" style={{ color: '#64748b' }}>{emp.role}</td>
                    <td className="px-4 py-3">
                      <span
                        className="text-xs px-2 py-0.5 rounded-full"
                        style={{
                          background: emp.status === 'clocked_in' ? '#10b98115' : '#1e293b',
                          color: emp.status === 'clocked_in' ? '#34d399' : '#475569',
                        }}
                      >
                        {emp.status === 'clocked_in' ? 'Active' : 'Off'}
                      </span>
                    </td>
                    <td className="px-4 py-3 font-mono text-xs" style={{ color: '#94a3b8' }}>{fmtDuration(emp.todayMins)}</td>
                    <td className="px-4 py-3 font-mono text-xs" style={{ color: '#94a3b8' }}>{fmtDuration(emp.totalMins)}</td>
                    <td className="px-4 py-3">
                      {topSt ? (
                        <span className="flex items-center gap-1.5 text-xs">
                          <span className="w-2 h-2 rounded-full" style={{ background: topSt.color }} />
                          <span style={{ color: '#94a3b8' }}>{topSt.name}</span>
                        </span>
                      ) : <span style={{ color: '#334155' }}>--</span>}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </Section>
    </div>
  );
}

function Section({ title, subtitle, children }) {
  return (
    <div
      className="rounded-xl overflow-hidden"
      style={{ background: '#0f172a', border: '1px solid #1e293b' }}
    >
      <div className="px-4 py-3" style={{ borderBottom: '1px solid #1e293b' }}>
        <h2 className="font-semibold" style={{ color: '#f1f5f9' }}>{title}</h2>
        {subtitle && <p className="text-xs mt-0.5" style={{ color: '#475569' }}>{subtitle}</p>}
      </div>
      {children}
    </div>
  );
}
