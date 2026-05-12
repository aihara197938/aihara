import { useState } from 'react';
import { format, startOfMonth, endOfMonth, startOfWeek, addDays, isSameMonth, isSameDay } from 'date-fns';
import { ja } from 'date-fns/locale';
import type { Employee, Shift } from '../types';
import ShiftModal from './ShiftModal';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface Props {
  employees: Employee[];
  shifts: Shift[];
  onAddShift: (shift: Shift) => void;
  onUpdateShift: (shift: Shift) => void;
  onDeleteShift: (id: string) => void;
  currentMonth: Date;
  onPrevMonth: () => void;
  onNextMonth: () => void;
}

const WEEKDAYS = ['日', '月', '火', '水', '木', '金', '土'];

export default function MonthlyView({ employees, shifts, onAddShift, onUpdateShift, onDeleteShift, currentMonth, onPrevMonth, onNextMonth }: Props) {
  const [modalDate, setModalDate] = useState<string | null>(null);
  const [editingShift, setEditingShift] = useState<Shift | undefined>();

  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(currentMonth);
  const calStart = startOfWeek(monthStart, { weekStartsOn: 0 });

  const weeks: Date[][] = [];
  let current = calStart;
  while (current <= monthEnd || weeks.length < 5) {
    const week: Date[] = [];
    for (let i = 0; i < 7; i++) {
      week.push(current);
      current = addDays(current, 1);
    }
    weeks.push(week);
    if (current > monthEnd && weeks.length >= 4) break;
  }

  function getShiftsForDay(date: Date): Shift[] {
    const dateStr = format(date, 'yyyy-MM-dd');
    return shifts.filter(s => s.date === dateStr);
  }

  function getEmployee(id: string): Employee | undefined {
    return employees.find(e => e.id === id);
  }

  function handleSave(shift: Shift) {
    if (editingShift) onUpdateShift(shift);
    else onAddShift(shift);
    setModalDate(null);
    setEditingShift(undefined);
  }

  function handleDelete(id: string) {
    onDeleteShift(id);
    setModalDate(null);
    setEditingShift(undefined);
  }

  const today = new Date();

  return (
    <div className="monthly-view">
      <div className="calendar-nav">
        <button className="nav-btn" onClick={onPrevMonth}><ChevronLeft size={20} /></button>
        <span className="week-label">{format(currentMonth, 'yyyy年M月', { locale: ja })}</span>
        <button className="nav-btn" onClick={onNextMonth}><ChevronRight size={20} /></button>
      </div>
      <div className="monthly-grid">
        {WEEKDAYS.map(d => (
          <div key={d} className={`weekday-header ${d === '日' ? 'sunday' : d === '土' ? 'saturday' : ''}`}>{d}</div>
        ))}
        {weeks.flat().map(day => {
          const dateStr = format(day, 'yyyy-MM-dd');
          const dayShifts = getShiftsForDay(day);
          const inMonth = isSameMonth(day, currentMonth);
          const isToday = isSameDay(day, today);
          return (
            <div
              key={dateStr}
              className={`month-cell ${inMonth ? '' : 'out-of-month'} ${isToday ? 'today' : ''}`}
              onClick={() => { setEditingShift(undefined); setModalDate(dateStr); }}
            >
              <span className={`month-day-num ${isToday ? 'today-circle' : ''}`}>{format(day, 'd')}</span>
              <div className="month-shifts">
                {dayShifts.slice(0, 3).map(shift => {
                  const emp = getEmployee(shift.employeeId);
                  if (!emp) return null;
                  return (
                    <div
                      key={shift.id}
                      className="month-shift-chip"
                      style={{ background: emp.color }}
                      onClick={e => { e.stopPropagation(); setEditingShift(shift); setModalDate(dateStr); }}
                    >
                      {emp.name.split(' ')[emp.name.includes(' ') ? 1 : 0]}
                    </div>
                  );
                })}
                {dayShifts.length > 3 && (
                  <div className="month-shift-more">+{dayShifts.length - 3}</div>
                )}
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
