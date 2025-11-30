import { FC, useMemo, useState } from 'react';
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import type { Project } from '../types';

type Props = {
  isVisible: boolean;
  onClose: () => void;
  onSubmit: (payload: {
    title: string;
    client?: string;
    monthlyBudget: number;
    currency: string;
    type: Project['type'];
  }) => void;
};

const typeOptions: { label: string; value: Project['type'] }[] = [
  { label: 'Зарплата', value: 'salary' },
  { label: 'Бюджет', value: 'budget' },
];

export const AddProjectModal: FC<Props> = ({ isVisible, onClose, onSubmit }) => {
  const [title, setTitle] = useState('');
  const [client, setClient] = useState('');
  const [budget, setBudget] = useState('');
  const [currency, setCurrency] = useState('USD');
  const [type, setType] = useState<Project['type']>('salary');

  const canSubmit = useMemo(() => title.trim().length > 2 && Number(budget) > 0, [title, budget]);

  const clearForm = () => {
    setTitle('');
    setClient('');
    setBudget('');
    setCurrency('USD');
    setType('salary');
  };

  const handleSubmit = () => {
    if (!canSubmit) return;
    onSubmit({
      title,
      client,
      monthlyBudget: Number(budget),
      currency,
      type,
    });
    clearForm();
    onClose();
  };

  return (
    <Modal animationType="slide" visible={isVisible} presentationStyle="pageSheet" onRequestClose={onClose}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.container}
      >
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Новый проект</Text>
          <Pressable onPress={onClose}>
            <Text style={styles.link}>Закрыть</Text>
          </Pressable>
        </View>

        <ScrollView contentContainerStyle={styles.content}>
          <View>
            <Text style={styles.label}>Название</Text>
            <TextInput
              placeholder="Например, Лэндинг для SaaS"
              value={title}
              onChangeText={setTitle}
              style={styles.input}
            />
          </View>

          <View>
            <Text style={styles.label}>Клиент</Text>
            <TextInput placeholder="Необязательно" value={client} onChangeText={setClient} style={styles.input} />
          </View>

          <View>
            <Text style={styles.label}>Месячный бюджет</Text>
            <TextInput
              placeholder="2000"
              keyboardType="numeric"
              value={budget}
              onChangeText={setBudget}
              style={styles.input}
            />
          </View>

          <View>
            <Text style={styles.label}>Валюта</Text>
            <TextInput
              placeholder="USD"
              autoCapitalize="characters"
              value={currency}
              onChangeText={setCurrency}
              style={styles.input}
            />
          </View>

          <View>
            <Text style={styles.label}>Тип дохода</Text>
            <View style={styles.typeRow}>
              {typeOptions.map((option) => (
                <Pressable
                  key={option.value}
                  style={[styles.typeChip, type === option.value && styles.typeChipActive]}
                  onPress={() => setType(option.value)}
                >
                  <Text style={[styles.typeChipText, type === option.value && styles.typeChipTextActive]}>
                    {option.label}
                  </Text>
                </Pressable>
              ))}
            </View>
          </View>
        </ScrollView>

        <Pressable
          style={[styles.submitButton, !canSubmit && styles.submitButtonDisabled]}
          onPress={handleSubmit}
          disabled={!canSubmit}
        >
          <Text style={styles.submitText}>Сохранить</Text>
        </Pressable>
      </KeyboardAvoidingView>
    </Modal>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FB',
  },
  header: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderColor: '#E4E7EC',
    backgroundColor: '#fff',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#101828',
  },
  link: {
    color: '#1570EF',
    fontWeight: '600',
  },
  content: {
    padding: 20,
    gap: 20,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: '#344054',
    marginBottom: 6,
  },
  input: {
    borderWidth: 1,
    borderColor: '#D0D5DD',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    backgroundColor: '#fff',
  },
  typeRow: {
    flexDirection: 'row',
    gap: 12,
  },
  typeChip: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#D0D5DD',
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: 'center',
  },
  typeChipActive: {
    backgroundColor: '#EEF4FF',
    borderColor: '#B2CCFF',
  },
  typeChipText: {
    color: '#475467',
    fontWeight: '600',
  },
  typeChipTextActive: {
    color: '#1570EF',
  },
  submitButton: {
    margin: 20,
    borderRadius: 12,
    backgroundColor: '#1570EF',
    paddingVertical: 16,
    alignItems: 'center',
  },
  submitButtonDisabled: {
    backgroundColor: '#B8D4FF',
  },
  submitText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
