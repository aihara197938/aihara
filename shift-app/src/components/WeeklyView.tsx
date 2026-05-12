import { useState } from 'react';
import { format, addDays, isSameDay } from 'date-fns';
import { ja } from 'date-fns/locale';
import type { Employee, Shift } from '../types';
import ShiftModal from './ShiftModal';
import { ChevronLeft, ChevronRight, Plus } from 'lucide-react';

interface Props {
  employees: Employee[];
  shifts: Shift[];
  onAddShift: (shift: Shift) => void;
  onUpdateShift: (shift: Shift) => void;
  onDeleteShift: (id: string) => void;
  weekStart: Date;
  onPrevWeek: () => void;
  onNextWeek: () => void;
}

export default function WeeklyView({ employees, shifts, onAddShift, onUpdateShift, onDeleteShift, weekStart, onPrevWeek, onNextWeek }: Props) {
  const [modalDate, setModalDate] = useState<string | null>(null);
  const [editingShift, setEditingShift] = useState<Shift | undefined>();

  const days = Array.from({ length: 7 }, (_, i) => addDays(weekStart, i));

  function getShiftsForDay(date: Date): Shift[] {
    const dateStr = format(date, 'yyyy-MM-dd');
    return shifts.filter(s => s.date === dateStr);
  }

  function getEmployee(id: string): Employee | undefined {
    return employees.find(e => e.id === id);
  }

  function handleCellClick(dateStr: string) {
    setEditingShift(undefined);
    setModalDate(dateStr);
  }

  function handleShiftClick(shift: Shift, e: React.MouseEvent) {
    e.stopPropagation();
    setEditingShift(shift);
    setModalDate(shift.date);
  }

  function handleSave(shift: Shift) {
    if (editingShift) {
      onUpdateShift(shift);
    } else {
      onAddShift(shift);
    }
    setModalDate(null);
    setEditingShift(undefined);
  }

  function handleDelete(id: string) {
    onDeleteShift(id);
    setModalDate(null);
    setEditingShift(undefined);
  }

  const weekLabel = `${format(weekStart, 'yyyy年M月d日', { locale: ja })} 〜 ${format(addDays(weekStart, 6), 'M月d日', { locale: ja })}`;
  const today = new Date();

  return (
    <div className="weekly-view">
      <div className="calendar-nav">
        <button className="nav-btn" onClick={onPrevWeek}><ChevronLeft size={20} /></button>
        <span className="week-label">{weekLabel}</span>
        <button className="nav-btn" onClick={onNextWeek}><ChevronRight size={20} /></button>
      </div>
      <div className="weekly-grid">
        {days.map(day => {
          const dateStr = format(day, 'yyyy-MM-dd');
          const dayShifts = getShiftsForDay(day);
          const isToday = isSameDay(day, today);
          return (
            <div
              key={dateStr}
              className={`day-column ${isToday ? 'today' : ''}`}
              onClick={() => handleCellClick(dateStr)}
            >
              <div className="day-header">
                <span className="day-name">{format(day, 'E', { locale: ja })}</span>
                <span className={`day-number ${isToday ? 'today-circle' : ''}`}>{format(day, 'd')}</span>
              </div>
              <div className="shift-list">
                {dayShifts.map(shift => {
                  const emp = getEmployee(shift.employeeId);
                  if (!emp) return null;
                  return (
                    <div
                      key={shift.id}
                      className="shift-chip"
                      style={{ borderLeft: `4px solid ${emp.color}`, background: emp.color + '33' }}
                      onClick={e => handleShiftClick(shift, e)}
                    >
                      <span className="shift-emp">{emp.name}</span>
                      <span className="shift-time">{shift.startTime}〜{shift.endTime}</span>
                      <span className="shift-role">{emp.role}</span>
                    </div>
                  );
                })}
                <button className="add-shift-btn" onClick={e => { e.stopPropagation(); handleCellClick(dateStr); }}>
                  <Plus size={14} />
                </button>
              </div>
            </div>
          );
        })}
      </div>
      {modalDate && (
        <ShiftModal
          date={modalDate}
          employees={employees}
          shift={editingShift}
          onSave={handleSave}
          onDelete={handleDelete}
          onClose={() => { setModalDate(null); setEditingShift(undefined); }}
        />
      )}
    </div>
  );
}
