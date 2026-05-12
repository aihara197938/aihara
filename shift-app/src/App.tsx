import { useState, useEffect } from 'react';
import type { Employee, Shift, ShiftRequest, ActiveTab } from './types';
import { loadEmployees, saveEmployees, loadShifts, saveShifts, loadRequests, saveRequests } from './store';
import ScheduleTab from './components/ScheduleTab';
import EmployeesTab from './components/EmployeesTab';
import RequestsTab from './components/RequestsTab';
import { CalendarDays, Users, ClipboardList } from 'lucide-react';
import './App.css';

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('schedule');
  const [employees, setEmployees] = useState<Employee[]>(() => loadEmployees());
  const [shifts, setShifts] = useState<Shift[]>(() => loadShifts());
  const [requests, setRequests] = useState<ShiftRequest[]>(() => loadRequests());

  useEffect(() => { saveEmployees(employees); }, [employees]);
  useEffect(() => { saveShifts(shifts); }, [shifts]);
  useEffect(() => { saveRequests(requests); }, [requests]);

  function addEmployee(emp: Employee) {
    setEmployees(prev => [...prev, emp]);
  }
  function updateEmployee(emp: Employee) {
    setEmployees(prev => prev.map(e => e.id === emp.id ? emp : e));
  }
  function deleteEmployee(id: string) {
    setEmployees(prev => prev.filter(e => e.id !== id));
    setShifts(prev => prev.filter(s => s.employeeId !== id));
    setRequests(prev => prev.filter(r => r.employeeId !== id));
  }

  function addShift(shift: Shift) {
    setShifts(prev => [...prev, shift]);
  }
  function updateShift(shift: Shift) {
    setShifts(prev => prev.map(s => s.id === shift.id ? shift : s));
  }
  function deleteShift(id: string) {
    setShifts(prev => prev.filter(s => s.id !== id));
  }

  function addRequest(req: ShiftRequest) {
    setRequests(prev => [...prev, req]);
  }
  function deleteRequest(id: string) {
    setRequests(prev => prev.filter(r => r.id !== id));
  }

  const pendingRequests = requests.length;

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-brand">
          <span className="brand-icon">🥩</span>
          <div>
            <h1 className="brand-name">肉酒場 八</h1>
            <span className="brand-sub">シフト管理システム</span>
          </div>
        </div>
      </header>

      <nav className="app-nav">
        <button
          className={`nav-tab ${activeTab === 'schedule' ? 'active' : ''}`}
          onClick={() => setActiveTab('schedule')}
        >
          <CalendarDays size={18} />
          <span>シフト表</span>
        </button>
        <button
          className={`nav-tab ${activeTab === 'employees' ? 'active' : ''}`}
          onClick={() => setActiveTab('employees')}
        >
          <Users size={18} />
          <span>スタッフ</span>
        </button>
        <button
          className={`nav-tab ${activeTab === 'requests' ? 'active' : ''}`}
          onClick={() => setActiveTab('requests')}
        >
          <ClipboardList size={18} />
          <span>希望管理</span>
          {pendingRequests > 0 && <span className="badge">{pendingRequests}</span>}
        </button>
      </nav>

      <main className="app-main">
        {activeTab === 'schedule' && (
          <ScheduleTab
            employees={employees}
            shifts={shifts}
            onAddShift={addShift}
            onUpdateShift={updateShift}
            onDeleteShift={deleteShift}
          />
        )}
        {activeTab === 'employees' && (
          <EmployeesTab
            employees={employees}
            onAdd={addEmployee}
            onUpdate={updateEmployee}
            onDelete={deleteEmployee}
          />
        )}
        {activeTab === 'requests' && (
          <RequestsTab
            employees={employees}
            requests={requests}
            onAddRequest={addRequest}
            onDeleteRequest={deleteRequest}
          />
        )}
      </main>
    </div>
  );
}
