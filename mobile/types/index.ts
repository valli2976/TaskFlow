export type TaskPriority = 'low' | 'medium' | 'high';
export interface Task {
  id: number;
  title: string;
  description: string;
  priority: TaskPriority;
  completed: boolean;
  due_date: string | null;
  created_at: string;
}
export interface User { id: number; email: string; full_name: string; }
