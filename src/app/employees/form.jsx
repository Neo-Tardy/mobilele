import React, { useEffect, useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';

import FormField from '../../components/FormField';
import ScreenHeader from '../../components/ScreenHeader';
import { useAuth } from '../../context/AuthContext';
import { createEmployee, deleteEmployee, getEmployees, updateEmployee } from '../../services/employeeApi';

const roleOptions = ['Driver', 'Helper', 'Dispatcher'];
const statusOptions = ['Active', 'Inactive'];

export default function EmployeeFormScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const employeeId = Array.isArray(params.id) ? params.id[0] : params.id;
  const isEditing = Boolean(employeeId);
  const { tenantId } = useAuth();
  const [name, setName] = useState('');
  const [role, setRole] = useState('Driver');
  const [contactNumber, setContactNumber] = useState('');
  const [status, setStatus] = useState('Active');
  const [error, setError] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    let isActive = true;

    async function loadEmployee() {
      if (!isEditing) {
        return;
      }

      const employees = await getEmployees(tenantId);
      const record = employees.find((item) => item.id === employeeId);

      if (record && isActive) {
        setName(record.name || '');
        setRole(record.role || 'Driver');
        setContactNumber(record.contactNumber || '');
        setStatus(record.status || 'Active');
      }
    }

    loadEmployee();

    return () => {
      isActive = false;
    };
  }, [isEditing, tenantId, employeeId]);

  async function handleSave() {
    if (!name || !role || !contactNumber || !status) {
      setError('All employee fields are required.');
      return;
    }

    try {
      setError('');
      setIsSaving(true);

      if (isEditing) {
        await updateEmployee({
          tenantId,
          id: employeeId,
          name,
          role,
          contactNumber,
          status
        });
      } else {
        await createEmployee({
          tenantId,
          name,
          role,
          contactNumber,
          status
        });
      }

      router.replace('/employees');
    } catch (saveError) {
      setError(saveError instanceof Error ? saveError.message : 'Unable to save employee.');
    } finally {
      setIsSaving(false);
    }
  }

  function handleDelete() {
    Alert.alert('Delete employee?', 'This employee will be removed from the local mock store.', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          await deleteEmployee({ tenantId, id: employeeId });
          router.replace('/employees');
        }
      }
    ]);
  }

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
      <ScreenHeader
        title={isEditing ? 'Edit Employee' : 'Add Employee'}
        subtitle="Roster changes are captured locally for Sprint 1."
        onBack={() => router.back()}
      />

      <View style={styles.card}>
        <FormField
          label="Name"
          value={name}
          onChangeText={setName}
          placeholder="Juan Dela Cruz"
        />

        <View style={styles.optionGroup}>
          <Text style={styles.optionLabel}>Role</Text>
          <View style={styles.optionRow}>
            {roleOptions.map((option) => {
              const isSelected = role === option;

              return (
                <Pressable
                  key={option}
                  accessibilityRole="button"
                  onPress={() => setRole(option)}
                  style={({ pressed }) => [
                    styles.optionPill,
                    isSelected && styles.optionPillSelected,
                    pressed && styles.pressed
                  ]}
                >
                  <Text style={[styles.optionText, isSelected && styles.optionTextSelected]}>{option}</Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        <FormField
          label="Contact Number"
          value={contactNumber}
          onChangeText={setContactNumber}
          placeholder="09xx xxx xxxx"
          keyboardType="phone-pad"
          autoCapitalize="none"
        />

        <View style={styles.optionGroup}>
          <Text style={styles.optionLabel}>Status</Text>
          <View style={styles.optionRow}>
            {statusOptions.map((option) => {
              const isSelected = status === option;

              return (
                <Pressable
                  key={option}
                  accessibilityRole="button"
                  onPress={() => setStatus(option)}
                  style={({ pressed }) => [
                    styles.optionPill,
                    isSelected && styles.optionPillSelected,
                    pressed && styles.pressed
                  ]}
                >
                  <Text style={[styles.optionText, isSelected && styles.optionTextSelected]}>{option}</Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        {error ? <Text style={styles.errorText}>{error}</Text> : null}

        <Pressable
          accessibilityRole="button"
          onPress={handleSave}
          disabled={isSaving}
          style={({ pressed }) => [styles.saveButton, (pressed || isSaving) && styles.buttonPressed]}
        >
          <Text style={styles.saveText}>{isSaving ? 'Saving...' : 'Save Employee'}</Text>
        </Pressable>

        {isEditing ? (
          <Pressable
            accessibilityRole="button"
            onPress={handleDelete}
            style={({ pressed }) => [styles.deleteButton, pressed && styles.buttonPressed]}
          >
            <Text style={styles.deleteText}>Delete Employee</Text>
          </Pressable>
        ) : null}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#FFF7EF'
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 28,
    gap: 14
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 26,
    padding: 18,
    borderWidth: 1,
    borderColor: '#F0E0D1',
    gap: 14
  },
  optionGroup: {
    gap: 8
  },
  optionLabel: {
    fontSize: 13,
    fontWeight: '700',
    color: '#423A33'
  },
  optionRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10
  },
  optionPill: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 999,
    backgroundColor: '#FFF9F3',
    borderWidth: 1,
    borderColor: '#E5D7C9'
  },
  optionPillSelected: {
    backgroundColor: '#E36F13',
    borderColor: '#E36F13'
  },
  optionText: {
    color: '#423A33',
    fontWeight: '700'
  },
  optionTextSelected: {
    color: '#FFFFFF'
  },
  errorText: {
    color: '#B42318',
    fontSize: 13,
    fontWeight: '600'
  },
  saveButton: {
    marginTop: 4,
    height: 54,
    borderRadius: 18,
    backgroundColor: '#E36F13',
    alignItems: 'center',
    justifyContent: 'center'
  },
  saveText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '900'
  },
  deleteButton: {
    height: 54,
    borderRadius: 18,
    backgroundColor: '#FFF0EE',
    borderWidth: 1,
    borderColor: '#F7C7C1',
    alignItems: 'center',
    justifyContent: 'center'
  },
  deleteText: {
    color: '#B42318',
    fontSize: 16,
    fontWeight: '900'
  },
  pressed: {
    opacity: 0.84
  },
  buttonPressed: {
    opacity: 0.88
  }
});