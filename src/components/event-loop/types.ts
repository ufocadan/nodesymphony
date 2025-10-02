export type TaskType = 'setTimeout' | 'Promise' | 'async/await';

export type TaskStatus = 'pending' | 'stack' | 'api' | 'micro' | 'macro' | 'done';

export interface Task {
  id: number;
  type: TaskType;
  label: string;
  status: TaskStatus;
  code: string;
  duration?: number;
}
