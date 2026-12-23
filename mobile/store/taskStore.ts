import { create } from 'zustand';
import { Task, TaskPriority } from '../types';
import * as taskService from '../services/taskService';

type State = {
  tasks: Task[];
  loading: boolean;
  error: string | null;
  load: () => Promise<void>;
  add: (title: string, description: string, priority: TaskPriority, dueDate: string | null) => Promise<void>;
  clear: () => void;
  toggle: (task: Task) => Promise<void>;
  remove: (id: number) => Promise<void>;
};
export const useTaskStore = create<State>((set, get) => ({
  tasks: [], loading: false, error: null,
  load: async () => {
    set({ loading: true, error: null });
    try { set({ tasks: await taskService.getTasks(), loading: false }); }
    catch (e: any) { set({ error: e?.response?.data?.detail || 'Could not load tasks', loading: false }); }
  },
  clear: () => set({ tasks: [], error: null, loading: false }),
  add: async (title, description, priority, dueDate) => {
    const task = await taskService.createTask(title, description, priority, dueDate);
    set({ tasks: [task, ...get().tasks] });
  },
  toggle: async task => {
    const updated = await taskService.updateTask(task.id, { completed: !task.completed });
    set({ tasks: get().tasks.map(t => t.id === task.id ? updated : t) });
  },
  remove: async id => {
    await taskService.deleteTask(id);
    set({ tasks: get().tasks.filter(t => t.id !== id) });
  },
}));
