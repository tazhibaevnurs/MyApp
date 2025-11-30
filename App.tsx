import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { SafeAreaView, ScrollView, StyleSheet, Text, View, Pressable } from 'react-native';
import { AddProjectModal } from './src/components/AddProjectModal';
import { ProjectCard } from './src/components/ProjectCard';
import { useProjects } from './src/hooks/useProjects';

export default function App() {
  const { projects, addProject, addTodo, toggleTodo, removeTodo, monthlyTotalRub } = useProjects();
  const [isModalVisible, setIsModalVisible] = useState(false);

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="dark" />
      <View style={styles.container}>
        <View style={styles.header}>
          <View>
            <Text style={styles.title}>Проекты фрилансера</Text>
            <Text style={styles.subtitle}>Управляй бюджетами и задачами в одном месте</Text>
          </View>
          <Pressable style={styles.addProjectButton} onPress={() => setIsModalVisible(true)}>
            <Text style={styles.addProjectButtonText}>+ Новый проект</Text>
          </Pressable>
        </View>

        <View style={styles.summaryCard}>
          <View>
            <Text style={styles.summaryLabel}>Доход в месяц</Text>
            <Text style={styles.summaryValue}>{monthlyTotalRub.toLocaleString('ru-RU')} ₽</Text>
          </View>
          <View>
            <Text style={styles.summaryLabel}>Активных проектов</Text>
            <Text style={styles.summaryValue}>{projects.length}</Text>
          </View>
        </View>

        <ScrollView contentContainerStyle={styles.list}>
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onAddTodo={addTodo}
              onToggleTodo={toggleTodo}
              onRemoveTodo={removeTodo}
            />
          ))}
        </ScrollView>
      </View>

      <AddProjectModal isVisible={isModalVisible} onClose={() => setIsModalVisible(false)} onSubmit={addProject} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F4F6FB',
  },
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 12,
    gap: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 12,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#0F172A',
  },
  subtitle: {
    color: '#475467',
    marginTop: 4,
  },
  addProjectButton: {
    backgroundColor: '#12B76A',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 12,
  },
  addProjectButtonText: {
    color: '#fff',
    fontWeight: '600',
  },
  summaryCard: {
    backgroundColor: '#101828',
    borderRadius: 20,
    padding: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  summaryLabel: {
    color: '#98A2B3',
    fontSize: 13,
  },
  summaryValue: {
    color: '#fff',
    fontSize: 22,
    fontWeight: '700',
    marginTop: 4,
  },
  list: {
    paddingBottom: 120,
    gap: 16,
  },
});
