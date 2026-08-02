import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Alert, FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';

import EmptyState from '../../components/EmptyState';
import ScreenHeader from '../../components/ScreenHeader';
import { useAuth } from '../../context/AuthContext';
import { deleteContact, getContacts } from '../../services/contactsApi';

export default function ContactsListScreen() {
  const router = useRouter();
  const { tenantId } = useAuth();
  const [contacts, setContacts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isActive = true;

    async function loadContacts() {
      try {
        setIsLoading(true);
        const items = await getContacts(tenantId);

        if (isActive) {
          setContacts(items);
        }
      } finally {
        if (isActive) {
          setIsLoading(false);
        }
      }
    }

    loadContacts();

    return () => {
      isActive = false;
    };
  }, [tenantId]);

  function openForm(id) {
    if (id) {
      router.push({ pathname: '/contacts/form', params: { id } });
      return;
    }

    router.push('/contacts/form');
  }

  function confirmDelete(item) {
    Alert.alert('Delete contact?', 'This record will be removed from the local mock store.', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          await deleteContact({ tenantId, id: item.id });
          const refreshed = await getContacts(tenantId);
          setContacts(refreshed);
        }
      }
    ]);
  }

  return (
    <View style={styles.screen}>
      <View style={styles.content}>
        <ScreenHeader
          title="Contacts"
          subtitle="Clients and suppliers are also tenant-scoped mock records."
          onBack={() => router.back()}
        />

        {isLoading ? (
          <View style={styles.loadingState}>
            <ActivityIndicator size="large" color="#E36F13" />
          </View>
        ) : contacts.length === 0 ? (
          <EmptyState
            icon="card-account-details-outline"
            title="No contacts yet"
            description="Add the first business contact to start the address book."
            actionLabel="Add Contact"
            onAction={() => openForm()}
          />
        ) : (
          <FlatList
            data={contacts}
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
                      <Text style={styles.itemSubtitle}>{item.company}</Text>
                    </View>
                    <View style={styles.rolePill}>
                      <Text style={styles.roleText}>{item.role}</Text>
                    </View>
                  </View>

                  <View style={styles.metaWrap}>
                    <View style={styles.metaBadge}>
                      <MaterialCommunityIcons name="phone-outline" size={15} color="#A24E0A" />
                      <Text style={styles.metaBadgeText}>{item.phone}</Text>
                    </View>
                    <View style={styles.metaBadge}>
                      <MaterialCommunityIcons name="email-outline" size={15} color="#A24E0A" />
                      <Text style={styles.metaBadgeText}>{item.email}</Text>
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
        <Text style={styles.fabText}>Add Contact</Text>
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
  rolePill: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: '#FFF4E7',
    borderWidth: 1,
    borderColor: '#F2D6B7'
  },
  roleText: {
    color: '#A24E0A',
    fontSize: 12,
    fontWeight: '800'
  },
  metaWrap: {
    flexDirection: 'row',
    gap: 10,
    flexWrap: 'wrap'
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