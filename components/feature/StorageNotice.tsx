import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTracker } from '../../hooks/useTracker';
import { colors, radii, spacing } from '../../constants/theme';
interface StorageNoticeProps { showMessage?: boolean; }
export function StorageNotice({ showMessage = false }: StorageNoticeProps) {
  const { error, message, ready, retrySave, clearMessage } = useTracker();
  if (!error && (!showMessage || !message)) return null;
  return <View accessibilityLiveRegion="polite" style={styles.notice}><Ionicons name={error ? 'alert-circle-outline' : 'information-circle-outline'} color={error ? colors.danger : colors.primary} size={20} /><Text style={styles.text}>{error || message}</Text>{error && ready ? <Pressable accessibilityRole="button" onPress={retrySave} style={({ pressed }) => [styles.action, { opacity: pressed ? 0.6 : 1 }]}><Text style={styles.actionText}>Retry</Text></Pressable> : !error ? <Pressable accessibilityRole="button" accessibilityLabel="Dismiss message" onPress={clearMessage} style={({ pressed }) => [styles.action, { opacity: pressed ? 0.6 : 1 }]}><Ionicons name="close-outline" color={colors.primary} size={20} /></Pressable> : null}</View>;
}
const styles = StyleSheet.create({ notice: { marginHorizontal: spacing.lg, marginBottom: spacing.md, padding: spacing.sm, borderRadius: radii.sm, backgroundColor: colors.cream, flexDirection: 'row', alignItems: 'center', gap: spacing.sm }, text: { color: colors.ink, fontSize: 13, lineHeight: 19, flex: 1 }, action: { minWidth: 48, minHeight: 48, justifyContent: 'center', alignItems: 'center' }, actionText: { color: colors.primary, fontSize: 14, fontWeight: '600' } });
