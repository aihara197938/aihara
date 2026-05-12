import type { Employee, Shift, ShiftRequest } from './types';

const EMPLOYEES_KEY = 'hachi_employees';
const SHIFTS_KEY = 'hachi_shifts';
const REQUESTS_KEY = 'hachi_requests';

function generateId(): string {
  return Math.random().toString(36).slice(2, 10);
}

const defaultEmployees: Employee[] = [
  { id: 'emp1', name: '田中 花子', role: 'ホール', color: '#e88c8c', hourlyWage: 1050 },
  { id: 'emp2', name: '鈴木 太郎', role: 'キッチン', color: '#8cb8e8', hourlyWage: 1100 },
  { id: 'emp3', name: '佐藤 美咲', role: 'バー', color: '#8ce8a8', hourlyWage: 1050 },
  { id: 'emp4', name: '山田 健一', role: 'マネージャー', color: '#e8d08c', hourlyWage: 1300 },
];

export function loadEmployees(): Employee[] {
  try {
    const raw = localStorage.getItem(EMPLOYEES_KEY);
    return raw ? JSON.parse(raw) : defaultEmployees;
  } catch {
    return defaultEmployees;
  }
}

export function saveEmployees(employees: Employee[]): void {
  localStorage.setItem(EMPLOYEES_KEY, JSON.stringify(employees));
}

export function loadShifts(): Shift[] {
  try {
    const raw = localStorage.getItem(SHIFTS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveShifts(shifts: Shift[]): void {
  localStorage.setItem(SHIFTS_KEY, JSON.stringify(shifts));
}

export function loadRequests(): ShiftRequest[] {
  try {
    const raw = localStorage.getItem(REQUESTS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveRequests(requests: ShiftRequest[]): void {
  localStorage.setItem(REQUESTS_KEY, JSON.stringify(requests));
}

export { generateId };
