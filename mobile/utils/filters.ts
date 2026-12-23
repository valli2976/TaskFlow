import { Task } from '../types';

export const FILTERS = ['all', 'pending', 'done', 'high'] as const;
export type TaskFilter = (typeof FILTERS)[number];

export function filterTasks(tasks: Task[], query: string, filter: TaskFilter) {
  return tasks.filter(task =>
    task.title.toLowerCase().includes(query.trim().toLowerCase()) &&
    (filter === 'all' ||
      (filter === 'pending' && !task.completed) ||
      (filter === 'done' && task.completed) ||
      (filter === 'high' && task.priority === 'high'))
  );
}
