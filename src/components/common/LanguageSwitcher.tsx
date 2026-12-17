import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useLanguage } from '../../context/LanguageContext';
import { Theme } from '../../constants/theme';
export function LanguageSwitcher() {
  const { t } = useTranslation(); const { language, isLoading, isSaving, error, changeLanguage, retrySave } = useLanguage();
  return <View accessibilityLabel={t('accessibility.language')} style={styles.wrap}>{(['en', 'ta'] as const).map(code => <Pressable key={code} disabled={isLoading || isSaving} accessibilityRole="button" accessibilityState={{ selected: language === code, disabled: isLoading || isSaving }} onPress={() => void changeLanguage(code)} style={[styles.option, language === code && styles.selected]}><Text style={[styles.text, language === code && styles.selectedText]}>{code === 'en' ? 'English' : 'தமிழ்'}</Text></Pressable>)}{error && <Pressable onPress={() => void retrySave()}><Text style={styles.error}>{t('common.retry')}</Text></Pressable>}</View>;
}
const styles = StyleSheet.create({ wrap: { flexDirection: 'row', alignItems: 'center', gap: 6 }, option: { minHeight: 40, paddingHorizontal: 10, justifyContent: 'center', borderRadius: 18, borderWidth: 1, borderColor: Theme.colors.border }, selected: { backgroundColor: Theme.colors.primary, borderColor: Theme.colors.primary }, text: { color: Theme.colors.text, fontSize: 12, fontWeight: '700' }, selectedText: { color: Theme.colors.surface }, error: { color: Theme.colors.danger, fontSize: 11 } });
