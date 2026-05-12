export type Role = 'ホール' | 'キッチン' | 'バー' | 'マネージャー';

export interface Employee {
  id: string;
  name: string;
  role: Role;
  color: string;
  hourlyWage: number;
}

export type ShiftTime = '10:00' | '11:00' | '12:00' | '13:00' | '17:00' | '18:00' | '22:00' | '23:00' | '24:00';

export interface Shift {
  id: string;
  employeeId: string;
  date: string; // YYYY-MM-DD
  startTime: string; // HH:MM
  endTime: string;   // HH:MM
  note?: string;
}

export interface ShiftRequest {
  id: string;
  employeeId: string;
  date: string;
  type: 'available' | 'unavailable' | 'preferred';
  note?: string;
  createdAt: string;
}

export type ViewMode = 'weekly' | 'monthly';
export type ActiveTab = 'schedule' | 'employees' | 'requests';
