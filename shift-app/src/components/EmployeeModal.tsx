import { useState } from 'react';
import type { Employee, Role } from '../types';
import { generateId } from '../store';

const ROLES: Role[] = ['ホール', 'キッチン', 'バー', 'マネージャー'];
const COLORS = [
  '#e88c8c', '#8cb8e8', '#8ce8a8', '#e8d08c',
  '#c88ce8', '#e8a88c', '#8ce8e0', '#e88cc8',
];

interface Props {
  employee?: Employee;
  onSave: (emp: Employee) => void;
  onClose: () => void;
}

export default function EmployeeModal({ employee, onSave, onClose }: Props) {
  const [name, setName] = useState(employee?.name ?? '');
  const [role, setRole] = useState<Role>(employee?.role ?? 'ホール');
  const [color, setColor] = useState(employee?.color ?? COLORS[0]);
  const [hourlyWage, setHourlyWage] = useState(employee?.hourlyWage ?? 1050);
  const [error, setError] = useState('');

  function handleSave() {
    if (!name.trim()) {
      setError('名前を入力してください');
      return;
    }
    onSave({
      id: employee?.id ?? generateId(),
      name: name.trim(),
      role,
      color,
      hourlyWage,
    });
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <h2>{employee ? 'スタッフ編集' : 'スタッフ追加'}</h2>
        {error && <p className="error">{error}</p>}
        <label>
          名前
          <input value={name} onChange={e => setName(e.target.value)} placeholder="例：田中 花子" />
        </label>
        <label>
          役割
          <select value={role} onChange={e => setRole(e.target.value as Role)}>
            {ROLES.map(r => <option key={r} value={r}>{r}</option>)}
          </select>
        </label>
        <label>
          時給（円）
          <input
            type="number"
            value={hourlyWage}
            onChange={e => setHourlyWage(Number(e.target.value))}
            min={900}
            step={50}
          />
        </label>
        <div className="color-picker">
          <span>カラー</span>
          <div className="color-options">
            {COLORS.map(c => (
              <button
                key={c}
                className={`color-dot ${c === color ? 'selected' : ''}`}
                style={{ background: c }}
                onClick={() => setColor(c)}
              />
            ))}
          </div>
        </div>
        <div className="modal-actions">
          <button className="btn btn-secondary" onClick={onClose}>キャンセル</button>
          <button className="btn btn-primary" onClick={handleSave}>保存</button>
        </div>
      </div>
    </div>
  );
}
