import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Link, useRouter } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';

import FormField from '../components/FormField';
import { useAuth } from '../context/AuthContext';

function SectionCard({ title, description, children }) {
  return (
    <View style={styles.sectionCard}>
      <Text style={styles.sectionTitle}>{title}</Text>
      {description ? <Text style={styles.sectionDescription}>{description}</Text> : null}
      <View style={styles.sectionBody}>{children}</View>
    </View>
  );
}

export default function RegisterScreen() {
  const router = useRouter();
  const { register } = useAuth();
  const [companyName, setCompanyName] = useState('');
  const [industry, setIndustry] = useState('');
  const [adminName, setAdminName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleRegister() {
    if (!companyName || !industry || !adminName || !email || !password || !confirmPassword) {
      setError('Complete every registration field before continuing.');
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    try {
      setError('');
      setIsSubmitting(true);
      await register({
        companyName,
        industry,
        adminName,
        fullName: adminName,
        contactName: adminName,
        email,
        phone,
        password,
        confirmPassword
      });
      router.replace('/(tabs)/home');
    } catch (registerError) {
      setError(registerError instanceof Error ? registerError.message : 'Registration failed.');
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.flex}>
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          <View style={styles.hero}>
            <View style={styles.logoShell}>
              <MaterialCommunityIcons name="warehouse" size={34} color="#E36F13" />
            </View>
            <Text style={styles.title}>Register your company</Text>
            <Text style={styles.subtitle}>
              Create a tenant for your fleet, then add your company admin account in one flow.
            </Text>
          </View>

          <SectionCard title="Company details" description="Set up the tenant that will own your operational records.">
            <FormField
              label="Company name"
              value={companyName}
              onChangeText={setCompanyName}
              placeholder="TruckTrack Logistics"
            />

            <FormField
              label="Industry"
              value={industry}
              onChangeText={setIndustry}
              placeholder="Logistics, trucking, freight"
            />

            <FormField
              label="Main contact number"
              value={phone}
              onChangeText={setPhone}
              placeholder="09xx xxx xxxx"
              keyboardType="phone-pad"
              autoCapitalize="none"
            />
          </SectionCard>

          <SectionCard title="Admin account" description="This user will manage the company profile and records.">
            <FormField
              label="Full name"
              value={adminName}
              onChangeText={setAdminName}
              placeholder="Jane Cruz"
            />

            <FormField
              label="Email"
              value={email}
              onChangeText={setEmail}
              placeholder="admin@company.com"
              keyboardType="email-address"
              autoCapitalize="none"
              autoComplete="email"
              textContentType="emailAddress"
            />

            <FormField
              label="Password"
              value={password}
              onChangeText={setPassword}
              placeholder="Create a password"
              secureTextEntry
              autoCapitalize="none"
              autoComplete="new-password"
              textContentType="newPassword"
            />

            <FormField
              label="Confirm password"
              value={confirmPassword}
              onChangeText={setConfirmPassword}
              placeholder="Repeat the password"
              secureTextEntry
              autoCapitalize="none"
              autoComplete="new-password"
              textContentType="newPassword"
            />

            {error ? <Text style={styles.errorText}>{error}</Text> : null}

            <Pressable
              accessibilityRole="button"
              onPress={handleRegister}
              disabled={isSubmitting}
              style={({ pressed }) => [
                styles.primaryButton,
                (pressed || isSubmitting) && styles.buttonPressed,
                isSubmitting && styles.buttonDisabled
              ]}
            >
              <Text style={styles.primaryButtonText}>{isSubmitting ? 'Creating tenant...' : 'Create company account'}</Text>
            </Pressable>

            <View style={styles.footerRow}>
              <Text style={styles.footerText}>Already have a company?</Text>
              <Link href="/" asChild>
                <Pressable accessibilityRole="link">
                  <Text style={styles.footerLink}>Log in</Text>
                </Pressable>
              </Link>
            </View>
          </SectionCard>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1
  },
  safeArea: {
    flex: 1,
    backgroundColor: '#FFF7EF'
  },
  content: {
    flexGrow: 1,
    paddingHorizontal: 20,
    paddingTop: 24,
    paddingBottom: 32,
    gap: 18
  },
  hero: {
    alignItems: 'center',
    marginBottom: 4
  },
  logoShell: {
    height: 80,
    width: 80,
    borderRadius: 28,
    backgroundColor: '#FFF3E6',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#F0D3B3',
    marginBottom: 18
  },
  title: {
    fontSize: 29,
    lineHeight: 35,
    fontWeight: '900',
    color: '#1F1A17',
    textAlign: 'center'
  },
  subtitle: {
    marginTop: 10,
    fontSize: 15,
    lineHeight: 22,
    color: '#6E645C',
    textAlign: 'center',
    maxWidth: 360
  },
  sectionCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 28,
    padding: 20,
    borderWidth: 1,
    borderColor: '#F0E0D1',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 8 },
    elevation: 2
  },
  sectionTitle: {
    fontSize: 20,
    lineHeight: 26,
    fontWeight: '800',
    color: '#1F1A17'
  },
  sectionDescription: {
    marginTop: 6,
    marginBottom: 16,
    fontSize: 13,
    lineHeight: 18,
    color: '#6E645C'
  },
  sectionBody: {
    gap: 14
  },
  errorText: {
    color: '#B42318',
    fontSize: 13,
    fontWeight: '600'
  },
  primaryButton: {
    marginTop: 2,
    height: 54,
    borderRadius: 18,
    backgroundColor: '#E36F13',
    alignItems: 'center',
    justifyContent: 'center'
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '800'
  },
  footerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    flexWrap: 'wrap'
  },
  footerText: {
    color: '#6E645C',
    fontWeight: '600'
  },
  footerLink: {
    color: '#A24E0A',
    fontWeight: '800'
  },
  buttonPressed: {
    opacity: 0.85
  },
  buttonDisabled: {
    opacity: 0.7
  }
});