import { useState } from 'react';
import type { Employee } from '../types';
import EmployeeModal from './EmployeeModal';
import { UserPlus, Pencil, Trash2 } from 'lucide-react';

interface Props {
  employees: Employee[];
  onAdd: (emp: Employee) => void;
  onUpdate: (emp: Employee) => void;
  onDelete: (id: string) => void;
}

export default function EmployeesTab({ employees, onAdd, onUpdate, onDelete }: Props) {
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState<Employee | undefined>();

  function handleSave(emp: Employee) {
    if (editing) {
      onUpdate(emp);
    } else {
      onAdd(emp);
    }
    setShowModal(false);
    setEditing(undefined);
  }

  function handleEdit(emp: Employee) {
    setEditing(emp);
    setShowModal(true);
  }

  function handleDelete(id: string) {
    if (confirm('このスタッフを削除しますか？')) {
      onDelete(id);
    }
  }

  return (
    <div className="tab-content">
      <div className="tab-header">
        <h2>スタッフ管理</h2>
        <button className="btn btn-primary" onClick={() => { setEditing(undefined); setShowModal(true); }}>
          <UserPlus size={16} />
          スタッフ追加
        </button>
      </div>
      <div className="employee-list">
        {employees.map(emp => (
          <div key={emp.id} className="employee-card">
            <div className="emp-color-bar" style={{ background: emp.color }} />
            <div className="emp-info">
              <span className="emp-name">{emp.name}</span>
              <span className="emp-role">{emp.role}</span>
              <span className="emp-wage">¥{emp.hourlyWage.toLocaleString()}/h</span>
            </div>
            <div className="emp-actions">
              <button className="icon-btn" onClick={() => handleEdit(emp)} title="編集">
                <Pencil size={16} />
              </button>
              <button className="icon-btn danger" onClick={() => handleDelete(emp.id)} title="削除">
                <Trash2 size={16} />
              </button>
            </div>
          </div>
        ))}
      </div>
      {showModal && (
        <EmployeeModal
          employee={editing}
          onSave={handleSave}
          onClose={() => { setShowModal(false); setEditing(undefined); }}
        />
      )}
    </div>
  );
}
