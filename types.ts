
export enum Role {
  USER = 'user',
  ADMIN = 'admin',
}

export interface User {
  id: string;
  email: string;
  role: Role;
  token: string;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  completed: boolean;
  ownerId: string;
}

export type NotificationType = 'success' | 'error' | 'info';

export interface Notification {
  id: number;
  message: string;
  type: NotificationType;
}
