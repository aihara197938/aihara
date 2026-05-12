import { useState } from 'react';
import type { Employee, ShiftRequest } from '../types';
import { generateId } from '../store';
import { format } from 'date-fns';
import { ja } from 'date-fns/locale';
import { Trash2, Plus } from 'lucide-react';

interface Props {
  employees: Employee[];
  requests: ShiftRequest[];
  onAddRequest: (req: ShiftRequest) => void;
  onDeleteRequest: (id: string) => void;
}

const TYPE_LABELS = {
  available: '出勤可能',
  unavailable: '出勤不可',
  preferred: '希望シフト',
};

const TYPE_COLORS = {
  available: '#4caf50',
  unavailable: '#f44336',
  preferred: '#2196f3',
};

export default function RequestsTab({ employees, requests, onAddRequest, onDeleteRequest }: Props) {
  const [employeeId, setEmployeeId] = useState(employees[0]?.id ?? '');
  const [date, setDate] = useState(format(new Date(), 'yyyy-MM-dd'));
  const [type, setType] = useState<ShiftRequest['type']>('available');
  const [note, setNote] = useState('');
  const [error, setError] = useState('');

  function handleAdd() {
    if (!employeeId) { setError('スタッフを選択してください'); return; }
    if (!date) { setError('日付を入力してください'); return; }
    const exists = requests.find(r => r.employeeId === employeeId && r.date === date);
    if (exists) { setError('この日付にはすでにリクエストがあります'); return; }
    onAddRequest({
      id: generateId(),
      employeeId,
      date,
      type,
      note: note.trim() || undefined,
      createdAt: new Date().toISOString(),
    });
    setNote('');
    setError('');
  }

  const sortedRequests = [...requests].sort((a, b) => a.date.localeCompare(b.date));
  const groupedByEmployee = employees.map(emp => ({
    employee: emp,
    reqs: sortedRequests.filter(r => r.employeeId === emp.id),
  })).filter(g => g.reqs.length > 0);

  return (
    <div className="tab-content">
      <div className="tab-header">
        <h2>シフト希望管理</h2>
      </div>

      <div className="request-form">
        <h3>希望を追加</h3>
        {error && <p className="error">{error}</p>}
        <div className="request-form-row">
          <label>
            スタッフ
            <select value={employeeId} onChange={e => setEmployeeId(e.target.value)}>
              {employees.map(emp => <option key={emp.id} value={emp.id}>{emp.name}</option>)}
            </select>
          </label>
          <label>
            日付
            <input type="date" value={date} onChange={e => setDate(e.target.value)} />
          </label>
          <label>
            種別
            <select value={type} onChange={e => setType(e.target.value as ShiftRequest['type'])}>
              {(Object.keys(TYPE_LABELS) as Array<keyof typeof TYPE_LABELS>).map(k => (
                <option key={k} value={k}>{TYPE_LABELS[k]}</option>
              ))}
            </select>
          </label>
          <label>
            メモ
            <input value={note} onChange={e => setNote(e.target.value)} placeholder="任意" />
          </label>
          <button className="btn btn-primary" onClick={handleAdd}>
            <Plus size={16} />
            追加
          </button>
        </div>
      </div>

      <div className="request-list">
        {groupedByEmployee.length === 0 && (
          <p className="empty-msg">シフト希望がありません</p>
        )}
        {groupedByEmployee.map(({ employee, reqs }) => (
          <div key={employee.id} className="request-group">
            <div className="request-group-header" style={{ borderLeft: `4px solid ${employee.color}` }}>
              <span className="emp-name">{employee.name}</span>
              <span className="emp-role">{employee.role}</span>
            </div>
            <div className="request-items">
              {reqs.map(req => (
                <div key={req.id} className="request-item">
                  <span className="req-date">
                    {format(new Date(req.date), 'M月d日（E）', { locale: ja })}
                  </span>
                  <span
                    className="req-type"
                    style={{ background: TYPE_COLORS[req.type] + '22', color: TYPE_COLORS[req.type], border: `1px solid ${TYPE_COLORS[req.type]}` }}
                  >
                    {TYPE_LABELS[req.type]}
                  </span>
                  {req.note && <span className="req-note">{req.note}</span>}
                  <button className="icon-btn danger" onClick={() => onDeleteRequest(req.id)} title="削除">
                    <Trash2 size={14} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
