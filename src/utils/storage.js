import AsyncStorage from '@react-native-async-storage/async-storage';

// Storage layer: the only responsibility here is to persist and restore auth data.
const AUTH_STORAGE_KEY = 'trucktrack.auth.session';

async function readStorageValue() {
  const value = await AsyncStorage.getItem(AUTH_STORAGE_KEY);
  if (!value) {
    return null;
  }

  try {
    return JSON.parse(value);
  } catch (error) {
    return null;
  }
}

export async function saveAuthData({ token, tenantId, user }) {
  await AsyncStorage.setItem(
    AUTH_STORAGE_KEY,
    JSON.stringify({ token, tenantId, user })
  );
}

export async function getAuthData() {
  return readStorageValue();
}

export async function clearAuthData() {
  await AsyncStorage.removeItem(AUTH_STORAGE_KEY);
}