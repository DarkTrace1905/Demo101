import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

export const STATIONS = [
  {
    id: 's1', label: '01', name: 'Substation 1',
    description: 'Receive and inspect incoming materials',
    color: '#3b82f6',
  },
  {
    id: 's2', label: '02', name: 'Substation 2',
    description: 'Cutting, forming, and processing materials',
    color: '#f59e0b',
  },
  {
    id: 's3', label: '03', name: 'Assembly',
    description: 'Component assembly and sub-assembly',
    color: '#8b5cf6',
  },
  {
    id: 's4', label: '04', name: 'Software Checkout',
    description: 'Software validation and system verification',
    color: '#06b6d4',
  },
  {
    id: 's5', label: '05', name: 'Quality Control',
    description: 'Inspection, testing, and validation',
    color: '#ef4444',
  },
  {
    id: 's6', label: '06', name: 'Quality Issues',
    description: 'Rework and resolution of identified defects',
    color: '#f97316',
  },
  {
    id: 's7', label: '07', name: 'Packaging & Dispatch',
    description: 'Final packaging and shipping preparation',
    color: '#10b981',
  },
];

function load(key, def) {
  try { return JSON.parse(localStorage.getItem(key)) ?? def; } catch { return def; }
}

const ERPContext = createContext(null);

export function ERPProvider({ children }) {
  const [units, setUnits] = useState(() => load('erp_units', []));
  const [employees, setEmployees] = useState(() => load('erp_employees', []));
  const [now, setNow] = useState(() => new Date());

  // Live clock — drives all duration timers
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => { localStorage.setItem('erp_units', JSON.stringify(units)); }, [units]);
  useEffect(() => { localStorage.setItem('erp_employees', JSON.stringify(employees)); }, [employees]);

  const addUnit = useCallback(({ unitNumber, productType, priority = 'normal', notes = '' }) => {
    const ts = new Date().toISOString();
    setUnits(prev => [...prev, {
      id: `u${Date.now()}`,
      unitNumber, productType, priority, notes,
      status: 'in_progress',
      currentStation: 's1',
      stationHistory: [{ stationId: 's1', arrivedAt: ts, departedAt: null, duration: null }],
      createdAt: ts,
      completedAt: null,
    }]);
  }, []);

  const moveUnit = useCallback((unitId, toStationId) => {
    const ts = new Date().toISOString();
    setUnits(prev => prev.map(u => {
      if (u.id !== unitId) return u;

      // Close the current station record
      const history = u.stationHistory.map((r, i) => {
        if (i !== u.stationHistory.length - 1 || r.departedAt) return r;
        const dur = (new Date(ts) - new Date(r.arrivedAt)) / 60000;
        return { ...r, departedAt: ts, duration: Math.round(dur * 100) / 100 };
      });

      if (toStationId === 'completed') {
        return { ...u, status: 'completed', currentStation: null, stationHistory: history, completedAt: ts };
      }

      const st = STATIONS.find(s => s.id === toStationId);
      return {
        ...u,
        currentStation: toStationId,
        stationHistory: [...history, {
          stationId: toStationId,
          stationName: st?.name,
          arrivedAt: ts,
          departedAt: null,
          duration: null,
        }],
      };
    }));
  }, []);

  const deleteUnit = useCallback((id) => setUnits(prev => prev.filter(u => u.id !== id)), []);

  const clearAll = useCallback(() => {
    setUnits([]);
    setEmployees([]);
  }, []);

  const addEmployee = useCallback(({ name, employeeId, role = 'Operator' }) => {
    setEmployees(prev => [...prev, {
      id: `e${Date.now()}`,
      name, employeeId, role,
      status: 'clocked_out',
      currentStation: null,
      timeRecords: [],
    }]);
  }, []);

  const clockIn = useCallback((empId, stationId) => {
    const st = STATIONS.find(s => s.id === stationId);
    setEmployees(prev => prev.map(e => {
      if (e.id !== empId || e.status === 'clocked_in') return e;
      return {
        ...e,
        status: 'clocked_in',
        currentStation: stationId,
        timeRecords: [...e.timeRecords, {
          id: `tr${Date.now()}`,
          clockIn: new Date().toISOString(),
          clockOut: null,
          stationId,
          stationName: st?.name ?? '',
          duration: null,
        }],
      };
    }));
  }, []);

  const clockOut = useCallback((empId) => {
    const ts = new Date().toISOString();
    setEmployees(prev => prev.map(e => {
      if (e.id !== empId || e.status === 'clocked_out') return e;
      const records = e.timeRecords.map((r, i) => {
        if (i !== e.timeRecords.length - 1 || r.clockOut) return r;
        const dur = (new Date(ts) - new Date(r.clockIn)) / 60000;
        return { ...r, clockOut: ts, duration: Math.round(dur * 100) / 100 };
      });
      return { ...e, status: 'clocked_out', currentStation: null, timeRecords: records };
    }));
  }, []);

  const deleteEmployee = useCallback((id) => setEmployees(prev => prev.filter(e => e.id !== id)), []);

  return (
    <ERPContext.Provider value={{
      STATIONS, units, employees, now,
      addUnit, moveUnit, deleteUnit, clearAll,
      addEmployee, clockIn, clockOut, deleteEmployee,
    }}>
      {children}
    </ERPContext.Provider>
  );
}

export function useERP() {
  const ctx = useContext(ERPContext);
  if (!ctx) throw new Error('useERP must be inside ERPProvider');
  return ctx;
}
