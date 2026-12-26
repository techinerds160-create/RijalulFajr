import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { TrackerProvider } from '../contexts/TrackerContext';
import { colors } from '../constants/theme';
export function RootLayout() {
  return <SafeAreaProvider><TrackerProvider><StatusBar style="light" /><Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.background } }}><Stack.Screen name="(tabs)" /><Stack.Screen name="zone" options={{ headerShown: true, title: 'Prayer zone', headerStyle: { backgroundColor: colors.primary }, headerTintColor: colors.cream }} /><Stack.Screen name="timetable" options={{ headerShown: true, title: 'ACJU timetable', presentation: 'modal', headerStyle: { backgroundColor: colors.primary }, headerTintColor: colors.cream }} /></Stack></TrackerProvider></SafeAreaProvider>;
}
export default RootLayout;
