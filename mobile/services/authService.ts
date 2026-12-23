import AsyncStorage from '@react-native-async-storage/async-storage';
import { api } from './api';
import { User } from '../types';

export async function register(email: string, password: string, full_name: string) {
  const { data } = await api.post<User>('/auth/register', { email, password, full_name });
  return data;
}
export async function login(email: string, password: string) {
  const body = new URLSearchParams({ username: email, password });
  const { data } = await api.post('/auth/login', body.toString(), {
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
  });
  await AsyncStorage.setItem('access_token', data.access_token);
  return data;
}
export async function logout() {
  await AsyncStorage.removeItem('access_token');
}
