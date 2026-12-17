import { Ionicons } from '@expo/vector-icons';
import type { ComponentProps } from 'react';
import { StyleSheet, View } from 'react-native';
import { Theme } from '../../constants/theme';
type IoniconName = ComponentProps<typeof Ionicons>['name'];
type TabIconProps = { focused: boolean; color: string; size: number; activeIcon: IoniconName; inactiveIcon: IoniconName };
export function TabIcon({ focused, color, size, activeIcon, inactiveIcon }: TabIconProps) { return <View style={[styles.container, focused && styles.active]}><Ionicons name={focused ? activeIcon : inactiveIcon} size={size} color={color} /></View>; }
const styles = StyleSheet.create({ container: { minWidth: 44, minHeight: 30, alignItems: 'center', justifyContent: 'center', borderRadius: Theme.radius.sm }, active: { backgroundColor: Theme.colors.primaryLight, paddingHorizontal: Theme.spacing.sm } });


