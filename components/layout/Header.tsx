import { memo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, fonts, spacing } from '../../constants/theme';
interface HeaderProps { title?: string; subtitle?: string; }
export const Header = memo(function Header({ title = 'Rijalul Fajr', subtitle = 'TRACK · REFLECT · GROW' }: HeaderProps) {
  return <View style={styles.header}><View style={styles.logo}><Ionicons name="moon-outline" size={26} color={colors.goldLight} /></View><View><Text style={styles.title}>{title}</Text><Text style={styles.subtitle}>{subtitle}</Text></View></View>;
});
const styles = StyleSheet.create({ header: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, padding: spacing.lg, paddingBottom: spacing.md }, logo: { width: 48, height: 48, borderRadius: 24, borderWidth: 1, borderColor: colors.gold, justifyContent: 'center', alignItems: 'center' }, title: { fontFamily: fonts.title, color: colors.cream, fontSize: 30, fontWeight: '700', includeFontPadding: false }, subtitle: { color: colors.goldLight, fontSize: 11, letterSpacing: 2, marginTop: spacing.xs } });
