import { useState } from 'react';
import { startOfWeek, addWeeks, startOfMonth, addMonths } from 'date-fns';
import type { Employee, Shift } from '../types';
import WeeklyView from './WeeklyView';
import MonthlyView from './MonthlyView';
import { CalendarDays, CalendarRange } from 'lucide-react';

type ViewMode = 'weekly' | 'monthly';

interface Props {
  employees: Employee[];
  shifts: Shift[];
  onAddShift: (shift: Shift) => void;
  onUpdateShift: (shift: Shift) => void;
  onDeleteShift: (id: string) => void;
}

export default function ScheduleTab({ employees, shifts, onAddShift, onUpdateShift, onDeleteShift }: Props) {
  const [viewMode, setViewMode] = useState<ViewMode>('weekly');
  const [weekStart, setWeekStart] = useState(() => startOfWeek(new Date(), { weekStartsOn: 1 }));
  const [currentMonth, setCurrentMonth] = useState(() => startOfMonth(new Date()));

  return (
    <div className="tab-content">
      <div className="tab-header">
        <h2>シフト表</h2>
        <div className="view-toggle">
          <button
            className={`toggle-btn ${viewMode === 'weekly' ? 'active' : ''}`}
            onClick={() => setViewMode('weekly')}
          >
            <CalendarDays size={16} />
            週表示
          </button>
          <button
            className={`toggle-btn ${viewMode === 'monthly' ? 'active' : ''}`}
            onClick={() => setViewMode('monthly')}
          >
            <CalendarRange size={16} />
            月表示
          </button>
        </div>
      </div>
      {viewMode === 'weekly' ? (
        <WeeklyView
          employees={employees}
          shifts={shifts}
          onAddShift={onAddShift}
          onUpdateShift={onUpdateShift}
          onDeleteShift={onDeleteShift}
          weekStart={weekStart}
          onPrevWeek={() => setWeekStart(w => addWeeks(w, -1))}
          onNextWeek={() => setWeekStart(w => addWeeks(w, 1))}
        />
      ) : (
        <MonthlyView
          employees={employees}
          shifts={shifts}
          onAddShift={onAddShift}
          onUpdateShift={onUpdateShift}
          onDeleteShift={onDeleteShift}
          currentMonth={currentMonth}
          onPrevMonth={() => setCurrentMonth(m => addMonths(m, -1))}
          onNextMonth={() => setCurrentMonth(m => addMonths(m, 1))}
        />
      )}
    </div>
  );
}
