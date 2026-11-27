export type Priority = 'low' | 'medium' | 'high';

export interface Task {
  id: number;
  title: string;
  priority: Priority;
  done: boolean;
}

export type TaskFilter = 'all' | 'open' | 'done';
