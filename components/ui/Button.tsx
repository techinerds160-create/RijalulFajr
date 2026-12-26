import { memo } from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';
import { colors, radii, spacing } from '../../constants/theme';
interface ButtonProps { title: string; onPress: () => void; secondary?: boolean; danger?: boolean; disabled?: boolean; }
export const Button = memo(function Button({ title, onPress, secondary = false, danger = false, disabled = false }: ButtonProps) {
  return <Pressable accessibilityRole="button" accessibilityLabel={title} disabled={disabled} onPress={onPress} style={({ pressed }) => [styles.button, secondary ? styles.secondary : null, danger ? styles.danger : null, { opacity: disabled ? 0.5 : pressed ? 0.75 : 1, transform: [{ scale: pressed ? 0.98 : 1 }] }]}><Text style={[styles.text, secondary ? styles.secondaryText : null]}>{title}</Text></Pressable>;
});
const styles = StyleSheet.create({
  button: { minHeight: 52, borderRadius: radii.pill, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center', paddingHorizontal: spacing.lg, paddingVertical: spacing.md },
  text: { fontSize: 16, fontWeight: '600', color: colors.cream, includeFontPadding: false },
  secondary: { borderColor: colors.line, borderWidth: 1, backgroundColor: colors.paper }, secondaryText: { color: colors.ink }, danger: { backgroundColor: colors.danger },
});
