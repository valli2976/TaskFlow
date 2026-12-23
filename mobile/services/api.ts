import axios from 'axios';
import { router } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const api = axios.create({
  baseURL: process.env.EXPO_PUBLIC_API_URL || 'http://localhost:8000',
  timeout: 10000,
});

api.interceptors.request.use(async config => {
  const token = await AsyncStorage.getItem('access_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Send the user back to sign in when the login has expired
api.interceptors.response.use(undefined, async error => {
  if (error.response?.status === 401 && !error.config?.url?.startsWith('/auth/')) {
    await AsyncStorage.removeItem('access_token');
    router.replace('/login');
  }
  return Promise.reject(error);
});
