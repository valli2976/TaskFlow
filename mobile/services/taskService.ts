import { api } from './api';
import { Task, TaskPriority } from '../types';

export async function getTasks() {
  const { data } = await api.get<Task[]>('/tasks');
  return data;
}
export async function createTask(title: string, description = '', priority: TaskPriority = 'medium', due_date: string | null = null) {
  const { data } = await api.post<Task>('/tasks', { title, description, priority, due_date });
  return data;
}
export async function updateTask(id: number, changes: Partial<Pick<Task, 'title'|'description'|'priority'|'completed'|'due_date'>>) {
  const { data } = await api.patch<Task>(`/tasks/${id}`, changes);
  return data;
}
export async function deleteTask(id: number) {
  await api.delete(`/tasks/${id}`);
}
export async function getDashboard() {
  const { data } = await api.get<{total:number;completed:number;pending:number}>('/dashboard');
  return data;
}
