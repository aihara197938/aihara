import { useState } from 'react';
import type { Employee, Shift } from '../types';
import { generateId } from '../store';

const TIME_OPTIONS = [
  '09:00', '10:00', '11:00', '12:00', '13:00', '14:00',
  '15:00', '16:00', '17:00', '18:00', '19:00', '20:00',
  '21:00', '22:00', '23:00', '24:00', '25:00', '26:00',
];

interface Props {
  date: string;
  employees: Employee[];
  shift?: Shift;
  onSave: (shift: Shift) => void;
  onDelete?: (id: string) => void;
  onClose: () => void;
}

export default function ShiftModal({ date, employees, shift, onSave, onDelete, onClose }: Props) {
  const [employeeId, setEmployeeId] = useState(shift?.employeeId ?? employees[0]?.id ?? '');
  const [startTime, setStartTime] = useState(shift?.startTime ?? '17:00');
  const [endTime, setEndTime] = useState(shift?.endTime ?? '22:00');
  const [note, setNote] = useState(shift?.note ?? '');
  const [error, setError] = useState('');

  function handleSave() {
    if (!employeeId) { setError('スタッフを選択してください'); return; }
    if (startTime >= endTime) { setError('終了時刻は開始時刻より後にしてください'); return; }
    onSave({
      id: shift?.id ?? generateId(),
      employeeId,
      date,
      startTime,
      endTime,
      note: note.trim() || undefined,
    });
  }

  const displayDate = new Date(date).toLocaleDateString('ja-JP', { year: 'numeric', month: 'long', day: 'numeric', weekday: 'short' });

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <h2>{shift ? 'シフト編集' : 'シフト追加'}</h2>
        <p className="modal-date">{displayDate}</p>
        {error && <p className="error">{error}</p>}
        <label>
          スタッフ
          <select value={employeeId} onChange={e => setEmployeeId(e.target.value)}>
            {employees.map(emp => (
              <option key={emp.id} value={emp.id}>{emp.name}（{emp.role}）</option>
            ))}
          </select>
        </label>
        <div className="time-row">
          <label>
            開始
            <select value={startTime} onChange={e => setStartTime(e.target.value)}>
              {TIME_OPTIONS.map(t => <option key={t} value={t}>{t}</option>)}
            </select>
          </label>
          <span className="time-sep">〜</span>
          <label>
            終了
            <select value={endTime} onChange={e => setEndTime(e.target.value)}>
              {TIME_OPTIONS.map(t => <option key={t} value={t}>{t}</option>)}
            </select>
          </label>
        </div>
        <label>
          メモ
          <input value={note} onChange={e => setNote(e.target.value)} placeholder="任意" />
        </label>
        <div className="modal-actions">
          {shift && onDelete && (
            <button className="btn btn-danger" onClick={() => { onDelete(shift.id); }}>削除</button>
          )}
          <button className="btn btn-secondary" onClick={onClose}>キャンセル</button>
          <button className="btn btn-primary" onClick={handleSave}>保存</button>
        </div>
      </div>
    </div>
  );
}
