import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

// UI layer: reusable empty state card for placeholder screens and empty collections.
export default function EmptyState({ icon, title, description, actionLabel, onAction }) {
  return (
    <View style={styles.card}>
      <View style={styles.iconCircle}>
        <MaterialCommunityIcons name={icon} size={32} color="#E36F13" />
      </View>
      <Text style={styles.title}>{title}</Text>
      {description ? <Text style={styles.description}>{description}</Text> : null}
      {actionLabel ? (
        <Pressable
          accessibilityRole="button"
          onPress={onAction}
          style={({ pressed }) => [styles.actionButton, pressed && styles.pressed]}
        >
          <Text style={styles.actionLabel}>{actionLabel}</Text>
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    paddingVertical: 28,
    paddingHorizontal: 24,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#F0E0D1'
  },
  iconCircle: {
    height: 68,
    width: 68,
    borderRadius: 34,
    backgroundColor: '#FFF4E7',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16
  },
  title: {
    fontSize: 18,
    lineHeight: 24,
    fontWeight: '800',
    color: '#1F1A17',
    textAlign: 'center'
  },
  description: {
    marginTop: 8,
    fontSize: 14,
    lineHeight: 20,
    color: '#6E645C',
    textAlign: 'center'
  },
  actionButton: {
    marginTop: 18,
    backgroundColor: '#E36F13',
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderRadius: 16
  },
  actionLabel: {
    color: '#FFFFFF',
    fontWeight: '800'
  },
  pressed: {
    opacity: 0.8
  }
});