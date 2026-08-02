import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

function getInitials(name) {
  const segments = String(name || '')
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2);

  if (!segments.length) {
    return 'TT';
  }

  return segments.map((segment) => segment[0].toUpperCase()).join('');
}

// UI layer: reusable header for signed-in screens that need greeting text plus quick actions.
export default function LoggedInHeader({
  eyebrow,
  title,
  subtitle,
  userName,
  onBellPress,
  onAvatarPress,
  showBell = true,
  showAvatar = true
}) {
  const initials = getInitials(userName || title);

  return (
    <View style={styles.container}>
      <View style={styles.textBlock}>
        {eyebrow ? <Text style={styles.eyebrow}>{eyebrow}</Text> : null}
        <Text style={styles.title}>{title}</Text>
        {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
      </View>

      <View style={styles.actions}>
        {showBell ? (
          <Pressable
            accessibilityRole="button"
            onPress={onBellPress}
            style={({ pressed }) => [styles.iconButton, pressed && styles.iconButtonPressed]}
          >
            <MaterialCommunityIcons name="bell" size={25} color="#FFFFFF" />
          </Pressable>
        ) : null}

        {showAvatar ? (
          <Pressable
            accessibilityRole="button"
            onPress={onAvatarPress}
            style={({ pressed }) => [styles.avatarButton, pressed && styles.iconButtonPressed]}
          >
            <Text style={styles.avatarText}>{initials}</Text>
          </Pressable>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: 16,
    paddingHorizontal: 13,
    paddingTop: 8,
    paddingBottom: 10,
    backgroundColor: '#233D4C'
  },
  textBlock: {
    flex: 1
  },
  eyebrow: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.8,
    textTransform: 'uppercase',
    color: '#FD802E',
    marginBottom: 2
  },
  title: {
    fontSize: 20,
    lineHeight: 25,
    fontWeight: '800',
    color: '#FFFFFF'
  },
  subtitle: {
    marginTop: 1,
    fontSize: 10,
    lineHeight: 14,
    color: '#8D9AA2',
    fontWeight: '700'
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10
  },
  iconButton: {
    height: 40,
    width: 40,
    borderRadius: 20,
    backgroundColor: 'transparent',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'transparent'
  },
  avatarButton: {
    height: 50,
    width: 50,
    borderRadius: 25,
    backgroundColor: '#FD802E',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#FFFFFF'
  },
  avatarText: {
    color: '#FFF7F1',
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 0.4
  },
  iconButtonPressed: {
    opacity: 0.75,
    transform: [{ scale: 0.98 }]
  }
});
