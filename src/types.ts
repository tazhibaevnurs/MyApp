export type TodoItem = {
  id: string;
  text: string;
  done: boolean;
};

export type Project = {
  id: string;
  title: string;
  client?: string;
  monthlyBudget: number;
  currency: string;
  type: 'salary' | 'budget';
  todos: TodoItem[];
};
