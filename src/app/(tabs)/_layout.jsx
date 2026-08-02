import React from 'react';
import { Tabs } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';

function TabIcon({ name, color, size }) {
  return <MaterialCommunityIcons name={name} size={size} color={color} />;
}

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#FD802E',
        tabBarInactiveTintColor: 'rgba(0, 0, 0, 0.58)',
        tabBarStyle: {
          backgroundColor: '#F3F3F3',
          borderTopColor: '#D9D9D9',
          height: 76,
          paddingTop: 7,
          paddingBottom: 8
        },
        tabBarLabelStyle: {
          fontSize: 10,
          fontWeight: '700',
          marginTop: 1
        }
      }}
    >
      <Tabs.Screen
        name="home"
        options={{
          title: 'Home',
          tabBarIcon: ({ color, size, focused }) => <TabIcon name={focused ? 'home' : 'home-outline'} color={color} size={size} />
        }}
      />
      <Tabs.Screen
        name="trips"
        options={{
          title: 'Trips',
          tabBarIcon: ({ color, size }) => <TabIcon name="briefcase-outline" color={color} size={size} />
        }}
      />
      <Tabs.Screen
        name="payslip"
        options={{
          title: 'Payslip',
          tabBarIcon: ({ color, size }) => <TabIcon name="cash-multiple" color={color} size={size} />
        }}
      />
      <Tabs.Screen
        name="expenditures"
        options={{
          title: 'Expenditures',
          tabBarIcon: ({ color, size }) => <TabIcon name="receipt-text-outline" color={color} size={size} />
        }}
      />
      <Tabs.Screen
        name="cash-advance"
        options={{
          title: 'Cash Ad.',
          tabBarIcon: ({ color, size }) => <TabIcon name="cash-fast" color={color} size={size} />
        }}
      />
    </Tabs>
  );
}
