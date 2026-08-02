import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Alert, FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';

import EmptyState from '../../components/EmptyState';
import ScreenHeader from '../../components/ScreenHeader';
import { useAuth } from '../../context/AuthContext';
import { deleteEmployee, getEmployees } from '../../services/employeeApi';

export default function EmployeeListScreen() {
  const router = useRouter();
  const { tenantId } = useAuth();
  const [employees, setEmployees] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isActive = true;

    async function loadEmployees() {
      try {
        setIsLoading(true);
        const items = await getEmployees(tenantId);

        if (isActive) {
          setEmployees(items);
        }
      } finally {
        if (isActive) {
          setIsLoading(false);
        }
      }
    }

    loadEmployees();

    return () => {
      isActive = false;
    };
  }, [tenantId]);

  function openForm(id) {
    if (id) {
      router.push({ pathname: '/employees/form', params: { id } });
      return;
    }

    router.push('/employees/form');
  }

  function confirmDelete(item) {
    Alert.alert('Delete employee?', 'This record will be removed from the local mock store.', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          await deleteEmployee({ tenantId, id: item.id });
          const refreshed = await getEmployees(tenantId);
          setEmployees(refreshed);
        }
      }
    ]);
  }

  return (
    <View style={styles.screen}>
      <View style={styles.content}>
        <ScreenHeader
          title="Employees"
          subtitle="Drivers and helpers are scoped per tenant in Sprint 1."
          onBack={() => router.back()}
        />

        {isLoading ? (
          <View style={styles.loadingState}>
            <ActivityIndicator size="large" color="#E36F13" />
          </View>
        ) : employees.length === 0 ? (
          <EmptyState
            icon="account-group-outline"
            title="No employees yet"
            description="Add the first employee to begin building the roster."
            actionLabel="Add Employee"
            onAction={() => openForm()}
          />
        ) : (
          <FlatList
            data={employees}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
            renderItem={({ item }) => (
              <View style={styles.rowWrap}>
                <Pressable
                  accessibilityRole="button"
                  onPress={() => openForm(item.id)}
                  style={({ pressed }) => [styles.itemCard, pressed && styles.pressed]}
                >
                  <View style={styles.itemTopRow}>
                    <View style={styles.itemTextBlock}>
                      <Text style={styles.itemTitle}>{item.name}</Text>
                      <Text style={styles.itemSubtitle}>{item.role}</Text>
                    </View>
                    <View style={styles.statusPill}>
                      <Text style={styles.statusText}>{item.status}</Text>
                    </View>
                  </View>

                  <View style={styles.metaRow}>
                    <View style={styles.metaBadge}>
                      <MaterialCommunityIcons name="phone-outline" size={15} color="#A24E0A" />
                      <Text style={styles.metaBadgeText}>{item.contactNumber}</Text>
                    </View>
                  </View>
                </Pressable>

                <Pressable
                  accessibilityRole="button"
                  onPress={() => confirmDelete(item)}
                  style={({ pressed }) => [styles.deleteButton, pressed && styles.pressed]}
                >
                  <MaterialCommunityIcons name="trash-can-outline" size={20} color="#B42318" />
                </Pressable>
              </View>
            )}
          />
        )}
      </View>

      <Pressable
        accessibilityRole="button"
        onPress={() => openForm()}
        style={({ pressed }) => [styles.fab, pressed && styles.fabPressed]}
      >
        <MaterialCommunityIcons name="plus" size={24} color="#FFFFFF" />
        <Text style={styles.fabText}>Add Employee</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#FFF7EF'
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 112
  },
  loadingState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center'
  },
  listContent: {
    gap: 12,
    paddingBottom: 12
  },
  rowWrap: {
    flexDirection: 'row',
    alignItems: 'stretch',
    gap: 10
  },
  itemCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 22,
    padding: 16,
    borderWidth: 1,
    borderColor: '#F0E0D1'
  },
  itemTopRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 12,
    marginBottom: 14
  },
  itemTextBlock: {
    flex: 1
  },
  itemTitle: {
    fontSize: 18,
    lineHeight: 24,
    fontWeight: '900',
    color: '#1F1A17'
  },
  itemSubtitle: {
    marginTop: 4,
    fontSize: 13,
    color: '#6E645C',
    fontWeight: '600'
  },
  statusPill: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: '#FFF4E7',
    borderWidth: 1,
    borderColor: '#F2D6B7'
  },
  statusText: {
    color: '#A24E0A',
    fontSize: 12,
    fontWeight: '800'
  },
  metaRow: {
    flexDirection: 'row',
    gap: 10
  },
  metaBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#FFF9F3',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 999
  },
  metaBadgeText: {
    color: '#423A33',
    fontWeight: '700',
    fontSize: 12
  },
  deleteButton: {
    width: 48,
    borderRadius: 18,
    backgroundColor: '#FFF0EE',
    borderWidth: 1,
    borderColor: '#F7C7C1',
    alignItems: 'center',
    justifyContent: 'center'
  },
  fab: {
    position: 'absolute',
    right: 20,
    bottom: 24,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 18,
    height: 56,
    borderRadius: 18,
    backgroundColor: '#E36F13',
    shadowColor: '#000',
    shadowOpacity: 0.18,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 8 },
    elevation: 4
  },
  fabText: {
    color: '#FFFFFF',
    fontWeight: '900'
  },
  pressed: {
    opacity: 0.84
  },
  fabPressed: {
    opacity: 0.92,
    transform: [{ scale: 0.99 }]
  }
});