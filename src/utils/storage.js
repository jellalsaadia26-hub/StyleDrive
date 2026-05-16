import AsyncStorage from '@react-native-async-storage/async-storage';

const USER_KEY = '@StyleDrive_user';
const AUTH_TOKEN_KEY = '@StyleDrive_auth_token';
const PREFERENCES_KEY = '@StyleDrive_preferences';

export const StorageService = {
  // User
  async setUser(user) {
    try {
      await AsyncStorage.setItem(USER_KEY, JSON.stringify(user));
    } catch (error) {
      console.error('Error saving user:', error);
    }
  },

  async getUser() {
    try {
      const user = await AsyncStorage.getItem(USER_KEY);
      return user ? JSON.parse(user) : null;
    } catch (error) {
      console.error('Error getting user:', error);
      return null;
    }
  },

  async clearUser() {
    try {
      await AsyncStorage.removeItem(USER_KEY);
    } catch (error) {
      console.error('Error clearing user:', error);
    }
  },

  // Auth Token
  async setAuthToken(token) {
    try {
      await AsyncStorage.setItem(AUTH_TOKEN_KEY, token);
    } catch (error) {
      console.error('Error saving auth token:', error);
    }
  },

  async getAuthToken() {
    try {
      return await AsyncStorage.getItem(AUTH_TOKEN_KEY);
    } catch (error) {
      console.error('Error getting auth token:', error);
      return null;
    }
  },

  async clearAuthToken() {
    try {
      await AsyncStorage.removeItem(AUTH_TOKEN_KEY);
    } catch (error) {
      console.error('Error clearing auth token:', error);
    }
  },

  // Preferences
  async setPreferences(preferences) {
    try {
      await AsyncStorage.setItem(PREFERENCES_KEY, JSON.stringify(preferences));
    } catch (error) {
      console.error('Error saving preferences:', error);
    }
  },

  async getPreferences() {
    try {
      const prefs = await AsyncStorage.getItem(PREFERENCES_KEY);
      return prefs ? JSON.parse(prefs) : null;
    } catch (error) {
      console.error('Error getting preferences:', error);
      return null;
    }
  },

  // Clear all
  async clearAll() {
    try {
      await AsyncStorage.multiRemove([
        USER_KEY,
        AUTH_TOKEN_KEY,
        PREFERENCES_KEY,
      ]);
    } catch (error) {
      console.error('Error clearing all data:', error);
    }
  },
};

export default StorageService;
