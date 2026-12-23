import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
export default function RootLayout() {
  return <>
    <StatusBar style="auto" />
    <Stack screenOptions={{ headerStyle: { backgroundColor: '#101827' }, headerTintColor: '#fff', contentStyle: { backgroundColor: '#f4f6fb' } }}>
      <Stack.Screen name="index" options={{ title: 'TaskFlow' }} />
      <Stack.Screen name="login" options={{ title: 'Welcome back' }} />
      <Stack.Screen name="tasks" options={{ title: 'My tasks' }} />
      <Stack.Screen name="new-task" options={{ title: 'Create task' }} />
      <Stack.Screen name="edit-task" options={{ title: 'Edit task' }} />
      <Stack.Screen name="register" options={{ title: 'Create account' }} />
    </Stack>
  </>;
}
