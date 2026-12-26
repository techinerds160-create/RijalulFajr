import { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '../../constants/theme';
interface ScreenProps { children: ReactNode; }
export function Screen({ children }: ScreenProps) {
  return <SafeAreaView edges={['top']} style={styles.safe}><View style={styles.content}>{children}</View></SafeAreaView>;
}
const styles = StyleSheet.create({ safe: { flex: 1, backgroundColor: colors.background }, content: { flex: 1, width: '100%', maxWidth: 960, alignSelf: 'center' } });
