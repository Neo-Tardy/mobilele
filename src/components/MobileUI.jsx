import React from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

export const COLORS = { navy: '#233D4C', orange: '#FD802E', bg: '#F3F3F3', muted: '#656565', green: '#5EFF8F' };
export const TRUCK_LOGO = 'https://www.figma.com/api/mcp/asset/8df30245-1e3f-44c0-af52-c41ab85509d9';

export function MobileHeader({ title, accent, back = false }) {
  const router = useRouter();
  return <View style={styles.header}>
    <View style={styles.titleRow}>
      {back ? <Pressable onPress={() => router.back()} hitSlop={12}><MaterialCommunityIcons name="arrow-left" size={28} color="#fff" /></Pressable> : null}
      <Text style={styles.title}>{title}{accent ? <Text style={styles.accent}> {accent}</Text> : null}</Text>
    </View>
    <View style={styles.headerActions}>
      <Pressable onPress={() => router.push('/notifications')} hitSlop={10}><MaterialCommunityIcons name="bell-outline" size={26} color="#fff" /></Pressable>
      <Pressable onPress={() => router.push('/account')} style={styles.avatar}><Text style={styles.avatarText}>JL</Text></Pressable>
    </View>
  </View>;
}

export function TruckImage({ style }) {
  return <Image source={{ uri: TRUCK_LOGO }} resizeMode="contain" style={[styles.truck, style]} />;
}

export function SectionTitle({ children, style }) { return <Text style={[styles.section, style]}>{children}</Text>; }

const styles = StyleSheet.create({
  header: { height: 70, backgroundColor: COLORS.navy, paddingHorizontal: 13, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  titleRow: { flexDirection: 'row', gap: 8, alignItems: 'center' },
  title: { color: '#fff', fontSize: 31, fontWeight: '800', letterSpacing: .5 },
  accent: { color: COLORS.orange },
  headerActions: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  avatar: { width: 48, height: 48, borderRadius: 24, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center' },
  avatarText: { color: COLORS.navy, fontWeight: '800', fontSize: 18 },
  truck: { width: 152, height: 92 },
  section: { color: COLORS.muted, fontWeight: '800', fontSize: 15, letterSpacing: .5 }
});
