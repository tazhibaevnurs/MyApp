import { FC, useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import type { Project, TodoItem } from '../types';
import { convertToRub } from '../utils/currency';

type Props = {
  project: Project;
  onAddTodo: (projectId: string, text: string) => void;
  onToggleTodo: (projectId: string, todoId: string) => void;
  onRemoveTodo: (projectId: string, todoId: string) => void;
};

const TodoRow: FC<{
  item: TodoItem;
  onToggle: () => void;
  onRemove: () => void;
}> = ({ item, onToggle, onRemove }) => (
  <View style={styles.todoRow}>
    <Pressable style={styles.checkbox} onPress={onToggle}>
      <View style={[styles.checkboxIndicator, item.done && styles.checkboxChecked]} />
    </Pressable>
    <Text style={[styles.todoText, item.done && styles.todoDone]}>{item.text}</Text>
    <Pressable onPress={onRemove} accessibilityRole="button">
      <Text style={styles.removeText}>Удалить</Text>
    </Pressable>
  </View>
);

export const ProjectCard: FC<Props> = ({ project, onAddTodo, onToggleTodo, onRemoveTodo }) => {
  const [todoInput, setTodoInput] = useState('');
  const approxRub = convertToRub(project.monthlyBudget, project.currency);

  const handleAddTodo = () => {
    if (!todoInput.trim()) return;
    onAddTodo(project.id, todoInput);
    setTodoInput('');
  };

  return (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <View>
          <Text style={styles.title}>{project.title}</Text>
          {project.client ? <Text style={styles.client}>{project.client}</Text> : null}
        </View>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{project.type === 'salary' ? 'Зарплата' : 'Бюджет'}</Text>
        </View>
      </View>

      <View>
        <Text style={styles.amount}>
          {project.monthlyBudget.toLocaleString('ru-RU')} {project.currency}
        </Text>
        <Text style={styles.amountSub}>≈ {approxRub.toLocaleString('ru-RU')} ₽</Text>
      </View>

      <View style={styles.divider} />

      <Text style={styles.sectionTitle}>To do</Text>

      <View style={styles.inputRow}>
        <TextInput
          value={todoInput}
          placeholder="Новая задача"
          style={styles.input}
          onChangeText={setTodoInput}
          onSubmitEditing={handleAddTodo}
          returnKeyType="done"
        />
        <Pressable style={styles.addButton} onPress={handleAddTodo}>
          <Text style={styles.addButtonText}>Добавить</Text>
        </Pressable>
      </View>

      {project.todos.length === 0 ? (
        <Text style={styles.emptyText}>Пока задач нет</Text>
      ) : (
        project.todos.map((todo) => (
          <TodoRow
            key={todo.id}
            item={todo}
            onToggle={() => onToggleTodo(project.id, todo.id)}
            onRemove={() => onRemoveTodo(project.id, todo.id)}
          />
        ))
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    gap: 12,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 5 },
    elevation: 3,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: '#101828',
  },
  client: {
    fontSize: 14,
    color: '#475467',
  },
  badge: {
    backgroundColor: '#EEF4FF',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 100,
  },
  badgeText: {
    fontSize: 12,
    color: '#444CE7',
    fontWeight: '600',
  },
  amount: {
    fontSize: 24,
    fontWeight: '700',
    color: '#0F172A',
  },
  amountSub: {
    fontSize: 13,
    color: '#475467',
    marginTop: 2,
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: '#E4E7EC',
    marginVertical: 4,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#101828',
  },
  inputRow: {
    flexDirection: 'row',
    gap: 8,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#D0D5DD',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
  },
  addButton: {
    backgroundColor: '#1570EF',
    borderRadius: 10,
    paddingHorizontal: 16,
    justifyContent: 'center',
  },
  addButtonText: {
    color: '#fff',
    fontWeight: '600',
  },
  todoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 6,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#D0D5DD',
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxIndicator: {
    width: 12,
    height: 12,
    borderRadius: 4,
    backgroundColor: 'transparent',
  },
  checkboxChecked: {
    backgroundColor: '#12B76A',
  },
  todoText: {
    flex: 1,
    fontSize: 14,
    color: '#101828',
  },
  todoDone: {
    textDecorationLine: 'line-through',
    color: '#98A2B3',
  },
  removeText: {
    color: '#F04438',
    fontSize: 12,
  },
  emptyText: {
    fontSize: 13,
    color: '#98A2B3',
  },
});
