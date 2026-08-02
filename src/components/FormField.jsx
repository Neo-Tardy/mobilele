import React from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';

// UI layer: shared label + input block used by auth and CRUD forms.
export default function FormField({
  label,
  value,
  onChangeText,
  placeholder,
  secureTextEntry = false,
  keyboardType = 'default',
  autoCapitalize = 'sentences',
  autoComplete,
  textContentType,
  multiline = false,
  numberOfLines = 1,
  editable = true,
  inputMode
}) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        secureTextEntry={secureTextEntry}
        keyboardType={keyboardType}
        autoCapitalize={autoCapitalize}
        autoComplete={autoComplete}
        textContentType={textContentType}
        multiline={multiline}
        numberOfLines={numberOfLines}
        editable={editable}
        inputMode={inputMode}
        placeholderTextColor="#9E948B"
        style={[styles.input, multiline && styles.multiline]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 8
  },
  label: {
    fontSize: 13,
    fontWeight: '700',
    color: '#423A33'
  },
  input: {
    minHeight: 52,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E5D7C9',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    color: '#1F1A17',
    fontSize: 15
  },
  multiline: {
    minHeight: 88,
    paddingTop: 14,
    textAlignVertical: 'top'
  }
});