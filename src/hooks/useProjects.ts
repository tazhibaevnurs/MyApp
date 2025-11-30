import { useMemo, useState } from 'react';
import { convertToRub } from '../utils/currency';
import type { Project } from '../types';

type NewProjectInput = {
  title: string;
  client?: string;
  monthlyBudget: number;
  currency?: string;
  type: Project['type'];
};

const generateId = () => `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;

const initialProjects: Project[] = [
  {
    id: generateId(),
    title: 'UI дизайн для fintech стартапа',
    client: 'Finera',
    monthlyBudget: 2200,
    currency: 'USD',
    type: 'salary',
    todos: [
      { id: generateId(), text: 'Вынести концепцию мобильного онбординга', done: false },
      { id: generateId(), text: 'Согласовать шрифтовую пару', done: true },
    ],
  },
  {
    id: generateId(),
    title: 'Поддержка маркетплейса мебели',
    client: 'LoftMart',
    monthlyBudget: 1500,
    currency: 'EUR',
    type: 'budget',
    todos: [
      { id: generateId(), text: 'Добавить трекинг рекламных каналов', done: false },
      { id: generateId(), text: 'Обновить карточку товара', done: false },
    ],
  },
];

export const useProjects = () => {
  const [projects, setProjects] = useState<Project[]>(initialProjects);

  const addProject = (input: NewProjectInput) => {
    const project: Project = {
      id: generateId(),
      title: input.title.trim(),
      client: input.client?.trim() || undefined,
      monthlyBudget: input.monthlyBudget,
      currency: input.currency?.trim().toUpperCase() || 'USD',
      type: input.type,
      todos: [],
    };
    setProjects((prev) => [project, ...prev]);
  };

  const addTodo = (projectId: string, text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    setProjects((prev) =>
      prev.map((project) =>
        project.id === projectId
          ? {
              ...project,
              todos: [{ id: generateId(), text: trimmed, done: false }, ...project.todos],
            }
          : project,
      ),
    );
  };

  const toggleTodo = (projectId: string, todoId: string) => {
    setProjects((prev) =>
      prev.map((project) =>
        project.id === projectId
          ? {
              ...project,
              todos: project.todos.map((todo) =>
                todo.id === todoId ? { ...todo, done: !todo.done } : todo,
              ),
            }
          : project,
      ),
    );
  };

  const removeTodo = (projectId: string, todoId: string) => {
    setProjects((prev) =>
      prev.map((project) =>
        project.id === projectId
          ? { ...project, todos: project.todos.filter((todo) => todo.id !== todoId) }
          : project,
      ),
    );
  };

  const monthlyTotalRub = useMemo(
    () => projects.reduce((acc, project) => acc + convertToRub(project.monthlyBudget, project.currency), 0),
    [projects],
  );

  return {
    projects,
    addProject,
    addTodo,
    toggleTodo,
    removeTodo,
    monthlyTotalRub,
  };
};
