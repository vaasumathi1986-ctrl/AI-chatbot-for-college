export type UserRole = 'student' | 'staff';

export type Theme = 'light' | 'dark';

export type AccentColor = 'indigo' | 'emerald' | 'rose';

export type Language = 'en' | 'ta';

export interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
  type?: 'text' | 'table' | 'action' | 'calculator';
  data?: any;
  attachments?: { name: string; type: string; url?: string }[];
}

export interface Course {
  id: string;
  name: string;
  time: string;
  room: string;
  instructor: string;
}

export interface FeeItem {
  type: string;
  amount: number;
  status: 'paid' | 'pending';
}

export interface StudentRecord {
  id: string;
  name: string;
  gpa: number;
  attendance: number;
  lastActive: string;
}
