export interface Task {
  id: string;
  text: string;
  description?: string;
  completed: boolean;
  createdAt: number;
}
