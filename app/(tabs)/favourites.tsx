import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ActivityIndicator, Alert, FlatList, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { FavouriteButton } from '../../src/components/recipes/FavouriteButton';
import { useFavourites } from '../../src/context/FavouritesContext';
import { Theme } from '../../src/constants/theme';
import { recipes } from '../../src/data/recipes';

export default function FavouritesScreen() {
  const { t } = useTranslation();
  const router = useRouter();
  const [search, setSearch] = useState('');
  const { favouriteIds, isLoading, isSaving, error, clearFavourites, retryLoad, retrySave } = useFavourites();
  const favouriteRecipes = useMemo(() => {
    const query = search.trim().toLowerCase();
    return favouriteIds.map(id => recipes.find(recipe => recipe.id === id)).filter(recipe => recipe !== undefined).filter(recipe => !query || recipe.name.toLowerCase().includes(query) || recipe.tamilName.toLowerCase().includes(query));
  }, [favouriteIds, search]);
  const confirmClear = () => Alert.alert(t('favourites.clearTitle'), t('favourites.clearMessage'), [{ text: t('common.cancel'), style: 'cancel' }, { text: t('common.clearAll'), style: 'destructive', onPress: clearFavourites }]);

  if (isLoading) return <View style={styles.center}><ActivityIndicator size="large" color={Theme.colors.primary} /><Text style={styles.status}>{t('common.loading')}</Text></View>;
  if (error && favouriteIds.length === 0) return <View style={styles.center}><Ionicons name="alert-circle-outline" size={48} color={Theme.colors.danger} /><Text style={styles.error}>{error}</Text><Pressable style={styles.outlineButton} onPress={() => void retryLoad()}><Text style={styles.primaryText}>Retry</Text></Pressable></View>;

  return <SafeAreaView style={styles.container} edges={['bottom', 'left', 'right']}>
    <View style={styles.header}><View><Text style={styles.title}>Favourites</Text><Text style={styles.count}>{favouriteIds.length} saved recipe{favouriteIds.length === 1 ? '' : 's'}</Text></View>{favouriteIds.length > 0 && <Pressable accessibilityRole="button" onPress={confirmClear}><Text style={styles.clearText}>Clear All</Text></Pressable>}</View>
    {favouriteIds.length > 0 && <TextInput style={styles.search} value={search} onChangeText={setSearch} placeholder={t('favourites.searchPlaceholder')} placeholderTextColor={Theme.colors.muted} />}
    {isSaving && <Text style={styles.saving}>{t('favourites.saving')}</Text>}
    {error && <View style={styles.errorRow}><Text style={styles.error}>{error}</Text><Pressable onPress={retrySave}><Text style={styles.primaryText}>Retry</Text></Pressable></View>}
    {favouriteIds.length === 0 ? <EmptyState onExplore={() => router.navigate('/(tabs)')} /> : <FlatList data={favouriteRecipes} keyExtractor={item => item.id} contentContainerStyle={styles.list} keyboardShouldPersistTaps="handled" ListEmptyComponent={<View style={styles.emptySearch}><Text style={styles.emptyTitle}>No matching favourites</Text><Text style={styles.status}>Try another recipe name.</Text></View>} renderItem={({ item }) => <Pressable style={styles.card} onPress={() => router.push({ pathname: '/recipe-details/[id]', params: { id: item.id } })}><Text style={styles.emoji}>{item.emoji}</Text><View style={styles.info}><Text style={styles.recipeName}>{item.name}</Text><Text style={styles.tamil}>{item.tamilName}</Text><Text style={styles.meta}>{item.prepTime + item.cookingTime} min · {item.difficulty} · {item.servings} servings</Text></View><FavouriteButton recipeId={item.id} /></Pressable>} />}
  </SafeAreaView>;
}

function EmptyState({ onExplore }: { onExplore: () => void }) {
  return <View style={styles.empty}><Ionicons name="heart-outline" size={72} color={Theme.colors.primary} /><Text style={styles.emptyTitle}>No favourites yet.</Text><Text style={styles.tamil}>விருப்பமான சமையல் குறிப்புகள் இன்னும் இல்லை.</Text><Text style={styles.status}>Tap the heart on a recipe to save it here for later.</Text><Pressable style={styles.button} onPress={onExplore}><Text style={styles.buttonText}>Explore Recipes</Text></Pressable></View>;
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Theme.colors.background, paddingHorizontal: Theme.spacing.lg },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: Theme.spacing.xl, backgroundColor: Theme.colors.background, gap: Theme.spacing.md },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: Theme.spacing.lg },
  title: { color: Theme.colors.text, fontSize: 26, fontWeight: '800' },
  count: { color: Theme.colors.secondaryText, marginTop: 4 },
  search: { backgroundColor: Theme.colors.surface, borderColor: Theme.colors.border, borderRadius: Theme.radius.md, borderWidth: 1, color: Theme.colors.text, padding: Theme.spacing.md, marginBottom: Theme.spacing.md },
  saving: { color: Theme.colors.secondaryText, fontSize: 12, marginBottom: Theme.spacing.sm },
  errorRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#FDECEC', borderRadius: Theme.radius.sm, padding: Theme.spacing.md },
  error: { color: Theme.colors.danger, textAlign: 'center' },
  list: { paddingBottom: Theme.spacing.xl },
  card: { flexDirection: 'row', alignItems: 'center', backgroundColor: Theme.colors.surface, borderColor: Theme.colors.border, borderRadius: Theme.radius.md, borderWidth: 1, marginBottom: Theme.spacing.md, padding: Theme.spacing.md },
  emoji: { fontSize: 38, marginRight: Theme.spacing.md },
  info: { flex: 1 },
  recipeName: { color: Theme.colors.text, fontSize: 16, fontWeight: '700' },
  tamil: { color: Theme.colors.secondaryText, fontSize: 13, marginTop: 4 },
  meta: { color: Theme.colors.secondaryText, fontSize: 12, marginTop: 8 },
  clearText: { color: Theme.colors.danger, fontWeight: '700' },
  primaryText: { color: Theme.colors.primary, fontWeight: '700' },
  outlineButton: { borderColor: Theme.colors.primary, borderRadius: Theme.radius.md, borderWidth: 1, paddingHorizontal: Theme.spacing.xl, paddingVertical: Theme.spacing.md },
  empty: { alignItems: 'center', flex: 1, justifyContent: 'center', padding: Theme.spacing.xl },
  emptySearch: { alignItems: 'center', paddingVertical: 60 },
  emptyTitle: { color: Theme.colors.text, fontSize: 21, fontWeight: '800', marginTop: Theme.spacing.lg, textAlign: 'center' },
  status: { color: Theme.colors.secondaryText, lineHeight: 21, marginTop: Theme.spacing.sm, textAlign: 'center' },
  button: { backgroundColor: Theme.colors.primary, borderRadius: Theme.radius.md, marginTop: Theme.spacing.xxl, paddingHorizontal: Theme.spacing.xl, paddingVertical: Theme.spacing.md },
  buttonText: { color: Theme.colors.surface, fontSize: 16, fontWeight: '800' },
});
