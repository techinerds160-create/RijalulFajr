import { Ionicons } from '@expo/vector-icons';
import Tabs from 'expo-router/tabs';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Platform } from 'react-native';
import { colors, spacing } from '../../constants/theme';
export function TabLayout() {
  const insets = useSafeAreaInsets();
  return <Tabs screenOptions={{ headerShown: false, tabBarStyle: { height: Platform.select({ ios: insets.bottom + 60, android: insets.bottom + 60, default: 70 }), paddingTop: spacing.sm, paddingBottom: Platform.select({ ios: insets.bottom + spacing.sm, android: insets.bottom + spacing.sm, default: spacing.sm }), paddingHorizontal: spacing.md, backgroundColor: colors.deep, borderTopWidth: 1, borderTopColor: colors.green }, tabBarActiveTintColor: colors.goldLight, tabBarInactiveTintColor: colors.muted, tabBarLabelStyle: { fontSize: 11, fontWeight: '600' } }}><Tabs.Screen name="index" options={{ title: 'Home', tabBarIcon: ({ color, size }) => <Ionicons name="home-outline" size={size} color={color} /> }} /><Tabs.Screen name="settings" options={{ title: 'Settings', tabBarIcon: ({ color, size }) => <Ionicons name="settings-outline" size={size} color={color} /> }} /></Tabs>;
}
export default TabLayout;
