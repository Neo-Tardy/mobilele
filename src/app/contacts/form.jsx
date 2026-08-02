import React, { useEffect, useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';

import FormField from '../../components/FormField';
import ScreenHeader from '../../components/ScreenHeader';
import { useAuth } from '../../context/AuthContext';
import { createContact, deleteContact, getContacts, updateContact } from '../../services/contactsApi';

const roleOptions = ['Client', 'Supplier', 'Partner'];

export default function ContactFormScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const contactId = Array.isArray(params.id) ? params.id[0] : params.id;
  const isEditing = Boolean(contactId);
  const { tenantId } = useAuth();
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [role, setRole] = useState('Client');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    let isActive = true;

    async function loadContact() {
      if (!isEditing) {
        return;
      }

      const contacts = await getContacts(tenantId);
      const record = contacts.find((item) => item.id === contactId);

      if (record && isActive) {
        setName(record.name || '');
        setCompany(record.company || '');
        setRole(record.role || 'Client');
        setPhone(record.phone || '');
        setEmail(record.email || '');
      }
    }

    loadContact();

    return () => {
      isActive = false;
    };
  }, [isEditing, tenantId, contactId]);

  async function handleSave() {
    if (!name || !company || !role || !phone || !email) {
      setError('All contact fields are required.');
      return;
    }

    try {
      setError('');
      setIsSaving(true);

      if (isEditing) {
        await updateContact({
          tenantId,
          id: contactId,
          name,
          company,
          role,
          phone,
          email
        });
      } else {
        await createContact({
          tenantId,
          name,
          company,
          role,
          phone,
          email
        });
      }

      router.replace('/contacts');
    } catch (saveError) {
      setError(saveError instanceof Error ? saveError.message : 'Unable to save contact.');
    } finally {
      setIsSaving(false);
    }
  }

  function handleDelete() {
    Alert.alert('Delete contact?', 'This business contact will be removed from the local mock store.', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          await deleteContact({ tenantId, id: contactId });
          router.replace('/contacts');
        }
      }
    ]);
  }

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
      <ScreenHeader
        title={isEditing ? 'Edit Contact' : 'Add Contact'}
        subtitle="Contacts are local mock records until the backend arrives."
        onBack={() => router.back()}
      />

      <View style={styles.card}>
        <FormField
          label="Name"
          value={name}
          onChangeText={setName}
          placeholder="Maria Santos"
        />

        <FormField
          label="Company"
          value={company}
          onChangeText={setCompany}
          placeholder="Northlink Trading"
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
          label="Phone"
          value={phone}
          onChangeText={setPhone}
          placeholder="09xx xxx xxxx"
          keyboardType="phone-pad"
          autoCapitalize="none"
        />

        <FormField
          label="Email"
          value={email}
          onChangeText={setEmail}
          placeholder="contact@company.com"
          keyboardType="email-address"
          autoCapitalize="none"
          autoComplete="email"
          textContentType="emailAddress"
        />

        {error ? <Text style={styles.errorText}>{error}</Text> : null}

        <Pressable
          accessibilityRole="button"
          onPress={handleSave}
          disabled={isSaving}
          style={({ pressed }) => [styles.saveButton, (pressed || isSaving) && styles.buttonPressed]}
        >
          <Text style={styles.saveText}>{isSaving ? 'Saving...' : 'Save Contact'}</Text>
        </Pressable>

        {isEditing ? (
          <Pressable
            accessibilityRole="button"
            onPress={handleDelete}
            style={({ pressed }) => [styles.deleteButton, pressed && styles.buttonPressed]}
          >
            <Text style={styles.deleteText}>Delete Contact</Text>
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